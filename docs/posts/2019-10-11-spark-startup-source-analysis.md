---
title: Spark 启动流程源码分析
date: 2019-10-11
category: 大数据
tags:
  - Spark
  - 源码分析
  - 大数据
description: 从 start-master.sh 与 start-slaves.sh 启动脚本切入，逐层拆解 Spark Standalone 集群中 Master 与 Worker 的伴生对象入口、RpcEnv 初始化、Worker 注册与定时心跳维持的完整源码流程。
---

# Spark 启动流程源码分析

![Spark Standalone 模式 Master 与 Worker 启动及 RPC 注册流程图](/images/posts/spark-startup-flow.jpg)

## 启动脚本分析

### start-master.sh

```sh
#启动 Master 的主要 shell 流程
# start-master.sh
   "${SPARK_HOME}/sbin"/spark-daemon.sh start $CLASS 1 \
    --host $SPARK_MASTER_HOST --port $SPARK_MASTER_PORT --webui-port $SPARK_MASTER_WEBUI_PORT \
    $ORIGINAL_ARGS

# spark-daemon.sh  
    case $option in
      (start)
        run_command class "$@"
        ;;
    esac

    run_command() {
      mode="$1"
      case "$mode" in
        (class)
          execute_command nice -n "$SPARK_NICENESS" "${SPARK_HOME}"/bin/spark-class "$command" "$@"
          ;;
      esac
    }
    
    execute_command() {
      if [ -z ${SPARK_NO_DAEMONIZE+set} ]; then
          # 最终以后台守护进程的方式启动 Master
          nohup -- "$@" >> $log 2>&1 
- startRpcEnvAndEndpoint方法

```scala
    /**
      * Start the Master and return a three tuple of:
      * 启动 Master 并返回一个三元组
      * (1) The Master RpcEnv
      * (2) The web UI bound port
      * (3) The REST server bound port, if any
      */
    def startRpcEnvAndEndpoint(
                                  host: String,
                                  port: Int,
                                  webUiPort: Int,
                                  conf: SparkConf): (RpcEnv, Int, Option[Int]) = {
        val securityMgr = new SecurityManager(conf)
        // 创建 Master 端的 RpcEnv 环境   参数: sparkMaster hadoop101 7077 conf securityMgr
        // 实际类型是: NettyRpcEnv
        val rpcEnv: RpcEnv = RpcEnv.create(SYSTEM_NAME, host, port, conf, securityMgr)
        // 创建 Master对象, 该对象就是一个RpcEndpoint, 在RpcEnv中注册这个RpcEndpoint
        // 返回该 RpcEndpoint 的引用, 使用该引用来接收信息和发送信息
        val masterEndpoint: RpcEndpointRef = rpcEnv.setupEndpoint(ENDPOINT_NAME,
            new Master(rpcEnv, rpcEnv.address, webUiPort, securityMgr, conf))
        // 向 Master 的通信终端发送请求，获取BoundPortsResponse 对象
        // BoundPortsResponse 是一个样例类包含三个属性: rpcEndpointPort webUIPort restPort
      	// masterEndpoint.askWithRetry发出的信息将会被Master的receiveAndReply接收,并作出响应
        val portsResponse: BoundPortsResponse = masterEndpoint.askWithRetry[BoundPortsResponse](BoundPortsRequest)
        (rpcEnv, portsResponse.webUIPort, portsResponse.restPort)
    }
}
```

### RpcEnv的创建

RpcEnv是整个Spark RPC的核心所在，RPCEndpoint定义了处理消息的逻辑，被创建后就被RpcEnv所管理

进入上面的`RpcEnv.create`的方法,真正的创建是调用`NettyRpcEnvFactory`的`create`方法创建的

创建`NettyRpcEnv`的时候,会创建消息分发器,收件箱和存储远程地址与发件箱的Map集合

```scala
def create(
              name: String,
              bindAddress: String,
              advertiseAddress: String,
              port: Int,
              conf: SparkConf,
              securityManager: SecurityManager,
              clientMode: Boolean): RpcEnv = {
    // 保存 RpcEnv 的配置信息
    val config = RpcEnvConfig(conf, name, bindAddress, advertiseAddress, port, securityManager,
        clientMode)
    // 创建 NettyRpcEvn
    new NettyRpcEnvFactory().create(config)
}
```

进入`new NettyRpcEnvFactory().create(config)`方法,创建RpcEnv

```scala
private[rpc] class NettyRpcEnvFactory extends RpcEnvFactory with Logging {
    def create(config: RpcEnvConfig): RpcEnv = {
        val sparkConf = config.conf
        // Use JavaSerializerInstance in multiple threads is safe. However, if we plan to support
        // KryoSerializer in future, we have to use ThreadLocal to store SerializerInstance
        // 用于 Rpc传输对象时的序列化
        val javaSerializerInstance: JavaSerializerInstance = new JavaSerializer(sparkConf)
            .newInstance()
            .asInstanceOf[JavaSerializerInstance]
        // 实例化 NettyRpcEnv
        val nettyEnv = new NettyRpcEnv(
            sparkConf,
            javaSerializerInstance,
            config.advertiseAddress,
            config.securityManager)
        if (!config.clientMode) {
            // 定义 NettyRpcEnv 的启动函数
            val startNettyRpcEnv: Int => (NettyRpcEnv, Int) = { actualPort =>
                nettyEnv.startServer(config.bindAddress, actualPort)
                (nettyEnv, nettyEnv.address.port)
            }
            try {
                // 启动 NettyRpcEnv
                Utils.startServiceOnPort(config.port, startNettyRpcEnv, sparkConf, config.name)._1
            } catch {
                case NonFatal(e) =>
                    nettyEnv.shutdown()
                    throw e
            }
        }
        nettyEnv
    }
}
```

#### 创建Dispatcher

上一个步骤中实例化`NettyRpcEnv`时就会创建消息分发器

```scala
//创建消息分发器
private val dispatcher: Dispatcher = new Dispatcher(this)
```

创建Dispatcher时,会通过线程池创建新的线程来分发消息,而这一过程中就会实例化`MessageLoop`

```scala
/** Thread pool used for dispatching messages. */
private val threadpool: ThreadPoolExecutor = {
  val numThreads = nettyEnv.conf.getInt("spark.rpc.netty.dispatcher.numThreads",
    math.max(2, Runtime.getRuntime.availableProcessors()))
  val pool = ThreadUtils.newDaemonFixedThreadPool(numThreads, "dispatcher-event-loop")
  for (i  logError(e.getMessage, e)
        }
      }
    } catch {
      case ie: InterruptedException => // exit
    }
  }
}
```

### 注册endpoint

`rpcEnv.setupEndpoint`最终调用的是`NettyRpcEnv`的`setupEndpoint`方法

其中执行了`dispatcher.registerRpcEndpoint(name, endpoint)`

```scala
def registerRpcEndpoint(name: String, endpoint: RpcEndpoint): NettyRpcEndpointRef = {
    val addr = RpcEndpointAddress(nettyEnv.address, name)
    val endpointRef = new NettyRpcEndpointRef(nettyEnv.conf, addr, nettyEnv)
    synchronized {
      if (stopped) {
        throw new IllegalStateException("RpcEnv has been stopped")
      }
      //注册endpoint,有两个参数:端点名称和端点数据包类型
      //endpoints为一个Map,向其中添加了下面的元素
      if (endpoints.putIfAbsent(name, new EndpointData(name, endpoint, endpointRef)) != null) {
        throw new IllegalArgumentException(s"There is already an RpcEndpoint called $name")
      }
      //获取端点数据,这个name是传入的Master
      //即从endpoints这个Map中取出name对应的value值
      val data = endpoints.get(name)
      //向端点引用Map中添加该端点
      endpointRefs.put(data.endpoint, data.ref)
      //receivers为一个队列,调用offer方法将data存入
      //向Dispatcher发送一条信息(这是Dispatcher接收到的第一条信息,是onStart信息)
      receivers.offer(data)  // for the OnStart message
    }
    endpointRef
  }
```

#### 添加onStart信息

在注册endpoint时,有`new EndpointData()`会创建Endpoint的Inbox对象,而Inbox初始化完成后,会向InBox的messages中添加一个OnStart信息,到此时已经完成了onStart消息的存储,那么何时会处理这个消息呢?

```scala
// OnStart should be the first message to process
inbox.synchronized {
    messages.add(OnStart)
}
```

#### 调用Master生命周期的onStart方法

在注册过程中,RpcEndpoint是以name和EndpointData的形式存储在Dispatcher中的

注意 : Dispather的创建是在注册RpcEndPoint之前的创建RpcEnv的步骤中，当我们在创建Dispather时候就已经启动了MessageLoop，而此时由于Dispather没有注册RpcEndPoint所以此时阻塞在`val data = receivers.take()`(receivers是一个LinkedBlockingQueue)这一行，直到有RpcEndPoint注册之后才会真正执行消息处理。这里面最后Inbox的process方法完成消息处理

当RpcEndpoint向Dispatcher注册时,`MessageLoop`中的`receivers.take()`就不再阻塞了,继续向下执行,我们进入`data.inbox.process(Dispatcher.this)`方法

```scala
//进入inbox.process方法
    def process(dispatcher: Dispatcher): Unit = {
       var message: InboxMessage = null
       inbox.synchronized {
           if (!enableConcurrent && numActiveThreads != 0) {
               return
           }
           message = messages.poll()
           if (message != null) {
               numActiveThreads += 1
           } else {
               return
           }
       }
			//死循环来处理不同内容的消息
       while (true) {
           safelyCall(endpoint) {
               message match {
                   case RpcMessage(_sender, content, context) =>
                       try {
                           endpoint.receiveAndReply(context).applyOrElse[Any, Unit](content, { msg =>
                               throw new SparkException(s"Unsupported message $message from ${_sender}")
                           })
                       } catch {
                           case NonFatal(e) =>
                               context.sendFailure(e)
                               // Throw the exception -- this exception will be caught by the safelyCall function.
                               // The endpoint's onError function will be called.
                               throw e
                       }
                   
                   case OneWayMessage(_sender, content) =>
                       endpoint.receive.applyOrElse[Any, Unit](content, { msg =>
                           throw new SparkException(s"Unsupported message $message from ${_sender}")
                       })
                   
                   case OnStart =>
                       endpoint.onStart()
                       if (!endpoint.isInstanceOf[ThreadSafeRpcEndpoint]) {
                           inbox.synchronized {
                               if (!stopped) {
                                   enableConcurrent = true
                               }
                           }
                       }
                   
                   case OnStop =>
                       val activeThreads = inbox.synchronized {
                           inbox.numActiveThreads
                       }
                       assert(activeThreads == 1,
                           s"There should be only a single active thread but found $activeThreads threads.")
                       dispatcher.removeRpcEndpointRef(endpoint)
                       endpoint.onStop()
                       assert(isEmpty, "OnStop should be the last message")
                   
                   case RemoteProcessConnected(remoteAddress) =>
                       endpoint.onConnected(remoteAddress)
                   
                   case RemoteProcessDisconnected(remoteAddress) =>
                       endpoint.onDisconnected(remoteAddress)
                   
                   case RemoteProcessConnectionError(cause, remoteAddress) =>
                       endpoint.onNetworkError(cause, remoteAddress)
               }
           }
           ...
       }
   }
```

可以看到,case到OnStart,就会调用`endpoint.onStart()`方法,这个endpoint就是在`new Inbox(ref, endpoint)`传入的,也就是在`new EndpointData时传入的`,即是`registerRpcEndpoint()`方法的参数,其实就是Master伴生对象main方法传入的Master对象,所以这里就会执行Master伴生类的onStart方法了,它的生命周期就是这样实现的

### Master伴生类(Master的RpcEndpoint启动)

Master是一个RpcEndpoint,Master伴生类的生命周期:

Constructor –> onstart –> receive* –> onStop

#### onStart()

```scala
// 创建 WebUI 服务器
webUi = new MasterWebUI(this, webUiPort)
// 按照固定的频率去启动线程来检查 Worker 是否超时. 其实就是给自己发信息: CheckForWorkerTimeOut
// 默认频率是WORKER_TIMEOUT_MS即每分钟检查一次.
checkForWorkerTimeOutTask = forwardMessageThread.scheduleAtFixedRate(new Runnable {
    override def run(): Unit = Utils.tryLogNonFatalError {
      	//receive方法就是Spark开启子线程去不断的接收收件箱的信息的线程调用的方法
        //self就是RpcEndpointRef,给自己发信息,就会在receive方法中对 CheckForWorkerTimeOut 进行处理
        self.send(CheckForWorkerTimeOut)
    }
}, 0, WORKER_TIMEOUT_MS, TimeUnit.MILLISECONDS)
```

进入`receive`方法,通过case找到CheckForWorkerTimeOut,进入下面的方法

```scala
/** Check for, and remove, any timed-out workers */
private def timeOutDeadWorkers() {
    // 拿到当前时间
    val currentTime = System.currentTimeMillis()
    // 把超时的 Worker 从 Workers(存储了所有注册的Worker) 中移除
    val toRemove = workers.filter(_.lastHeartbeat 
        // 从线程池中启动线程来执行 Worker 向 Master 注册
        registerMasterThreadPool.submit(new Runnable {
            override def run(): Unit = {
                try {
                    // 根据 Master的地址得到一个Master的RpcEndpointRef, 然后就可以和Master进行通讯了.
                    val masterEndpoint = rpcEnv.setupEndpointRef(masterAddress, Master.ENDPOINT_NAME)
                    // 向 Master 注册
                    registerWithMaster(masterEndpoint)
                } catch {
                }
            }
        })
    }
}
```

registerWithMaster

```scala
private def registerWithMaster(masterEndpoint: RpcEndpointRef): Unit = {
    // 向 Master 对应的 receiveAndReply 方法发送信息
    // 信息的类型是 RegisterWorker, 包括 Worker 的一些信息: id, 主机地址, 端口号, 内存, webUi
    masterEndpoint.ask[RegisterWorkerResponse](RegisterWorker(
        workerId, host, port, self, cores, memory, workerWebUiUrl))
        .onComplete {
            // This is a very fast action so we can use "ThreadUtils.sameThread"
            // 注册成功
            case Success(msg) =>
                Utils.tryLogNonFatalError {
                    handleRegisterResponse(msg)
                }
            // 注册失败
            case Failure(e) =>
                logError(s"Cannot register with master: ${masterEndpoint.address}", e)
                System.exit(1)
        }(ThreadUtils.sameThread)
}
```

上一步会向Master发信息,Master的`receiveAndReply`方法来处理这个信息

Master的`receiveAndReply`

```scala
// 处理 Worker 的注册信息
case RegisterWorker(
id, workerHost, workerPort, workerRef, cores, memory, workerWebUiUrl) =>
    if (state == RecoveryState.STANDBY) {
        // 给发送者回应消息.  对方的 receive 方法会收到这个信息
        context.reply(MasterInStandby)
    } else if (idToWorker.contains(id)) { // 如果要注册的 Worker 已经存在
        context.reply(RegisterWorkerFailed("Duplicate worker ID"))
    } else {
        // 根据传来的信息封装 WorkerInfo
        val worker = new WorkerInfo(id, workerHost, workerPort, cores, memory,
            workerRef, workerWebUiUrl)
        if (registerWorker(worker)) {  // 注册成功
            persistenceEngine.addWorker(worker)
            // 响应信息
            context.reply(RegisteredWorker(self, masterWebUiUrl))
            schedule()
        } else {
            val workerAddress = worker.endpoint.address
            context.reply(RegisterWorkerFailed("Attempted to re-register worker at same address: "
                + workerAddress))
        }
    }
```

Worker的`handleRegisterResponse`

```scala
case RegisteredWorker(masterRef, masterWebUiUrl) =>
    logInfo("Successfully registered with master " + masterRef.address.toSparkURL)
    // 已经注册过了
    registered = true
    // 更新 Master
    changeMaster(masterRef, masterWebUiUrl)
    // 通知自己给 Master 发送心跳信息  默认 1 分钟 4 次
    forwordMessageScheduler.scheduleAtFixedRate(new Runnable {
        override def run(): Unit = Utils.tryLogNonFatalError {
            self.send(SendHeartbeat)	//Worker发给自己,通过自己的receive方法来处理
        }
    }, 0, HEARTBEAT_MILLIS, TimeUnit.MILLISECONDS)
```

Worker的receive

```scala
case SendHeartbeat =>
    if (connected) {
        // 给 Master 发送心跳
        sendToMaster(Heartbeat(workerId, self))
    }
```

Master的receive

```scala
case Heartbeat(workerId, worker) =>
    idToWorker.get(workerId) match {
        case Some(workerInfo) =>
            // 记录该 Worker 的最新心跳
            workerInfo.lastHeartbeat = System.currentTimeMillis()
    }
```

      
    
    
    
    

    

    
    
    
    
        -------------本文结束感谢您的阅读-------------

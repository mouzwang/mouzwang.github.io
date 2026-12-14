---
title: Spark Streaming 整合 SQL 进行查询
date: 2019-05-26
category: 大数据
tags:
  - Spark Streaming
  - Spark
  - 大数据
description: 从基础 Socket WordCount DStream 出发，演示如何通过 transform 算子将 Spark Streaming 与 Spark SQL 结合，并进一步对接 Kafka 完成准实时 SQL 聚合查询。
---

# Spark Streaming 整合 SQL 进行查询

## 使用Spark StreamingAPI

```scala
object WordCount1 {
  def main(args: Array[String]): Unit = {
    //创建StreamingContext
    val conf = new SparkConf().setMaster("local[2]").setAppName("WordCount1")
    val streamingContext: StreamingContext = new StreamingContext(conf,Seconds(4))
    //核心数据集DStream创建
    val DStream: ReceiverInputDStream[String] = streamingContext.socketTextStream("localhost",9999)
    //操作DStream
    val wordCountDStream: DStream[(String, Int)] = DStream.flatMap(_.split(" ")).map((_,1)).reduceByKey(_ + _)
    //打印数据(测试时使用)
    wordCountDStream.print(100)
    //启动StreamingContext
    streamingContext.start()
    //阻止当前线程退出
    streamingContext.awaitTermination()
  }
}
```

打开控制台,通过netcat工具向9999端口发送数据,输入一系列值并通过空格隔开,此时就可以计算出每一个周期内的数据聚合的结果

## 测试和SQL结合进行查询

transform函数允许DStream上执行任意的RDD-to-RDD函数,这样我们就可以通过操作RDD来进行Spark SQL查询

```scala
object SocketTest {
  def main(args: Array[String]): Unit = {
    val conf = new SparkConf().setMaster("local[*]").setAppName("SocketTest")
    val sc = new StreamingContext(conf, Seconds(3))
    val spark = SparkSession.builder().getOrCreate()
    import spark.implicits._
    val sourceDStream = sc.socketTextStream("localhost", 9999, StorageLevel.MEMORY_ONLY)
    val result = sourceDStream.transform(rdd => {
      val df = rdd.map(line => {
        val splits = line.split("\\W+")
        (splits(0),splits(1))
      }).toDF("name","age")
      df.createOrReplaceTempView("tempTable")
      val r = spark.sql("select * from tempTable")
      r.rdd
    })
    result.print()
    sc.start()
    sc.awaitTermination()
    spark.close()
  }
}
```

## 对接Kafka进行SQL查询

```scala
import kafka.serializer.StringDecoder
import org.apache.kafka.clients.consumer.ConsumerConfig
import org.apache.spark.SparkConf
import org.apache.spark.sql.{Row, SparkSession}
import org.apache.spark.streaming.dstream.{DStream, InputDStream}
import org.apache.spark.streaming.kafka.KafkaUtils
import org.apache.spark.streaming.{Seconds, StreamingContext}

object WordCount {
  def main(args: Array[String]): Unit = {
    val conf = new SparkConf().setMaster("local[*]").setAppName("WordCount4")
    val sc = new StreamingContext(conf, Seconds(5))
    val spark = SparkSession.builder().getOrCreate()
    import spark.implicits._
    //Kafka参数
    val brokers = "hadoop101:9092,hadoop102:9092,hadoop103:9092"
    val topic = "sparkstreaming"
    val group = "mouzwang"
    val kafkaParams = Map(ConsumerConfig.GROUP_ID_CONFIG -> group, ConsumerConfig.BOOTSTRAP_SERVERS_CONFIG -> brokers)
    //泛型1,2:k,v的类型  泛型3,4:k,v的解码器
    val sourceDStream: InputDStream[(String, String)] = KafkaUtils.createDirectStream[String, String, StringDecoder, StringDecoder](sc, kafkaParams, Set(topic))
    val resultDF: DStream[Row] = sourceDStream.transform(rdd => {
      val df = rdd.map {
        case (_, v) => (v.split("\\W+")(0), v.split("\\W+")(1))
      }.toDF("name", "age")
      df.createOrReplaceTempView("temp_user")
      val result = spark.sql("select age,count(name) from temp_user group by age")
      result.rdd
    })
    resultDF.print
    sc.start()
    sc.awaitTermination()
    spark.close()
  }
}
```

启动Kafka,向sparkstreaming主题生产数据,以下为样例:

```sh
bin/kafka-console-producer.sh --broker-list hadoop101:9092 --topic sparkstreaming
>wang 20
>wang 20
>yu 21
```

此时控制台输出结果为

```text
Time: 1569478945000 ms
-------------------------------------------
[20,2]
[21,1]
```

## 总结

用Spark Streaming处理数据时可以选择更加熟知的SQL风格写法,不过这样写的代码不如直接调用函数进行处理来的方便,以上的测试都有一个痛点,那就是只能输出当前这个时间周期内输出数据的计算结果,在后面的博客中我会使用有状态转换操作的函数来保留原来计算的状态,从而解决这个问题

      
    
    
    
    

    

    
    
    
    
        -------------本文结束感谢您的阅读-------------

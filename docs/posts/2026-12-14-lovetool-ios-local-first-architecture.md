---
title: LoveTool 架构笔记：用 SwiftUI 与 SwiftData 打造本地优先的 iOS 生活工具箱
date: 2026-12-14
category: 独立开发
tags:
  - iOS
  - SwiftUI
  - SwiftData
  - LoveTool
  - 独立开发
description: 拆解开源 iOS 项目爱情工具箱（LoveTool）的整体设计：如何把多账本 AI 记账、地图与地球回忆、自我复盘收拢在清晰的本地优先数据边界内，以及 SwiftData V2→V4 显式迁移、桌面组件与 Personal Team 自动续签实践。
---

# LoveTool 架构笔记：用 SwiftUI 与 SwiftData 打造本地优先的 iOS 生活工具箱

[LoveTool（爱情工具箱）](https://github.com/mouzwang/LoveTool) 是我一直在持续打磨的一款原生 iOS 生活工具，基于 **SwiftUI** 与 **SwiftData** 构建（最低支持 iOS 17）。

做它的初衷很直接：日常里最高频的三件事——**记账、存回忆、做复盘**——原本散落在三四个不同的 App 里，要么广告太多、要么强制云同步让人对隐私不放心、要么每次记一笔账都要点好几层菜单。既然自己会写代码，不如把它们收敛进一个只服务于真实生活、数据握在自己手里的原生工具箱里。

## 一、三个核心场景如何收敛到同一个首页

LoveTool 的首页只保留三个入口，对应三种不同的日常心境：

1. **记账（Ledger）**：支持多账本、多资产账户、收支统计、交易录入与编辑、周期记账、退款与交易元数据。同时支持接入用户自行配置的 AI 模型，提供对话记账与截图快捷入口，减少手动点选分类的摩擦。
2. **回忆（Memories）**：用地图、3D 地球与照片卡片把一起去过的地方和日常瞬间串起来，支持随时补充编辑，全部照片与记录素材只保存在本机。
3. **改进自己（Growth）**：导入自己的经验文本并做本地检索，基于真实来源开展对话，在人工确认后再沉淀为复盘记录；同时配套了语音快捷指令和中号桌面小组件（WidgetKit），在锁屏或主屏就能看到最近一次成功回答的精简建议。

## 二、清晰的分层结构与 ToolRegistry

为了避免多工具合集越写越臃肿，仓库采用了按职责拆分清晰的模块化分层：

```text
LoveTool/
├── App/                 # 应用启动入口与 AppBootstrapper 种子引导
├── Core/
│   ├── Theme/           # AppTheme 统一色彩、字号与圆角规范
│   ├── Database/        # SwiftData @Model 实体、容器恢复与 Schema 迁移
│   └── ToolRegistry/    # ToolboxTool 协议与工具注册中心
├── Domain/              # 领域枚举、LedgerMath 精确计算、LedgerScope 账本边界
├── Features/            # Growth / Ledger / Memories / Settings / Toolbox
└── Migration/           # SuishoujiImporter 随手记表格导入与幂等校验
```

几个在真实迭代中非常有价值的工程约定：

- **财务金额绝不用浮点数裸算**：在 `Domain/LedgerMath.swift` 统一收敛精确计算与四舍五入防溢出逻辑，避免账本汇总与跨账本转账出现精度漂移。
- **统一的账本可见范围（`LedgerScope`）**：普通流水和跨账本转账通过同一套边界规则计算可见性，统计页、列表页和导出逻辑不会各算各的账。
- **SwiftData 显式 Schema 迁移**：在 `Core/Database/LedgerSchema.swift` 中维护从 `V2 -> V3 -> V4` 的显式版本演进计划，确保老设备升级时数据结构平滑迁移、不丢账单。

## 三、把「数据边界」写进架构契约

工具类产品要能长期放心使用，**数据边界**必须在一开始就讲清楚，而不是事后补救：

- **原文、账务数据与完整对话默认留在设备本地**；桌面小组件只读取本地生成的结果快照，不直接发起网络请求。
- **在线 AI 能力按需触发**：只有当用户主动开启并配置了自己的模型服务商后，才发送完成当前记账或问答所需的最小必要上下文。
- **代码仓库零真实隐私**：仓库中仅保留代码、通用说明与合成测试数据，单元测试与 UI 测试全部使用合成数据集运行，绝不依赖本机真实账单或生产数据库。

## 四、给独立开发者的实用彩蛋：Personal Team 自动续签

对于自用为主、暂不上架 App Store 的个人 iOS 工具，7 天签名过期是最影响幸福感的痛点。为此我在 LoveTool 仓库中配套了一套 `scripts/auto_resign.sh` + `scripts/install_auto_resign.sh` 自动化工具链：

- 定时检测描述文件是否临近过期以及配对真机是否可达；
- 条件满足时自动在 Mac 上触发构建、签名校验（含主应用与小组件共享容器权限检查）并无感覆盖安装，**完整保留现有本地数据容器**；
- 手机不在身边时自动延后等待下一次检测，构建或安装异常时主动发送系统通知。

## 结语

比起堆砌炫酷的演示效果，做一个自己每天都会打开、每次打开都觉得顺手的工具，其实是更考验耐心的工程练习。LoveTool 的代码、架构文档和变更日志都在 GitHub 公开维护，欢迎交流指正：

- GitHub 仓库：[https://github.com/mouzwang/LoveTool](https://github.com/mouzwang/LoveTool)

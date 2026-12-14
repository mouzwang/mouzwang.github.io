---
layout: doc
title: 关于我
description: 关于王鱼（mouzwang）：软件工程师、大数据与 iOS 独立工具探索者。
editLink: false
lastUpdated: false
sidebar: false
prev: false
next: false
---

# 关于我

<div class="about-card">
  <img src="/images/avatar.jpg" alt="王鱼头像" width="84" height="84" />
  <div>
    <h2>王鱼（Mouzwang）</h2>
    <p>软件工程师 · 大数据工程实践者 · iOS 独立工具探索者</p>
  </div>
</div>

你好，很高兴在这里遇见你。

这个站点最初建于 2019 年，当时用来记录自己阅读 Apache Spark 源码、排查 Hive 数据倾斜与学习实时计算的一手笔记。时隔多年重新把它拾起来，是因为我觉得——无论是底层系统排障，还是为自己和身边的人打磨一款顺手的生活工具，都值得有一个安静、持久、属于自己的地方慢慢沉淀下来。

## 我在关注与打磨的事情

- **本地优先的个人生活工具**：目前在持续迭代开源 iOS 项目 **[爱情工具箱（LoveTool）](https://github.com/mouzwang/LoveTool)**，用 SwiftUI 与 SwiftData 把多账本 AI 记账、地图回忆与个人复盘放进一个克制、数据留在本地的原生 App 里。
- **大数据与底层工程**：喜欢看清系统背后的真实机制——从 Spark Master/Worker RPC 注册流程到数据倾斜根因定位，习惯用事实、日志与源码说话。
- **AI 辅助工程与日常提效**：把大模型能力当作克制的杠杆，而不是炫技的装饰；更关心如何让 AI 真正融入记账、知识检索与日常复盘的最后一公里。

## 为什么继续写博客

代码会随着版本迭代被覆盖，但写下来的设计取舍、踩坑现场和复盘结论，常常会在几年后重新帮到自己，也可能恰好帮到搜索到这里的陌生人。

## 联系与订阅

- **GitHub**：[@mouzwang](https://github.com/mouzwang)
- **开源项目**：[mouzwang/LoveTool](https://github.com/mouzwang/LoveTool)
- **Email**：[mouzwang@qq.com](mailto:mouzwang@qq.com)
- **RSS 订阅**：[/feed.xml](/feed.xml)

<style scoped>
.about-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 20px 22px;
  margin: 20px 0 28px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.about-card img {
  width: 76px;
  height: 76px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--vp-c-border);
  flex-shrink: 0;
}

.about-card h2 {
  margin: 0 0 6px;
  padding: 0;
  border: 0;
  font-size: 19px;
}

.about-card p {
  margin: 0;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}
</style>

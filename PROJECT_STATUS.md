# PROJECT_STATUS：Cloud9 x JetBrains（Sky's The Limit）

更新：2026-12-30（马来西亚时间）

## 已完成
- 第 1 步：赛规核对
- 第 2 步：选题调研和 5 个创意（等选择）

## 证据
- 规则：https://cloud9.devpost.com/rules （2026-12-29 存档版本）
- JetBrains 官方博客：https://blog.jetbrains.com/blog/2026/11/17/sky-s-the-limit-the-cloud9-jetbrains-global-hackathon-is-back/
- 已有同类参赛作品：https://devpost.com/software/flick-60 、/scouted 、/skyflick 、/skyshot 、/sky-drill 、/afterwing
- 邮箱：收到 Devpost 欢迎邮件；未找到 JetBrains 试用码邮件

## 关键赛规
- 开发期：马来西亚时间 2026-11-18 03:00 至 2027-01-13 03:00
- 第 3 类 Event Mini Game；至少用一个 JetBrains 工具
- 公开仓库加开源许可证、可试玩版本、英文说明、3 分钟内 YouTube 视频

## 已定的决定
- 一个人参赛，已满 18 岁
- 第 3 类小游戏

## 阻碍 / 待确认
- JetBrains 试用码未到（邮件称报名后 5 个工作日内发）
- 没有仓库和项目目录

## 下一步
- 第 5 步开发完成并打磨：两档分辨率（1366×768 / 1920×1080）无滚动条；45 秒自动开始、30 秒空闲返回实点验证；verdict 颜色、敌人出生动画、核心受击效果已加
- 证据：`npx tsc` 0 错误；`npx vitest run` 17/17 过；Playwright 全流程无脚本错误
- 两个本地 commit：`0149ddd`（主体）、打磨轮
- 详细过程和坑见 AI_SHOWCASE.md
- 接着做：PLAN 第 10 步——独立子代理对照 SPEC.md 和评分项复查，清问题清单；然后 README/许可证/部署准备。【停】等确认

## 原型修复记录（2026-12-30，design/prototype.html）
- 已修：停在加载页；Play 回到开始页；隐藏元素仍显示；横向网格线画歪；路线穿过障碍；点击格子与放置格子错位
- 证据：无界面浏览器走通 开始 → 放 3 个道具 → Lock in → 结果 → Play again，无脚本错误；1920x1080 下放置位置正确
- 未测：排行榜保存、空数据和错误状态、45 秒自动开始、30 秒自动返回、真实浏览器里的手感
- 未完成：没有可见的战斗过程。推演是瞬间算完的，结果页只让没被击倒的敌人移动，全部守住时画面静止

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
- 独立复查完成：4 个发现已修（摆放顺序影响结果→normalizePlaced + 回归测试；levelIdx 不重置；playRAF 不清空；空昵称存 ??? 接受为街机惯例）
- 用户报告的播放 bug 已修：敌人每帧重建导致出生动画重启卡在 scale(0)；改为只在首帧加 spawn class。弹道和核心受击检查无同类问题
- 浏览器截图证据：战斗中敌人可见推进、雾内减速、哨塔弹道可见；结果页 Held 正常
- 证据：`npx tsc` 0 错误；`npx vitest run` 18/18 过；Playwright 无脚本错误
- 发布材料完成（`1926dc3`）：英文 README（玩法/运行/评委步骤）、MIT LICENSE、docs/ 三张游戏截图
- 生产构建验证：`npm run build` 成功（gzip 后 JS 4.8kB），相对路径 `./assets/`，dist 起服务后 Playwright 全流程无错误
- 已发布：https://totolindev.github.io/lockdown/ （公开仓库 github.com/TotoLinDev/lockdown，gh-pages 分支部署）
- 上线验证：Playwright 走完整流程（Play → 布置 → Lock in → Held），0 console error
- 备注：OAuth token 无 workflow scope，Actions 工作流推不了 → 改用 gh-pages 分支（dist subtree push）；main 分支不含 dist
- 接着做：第 8 步视频——3 个叙事方向。【停】等确认

## 原型修复记录（2026-12-30，design/prototype.html）
- 已修：停在加载页；Play 回到开始页；隐藏元素仍显示；横向网格线画歪；路线穿过障碍；点击格子与放置格子错位
- 证据：无界面浏览器走通 开始 → 放 3 个道具 → Lock in → 结果 → Play again，无脚本错误；1920x1080 下放置位置正确
- 未测：排行榜保存、空数据和错误状态、45 秒自动开始、30 秒自动返回、真实浏览器里的手感
- 未完成：没有可见的战斗过程。推演是瞬间算完的，结果页只让没被击倒的敌人移动，全部守住时画面静止

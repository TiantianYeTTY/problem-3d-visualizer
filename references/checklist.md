# 交付质检清单

每次交付前逐项打勾，全部通过才交付。

## A. 语法与结构
- [ ] 提取页面内 app JS（跳过内嵌 three.js）执行 `node --check` 通过
- [ ] `grep -c` 确认关键函数定义齐全：elevA/elevB/minis/svg3/renderElev/render2d/hl2d/goto/animate/poseAt/shapePrism（无"定义被区间替换吞掉"）
- [ ] HTML 首行 `<!-- Designed by TiantianYe -->`；footer 署名存在
- [ ] 标题样式统一（无特殊徽章/异色 span）

## B. 数学
- [ ] 页面出现的每一个尺寸/比值/结论都代入重算（比例化简、勾股、比较符号方向）
- [ ] 步骤讲解文字与官方解答（或自解）一致；引用的约束值（如 1:12、75cm）与题目原文一致

## C. 3D 场景
- [ ] 无共面构件（贴墙 2cm、相邻 2~3cm、台阶一体成型）
- [ ] 演示路径连续、贴合坡面、转角不越界（后轮不扫出平台）
- [ ] 每步相机预设合理（目标可见、无穿墙）
- [ ] 透明体 renderOrder/depthWrite/polygonOffset 正确，无闪烁

## D. 平面分析（逐步骤截图核对）
- [ ] 每个步骤只出现该步标注，未出现的**完全不渲染**
- [ ] 常显元素：地面/连廊简线/台阶轮廓/"连廊""台阶""入口平台"文字
- [ ] 全部文字无裁切（尤其 viewBox 上缘/右缘）、无相互重叠
- [ ] 图A/图B 按步骤互斥显示
- [ ] 滑杆步骤红线随 3D 滑杆实时变化

## E. 交互
- [ ] 12 步（或实际步数）逐步点击走通，相机过渡平滑
- [ ] 滑杆：自动过渡播完可自由拖动，3D 与平面图同步
- [ ] 动画按钮："开始"绿色 → 运行/翻车/结束状态机正确 → 恢复"▶ 开始"
- [ ] 原题图点击弹灯箱，遮罩/Esc 关闭
- [ ] 步骤条 prev/next/dots/自动讲解 全部可用

## F. 脚本自检（自动化）
```bash
# 语法检查（跳过内嵌 three.js）
python3 - <<'PY'
import re
src=open('<html路径>').read()
scripts=re.findall(r'<script>(.*?)</script>',src,re.S)
open('/tmp/app_check.js','w').write('\n;\n'.join(scripts[1:]))
PY
node --check /tmp/app_check.js
```
```bash
# 逐步骤截图（见 scripts/selfcheck_playwright.py）
python3 scripts/selfcheck_playwright.py <html路径> <步数> <输出目录>
```

## G. 部署（如用户要求）
- [ ] cp 定稿 → deploy/index.html → commit → push → Pages API → 轮询 built → curl 200
- [ ] 线上首行含署名注释

## H. 几何一致性与方位（地板转角项目新增，详见 format-rules.md 六/七）
- [ ] **方位与原题图一致**：甲乙象限/角位置/墙向逐项对照原题图（3D 默认视角 + 2D 平面图各扫一遍）
- [ ] **固定视角**：同场景内切步相机参数逐值不变（r/th/ph 断言）；跨场景仅平移；全部点标签探针 in-frame
- [ ] **数据标注边栏**：默认全不勾选且 3D 无数据信息（点字母常显）；按步骤过滤条数逐一断言；全选开关双向可用；勾选跨步持久；场景门控正确
- [ ] **点字母累计**：12 步字母集合逐一对拍（无重复字母、无中途消失）
- [ ] 浏览器探针遍历 scene：geometry position 全 isFinite（NaN 拦截，防 add 漏参/扁平数组误传）
- [ ] 每构件记 userData.home；导航回归：同一步反复进出两遍，构件位置逐毫米一致
- [ ] 板材/构件尺寸审计：node 复算边长与 shoelace 面积（切后=毛板−废料）；同一构件跨步骤尺寸一致
- [ ] 同类构件颜色一致性：顶/侧面取色对比；shoelace 绕向符号审计（本引擎负=外向）；浅色构件核对"受光倍率×底色"无钳白
- [ ] 显隐状态回归：动画播完 → 切标注开关 → 显隐逐项断言（防 SAWVIS 类幽灵复活/残留线框）
- [ ] 掠射阴影细杠：低机位扫几帧检查（或直接 sun.shadow.normalBias≥2）
- [ ] 截图脚本等待表与 anim.dur 同步（长动画步骤等足全程再截，防"假 bug"误判）
- [ ] 3D 虚线=盒体拼段（截面≥3cm）；辅助线对照官方解答逐条核对无遗漏
- [ ] 重播类按钮保留用户视角（goto keepCam），仅重播动画；解说卡在舞台下方不遮画面

# 模板套件使用指南（结构定稿 · 只换题目内容）

> 本套件 = 「地板转角切割拼接」定稿的完整源码。**页面结构、样式、3D 引擎、交互、构建流程全部已定稿**——新题目只重写「题目定制区」的数据与讲解文字，其余逐字节复用。
>
> 定稿参照（成品效果）：[`地板转角切割拼接-定稿参照.html`](./地板转角切割拼接-定稿参照.html)——双击离线可开，改版式前先看它的实际呈现。

## ⚡ 两条强制守则（用户明令，违者返工）

### 守则一：固定视角，与原题图一致
> "3D空间中，我需要视角和题目所给的图的视角一致的，然后这个视角固定不动，不要切换一步视角就变化。视角需要始终固定住。"

实现（已固化在 app.js 引擎中）：
- `FIXCAM`（各场景取景中心）+ `FIXOFF=[0,680,260]`（正南上方近俯视偏移，CSS 镜像后=北朝上、东在左，与原题图方位一致）。
- 启动时后处理覆盖所有 STEPS 的 cam：**同一场景内切换步骤相机零运动**；仅跨场景（如场景1→场景2）平移取景中心，角度/距离/高度不变。
- 手动旋转/缩放允许（探索用），"默认"按钮回到固定机位；重播按钮 `goto(cur,true)` 不动相机。

### 守则二：数据标注边栏（勾选制）
> "我需要再做一个'数据标注'边栏（放在3D空间旁边）：边栏中的内容为全部数据信息，比如'AD=a=45'等等，按照顺序一条一行，前方有一个勾选框。然后默认3D空间中就不要出现数据信息了，仅保留点的字母，点的字母始终出现。仅边栏中被勾选的数据才在空间中显示，不勾选就不显示，默认全部不勾选。"

实现（已固化）：
- `.stage-row` = 3D 舞台(flex:1) + `#dataSide` 边栏(272px)；`#narr3d` 解说卡在舞台**下方**。
- 边栏按**当前步骤过滤**：只列本步涉及的数据（DIMS/数据NOTES 的 `sg` 组 ∩ 当前步 labs），空列表显示"本步骤没有数据标注"。
- 每条一行 = 勾选框 + 数据文本；**默认全部不勾选** → 3D 中无任何数据信息。
- 头部 **全选** 按钮 = 单开关（全选 ↔ 取消全选，文案随状态切换，跨步保持勾选）。
- **点的字母（.pt 标签+球）永远不按步骤隐藏**：场景内累计显示——`PTS` 每项 `w:[first,last]`（0-based 步窗口），一旦出现保留到场景末；字母复用冲突处用窗口收窄换名衔接（见 app.js PTS 注释）。
- 勾选可见性 = `SIDCHK.has(sid)` + 场景组（gIntro/gS1/gS2）门控；SIDCHK 跨步持久。

## 目录

```
templates/
├── 地板转角切割拼接-定稿参照.html   ← 成品效果（只读参照，勿改）
├── build/
│   ├── three.min.js                ← three.js r128（直接复用，不重找）
│   └── build.js                    ← 组装脚本：src 三件 + three.min.js + 原题图 base64 → 单文件 HTML
└── src/
    ├── style.css                   ← 全部样式（定稿，一般不动）
    ├── body.html                   ← 页面骨架（只换标题/图例/info 页文字）
    └── app.js                      ← 引擎（定稿）+ 题目定制区（每次重写）
```

## 组装

```bash
# 1. 原题图渲染为 jpg（workbuddy-pdf -f png --dpi 300 后裁切/转 jpg）
# 2. 组装（build.js 内 IMG 列表指向你的裁切图；无图可置空数组）
node templates/build/build.js <图片所在目录>
# 产出：单文件 HTML（three.js 与图片全部内嵌，双击离线可用）
```

## 结构定稿清单（这些内容不需要每次重写）

### 页面骨架（body.html）
- header：h1 = `Oli教室专用 · <题目名> · 3D空间可视化讲解`（只换题目名）；.tabs 三页签；.stepbar（prev/dots/next/stepTitle/↻重播/▶自动讲解）。
- view-3d：`.stage-row`（#stage3d 含 .legend 图例+.ctl 视角按钮+#labelLayer；#dataSide 数据边栏）+ #narr3d 解说卡（舞台下方）。
- view-2d：#c-elev 平面分析 + #c-minis 三问速查 + #c-why 思路说明。
- view-info：题目原文 / 解题方案 / 官方解答 / 原题扫描图（点击灯箱）。
- #lb 灯箱；footer（无署名——署名只在 HTML 首行注释）。

### 3D 引擎（app.js，逐字节复用）
- 材质与几何：`lam/slabGeo/mkSlab/mkWall/mkSaw/mkKerf`（墙=Lambert 0x92989d——底色已按受光 1.406 倍校准防钳白；板=Lambert；锯=高对比三色）。
- 标注：`addLbl`（点=立体球 r5 0xff3d00+字母）、`dashLine`（**盒体拼段粗虚线** dash13/gap8，WebGL 1px 不可调）、`dimLine`（尺寸线+文本，写入 SIDCHK 门控）。
- 场景：`init3d`（雾/半球光 0.85/方向光 0.75 castShadow/地面/网格——**灯光参数定稿勿动**，底色深浅按"受光倍率×底色"校准防钳白）。
- 显隐：`applyVisibility`（pt=场景+w 窗口；dims/notes=SIDCHK+场景组；板件=m3 组）+ SAWVIS 状态机。
- 动画：`resetOffsets`（home 归位防漂移）、`startAnim/tickAnim`（axis 相位+v0/v1 矢量相位+saw 锯切分支+hideAtStart/hideAtSwap/showAtSwap）、结束保持最终帧。
- 交互：`bindPointer`（dx 取反适配镜像）、`goto(i,keepCam)`、`updateSidebar`、`bindUI`。
- 呈现层镜像：CSS `#stage3d canvas/#labelLayer{scaleX(-1)}` + `.lbl{translate(-50%,-50%) scaleX(-1)}`（文字双翻正读）；2D SVG `<g transform="translate(W,0) scale(-1,1)">` + svTxt 逐字反翻（MIR2D 开关）。

### 样式（style.css）
全部类名与配色已定稿（含 .lbl 镜像、#dataSide、.ds-item、.stage-row、narr3d、note 卡、灯箱、响应式）。

## 题目定制区（每次重写，app.js 内有分区注释）

| 区块（app.js 注释锚点） | 内容 | 要点 |
|---|---|---|
| `场景常量` | 场景布局坐标、板件尺寸、派生点（add 派生） | 单位 cm；y 向上；尺寸"钉死"——同一构件跨步骤长宽不变 |
| `12步讲解` STEPS | t/mode/m3/labs/anim/x | labs 含场景组（gS2 注入已自动化）；anim 相位见 C 节规则 |
| `3D 标注数据` PTS | 点名/坐标/组/**w 显隐窗口** | w=[first,last] 0-based；字母复用冲突用窗口换名衔接；同名两点不同窗口 |
| 同上 DIMS | 尺寸线 a/b/off/**sid+sg**+g(场景组) | sid 全局唯一；sg=出现步骤的 labs 组 |
| 同上 POLYS | 虚线构造线 pts/col/g | 接触线/切割线/辅助线，对照官方解答逐条核对 |
| 同上 NOTES | 解释卡/数据卡 p/t/g/**sid(数据型)+sg** | 数据型卡进边栏；解释卡按步显隐 |
| `场景初始化` buildScene | mkSlab/mkWall/mkSaw 调用 | 板件点序绕向：本引擎 shoelace 负=外向；贴墙留缝防共面 |
| `2D 平面分析` elev* 函数 | 与 3D 同源的做题简图 | MIR2D=true 走镜像；文字经 svTxt 自动反翻 |
| `FIXCAM` | 各场景取景中心 | 取场景包围盒中心；FIXOFF 定稿勿动；改后探针验证全部点 in-frame |
| body.html | h1 题名/.sub/.src、图例文字、info 页原文与解答、原题图 | 署名只在首行注释 |

## 定稿已踩平的坑（详见 references/format-rules.md 六/七）

- 钳白：受光倍率(≈1.4)×底色 >1 的面整面变白——浅色构件底色按此校准（墙 0x92989d）。
- 点序绕向：shoelace 负=外向；环形点列 reverse 无效须手工重排；全局统一=越权。
- 动画：home 归位防漂移；换装显隐三段配对+SAWVIS；跨轴路径 v0/v1 链式；残留线框=Edge 未同切。
- 尺寸钉死：node 脚本复算边长/shoelace 面积；字母复用冲突用 w 窗口换名。
- 截图自检：等待表与 anim.dur 同步；方位/点标签/边栏逐项断言（见 references/checklist.md H）。

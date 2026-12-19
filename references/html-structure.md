# HTML 文件结构规格与部署（地板转角定稿架构）

> 本文档描述**当前定稿架构**（来源：地板转角切割拼接定稿，2026-12-19）。模板套件 `templates/src/` 就是本规格的可运行实现——新题从它起步，只填题目定制区。

## 一、整体骨架
```
<!-- Designed by TiantianYe -->        ← 文件第一行（唯一署名位置，footer 严禁渲染）
<!DOCTYPE html><html lang="zh-CN">
<head> 全部样式（style.css 定稿；标签系统 .lbl 带镜像；边栏 #dataSide；灯箱 #lb；响应式）</head>
<body>
  header
    .hd-r1：h1（Oli教室专用 · <题目名> · 3D空间可视化讲解） + .sub + .src
    .tabs：3D空间 / 平面分析 / 题目与原图
    .stepbar：‹ dots › + #stepTitle + ↻重播(#replayBtn) + ▶自动讲解(#autoBtn)
  .wrap
    section#view-3d
      .stage-row
        #stage3d：#webglfail + .legend(图例) + .ctl(视角4按钮+标注开关) + #labelLayer
        aside#dataSide：.ds-h(数据标注 + 全选开关) + #dsList（按步骤过滤的勾选列表）
      #narr3d：.nt(步骤标题) + .nx(讲解 HTML)   ← 舞台下方文档流，严禁悬浮遮挡画面
    section#view-2d：#c-elev(平面分析 #boxA/#boxB 互斥) + #c-minis(三问速查表) + #c-why(思路说明)
    section#view-info：题目原文 / 解题方案 / 官方解答 / 原题扫描图(.figrow 点击灯箱)
  #lb 灯箱 + footer（无署名）
  <script> 内嵌 three.min.js(r128) </script>
  <script> 全局数据(常量/STEPS/PTS/DIMS/POLYS/NOTES) </script>
  <script> 3D 引擎 </script> <script> 2D 平面分析 </script> <script> 步骤引擎与 UI </script>
</body>
```

## 二、呈现层镜像（方位与原题图一致的实现）
- 3D：`#stage3d canvas{transform:scaleX(-1)}` + `#labelLayer{transform:scaleX(-1)}` + `.lbl{transform:translate(-50%,-50%) scaleX(-1)}`——画布与标签层同翻、标签内容双翻=**文字正读、位置镜像**。
- 2D：SVG 内容包 `<g transform="translate(W,0) scale(-1,1)">`，svTxt 逐字 `transform="translate(2x,0) scale(-1,1)"` 反翻（模块开关 `MIR2D`，无镜像需求的图置 false）。
- 指针 dx 取反（旋转与平移两处），保持拖拽手感。
- 效果：北朝上、东在左，与原题图方位逐项一致；不动世界坐标，绕向/灯光/标注定稿零风险。

## 三、固定视角（不随步骤切换）
```js
const FIXCAM={intro:[-130,0,315], s1:[-575,0,143], s2:[378,0,146]};  // 各场景包围盒中心
const FIXOFF=[0,680,260];   // 正南上方近俯视；CSS 镜像后=北朝上、东在左
// 启动后处理：覆盖全部 STEPS[i].cam；同场景内切步相机零运动，跨场景仅平移中心
STEPS.forEach((st,i)=>{ const t=FIXCAM[sceneKey(i)];
  st.cam={t:[...t], p:[t[0]+FIXOFF[0], t[1]+FIXOFF[1], t[2]+FIXOFF[2]]};
  if(st.m3.includes('gS2')&&!st.labs.includes('gS2')) st.labs.unshift('gS2'); });
```
- `viewPreset('default')` 返回固定机位；俯/侧/正面按钮=手动探索；"默认"一键回固定机位。
- 首版裁切教训：目标必须取**场景包围盒中心**，r 取 728 量级，交付前探针断言**全部点标签 in-frame**。

## 四、数据驱动标注系统（四类常量）
```js
const PTS=[  {n:'O',p:[180,-40],g:['gS2L','gS2P','gS2C','gH1','gH3','gJN'],c:'key',by:1,w:[3,11]}, ... ];
const DIMS=[ {n:'OC＝2a＝90',sid:'dim-oc',sg:['gS2C','gS2S'],a:[x,REFY,z],b:[x,REFY,z],off:[...],g:['gS2']}, ... ];
const POLYS=[{n:'obLine',pts:[[x,9,z],[x,9,z]],g:['gS2L'],col:0x8e44ad}, ...];   // 虚线构造线
const NOTES=[{n:'nTan2',sid:'note-tan2',sg:['gS2S'],p:[x,y,z],t:'tan∠BOQ＝…',g:['gS2'],cls:'note good'}, ...];
const PTC={key:0xff3d00, aux:0x1565c0, wall:0x6b4f2a};   // 点球颜色
```
- **PTS**：点=立体球(r5, 0xff3d00)+字母；`by:1` 表示点在板面上（球 y=BALL_Y、字母 y=LET_Y）；`w:[first,last]`（0-based 步索引）=**累计显隐窗口**——场景内一旦出现不隐藏，字母复用冲突用窗口换名衔接；`sc`（intro/s1/s2）由组名自动推导。
- **DIMS**：尺寸线（LineSegments 两端 tick）+ 文本；`sid` 全局唯一（边栏勾选）、`sg` 出现步骤的 labs 组（边栏过滤）、`g` 场景组（3D 门控）。
- **POLYS**：虚线构造线，`dashLine` 用**盒体拼段**（BoxGeometry dl×3×3，dash13/gap8，y+1.4 抬离板面）——WebGL 线宽固定 1px 不可调。
- **NOTES**：`cls:'note info|good|bad'` 卡片；**数据型**（含数值结论）带 `sid+sg` 进边栏；**解释型**按步显隐（g 走 labs）。
- 不再有 AREAS——区域文字并入 NOTES。

## 五、显隐三重门控（applyVisibility）
```js
LABS:  pt 类   → labelsOn && l.sc===sceneOf() && w 窗口含 cur      // 点字母不按步隐藏
       非 pt   → labelsOn && SIDCHK.has(l.sid) && l.g∩labs ≠ ∅
LINEOBJS:      → SIDCHK.has(l.sid) && l.g∩labs ≠ ∅                 // dim 线同 sid 门控
M 板件:        → l.g∩m3 ≠ ∅（+ SAWVIS 状态机覆盖）
```
- 边栏：`updateSidebar()` 按 `labs ∩ sg` 过滤只列**当前步骤**的数据；空列表="本步骤没有数据标注"；全选按钮=单开关（全勾↔全取消，文案随状态与列表重建同步）；SIDCHK 跨步持久。
- 场景组注入：启动后处理给场景 2 各步 labs 注入 `gS2`（边栏按场景显隐靠它）。

## 六、步骤引擎
```js
function goto(i,keepCam){
  cur=…; 清空 SAWVIS; resetOffsets();        // home 归位防漂移 + 重置锯切状态
  applyVisibility();
  if(st.anim)startAnim(); else ANIM=null;    // 进入即自动播放，结束保持最终帧
  if(!keepCam){ cam.gTgt.set(...st.cam.t); goalFromPos(st.cam.p); }  // 重播时保留视角
  更新叙述卡/步骤条/dots; updateSidebar(); render2d();
}
```
- STEPS 每步：`{t标题, mode, cam(被 FIXCAM 覆盖), m3(3D 构件组), labs(标注组+场景组), anim, x(讲解 HTML)}`。
- 动画相位两种：`axis` 轴向相位（同轴链式 d0 衔接）、`v0/v1` 矢量相位（跨轴路径，**v0[后]=v1[前]** 保连续）。
- 锯切/换装：`anim.saw={name,kerf,a,b,len,t0,t1,swap,ky,kh,hideAtStart,hideAtSwap,showAtSwap}`——swap 瞬间毛板→切口板+废料，**板体+Edge 用 sawVis 统一切**（防残留线框）；SAWVIS 意图表让"标注开关"不会复活状态机隐藏的构件。
- 叠放切割：抬升相位（axis[0,1,0]）+ 下层滑入 + 一刀穿两层 + 废料飞往展示位（v0/v1 落地，不悬空）。

## 七、构件与材质定稿
- 墙：Lambert **0x92989d** + receiveShadow（底色按受光倍率校准——顶面受光 1.406×底色=浅灰不钳白；侧面中灰；阴影更暗=自然梯度）；高 24（不遮 7.6 厚板）。
- 板：Lambert；甲板 0xd9a05b / 乙板 0x8fb573（顶面过曝后的呈色即定稿观感，勿再调灯）；描边 EdgesGeometry(geo,8)。
- 锯：高对比三色（深灰锯片 0x37474f+红锯齿 0xd84315+琥珀手柄 0xf9a825，整体 scale 1.6）。
- 地面 0xd4dee5 + GridHelper；背景 0xe6edf4；雾 Fog(0xe6edf4,2600,4800)。
- 灯光定稿勿动：Hemisphere 0.85 + Directional 0.75（shadow 2048/PCFSoft/bias-0.0004/**normalBias 3**——掠射面细杠靠它）。**受光倍率×底色>1 的面整面钳白**——浅色构件底色按此校准。
- 点序绕向：shoelace 负=法线外向（正确）；正=inside-out 偏暗。环形点列 reverse 无效，须手工重排。

## 八、平面分析（做题示意图）
- 两张图按场景互斥（elevPlanks/elevS1/elevS2），`MIR2D=true` 走 SVG 镜像组，文字经 svTxt 自动反翻。
- 字号：点 15 / 尺寸 13.5 / 说明 13.5；dim 标签贴线；直角标记 ra2、角度弧手工定位防重叠。
- 与 3D 同源世界坐标（镜像由组变换承担），逐项对照原题图方位。

## 九、部署（GitHub Pages）
```bash
mkdir deploy && cp 定稿.html deploy/index.html && cd deploy
git init -b main && git add . && git commit -m "..."
gh repo create <repo-name> --public --source=. --push
gh api repos/<user>/<repo>/pages -X POST -f "source[branch]=main" -f "source[path]=/"
# 轮询 gh api repos/<user>/<repo>/pages 至 status=built；curl 验证 200
```
线上 URL：`https://<user>.github.io/<repo>/`。更新 = 重新 cp + commit + push（约 1 分钟生效）。

## 十、已知陷阱（构建期）
1. 区间批量替换包住其他函数定义会连环误删——替换后 grep 函数清单 + node --check；大段替换用 Edit 工具（python heredoc 三引号易冲突静默失败）。
2. `add` 类向量助手漏传系数、扁平数组误当点对数组 → 全场景 NaN——构建后浏览器探针遍历 geometry position 查 isFinite。
3. 测试导航用 `pg.evaluate('goto(i)')`；截图截容器 div 而非 svg（smooth scroll 竞态）；**截图脚本等待表与 anim.dur 同步**（长动画等足全程，防"假 bug"误判）。
4. three.min.js r128 UMD 约 600KB；原题图 JPEG q80~82 内嵌总量可控。

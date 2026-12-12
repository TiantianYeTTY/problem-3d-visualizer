# HTML 文件结构规格与部署

## 一、整体骨架
```
<!-- Designed by TiantianYe -->        ← 文件第一行
<!DOCTYPE html><html lang="zh-CN">
<head> 样式（浅色主题；标签系统 .lbl；滑杆 #slopeCtl；灯箱 #lb）</head>
<body>
  header：h1 标题（样式统一，无特殊徽章） + tabs(3D空间/平面分析/题目与原图) + 步骤条(‹ dots › + 标题 + ▶自动讲解)
  section#view-3d：#stage3d（legend + .ctl(视角/演示/标注) + #labelLayer + #narr3d + #slopeCtl + #webglfail）
  section#view-2d：做题示意图卡（#boxA / #boxB） + 辅助卡（三组数据 #minis / 为什么折返 bars / 坡度对比 #box3 / 校验清单 table / 拓展 details）
  section#view-info：题目原文 + 官方解答 + 原题扫描图（.figrow img，点击灯箱放大）
  #lb 灯箱 + footer 署名
  <script> 内嵌 three.min.js(r128) </script>
  <script> 全局数据 </script> <script> SVG 构建 </script> <script> 3D 引擎 </script> <script> 步骤引擎与 UI </script>
</body>
```

## 二、数据驱动标注系统（最有复用价值的骨架）
五类常量，**一份定义同时供 3D 标注与平面示意图使用**：
```js
const REF=125;                       // 标注参考平面 z
const PTS=[ {n:'A′',p:[490,0,REF],g:['gTri','gRampVC','gPtsSW'],c:'orig'}, ... ];
const DIMS=[ {n:'AB＝240',a:[490,0,REF],b:[730,0,REF],off:[0,-16,0],g:['gTri']}, ... ];
const POLYS=[ {n:'line840',pts:[[x,y,z],...],g:['g840'],col:0xc62828,dash:true}, ... ];
const NOTES=[ {n:'badgeOV',p:[x,y,z],t:'坡道OV：…✓',g:['gRampOV'],cls:'note good'}, ... ];
const AREAS=[ {n:'aCor',p:[-80,150,190],t:'连 廊',g:['gArea']}, ... ];
const PTCOL={orig:0xe65100,corr:0x00695c,sw:0x1565c0};
```
- `g` 是数组：同一标注可属于多个组；平面图渲染时 `data-g = g.join('|')`，显隐判断取交集。
- 3D 侧：DIMS 画"线+两端 tick+文字（mid+off×0.3）"；POLYS 用 LineDashedMaterial（computeLineDistances）；NOTES/PTS/AREAS 是带白晕的 div 标签（PTS 附带小色球）。

## 三、步骤引擎
```js
const STEPS=[ {t:'① 标题', mode:'orig', cam:{t:[x,y,z],p:[x,y,z]}, hl:['rampOrig'],
               labs:['gCorr','gTri','gArea'],           // 3D 标注组（显隐制）
               s2:['gA-DHE'],                            // 平面图组（display 显隐制）
               x:'讲解 HTML…'}, ... ];
function goto(i){
  cur=i; applyMode(st.mode);                             // 隐藏无关构件+ wheelchair/滑杆管理
  if(cur===滑杆步骤){ 显示 slopeCtl; setSlider(0); slopeAnim={t0,dur:2800,ease:easeIO}; }
  cam.gTgt.set(...st.cam.t); goalFromPos(st.cam.p);       // 相机插值过渡
  applyHighlight(st.hl); applyVisibility();
  更新叙述卡/步骤条/dots; hl2d(cur);                       // 平面图 display 同步
}
```

## 四、平面分析（做题示意图）——页面的灵魂
- **两张图按步骤互斥显示**：elevA（第 1~6 步，原坡道阶段）/ elevB（第 7~12 步，方案阶段）；`hl2d` 用 `display:none` 切换整图与组（**禁止淡显**）。
- 图内只画：地面线、连廊简线、台阶轮廓、坡道线/三角形 + **当前步骤的标注** + 场景词（连廊/台阶/入口平台）。
- 字号：点 15 / 尺寸 13.5 / 说明 13.5 / 区域词 14（ky=2.6 纵向放大，标题徽章一律不画）。
- dim 渲染：横 dim 标签在线下方 16px、竖 dim 在线侧 ±7、斜 dim 上方 10px——标签**贴线**，不悬空。
- 点标签用 PTOFF 手工错位表（每个点独立 dx/dy），这是防重叠的关键。
- 滑杆步骤画动态坡度线（读全局 sliderT），随 3D 滑杆实时变化。

## 五、部署（GitHub Pages）
```bash
mkdir deploy && cp 定稿.html deploy/index.html && cd deploy
git init -b main && git add . && git commit -m "..."
gh repo create <repo-name> --public --source=. --push
gh api repos/<user>/<repo>/pages -X POST -f "source[branch]=main" -f "source[path]=/"
# 轮询 gh api repos/<user>/<repo>/pages 至 status=built；curl 验证 200
```
线上 URL：`https://<user>.github.io/<repo>/`。更新 = 重新 cp + commit + push（约 1 分钟生效）。

## 六、已知陷阱（构建期）
1. 区间批量替换字符串时，区间若包住其他函数定义会**连环误删**——替换后必须 grep 核对函数清单 + node --check。
2. 新写的大函数引用常量前确认常量已定义（漏一个就整页 2D 挂掉）。
3. 测试脚本导航用 `pg.evaluate('goto(i)')`；截图截**容器 div** 而不是 svg 元素（smooth scroll 竞态导致 "element not attached"）。
4. 原题图 base64 内嵌是 5 张 ~30KB JPEG，总量可控；three.min.js r128 UMD 约 600KB。

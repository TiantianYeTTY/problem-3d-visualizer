# 3D 场景构建规范

单位一律 cm（1 场景单位 = 1cm）。坐标系约定：**x 向东、y 向上、z 向南（朝观察者）**。

## 一、布局设计方法
1. 把题目文字转成平面草图（纸上先画）：标出每个构件的 x/z 范围与高度。
2. 构件间**留缝**：贴墙构件与墙之间留 2cm、相邻构件之间留 2~3cm——任何共面都会 z-fighting 闪烁。
3. 台阶等多级构件**一个 shapePrism 整体成型**（凹多边形 profile），禁止相邻 box 拼（共面闪烁）。
4. 划定一条**标注参考平面**（如 z=125），让所有点/尺寸标注的 z 坐标一致——它与两车道之间的间隙重合时标注视觉上"贴"在构件上。

## 二、几何函数（可直接复制）
```js
// 直角三棱柱（楔形坡道）。highAtWest=true 时竖直高面在西侧
function wedgeGeo(x0,x1,z0,z1,h,highAtWest){ /* 顶点按面法线朝外排序，computeVertexNormals */ }
// 任意截面棱柱（凸/凹多边形都安全，用 Shape+Extrude；凹截面禁止扇形三角化）
function shapePrism(pts,depth){
  const shp=new THREE.Shape();
  pts.forEach((p,i)=> i?shp.lineTo(p[0],p[1]):shp.moveTo(p[0],p[1]));
  return new THREE.ExtrudeGeometry(shp,{depth:depth,bevelEnabled:false});
}
function edgesOf(geo,color,opacity){ /* EdgesGeometry(geo,8) + LineBasicMaterial */ }
```
- 楔形坡道截面顶点顺序决定法线朝向——排序错了面会黑/不可见；EdgesGeometry 描边解决辨识。
- 透明几何体：`transparent:true, depthWrite:false, renderOrder=4, polygonOffset(-2)`，多种透明体用 renderOrder 控制叠加顺序。

## 三、动态几何（滑杆/参数化）
- 参数变化频繁的构件（坡度滑杆）：`geometry.dispose()` 后重建 `shapePrism`，边线同理重建 `EdgesGeometry`。
- 滑杆自动过渡：全局 `slopeAnim={t0,dur,ease}`，animate 循环内推进 `setSlider(ease(el))`；用户 input 事件置 `slopeAnim=null`。
- 滑杆数学：`slope = lerp(最陡, 最缓, t)`；`run = rise/slope`；底端 x = 顶端x − run。

## 四、演示动画状态机（轮椅/主体）
```
idle --▶开始--> run --(安全)--> done --1s--> 自动回起点
                --(不安全,到达翻车点)--> flip --0.95s--> flipped(保持倒扣)
run 中点击 => 暂停；flipped/done 后点击 => 重置重跑
```
- 翻车：`rotation.x -= ease(f)*2.15`（绕组原点后仰 ~120°）+ 前段小颠簸 `y += sin(f/0.35*π)*15`；结束调用 finishWC(false) 保持倒扣。
- 路径 poseAt：折线/圆弧混合采样（步长 6cm）+ 累计弧长 + 二分定位 + 窗口切线；俯仰 `rotation.x = -atan2(ty, hypot(tx,tz))`，偏航 `rotation.y = atan2(tx,tz)`，Euler 顺序 'YXZ'。
- 圆弧掉头段圆心要向出口方向偏移，避免**后轮扫出平台边缘/扫进障碍物**。

## 五、标注参考平面与防重叠
- 所有标注点放在参考平面上（如 z=125）；正视图（平面分析）里它们落在同一条水平线上，靠手工 off 表错开。
- 3D 标签用 HTML div 投影（`pos.project(camera)`），白晕四向 text-shadow；每帧更新 + 视锥背面剔除。

## 六、相机与交互
- 自定义球坐标控制：target/theta/phi/radius + goal 阻尼插值；左键旋转、右键/ctrl 平移、滚轮缩放（系数 0.0026、范围 120~2600）、双指 pinch。
- 每步一个相机预设（target+position），goto 时 goal 插值过渡；另设 side/top/front 视角按钮。
- top 视角相机必须位于 target **正南方**（z 分量大于 target.z），否则俯视会旋转。

## 七、光照与配色
- Hemisphere 0.85 + Directional(阴影 2048, PCFSoft, bias -0.0004)。
- 地面浅灰蓝 #d4dee5、网格双色；建筑米白、构件主色：原坡道橙 #e0763e、新坡道绿 #76b47f、平台蓝 #7fb2e3——颜色要与新/旧/平台三种语义绑定且加深到可辨。
- 边线 EdgesGeometry 深色描边是"立体感"的关键。

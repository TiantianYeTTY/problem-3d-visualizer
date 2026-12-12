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

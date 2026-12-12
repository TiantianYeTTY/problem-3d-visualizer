# Designed by TiantianYe
# -*- coding: utf-8 -*-
"""【参考实现·交付自检】题目可视化 HTML 的逐步骤截图自检脚本 —— 换场景必须按以下步骤适配：
1. HTML_PATH 指向待检的定稿 HTML（单文件，内嵌 three.js）。
2. STEPS = 12：改为该题的实际步骤数；goto(i) 是页面步骤引擎的全局函数（本工作流生成的页面都提供）。
3. 截图对象：3D 页每步截全屏；2D 页按当前步骤截 #boxA（前半步骤）或 #boxB（后半步骤）——
   若你的页面容器 id 不同，改 BOX_A/BOX_B。
4. 输出目录：每步一张 PNG + 零 pageerror 时退出码 0。发现任何 pageerror / 截图缺失即返工。
用法：python3 selfcheck_playwright.py <html路径> <步数> <输出目录>
依赖：pip install playwright && playwright install chromium（或指向已有 chromium 可执行文件）。
"""
import asyncio
import sys
import os
from playwright.async_api import async_playwright

HTML_PATH = sys.argv[1] if len(sys.argv) > 1 else ""
STEPS = int(sys.argv[2]) if len(sys.argv) > 2 else 12
OUTDIR = sys.argv[3] if len(sys.argv) > 3 else "/tmp/p3d-selfcheck"
CHROMIUM = os.environ.get("P3D_CHROMIUM")  # 可选：显式指定 chromium 可执行文件

async def main():
    errors = []
    os.makedirs(OUTDIR, exist_ok=True)
    async with async_playwright() as p:
        launch = {"executable_path": CHROMIUM} if CHROMIUM else {}
        b = await p.chromium.launch(**launch)
        pg = await b.new_page(viewport={"width": 1280, "height": 900})
        pg.on("pageerror", lambda e: errors.append("PAGEERROR: " + str(e)))
        pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        await pg.goto("file://" + os.path.abspath(HTML_PATH))
        await pg.wait_for_timeout(1800)

        for i in range(STEPS):
            await pg.evaluate(f"goto({i})")
            await pg.wait_for_timeout(700)
            if i <= STEPS // 2 - 1:                      # 3D 全屏（前半步骤以 3D 为主）
                await pg.screenshot(path=f"{OUTDIR}/3d_step{i+1}.png")
            box = "#boxA" if i <= 5 else "#boxB"          # 平面分析容器（按需改 id）
            vis = await pg.evaluate(
                f"getComputedStyle(document.querySelector('{box}')).display")
            if vis != "none":
                await pg.locator(box).screenshot(path=f"{OUTDIR}/elev_step{i+1}.png")
            else:
                other = "#boxB" if box == "#boxA" else "#boxA"
                await pg.locator(other).screenshot(path=f"{OUTDIR}/elev_step{i+1}.png")

        # 辅助卡（按需改 id：#minis 三组数据 / #box3 坡度对比）
        await pg.evaluate(f"goto(0)")
        await pg.click(".tab[data-tab='2d']")
        await pg.wait_for_timeout(800)
        for sel, name in (("#minis", "minis"), ("#box3", "slope-compare")):
            try:
                await pg.locator(sel).screenshot(path=f"{OUTDIR}/{name}.png")
            except Exception as e:
                errors.append(f"screenshot {sel}: {e}")

        print("ERRORS:", errors if errors else "none")
        await b.close()
        sys.exit(1 if errors else 0)

asyncio.run(main())

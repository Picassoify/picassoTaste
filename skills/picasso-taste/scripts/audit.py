"""Measure a rendered page. Only the requested mobile toggle is activated."""
import argparse
import json
from pathlib import Path
import sys


def measure(page, options, width, height):
    page.set_viewport_size(dict(width=width, height=height))
    page.set_default_timeout(options.timeout)
    response=page.goto(options.url, wait_until="domcontentloaded")
    if response and not response.ok:
        raise ValueError(f"Page returned HTTP {response.status}")
    if options.ready:
        page.locator(options.ready).first.wait_for(state="visible")
    page.evaluate("() => document.fonts.ready.then(() => true)")
    page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))")
    errors = []
    result = dict(width=width, height=height, issues=errors)

    def evidence(state):
        if options.out:
            file = options.out/f"{width}-{state}.png"
            if file.exists():
                raise ValueError(f"Choose a fresh --out folder to keep {file}")
            page.screenshot(path=str(file), animations="disabled")
            result.setdefault("screens", []).append(str(file))

    def target(selector):
        candidates = page.locator(selector)
        visible = [node for node in candidates.all() if node.is_visible()]
        if len(visible)!=1:
            errors.append(f"{selector} matched {len(visible)} visible elements, expected one")
            return None
        return visible[0]

    def overflow(state):
        pixels = page.evaluate("Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth)")
        result[state+"OverflowPx"] = pixels
        if pixels>1:
            errors.append(f"{state} overflows horizontally by {pixels}px")

    if not page.evaluate("() => document.body && (document.body.innerText.trim().length || document.body.querySelector('canvas, video, svg, img')) ? true : false"):
        errors.append("No visible text or visual content found")
    overflow("page")
    evidence("top")
    if options.action:
        action = target(options.action)
        if action:
            try:
                action.click(trial=True, timeout=min(options.timeout,2000))
            except Exception as exc:
                errors.append(f"Primary action is unreachable: {str(exc).splitlines()[0]}")
            page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
    if options.menu and width==390:
        toggle = target(options.menu)
        if toggle:
            toggle.focus()
            toggle.press("Enter")
            page.wait_for_timeout(300)
            opened = toggle.get_attribute("aria-expanded")=="true"
            result["menuOpened"]=opened
            if not opened:
                errors.append("Enter did not set aria-expanded to true")
            overflow("menu")
            evidence("menu")
            if opened:
                panel = toggle.get_attribute("aria-controls")
                if not panel or not page.evaluate("""id => {
                    const menu=document.getElementById(id);
                    return !!menu && menu.getClientRects().length>0 &&
                      getComputedStyle(menu).visibility!=='hidden' && menu.getAttribute('aria-hidden')!=='true';
                }""",panel):
                    errors.append("aria-controls must point to the visible menu")
                else:
                    page.keyboard.press("Tab")
                    if not toggle.evaluate("""(el,id) => document.getElementById(id).contains(document.activeElement)
                                               || el === document.activeElement""",panel):
                        errors.append("Tab left the open menu and its toggle")
                top = page.evaluate("window.scrollY")
                page.mouse.move(width//2,height//2)
                page.mouse.wheel(0,480)
                page.wait_for_timeout(200)
                if abs(page.evaluate("window.scrollY")-top)>1:
                    errors.append("The page behind the menu scrolls")
                page.keyboard.press("Escape")
                page.wait_for_timeout(250)
                if toggle.get_attribute("aria-expanded")!="false":
                    errors.append("Escape did not close the menu")
                result["focusReturned"]=toggle.evaluate("el => el === document.activeElement")
                if not result["focusReturned"]:
                    errors.append("Focus did not return to the menu toggle")
    if options.footer:
        footer = target(options.footer)
        if footer:
            page.evaluate("window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})")
            page.wait_for_timeout(250)
            gap=footer.evaluate("""el => Math.round(document.documentElement.scrollHeight -
                (el.getBoundingClientRect().bottom + window.scrollY))""")
            result["footerGapPx"]=gap
            if abs(gap)>2:
                errors.append(f"Document ends {gap}px from footer bottom")
            evidence("footer")
    return result


def run(opts):
    from playwright.sync_api import sync_playwright
    if opts.out:
        opts.out.mkdir(parents=True,exist_ok=True)
    views=[]
    with sync_playwright() as engine:
        browser=engine.chromium.launch()
        try:
            for size in [(390,844),(1440,900)]:
                page=browser.new_page(reduced_motion="reduce")
                try:
                    views.append(measure(page,opts,*size))
                except Exception as exc:
                    views.append(dict(width=size[0],issues=[str(exc).splitlines()[0]]))
                finally:
                    page.close()
        finally:
            browser.close()
    return dict(ok=not any(v["issues"] for v in views),views=views)


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__,allow_abbrev=False)
    parser.add_argument("url")
    for flag in ("menu","footer","action","ready"):
        parser.add_argument("--"+flag,help="CSS selector")
    parser.add_argument("--out",type=Path,help="Fresh screenshot folder")
    parser.add_argument("--timeout",type=int,default=10000)
    args=parser.parse_args()
    if args.timeout<=0:
        parser.error("Use a positive timeout in ms")
    try:
        result=run(args)
    except ImportError:
        result=dict(ok=False,error="Install Python Playwright and run python -m playwright install chromium")
    except Exception as exc:
        result=dict(ok=False,error=str(exc).splitlines()[0])
    print(json.dumps(result,indent=2))
    sys.exit(0 if result["ok"] else 1)

#!/usr/bin/env python3
"""Erzeugt die PDFs zum Chart der Woche: python3 tools/pdf.py 2027-w01 [weitere IDs]
Liest charts/<ID>.html (Japanisch) und charts/<ID>.en.html (Englisch), schreibt pdf/<ID>-ja.pdf und pdf/<ID>-en.pdf.
Eine Seite A4, weißer Hintergrund; Hoch- oder Querformat wählt das Skript selbst. Braucht playwright, pypdf und die Schriften Inter und Noto Sans CJK JP."""
import sys,pathlib
from playwright.sync_api import sync_playwright
W=pathlib.Path(__file__).resolve().parent.parent
T={'ja':('今週のチャート','ドイツ市場のご相談は','30分の初回相談は無料です'),'en':('Chart of the week','Questions about the German market?','The first 30 minutes are free')}
CSS=(W/'tools/chart.css').read_text(encoding='utf8')
def seite(frag,l):
    a,b,c=T[l]; u='engelbart.digital' + ('/en' if l=='en' else '')
    f='Inter,"Noto Sans CJK JP","Noto Sans JP",sans-serif' if l=='en' else '"Noto Sans CJK JP","Noto Sans JP",Inter,sans-serif'
    return f'''<!DOCTYPE html><html lang="{l}"><head><meta charset="utf-8"><title>{a} | engelbart.digital</title><style>{CSS}
*{{box-sizing:border-box}}html,body{{margin:0;background:#fff;color:#11141c}}body{{font-family:{f};line-height:1.65;-webkit-print-color-adjust:exact;print-color-adjust:exact}}h3,p,figure{{margin:0}}
#s{{width:1040px}}#k,#z{{display:flex;justify-content:space-between;align-items:baseline;font-size:14px;color:#5b6271}}#k b{{font:800 20px Inter,sans-serif;color:#11141c}}#k b i{{font-style:normal;font-weight:400;color:#5b6271}}
#z{{border-top:1px solid #e2e5ec;margin-top:20px;padding-top:12px}}#z a{{color:#2148c0;font-weight:700;text-decoration:none}}.cw{{margin:14px 0 0!important;padding:26px 30px!important;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)!important;gap:22px 44px!important}}.cw h3{{font-size:25px!important}}.cw .kpi{{font-size:56px!important}}.cw-hint{{display:none!important}}.cw-scroll{{overflow:visible!important}}
</style></head><body><div id="s"><div id="k"><b>engelbart<i>.digital</i></b><span>{a}</span></div>{frag}<div id="z"><span>{b} <a href="https://{u}/#contact">{u}</a>{"。" if l=="ja" else ". "}{c}{"。" if l=="ja" else "."}</span><span>gerd@engelbart.digital</span></div></div></body></html>'''
def main(ids):
    (W/'pdf').mkdir(exist_ok=True)
    with sync_playwright() as p:
        import shutil; x=shutil.which('google-chrome') or shutil.which('chromium'); b=p.chromium.launch(executable_path=x,args=['--no-sandbox']) if x else p.chromium.launch()
        for i in ids:
            for l,q in (('ja',f'{i}.html'),('en',f'{i}.en.html')):
                pg=b.new_page(viewport={'width':1040,'height':900}); pg.set_content(seite((W/'charts'/q).read_text(encoding='utf8'),l)); pg.evaluate('document.fonts.ready')
                h=pg.evaluate("document.getElementById('s').getBoundingClientRect().height"); R=38
                w,g=max(((1123,794),(794,1123)),key=lambda f:min((f[0]-2*R)/1040,(f[1]-2*R)/h)); z=min((w-2*R)/1040,(g-2*R)/h,1.04)
                pg.add_style_tag(content=f'@page{{size:{w}px {g}px;margin:0}}html,body{{width:{w}px;height:{g-2}px;overflow:clip}}body{{padding:{max(R,(g-h*z)/2)-2:.1f}px 0 0 {(w-1040*z)/2:.1f}px}}#s{{zoom:{z:.4f}}}')
                ziel=W/'pdf'/f'{i}-{l}.pdf'; pg.pdf(path=str(ziel),prefer_css_page_size=True,print_background=True); pg.close()
                from pypdf import PdfReader
                n=len(PdfReader(str(ziel)).pages); assert n==1,f'{ziel.name}: {n} Seiten'; print(ziel.name,'quer' if w>g else 'hoch',f'{ziel.stat().st_size//1024} KB')
        b.close()
if __name__=='__main__': main(sys.argv[1:] or sys.exit(__doc__))

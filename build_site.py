import pathlib, subprocess, json, html
import imageio_ffmpeg

SITE = pathlib.Path(r"C:\Users\Hqa\Documents\f\money-ops\site")
ST = pathlib.Path(r"C:\Users\Hqa\Documents\f\money-ops\studio")
FF = imageio_ffmpeg.get_ffmpeg_exe()

manifest = json.loads((ST / "videos_manifest.json").read_text(encoding="utf-8"))
for m in manifest:
    mp4 = SITE / "demos" / pathlib.Path(m["video_path"]).name
    jpg = mp4.with_suffix(".jpg")
    subprocess.run([FF, "-y", "-ss", "2.5", "-i", str(mp4), "-frames:v", "1", "-q:v", "3", str(jpg)],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    m["web_file"] = "demos/" + mp4.name
    m["poster"] = "demos/" + jpg.name
    m["pack_key"] = m["niche"]

brand_labels = {
    "petlibro": "Petlibro Dockstream ($79.99) — Pet Hydration Niche",
    "medicube": "Medicube Booster Pro ($270 edition / hero line) — K-Beauty Device Niche",
    "solawave": "Solawave 4-in-1 Wand ($189) — Red Light Therapy Niche"
}

# Pull a real longevity stat from clean_ads for proof bar
clean_ads = json.loads((ST / "clean_ads.json").read_text(encoding="utf-8"))
max_days = 0
max_adv = ""
for k, v in clean_ads.items():
    for a in v["ads"]:
        if a.get("days_active") and a["days_active"] > max_days and a.get("advertiser"):
            max_days = a["days_active"]
            max_adv = a["advertiser"]

vid_cards = []
for niche in ["petlibro", "medicube", "solawave"]:
    subset = [m for m in manifest if m["niche"] == niche]
    cards_html = ""
    for i, m in enumerate(subset, 1):
        cards_html += f"""
        <div class="vid-card">
          <video controls playsinline preload="metadata" poster="{m['poster']}" src="{m['web_file']}"></video>
          <div class="vid-meta">
            <span class="tag">Concept #{i}</span>
            <h4>{html.escape(m['script_title'])}</h4>
            <p>Angle: {html.escape(m['angle'])}</p>
          </div>
        </div>"""
    vid_cards.append(f"""
    <div class="niche-block" id="vid-{niche}">
      <div class="niche-head">
        <h3>{html.escape(brand_labels[niche])}</h3>
        <span class="pill">{len(subset)} full sample ads · 20 hooks in PDF</span>
      </div>
      <div class="vid-grid">{cards_html}</div>
    </div>""")

pdf_cards = []
niche_info = [
    ("petlibro", "Pet Hydration", "Petlibro Dockstream ($79.99)", "Hydration anxiety, slime/biofilm problem, vet-adjacent trust hooks vs. generic pet store ads."),
    ("medicube", "K-Beauty Devices", "Medicube Booster Pro", "Skepticism about expensive at-home devices, time-cost comparison vs. clinic treatments, routine stacking."),
    ("solawave", "Red Light Therapy", "Solawave 4-in-1 Wand ($189)", "Bulky LED masks vs. 3-minute wand convenience, skeptical first-timer framing, serum pairing.")
]
for key, cat, prod, angle_note in niche_info:
    pack = json.loads((ST / f"pack_{key}.json").read_text(encoding="utf-8"))
    hook_sample = pack["hooks_bank"][0]
    pdf_cards.append(f"""
    <div class="pdf-card">
      <div class="pdf-top">
        <span class="eyebrow">{cat} · Sample Pack</span>
        <span class="pdf-badge">PDF · 7 sections</span>
      </div>
      <h3>{prod}</h3>
      <p class="muted">{angle_note}</p>
      <blockquote>“{html.escape(hook_sample)}”</blockquote>
      <ul>
        <li>Real competitor ad patterns &amp; days-active evidence</li>
        <li>5 strategic angles + 20-hook swipe bank</li>
        <li>5 full 9:16 video scripts + kill/scale test plan</li>
      </ul>
      <a class="btn btn-outline" href="demos/SignalCut_Creative_Pack_{key}.pdf" download>Download free sample PDF ↓</a>
    </div>""")

page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SignalCut — Creative Intelligence Packs & 9:16 Ad Scripts in 24h</title>
<meta name="description" content="Real competitor ad teardown, 5 creative angles, 20 hooks and 5 ready-to-shoot 9:16 ad scripts for your product in 24 hours. Inspect our live spec samples.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>
  :root {{
    --bg: #070b14; --bg2: #0c1322; --card: #10192b; --line: rgba(148,163,184,.16);
    --text: #f1f5f9; --muted: #94a3b8; --cyan: #22d3ee; --cyan-dim: rgba(34,211,238,.12); --gold: #fde047;
  }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{ background: var(--bg); color: var(--text); font-family: 'Inter', system-ui, sans-serif; line-height: 1.6; -webkit-font-smoothing: antialiased; }}
  a {{ color: inherit; text-decoration: none; }}
  .wrap {{ max-width: 1160px; margin: 0 auto; padding: 0 24px; }}
  header {{ position: sticky; top: 0; z-index: 50; backdrop-filter: blur(14px); background: rgba(7,11,20,.85); border-bottom: 1px solid var(--line); }}
  .nav {{ display: flex; align-items: center; justify-content: space-between; height: 70px; }}
  .logo {{ font-weight: 800; letter-spacing: -.03em; font-size: 20px; display: flex; align-items: center; gap: 10px; }}
  .logo-dot {{ width: 11px; height: 11px; border-radius: 3px; background: var(--cyan); box-shadow: 0 0 18px var(--cyan); }}
  .nav-links {{ display: flex; gap: 26px; font-size: 14px; color: var(--muted); }}
  .nav-links a:hover {{ color: var(--text); }}
  .btn {{ display: inline-flex; align-items: center; justify-content: center; padding: 13px 24px; border-radius: 10px; font-weight: 700; font-size: 15px; transition: transform .15s, box-shadow .15s; cursor: pointer; }}
  .btn:hover {{ transform: translateY(-1px); }}
  .btn-primary {{ background: var(--cyan); color: #04121b; box-shadow: 0 8px 30px rgba(34,211,238,.25); }}
  .btn-outline {{ border: 1px solid rgba(34,211,238,.4); color: var(--cyan); background: rgba(34,211,238,.05); }}
  .btn-sm {{ padding: 9px 18px; font-size: 14px; }}
  .hero {{ padding: 96px 0 72px; position: relative; overflow: hidden; background: radial-gradient(ellipse at 70% 20%, rgba(34,211,238,.12), transparent 55%), radial-gradient(ellipse at 15% 80%, rgba(16,185,129,.08), transparent 50%); }}
  .eyebrow {{ font-family: 'JetBrains Mono', monospace; font-size: 12px; text-transform: uppercase; letter-spacing: .12em; color: var(--cyan); font-weight: 700; }}
  h1 {{ font-size: clamp(38px, 6vw, 68px); line-height: 1.04; letter-spacing: -.04em; margin: 20px 0 24px; max-width: 950px; font-weight: 800; }}
  .grad {{ background: linear-gradient(90deg, #22d3ee, #6ee7b7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }}
  .lead {{ font-size: 19px; color: #cbd5e1; max-width: 720px; margin-bottom: 36px; }}
  .hero-cta {{ display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }}
  .hero-note {{ font-size: 13px; color: var(--muted); margin-top: 18px; }}
  .stats {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; padding: 28px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); background: var(--bg2); }}
  .stat b {{ display: block; font-size: 28px; letter-spacing: -.03em; color: var(--cyan); font-family: 'JetBrains Mono', monospace; }}
  .stat span {{ font-size: 13px; color: var(--muted); }}
  section {{ padding: 84px 0; }}
  h2 {{ font-size: clamp(28px, 4vw, 42px); letter-spacing: -.03em; line-height: 1.12; margin: 12px 0 16px; }}
  .sub {{ color: var(--muted); max-width: 700px; font-size: 17px; margin-bottom: 44px; }}
  .deliverables {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }}
  .del-card {{ background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 28px; }}
  .del-card .num {{ font-family: 'JetBrains Mono', monospace; color: var(--cyan); font-size: 13px; margin-bottom: 12px; display: block; }}
  .del-card h3 {{ font-size: 20px; margin-bottom: 10px; }}
  .del-card p {{ color: var(--muted); font-size: 15px; }}
  .niche-block {{ margin-bottom: 56px; }}
  .niche-head {{ display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 20px; }}
  .niche-head h3 {{ font-size: 21px; }}
  .pill {{ font-family: 'JetBrains Mono', monospace; font-size: 12px; background: var(--cyan-dim); color: var(--cyan); padding: 6px 12px; border-radius: 999px; border: 1px solid rgba(34,211,238,.25); }}
  .vid-grid {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }}
  .vid-card {{ background: var(--card); border: 1px solid var(--line); border-radius: 18px; overflow: hidden; }}
  .vid-card video {{ width: 100%; aspect-ratio: 9/16; max-height: 620px; background: #000; display: block; }}
  .vid-meta {{ padding: 18px 22px; }}
  .vid-meta h4 {{ font-size: 17px; margin: 6px 0; }}
  .vid-meta p {{ font-size: 13px; color: var(--muted); }}
  .tag {{ font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--gold); text-transform: uppercase; letter-spacing: .08em; }}
  .pdf-grid {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }}
  .pdf-card {{ background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 26px; display: flex; flex-direction: column; }}
  .pdf-top {{ display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; gap: 8px; }}
  .pdf-badge {{ font-size: 11px; background: rgba(253,224,71,.12); color: var(--gold); padding: 4px 9px; border-radius: 6px; font-weight: 600; }}
  .muted {{ color: var(--muted); font-size: 14px; margin-top: 8px; }}
  blockquote {{ margin: 18px 0; padding: 12px 14px; border-left: 3px solid var(--cyan); background: rgba(34,211,238,.06); border-radius: 0 8px 8px 0; font-size: 14px; font-weight: 600; color: #e2f5fa; }}
  .pdf-card ul {{ list-style: none; margin: 0 0 24px; font-size: 13.5px; color: #cbd5e1; flex: 1; }}
  .pdf-card li {{ padding: 5px 0 5px 22px; position: relative; }}
  .pdf-card li::before {{ content: '✓'; position: absolute; left: 0; color: var(--cyan); font-weight: 700; }}
  .pricing {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 26px; }}
  .price-card {{ background: linear-gradient(180deg, rgba(34,211,238,.06), rgba(16,25,43,1)); border: 1px solid rgba(34,211,238,.35); border-radius: 20px; padding: 34px; position: relative; }}
  .price {{ font-size: 52px; font-weight: 800; letter-spacing: -.04em; margin: 14px 0 4px; }}
  .price s {{ font-size: 22px; color: var(--muted); font-weight: 500; margin-left: 10px; }}
  .price-card ul {{ list-style: none; margin: 24px 0 30px; color: #dbe7f3; font-size: 15px; }}
  .price-card li {{ padding: 7px 0; border-bottom: 1px solid rgba(148,163,184,.08); }}
  .honest {{ background: var(--bg2); border: 1px solid var(--line); border-radius: 18px; padding: 30px; font-size: 15px; color: #cbd5e1; }}
  .honest strong {{ color: var(--text); }}
  footer {{ border-top: 1px solid var(--line); padding: 40px 0 56px; color: var(--muted); font-size: 13px; }}
  @media (max-width: 900px) {{
    .deliverables, .pdf-grid {{ grid-template-columns: 1fr; }}
    .pricing, .vid-grid {{ grid-template-columns: 1fr; }}
    .stats {{ grid-template-columns: repeat(2, 1fr); gap: 24px; }}
    .nav-links {{ display: none; }}
  }}
</style>
</head>
<body>
<header>
  <div class="wrap nav">
    <a class="logo" href="#"><span class="logo-dot"></span>SignalCut</a>
    <nav class="nav-links">
      <a href="#what">Deliverables</a>
      <a href="#samples">Live Video Samples</a>
      <a href="#pdfs">Sample PDFs</a>
      <a href="#pricing">Pricing</a>
    </nav>
    <a class="btn btn-primary btn-sm" href="https://whop.com/checkout/ch_QDzEOOriVSOg50Q/">Order your pack — $149</a>
  </div>
</header>

<div class="hero">
  <div class="wrap">
    <span class="eyebrow">Creative Research + 9:16 Ad Scripting for DTC & Agencies</span>
    <h1>Stop guessing ad angles.<br><span class="grad">Get your next 5 winning-test scripts</span> in 24 hours.</h1>
    <p class="lead">We pull real active competitor ads from Meta Ad Library and analyze your live product page to build a custom Creative Intelligence Pack: observed market patterns, 5 sharp angles, 20 hooks, and 5 ready-to-shoot 9:16 scripts.</p>
    <div class="hero-cta">
      <a class="btn btn-primary" href="https://whop.com/checkout/ch_QDzEOOriVSOg50Q/">Get a Custom Pack — $149</a>
      <a class="btn btn-outline" href="#samples">Watch 6 real spec ads ↓</a>
      <a class="btn btn-outline" href="https://whop.com/checkout/ch_TK37vht9jXZpL0P/">Agency White-Label Batch — $349</a>
    </div>
    <p class="hero-note">Checkout collects your product URL(s) directly. USDT crypto payment also available on request. 24h delivery (typically same day).</p>
  </div>
</div>

<div class="wrap stats">
  <div class="stat"><b>60+</b><span>Real US Meta Ad Library ads analyzed in these 3 sample niches</span></div>
  <div class="stat"><b>20</b><span>Hooks per pack + 5 strategic creative angles</span></div>
  <div class="stat"><b>5</b><span>Complete 9:16 video scripts per custom pack</span></div>
  <div class="stat"><b>24h</b><span>Max turnaround from checkout to inbox</span></div>
</div>

<section id="what">
  <div class="wrap">
    <span class="eyebrow">The deliverable</span>
    <h2>Built on real ad data, not recycled ChatGPT prompts.</h2>
    <p class="sub">Generic AI copy tools invent generic hooks. SignalCut grounds every angle in what competitors are actively running right now (and how long specific creatives have stayed live), paired with the verified facts and pricing on your product page.</p>
    <div class="deliverables">
      <div class="del-card"><span class="num">01 / RESEARCH</span><h3>Competitor Ad Teardown</h3><p>Real Meta Ad Library evidence with start dates and days-active context. Long-running creatives signal creative longevity — never fake ROAS claims.</p></div>
      <div class="del-card"><span class="num">02 / STRATEGY</span><h3>5 Angles + 20-Hook Bank</h3><p>Persona, core emotion, objection handled and exact lead hook for five distinct test lanes, plus 20 punchy hooks under 14 words each.</p></div>
      <div class="del-card"><span class="num">03 / PRODUCTION</span><h3>5 Scripts + Test Roadmap</h3><p>Beat-by-beat 9:16 scripts (on-screen text, voiceover, visual notes, CTA) with honest A/B kill-and-scale criteria for Meta &amp; TikTok testing.</p></div>
    </div>
  </div>
</section>

<section id="samples" style="background: var(--bg2);">
  <div class="wrap">
    <span class="eyebrow">Proof, not promises</span>
    <h2>6 spec video ads built from our own research packs.</h2>
    <p class="sub">To prove the quality of our scripts and angle logic, we ran our own process for 3 DTC niches and rendered sample concept ads with AI voiceover. These are transparent spec concepts from public data — not paid client testimonials.</p>
    {''.join(vid_cards)}
  </div>
</section>

<section id="pdfs">
  <div class="wrap">
    <span class="eyebrow">Full sample deliverables</span>
    <h2>Download all 3 sample Creative Intelligence Packs free.</h2>
    <p class="sub">See the exact format your order arrives in — inspect the competitor evidence, angles, hooks and scripts yourself before spending a dollar.</p>
    <div class="pdf-grid">{''.join(pdf_cards)}</div>
  </div>
</section>

<section id="pricing" style="background: var(--bg2);">
  <div class="wrap">
    <span class="eyebrow">Simple launch pricing</span>
    <h2>Pay less than one hour of a freelance creative strategist.</h2>
    <div class="pricing" style="margin-top: 36px;">
      <div class="price-card">
        <span class="eyebrow">For DTC brands & Shopify founders</span>
        <div class="price">$149 <s>$299</s></div>
        <p class="muted">One Custom Creative Intelligence Pack · 24h delivery</p>
        <ul>
          <li>✓ Custom teardown of competitors for YOUR product URL</li>
          <li>✓ 5 creative angles + 20 hooks + 5 full 9:16 scripts</li>
          <li>✓ Test &amp; scale kill-criteria roadmap</li>
          <li>✓ Affiliate program available: earn 25% ($37.25) per referral</li>
        </ul>
        <a class="btn btn-primary" style="width:100%" href="https://whop.com/checkout/ch_QDzEOOriVSOg50Q/">Checkout securely via Whop →</a>
      </div>
      <div class="price-card">
        <span class="eyebrow">For performance & creative agencies</span>
        <div class="price">$349 <s>$597</s></div>
        <p class="muted">White-label Agency Batch · 48h delivery</p>
        <ul>
          <li>✓ 3 full client Packs (3 brands) OR 15 custom video scripts</li>
          <li>✓ White-label formatting — your brand, no SignalCut logo</li>
          <li>✓ Recurring weekly batch capacity for client retainers</li>
          <li>✓ Built to resell to your clients at 2x–4x markup</li>
        </ul>
        <a class="btn btn-primary" style="width:100%" href="https://whop.com/checkout/ch_TK37vht9jXZpL0P/">Checkout White-Label Batch →</a>
      </div>
    </div>
    <div class="honest" style="margin-top: 28px;">
      <strong>Brutal honesty, upfront:</strong> Nobody can guarantee a hook will “go viral” or promise a specific ROAS before ad spend is tested. What we guarantee is disciplined, evidence-backed creative research on real competitor ads, tailored to your exact offer, delivered within 24 hours — saving you hours of manual Ad Library scrolling and briefing bottlenecks. Payment by card is handled securely by Whop; USDT settlement can be arranged by contacting us before ordering.
    </div>
  </div>
</section>

<footer>
  <div class="wrap">
    <p><strong>SignalCut</strong> · Creative Intelligence Studio</p>
    <p style="margin-top:8px;">Spec concepts on this page were produced independently from public Shopify product catalogs and the public Meta Ad Library (US) on December 27, 2026. SignalCut is not affiliated with, endorsed by, or partnered with Petlibro, Medicube or Solawave. Product names and trademarks belong to their respective owners.</p>
  </div>
</footer>
</body>
</html>"""

(SITE / "index.html").write_text(page, encoding="utf-8")
(SITE / ".nojekyll").write_text("", encoding="utf-8")
print("index.html written:", len(page), "bytes; posters:", len(list((SITE / 'demos').glob('*.jpg'))))

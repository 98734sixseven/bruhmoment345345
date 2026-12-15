/**
 * OmniFinder — Interactive API Examples & Lightweight UI
 */
(function () {
  'use strict';

  const API_EXAMPLES = {
    search: {
      endpoint: 'POST https://api.omnifinder.com/search',
      latency: '28 ms',
      code: {
        curl: `curl -X POST https://api.omnifinder.com/search \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: your_api_key" \\
  -d '{
    "query": "forklift in warehouse loading bay",
    "limit": 5
  }'`,
        python: `import requests

resp = requests.post(
    "https://api.omnifinder.com/search",
    headers={"X-API-Key": "your_api_key"},
    json={
        "query": "forklift in warehouse loading bay",
        "limit": 5,
    },
)
print(resp.json()["results"])`,
        js: `const res = await fetch("https://api.omnifinder.com/search", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-API-Key": "your_api_key",
  },
  body: JSON.stringify({
    query: "forklift in warehouse loading bay",
    limit: 5,
  }),
});
const { results } = await res.json();`
      },
      response: `{
  "query": "forklift in warehouse loading bay",
  "results": [
    {
      "type": "photo",
      "file": "OPS_0319.jpg",
      "local_path": "D:/Archive/Photos/OPS_0319.jpg",
      "match": 0.94
    },
    {
      "type": "video",
      "file": "FLOOR_CAM_12.mp4",
      "timestamp": "00:11",
      "match": 0.91
    },
    {
      "type": "document",
      "file": "Loading_Bay_Safety.pdf",
      "match": 0.87
    }
  ]
}`
    },
    media: {
      endpoint: 'POST https://api.omnifinder.com/search',
      latency: '24 ms',
      code: {
        curl: `curl -X POST https://api.omnifinder.com/search \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: your_api_key" \\
  -d '{
    "query": "sunset over snow mountains",
    "types": ["photo", "video"],
    "limit": 5
  }'`,
        python: `import requests

resp = requests.post(
    "https://api.omnifinder.com/search",
    headers={"X-API-Key": "your_api_key"},
    json={
        "query": "sunset over snow mountains",
        "types": ["photo", "video"],
        "limit": 5,
    },
)
print(resp.json()["results"])`,
        js: `const res = await fetch("https://api.omnifinder.com/search", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-API-Key": "your_api_key",
  },
  body: JSON.stringify({
    query: "sunset over snow mountains",
    types: ["photo", "video"],
    limit: 5,
  }),
});
const { results } = await res.json();`
      },
      response: `{
  "query": "sunset over snow mountains",
  "results": [
    {
      "type": "photo",
      "file": "IMG_4829.jpg",
      "local_path": "D:/Media/Trip/IMG_4829.jpg",
      "match": 0.96
    },
    {
      "type": "video",
      "file": "ALPINE_FLY_03.mp4",
      "timestamp": "00:31",
      "match": 0.92
    }
  ]
}`
    },
    document: {
      endpoint: 'POST https://api.omnifinder.com/search',
      latency: '19 ms',
      code: {
        curl: `curl -X POST https://api.omnifinder.com/search \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: your_api_key" \\
  -d '{
    "query": "Q4 vendor invoice renewal terms",
    "types": ["document"],
    "limit": 5
  }'`,
        python: `import requests

resp = requests.post(
    "https://api.omnifinder.com/search",
    headers={"X-API-Key": "your_api_key"},
    json={
        "query": "Q4 vendor invoice renewal terms",
        "types": ["document"],
        "limit": 5,
    },
)
print(resp.json()["results"])`,
        js: `const res = await fetch("https://api.omnifinder.com/search", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-API-Key": "your_api_key",
  },
  body: JSON.stringify({
    query: "Q4 vendor invoice renewal terms",
    types: ["document"],
    limit: 5,
  }),
});
const { results } = await res.json();`
      },
      response: `{
  "query": "Q4 vendor invoice renewal terms",
  "results": [
    {
      "type": "document",
      "file": "Vendor_Agreement_2026.pdf",
      "local_path": "D:/Docs/Legal/Vendor_Agreement_2026.pdf",
      "match": 0.95
    },
    {
      "type": "document",
      "file": "Invoice_Q4_8841.pdf",
      "local_path": "D:/Docs/Finance/Invoice_Q4_8841.pdf",
      "match": 0.89
    }
  ]
}`
    }
  };

  function initApiShowcase() {
    const codeEl = document.getElementById('api-code-block');
    const respEl = document.getElementById('api-response-block');
    const labelEl = document.getElementById('request-endpoint-label');
    const latencyEl = document.getElementById('response-latency');
    const copyBtn = document.getElementById('copy-code-btn');
    const tabs = document.querySelectorAll('.api-tab');
    const langBtns = document.querySelectorAll('.lang-btn');

    if (!codeEl || !respEl) return;

    let currentEndpoint = 'search';
    let currentLang = 'curl';

    function render() {
      const data = API_EXAMPLES[currentEndpoint];
      if (!data) return;
      codeEl.textContent = data.code[currentLang];
      respEl.textContent = data.response;
      if (labelEl) labelEl.textContent = data.endpoint;
      if (latencyEl) latencyEl.textContent = data.latency;
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        currentEndpoint = tab.dataset.endpoint || 'search';
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        render();
      });
    });

    langBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentLang = btn.dataset.lang || 'curl';
        langBtns.forEach((b) => b.classList.toggle('active', b === btn));
        render();
      });
    });

    const isDe = document.documentElement.lang === 'de';
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const text = codeEl.textContent || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            copyBtn.textContent = isDe ? 'Kopiert' : 'Copied';
            setTimeout(() => { copyBtn.textContent = isDe ? 'Kopieren' : 'Copy'; }, 1500);
          });
        }
      });
    }

    render();
  }

  function initSpotlightCards() {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });
  }

  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  }

  function initNavAndForm() {
    const toggle = document.getElementById('mobile-toggle');
    const navbar = document.getElementById('navbar');
    if (toggle && navbar) {
      toggle.addEventListener('click', () => {
        const open = navbar.classList.toggle('menu-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    }

    const form = document.getElementById('cta-form');
    const emailInput = document.getElementById('cta-email');
    const feedback = document.getElementById('form-feedback');
    const isDe = document.documentElement.lang === 'de';
    if (form && emailInput && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        if (!email) return;
        feedback.textContent = isDe
          ? `Danke! Wir schicken dir die OmniFinder Desktop-App und deinen API-Schlüssel an ${email}.`
          : `Thanks! We'll send the OmniFinder Desktop App and your API key to ${email}.`;
        emailInput.value = '';
      });
    }
  }

  function initMemoryConsole() {
    const consoleEl = document.getElementById('memory-console');
    if (!consoleEl) return;

    const isDe = document.documentElement.lang === 'de';
    const SCENARIOS = {
      video: {
        query: isDe ? 'der Moment, in dem das Auto den Krankenwagen überholt' : 'the moment the car overtakes the ambulance',
        latency: '68 ms · 3D-RoPE Temporal',
        file: 'fleet_dashcam_04.mp4',
        badge: isDe ? 'Temporaler Moment · 01:14 – 01:22 · 96.4%' : 'Temporal Moment · 01:14 – 01:22 · 96.4%',
        excerpt: isDe
          ? 'Zeitliches 8-Frame-Bewegungsfenster in 42-Minuten-Aufnahme erkannt. Originalvideo bleibt auf deinem Laufwerk.'
          : 'Matched 8-frame temporal motion window inside 42-minute recording. Raw footage remains on your drive.',
        leftPct: 28,
        widthPct: 16,
        tStart: '00:00',
        tMatch: '01:14 – 01:22',
        tEnd: '42:10',
        json: `{
  "query": "the moment the car overtakes the ambulance",
  "latency_ms": 68.4,
  "hits": [{
    "file": "fleet_dashcam_04.mp4",
    "modality": "video_temporal",
    "timestamp_sec": 74,
    "end_sec": 82,
    "confidence": 0.964,
    "local_path": "D:\\\\Fleet\\\\fleet_dashcam_04.mp4"
  }]
}`,
      },
      audio: {
        query: isDe ? 'Quartalsprognose für Q3 in Europa' : 'quarterly revenue forecast for Europe in Q3',
        latency: '41 ms · Speech Memory',
        file: 'board_sync_oct.m4a',
        badge: isDe ? 'Sprach-Treffer · 14:08 – 14:26 · 94.8%' : 'Speech Match · 14:08 – 14:26 · 94.8%',
        excerpt: isDe
          ? '„…unsere Quartalsprognose für Q3 in Europa liegt 22 % über Plan, sobald die S3-Integration startet…“'
          : '“…our quarterly revenue forecast for Europe in Q3 is tracking 22% ahead once the S3 memory layer ships…”',
        leftPct: 54,
        widthPct: 12,
        tStart: '00:00',
        tMatch: '14:08 – 14:26',
        tEnd: '28:40',
        json: `{
  "query": "quarterly revenue forecast for Europe in Q3",
  "latency_ms": 41.2,
  "hits": [{
    "file": "board_sync_oct.m4a",
    "modality": "audio_speech",
    "timestamp_sec": 848,
    "end_sec": 866,
    "language": "en",
    "transcript_snippet": "...quarterly revenue forecast for Europe in Q3..."
  }]
}`,
      },
      visual: {
        query: isDe ? 'rote Katze auf einer sonnigen Fensterbank' : 'ginger cat sleeping on a sunlit windowsill',
        latency: '52 ms · Visual Memory',
        file: 'IMG_4821_windowsill.jpg',
        badge: isDe ? 'Visueller Treffer · 98.1%' : 'Visual Match · 98.1%',
        excerpt: isDe
          ? 'Ohne Dateinamen oder manuelle Tags direkt aus 14.280 lokalen Fotos gefunden.'
          : 'Retrieved directly from 14,280 unlabeled local photos with zero manual tagging or raw uploads.',
        leftPct: 4,
        widthPct: 92,
        tStart: 'Photo Archive',
        tMatch: '14,280 indexed locally',
        tEnd: '0 raw uploads',
        json: `{
  "query": "ginger cat sleeping on a sunlit windowsill",
  "latency_ms": 52.1,
  "hits": [{
    "file": "IMG_4821_windowsill.jpg",
    "modality": "photo",
    "confidence": 0.981,
    "local_path": "C:\\\\Users\\\\Alex\\\\Pictures\\\\2026\\\\IMG_4821_windowsill.jpg"
  }]
}`,
      },
      doc: {
        query: isDe ? 'Vertraulichkeitsklausel 4.2 Kündigungsfrist' : 'NDA clause 4.2 termination notice period',
        latency: '19 ms · Exact Lexical',
        file: 'Master_NDA_2026.pdf',
        badge: isDe ? 'Exaktes Dokument · Seite 4 · 99.0%' : 'Exact Document · Page 4 · 99.0%',
        excerpt: isDe
          ? 'Seite 4: „Jede Partei kann diese Vereinbarung mit einer schriftlichen Frist von 30 Tagen gemäß Klausel 4.2 kündigen…“'
          : 'Page 4: “Either party may terminate this agreement with 30 days written notice under Clause 4.2…”',
        leftPct: 32,
        widthPct: 18,
        tStart: 'Page 1',
        tMatch: 'Matched Page 4',
        tEnd: 'Page 12',
        json: `{
  "query": "NDA clause 4.2 termination notice period",
  "latency_ms": 19.6,
  "hits": [{
    "file": "Master_NDA_2026.pdf",
    "modality": "document",
    "page_num": 4,
    "confidence": 0.99,
    "local_path": "s3://legal-archive/Master_NDA_2026.pdf"
  }]
}`,
      },
    };

    const buttons = consoleEl.querySelectorAll('.demo-query-btn');
    const qText = document.getElementById('mc-query-text');
    const qLat = document.getElementById('mc-latency');
    const mFile = document.getElementById('mc-file');
    const mBadge = document.getElementById('mc-badge');
    const mExcerpt = document.getElementById('mc-excerpt');
    const tBar = document.getElementById('mc-timeline-bar');
    const tStart = document.getElementById('mc-t-start');
    const tMatch = document.getElementById('mc-t-match');
    const tEnd = document.getElementById('mc-t-end');
    const jOut = document.getElementById('mc-json');

    function select(key) {
      const s = SCENARIOS[key] || SCENARIOS.video;
      buttons.forEach((b) => b.classList.toggle('active', b.dataset.scenario === key));
      if (qText) qText.textContent = s.query;
      if (qLat) qLat.textContent = s.latency;
      if (mFile) mFile.textContent = s.file;
      if (mBadge) mBadge.textContent = s.badge;
      if (mExcerpt) mExcerpt.textContent = s.excerpt;
      if (tBar) {
        tBar.style.left = `${s.leftPct}%`;
        tBar.style.width = `${s.widthPct}%`;
      }
      if (tStart) tStart.textContent = s.tStart;
      if (tMatch) tMatch.textContent = s.tMatch;
      if (tEnd) tEnd.textContent = s.tEnd;
      if (jOut) jOut.textContent = s.json;
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => select(btn.dataset.scenario || 'video'));
    });

    select('video');
  }

  function initFloatingNav() {
    const fnav = document.getElementById('fnav');
    const toggle = document.getElementById('fnav-toggle');
    if (!fnav) return;

    let closeTimer = null;
    const setOpen = (open) => {
      fnav.classList.toggle('is-open', open);
      if (toggle) toggle.setAttribute('aria-expanded', String(open));
    };

    // Explode smoothly on pointer hover (desktop) AND toggle on click (touch/keyboard)
    fnav.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') {
        if (closeTimer) clearTimeout(closeTimer);
        setOpen(true);
      }
    });
    fnav.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') {
        closeTimer = setTimeout(() => setOpen(false), 180);
      }
    });
    if (toggle) {
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(!fnav.classList.contains('is-open'));
      });
    }
    fnav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('click', (e) => {
      if (!fnav.contains(e.target)) setOpen(false);
    });
  }

  function initHeroQA() {
    const box = document.getElementById('hero-qa');
    if (!box) return;
    const isDe = document.documentElement.lang === 'de';
    const ITEMS = isDe
      ? [
          {
            prompt: 'Finde die Szene, in der Hände den Fokusring des Objektivs drehen.',
            ts: '00:00:18',
            html: 'Beide Hände greifen das mattschwarze Objektiv und <em>drehen den Fokusring</em> im Nachmittagslicht.',
          },
          {
            prompt: 'Wo haben wir über die Q3-Umsatzprognose gesprochen?',
            ts: '00:14:08',
            html: 'Sprach-Treffer in <code>board_sync_oct.m4a</code>: <em>„…Quartalsprognose für Q3 liegt 22 % über Plan…“</em>',
          },
          {
            prompt: 'Zeig mir Klausel 4.2 zur Kündigungsfrist im NDA.',
            ts: 'SEITE 04',
            html: 'Exakter Dokument-Treffer in <code>Master_NDA_2026.pdf</code>: <em>30 Tage schriftliche Kündigungsfrist</em>.',
          },
        ]
      : [
          {
            prompt: 'Find the shot where hands adjust the cinema lens focus ring.',
            ts: '00:00:18',
            html: 'Both hands grip the matte-black lens and <em>rotate the focus ring</em> under afternoon window light.',
          },
          {
            prompt: 'Where did we discuss the Q3 revenue forecast?',
            ts: '00:14:08',
            html: 'Speech match in <code>board_sync_oct.m4a</code>: <em>“…Q3 revenue forecast is tracking 22% ahead…”</em>',
          },
          {
            prompt: 'Pull up NDA clause 4.2 on termination notice.',
            ts: 'PAGE 04',
            html: 'Exact lexical match in <code>Master_NDA_2026.pdf</code>: <em>30 days written termination notice</em>.',
          },
        ];

    const pEl = document.getElementById('hqa-prompt');
    const tEl = document.getElementById('hqa-ts');
    const aEl = document.getElementById('hqa-answer');
    const dots = box.querySelectorAll('.hero-qa-dot');
    let idx = 0;

    function show(i) {
      idx = i % ITEMS.length;
      const it = ITEMS[idx];
      if (pEl) pEl.textContent = it.prompt;
      if (tEl) tEl.textContent = it.ts;
      if (aEl) aEl.innerHTML = it.html;
      dots.forEach((d, k) => d.classList.toggle('active', k === idx));
    }

    dots.forEach((d) => {
      d.addEventListener('click', () => show(Number(d.dataset.hqa || 0)));
    });
    setInterval(() => show(idx + 1), 5200);
  }

  function initViennaClock() {
    const el = document.getElementById('vienna-clock');
    if (!el) return;
    const isDe = document.documentElement.lang === 'de';
    const label = isDe ? 'WIEN' : 'VIENNA';
    function tick() {
      try {
        const t = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Vienna',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date());
        el.textContent = `${label} · ${t} CET`;
      } catch (_) {}
    }
    tick();
    setInterval(tick, 30000);
  }

  function initHeroDotMatrix() {
    const canvas = document.getElementById('hero-dotcanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frame = canvas.parentElement;
    let w = 0;
    let h = 0;
    const step = 8;
    let mx = -9999;
    let my = -9999;

    function resize() {
      const rect = frame.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = w;
      canvas.height = h;
    }

    frame.addEventListener('pointermove', (e) => {
      const rect = frame.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    }, { passive: true });
    frame.addEventListener('pointerleave', () => {
      mx = -9999;
      my = -9999;
    });
    window.addEventListener('resize', resize);
    resize();

    let t = 0;
    function draw() {
      t += 0.025;
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / step);
      const rows = Math.ceil(h / step);
      for (let r = 0; r < rows; r++) {
        const y = r * step + 3;
        for (let c = 0; c < cols; c++) {
          const x = c * step + 3;
          const dx = x - mx;
          const dy = y - my;
          const dist2 = dx * dx + dy * dy;
          let alpha = 0.08 + 0.045 * Math.sin(c * 0.28 + r * 0.19 + t);
          let color = `rgba(255,255,255,${alpha.toFixed(3)})`;
          let size = 1.25;
          if (dist2 < 28000) {
            const boost = 1 - Math.sqrt(dist2) / 167;
            alpha = Math.min(0.75, alpha + boost * 0.58);
            color = boost > 0.35
              ? `rgba(240,180,252,${alpha.toFixed(3)})`
              : `rgba(255,255,255,${alpha.toFixed(3)})`;
            size = 1.25 + boost * 1.4;
          }
          ctx.fillStyle = color;
          ctx.fillRect(x, y, size, size);
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initFloatingNav();
    initHeroDotMatrix();
    initHeroQA();
    initViennaClock();
    initMemoryConsole();
    initApiShowcase();
    initSpotlightCards();
    initScrollReveal();
    initNavAndForm();
  });
})();

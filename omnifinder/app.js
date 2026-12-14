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

  document.addEventListener('DOMContentLoaded', () => {
    initMemoryConsole();
    initApiShowcase();
    initSpotlightCards();
    initScrollReveal();
    initNavAndForm();
  });
})();

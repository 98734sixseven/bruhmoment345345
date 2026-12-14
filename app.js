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

  document.addEventListener('DOMContentLoaded', () => {
    initApiShowcase();
    initSpotlightCards();
    initScrollReveal();
    initNavAndForm();
  });
})();

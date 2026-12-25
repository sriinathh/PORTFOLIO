/* ============================================================================
   SRINATH.DEV — STREAMVIEW INTERACTIVE PREVIEW CONTROLLER
   Powers:
   - Interactive Preview <-> Actual Screenshot toggle inside browser chrome
   - Sidebar navigation views inside the illustrative StreamView preview
   - Interactive Cluster node pills
   Zero backend changes; illustrative sample metrics are explicitly labeled.
   ============================================================================ */
(() => {
  'use strict';

  const section = document.getElementById('flagship-project');
  if (!section) return;

  const modeBtns = Array.from(section.querySelectorAll('[data-sv-mode]'));
  const previewPanel = document.getElementById('svPreviewPanel');
  const screenshotPanel = document.getElementById('svScreenshotPanel');
  const urlLabel = document.getElementById('svUrlText');

  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.svMode;
      modeBtns.forEach(b => {
        const active = b.dataset.svMode === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      const showShot = mode === 'screenshot';
      if (previewPanel) previewPanel.hidden = showShot;
      if (screenshotPanel) screenshotPanel.hidden = !showShot;
      if (urlLabel) {
        urlLabel.textContent = showShot
          ? 'stream-view-bice.vercel.app (actual screenshot)'
          : 'stream-view-bice.vercel.app/dashboard';
      }
    });
  });

  // Fallback real screenshot to local asset if CDN fails
  const realImg = document.getElementById('svRealScreenshot');
  realImg?.addEventListener('error', () => {
    if (!realImg.dataset.fallbackApplied) {
      realImg.dataset.fallbackApplied = '1';
      realImg.src = './assets/streamview-dashboard.png';
    }
  });

  // Sidebar view switcher inside illustrative dashboard preview
  const navBtns = Array.from(section.querySelectorAll('[data-sv-nav]'));
  const dashBody = document.getElementById('svDashHome');
  const tabDetail = document.getElementById('svTabDetail');
  const tabTitle = document.getElementById('svTabHeading');
  const tabDesc = document.getElementById('svTabDesc');
  const viewTitle = document.getElementById('svViewTitle');
  const viewSubtitle = document.getElementById('svViewSubtitle');

  const VIEWS = {
    dashboard: {
      title: 'Dashboard',
      subtitle: 'Real-time streaming analytics and materialized view management (illustrative sample)'
    },
    ingestion: {
      title: 'Ingestion',
      subtitle: 'Multi-protocol event ingestion pipelines',
      heading: 'Multi-Protocol Stream Ingestion',
      desc: 'StreamView ingests event streams over REST, gRPC, Kafka/Redpanda, and file streams into durable pipelines processed incrementally.',
      code: 'POST /v1/events/ingest\n{ "stream": "orders", "partitionKey": "region-in", "payload": { "amount": 420 } }'
    },
    views: {
      title: 'Materialized Views',
      subtitle: 'Incrementally updated aggregate state',
      heading: 'Incremental Materialized Views',
      desc: 'Precomputed aggregate views update incrementally as events arrive, serving low-latency analytics reads without expensive full scans.',
      code: 'CREATE MATERIALIZED VIEW hourly_revenue AS\n  SELECT region, COUNT(*) AS orders, SUM(amount) AS revenue\n  FROM orders GROUP BY region, window(1h);'
    },
    query: {
      title: 'Query Console',
      subtitle: 'SQL query interface powered by Go API',
      heading: 'Low-Latency Go Query Service',
      desc: 'Queries hit precomputed state backed by PostgreSQL durability and Redis caching for fast dashboard reads.',
      code: 'SELECT region, orders, revenue\nFROM hourly_revenue\nORDER BY revenue DESC LIMIT 10;'
    },
    metrics: {
      title: 'Real-time Metrics',
      subtitle: 'Prometheus metrics & Grafana dashboards',
      heading: 'Observability Stack',
      desc: 'Exports Prometheus telemetry and ships with Grafana dashboard definitions to track ingestion throughput, query latency, and system health.',
      code: 'streamview_ingest_events_total{protocol="grpc"}\nstreamview_query_latency_ms{quantile="0.95"}'
    },
    storage: {
      title: 'Storage',
      subtitle: 'PostgreSQL persistence + Redis caching',
      heading: 'Durable Storage & Cache Layer',
      desc: 'PostgreSQL stores materialized state and metadata durably while Redis caches hot view reads to keep dashboard queries responsive.',
      code: 'Primary Store: PostgreSQL (durable view state)\nCache Layer:   Redis (hot query acceleration)'
    },
    health: {
      title: 'System Health',
      subtitle: 'Service status & dependency checks',
      heading: 'Subsystem Health Checks',
      desc: 'Tracks ingestion service, stream processor, message broker, PostgreSQL storage, and Redis cache connectivity from a single control plane.',
      code: 'GET /healthz -> { "api": "ok", "engine": "running" }'
    },
    settings: {
      title: 'Settings',
      subtitle: 'Self-hosted engine configuration',
      heading: 'Self-Hosted Deployment',
      desc: 'Configured for self-hosted container deployment with isolated ingestion, query, storage, and monitoring services.',
      code: 'MODE=combined  API_PORT=8080  METRICS_PORT=9090'
    }
  };

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.svNav;
      const meta = VIEWS[id];
      if (!meta) return;
      navBtns.forEach(b => {
        const active = b.dataset.svNav === id;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (viewTitle) viewTitle.textContent = meta.title;
      if (viewSubtitle) viewSubtitle.textContent = meta.subtitle;

      const isHome = id === 'dashboard';
      if (dashBody) dashBody.hidden = !isHome;
      if (tabDetail) {
        tabDetail.hidden = isHome;
        if (!isHome && tabTitle && tabDesc) {
          tabTitle.textContent = meta.heading;
          tabDesc.textContent = meta.desc;
          const codeEl = document.getElementById('svTabCode');
          if (codeEl) codeEl.textContent = meta.code || '';
        }
      }
    });
  });

  // Cluster node pill selection inside illustrative overview
  const nodeDetail = document.getElementById('svNodeDetail');
  const nodePills = Array.from(section.querySelectorAll('[data-sv-node]'));
  const NODE_INFO = {
    'Node-1': 'Illustrative role: REST/gRPC ingestion + coordinator',
    'Node-2': 'Illustrative role: Incremental view processor',
    'Node-3': 'Illustrative role: Go query API + Redis read cache'
  };
  nodePills.forEach(pill => {
    pill.addEventListener('click', () => {
      const name = pill.dataset.svNode;
      nodePills.forEach(p => {
        const on = p.dataset.svNode === name;
        p.classList.toggle('is-selected', on);
        p.setAttribute('aria-pressed', String(on));
      });
      if (nodeDetail) nodeDetail.textContent = `${name} — ${NODE_INFO[name] || 'Illustrative node'}`;
    });
  });
})();

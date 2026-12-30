/**
 * projects.js — projects.aayush.com.au
 * Renders the 12-project showcase, dynamic category filters,
 * and accessible deep-linkable modal detail view (#project/<slug>).
 */
(function () {
  'use strict';

  const CATEGORIES = [
    'All',
    'Products & Systems',
    'Client Work',
    'Labs & Learning',
  ];

  const PROJECTS = [
    {
      slug: 'beverage-inventory-ops',
      name: 'Beverage Inventory & Operations System',
      category: 'Products & Systems',
      status: 'Live, daily use',
      statusKind: 'live',
      brief:
        'Production inventory and operations web app used daily in corporate hospitality operations in Sydney: 100+ SKUs, stocktakes, function consumption tracking, supplier order emails, monthly Excel reporting.',
      whatItIs:
        'A production inventory and operations web application built for daily use in corporate hospitality operations in Sydney, managing over 100 SKUs across stocktakes, function usage, and supplier replenishment.',
      whyIBuiltIt:
        'Manual spreadsheets made stocktakes, function consumption tracking, and supplier ordering slow and error-prone. I built a dedicated web app backed by a relational database so daily operations run from one live source of truth.',
      whatItDoes: [
        'Tracks 100+ beverage SKUs with live stock levels and structured stocktakes.',
        'Logs function consumption against events and service periods.',
        'Generates supplier order emails directly from low-stock and restock counts.',
        'Exports monthly Excel reporting for operational review and reconciliation.',
      ],
      stack: ['JavaScript', 'Supabase/Postgres', 'HTML/CSS'],
      links: [],
      privateNote: 'Private production web app used daily in Sydney corporate hospitality operations.',
    },
    {
      slug: 'acws-client-portal',
      name: 'ACWS Client Portal',
      category: 'Products & Systems',
      status: 'Live',
      statusKind: 'live',
      brief:
        'Password-protected client portal for ACWS: support ticketing, service agreements, billing and studio CRM.',
      whatItIs:
        'A password-protected client portal and internal operations workspace for Aayush Creative Web Studio (ACWS), combining support ticketing, service agreements, billing records, and studio CRM in one interface.',
      whyIBuiltIt:
        'Managing client requests, agreements, and care-plan billing across scattered email threads does not scale. I built a lightweight Cloudflare-native portal tailored to how ACWS operates.',
      whatItDoes: [
        'Provides password-protected access for ACWS clients and studio administration.',
        'Tracks support tickets and updates with transactional email notifications via Resend.',
        'Stores service agreements, billing status, and studio CRM records in Cloudflare D1.',
        'Runs on Cloudflare Pages with zero third-party SaaS lock-in.',
      ],
      stack: ['JavaScript', 'Cloudflare Pages', 'Cloudflare D1', 'Resend'],
      links: [],
      privateNote: 'Password-protected client portal for active ACWS clients.',
    },
    {
      slug: 'acws-client-onboarding',
      name: 'ACWS Client Onboarding Form',
      category: 'Products & Systems',
      status: 'Live',
      statusKind: 'live',
      brief:
        'Branded 4-step website kickoff and project brief form that feeds the ACWS delivery pipeline.',
      whatItIs:
        'A branded 4-step website kickoff and project brief intake application that captures client requirements and feeds directly into the ACWS delivery pipeline.',
      whyIBuiltIt:
        'Delivering websites in 5 working days requires complete, structured project briefs up front. I built a guided onboarding flow so clients can submit business details, goals, and assets in minutes.',
      whatItDoes: [
        'Guides clients through a structured 4-step kickoff and project brief.',
        'Persists submissions into Cloudflare D1 for the ACWS delivery workflow.',
        'Triggers confirmation and internal studio notifications via Resend.',
        'Hosted on Cloudflare Pages with fast load times on mobile and desktop.',
      ],
      stack: ['JavaScript', 'Cloudflare Pages', 'Cloudflare D1', 'Resend'],
      links: [],
      privateNote: 'Issued directly to ACWS clients at project kickoff.',
    },
    {
      slug: 'staff-onboarding-sop-portal',
      name: 'Staff Onboarding & SOP Portal',
      category: 'Products & Systems',
      status: 'Live, in use',
      statusKind: 'live',
      brief:
        'Zero-build staff onboarding, SOP reference library and training portal for hospitality operations teams.',
      whatItIs:
        'A zero-build web portal housing staff onboarding guides, standard operating procedures (SOPs), and training materials for hospitality operations teams.',
      whyIBuiltIt:
        'Printed binders and scattered PDFs go stale quickly and are hard to search mid-shift. I built a clean, zero-dependency reference library that staff can open instantly on any device.',
      whatItDoes: [
        'Organises onboarding checklists, shift procedures, and operational SOPs in one portal.',
        'Runs as pure static HTML, CSS, and JavaScript with zero build step or framework overhead.',
        'Provides quick navigation and clear reference layouts for frontline operations teams.',
      ],
      stack: ['JavaScript', 'HTML/CSS'],
      links: [],
      privateNote: 'Internal hospitality operations portal currently in active team use.',
    },
    {
      slug: 'acws',
      name: 'ACWS — Aayush Creative Web Studio',
      category: 'Client Work',
      status: 'Live business',
      statusKind: 'live',
      brief:
        'Sydney web studio founded and built end to end: fixed-price websites for local businesses delivered in 5 working days with 100% client ownership, plus SEO, Google profile, onboarding and care-plan operations.',
      whatItIs:
        'A Sydney web studio I founded and built end to end, delivering fixed-price websites for local businesses in 5 working days with 100% client ownership.',
      whyIBuiltIt:
        'Local Sydney businesses often face slow timelines, bloated templates, or agencies that hold domains and sites hostage. ACWS was built to deliver fast, clean websites with transparent scope and full client ownership.',
      whatItDoes: [
        'Delivers fixed-price, mobile-first local business websites in 5 working days.',
        'Includes technical SEO, structured schema, and Google Business Profile setup.',
        'Connects onboarding, care-plan operations, and client support on Cloudflare infrastructure.',
      ],
      stack: ['HTML/CSS', 'JavaScript', 'Cloudflare', 'SEO/schema'],
      links: [
        { label: 'Visit acws.com.au ↗', url: 'https://acws.com.au', external: true, primary: true },
      ],
    },
    {
      slug: 'aayush-it-services',
      name: 'Aayush IT Services',
      category: 'Client Work',
      status: 'Live business',
      statusKind: 'live',
      brief:
        '43-page managed IT services site: Microsoft 365, cloud and security support for Sydney businesses, serverless contact API, entity SEO and automated QA.',
      whatItIs:
        'A 43-page managed IT services website covering Microsoft 365, cloud, and security support for Sydney businesses, backed by a serverless contact API and automated QA.',
      whyIBuiltIt:
        'To present managed IT, Microsoft 365, and security services clearly across dedicated service and location pages with fast performance, reliable enquiry handling, and verifiable build quality.',
      whatItDoes: [
        'Covers Microsoft 365, cloud, and security services across 43 static pages with entity SEO.',
        'Handles enquiries through a Cloudflare Pages Functions serverless API and Resend.',
        'Validates layout, links, and forms using automated Playwright QA checks.',
      ],
      stack: ['HTML/CSS', 'JavaScript', 'Cloudflare Pages', 'Pages Functions', 'Resend', 'Playwright'],
      links: [
        { label: 'Visit it.acws.com.au ↗', url: 'https://it.acws.com.au', external: true, primary: true },
      ],
    },
    {
      slug: 'client-website-builds',
      name: 'Client Website Builds',
      category: 'Client Work',
      status: 'Multiple live/demo builds',
      statusKind: 'live',
      brief:
        'Websites for Sydney local businesses across trades, retail and hospitality, built on the ACWS system: fast static sites, local SEO, suburb/service pages.',
      whatItIs:
        'A body of client and preview websites built for Sydney local businesses across trades, retail, and hospitality using the ACWS static delivery system.',
      whyIBuiltIt:
        'Local service businesses need fast-loading websites structured around the suburbs and services their customers actually search for, without ongoing CMS maintenance overhead.',
      whatItDoes: [
        'Delivers lightweight static websites deployed on Cloudflare Pages.',
        'Implements local SEO foundations and dedicated suburb and service pages.',
        'Built for mobile usability, clean typography, and direct enquiry conversion.',
      ],
      stack: ['HTML/CSS', 'JavaScript', 'Cloudflare Pages'],
      links: [
        { label: 'Explore ACWS ↗', url: 'https://acws.com.au', external: true, primary: true },
      ],
    },
    {
      slug: 'it-troubleshooting-kb',
      name: 'IT Troubleshooting Knowledge Base',
      category: 'Labs & Learning',
      status: 'Live',
      statusKind: 'live',
      brief: 'Searchable, zero-dependency knowledge base with 153 IT support articles.',
      whatItIs:
        'A searchable, zero-dependency IT troubleshooting knowledge base containing 153 structured IT support articles.',
      whyIBuiltIt:
        'To consolidate repeatable diagnostic steps, command references, and resolution checklists into a fast, always-accessible static reference tool.',
      whatItDoes: [
        'Indexes 153 IT support articles with instant client-side search and filtering.',
        'Covers accounts, Exchange, Teams, Windows, Intune/MDM, networking, and security workflows.',
        'Built with plain HTML and JavaScript for zero external runtime dependencies.',
      ],
      stack: ['HTML', 'JavaScript'],
      links: [
        { label: 'Open kb.aayush.com.au ↗', url: 'https://kb.aayush.com.au', external: true, primary: true },
      ],
    },
    {
      slug: 'enterprise-it-labs',
      name: 'Enterprise IT Labs',
      category: 'Labs & Learning',
      status: 'Ongoing lab',
      statusKind: 'lab',
      brief:
        'Hands-on infrastructure labs: Microsoft 365 E5 tenant, Entra ID/Intune, multi-VLAN network design, Azure virtual AD/VPN, multi-domain DNS.',
      whatItIs:
        'A suite of hands-on enterprise infrastructure labs documenting real configurations across Microsoft 365, Azure, networking, and production DNS.',
      whyIBuiltIt:
        'To build, test, and document end-to-end cloud identity, endpoint management, segmented networking, hybrid Active Directory, and DNS setups in realistic environments.',
      whatItDoes: [
        'Microsoft 365 E5 tenant with Entra ID, Intune MDM, Autopilot, and Zero Trust Conditional Access.',
        'Multi-VLAN network design with 802.1Q trunking, inter-VLAN routing, Layer-3 switching, and per-VLAN DHCP.',
        'Azure virtual Active Directory on Windows Server 2022 with GPOs and Site-to-Site VPN.',
        'Multi-domain DNS infrastructure with A, CNAME, MX, SPF/DKIM, and HTTPS routing.',
      ],
      stack: ['Microsoft 365', 'Azure', 'Networking'],
      links: [
        { label: 'M365 E5 Tenant Lab →', url: 'm365-tenant.html', external: false, primary: true },
        { label: 'Multi-VLAN Design Lab →', url: 'vlan-design.html', external: false, primary: false },
        { label: 'Azure AD & VPN Lab →', url: 'virtual-ad-vpn.html', external: false, primary: false },
        { label: 'Multi-Domain DNS Lab →', url: 'dns-portfolio.html', external: false, primary: false },
      ],
    },
    {
      slug: 'bca-study-portal',
      name: 'BCA Study Portal',
      category: 'Labs & Learning',
      status: 'Live',
      statusKind: 'live',
      brief:
        'Interactive study portal for the Online Manipal BCA (Cloud & Security), unit-by-unit notes, quizzes and revision tools.',
      whatItIs:
        'An interactive web study portal built for the Online Manipal Bachelor of Computer Applications (Cloud & Security), organising unit-by-unit notes, quizzes, and revision tools.',
      whyIBuiltIt:
        'Static lecture PDFs make active recall difficult. I built a structured revision portal so each subject and unit can be reviewed and tested interactively.',
      whatItDoes: [
        'Organises coursework into unit-by-unit study notes for Cloud & Security modules.',
        'Includes interactive quizzes and revision tools for active recall.',
        'Runs as a fast static web app in plain HTML and JavaScript.',
      ],
      stack: ['HTML', 'JavaScript'],
      links: [
        { label: 'Open uni.aayush.com.au ↗', url: 'https://uni.aayush.com.au', external: true, primary: true },
      ],
    },
    {
      slug: 'aayush-acharya-os',
      name: 'AAYUSH_ACHARYA_OS',
      category: 'Labs & Learning',
      status: 'Live',
      statusKind: 'live',
      brief:
        'Terminal-aesthetic personal site: 3D cube, fastfetch identity panel, Cmd+K command palette, game room, entity SEO.',
      whatItIs:
        'My terminal-aesthetic personal hub at aayush.com.au, designed as an interactive OS-inspired interface with a 3D Three.js cube, fastfetch identity panel, Cmd+K palette, and game room.',
      whyIBuiltIt:
        'To create a cohesive personal hub and shared visual identity across my subdomains while pairing interactive terminal polish with clean entity SEO.',
      whatItDoes: [
        'Renders an interactive Three.js 3D terminal cube with a pixel-art fallback.',
        'Features a fastfetch identity panel, Cmd+K command palette, and browser arcade.',
        'Implements Person JSON-LD entity SEO linking across my sites and profiles.',
      ],
      stack: ['JavaScript', 'Three.js', 'HTML/CSS'],
      links: [
        { label: 'Open aayush.com.au ↗', url: 'https://aayush.com.au', external: true, primary: true },
      ],
    },
    {
      slug: 'c-programming',
      name: 'C Programming',
      category: 'Labs & Learning',
      status: 'Learning archive',
      statusKind: 'archive',
      brief: 'C exercises and console applications, including a CLI ATM and banking simulator.',
      whatItIs:
        'A learning archive of C programming exercises and console applications, including a command-line ATM and banking simulator.',
      whyIBuiltIt:
        'To practise core systems programming fundamentals—memory, control flow, structs, and terminal I/O—through self-contained console programs.',
      whatItDoes: [
        'Includes structured C exercises covering core language fundamentals.',
        'Features a CLI ATM and banking simulator with account workflows in the terminal.',
      ],
      stack: ['C'],
      links: [
        { label: 'View GitHub Profile ↗', url: 'https://github.com/hi-its-aayush', external: true, primary: false },
      ],
    },
  ];

  // DOM references
  const filterTabsEl = document.getElementById('filter-tabs');
  const filterCountEl = document.getElementById('filter-count');
  const gridEl = document.getElementById('projects-grid');
  const modalBackdrop = document.getElementById('project-modal');
  const modalCmd = document.getElementById('modal-cmd');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalStatus = document.getElementById('modal-status');
  const modalTitle = document.getElementById('modal-title');
  const modalWhat = document.getElementById('modal-what');
  const modalWhy = document.getElementById('modal-why');
  const modalDoes = document.getElementById('modal-does');
  const modalStack = document.getElementById('modal-stack');
  const modalStatusText = document.getElementById('modal-status-text');
  const modalLinks = document.getElementById('modal-links');

  if (!filterTabsEl || !gridEl || !modalBackdrop) return;

  let activeCategory = 'All';
  let activeSlug = null;
  let lastTriggerEl = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getFilteredProjects(category) {
    if (category === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }

  function renderFilterTabs() {
    filterTabsEl.innerHTML = CATEGORIES.map((cat) => {
      const count = getFilteredProjects(cat).length;
      const selected = cat === activeCategory;
      return `<button type="button" class="filter-tab" role="tab" aria-selected="${selected ? 'true' : 'false'}" data-filter="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
    }).join('');

    filterTabsEl.querySelectorAll('.filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCat = btn.getAttribute('data-filter') || 'All';
        if (nextCat === activeCategory) return;
        activeCategory = nextCat;
        renderFilterTabs();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    const items = getFilteredProjects(activeCategory);

    if (filterCountEl) {
      filterCountEl.innerHTML = `Showing <strong>${items.length}</strong> of <strong>${PROJECTS.length}</strong> projects`;
    }

    gridEl.innerHTML = items
      .map((p) => {
        const dotClass =
          p.statusKind === 'lab'
            ? 'status-dot lab'
            : p.statusKind === 'archive'
              ? 'status-dot archive'
              : 'status-dot';

        const linkHint =
          p.links.length > 1
            ? `${p.links.length} lab pages`
            : p.links.length === 1
              ? 'Live link'
              : '';

        return `
          <button
            type="button"
            class="showcase-card"
            data-slug="${escapeHtml(p.slug)}"
            aria-haspopup="dialog"
            aria-label="${escapeHtml(p.name)} — ${escapeHtml(p.category)} — View details"
          >
            <div class="card-meta-row">
              <span class="cat-badge" data-cat="${escapeHtml(p.category)}">${escapeHtml(p.category)}</span>
              <span class="status-badge">
                <span class="${dotClass}" aria-hidden="true"></span>
                <span>${escapeHtml(p.status)}</span>
              </span>
            </div>
            <h2 class="card-title">${escapeHtml(p.name)}</h2>
            <p class="card-brief">${escapeHtml(p.brief)}</p>
            <div class="card-stack">
              ${p.stack.map((tech) => `<span class="stack-chip">${escapeHtml(tech)}</span>`).join('')}
            </div>
            <div class="card-footer">
              <span class="card-cta">View details →</span>
              ${linkHint ? `<span class="card-link-hint">${escapeHtml(linkHint)}</span>` : ''}
            </div>
          </button>
        `;
      })
      .join('');

    gridEl.querySelectorAll('.showcase-card').forEach((card) => {
      card.addEventListener('click', () => {
        const slug = card.getAttribute('data-slug');
        if (slug) openModal(slug, card, true);
      });
    });
  }

  function openModal(slug, triggerEl, updateHash) {
    const project = PROJECTS.find((p) => p.slug === slug);
    if (!project) return;

    activeSlug = project.slug;
    if (triggerEl) {
      lastTriggerEl = triggerEl;
    } else {
      lastTriggerEl = gridEl.querySelector(`.showcase-card[data-slug="${project.slug}"]`);
    }

    const dotClass =
      project.statusKind === 'lab'
        ? 'status-dot lab'
        : project.statusKind === 'archive'
          ? 'status-dot archive'
          : 'status-dot';

    modalCmd.textContent = `cat ./projects/${project.slug}.md`;
    modalCategory.textContent = project.category;
    modalCategory.setAttribute('data-cat', project.category);
    modalStatus.innerHTML = `<span class="${dotClass}" aria-hidden="true"></span><span>${escapeHtml(project.status)}</span>`;
    modalTitle.textContent = project.name;
    modalWhat.textContent = project.whatItIs;
    modalWhy.textContent = project.whyIBuiltIt;
    modalDoes.innerHTML = project.whatItDoes.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
    modalStack.innerHTML = project.stack.map((tech) => `<span class="stack-chip">${escapeHtml(tech)}</span>`).join('');
    modalStatusText.textContent = project.status;

    if (project.links.length > 0) {
      modalLinks.innerHTML = project.links
        .map((lnk) => {
          const cls = lnk.primary ? 'modal-link-btn' : 'modal-link-btn secondary';
          const attrs = lnk.external ? ' target="_blank" rel="noopener"' : '';
          return `<a class="${cls}" href="${escapeHtml(lnk.url)}"${attrs}>${escapeHtml(lnk.label)}</a>`;
        })
        .join('');
    } else {
      modalLinks.innerHTML = `<div class="modal-private-note">${escapeHtml(project.privateNote || 'Private production system.')}</div>`;
    }

    modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');

    if (updateHash) {
      const targetHash = `#project/${project.slug}`;
      if (window.location.hash !== targetHash) {
        try {
          history.pushState(null, '', targetHash);
        } catch (err) {
          window.location.hash = targetHash;
        }
      }
    }

    modalCloseBtn.focus();
  }

  function closeModal(clearHash) {
    if (modalBackdrop.hidden) return;

    modalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
    const slugToRestore = activeSlug;
    activeSlug = null;

    if (clearHash && window.location.hash.startsWith('#project/')) {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (err) {
        window.location.hash = '';
      }
    }

    if (lastTriggerEl && document.body.contains(lastTriggerEl)) {
      lastTriggerEl.focus();
    } else if (slugToRestore) {
      const fallbackCard = gridEl.querySelector(`.showcase-card[data-slug="${slugToRestore}"]`);
      if (fallbackCard) fallbackCard.focus();
    }
    lastTriggerEl = null;
  }

  function syncFromHash() {
    const hash = window.location.hash || '';
    const match = hash.match(/^#project\/([a-z0-9-]+)$/i);
    if (match) {
      const slug = match[1].toLowerCase();
      const exists = PROJECTS.some((p) => p.slug === slug);
      if (exists) {
        openModal(slug, null, false);
        return;
      }
    }
    if (!modalBackdrop.hidden) {
      closeModal(false);
    }
  }

  // Modal close handlers
  modalCloseBtn.addEventListener('click', () => closeModal(true));

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal(true);
  });

  // Keyboard support: Esc to close + focus trap inside modal
  document.addEventListener('keydown', (e) => {
    if (modalBackdrop.hidden) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal(true);
      return;
    }

    if (e.key === 'Tab') {
      const focusables = modalBackdrop.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener('hashchange', syncFromHash);

  // Initial render
  renderFilterTabs();
  renderGrid();
  syncFromHash();
})();

/* ============================================================================
   GRUPO DX — INTERACTIVE ENGINE
   - Magnetic Zoom & Drag Ecosystem Logo Carousel + Live Dossier (Dobra 3)
   - 9:16 Vertical Video Deck (Dobra 7)
   - 5-Step Process Stepper, FAQ Accordion & Multi-Step Executive Evaluation Modal
   ============================================================================ */

(() => {
  'use strict';

  /* --------------------------------------------------------------------------
     1. DATA MODELS (Only official Grupo DX entities from Figma copy)
     -------------------------------------------------------------------------- */
  const ECOSYSTEM_COMPANIES = [
    {
      id: 'qualead',
      name: 'QUALEAD',
      monogram: 'Q',
      category: 'propria',
      categoryLabel: 'Empresas próprias',
      logoUrl: 'assets/logo-qualead.jpg',
      plateStyle: 'dark',
      description: 'Agência de marketing, com geração de leads e apoio ao agendamento comercial.'
    },
    {
      id: 'viagemfacil-dx',
      name: 'Viagemfacil.DX',
      monogram: 'VF',
      category: 'propria',
      categoryLabel: 'Empresas próprias',
      logoUrl: 'assets/logo-viagem-facil-dx.png',
      plateStyle: 'light',
      description: 'Agência de viagens com atendimento especializado.'
    },
    {
      id: 'uniprod',
      name: 'UNI ProD',
      monogram: 'UP',
      category: 'propria',
      categoryLabel: 'Empresas próprias',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Universidade corporativa, com mentorias de vendas e gestão.'
    },
    {
      id: 'prodcont',
      name: 'ProDCont',
      monogram: 'PC',
      category: 'propria',
      categoryLabel: 'Empresas próprias',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Contabilidade e suporte fiscal acessível para a operação.'
    },
    {
      id: 'prodtech',
      name: 'ProDTech',
      monogram: 'PT',
      category: 'propria',
      categoryLabel: 'Empresas próprias',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Plataformas digitais, CRM e controle comercial em tempo real.'
    },
    {
      id: 'prodseg',
      name: 'ProDSeg',
      monogram: 'PS',
      category: 'propria',
      categoryLabel: 'Empresas próprias',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Portfólio de seguros, saúde e proteção patrimonial.'
    },
    {
      id: 'd-visao',
      name: 'D+VISÃO',
      monogram: 'D+',
      category: 'propria',
      categoryLabel: 'Empresas próprias',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Distribuidora de óculos de sol e de grau, com atendimento on-line.'
    },
    {
      id: 'proconsumo',
      name: 'ProConsumo',
      monogram: 'PC',
      category: 'associacao',
      categoryLabel: 'Associações parceiras',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Orientação e ações extrajudiciais e judiciais para as mais diversas relações de consumo.'
    },
    {
      id: 'protransito',
      name: 'ProTrânsito',
      monogram: 'TR',
      category: 'associacao',
      categoryLabel: 'Associações parceiras',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Defesa de trânsito com mais de 400 serviços para o condutor.'
    },
    {
      id: 'provprev',
      name: 'ProvPrev',
      monogram: 'PP',
      category: 'associacao',
      categoryLabel: 'Associações parceiras',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Serviços técnicos e jurídicos para o cliente final.'
    }
  ];

  // 3 vertical 9:16 video slots matching Figma (ready to receive real MP4/embed URLs)
  const STORIES_LIST = [
    { id: 'story-1', accent: 'rgba(229, 190, 92, 0.28)' },
    { id: 'story-2', accent: 'rgba(210, 152, 42, 0.26)' },
    { id: 'story-3', accent: 'rgba(242, 206, 114, 0.24)' }
  ];

  /* --------------------------------------------------------------------------
     2. HEADER SCROLL STATE & SCROLL REVEAL
     -------------------------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  const syncHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', syncHeaderState, { passive: true });
  syncHeaderState();

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------------------------
     3. DOBRA 3 — INTERACTIVE LOGO CAROUSEL (1-BY-1 DRAG + CLICK ZOOM/SHRINK)
     -------------------------------------------------------------------------- */
  const logoViewport = document.getElementById('logoCarouselViewport');
  const logoTrack = document.getElementById('logoCarouselTrack');
  const logoDots = document.getElementById('logoCarouselDots');
  const logoPrevBtn = document.getElementById('logoPrevBtn');
  const logoNextBtn = document.getElementById('logoNextBtn');
  const filterBtns = document.querySelectorAll('[data-eco-filter]');

  const dossierEl = document.getElementById('companyDossier');
  const dossierType = document.getElementById('dossierType');
  const dossierCounter = document.getElementById('dossierCounter');
  const dossierName = document.getElementById('dossierName');
  const dossierDesc = document.getElementById('dossierDesc');

  let currentEcoFilter = 'propria';
  let filteredCompanies = ECOSYSTEM_COMPANIES.filter((c) => c.category === currentEcoFilter);
  let activeLogoIdx = 0;
  let logoDragStartX = 0;
  let logoDragDeltaX = 0;
  let logoPointerActive = false;
  let logoWasDragged = false;

  const getLogoCardStep = () => {
    const firstCard = logoTrack?.querySelector('.logo-card');
    if (!firstCard) return 240;
    const style = window.getComputedStyle(firstCard);
    return firstCard.offsetWidth + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
  };

  const getLogoBaseOffset = (index) => {
    if (!logoViewport) return 0;
    const step = getLogoCardStep();
    return logoViewport.clientWidth / 2 - (index * step + step / 2);
  };

  const updateDossierPanel = (company) => {
    if (!company || !dossierEl) return;
    dossierEl.classList.add('is-swapping');
    setTimeout(() => {
      dossierType.textContent = company.categoryLabel;
      dossierCounter.textContent = `${String(activeLogoIdx + 1).padStart(2, '0')} / ${String(filteredCompanies.length).padStart(2, '0')}`;
      dossierName.textContent = company.name;
      dossierDesc.textContent = company.description;
      dossierEl.classList.remove('is-swapping');
    }, 110);
  };

  const updateLogoCarouselVisuals = (extraOffset = 0, animateDossier = true) => {
    if (!logoTrack || !logoViewport) return;
    const offset = getLogoBaseOffset(activeLogoIdx) + extraOffset;
    logoTrack.style.transform = `translate3d(${offset}px, 0, 0)`;

    const cards = logoTrack.querySelectorAll('.logo-card');
    cards.forEach((card, idx) => {
      const dist = Math.abs(idx - activeLogoIdx);
      card.classList.toggle('is-active', dist === 0);
      card.classList.toggle('is-neighbor', dist === 1);
      card.setAttribute('aria-pressed', String(dist === 0));
    });

    logoDots?.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === activeLogoIdx);
    });

    if (animateDossier) {
      updateDossierPanel(filteredCompanies[activeLogoIdx]);
    }
  };

  const setActiveLogoIndex = (nextIdx) => {
    const clamped = Math.max(0, Math.min(filteredCompanies.length - 1, nextIdx));
    activeLogoIdx = clamped;
    updateLogoCarouselVisuals(0, true);
  };

  const renderLogoCarousel = () => {
    if (!logoTrack || !logoDots) return;

    logoTrack.innerHTML = filteredCompanies
      .map((item, idx) => {
        let visualHTML = '';
        if (item.logoUrl) {
          const plateClass =
            item.plateStyle === 'light'
              ? 'logo-card-visual logo-card-visual--light-plate'
              : 'logo-card-visual logo-card-visual--dark-plate';
          visualHTML = `
            <div class="${plateClass}">
              <img src="${item.logoUrl}" alt="Logo ${item.name}" draggable="false" />
            </div>
          `;
        } else {
          visualHTML = `
            <div class="logo-card-visual">
              <div class="logo-monogram-badge">
                <div class="monogram-ring">${item.monogram}</div>
              </div>
            </div>
          `;
        }

        return `
          <button
            type="button"
            class="logo-card"
            data-logo-idx="${idx}"
            aria-label="${item.name}"
            aria-pressed="false"
          >
            ${visualHTML}
            <span class="logo-card-footer">${item.name}</span>
          </button>
        `;
      })
      .join('');

    logoDots.innerHTML = filteredCompanies
      .map(
        (item, idx) =>
          `<button type="button" class="carousel-dot ${idx === activeLogoIdx ? 'is-active' : ''}" data-logo-dot="${idx}" aria-label="Selecionar ${item.name}"></button>`
      )
      .join('');

    requestAnimationFrame(() => updateLogoCarouselVisuals(0, true));
  };

  if (logoViewport && logoTrack) {
    renderLogoCarousel();

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentEcoFilter = btn.dataset.ecoFilter;
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        filteredCompanies = ECOSYSTEM_COMPANIES.filter((c) => c.category === currentEcoFilter);
        activeLogoIdx = 0;
        renderLogoCarousel();
      });
    });

    logoPrevBtn?.addEventListener('click', () => {
      setActiveLogoIndex(activeLogoIdx > 0 ? activeLogoIdx - 1 : filteredCompanies.length - 1);
    });

    logoNextBtn?.addEventListener('click', () => {
      setActiveLogoIndex(activeLogoIdx < filteredCompanies.length - 1 ? activeLogoIdx + 1 : 0);
    });

    logoDots?.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-logo-dot]');
      if (!dot) return;
      setActiveLogoIndex(Number(dot.dataset.logoDot));
    });

    logoTrack.addEventListener('click', (e) => {
      if (logoWasDragged) {
        logoWasDragged = false;
        return;
      }
      const card = e.target.closest('[data-logo-idx]');
      if (!card) return;
      setActiveLogoIndex(Number(card.dataset.logoIdx));
    });

    logoViewport.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      logoPointerActive = true;
      logoWasDragged = false;
      logoDragStartX = e.clientX;
      logoDragDeltaX = 0;
    });

    window.addEventListener('pointermove', (e) => {
      if (!logoPointerActive) return;
      logoDragDeltaX = e.clientX - logoDragStartX;
      if (Math.abs(logoDragDeltaX) > 10) {
        if (!logoWasDragged) {
          logoWasDragged = true;
          logoViewport.classList.add('is-dragging');
          logoTrack.classList.add('is-dragging');
        }
        updateLogoCarouselVisuals(logoDragDeltaX, false);
      }
    });

    const endLogoDrag = () => {
      if (!logoPointerActive) return;
      logoPointerActive = false;
      logoViewport.classList.remove('is-dragging');
      logoTrack.classList.remove('is-dragging');

      const step = getLogoCardStep();
      if (logoWasDragged && Math.abs(logoDragDeltaX) > 36) {
        const direction = logoDragDeltaX < 0 ? 1 : -1;
        const stepsMoved = Math.max(1, Math.round(Math.abs(logoDragDeltaX) / step));
        setActiveLogoIndex(activeLogoIdx + direction * stepsMoved);
      } else if (logoWasDragged) {
        updateLogoCarouselVisuals(0, false);
      }
      logoDragDeltaX = 0;
      setTimeout(() => {
        logoWasDragged = false;
      }, 60);
    };

    window.addEventListener('pointerup', endLogoDrag);
    window.addEventListener('pointercancel', endLogoDrag);

    let wheelLock = false;
    logoViewport.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
        e.preventDefault();
        if (wheelLock) return;
        wheelLock = true;
        setActiveLogoIndex(activeLogoIdx + (e.deltaX > 0 ? 1 : -1));
        setTimeout(() => {
          wheelLock = false;
        }, 280);
      },
      { passive: false }
    );

    window.addEventListener('resize', () => updateLogoCarouselVisuals(0, false));
  }

  /* --------------------------------------------------------------------------
     4. DOBRA 7 — 9:16 VERTICAL VIDEO CAROUSEL DECK (NO FABRICATED COPY)
     -------------------------------------------------------------------------- */
  const storiesDeckStage = document.getElementById('storiesDeckStage');
  const storiesDots = document.getElementById('storiesDots');
  const storiesPrevBtn = document.getElementById('storiesPrevBtn');
  const storiesNextBtn = document.getElementById('storiesNextBtn');

  let activeStoryDeckIdx = 0;

  const renderStoriesDeck = () => {
    if (!storiesDeckStage || !storiesDots) return;
    storiesDeckStage.innerHTML = STORIES_LIST.map(
      (story, idx) => `
      <article
        class="story-deck-card story-deck-card--clean"
        data-story-deck-idx="${idx}"
        style="--story-accent: ${story.accent}"
        tabindex="0"
        aria-label="Vídeo ${idx + 1} de Sócios-Cotistas"
      >
        <div class="story-card-center">
          <button type="button" class="story-play-trigger" data-play-story-idx="${idx}" aria-label="Reproduzir vídeo ${idx + 1}">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.2-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/></svg>
          </button>
        </div>
      </article>
    `
    ).join('');

    storiesDots.innerHTML = STORIES_LIST.map(
      (_, idx) =>
        `<button type="button" class="carousel-dot ${idx === activeStoryDeckIdx ? 'is-active' : ''}" data-story-dot="${idx}" aria-label="Vídeo ${idx + 1}"></button>`
    ).join('');

    updateStoriesDeckPositions();
  };

  const updateStoriesDeckPositions = () => {
    if (!storiesDeckStage) return;
    const total = STORIES_LIST.length;
    const cards = storiesDeckStage.querySelectorAll('.story-deck-card');
    cards.forEach((card, idx) => {
      card.classList.remove('pos-center', 'pos-left', 'pos-right', 'pos-hidden');
      const diff = (idx - activeStoryDeckIdx + total) % total;
      if (diff === 0) {
        card.classList.add('pos-center');
      } else if (diff === 1) {
        card.classList.add('pos-right');
      } else if (diff === total - 1) {
        card.classList.add('pos-left');
      } else {
        card.classList.add('pos-hidden');
      }
    });

    storiesDots?.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === activeStoryDeckIdx);
    });
  };

  const setStoryDeckIndex = (idx) => {
    const total = STORIES_LIST.length;
    activeStoryDeckIdx = (idx + total) % total;
    updateStoriesDeckPositions();
  };

  if (storiesDeckStage) {
    renderStoriesDeck();

    storiesPrevBtn?.addEventListener('click', () => setStoryDeckIndex(activeStoryDeckIdx - 1));
    storiesNextBtn?.addEventListener('click', () => setStoryDeckIndex(activeStoryDeckIdx + 1));

    storiesDots?.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-story-dot]');
      if (!dot) return;
      setStoryDeckIndex(Number(dot.dataset.storyDot));
    });

    let storyDragStartX = 0;
    let storyPointerDown = false;
    let storySwiped = false;

    storiesDeckStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.story-play-trigger')) return;
      storyPointerDown = true;
      storySwiped = false;
      storyDragStartX = e.clientX;
      storiesDeckStage.classList.add('is-dragging');
    });

    storiesDeckStage.addEventListener('pointerup', (e) => {
      if (!storyPointerDown) return;
      storyPointerDown = false;
      storiesDeckStage.classList.remove('is-dragging');
      const dx = e.clientX - storyDragStartX;
      if (Math.abs(dx) > 40) {
        storySwiped = true;
        setStoryDeckIndex(activeStoryDeckIdx + (dx < 0 ? 1 : -1));
      }
    });

    storiesDeckStage.addEventListener('pointercancel', () => {
      storyPointerDown = false;
      storiesDeckStage.classList.remove('is-dragging');
    });

    storiesDeckStage.addEventListener('click', (e) => {
      if (storySwiped) {
        storySwiped = false;
        return;
      }
      const card = e.target.closest('[data-story-deck-idx]');
      if (!card) return;
      const idx = Number(card.dataset.storyDeckIdx);
      if (idx !== activeStoryDeckIdx) {
        setStoryDeckIndex(idx);
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. DOBRA 9 — 5-STEP PROCESS STEPPER & FAQ ACCORDION
     -------------------------------------------------------------------------- */
  const stepCards = document.querySelectorAll('.step-card');
  stepCards.forEach((card) => {
    card.addEventListener('click', () => {
      stepCards.forEach((c) => c.classList.remove('is-active'));
      card.classList.add('is-active');
    });
  });

  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    trigger?.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* --------------------------------------------------------------------------
     6. EVALUATION MODAL (MULTI-STEP) & PRIVACY MODAL
     -------------------------------------------------------------------------- */
  const evalModal = document.getElementById('evalModal');
  const privacyModal = document.getElementById('privacyModal');
  const evalForm = document.getElementById('evalForm');
  const evalStepBadge = document.getElementById('evalStepBadge');
  const evalNextBtn = document.getElementById('evalNextBtn');
  const evalBackBtn = document.getElementById('evalBackBtn');
  const evalError1 = document.getElementById('evalError1');
  const evalError2 = document.getElementById('evalError2');
  const evalSummaryBox = document.getElementById('evalSummaryBox');
  const leadPhone = document.getElementById('leadPhone');

  const showEvalStep = (stepNumber) => {
    evalForm?.querySelectorAll('.eval-step').forEach((el) => {
      el.hidden = Number(el.dataset.evalStep) !== stepNumber;
    });
    if (evalStepBadge) {
      evalStepBadge.textContent =
        stepNumber === 3 ? 'Inscrição Concluída' : `Etapa ${stepNumber} de 2`;
    }
  };

  function openEvalModal() {
    if (!evalModal) return;
    evalForm?.reset();
    if (evalError1) evalError1.hidden = true;
    if (evalError2) evalError2.hidden = true;
    showEvalStep(1);
    evalModal.hidden = false;
    evalModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('leadName')?.focus(), 60);
  }

  function closeAllModals() {
    [evalModal, privacyModal].forEach((m) => {
      if (!m) return;
      m.hidden = true;
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-eval]').forEach((btn) => {
    btn.addEventListener('click', openEvalModal);
  });

  document.getElementById('openPrivacyBtn')?.addEventListener('click', () => {
    if (!privacyModal) return;
    privacyModal.hidden = false;
    privacyModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [evalModal, privacyModal].forEach((backdrop) => {
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  leadPhone?.addEventListener('input', () => {
    let digits = leadPhone.value.replace(/\D/g, '').slice(0, 11);
    if (digits.length > 6) {
      digits = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    } else if (digits.length > 2) {
      digits = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }
    leadPhone.value = digits;
  });

  evalNextBtn?.addEventListener('click', () => {
    const name = document.getElementById('leadName').value.trim();
    const phone = leadPhone.value.trim();
    const city = document.getElementById('leadCity').value.trim();
    const email = document.getElementById('leadEmail').value.trim();

    if (!name || phone.replace(/\D/g, '').length < 10 || !city || !email.includes('@')) {
      evalError1.textContent = 'Preencha nome completo, WhatsApp válido, cidade/UF e e-mail para avançar.';
      evalError1.hidden = false;
      return;
    }
    evalError1.hidden = true;
    showEvalStep(2);
  });

  evalBackBtn?.addEventListener('click', () => showEvalStep(1));

  evalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const expSelect = document.getElementById('leadExperience');
    if (!expSelect.value) {
      evalError2.textContent = 'Selecione sua experiência comercial ou de gestão.';
      evalError2.hidden = false;
      return;
    }
    evalError2.hidden = true;

    const name = document.getElementById('leadName').value.trim();
    const phone = leadPhone.value.trim();
    const city = document.getElementById('leadCity').value.trim();
    const availability = evalForm.querySelector('input[name="availability"]:checked')?.value || '';
    const investment = evalForm.querySelector('input[name="investmentReady"]:checked')?.value || '';

    evalSummaryBox.innerHTML = `
      <div><strong>Candidato:</strong> ${name} (${city})</div>
      <div><strong>WhatsApp:</strong> ${phone}</div>
      <div><strong>Dedicação:</strong> ${availability}</div>
      <div><strong>Implantação:</strong> ${investment}</div>
    `;
    showEvalStep(3);
  });
})();

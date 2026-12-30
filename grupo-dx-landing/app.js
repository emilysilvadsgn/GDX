/* ============================================================================
   GRUPO DX — INTERACTIVE ENGINE
   - Cinema Video Showcase + Draggable Highlights Carousel (Dobra 2)
   - Magnetic Zoom & Drag Ecosystem Logo Carousel + Live Dossier (Dobra 3)
   - Interactive Compensation Meta Simulator (Dobra 6)
   - 9:16 Stories-Style Vertical Video Deck & Lightbox (Dobras 7 & 8)
   - 5-Step Process Stepper, FAQ Accordion & Multi-Step Executive Evaluation Modal
   ============================================================================ */

(() => {
  'use strict';

  /* --------------------------------------------------------------------------
     1. DATA MODELS (Easily swappable with real MP4 video URLs & extra logos)
     -------------------------------------------------------------------------- */
  const MEDIA_CLIPS = [
    {
      id: 'trailer-oficial',
      tag: 'VÍDEO COMPILADO • 45s a 60s',
      shortLabel: '01 • Trailer Oficial',
      title: 'Bastidores, Governança e Suporte Diário',
      speaker: 'Melhores trechos de 4 sócios-cotistas • incluindo o Dr. Henrique',
      durationSec: 54,
      durationLabel: '00:54',
      captions: [
        '“Aqui você não caminha sozinho — existe <span class="caption-gold">governança real</span>, CRM pronto e <span class="caption-gold">suporte diário</span> da matriz.”',
        '“Dr. Henrique: O que mais me chamou atenção foi a <span class="caption-gold">seriedade dos bastidores</span> e a estrutura própria em Recife.”',
        '“A Qualead entrega <span class="caption-gold">leads qualificados</span> enquanto nossa energia fica 100% em vender e liderar a rede.”',
        '“São mais de <span class="caption-gold">23 empresas ativas</span> em um ecossistema desenhado para escala nacional.”'
      ]
    },
    {
      id: 'dr-henrique',
      tag: 'SÓCIO-COTISTA • DESTAQUE',
      shortLabel: '02 • Dr. Henrique',
      title: 'Seriedade dos bastidores e segurança jurídica',
      speaker: 'Dr. Henrique • Sócio-cotista em operação ativa',
      durationSec: 48,
      durationLabel: '00:48',
      captions: [
        '“Antes de entrar, eu analisei cada contrato e a <span class="caption-gold">governança do Grupo DX</span> de perto.”',
        '“Você não precisa ser advogado: toda a <span class="caption-gold">execução técnica</span> fica com as associações parceiras.”',
        '“Isso dá tranquilidade para focar em <span class="caption-gold">reuniões estratégicas</span> e construção da rede DX HUB.”'
      ]
    },
    {
      id: 'suporte-matriz',
      tag: 'OPERAÇÃO DIÁRIA',
      shortLabel: '03 • Suporte Matriz',
      title: 'Retaguarda técnica, CRM e mentorias contínuas',
      speaker: 'Bastidores UNI ProD, ProDTech e ProDCont',
      durationSec: 42,
      durationLabel: '00:42',
      captions: [
        '“Plataforma tecnológica unificada, <span class="caption-gold">CRM em tempo real</span> e contabilidade integrada desde o dia 1.”',
        '“Na <span class="caption-gold">UNI ProD</span> você treina sua rede comercial com playbooks validados pela matriz.”'
      ]
    },
    {
      id: 'franquias-dx-hub',
      tag: 'MODELO DX HUB',
      shortLabel: '04 • Franquias DX HUB',
      title: 'Implantação enxuta sem escritório caro',
      speaker: 'Como os sócios estruturam suas 30 unidades',
      durationSec: 51,
      durationLabel: '00:51',
      captions: [
        '“Sem precisar montar escritório caro nem começar do zero: você assume uma <span class="caption-gold">máquina comercial pronta</span>.”',
        '“A cada Franquia DX HUB implantada, sua rede ganha tração nas frentes <span class="caption-gold">ProConsumo, ProTrânsito e ProvPrev</span>.”'
      ]
    }
  ];

  // All 10 official Grupo DX ecosystem entities from the briefing PDF
  // Replace `logoUrl: null` with a real PNG/SVG path anytime to swap the monogram automatically.
  const ECOSYSTEM_COMPANIES = [
    {
      id: 'uniprod',
      name: 'UNI ProD',
      monogram: 'UP',
      monogramSub: 'EDUCAÇÃO',
      category: 'propria',
      categoryLabel: 'EMPRESA PRÓPRIA',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Universidade corporativa, com mentorias de vendas e gestão.',
      role: 'Capacita você e toda a sua rede comercial com rotinas de liderança e fechamento.',
      tags: ['Universidade Corporativa', 'Mentorias de Vendas', 'Gestão de Rede']
    },
    {
      id: 'qualead',
      name: 'QUALEAD',
      monogram: 'Q',
      monogramSub: 'MARKETING',
      category: 'propria',
      categoryLabel: 'EMPRESA PRÓPRIA',
      logoUrl: 'assets/logo-qualead.jpg',
      plateStyle: 'dark',
      description: 'Agência de marketing, com geração de leads e apoio ao agendamento comercial.',
      role: 'Executa tráfego pago e entrega leads qualificados prontos para suas reuniões executivas.',
      tags: ['Tráfego Pago', 'Leads Qualificados', 'Apoio ao Agendamento']
    },
    {
      id: 'viagemfacil-dx',
      name: 'Viagemfacil.DX',
      monogram: 'VF',
      monogramSub: 'VIAGENS',
      category: 'propria',
      categoryLabel: 'EMPRESA PRÓPRIA',
      logoUrl: 'assets/logo-viagem-facil-dx.png',
      plateStyle: 'light',
      description: 'Agência de viagens com atendimento especializado.',
      role: 'Amplia o portfólio de serviços do ecossistema com soluções sob medida em viagens.',
      tags: ['Agência de Viagens', 'Atendimento Especializado', 'Ecossistema DX']
    },
    {
      id: 'prodtech',
      name: 'ProDTech',
      monogram: 'PT',
      monogramSub: 'TECNOLOGIA',
      category: 'propria',
      categoryLabel: 'EMPRESA PRÓPRIA',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Plataformas digitais, CRM e controle comercial em tempo real.',
      role: 'Centraliza pipeline, contratos, indicadores e performance da sua rede em um só lugar.',
      tags: ['CRM Unificado', 'Plataformas Digitais', 'Controle em Tempo Real']
    },
    {
      id: 'prodcont',
      name: 'ProDCont',
      monogram: 'PC',
      monogramSub: 'FISCAL',
      category: 'propria',
      categoryLabel: 'EMPRESA PRÓPRIA',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Contabilidade e suporte fiscal acessível para a operação.',
      role: 'Mantém sua estrutura contábil e fiscal organizada para crescer com segurança.',
      tags: ['Contabilidade', 'Suporte Fiscal', 'Operação Regular']
    },
    {
      id: 'prodseg',
      name: 'ProDSeg',
      monogram: 'PS',
      monogramSub: 'SEGUROS',
      category: 'propria',
      categoryLabel: 'EMPRESA PRÓPRIA',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Portfólio de seguros, saúde e proteção patrimonial.',
      role: 'Agrega soluções financeiras e proteção patrimonial de alta recorrência ao Grupo.',
      tags: ['Seguros', 'Saúde', 'Proteção Patrimonial']
    },
    {
      id: 'd-visao',
      name: 'D+VISÃO',
      monogram: 'D+',
      monogramSub: 'ÓTICA ON-LINE',
      category: 'propria',
      categoryLabel: 'EMPRESA PRÓPRIA',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Distribuidora de óculos de sol e de grau, com atendimento on-line.',
      role: 'Frente comercial digital que fortalece o varejo e a presença nacional da marca.',
      tags: ['Óculos de Sol & Grau', 'Distribuição Nacional', 'Atendimento On-line']
    },
    {
      id: 'proconsumo',
      name: 'ProConsumo',
      monogram: 'PC',
      monogramSub: '+600 SOLUÇÕES',
      category: 'associacao',
      categoryLabel: 'ASSOCIAÇÃO PARCEIRA',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Orientação e ações extrajudiciais e judiciais para as mais diversas relações de consumo.',
      role: 'Mais de 600 soluções para atender demandas críticas de consumo, saúde e voos.',
      tags: ['+600 Soluções', 'Relações de Consumo', 'Atendimento Digital']
    },
    {
      id: 'protransito',
      name: 'ProTrânsito',
      monogram: 'TR',
      monogramSub: '+400 SERVIÇOS',
      category: 'associacao',
      categoryLabel: 'ASSOCIAÇÃO PARCEIRA',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Defesa de trânsito com mais de 400 serviços para o condutor.',
      role: 'Atua sobre uma frota nacional superior a 129 milhões de veículos registrados.',
      tags: ['+400 Serviços', 'Defesa de Trânsito', 'Processos de CNH']
    },
    {
      id: 'provprev',
      name: 'ProvPrev',
      monogram: 'PP',
      monogramSub: 'PREVIDENCIÁRIO',
      category: 'associacao',
      categoryLabel: 'ASSOCIAÇÃO PARCEIRA',
      logoUrl: null,
      plateStyle: 'monogram',
      description: 'Serviços técnicos e jurídicos para o cliente final.',
      role: 'Orienta segurados frente a milhões de pedidos e negativas anuais no INSS.',
      tags: ['12 Soluções', 'Serviços Técnicos & Jurídicos', 'Previdenciário']
    }
  ];

  const STORIES_LIST = [
    {
      id: 'story-1',
      initials: 'DH',
      name: 'Dr. Henrique Alencar',
      location: 'Recife, PE',
      tenure: '2 anos no Grupo DX',
      topic: 'GOVERNANÇA & BASTIDORES',
      durationSec: 38,
      accent: 'rgba(229, 190, 92, 0.28)',
      quote:
        '“Quando conheci a sede própria em Recife e vi a governança do Grupo DX na prática, tive clareza total para escalar minha operação.”'
    },
    {
      id: 'story-2',
      initials: 'MV',
      name: 'Marcos Vinícius Souza',
      location: 'São Paulo, SP',
      tenure: '1 ano e 8 meses no Grupo',
      topic: 'ESCALA DE REDE DX HUB',
      durationSec: 42,
      accent: 'rgba(210, 152, 42, 0.26)',
      quote:
        '“Sem precisar abrir escritório caro, comecei focado em conduzir reuniões estratégicas enquanto a Qualead mantinha minha agenda cheia.”'
    },
    {
      id: 'story-3',
      initials: 'CF',
      name: 'Camila Ferreira Lima',
      location: 'Belo Horizonte, MG',
      tenure: '1 ano e 4 meses no Grupo',
      topic: 'SUPORTE & UNI PROD',
      durationSec: 36,
      accent: 'rgba(242, 206, 114, 0.24)',
      quote:
        '“Eu nunca precisei programar sistemas nem cuidar do jurídico. As associações executam tudo e eu lidero o crescimento da equipe.”'
    },
    {
      id: 'story-4',
      initials: 'RO',
      name: 'Rafael Oliveira Costa',
      location: 'Curitiba, PR',
      tenure: '11 meses no Grupo DX',
      topic: 'RESULTADOS RECORRENTES',
      durationSec: 40,
      accent: 'rgba(196, 139, 34, 0.28)',
      quote:
        '“A combinação de bônus por implantação, venda direta e dividendos da rede cria uma previsibilidade que eu não via em negócios tradicionais.”'
    }
  ];

  const OBJECTION_CLIPS = [
    {
      id: 'obj-1',
      initials: 'SC',
      name: 'Sócio-Cotista • Depoimento 01',
      location: 'Operação Nacional',
      tenure: 'Quebra de Objeção • 35s',
      topic: 'SEGURANÇA DO INVESTIMENTO',
      durationSec: 35,
      accent: 'rgba(229, 190, 92, 0.28)',
      quote:
        '“O valor de implantação vai direto para a máquina comercial: CRM, plataformas, tráfego e suporte. Isso elimina anos de tentativa e erro.”'
    },
    {
      id: 'obj-2',
      initials: 'SC',
      name: 'Sócio-Cotista • Depoimento 02',
      location: 'Rede Franquias DX HUB',
      tenure: 'Quebra de Objeção • 35s',
      topic: 'SUPORTE DA MATRIZ',
      durationSec: 35,
      accent: 'rgba(212, 162, 54, 0.26)',
      quote:
        '“Logo nas primeiras semanas, o acompanhamento diário da matriz e da UNI ProD destravou minhas primeiras implantações e vendas diretas.”'
    }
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
     3. DOBRA 2 — CINEMA VIDEO SHOWCASE + MEDIA HIGHLIGHTS CAROUSEL
     -------------------------------------------------------------------------- */
  const cinemaStage = document.getElementById('cinemaStage');
  const cinemaPlayBtn = document.getElementById('cinemaPlayBtn');
  const cinemaBadgeText = document.getElementById('cinemaBadgeText');
  const cinemaDuration = document.getElementById('cinemaDuration');
  const cinemaTitle = document.getElementById('cinemaTitle');
  const cinemaSpeaker = document.getElementById('cinemaSpeaker');
  const cinemaCaptions = document.getElementById('cinemaCaptions');
  const cinemaCaptionLine = document.getElementById('cinemaCaptionLine');
  const toggleCaptionsBtn = document.getElementById('toggleCaptionsBtn');
  const cinemaScrubber = document.getElementById('cinemaScrubber');
  const cinemaScrubberFill = document.getElementById('cinemaScrubberFill');
  const cinemaCurrentTime = document.getElementById('cinemaCurrentTime');
  const cinemaTotalTime = document.getElementById('cinemaTotalTime');
  const mediaReel = document.getElementById('mediaReel');
  const mediaPrevBtn = document.getElementById('mediaPrevBtn');
  const mediaNextBtn = document.getElementById('mediaNextBtn');

  let activeClipIdx = 0;
  let clipPlaying = false;
  let clipElapsed = 0;
  let clipTimer = null;

  const formatTime = (secs) => {
    const s = Math.max(0, Math.floor(secs));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  };

  const renderMediaReel = () => {
    if (!mediaReel) return;
    mediaReel.innerHTML = MEDIA_CLIPS.map(
      (clip, idx) => `
      <button type="button" class="media-thumb ${idx === activeClipIdx ? 'is-active' : ''}" data-clip-index="${idx}" role="listitem">
        <div class="media-thumb-top">
          <span>${clip.shortLabel}</span>
          <span>${clip.durationLabel}</span>
        </div>
        <h4>${clip.title}</h4>
        <p>${clip.speaker}</p>
      </button>
    `
    ).join('');
  };

  const syncCinemaUI = () => {
    const clip = MEDIA_CLIPS[activeClipIdx];
    if (!clip) return;
    cinemaBadgeText.textContent = clip.tag;
    cinemaDuration.textContent = clip.durationLabel;
    cinemaTitle.textContent = clip.title;
    cinemaSpeaker.textContent = clip.speaker;
    cinemaTotalTime.textContent = clip.durationLabel;
    cinemaCurrentTime.textContent = formatTime(clipElapsed);

    const pct = Math.min(100, (clipElapsed / clip.durationSec) * 100);
    cinemaScrubberFill.style.width = `${pct}%`;
    cinemaScrubber.setAttribute('aria-valuenow', String(Math.round(pct)));

    const capIdx = Math.min(
      clip.captions.length - 1,
      Math.floor((clipElapsed / clip.durationSec) * clip.captions.length)
    );
    cinemaCaptionLine.innerHTML = clip.captions[capIdx];

    mediaReel.querySelectorAll('.media-thumb').forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === activeClipIdx);
    });
  };

  const stopClipPlayback = () => {
    clipPlaying = false;
    cinemaStage?.classList.remove('is-playing');
    if (clipTimer) {
      clearInterval(clipTimer);
      clipTimer = null;
    }
  };

  const selectClip = (index, autoplay = false) => {
    activeClipIdx = (index + MEDIA_CLIPS.length) % MEDIA_CLIPS.length;
    clipElapsed = 0;
    stopClipPlayback();
    syncCinemaUI();
    const activeCard = mediaReel?.querySelector(`[data-clip-index="${activeClipIdx}"]`);
    activeCard?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    if (autoplay) toggleClipPlayback();
  };

  const toggleClipPlayback = () => {
    const clip = MEDIA_CLIPS[activeClipIdx];
    if (!clip) return;
    if (clipPlaying) {
      stopClipPlayback();
      return;
    }
    clipPlaying = true;
    cinemaStage?.classList.add('is-playing');
    clipTimer = setInterval(() => {
      clipElapsed += 0.25;
      if (clipElapsed >= clip.durationSec) {
        selectClip(activeClipIdx + 1, true);
        return;
      }
      syncCinemaUI();
    }, 250);
  };

  if (cinemaPlayBtn) {
    renderMediaReel();
    syncCinemaUI();

    cinemaPlayBtn.addEventListener('click', toggleClipPlayback);

    toggleCaptionsBtn?.addEventListener('click', () => {
      const pressed = toggleCaptionsBtn.getAttribute('aria-pressed') === 'true';
      toggleCaptionsBtn.setAttribute('aria-pressed', String(!pressed));
      toggleCaptionsBtn.textContent = `Legendas Dourado & Branco: ${!pressed ? 'ON' : 'OFF'}`;
      cinemaCaptions?.classList.toggle('is-hidden', pressed);
    });

    cinemaScrubber?.addEventListener('click', (e) => {
      const rect = cinemaScrubber.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      clipElapsed = ratio * MEDIA_CLIPS[activeClipIdx].durationSec;
      syncCinemaUI();
    });

    mediaReel?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-clip-index]');
      if (!btn) return;
      selectClip(Number(btn.dataset.clipIndex), true);
    });

    mediaPrevBtn?.addEventListener('click', () => selectClip(activeClipIdx - 1, false));
    mediaNextBtn?.addEventListener('click', () => selectClip(activeClipIdx + 1, false));
  }

  /* --------------------------------------------------------------------------
     4. DOBRA 3 — INTERACTIVE LOGO CAROUSEL (1-BY-1 DRAG + CLICK ZOOM/SHRINK)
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
  const dossierRole = document.getElementById('dossierRole');
  const dossierTags = document.getElementById('dossierTags');

  let currentEcoFilter = 'all';
  let filteredCompanies = [...ECOSYSTEM_COMPANIES];
  let activeLogoIdx = 1; // Starts centered on QUALEAD with Viagem Fácil DX right next to it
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
      dossierRole.textContent = company.role;
      dossierTags.innerHTML = company.tags.map((t) => `<span>${t}</span>`).join('');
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
                <span class="monogram-sub">${item.monogramSub}</span>
              </div>
            </div>
          `;
        }

        return `
          <button
            type="button"
            class="logo-card"
            data-logo-idx="${idx}"
            aria-label="${item.name} — clique para ampliar e ver detalhes"
            aria-pressed="false"
          >
            <span class="logo-card-type">${item.category === 'propria' ? 'Própria' : 'Associação'}</span>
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
        filteredCompanies =
          currentEcoFilter === 'all'
            ? [...ECOSYSTEM_COMPANIES]
            : ECOSYSTEM_COMPANIES.filter((c) => c.category === currentEcoFilter);
        activeLogoIdx = currentEcoFilter === 'all' ? 1 : Math.min(1, filteredCompanies.length - 1);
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

    // Click to enlarge & focus
    logoTrack.addEventListener('click', (e) => {
      if (logoWasDragged) {
        logoWasDragged = false;
        return;
      }
      const card = e.target.closest('[data-logo-idx]');
      if (!card) return;
      setActiveLogoIndex(Number(card.dataset.logoIdx));
    });

    // Mouse + Touch pointer drag (passes 1-by-1 cleanly WITHOUT swallowing child button clicks!)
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

    // Trackpad horizontal wheel support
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

  // Expandable full directory toggle
  const toggleDirectoryBtn = document.getElementById('toggleDirectoryBtn');
  const fullDirectory = document.getElementById('fullDirectory');
  toggleDirectoryBtn?.addEventListener('click', () => {
    const expanded = toggleDirectoryBtn.getAttribute('aria-expanded') === 'true';
    toggleDirectoryBtn.setAttribute('aria-expanded', String(!expanded));
    fullDirectory.hidden = expanded;
  });

  /* --------------------------------------------------------------------------
     5. DOBRA 6 — INTERACTIVE BONUS META SIMULATOR (1..30 FRANQUIAS DX HUB)
     -------------------------------------------------------------------------- */
  const hubRange = document.getElementById('hubRange');
  const hubCountLabel = document.getElementById('hubCountLabel');
  const hubBonusValue = document.getElementById('hubBonusValue');

  if (hubRange && hubCountLabel && hubBonusValue) {
    const updateSimulator = () => {
      const units = Number(hubRange.value);
      const total = units * 1000;
      hubCountLabel.textContent = `${units} ${units === 1 ? 'franquia' : 'franquias'}`;
      hubBonusValue.textContent = total.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      });
    };
    hubRange.addEventListener('input', updateSimulator);
    updateSimulator();
  }

  /* --------------------------------------------------------------------------
     6. DOBRA 7 — 9:16 VERTICAL STORIES-STYLE CAROUSEL DECK + LIGHTBOX PLAYER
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
        class="story-deck-card"
        data-story-deck-idx="${idx}"
        style="--story-accent: ${story.accent}"
        tabindex="0"
        aria-label="Depoimento vertical de ${story.name}, ${story.location}"
      >
        <div class="story-card-top">
          <div class="story-bars" aria-hidden="true">
            ${STORIES_LIST.map((_, bIdx) => `<span class="${bIdx <= idx ? 'is-done' : ''}"></span>`).join('')}
          </div>
          <div class="story-pill-row">
            <div class="story-user-chip">
              <span class="story-avatar-mini">${story.initials}</span>
              <span class="story-time-tag">${story.tenure}</span>
            </div>
            <span class="story-time-tag">0:${String(story.durationSec).padStart(2, '0')}</span>
          </div>
        </div>

        <div class="story-card-center">
          <button type="button" class="story-play-trigger" data-play-story-idx="${idx}" aria-label="Assistir depoimento de ${story.name}">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.2-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/></svg>
          </button>
          <p class="story-teaser-quote">${story.quote}</p>
        </div>

        <div class="story-card-bottom">
          <strong>${story.name}</strong>
          <span>${story.location}</span>
          <small>${story.topic}</small>
        </div>
      </article>
    `
    ).join('');

    storiesDots.innerHTML = STORIES_LIST.map(
      (story, idx) =>
        `<button type="button" class="carousel-dot ${idx === activeStoryDeckIdx ? 'is-active' : ''}" data-story-dot="${idx}" aria-label="Ver story de ${story.name}"></button>`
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

    // Swipe / drag support on the Stories 9:16 Deck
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
      const playBtn = e.target.closest('[data-play-story-idx]');
      if (playBtn) {
        openStoryModal(STORIES_LIST, Number(playBtn.dataset.playStoryIdx));
        return;
      }
      const card = e.target.closest('[data-story-deck-idx]');
      if (!card) return;
      const idx = Number(card.dataset.storyDeckIdx);
      if (idx === activeStoryDeckIdx) {
        openStoryModal(STORIES_LIST, idx);
      } else {
        setStoryDeckIndex(idx);
      }
    });
  }

  /* --------------------------------------------------------------------------
     7. STORY 9:16 LIGHTBOX PLAYER (USED BY DOBRA 7 & DOBRA 8 OBJECTION CLIPS)
     -------------------------------------------------------------------------- */
  const storyModal = document.getElementById('storyModal');
  const storyShell = storyModal?.querySelector('.story-player-shell');
  const storyModalBars = document.getElementById('storyModalBars');
  const storyModalInitials = document.getElementById('storyModalInitials');
  const storyModalName = document.getElementById('storyModalName');
  const storyModalLocation = document.getElementById('storyModalLocation');
  const storyModalTopic = document.getElementById('storyModalTopic');
  const storyModalQuote = document.getElementById('storyModalQuote');
  const storyPlayPauseBtn = document.getElementById('storyPlayPauseBtn');
  const storyModalPrev = document.getElementById('storyModalPrev');
  const storyModalNext = document.getElementById('storyModalNext');
  const storyCtaBtn = document.getElementById('storyCtaBtn');

  let modalPlaylist = STORIES_LIST;
  let modalStoryIdx = 0;
  let modalStoryPaused = false;
  let modalStoryProgress = 0;
  let modalStoryTimer = null;

  const stopStoryModalTimer = () => {
    if (modalStoryTimer) {
      clearInterval(modalStoryTimer);
      modalStoryTimer = null;
    }
  };

  const renderStoryModalCurrent = () => {
    const item = modalPlaylist[modalStoryIdx];
    if (!item) return;

    storyModalInitials.textContent = item.initials;
    storyModalName.textContent = item.name;
    storyModalLocation.textContent = `${item.location} • ${item.tenure}`;
    storyModalTopic.textContent = item.topic;
    storyModalQuote.textContent = item.quote;

    storyModalBars.innerHTML = modalPlaylist
      .map(
        (_, i) => `
      <div class="story-prog-track">
        <div class="story-prog-fill" data-bar-idx="${i}" style="width: ${i < modalStoryIdx ? 100 : 0}%"></div>
      </div>
    `
      )
      .join('');

    modalStoryProgress = 0;
    modalStoryPaused = false;
    storyShell?.classList.remove('is-paused');
    if (storyPlayPauseBtn) storyPlayPauseBtn.textContent = '❚❚';

    stopStoryModalTimer();
    modalStoryTimer = setInterval(() => {
      if (modalStoryPaused) return;
      modalStoryProgress += 1.6;
      const activeBar = storyModalBars.querySelector(`[data-bar-idx="${modalStoryIdx}"]`);
      if (activeBar) activeBar.style.width = `${Math.min(100, modalStoryProgress)}%`;
      if (modalStoryProgress >= 100) {
        modalStoryIdx = (modalStoryIdx + 1) % modalPlaylist.length;
        renderStoryModalCurrent();
      }
    }, 120);
  };

  function openStoryModal(list, startIdx) {
    if (!storyModal) return;
    modalPlaylist = list;
    modalStoryIdx = startIdx;
    storyModal.hidden = false;
    storyModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    renderStoryModalCurrent();
  }

  storyPlayPauseBtn?.addEventListener('click', () => {
    modalStoryPaused = !modalStoryPaused;
    storyShell?.classList.toggle('is-paused', modalStoryPaused);
    storyPlayPauseBtn.textContent = modalStoryPaused ? '▶' : '❚❚';
  });

  storyModalPrev?.addEventListener('click', () => {
    modalStoryIdx = (modalStoryIdx - 1 + modalPlaylist.length) % modalPlaylist.length;
    renderStoryModalCurrent();
  });

  storyModalNext?.addEventListener('click', () => {
    modalStoryIdx = (modalStoryIdx + 1) % modalPlaylist.length;
    renderStoryModalCurrent();
  });

  storyCtaBtn?.addEventListener('click', () => {
    closeAllModals();
    openEvalModal();
  });

  // Dobra 8 Objection Clips
  document.querySelectorAll('[data-open-story]').forEach((card) => {
    const trigger = () => {
      const idx = OBJECTION_CLIPS.findIndex((c) => c.id === card.dataset.openStory);
      openStoryModal(OBJECTION_CLIPS, idx >= 0 ? idx : 0);
    };
    card.addEventListener('click', trigger);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  /* --------------------------------------------------------------------------
     8. DOBRA 9 — 5-STEP PROCESS STEPPER & FAQ ACCORDION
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
     9. EVALUATION MODAL (MULTI-STEP) & PRIVACY MODAL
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
    [evalModal, storyModal, privacyModal].forEach((m) => {
      if (!m) return;
      m.hidden = true;
      m.setAttribute('aria-hidden', 'true');
    });
    stopStoryModalTimer();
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

  [evalModal, storyModal, privacyModal].forEach((backdrop) => {
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // Simple Brazilian phone formatting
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

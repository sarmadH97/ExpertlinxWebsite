const nav = document.querySelector('.nav');
const menuButton = document.querySelector('.menu-button');
const progressBar = document.querySelector('.scroll-progress span');
const heroMedia = document.querySelector('.hero-media');
const parallaxPanel = document.querySelector('[data-parallax]');
const processPhoto = document.querySelector('.process-photo');
const outcomePhoto = document.querySelector('.outcome-photo img');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ecosystemMotion = document.querySelector('.ecosystem-motion');

if (ecosystemMotion && !reduceMotion) {
  const ecosystemMotionObserver = new IntersectionObserver(([entry]) => {
    ecosystemMotion.classList.toggle('is-moving', Boolean(entry?.isIntersecting));
  }, { threshold: 0.08 });
  ecosystemMotionObserver.observe(ecosystemMotion);
}

function setMobileMenu(open) {
  nav.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

if (nav && menuButton) {
  const navGroups = [...nav.querySelectorAll('.nav-group')];
  const desktop = window.matchMedia('(width > 900px)');
  let hoverTimer;
  let hoverGroup;

  function closeGroups() {
    clearTimeout(hoverTimer);
    hoverGroup = undefined;
    navGroups.forEach((group) => { group.open = false; });
  }

  navGroups.forEach((group) => {
    const summary = group.querySelector('summary');
    const isDesktopMouse = (event) => desktop.matches && event.pointerType === 'mouse';

    group.addEventListener('pointerenter', (event) => {
      if (isDesktopMouse(event)) clearTimeout(hoverTimer);
    });

    summary.addEventListener('pointerenter', (event) => {
      if (!isDesktopMouse(event)) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => {
        if (group.open || nav.querySelector('.nav-dropdown :focus-visible')) return;
        hoverGroup = group;
        group.open = true;
      }, 90);
    });

    group.addEventListener('pointerleave', (event) => {
      if (!isDesktopMouse(event)) return;
      clearTimeout(hoverTimer);
      if (hoverGroup !== group) return;
      hoverTimer = setTimeout(() => {
        if (!group.querySelector(':focus-visible')) {
          group.open = false;
          hoverGroup = undefined;
        }
      }, 220);
    });

    group.addEventListener('focusout', (event) => {
      if (hoverGroup === group && !group.contains(event.relatedTarget) && !group.matches(':hover')) {
        group.open = false;
        hoverGroup = undefined;
      }
    });

    summary.addEventListener('click', (event) => {
      clearTimeout(hoverTimer);
      if (group.open && hoverGroup === group && event.detail > 0) {
        event.preventDefault();
      }
      hoverGroup = undefined;
    });
  });

  desktop.addEventListener('change', () => {
    closeGroups();
    setMobileMenu(false);
  });

  menuButton.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    if (!open) closeGroups();
    setMobileMenu(open);
  });

  document.addEventListener('click', (event) => {
    if (event.target.closest('dialog[open]')) return;
    const outsideNav = !nav.contains(event.target);
    const followedLink = Boolean(event.target.closest('.nav-links a'));
    if (outsideNav || followedLink) {
      closeGroups();
      setMobileMenu(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    const activeGroup = navGroups.find((group) => group.open);
    closeGroups();
    if (activeGroup) {
      activeGroup.querySelector('summary').focus();
    } else if (nav.classList.contains('is-open')) {
      setMobileMenu(false);
      menuButton.focus();
    }
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -3% 0px' });

document.querySelectorAll('[data-reveal], [data-stagger]').forEach((element) => revealObserver.observe(element));
if (!reduceMotion) {
  document.querySelectorAll('[data-service-enter]').forEach((element) => revealObserver.observe(element));
}

let ticking = false;
const updateScrollEffects = () => {
  const maxScroll = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
  progressBar.style.transform = `scaleX(${Math.min(scrollY / maxScroll, 1)})`;
  nav?.classList.toggle('is-scrolled', scrollY > 70);
  if (!reduceMotion) {
    if (heroMedia) heroMedia.style.transform = `scale(1.01) translate3d(0, ${Math.min(scrollY * 0.055, 58)}px, 0)`;
    if (parallaxPanel && scrollY < 1150) parallaxPanel.style.transform = `translate3d(0, ${Math.min(scrollY * 0.085, 92)}px, 0)`;
    [processPhoto, outcomePhoto].forEach((photo) => {
      if (!photo) return;
      const rect = photo.getBoundingClientRect();
      const offset = Math.max(-10, Math.min(10, ((rect.top + rect.height / 2) - innerHeight / 2) / innerHeight * -12));
      photo.style.objectPosition = `50% ${50 + offset}%`;
    });
  }
  ticking = false;
};

addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(updateScrollEffects); ticking = true; }
}, { passive: true });
updateScrollEffects();

const processSteps = [
  {
    title: "Discovery",
    summary: "Scope, gaps and integrations confirmed before build begins.",
    focus: "Plan",
    points: [["Scope", "What the project needs to deliver"], ["Gaps", "What needs to change"], ["Integrations", "Which systems need to connect"]],
    colors: ["#95d3de","#d5e3e0","#f2d29d"]
  },
  {
    title: "Solution Design",
    summary: "Full solution blueprint signed by you before build begins.",
    focus: "Plan",
    points: [["Blueprint", "How the solution will work"], ["Review", "Walk through the design together"], ["Sign-off", "Approve the design before build"]],
    colors: ["#b8d2ef","#d9d9f1","#e8cbed"]
  },
  {
    title: "Build and Configure",
    summary: "Sprint-by-sprint delivery, with your sign-off at every sprint.",
    focus: "Build",
    points: [["Configure", "Build around the approved blueprint"], ["Review", "See progress at the end of each sprint"], ["Sign-off", "Approve each sprint before moving on"]],
    colors: ["#c9dfbb","#dce9d1","#f0d6a6"]
  },
  {
    title: "Data Migration",
    summary: "Minimum four validated runs. You sign off before each run advances.",
    focus: "Build",
    points: [["Runs", "At least four migration runs"], ["Validation", "Check the results of each run"], ["Sign-off", "Approve before the next run"]],
    colors: ["#a6ddd3","#d5ece6","#d7e9a8"]
  },
  {
    title: "Testing and UAT",
    summary: "Three-layer testing built from your actual business processes, not a demo.",
    focus: "Build",
    points: [["Coverage", "Three layers of testing"], ["Scenarios", "Use your real business processes"], ["Acceptance", "Review the results before launch"]],
    colors: ["#95d3de","#d5e3e0","#f2d29d"]
  },
  {
    title: "Go-Live",
    summary: "Checklist-driven cutover, with a rollback plan ready before go-live is declared.",
    focus: "Launch",
    points: [["Checklist", "Confirm each cutover task"], ["Rollback", "Have a recovery plan ready"], ["Go-live", "Sign off before declaring launch"]],
    colors: ["#b8d2ef","#d9d9f1","#e8cbed"]
  },
  {
    title: "Hypercare",
    summary: "Close support for your team after go-live, then a planned handover to ongoing support.",
    focus: "Launch",
    points: [["Hypercare", "Support while your team settles in"], ["Handover", "Plan the move to ongoing support"], ["Continuity", "Know who to contact after launch"]],
    colors: ["#a6ddd3","#d5ece6","#d7e9a8"]
  }
];

const processStage = document.querySelector('.process-stage');
if (processStage) {
  const processRail = processStage.querySelector('.process-rail');
  const processButtons = [...processRail.querySelectorAll('button')];
  const processVisual = processStage.querySelector('.process-visual');
  const processInterval = 5500;
  let activeProcessStep = 0;
  let processTimer;
  let processTransition;
  let processInView = false;
  let processHovered = false;

  function renderProcessStep(step, index) {
    processStage.querySelector('.process-number').textContent = String(index + 1).padStart(2, '0');
    processStage.querySelector('.current-step').textContent = String(index + 1).padStart(2, '0');
    processStage.querySelector('.process-copy h3').textContent = step.title;
    processStage.querySelector('.process-summary').textContent = step.summary;
    processStage.querySelector('.insight-card strong').textContent = step.focus;
    processStage.querySelectorAll('.process-points li').forEach((item, pointIndex) => {
      item.querySelector('b').textContent = step.points[pointIndex][0];
      item.querySelector('span').textContent = step.points[pointIndex][1];
    });
    processVisual.style.setProperty('--step-a', step.colors[0]);
    processVisual.style.setProperty('--step-b', step.colors[1]);
    processVisual.style.setProperty('--step-c', step.colors[2]);
    processStage.classList.remove('is-switching');
  }

  function setProcessStep(index) {
    const step = processSteps[index];
    if (!step || index === activeProcessStep) return;
    activeProcessStep = index;
    processRail.style.setProperty('--process-progress', index / (processButtons.length - 1));
    processButtons.forEach((button, buttonIndex) => {
      const selected = buttonIndex === index;
      button.classList.toggle('active', selected);
      button.classList.toggle('is-passed', buttonIndex < index);
      button.setAttribute('aria-pressed', String(selected));
    });
    clearTimeout(processTransition);
    if (reduceMotion) {
      renderProcessStep(step, index);
    } else {
      processStage.classList.add('is-switching');
      processTransition = setTimeout(() => renderProcessStep(step, index), 150);
    }
  }

  function scheduleProcessStep() {
    clearTimeout(processTimer);
    if (reduceMotion || !processInView || processHovered || document.hidden || processRail.querySelector(':focus-visible')) return;
    processTimer = setTimeout(() => {
      setProcessStep((activeProcessStep + 1) % processSteps.length);
      scheduleProcessStep();
    }, processInterval);
  }

  processButtons.forEach((button, index) => {
    button.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') setProcessStep(index);
    });
    button.addEventListener('click', () => {
      setProcessStep(index);
      scheduleProcessStep();
    });
  });
  processRail.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    processHovered = true;
    scheduleProcessStep();
  });
  processRail.addEventListener('pointerleave', () => {
    processHovered = false;
    scheduleProcessStep();
  });
  processRail.addEventListener('focusin', scheduleProcessStep);
  processRail.addEventListener('focusout', () => queueMicrotask(scheduleProcessStep));
  document.addEventListener('visibilitychange', scheduleProcessStep);

  const processObserver = new IntersectionObserver(([entry]) => {
    processInView = entry.intersectionRatio >= 0.35;
    scheduleProcessStep();
  }, { threshold: 0.35 });
  processObserver.observe(processStage);
}

const capabilityIndex = document.querySelector('[data-capability-index]');
const serviceRows = [...document.querySelectorAll('[data-service]')];
let activeCapability = Math.max(0, serviceRows.findIndex((row) => row.classList.contains('is-active')));
let capabilityTimer;
let capabilityInView = false;
let capabilityPaused = false;

function setCapability(index) {
  if (!serviceRows.length) return;
  activeCapability = (index + serviceRows.length) % serviceRows.length;
  serviceRows.forEach((row, rowIndex) => {
    const active = rowIndex === activeCapability;
    row.classList.toggle('is-active', active);
    row.querySelector('.service-trigger')?.setAttribute('aria-expanded', String(active));
  });
}

function stopCapabilityCycle() {
  clearInterval(capabilityTimer);
  capabilityTimer = undefined;
}

function startCapabilityCycle() {
  if (reduceMotion || !capabilityInView || capabilityPaused || capabilityTimer || serviceRows.length < 2) return;
  capabilityTimer = setInterval(() => setCapability(activeCapability + 1), 7200);
}

serviceRows.forEach((row, index) => {
  const trigger = row.querySelector('.service-trigger');
  trigger?.addEventListener('click', () => { setCapability(index); stopCapabilityCycle(); startCapabilityCycle(); });
  row.addEventListener('pointerenter', () => { capabilityPaused = true; stopCapabilityCycle(); setCapability(index); });
  row.addEventListener('pointerleave', () => { capabilityPaused = false; startCapabilityCycle(); });
  trigger?.addEventListener('focus', () => { capabilityPaused = true; stopCapabilityCycle(); setCapability(index); });
  trigger?.addEventListener('blur', () => { capabilityPaused = false; startCapabilityCycle(); });
});

if (capabilityIndex) {
  const capabilityObserver = new IntersectionObserver(([entry]) => {
    capabilityInView = Boolean(entry?.isIntersecting);
    if (capabilityInView) startCapabilityCycle();
    else stopCapabilityCycle();
  }, { threshold: 0.28 });
  capabilityObserver.observe(capabilityIndex);
}


const guide = document.querySelector('.project-guide');
if (guide && typeof guide.showModal === 'function') {
  const choices = guide.querySelector('.guide-choices');
  const result = guide.querySelector('.guide-result');
  const recommendation = guide.querySelector('[data-guide-recommendation]');
  const nextLink = guide.querySelector('[data-guide-link]');
  const recommendations = {
    azure: "Start with Data Integration, Management & Migration for Azure hosting and connected data.",
    "microsoft-365": "Start with Office Infrastructure for Microsoft 365, devices and identity.",
    "business-applications": "Start with Dynamics 365 Business Solutions & Licensing.",
    architecture: "Start with Custom Web & Mobile Applications.",
    odoo: "Start with Odoo ERP for Small Businesses & Startups.",
    unsure: "Start with a free consultation to identify where to focus."
  };

  function resetGuide() {
    choices.hidden = false;
    result.hidden = true;
  }

  document.querySelectorAll('[data-open-guide]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => {
      resetGuide();
      guide.showModal();
    });
  });

  choices.querySelectorAll('[data-guide-service]').forEach((button) => {
    button.addEventListener('click', () => {
      const service = button.dataset.guideService;
      recommendation.textContent = recommendations[service];
      const homePath = document.getElementById('capabilities') ? '' : '/';
      nextLink.href = homePath + (service === 'unsure' ? '#contact' : '#service-' + service);
      nextLink.textContent = service === 'unsure' ? 'Go to contact' : 'View recommended service';
      choices.hidden = true;
      result.hidden = false;
      recommendation.focus();
    });
  });

  guide.querySelector('[data-guide-back]').addEventListener('click', () => {
    resetGuide();
    choices.querySelector('button').focus();
  });
  nextLink.addEventListener('click', () => guide.close());
}

function selectLinkedService(hash) {
  const index = serviceRows.findIndex((row) => '#' + row.id === hash);
  if (index < 0) return;
  stopCapabilityCycle();
  capabilityPaused = true;
  setCapability(index);
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#service-"]');
  if (link) selectLinkedService(link.getAttribute('href'));
});
window.addEventListener('hashchange', () => selectLinkedService(window.location.hash));
selectLinkedService(window.location.hash);

function openLinkedOffering(hash) {
  const offering = document.getElementById(hash.slice(1));
  if (offering?.matches('details[data-service-offering]')) offering.open = true;
}

document.querySelectorAll('a[data-offering-link]').forEach((link) => {
  link.addEventListener('click', () => openLinkedOffering(link.hash));
});
window.addEventListener('hashchange', () => openLinkedOffering(window.location.hash));
openLinkedOffering(window.location.hash);

document.querySelectorAll('[data-photo-stage]').forEach((stage) => {
  const revealArea = stage.querySelector('[data-reveal-area]');
  const photoWords = stage.querySelector('[data-photo-words]');
  if (!revealArea || !photoWords) return;
  let stageRect;
  let wordsRect;
  let latestPoint;
  let motionFrame;

  const refreshGeometry = () => {
    stageRect = stage.getBoundingClientRect();
    wordsRect = photoWords.getBoundingClientRect();
  };

  const renderReveal = () => {
    if (!stageRect || !wordsRect || !latestPoint) return;
    const stageX = Math.max(0, Math.min(stageRect.width, latestPoint.x - stageRect.left));
    const revealX = Math.max(0, Math.min(wordsRect.width, latestPoint.x - wordsRect.left));
    const revealY = Math.max(0, Math.min(wordsRect.height, latestPoint.y - wordsRect.top));
    stage.style.setProperty('--reveal-x', `${revealX}px`);
    stage.style.setProperty('--reveal-y', `${revealY}px`);
    const normalized = stageX / stageRect.width - .5;
    stage.style.setProperty('--shift-a', `${normalized * 22}px`);
    stage.style.setProperty('--shift-b', `${normalized * -28}px`);
    stage.style.setProperty('--shift-c', `${normalized * 18}px`);
    stage.style.setProperty('--shift-d', `${normalized * -24}px`);
    motionFrame = undefined;
  };

  const queueReveal = (event) => {
    latestPoint = { x: event.clientX, y: event.clientY };
    if (!motionFrame) motionFrame = requestAnimationFrame(renderReveal);
  };

  revealArea.addEventListener('pointerenter', (event) => {
    refreshGeometry();
    stage.classList.add('is-interacting');
    queueReveal(event);
  });
  revealArea.addEventListener('pointermove', queueReveal);
  revealArea.addEventListener('pointerdown', (event) => {
    refreshGeometry();
    stage.classList.add('is-interacting');
    queueReveal(event);
  });
  revealArea.addEventListener('pointerleave', () => {
    stage.classList.remove('is-interacting');
    if (motionFrame) cancelAnimationFrame(motionFrame);
    motionFrame = undefined;
    latestPoint = undefined;
  });
  window.addEventListener('resize', refreshGeometry, { passive: true });
});

document.querySelectorAll('.accordion article').forEach((item) => {
  const button = item.querySelector('button');
  button.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion article').forEach((other) => {
      other.classList.remove('open');
      other.querySelector('button').setAttribute('aria-expanded', 'false');
      other.querySelector('button b').textContent = '+';
    });
    if (!wasOpen) {
      item.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      button.querySelector('b').textContent = '−';
    }
  });
});

if (!reduceMotion && matchMedia('(pointer:fine)').matches) {
  const tagOne = document.querySelector('.tag-one');
  const tagTwo = document.querySelector('.tag-two');
  let tagTarget = 0;
  let tagCurrent = 0;
  let tagMotionFrame;

  const renderTagMotion = () => {
    tagCurrent += (tagTarget - tagCurrent) * 0.12;
    tagOne?.style.setProperty('--tag-x', `${tagCurrent * 44}px`);
    tagTwo?.style.setProperty('--tag-x', `${tagCurrent * 32}px`);
    if (Math.abs(tagTarget - tagCurrent) > 0.002) tagMotionFrame = requestAnimationFrame(renderTagMotion);
    else tagMotionFrame = undefined;
  };

  const setTagTarget = (value) => {
    tagTarget = value;
    if (!tagMotionFrame) tagMotionFrame = requestAnimationFrame(renderTagMotion);
  };

  parallaxPanel?.addEventListener('pointermove', (event) => {
    const rect = parallaxPanel.getBoundingClientRect();
    setTagTarget(Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2)));
  });
  parallaxPanel?.addEventListener('pointerleave', () => setTagTarget(0));

  document.querySelectorAll('.bento-card, .feature-panel, .outcome-grid article, .engagement-grid article').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
      card.style.setProperty('--my', `${(y + 0.5) * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${y * -2.2}deg) rotateY(${x * 2.2}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

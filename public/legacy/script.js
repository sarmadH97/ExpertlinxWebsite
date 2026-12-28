const nav = document.querySelector('.nav');
const menuButton = document.querySelector('.menu-button');
const progressBar = document.querySelector('.scroll-progress span');
const heroMedia = document.querySelector('.hero-media');
const parallaxPanel = document.querySelector('[data-parallax]');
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
    [outcomePhoto].forEach((photo) => {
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
    image: "expertlinx-stage-discovery.webp",
    points: [["Scope", "What the project needs to deliver"], ["Gaps", "What needs to change"], ["Integrations", "Which systems need to connect"]]
  },
  {
    title: "Solution Design",
    summary: "Full solution blueprint signed by you before build begins.",
    image: "expertlinx-stage-design.webp",
    points: [["Blueprint", "How the solution will work"], ["Review", "Walk through the design together"], ["Sign-off", "Approve the design before build"]]
  },
  {
    title: "Build and Configure",
    summary: "Sprint-by-sprint delivery, with your sign-off at every sprint.",
    image: "expertlinx-stage-build.webp",
    points: [["Configure", "Build around the approved blueprint"], ["Review", "See progress at the end of each sprint"], ["Sign-off", "Approve each sprint before moving on"]]
  },
  {
    title: "Data Migration",
    summary: "Minimum four validated runs. You sign off before each run advances.",
    image: "expertlinx-stage-migration.webp",
    points: [["Runs", "At least four migration runs"], ["Validation", "Check the results of each run"], ["Sign-off", "Approve before the next run"]]
  },
  {
    title: "Testing and UAT",
    summary: "Three-layer testing built from your actual business processes, not a demo.",
    image: "expertlinx-stage-testing.webp",
    points: [["Coverage", "Three layers of testing"], ["Scenarios", "Use your real business processes"], ["Acceptance", "Review the results before launch"]]
  },
  {
    title: "Go-Live",
    summary: "Checklist-driven cutover, with a rollback plan ready before go-live is declared.",
    image: "expertlinx-stage-go-live.webp",
    points: [["Checklist", "Confirm each cutover task"], ["Rollback", "Have a recovery plan ready"], ["Go-live", "Sign off before declaring launch"]]
  },
  {
    title: "Hypercare",
    summary: "Close support for your team after go-live, then a planned handover to ongoing support.",
    image: "expertlinx-stage-hypercare.webp",
    points: [["Hypercare", "Support while your team settles in"], ["Handover", "Plan the move to ongoing support"], ["Continuity", "Know who to contact after launch"]]
  }
];

const stageCarousel = document.querySelector('[data-stage-carousel]');
if (stageCarousel) {
  const arc = stageCarousel.querySelector('.stage-arc');
  const details = stageCarousel.querySelector('.stage-details');
  const controls = stageCarousel.querySelector('.stage-controls');
  const dots = controls.querySelector('.stage-dots');
  const play = controls.querySelector('[data-stage-play]');
  const count = processSteps.length;
  let active = 0;
  let timer;
  let inView = false;
  let paused = reduceMotion;

  const cards = processSteps.map((step, index) => {
    const card = document.createElement('div');
    card.className = 'stage-card';
    const image = document.createElement('img');
    image.src = '/legacy/assets/' + step.image;
    image.alt = '';
    image.loading = 'lazy';
    const title = document.createElement('strong');
    title.textContent = step.title;
    card.append(image, title);
    arc.append(card);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', step.title);
    dot.setAttribute('aria-controls', 'stage-details');
    dot.addEventListener('click', () => selectStage(index, true));
    dots.append(dot);
    return { card, dot };
  });

  function selectStage(index, manual = false) {
    active = (index + count) % count;
    const step = processSteps[active];
    cards.forEach(({ card, dot }, position) => {
      const offset = (position - active + count + 3) % count - 3;
      const distance = Math.abs(offset);
      const previous = Number(card.dataset.offset);
      card.classList.toggle('is-wrapping', Math.abs(previous - offset) > 3);
      card.dataset.offset = String(offset);
      card.style.setProperty('--card-offset', offset);
      card.style.setProperty('--card-drop', distance ** 2);
      card.style.setProperty('--card-scale', 1 - distance * .11);
      card.style.setProperty('--card-opacity', distance > 2 ? 0 : 1 - distance * .24);
      card.style.zIndex = String(count - distance);
      dot.setAttribute('aria-pressed', String(distance === 0));
    });
    details.querySelector('.stage-count span').textContent = String(active + 1).padStart(2, '0');
    details.querySelector('h3').textContent = step.title;
    details.querySelector('.stage-summary').textContent = step.summary;
    details.querySelectorAll('.stage-points li').forEach((item, index) => {
      item.querySelector('b').textContent = step.points[index][0];
      item.querySelector('span').textContent = step.points[index][1];
    });
    if (manual) details.animate([{ opacity: .65 }, { opacity: 1 }], { duration: reduceMotion ? 0 : 280 });
    scheduleStage();
  }

  function scheduleStage() {
    clearTimeout(timer);
    const focused = document.activeElement;
    if (!paused && inView && !document.hidden && (focused === play || !stageCarousel.contains(focused))) {
      timer = setTimeout(() => selectStage(active + 1), 5000);
    }
  }

  function updateStagePlay() {
    play.textContent = paused ? 'Play' : 'Pause';
    play.setAttribute('aria-label', paused ? 'Play stage carousel' : 'Pause stage carousel');
    play.setAttribute('aria-pressed', String(paused));
    scheduleStage();
  }

  controls.querySelector('[data-stage-previous]').addEventListener('click', () => selectStage(active - 1, true));
  controls.querySelector('[data-stage-next]').addEventListener('click', () => selectStage(active + 1, true));
  play.addEventListener('click', () => { paused = !paused; updateStagePlay(); });
  play.hidden = reduceMotion;
  stageCarousel.addEventListener('focusin', scheduleStage);
  stageCarousel.addEventListener('focusout', () => queueMicrotask(scheduleStage));
  document.addEventListener('visibilitychange', scheduleStage);
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .25;
    scheduleStage();
  }, { threshold: .25 }).observe(arc);
  selectStage(0);
  updateStagePlay();
  arc.hidden = false;
  controls.hidden = false;
}

const clientCarousel = document.querySelector('[data-client-carousel]');
if (clientCarousel) {
  const track = clientCarousel.querySelector('.client-carousel-track');
  const cards = [...track.children];
  const controls = clientCarousel.querySelector('.carousel-controls');
  const play = controls.querySelector('[data-client-play]');
  let paused = reduceMotion;
  let inView = false;
  let held = false;
  let frame;
  let lastTime;
  let position = 0;
  let loopWidth = 0;

  if (!reduceMotion) {
    cards.forEach((card) => {
      const clone = card.cloneNode(true);
      clone.removeAttribute('id');
      clone.setAttribute('aria-hidden', 'true');
      track.append(clone);
    });
    const firstClone = track.children[cards.length];
    new ResizeObserver(() => {
      loopWidth = firstClone.offsetLeft - cards[0].offsetLeft;
      position = track.scrollLeft;
    }).observe(track);
  }

  function advanceClients(time) {
    const elapsed = lastTime ? Math.min(time - lastTime, 50) : 0;
    lastTime = time;
    if (loopWidth > 0) {
      position = (position + elapsed * .024) % loopWidth;
      track.scrollLeft = position;
    }
    frame = requestAnimationFrame(advanceClients);
  }

  function syncClientMotion() {
    cancelAnimationFrame(frame);
    lastTime = undefined;
    position = track.scrollLeft;
    if (!paused && !held && inView && !document.hidden && !track.matches(':focus-within')) {
      frame = requestAnimationFrame(advanceClients);
    }
  }

  function updateClientPlay() {
    play.textContent = paused ? 'Play' : 'Pause';
    play.setAttribute('aria-label', paused ? 'Play client carousel' : 'Pause client carousel');
    play.setAttribute('aria-pressed', String(paused));
    syncClientMotion();
  }

  function stepClient(direction) {
    paused = true;
    updateClientPlay();
    const stride = cards[1].offsetLeft - cards[0].offsetLeft;
    if (loopWidth > 0 && track.scrollLeft >= loopWidth) track.scrollLeft -= loopWidth;
    const end = track.scrollWidth - track.clientWidth;
    let next = track.scrollLeft + direction * stride;
    if (next < -1) next = loopWidth ? loopWidth - stride : end;
    if (next > end + 1) next = 0;
    track.scrollTo({ left: next, behavior: reduceMotion ? 'instant' : 'smooth' });
  }

  function showLinkedClient() {
    const card = cards.find(({ id }) => location.hash === '#' + id);
    if (!card) return;
    paused = true;
    updateClientPlay();
    track.scrollLeft = card.offsetLeft - cards[0].offsetLeft;
  }

  controls.querySelector('[data-client-previous]').addEventListener('click', () => stepClient(-1));
  controls.querySelector('[data-client-next]').addEventListener('click', () => stepClient(1));
  play.addEventListener('click', () => { paused = !paused; updateClientPlay(); });
  play.hidden = reduceMotion;
  track.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    held = true;
    syncClientMotion();
  });
  track.addEventListener('pointerleave', () => { held = false; syncClientMotion(); });
  track.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse') return;
    paused = true;
    updateClientPlay();
  }, { passive: true });
  track.addEventListener('focusin', syncClientMotion);
  track.addEventListener('focusout', () => queueMicrotask(syncClientMotion));
  window.addEventListener('hashchange', showLinkedClient);
  document.addEventListener('visibilitychange', syncClientMotion);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncClientMotion();
  }).observe(track);
  showLinkedClient();
  updateClientPlay();
  controls.hidden = false;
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
  const link = row.querySelector('.service-card-link');
  row.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    capabilityPaused = true;
    stopCapabilityCycle();
    setCapability(index);
  });
  row.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    capabilityPaused = Boolean(capabilityIndex?.querySelector(':focus-visible'));
    startCapabilityCycle();
  });
  link.addEventListener('focus', () => {
    if (!link.matches(':focus-visible')) return;
    capabilityPaused = true;
    stopCapabilityCycle();
    setCapability(index);
  });
  link.addEventListener('blur', () => {
    capabilityPaused = Boolean(capabilityIndex?.matches(':hover'));
    startCapabilityCycle();
  });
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
    "microsoft-365": "Start with Cloud Infrastructure and AI for Microsoft 365, identity and Copilot readiness.",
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
      nextLink.href = service === 'unsure' ? '#contact-form' : '/#service-' + service;
      nextLink.textContent = service === 'unsure' ? 'Go to contact form' : 'View recommended service';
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
  let wordsRect;
  let latestPoint;
  let motionFrame;

  const refreshGeometry = () => {
    wordsRect = photoWords.getBoundingClientRect();
  };

  const renderReveal = () => {
    if (!wordsRect || !latestPoint) return;
    const revealX = Math.max(0, Math.min(wordsRect.width, latestPoint.x - wordsRect.left));
    const revealY = Math.max(0, Math.min(wordsRect.height, latestPoint.y - wordsRect.top));
    stage.style.setProperty('--reveal-x', `${revealX}px`);
    stage.style.setProperty('--reveal-y', `${revealY}px`);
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

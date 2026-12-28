// Script of the production New Year hero (firstday.com, captured 2026-12-28). The body is unchanged; only the
// wrapper differs: the section id and the section registry come in as arguments.
export default function newYearHeroScript(sectionId, registry) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let section = null;
  let textFlipInterval = null;
  let exitTimeouts = [];
  let viewObserver = null;
  let inView = true;
  let viewHandlers = [];

  if (!registry) return;

  function resolveSection() {
    section = document.querySelector(`[data-section-id="${sectionId}"]`);
    return !!section;
  }

  // Motion stops while the hero is off screen.
  function initViewObserver() {
    if (!section || !('IntersectionObserver' in window)) return;

    viewObserver = new IntersectionObserver((entries) => {
      inView = entries[entries.length - 1].isIntersecting;
      section.classList.toggle(`is-offscreen-${sectionId}`, !inView);
      viewHandlers.forEach((fn) => fn());
    });
    viewObserver.observe(section);
  }

  function destroyViewObserver() {
    if (viewObserver) viewObserver.disconnect();
    viewObserver = null;
    viewHandlers = [];
    inView = true;
  }

  function initTextFlip() {
    if (!section) return;

    const textFlipContainer = section.querySelector('[data-text-flip]');
    if (!textFlipContainer) return;

    const items = Array.from(textFlipContainer.querySelectorAll('[data-text-flip-item]'));
    if (items.length <= 1) return;

    const duration = parseInt(textFlipContainer.dataset.duration, 10) * 1000 || 3000;
    let currentIndex = 0;

    items.forEach((item, index) => {
      item.classList.remove('is-active', 'is-exiting');

      if (index === 0) {
        item.classList.add('is-active');
      }
    });

    function flipToNext() {
      if (prefersReducedMotion) {
        items[currentIndex].classList.remove('is-active');
        currentIndex = (currentIndex + 1) % items.length;
        items[currentIndex].classList.add('is-active');
        return;
      }

      const currentItem = items[currentIndex];
      const nextIndex = (currentIndex + 1) % items.length;
      const nextItem = items[nextIndex];

      currentItem.classList.remove('is-active');
      currentItem.classList.add('is-exiting');
      nextItem.classList.add('is-active');

      const timeoutId = setTimeout(() => {
        currentItem.classList.remove('is-exiting');
      }, 450);
      exitTimeouts.push(timeoutId);

      currentIndex = nextIndex;
    }

    textFlipInterval = window.setInterval(flipToNext, duration);
  }

  function initMobileImageOpacity() {
    if (!section) return;

    const isMobile = window.matchMedia('(max-width: 750px)').matches;
    const columns = section.querySelectorAll('[data-parallax-column]');

    columns.forEach((column) => {
      const items = column.querySelectorAll(`.homepage-hero-new__image-item-${sectionId}`);
      const total = items.length;

      items.forEach((item, index) => {
        if (isMobile && total > 0) {
          const activeIndices = [2, 3, 4];

          if (activeIndices.includes(index)) {
            item.classList.add('is-active-mobile');
          } else {
            item.classList.remove('is-active-mobile');
          }
        } else {
          item.classList.remove('is-active-mobile');
        }
      });
    });
  }

  function destroyTextFlip() {
    if (textFlipInterval) {
      window.clearInterval(textFlipInterval);
      textFlipInterval = null;
    }

    exitTimeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
    exitTimeouts = [];

    if (!section) return;

    const textFlipContainer = section.querySelector('[data-text-flip]');
    if (!textFlipContainer) return;

    const items = Array.from(textFlipContainer.querySelectorAll('[data-text-flip-item]'));

    items.forEach((item, index) => {
      item.classList.remove('is-active', 'is-exiting');

      if (index === 0) {
        item.classList.add('is-active');
      }
    });
  }

  /* Seasonal decoration. Only output while a season is active, and only the parts that season uses. */
  const SS_MODIFIERS = ['is-season', 'tone-dark', 'tone-light', 'tag-gold', 'tag-glass', 'hl-check', 'lights-on', 'snow-on', 'drift-on', 'glow-on', 'confetti-on'].map((name) => `${name}-${sectionId}`);
  let ssResizeObserver = null;
  let ssResizeFrame = null;
  let ssResizeHandlers = [];
  let ssCleanups = [];

  function ssFind(name) {
    return section ? section.querySelector(`.homepage-hero-new__${name}-${sectionId}`) : null;
  }

  function ssHas(name) {
    return !!section && section.classList.contains(`${name}-${sectionId}`);
  }

  function ssListen(target, type, handler, options) {
    target.addEventListener(type, handler, options);
    ssCleanups.push(() => target.removeEventListener(type, handler, options));
  }

  // Safety net for cached pages: past the end date (shopper's local date), the decoration comes off.
  function seasonEnded() {
    const end = section.dataset.seasonEnd;
    if (!end) return false;
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    return today > end;
  }

  function deactivateSeason() {
    section.classList.remove(...SS_MODIFIERS);
    ['snow', 'garland', 'confetti', 'chip', 'tag-string', 'check-box'].forEach((name) => {
      section.querySelectorAll(`.homepage-hero-new__${name}-${sectionId}`).forEach((el) => el.setAttribute('hidden', ''));
    });
    const flip = section.querySelector('[data-ss-celebrate]');
    if (flip) ['role', 'tabindex', 'aria-label'].forEach((attr) => flip.removeAttribute(attr));
  }

  const SS_CONFETTI_COLORS = ['#486ced', '#ffb511', '#2c3d50', '#87adf5', '#f8e2a0'];
  const SS_CONFETTI_MAX = 500;
  const SS_CONFETTI_STEP = 1000 / 60;
  const SS_PILE_HEIGHT = 40;
  let confettiFell = false;

  // One canvas for the fall on load and for bursts. Pieces settle on a floor just above the bottom bar and stay.
  // Settled pieces are painted once onto a small off-screen strip (the pile), so each frame only draws what moves.
  function initConfetti() {
    const canvas = ssFind('confetti');
    if (!canvas || !ssHas('confetti-on')) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pile = document.createElement('canvas');
    const pileCtx = pile.getContext('2d');
    if (!pileCtx) return;

    // Small moving shapes look the same at 1.5x, with 44% fewer pixels than 2x.
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const container = ssFind('container');
    let w = 0;
    let h = 0;
    let floor = 0;
    let pieces = [];
    let settled = [];
    let frameId = null;
    let lastStep = 0;
    let lastBurst = 0;

    const rand = (min, max) => min + Math.random() * (max - min);

    function makePiece(x, y, vx, vy, falling, snow) {
      return {
        x,
        y,
        vx,
        vy,
        falling,
        snow: !!snow,
        r: rand(1.5, 4),
        alpha: 1,
        w: rand(5, 11),
        h: rand(3, 7),
        rot: rand(0, Math.PI * 2),
        spin: rand(-0.2, 0.2),
        phase: rand(0, Math.PI * 2),
        lift: rand(0, 26),
        color: SS_CONFETTI_COLORS[Math.floor(Math.random() * SS_CONFETTI_COLORS.length)],
        settled: false
      };
    }

    function measure() {
      const oldW = w;
      w = section.clientWidth;
      h = section.clientHeight;
      floor = container ? container.offsetTop + container.offsetHeight - 4 : h - 4;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      pile.width = canvas.width;
      pile.height = Math.round(SS_PILE_HEIGHT * dpr);
      pieces.concat(settled).forEach((p) => {
        if (oldW) p.x = (p.x / oldW) * w;
        if (p.settled) p.y = floor - p.lift;
      });
      drawPile();
      draw();
    }

    // offsetY moves the drawing from section coordinates to the target canvas.
    function drawPiece(target, p, offsetY) {
      const cos = Math.cos(p.rot) * dpr;
      const sin = Math.sin(p.rot) * dpr;
      target.setTransform(cos, sin, -sin, cos, p.x * dpr, (p.y - offsetY) * dpr);
      target.fillStyle = p.color;
      target.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    }

    function pileTop() {
      return floor + 7 - SS_PILE_HEIGHT;
    }

    function drawPile() {
      pileCtx.setTransform(1, 0, 0, 1, 0, 0);
      pileCtx.clearRect(0, 0, pile.width, pile.height);
      settled.forEach((p) => drawPiece(pileCtx, p, pileTop()));
    }

    function draw() {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (settled.length && pile.width) ctx.drawImage(pile, 0, Math.round(pileTop() * dpr));
      pieces.forEach((p) => {
        if (!p.snow) {
          drawPiece(ctx, p, 0);
          return;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalAlpha = p.alpha * 0.9;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    }

    // Moves every piece by one 60fps step.
    function advance() {
      let landed = false;
      pieces.forEach((p) => {
        if (p.settled) {
          // Only snow is still in this list once it lands. It melts away.
          p.alpha -= 0.02;
          return;
        }
        if (p.snow) {
          p.phase += 0.08;
          p.vx *= 0.97;
          p.vy = p.vy * 0.97 + 0.12;
          p.x += p.vx + Math.sin(p.phase) * 0.4;
          p.y += p.vy;
        } else if (p.falling) {
          p.phase += 0.05;
          p.x += Math.sin(p.phase) * 0.6;
          p.y += p.vy;
        } else {
          p.vx *= 0.985;
          p.vy = p.vy * 0.985 + 0.28;
          p.x += p.vx;
          p.y += p.vy;
        }
        p.rot += p.spin;
        if (p.vy > 0 && p.y >= floor - p.lift) {
          p.y = floor - p.lift;
          p.settled = true;
          if (!p.snow) {
            landed = true;
            settled.push(p);
            drawPiece(pileCtx, p, pileTop());
          }
        }
      });
      pieces = pieces.filter((p) => (p.snow ? p.alpha > 0 : !p.settled));
      if (landed && settled.length > SS_CONFETTI_MAX) {
        settled.splice(0, settled.length - SS_CONFETTI_MAX);
        drawPile();
      }
    }

    function step(now) {
      const elapsed = now - lastStep;
      // Fast screens (120Hz) skip every other frame: the same speed for everyone, half the work.
      if (elapsed >= 12) {
        // Slow devices catch up by at most 3 steps, so a long pause never makes pieces jump.
        const steps = Math.min(Math.max(Math.round(elapsed / SS_CONFETTI_STEP), 1), 3);
        lastStep = now;
        for (let i = 0; i < steps; i++) advance();
        draw();
      }
      frameId = pieces.length ? window.requestAnimationFrame(step) : null;
    }

    function run() {
      if (pieces.length > SS_CONFETTI_MAX) pieces.splice(0, pieces.length - SS_CONFETTI_MAX);
      if (frameId || !inView || !pieces.length) return;
      lastStep = window.performance.now() - SS_CONFETTI_STEP;
      frameId = window.requestAnimationFrame(step);
    }

    viewHandlers.push(() => {
      if (inView) {
        run();
      } else if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    });

    measure();
    ssResizeHandlers.push(measure);
    ssCleanups.push(() => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = null;
    });

    // Falls once from above the hero, when the browser has a quiet moment.
    // Reduced motion, and a resize after the fall, show only the settled state.
    const showSettled = prefersReducedMotion || confettiFell;
    const count = Math.floor(w / 9);
    const addFall = () => {
      confettiFell = true;
      for (let i = 0; i < count; i++) {
        const p = makePiece(rand(0, w), -rand(0, h * 0.6), 0, rand(2.8, 4.8), true);
        if (showSettled) {
          p.y = floor - p.lift;
          p.settled = true;
          settled.push(p);
        } else {
          pieces.push(p);
        }
      }
    };
    if (showSettled) {
      addFall();
      drawPile();
      draw();
    } else if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(() => {
        addFall();
        run();
      }, { timeout: 1500 });
      ssCleanups.push(() => window.cancelIdleCallback(idleId));
    } else {
      const timerId = window.setTimeout(() => {
        addFall();
        run();
      }, 200);
      ssCleanups.push(() => window.clearTimeout(timerId));
    }

    const flip = section.querySelector('[data-ss-celebrate]');
    const images = ssFind('images-wrapper');

    if (prefersReducedMotion) {
      // Nothing to celebrate with, so the phrase is not a button.
      if (flip) ['role', 'tabindex', 'aria-label'].forEach((attr) => flip.removeAttribute(attr));
      return;
    }

    function burst(clientX, clientY) {
      const now = Date.now();
      if (now - lastBurst < 350) return;
      lastBurst = now;
      const rect = section.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      for (let i = 0; i < 70; i++) {
        pieces.push(makePiece(x, y, rand(-5.5, 5.5), -rand(5, 12), false));
      }
      run();
    }

    if (flip) {
      ssListen(flip, 'click', (event) => {
        // Screen readers send a click with no pointer position, so burst from the center.
        if (event.detail === 0) {
          const rect = flip.getBoundingClientRect();
          burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
          return;
        }
        burst(event.clientX, event.clientY);
      });

      ssListen(flip, 'keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        const rect = flip.getBoundingClientRect();
        burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      });
    }

    // Swapped season photos (presents) burst too. Pointer only: the phrase is the keyboard route.
    if (images) {
      ssListen(images, 'click', (event) => {
        if (!event.target.closest('.is-present')) return;
        burst(event.clientX, event.clientY);
        // The note has done its job once a present is opened.
        section.querySelector('[data-ss-hint]')?.classList.add('is-done');
      });
    }

    // Mobile: the photo rows are centered, so where a gift lands depends on the screen width.
    // Measure the top row and slide the note so its arrow sits over a fully visible gift.
    const hint = section.querySelector('[data-ss-hint]');
    const topRow = section.querySelector(`.homepage-hero-new__image-column-${sectionId}--1`);
    const mobileQuery = window.matchMedia('(max-width: 750px)');

    function placeHint() {
      if (!hint || !topRow) return;
      hint.style.removeProperty('left');
      hint.style.removeProperty('right');
      if (!mobileQuery.matches) return;

      const box = hint.offsetParent?.getBoundingClientRect();
      const arrow = hint.querySelector('svg');
      if (!box || !arrow) return;

      // SVG has no offsetLeft, so measure the arrow against the note itself.
      const hintRect = hint.getBoundingClientRect();
      const arrowRect = arrow.getBoundingClientRect();
      const arrowCenter = arrowRect.left + arrowRect.width / 2 - hintRect.left;
      const edge = 8;
      const gifts = Array.from(topRow.querySelectorAll('.is-present'))
        .map((item) => item.getBoundingClientRect())
        .filter((rect) => rect.width > 0 && rect.left >= edge && rect.right <= window.innerWidth - edge)
        .map((rect) => rect.left + rect.width / 2)
        // Keep the whole note on screen.
        .filter((center) => center - arrowCenter >= edge && center - arrowCenter + hint.offsetWidth <= window.innerWidth - edge)
        .sort((a, b) => b - a);
      if (!gifts.length) return;

      hint.style.left = `${gifts[0] - arrowCenter - box.left}px`;
      hint.style.right = 'auto';
    }

    placeHint();
    window.addEventListener('load', placeHint, { once: true });
    if (document.fonts) {
      document.fonts.ready.then(placeHint);
      // The hint font arrives late on purpose, so measure again when it lands.
      ssListen(document.fonts, 'loadingdone', placeHint);
    }
    ssResizeHandlers.push(placeHint);

  }

  function initSeason() {
    if (!section || !ssHas('is-season')) return;

    if (seasonEnded()) {
      deactivateSeason();
      return;
    }

    initConfetti();

    if ('ResizeObserver' in window && ssResizeHandlers.length) {
      let firstCall = true;
      ssResizeObserver = new ResizeObserver(() => {
        // The observer fires once on observe; everything is already drawn.
        if (firstCall) {
          firstCall = false;
          return;
        }
        if (ssResizeFrame) window.cancelAnimationFrame(ssResizeFrame);
        ssResizeFrame = window.requestAnimationFrame(() => {
          ssResizeFrame = null;
          ssResizeHandlers.forEach((fn) => fn());
        });
      });
      ssResizeObserver.observe(section);
    }
  }

  function destroySeason() {
    ssCleanups.forEach((fn) => fn());
    ssCleanups = [];
    ssResizeHandlers = [];
    if (ssResizeObserver) ssResizeObserver.disconnect();
    if (ssResizeFrame) window.cancelAnimationFrame(ssResizeFrame);
    ssResizeObserver = null;
    ssResizeFrame = null;
  }

  function initSection() {
    if (!resolveSection()) return;

    destroyTextFlip();
    destroyViewObserver();
    initTextFlip();
    initMobileImageOpacity();
    destroySeason();
    initSeason();
    initViewObserver();
  }

  function rerenderSection() {
    if (!resolveSection()) return;

    destroyTextFlip();
    destroyViewObserver();
    initTextFlip();
    initMobileImageOpacity();
    destroySeason();
    initSeason();
    initViewObserver();
  }

  function destroySection() {
    destroyTextFlip();
    destroyViewObserver();
    destroySeason();
    section = null;
  }

  registry.register(sectionId, {
    init: initSection,
    rerender: rerenderSection,
    destroy: destroySection
  });
}

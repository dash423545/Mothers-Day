(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const lerp = (start, end, amount) => start + (end - start) * amount;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const photos = [
    {
      src: "assets/photo-01.jpg",
      thumb: "assets/photo-01-thumb.jpg",
      title: "Harbour moments",
      caption: "A quiet moment looking across the harbour, the kind of memory that feels peaceful forever.",
      tag: "harbour",
      short: "Sydney Harbour",
      focus: "50% 52%",
      featureSafe: false,
      detailOnly: false
    },
    {
      src: "assets/photo-02.jpg",
      thumb: "assets/photo-02-thumb.jpg",
      title: "Together by the water",
      caption: "A cloudy sky, bright water, and a moment that still feels warm.",
      tag: "harbour",
      short: "Together",
      focus: "50% 50%",
      featureSafe: false,
      detailOnly: false
    },
    {
      src: "assets/photo-03.jpg",
      thumb: "assets/photo-03-thumb.jpg",
      title: "Opera House smiles",
      caption: "A selfie full of sunshine, smiles, and one of the most beautiful views in Australia.",
      tag: "harbour",
      short: "Sydney smiles",
      focus: "50% 82%",
      featureSafe: true,
      detailOnly: false
    },
    {
      src: "assets/photo-04.jpg",
      thumb: "assets/photo-04-thumb.jpg",
      title: "Sunny family day",
      caption: "Family together, bright sky above, and a simple day that became a lasting memory.",
      tag: "family",
      short: "Family day",
      focus: "50% 30%",
      featureSafe: true,
      detailOnly: false
    },
    {
      src: "assets/photo-05.jpg",
      thumb: "assets/photo-05-thumb.jpg",
      title: "Celebration glow",
      caption: "A beautiful celebration photo filled with colour, tradition, and love.",
      tag: "celebration",
      short: "Celebration",
      focus: "50% 18%",
      featureSafe: false,
      detailOnly: true
    },
    {
      src: "assets/photo-06.jpg",
      thumb: "assets/photo-06-thumb.jpg",
      title: "Coastal calm",
      caption: "Blue shirts, blue ocean, and one calm moment near the waves.",
      tag: "coast",
      short: "Coast",
      focus: "50% 34%",
      featureSafe: true,
      detailOnly: false
    },
    {
      src: "assets/photo-07.jpg",
      thumb: "assets/photo-07-thumb.jpg",
      title: "Sunset together",
      caption: "A gentle evening memory with open sky, soft light, and togetherness.",
      tag: "family",
      short: "Sunset",
      focus: "50% 16%",
      featureSafe: false,
      detailOnly: true
    },
    {
      src: "assets/photo-08.jpg",
      thumb: "assets/photo-08-thumb.jpg",
      title: "Tram adventure",
      caption: "A playful family moment by the vintage tram, full of movement, smiles, and fun.",
      tag: "family",
      short: "Tram",
      focus: "55% 56%",
      featureSafe: true,
      detailOnly: false
    },
    {
      src: "assets/photo-09.jpg",
      thumb: "assets/photo-09-thumb.jpg",
      title: "Night ride smile",
      caption: "A bright city-night memory with a purple scooter and a smile that lights up the street.",
      tag: "family",
      short: "Night ride",
      focus: "52% 40%",
      featureSafe: true,
      detailOnly: false
    },
    {
      src: "assets/photo-10.jpg",
      thumb: "assets/photo-10-thumb.jpg",
      title: "Sea breeze together",
      caption: "Blue sky, ocean air, and a beautiful moment together by the rocks.",
      tag: "coast",
      short: "Sea breeze",
      focus: "48% 36%",
      featureSafe: true,
      detailOnly: false
    },
    {
      src: "assets/photo-11.jpg",
      thumb: "assets/photo-11-thumb.jpg",
      title: "Vintage train fun",
      caption: "Another playful tram memory that feels full of joy and energy.",
      tag: "family",
      short: "Train fun",
      focus: "56% 46%",
      featureSafe: true,
      detailOnly: false
    },
    {
      src: "assets/photo-12.jpg",
      thumb: "assets/photo-12-thumb.jpg",
      title: "Sunny beach selfie",
      caption: "A bright beach-day selfie with sunshine, sand, and a happy moment together.",
      tag: "coast",
      short: "Beach selfie",
      focus: "50% 42%",
      featureSafe: true,
      detailOnly: false
    }
  ];

  const featurePhotos = photos.filter(photo => photo.featureSafe);

  const memoryMessages = [
    "Thank you for being the person who makes every place feel safe, even when the world feels busy.",
    "You make simple family moments feel special without even trying.",
    "Your smile is the part of the memory that always stands out first.",
    "You are the calm, the warmth, and the strength behind our family.",
    "You carry beauty, culture, and love in a way that makes everyone around you proud.",
    "Every trip feels better because you are there to make it meaningful.",
    "No single photo can explain how much you mean to us, but every photo tries.",
    "A playful tram memory that feels full of smiles and movement.",
    "A city-night photo with a bright smile and a little bit of adventure.",
    "Blue ocean, bright sky, and a memory that feels fresh and happy.",
    "Another tram moment full of joy, balance, and family fun.",
    "A sunny beach selfie that feels bright, warm, and full of togetherness."
  ];

  const reasons = [
    "You always care, even in the smallest details.",
    "You make home feel peaceful.",
    "You turn ordinary days into memories.",
    "You listen with patience.",
    "You give more than anyone sees.",
    "You make everyone feel loved.",
    "You are strong in quiet ways.",
    "You bring warmth into everything."
  ];


  const museumExhibits = [
    {
      icon: "♡",
      label: "Exhibit 01",
      title: "The Kindness Exhibit",
      body: "For every small thing you do that makes life warmer, easier, and softer.",
      secret: "This exhibit is for the care you give even when nobody asks for it."
    },
    {
      icon: "✦",
      label: "Exhibit 02",
      title: "The Strength Exhibit",
      body: "For the quiet strength you carry through busy days, hard days, and everything in between.",
      secret: "You make strength look calm, steady, and full of love."
    },
    {
      icon: "✿",
      label: "Exhibit 03",
      title: "The Sacrifice Exhibit",
      body: "For the things you do without needing applause, credit, or attention.",
      secret: "So much of our comfort exists because you kept giving."
    },
    {
      icon: "☼",
      label: "Exhibit 04",
      title: "The Love Exhibit",
      body: "For the love that makes home feel like a safe place to return to.",
      secret: "This is the biggest exhibit, because your love is everywhere."
    },
    {
      icon: "☺",
      label: "Exhibit 05",
      title: "The Funny Moments Exhibit",
      body: "For the smiles, little jokes, unexpected laughs, and memories that still make us grin.",
      secret: "The best memories are the ones that feel simple at the time, then priceless later."
    }
  ];

  const openWhenCards = [
    {
      title: "Open when you feel tired",
      front: "For the days when you have given too much.",
      back: "Please remember that you are appreciated more than you hear, and loved more than words can show."
    },
    {
      title: "Open when you need a smile",
      front: "A tiny card for instant warmth.",
      back: "You make so many people smile. Today, this little website is trying to return the favour."
    },
    {
      title: "Open when you forget your worth",
      front: "A reminder, just in case.",
      back: "You are not just important. You are the person who makes everything feel held together."
    },
    {
      title: "Open on Mother’s Day",
      front: "The main card of the day.",
      back: "Happy Mother’s Day. Thank you for every sacrifice, every memory, and every bit of love."
    }
  ];

  const bouquetFlowers = [
    { name: "Rose", emoji: "🌹", colour: "#ff4f87", message: "Rose: for love that never runs out." },
    { name: "Lily", emoji: "🌸", colour: "#ffbed0", message: "Lily: for the calm you bring into our home." },
    { name: "Daisy", emoji: "🌼", colour: "#ffd589", message: "Daisy: for every smile you create." },
    { name: "Sunflower", emoji: "🌻", colour: "#e8ab53", message: "Sunflower: for your strength and brightness." },
    { name: "Tulip", emoji: "🌷", colour: "#8769ff", message: "Tulip: for appreciation that words cannot fully explain." }
  ];

  const tenThings = [
    "Thank you for supporting me even when I do not say it properly.",
    "Thank you for caring about the small details that everyone else misses.",
    "Thank you for making home feel safe, warm, and peaceful.",
    "Thank you for being patient, even when days are stressful.",
    "Thank you for every meal, every reminder, every ride, and every sacrifice.",
    "Thank you for believing in me when I doubt myself.",
    "Thank you for making ordinary days feel like memories.",
    "Thank you for teaching kindness through your actions.",
    "Thank you for being strong in ways people do not always see.",
    "Thank you for being Mum — that alone means more than anything."
  ];

  const quizQuestions = [
    {
      question: "What is Mum’s superpower?",
      options: ["Making home feel safe", "Knowing everything", "Giving the best care", "All of the above"],
      response: "Correct. The real answer is all of the above, and probably even more."
    },
    {
      question: "What makes Mum special?",
      options: ["Her patience", "Her love", "Her strength", "Everything together"],
      response: "Exactly. It is not one thing. It is the way everything comes together."
    },
    {
      question: "What would I give Mum if I could give her anything?",
      options: ["Rest", "Happiness", "A huge thank you", "All of these"],
      response: "Yes. Mum deserves rest, happiness, and a thank you bigger than this whole website."
    }
  ];

  const becauseLines = [
    "Because of you, I learned what real care looks like.",
    "Because of you, home feels like more than a place.",
    "Because of you, I know love can be shown through actions.",
    "Because of you, hard days feel easier to face.",
    "Because of you, I have memories I will always keep."
  ];



  const universeItems = [
    { icon: "✦", x: 21, y: 24, title: "Memory Star", image: photos[0].src, body: "This star holds a peaceful memory: a day that became special because Mum was in it." },
    { icon: "♡", x: 78, y: 22, title: "Thank-you Star", body: "Thank you for the care, patience, strength, and love you give every single day." },
    { icon: "✿", x: 18, y: 70, title: "Photo Star", image: photos[4].src, body: "A glowing celebration memory filled with colour, pride, and family love." },
    { icon: "☼", x: 83, y: 68, title: "Because of You Star", body: "Because of you, home feels warmer, safer, and more full of love." },
    { icon: "★", x: 50, y: 13, title: "Hidden Surprise Star", body: "Out of every star in the universe, I am lucky I got you as my mum." },
    { icon: "❋", x: 50, y: 86, title: "Final Wish Star", image: photos[6].src, body: "Happy Mother’s Day. This little universe is still smaller than the love you deserve." }
  ];

  const scrapbookPages = [
    { title: "Page 1: The message", body: "Mum, this scrapbook is a tiny collection of love, memories, thank-yous, and moments that matter because you are in them." },
    { title: "Page 2: The photos", body: "Every photo here is more than an image. It is proof of a day, a smile, a trip, or a moment that became part of our story.", image: photos[2].src },
    { title: "Page 3: The memories", body: "Some memories are loud and exciting. Some are quiet and simple. The best ones all have the same thing in common: you." },
    { title: "Page 4: The thank you", body: "Thank you for every sacrifice, every reminder, every meal, every ride, every worry, every hug, and every bit of care you give without asking for attention." },
    { title: "Page 5: The surprise", body: "The final page says what the whole website is trying to say: Happy Mother’s Day. You are loved more than words can explain.", image: photos[5].src }
  ];

  const awards = [
    { trophy: "🏆", title: "Best Hug Award", body: "For every hug that makes the world feel calmer." },
    { trophy: "💛", title: "Most Loving Person Award", body: "For love that shows up in small actions every day." },
    { trophy: "🌟", title: "Strongest Woman Award", body: "For quiet strength, patience, and courage that holds everything together." },
    { trophy: "👑", title: "Best Mum in the Universe Award", body: "For being the centre of our little universe, today and always." }
  ];

  const roomObjects = [
    {
      title: "Wall frame",
      body: "A framed moment that keeps one peaceful memory close.",
      image: photos[0].src,
      eyebrow: "Wall photo"
    },
    {
      title: "Window to the stars",
      body: "A quiet little window that says Mum is the centre of our universe.",
      image: photos[6].src,
      eyebrow: "Star window"
    },
    {
      title: "Flowers on the table",
      body: "A small bouquet for love, warmth, and all the care Mum gives.",
      image: photos[4].src,
      eyebrow: "Flower corner"
    },
    {
      title: "Letter on the desk",
      body: "A tiny note, kept simple: thank you for making home feel like home.",
      image: photos[2].src,
      eyebrow: "Desk letter"
    },
    {
      title: "Gift in the room",
      body: "A final little gift box, waiting with love inside.",
      image: photos[5].src,
      eyebrow: "Gift box"
    }
  ];

  const gardenWords = [
    "Love",
    "Strength",
    "Kindness",
    "Home",
    "Care",
    "Warmth",
    "Joy",
    "Grace",
    "Patience",
    "Smile",
    "Light",
    "Peace"
  ];

  const magicLetter = "Mum, if this message could glow as brightly as the love you give, it would light up the whole sky.\n\nThank you for being our warmth, our strength, and our home.\n\nHappy Mother’s Day.";

  const letter = `Thank you for being the heart of our family.\n\nThank you for the care you give every day, the sacrifices you make without asking for credit, and the love that makes home feel like home.\n\nThese photos are only a small part of the story, but they show something important: wherever we go, whatever we do, the best memories are the ones with you in them.\n\nHappy Mother’s Day. We love you more than words can properly explain.`;

  const state = {
    lightboxIndex: 0,
    timelineIndex: 7,
    letterTimer: null,
    motionPaused: false,
    holdProgress: 0,
    holdFrame: null,
    scratchReady: false,
    wheelRotation: 0,
    cinematicIndex: 0,
    cinematicTimer: null,
    cinematicPlaying: false,
    quizIndex: 0,
    countdownTimer: null,
    pickedFlowers: new Set(),
    scrapbookIndex: 0,
    orbitRotation: 0,
    constellationStep: 0,
    secretFound: new Set(),
    bloomProgress: 0,
    bloomFrame: null,
    magicLetterTimer: null,
    photoGalaxyIndex: 0,
    lastScrollY: 0,
    pointer: {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      ringX: window.innerWidth / 2,
      ringY: window.innerHeight / 2
    }
  };

  const dom = {
    intro: $("#intro"),
    startExperience: $("#startExperience"),
    siteHeader: $("#siteHeader"),
    scrollProgress: $("#scrollProgress"),
    cursorDot: $("#cursorDot"),
    cursorRing: $("#cursorRing"),
    themeToggle: $("#themeToggle"),
    pauseMotion: $("#pauseMotion"),
    burstLove: $("#burstLove"),
    memoryGrid: $("#memoryGrid"),
    timelineButtons: $("#timelineButtons"),
    timelineImage: $("#timelineImage"),
    timelineCaption: $("#timelineCaption"),
    timelineText: $("#timelineText"),
    galleryGrid: $("#galleryGrid"),
    lightbox: $("#lightbox"),
    lightboxImage: $("#lightboxImage"),
    lightboxTitle: $("#lightboxTitle"),
    lightboxCaption: $("#lightboxCaption"),
    lightboxThumbs: $("#lightboxThumbs"),
    closeLightbox: $("#closeLightbox"),
    prevPhoto: $("#prevPhoto"),
    nextPhoto: $("#nextPhoto"),
    loveRange: $("#loveRange"),
    loveRangeValue: $("#loveRangeValue"),
    loveMeterText: $("#loveMeterText"),
    holdButton: $("#holdButton"),
    holdResult: $("#holdResult"),
    scratchCanvas: $("#scratchCanvas"),
    typedLetter: $("#typedLetter"),
    cinematicStage: $("#cinematicStage"),
    cinematicBackdrop: $("#cinematicBackdrop"),
    cinematicStrip: $("#cinematicStrip"),
    replayLetter: $("#replayLetter"),
    reasonWheel: $("#reasonWheel"),
    spinReasons: $("#spinReasons"),
    reasonOutput: $("#reasonOutput"),
    cinematicImage: $("#cinematicImage"),
    cinematicTitle: $("#cinematicTitle"),
    cinematicCaption: $("#cinematicCaption"),
    cinematicPrev: $("#cinematicPrev"),
    cinematicNext: $("#cinematicNext"),
    cinematicPlay: $("#cinematicPlay"),
    museumGrid: $("#museumGrid"),
    infinityText: $("#infinityText"),
    openWhenGrid: $("#openWhenGrid"),
    bouquetActions: $("#bouquetActions"),
    bouquetVase: $("#bouquetVase"),
    bouquetMessage: $("#bouquetMessage"),
    thingsList: $("#thingsList"),
    quizQuestion: $("#quizQuestion"),
    quizOptions: $("#quizOptions"),
    quizResult: $("#quizResult"),
    becauseLines: $("#becauseLines"),
    giftBox: $("#giftBox"),
    giftMessage: $("#giftMessage"),
    finalConfetti: $("#finalConfetti"),
    finaleFloats: $("#finaleFloats"),
    momOrbitTrails: $("#momOrbitTrails"),
    photoConstellation: $("#photoConstellation"),
    auroraStage: $("#auroraStage"),
    auroraCore: $("#auroraCore"),
    auroraGems: $("#auroraGems"),
    auroraPanel: $("#auroraPanel"),
    auroraParticles: $("#auroraParticles"),
    gardenRain: $("#gardenRain"),
    gardenFireflies: $("#gardenFireflies"),
    gardenButterflies: $("#gardenButterflies"),
    celestialStars: $("#celestialStars"),
    celestialConstellation: $("#celestialConstellation"),
    prismScene: $("#prismScene"),
    photoPrism: $("#photoPrism"),
    prismBlastButton: $("#prismBlastButton"),
    prismShards: $("#prismShards"),
    memoryConstellationStage: $("#memoryConstellationStage"),
    memoryConstellationSvg: $("#memoryConstellationSvg"),
    memoryConstellationCloud: $("#memoryConstellationCloud"),
    memoryConstellationStars: $("#memoryConstellationStars"),
    memoryConstellationTrigger: $("#memoryConstellationTrigger"),
    toast: $("#toast")
  };

  function init() {
    buildMemories();
    buildTimeline();
    buildGallery();
    setupPhotoConstellation();
    buildReasonWheel();
    setupIntro();
    setupScroll();
    setupAnchorNavigation();
    setupButterflyTrail();
    setupReveal();
    setupCounters();
    setupCursor();
    setupMagneticButtons();
    setupHeroStack();
    setupPhotoFocuses();
    setupTheme();
    setupMotionToggle();
    setupLightbox();
    setupFilters();
    setupLoveMeter();
    setupHoldButton();
    setupScratchCard();
    setupLetter();
    setupReasons();
    setupCinematicSlideshow();
    buildMuseum();
    setupInfinitySection();
    buildOpenWhenCards();
    buildBouquet();
    buildTenThings();
    setupQuiz();
    buildBecauseLines();
    setupGiftBox();
    setupMemoryUniverse();
    setupPhotoOrbit();
    setupMomOrbitTrails();
    setupMemoryRoom();
    setupPhotoGalaxy();
    setupAuroraPortal();
    setupFlowerGarden();
    setupMagicInkLetter();
    setupHeartConstellation();
    setupScrapbook();
    setupBloomHoldReveal();
    setupFlowerShow();
    setupAwards();
    setupPhotoPrismBlast();
    setupMemoryConstellationBlast();
    setupFinaleSky();
    setupCelestialFinalSky();
    setupSecretUnlock();
    setupConfettiButtons();
    setupPhotoPetalTransitions();
    setupKeyboardShortcuts();
    setupPetalCanvas();
    setupPremiumScrollEffects();
    setupSectionMood();
    setupFloatingSparkles();
    setupPhotoStackAutoplay();
    setupGallerySpotlight();
    window.addEventListener("resize", debounce(handleResize, 140));
  }


  function setupPhotoConstellation() {
    if (!dom.photoConstellation) return;

    const picks = photos.map((photo, index) => ({ ...photo, index }));
    dom.photoConstellation.innerHTML = `
      <div class="photo-constellation__sparkles" aria-hidden="true">
        ${Array.from({ length: 28 }, (_, i) => `<span style="--i:${i}"></span>`).join("")}
      </div>
    ` + picks.map((photo, slot) => `
      <button class="constellation-photo" type="button" data-index="${photo.index}" data-slot="${slot}" aria-label="Open ${photo.title}">
        <span class="constellation-photo__halo"></span>
        <span class="constellation-photo__card">
          <img src="${photo.thumb}" alt="${photo.title}" loading="lazy" style="object-position:${photo.focus};" />
        </span>
        <span class="constellation-photo__reflection">
          <img src="${photo.thumb}" alt="" loading="lazy" aria-hidden="true" style="object-position:${photo.focus};" />
        </span>
      </button>
    `).join("");

    const items = $$(".constellation-photo", dom.photoConstellation);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let rect = dom.photoConstellation.getBoundingClientRect();
    let rafId = 0;

    const ringSettings = [
      { count: 5, rx: 0.35, ry: 0.26, speed: 0.00028, size: 0.88 },
      { count: 4, rx: 0.24, ry: 0.18, speed: -0.00036, size: 0.98 },
      { count: 3, rx: 0.44, ry: 0.33, speed: 0.00022, size: 0.80 }
    ];

    items.forEach((button, idx) => {
      button.dataset.ring = idx < 5 ? "0" : idx < 9 ? "1" : "2";
      button.addEventListener("click", event => {
        const r = button.getBoundingClientRect();
        spawnPetalFlare(r.left + r.width / 2, r.top + r.height / 2, 14);
        openLightbox(Number(button.dataset.index));
      });
    });

    const updateRect = () => {
      rect = dom.photoConstellation.getBoundingClientRect();
    };

    const animate = now => {
      pointer.x = lerp(pointer.x, pointer.tx, 0.06);
      pointer.y = lerp(pointer.y, pointer.ty, 0.06);
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      items.forEach((button, idx) => {
        const ringIndex = Number(button.dataset.ring);
        const ring = ringSettings[ringIndex];
        const indexInRing = ringIndex === 0 ? idx : ringIndex === 1 ? idx - 5 : idx - 9;
        const theta = now * ring.speed + indexInRing * ((Math.PI * 2) / ring.count) + ringIndex * 0.7;
        const rx = rect.width * ring.rx + pointer.x * (18 + ringIndex * 10);
        const ry = rect.height * ring.ry + pointer.y * (14 + ringIndex * 8);
        const x = Math.cos(theta) * rx;
        const y = Math.sin(theta) * ry;
        const depth = (Math.sin(theta) + 1) / 2;
        const scale = ring.size + depth * 0.36;
        const tilt = Math.cos(theta) * 8;
        button.style.transform = `translate(${cx + x}px, ${cy + y}px) translate(-50%, -50%) scale(${scale}) rotate(${tilt}deg)`;
        button.style.zIndex = `${10 + Math.round(depth * 30) + ringIndex}`;
        button.style.opacity = `${0.58 + depth * 0.42}`;
      });

      rafId = requestAnimationFrame(animate);
    };

    dom.photoConstellation.addEventListener("pointermove", event => {
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      pointer.tx = x;
      pointer.ty = y;
    });
    dom.photoConstellation.addEventListener("pointerleave", () => {
      pointer.tx = 0;
      pointer.ty = 0;
    });

    updateRect();
    window.addEventListener("resize", updateRect);
    if (prefersReducedMotion) {
      animate(2200);
    } else {
      rafId = requestAnimationFrame(animate);
    }
  }

  function setupIntro() {
    const alreadyOpened = sessionStorage.getItem("mothersDayOpened") === "true";
    if (alreadyOpened) {
      dom.intro.classList.add("is-hidden");
      setTimeout(() => dom.intro.remove(), 800);
    }

    dom.startExperience.addEventListener("click", () => {
      sessionStorage.setItem("mothersDayOpened", "true");
      dom.intro.classList.add("is-hidden");
      burstAt(window.innerWidth / 2, window.innerHeight / 2, 70);
      heartsAt(window.innerWidth / 2, window.innerHeight / 2, 20);
      setTimeout(() => dom.intro.remove(), 820);
      setTimeout(() => typeLetter(), 650);
    });
  }

  function setupScroll() {
    const navLinks = $$(".nav a");
    const sections = navLinks
      .map(link => ({ link, target: document.querySelector(link.getAttribute("href")) }))
      .filter(item => item.target);

    const update = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
      dom.scrollProgress.style.width = `${clamp(progress * 100, 0, 100)}%`;
      dom.siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);

      let active = sections[0]?.link;
      for (const item of sections) {
        const rect = item.target.getBoundingClientRect();
        if (rect.top <= 130) active = item.link;
      }
      navLinks.forEach(link => link.classList.toggle("is-active", link === active));

      state.lastScrollY = window.scrollY;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }


  function setupAnchorNavigation() {
    const anchorLinks = $$('a[href^="#"]');
    if (!anchorLinks.length) return;

    anchorLinks.forEach(link => {
      link.addEventListener("click", event => {
        const rawHref = link.getAttribute("href");
        if (!rawHref || rawHref === "#") return;

        const target = document.querySelector(rawHref);
        if (!target) return;

        event.preventDefault();
        scrollToTarget(target, rawHref);
      });
    });
  }

  function scrollToTarget(target, hash = "") {
    const isHome = target.id === "home";
    const headerHeight = dom.siteHeader ? dom.siteHeader.getBoundingClientRect().height : 0;
    const extraGap = window.innerWidth <= 640 ? 14 : 22;
    const targetY = isHome ? 0 : target.getBoundingClientRect().top + window.scrollY - headerHeight - extraGap;

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });

    if (hash && history.pushState) history.pushState(null, "", hash);
    else if (hash) window.location.hash = hash;

    if (target.id) {
      target.setAttribute("tabindex", "-1");
      setTimeout(() => target.focus({ preventScroll: true }), prefersReducedMotion ? 0 : 420);
    }
  }

  function setupReveal() {
    const revealElements = $$(".reveal");
    if (!window.IntersectionObserver) {
      revealElements.forEach(el => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -60px 0px" });

    revealElements.forEach(el => observer.observe(el));
  }

  function setupCounters() {
    const counters = $$('[data-count]');
    if (!window.IntersectionObserver) {
      counters.forEach(counter => counter.textContent = counter.dataset.count);
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animateCount(entry.target, Number(entry.target.dataset.count));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.55 });

    counters.forEach(counter => observer.observe(counter));
  }

  function animateCount(el, target) {
    const duration = 1200;
    const start = performance.now();
    const tick = now => {
      const progress = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
  }

  function setupCursor() {
    if (window.matchMedia("(pointer: fine)").matches) {
      document.body.classList.add("has-cursor");
    }

    window.addEventListener("pointermove", event => {
      state.pointer.x = event.clientX;
      state.pointer.y = event.clientY;
      dom.cursorDot.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
    }, { passive: true });

    const animate = () => {
      state.pointer.ringX = lerp(state.pointer.ringX, state.pointer.x, .17);
      state.pointer.ringY = lerp(state.pointer.ringY, state.pointer.y, .17);
      dom.cursorRing.style.transform = `translate(${state.pointer.ringX}px, ${state.pointer.ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);

    document.addEventListener("pointerdown", () => document.body.classList.add("cursor-active"));
    document.addEventListener("pointerup", () => document.body.classList.remove("cursor-active"));
  }

  function setupMagneticButtons() {
    const magnets = $$(".magnetic");
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion) return;

    magnets.forEach(el => {
      el.addEventListener("pointermove", event => {
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * .14}px, ${y * .18}px)`;
      });

      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  function setupHeroStack() {
    const stack = $("#photoStack");
    if (!stack || prefersReducedMotion) return;

    stack.addEventListener("pointermove", event => {
      const rect = stack.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - .5;
      const py = (event.clientY - rect.top) / rect.height - .5;

      $$(".stack-card", stack).forEach((card, index) => {
        const depth = (index + 1) * 8;
        card.style.transform = `translate3d(${px * depth}px, ${py * depth}px, ${depth}px) translateY(var(--shift)) rotate(calc(var(--rotate) + ${px * 3}deg)) scale(calc(1 - var(--shift) / 700))`;
      });
    });

    stack.addEventListener("pointerleave", () => {
      $$(".stack-card", stack).forEach(card => {
        card.style.transform = "";
      });
    });
  }


  function setupPhotoFocuses() {
    const stackImages = $$(".stack-card img");
    const heroPhotos = [photos[2], photos[3], photos[5]];
    stackImages.forEach((img, index) => applyPhotoFocus(img, heroPhotos[index] || photos[index] || photos[0]));
    applyPhotoFocus($("#timelineImage"), photos[state.timelineIndex]);
    applyPhotoFocus($("#cinematicImage"), featurePhotos[0] || photos[0]);
  }

  function setupTheme() {
    const saved = localStorage.getItem("mothersDayTheme");
    if (saved) document.documentElement.dataset.theme = saved;

    dom.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme;
      const next = current === "dream" ? "" : "dream";
      if (next) document.documentElement.dataset.theme = next;
      else delete document.documentElement.dataset.theme;
      localStorage.setItem("mothersDayTheme", next);
      showToast(next === "dream" ? "Dream theme on." : "Warm theme on.");
    });
  }

  function setupMotionToggle() {
    dom.pauseMotion.addEventListener("click", () => {
      state.motionPaused = !state.motionPaused;
      document.body.classList.toggle("motion-paused", state.motionPaused);
      dom.pauseMotion.textContent = state.motionPaused ? "▶" : "Ⅱ";
      showToast(state.motionPaused ? "Animations paused." : "Animations playing.");
    });
  }

  function buildMemories() {
    const fragment = document.createDocumentFragment();
    photos.forEach((photo, index) => {
      const card = document.createElement("article");
      card.className = `memory-card reveal ${photo.detailOnly ? "memory-card--detail" : ""}`.trim();
      card.tabIndex = 0;
      card.style.setProperty("--delay", `${index * 70}ms`);
      card.innerHTML = `
        <div class="memory-card__inner">
          <img src="${photo.src}" alt="${escapeHtml(photo.title)}" loading="lazy" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" />
          <button class="memory-card__button magnetic" type="button" aria-label="Reveal memory ${index + 1}">+</button>
          <div class="memory-card__content">
            <span class="memory-card__tag">${photo.detailOnly ? "Detail" : `Memory ${index + 1}`}</span>
            <h3>${escapeHtml(photo.title)}</h3>
            <p>${escapeHtml(memoryMessages[index])}</p>
          </div>
        </div>
      `;

      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        const mx = ((event.clientX - rect.left) / rect.width) * 100;
        const my = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", `${mx}%`);
        card.style.setProperty("--my", `${my}%`);

        if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
          const rotateY = (mx - 50) * .08;
          const rotateX = (50 - my) * .08;
          $(".memory-card__inner", card).style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
      });

      card.addEventListener("pointerleave", () => {
        $(".memory-card__inner", card).style.transform = "";
      });

      card.addEventListener("click", event => {
        if (event.target.closest("button") || event.currentTarget === card) {
          toggleMemory(card);
        }
      });

      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleMemory(card);
        }
      });

      fragment.appendChild(card);
    });
    dom.memoryGrid.appendChild(fragment);
  }

  function toggleMemory(card) {
    const isOpen = card.classList.toggle("is-open");
    const button = $(".memory-card__button", card);
    button.textContent = isOpen ? "−" : "+";
    if (isOpen) {
      const rect = card.getBoundingClientRect();
      heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 7);
    }
  }


  function applyPhotoFocus(img, photo) {
    if (!img || !photo) return;
    img.style.objectPosition = photo.focus || "50% 50%";
  }

  function buildTimeline() {
    const fragment = document.createDocumentFragment();
    photos.forEach((photo, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `timeline-button ${index === state.timelineIndex ? "is-selected" : ""}`;
      button.innerHTML = `
        <span class="timeline-button__num">${index + 1}</span>
        <span class="timeline-button__title">${escapeHtml(photo.short)}</span>
        <span class="timeline-button__arrow">→</span>
      `;
      button.addEventListener("click", () => selectTimeline(index));
      fragment.appendChild(button);
    });
    dom.timelineButtons.appendChild(fragment);
    selectTimeline(state.timelineIndex, false);
  }

  function selectTimeline(index, animate = true) {
    state.timelineIndex = index;
    const photo = photos[index];
    $$(".timeline-button", dom.timelineButtons).forEach((button, buttonIndex) => {
      button.classList.toggle("is-selected", buttonIndex === index);
    });

    if (animate) dom.timelineImage.parentElement.classList.add("is-changing");
    setTimeout(() => {
      dom.timelineImage.src = photo.src;
      dom.timelineImage.alt = photo.title;
      applyPhotoFocus(dom.timelineImage, photo);
      dom.timelineImage.parentElement.classList.toggle("is-detail-photo", Boolean(photo.detailOnly));
      dom.timelineCaption.textContent = photo.caption;
      dom.timelineText.textContent = memoryMessages[index];
      dom.timelineImage.parentElement.classList.remove("is-changing");
    }, animate ? 180 : 0);
  }

  function buildGallery() {
    const fragment = document.createDocumentFragment();
    photos.forEach((photo, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `gallery-item ${photo.detailOnly ? "gallery-item--detail" : ""}`.trim();
      button.style.setProperty("--delay", `${index * 65}ms`);
      button.dataset.filter = photo.tag;
      button.dataset.index = String(index);
      button.dataset.focus = photo.focus || "50% 50%";
      button.innerHTML = `
        <img src="${photo.thumb}" alt="${escapeHtml(photo.title)}" loading="lazy" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" />
        <span class="gallery-item__chip">${escapeHtml(photo.detailOnly ? "Detail" : photo.short)}</span>
        <span class="gallery-item__caption">${escapeHtml(photo.title)}</span>
      `;
      button.addEventListener("click", event => { const rect = button.getBoundingClientRect(); spawnPetalFlare(rect.left + rect.width / 2, rect.top + rect.height / 2, 16); openLightbox(index); });
      fragment.appendChild(button);
    });
    dom.galleryGrid.appendChild(fragment);
  }

  function setupFilters() {
    const filters = $$("[data-filter]", document.querySelector(".gallery-toolbar"));
    filters.forEach(button => {
      button.addEventListener("click", () => {
        filters.forEach(item => item.classList.remove("is-selected"));
        button.classList.add("is-selected");
        const filter = button.dataset.filter;
        $$(".gallery-item", dom.galleryGrid).forEach((item, itemIndex) => {
          const visible = filter === "all" || item.dataset.filter === filter;
          if (visible) {
            item.classList.remove("is-hidden");
            if (!prefersReducedMotion) {
              item.animate([
                { opacity: 0, transform: "translateY(16px) scale(.97)" },
                { opacity: 1, transform: "translateY(0) scale(1)" }
              ], { duration: 360 + itemIndex * 28, easing: "cubic-bezier(.2,.8,.2,1)" });
            }
          } else {
            item.classList.add("is-hidden");
          }
        });
      });
    });
  }

  function setupLightbox() {
    if (dom.lightboxThumbs) {
      dom.lightboxThumbs.innerHTML = photos.map((photo, index) => `
        <button class="lightbox__thumb magnetic" data-index="${index}" type="button" aria-label="View ${escapeHtml(photo.title)}">
          <img src="${escapeHtml(photo.thumb)}" alt="${escapeHtml(photo.title)}" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" />
        </button>
      `).join("");
      $$(".lightbox__thumb", dom.lightboxThumbs).forEach((button, index) => {
        button.addEventListener("click", () => {
          state.lightboxIndex = index;
          updateLightbox();
        });
      });
    }
    dom.closeLightbox.addEventListener("click", closeLightbox);
    dom.prevPhoto.addEventListener("click", () => moveLightbox(-1));
    dom.nextPhoto.addEventListener("click", () => moveLightbox(1));

    dom.lightbox.addEventListener("click", event => {
      if (event.target === dom.lightbox) closeLightbox();
    });

    let touchStartX = 0;
    dom.lightbox.addEventListener("touchstart", event => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    dom.lightbox.addEventListener("touchend", event => {
      const diff = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 50) moveLightbox(diff > 0 ? -1 : 1);
    }, { passive: true });
  }

  function openLightbox(index) {
    state.lightboxIndex = index;
    updateLightbox();
    if (typeof dom.lightbox.showModal === "function") {
      dom.lightbox.showModal();
    } else {
      dom.lightbox.setAttribute("open", "");
    }
  }

  function closeLightbox() {
    if (typeof dom.lightbox.close === "function") dom.lightbox.close();
    else dom.lightbox.removeAttribute("open");
  }

  function moveLightbox(direction) {
    state.lightboxIndex = (state.lightboxIndex + direction + photos.length) % photos.length;
    updateLightbox(true);
  }

  function updateLightbox(animate = false) {
    const photo = photos[state.lightboxIndex];
    if (animate && !prefersReducedMotion) {
      dom.lightboxImage.animate([
        { opacity: .25, transform: "scale(.985)" },
        { opacity: 1, transform: "scale(1)" }
      ], { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)" });
      const rect = dom.lightboxImage.getBoundingClientRect();
      spawnPetalFlare(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
    }
    dom.lightboxImage.src = photo.src;
    dom.lightboxImage.alt = photo.title;
    dom.lightboxCaption.textContent = `${photo.title} — ${photo.caption}`;
  }

  function setupLoveMeter() {
    const update = () => {
      const value = Number(dom.loveRange.value);
      dom.loveRange.style.setProperty("--value", `${value}%`);
      dom.loveRangeValue.textContent = `${value}%`;
      if (value < 70) dom.loveMeterText.textContent = "Still way too low for Mum.";
      else if (value < 98) dom.loveMeterText.textContent = "Almost there, but Mum deserves more.";
      else dom.loveMeterText.textContent = "Correct answer: infinite love.";
      if (value >= 100) heartsAt(window.innerWidth / 2, window.innerHeight / 2, 12);
    };
    dom.loveRange.addEventListener("input", update);
    update();
  }

  function setupHoldButton() {
    let holding = false;
    let last = 0;

    const step = now => {
      if (!last) last = now;
      const delta = now - last;
      last = now;

      if (holding) state.holdProgress += delta / 1200;
      else state.holdProgress -= delta / 700;
      state.holdProgress = clamp(state.holdProgress, 0, 1);
      dom.holdButton.style.setProperty("--hold", `${state.holdProgress * 360}deg`);

      if (state.holdProgress >= 1) {
        holding = false;
        state.holdProgress = 0;
        dom.holdButton.style.setProperty("--hold", "360deg");
        dom.holdResult.textContent = "Hug sent. Mum deserves millions more.";
        const rect = dom.holdButton.getBoundingClientRect();
        burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);
        heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
        setTimeout(() => dom.holdButton.style.setProperty("--hold", "0deg"), 320);
      }

      state.holdFrame = requestAnimationFrame(step);
    };

    const start = event => {
      event.preventDefault();
      holding = true;
      last = 0;
      dom.holdResult.textContent = "Sending...";
      if (!state.holdFrame) state.holdFrame = requestAnimationFrame(step);
    };

    const stop = () => {
      holding = false;
      if (state.holdProgress < 1) dom.holdResult.textContent = "Keep holding a little longer.";
    };

    dom.holdButton.addEventListener("pointerdown", start);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    state.holdFrame = requestAnimationFrame(step);
  }

  function setupScratchCard() {
    const canvas = dom.scratchCanvas;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let drawing = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintScratchCover(rect.width, rect.height);
    };

    const paintScratchCover = (width, height) => {
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#ff7ba7");
      gradient.addColorStop(.5, "#ffd589");
      gradient.addColorStop(1, "#8769ff");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255,255,255,.86)";
      ctx.font = "800 18px system-ui, -apple-system, Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Scratch here", width / 2, height / 2);
      state.scratchReady = true;
    };

    const scratch = event => {
      if (!drawing) return;
      const rect = canvas.getBoundingClientRect();
      const point = getPointerPoint(event, rect);
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(point.x, point.y, 28, 0, Math.PI * 2);
      ctx.fill();
      checkScratchCompletion();
    };

    const start = event => {
      drawing = true;
      scratch(event);
    };

    const stop = () => {
      drawing = false;
    };

    const checkScratchCompletion = throttle(() => {
      const width = canvas.width;
      const height = canvas.height;
      if (!width || !height) return;
      const sample = ctx.getImageData(0, 0, width, height).data;
      let transparent = 0;
      for (let i = 3; i < sample.length; i += 24) {
        if (sample[i] < 80) transparent++;
      }
      const ratio = transparent / (sample.length / 24);
      if (ratio > .45) {
        ctx.clearRect(0, 0, width, height);
        if (state.scratchReady) {
          state.scratchReady = false;
          const rect = canvas.getBoundingClientRect();
          heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
        }
      }
    }, 300);

    canvas.addEventListener("pointerdown", start);
    canvas.addEventListener("pointermove", scratch);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    setTimeout(resize, 120);
    window.addEventListener("resize", debounce(resize, 200));
  }

  function getPointerPoint(event, rect) {
    const point = event.touches ? event.touches[0] : event;
    return {
      x: point.clientX - rect.left,
      y: point.clientY - rect.top
    };
  }

  function setupLetter() {
    const opened = sessionStorage.getItem("mothersDayOpened") === "true";
    if (opened) typeLetter();
    dom.replayLetter.addEventListener("click", () => typeLetter(true));
  }

  function typeLetter(force = false) {
    if (!dom.typedLetter) return;
    if (dom.letterTimer) clearInterval(dom.letterTimer);
    dom.typedLetter.textContent = "";
    dom.typedLetter.classList.remove("is-done");

    let index = 0;
    const speed = force ? 12 : 22;
    dom.letterTimer = setInterval(() => {
      dom.typedLetter.textContent += letter[index] || "";
      index++;
      if (index >= letter.length) {
        clearInterval(dom.letterTimer);
        dom.typedLetter.classList.add("is-done");
      }
    }, prefersReducedMotion ? 1 : speed);
  }

  function buildReasonWheel() {
    reasons.forEach((reason, index) => {
      const chip = document.createElement("span");
      chip.className = "reason-chip";
      chip.style.setProperty("--angle", `${index * (360 / reasons.length)}deg`);
      chip.textContent = reason.split(" ").slice(0, 3).join(" ");
      dom.reasonWheel.appendChild(chip);
    });
  }

  function setupReasons() {
    dom.spinReasons.addEventListener("click", () => {
      const index = Math.floor(Math.random() * reasons.length);
      state.wheelRotation += 360 * 2 + index * (360 / reasons.length) + Math.random() * 25;
      dom.reasonWheel.style.transition = "transform 900ms cubic-bezier(.2,.8,.2,1)";
      dom.reasonWheel.style.transform = `rotate(${state.wheelRotation}deg)`;
      dom.reasonOutput.textContent = reasons[index];
      setTimeout(() => heartsAt(window.innerWidth / 2, window.innerHeight / 2, 8), 500);
    });
  }


  function setupCinematicSlideshow() {
    if (!dom.cinematicImage) return;
    const slideshowPhotos = featurePhotos.length ? featurePhotos : photos;

    if (dom.cinematicStrip) {
      dom.cinematicStrip.innerHTML = slideshowPhotos.map((photo, index) => `
        <button class="cinematic-thumb magnetic" data-index="${index}" type="button" aria-label="Open ${escapeHtml(photo.title)}">
          <img src="${escapeHtml(photo.thumb)}" alt="${escapeHtml(photo.title)}" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" />
        </button>
      `).join("");
      $$(".cinematic-thumb", dom.cinematicStrip).forEach((button, index) => {
        button.addEventListener("click", () => {
          stop();
          state.cinematicIndex = index;
          render(index > 0 ? 1 : -1);
        });
      });
    }

    const render = (direction = 1) => {
      const photo = slideshowPhotos[state.cinematicIndex % slideshowPhotos.length];
      const frame = dom.cinematicImage.closest(".cinematic-frame");
      frame.classList.add("is-changing");
      window.setTimeout(() => {
        dom.cinematicImage.src = photo.src;
        dom.cinematicImage.alt = photo.title;
        applyPhotoFocus(dom.cinematicImage, photo);
        dom.cinematicTitle.textContent = photo.title;
        dom.cinematicCaption.textContent = photo.caption;
        if (dom.cinematicBackdrop) {
          dom.cinematicBackdrop.style.backgroundImage = `url(${photo.src})`;
        }
        $$(".cinematic-thumb", dom.cinematicStrip || document).forEach((button, index) => {
          button.classList.toggle("is-active", index === state.cinematicIndex);
        });
        frame.classList.remove("is-changing");
        if (!prefersReducedMotion) {
          const rect = frame.getBoundingClientRect();
          spawnPetalFlare(rect.left + rect.width * 0.72, rect.top + rect.height * 0.45, 10);

          dom.cinematicImage.animate([
            { transform: `scale(1.08) translateX(${direction * 12}px)` },
            { transform: "scale(1.04) translateX(0)" }
          ], { duration: 900, easing: "cubic-bezier(.2,.8,.2,1)" });
        }
      }, 160);
    };

    const move = direction => {
      state.cinematicIndex = (state.cinematicIndex + direction + slideshowPhotos.length) % slideshowPhotos.length;
      render(direction);
    };

    function stop() {
      state.cinematicPlaying = false;
      dom.cinematicPlay.textContent = "Play slideshow";
      clearInterval(state.cinematicTimer);
    }

    const play = () => {
      if (state.cinematicPlaying) {
        stop();
        return;
      }
      state.cinematicPlaying = true;
      dom.cinematicPlay.textContent = "Pause slideshow";
      move(1);
      state.cinematicTimer = setInterval(() => move(1), prefersReducedMotion ? 5200 : 3200);
    };

    dom.cinematicPrev.addEventListener("click", () => { stop(); move(-1); });
    dom.cinematicNext.addEventListener("click", () => { stop(); move(1); });
    dom.cinematicPlay.addEventListener("click", play);
    render(1);
  }

  function buildMuseum() {
    if (!dom.museumGrid) return;
    const fragment = document.createDocumentFragment();
    museumExhibits.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "museum-exhibit";
      card.tabIndex = 0;
      card.style.setProperty("--delay", `${index * 80}ms`);
      card.innerHTML = `
        <span class="museum-exhibit__icon">${item.icon}</span>
        <span class="museum-exhibit__label">${escapeHtml(item.label)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.body)}</p>
        <div class="museum-exhibit__secret"><div><p>${escapeHtml(item.secret)}</p></div></div>
      `;
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        const mx = ((event.clientX - rect.left) / rect.width) * 100;
        const my = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", `${mx}%`);
        card.style.setProperty("--my", `${my}%`);
      });
      card.addEventListener("click", () => {
        card.classList.toggle("is-open");
        const rect = card.getBoundingClientRect();
        heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 5);
      });
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          card.click();
        }
      });
      fragment.appendChild(card);
    });
    dom.museumGrid.appendChild(fragment);
  }

  function setupInfinitySection() {
    if (!dom.infinityText) return;
    const lines = [
      "Infinite love. Infinite patience. Infinite care.",
      "No clock can measure how much Mum means.",
      "Some people make a moment special. Mum makes a whole life special.",
      "If love had a shape, it would feel endless — just like her.",
      "Not one day. Not one moment. Forever grateful, forever loved."
    ];
    let index = 0;
    dom.infinityText.textContent = lines[0];
    setInterval(() => {
      index = (index + 1) % lines.length;
      dom.infinityText.animate([
        { opacity: .2, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 500, easing: 'ease' });
      dom.infinityText.textContent = lines[index];
    }, prefersReducedMotion ? 4200 : 2600);
  }

  function buildOpenWhenCards() {
    if (!dom.openWhenGrid) return;
    const fragment = document.createDocumentFragment();
    openWhenCards.forEach((card, index) => {
      const el = document.createElement("article");
      el.className = "open-card";
      el.innerHTML = `
        <div class="open-card__inner">
          <div class="open-card__front">
            <h3>${escapeHtml(card.title)}</h3>
            <p>${escapeHtml(card.front)}</p>
            <button class="magnetic" type="button">Open card</button>
          </div>
          <div class="open-card__back">
            <h3>${escapeHtml(card.title)}</h3>
            <p>${escapeHtml(card.back)}</p>
            <button class="magnetic" type="button">Close card</button>
          </div>
        </div>
      `;
      el.style.setProperty("--delay", `${index * 70}ms`);
      el.addEventListener("click", () => {
        el.classList.toggle("is-open");
        const rect = el.getBoundingClientRect();
        heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 4);
      });
      fragment.appendChild(el);
    });
    dom.openWhenGrid.appendChild(fragment);
  }

  function buildBouquet() {
    if (!dom.bouquetActions || !dom.bouquetVase) return;
    const actions = document.createDocumentFragment();
    bouquetFlowers.forEach((flower, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "flower-choice magnetic";
      button.textContent = `${flower.emoji} ${flower.name}`;
      button.addEventListener("click", () => pickFlower(flower, index, button));
      actions.appendChild(button);
    });
    dom.bouquetActions.appendChild(actions);
  }

  function pickFlower(flower, index, button) {
    if (state.pickedFlowers.has(flower.name)) return;
    state.pickedFlowers.add(flower.name);
    button.classList.add("is-picked");

    const stem = 118 + index * 14;
    const spread = (index - (bouquetFlowers.length - 1) / 2) * 36;
    const bloom = document.createElement("span");
    bloom.className = "bouquet-flower";
    bloom.style.setProperty("--r", `${spread / 3}deg`);
    bloom.style.setProperty("--y", `${-index * 4}px`);
    bloom.style.setProperty("--stem", `${stem}px`);
    bloom.style.setProperty("--flower", flower.colour);
    bloom.innerHTML = `<span>${flower.emoji}</span>`;
    dom.bouquetVase.appendChild(bloom);
    dom.bouquetMessage.textContent = flower.message;

    const rect = dom.bouquetVase.getBoundingClientRect();
    heartsAt(rect.left + rect.width / 2, rect.top + rect.height * .35, 7);

    if (state.pickedFlowers.size === bouquetFlowers.length) {
      dom.bouquetMessage.textContent = "The bouquet is complete: a living little bunch of love, gratitude, happiness, strength, and appreciation, all blooming for you.";
      burstAt(rect.left + rect.width / 2, rect.top + rect.height * .35, 56);
    }
  }

  function buildTenThings() {
    if (!dom.thingsList) return;
    tenThings.forEach((thing, index) => {
      const item = document.createElement("li");
      item.textContent = thing;
      item.style.setProperty("--delay", `${index * 60}ms`);
      dom.thingsList.appendChild(item);
    });
  }

  function setupQuiz() {
    if (!dom.quizQuestion) return;
    const render = () => {
      const quiz = quizQuestions[state.quizIndex];
      dom.quizQuestion.textContent = quiz.question;
      dom.quizResult.textContent = "Choose an answer.";
      dom.quizOptions.innerHTML = "";
      quiz.options.forEach(option => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quiz-option magnetic";
        button.textContent = option;
        button.addEventListener("click", () => {
          $$(".quiz-option", dom.quizOptions).forEach(item => item.classList.remove("is-selected"));
          button.classList.add("is-selected");
          dom.quizResult.textContent = quiz.response;
          const rect = button.getBoundingClientRect();
          heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 5);
          setTimeout(() => {
            state.quizIndex = (state.quizIndex + 1) % quizQuestions.length;
            render();
          }, 2100);
        });
        dom.quizOptions.appendChild(button);
      });
    };
    render();
  }

  function buildBecauseLines() {
    if (!dom.becauseLines) return;
    becauseLines.forEach(line => {
      const el = document.createElement("div");
      el.className = "because-line";
      el.textContent = line;
      dom.becauseLines.appendChild(el);
    });

    if (!window.IntersectionObserver) {
      $$(".because-line", dom.becauseLines).forEach(el => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        $$(".because-line", dom.becauseLines).forEach((line, index) => {
          setTimeout(() => line.classList.add("is-visible"), index * 280);
        });
        observer.disconnect();
      });
    }, { threshold: .35 });
    observer.observe(dom.becauseLines);
  }

  function setupGiftBox() {
    if (!dom.giftBox) return;
    dom.giftBox.addEventListener("click", event => {
      const opened = dom.giftBox.classList.toggle("is-open");
      if (opened) {
        dom.giftMessage.textContent = "Surprise: Happy Mother’s Day, Mum. You are loved more than this whole website can show.";
        dom.giftMessage.classList.add("is-open");
        const rect = dom.giftBox.getBoundingClientRect();
        burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 120);
        heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);
        flowerFireworks(5);
      } else {
        dom.giftMessage.textContent = "Tap the gift box to open it.";
        dom.giftMessage.classList.remove("is-open");
      }
    });
  }



  function setupMemoryUniverse() {
    const starsWrap = $("#universeStars");
    const panel = $("#universePanel");
    const sun = $("#universeSun");
    if (!starsWrap || !panel) return;

    universeItems.forEach((item, index) => {
      const star = document.createElement("button");
      star.type = "button";
      star.className = "universe-star magnetic";
      star.style.setProperty("--x", `${item.x}%`);
      star.style.setProperty("--y", `${item.y}%`);
      star.style.animationDelay = `${index * .22}s`;
      star.textContent = item.icon;
      star.setAttribute("aria-label", item.title);
      star.addEventListener("click", () => openUniverseItem(index, star));
      starsWrap.appendChild(star);
    });

    if (sun) {
      sun.addEventListener("click", () => {
        panel.innerHTML = `
          <p class="eyebrow">Centre star</p>
          <h3>Mum, you are the centre of our universe.</h3>
          <p>Every memory orbits around the love, comfort, and strength you give our family.</p>
        `;
        const rect = sun.getBoundingClientRect();
        heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
      });
    }
  }

  function openUniverseItem(index, star) {
    const panel = $("#universePanel");
    const item = universeItems[index];
    if (!panel || !item) return;
    $$(".universe-star").forEach(el => el.classList.remove("is-active"));
    star.classList.add("is-active");
    panel.innerHTML = `
      <p class="eyebrow">${escapeHtml(item.title)}</p>
      <h3>${escapeHtml(item.title)}</h3>
      ${item.image ? `<img src="${item.image}" alt="${escapeHtml(item.title)}" style="object-position:50% 35%" />` : ""}
      <p>${escapeHtml(item.body)}</p>
    `;
    const rect = star.getBoundingClientRect();
    burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
  }

  function setupPhotoOrbit() {
    const scene = $("#photoOrbitScene");
    if (!scene) return;
    const ring = document.createElement("div");
    ring.className = "photo-orbit-ring";
    photos.forEach((photo, index) => {
      const card = document.createElement("figure");
      card.className = "photo-orbit-card";
      card.style.setProperty("--a", `${index * (360 / photos.length)}deg`);
      card.innerHTML = `<img src="${photo.thumb}" alt="${escapeHtml(photo.title)}" loading="lazy" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" /><figcaption>${escapeHtml(photo.title)}</figcaption>`;
      card.addEventListener("click", () => openLightbox(index));
      ring.appendChild(card);
    });
    scene.appendChild(ring);

    const apply = () => ring.style.setProperty("--orbit-rotation", `${state.orbitRotation}deg`);
    const move = direction => {
      state.orbitRotation += direction * (360 / photos.length);
      apply();
    };
    $("#orbitPrev")?.addEventListener("click", () => move(1));
    $("#orbitNext")?.addEventListener("click", () => move(-1));

    let dragging = false;
    let startX = 0;
    let startRotation = 0;
    scene.addEventListener("pointerdown", event => {
      dragging = true;
      startX = event.clientX;
      startRotation = state.orbitRotation;
      scene.setPointerCapture?.(event.pointerId);
    });
    scene.addEventListener("pointermove", event => {
      if (!dragging) return;
      const delta = event.clientX - startX;
      state.orbitRotation = startRotation + delta * .45;
      apply();
    });
    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      const step = 360 / photos.length;
      state.orbitRotation = Math.round(state.orbitRotation / step) * step;
      apply();
    });

    apply();
  }

  function setupMagicInkLetter() {
    const output = $("#magicInkText");
    const button = $("#replayMagicLetter");
    if (!output) return;
    const play = () => {
      clearInterval(state.magicLetterTimer);
      output.textContent = "";
      let index = 0;
      state.magicLetterTimer = setInterval(() => {
        output.textContent += magicLetter[index] || "";
        index++;
        if (index >= magicLetter.length) clearInterval(state.magicLetterTimer);
      }, prefersReducedMotion ? 1 : 26);
    };
    button?.addEventListener("click", play);
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        play();
        observer.disconnect();
      }
    }, { threshold: .45 });
    observer.observe(output.closest(".magic-letter"));
  }

  function setupHeartConstellation() {
    const nodesWrap = $("#constellationNodes");
    const svg = $("#constellationSvg");
    const message = $("#constellationMessage");
    if (!nodesWrap || !svg || !message) return;
    const points = [
      { x: 12, y: 48 }, { x: 12, y: 16 }, { x: 24, y: 34 }, { x: 36, y: 16 }, { x: 36, y: 48 },
      { x: 48, y: 16 }, { x: 48, y: 42 }, { x: 60, y: 52 }, { x: 72, y: 42 }, { x: 72, y: 16 },
      { x: 84, y: 48 }, { x: 84, y: 16 }, { x: 94, y: 34 }, { x: 99, y: 16 }, { x: 99, y: 48 }
    ];
    points.forEach((point, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "constellation-heart";
      button.style.setProperty("--x", `${point.x}%`);
      button.style.setProperty("--y", `${point.y}%`);
      button.textContent = "♡";
      button.setAttribute("aria-label", `Heart ${index + 1}`);
      button.addEventListener("click", () => lightConstellationNode(index, points));
      nodesWrap.appendChild(button);
    });
  }

  function lightConstellationNode(index, points) {
    const nodes = $$(".constellation-heart");
    const svg = $("#constellationSvg");
    const message = $("#constellationMessage");
    if (index !== state.constellationStep) {
      message.textContent = "Follow the glowing order from left to right. Try the next heart in the pattern.";
      return;
    }
    nodes[index].classList.add("is-lit");
    if (index > 0) {
      const prev = points[index - 1];
      const now = points[index];
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", prev.x);
      line.setAttribute("y1", prev.y);
      line.setAttribute("x2", now.x);
      line.setAttribute("y2", now.y);
      svg.appendChild(line);
    }
    state.constellationStep++;
    if (state.constellationStep >= points.length) {
      message.textContent = "The stars spell it out: MUM, I LOVE YOU.";
      flowerFireworks(4);
    } else {
      message.textContent = `${state.constellationStep} of ${points.length} hearts connected.`;
    }
  }

  function setupScrapbook() {
    const book = $("#scrapbookBook");
    const count = $("#scrapbookCount");
    if (!book) return;
    const render = () => {
      const page = scrapbookPages[state.scrapbookIndex];
      book.classList.add("is-flipping");
      setTimeout(() => book.classList.remove("is-flipping"), 540);
      book.innerHTML = `
        <div class="scrapbook-page">
          <p class="eyebrow">Digital scrapbook</p>
          <h3>${escapeHtml(page.title)}</h3>
          <p>${escapeHtml(page.body)}</p>
          ${page.image ? `<img src="${page.image}" alt="${escapeHtml(page.title)}" />` : ""}
        </div>
      `;
      if (count) count.textContent = `Page ${state.scrapbookIndex + 1} of ${scrapbookPages.length}`;
    };
    const move = direction => {
      state.scrapbookIndex = (state.scrapbookIndex + direction + scrapbookPages.length) % scrapbookPages.length;
      render();
    };
    $("#scrapbookPrev")?.addEventListener("click", () => move(-1));
    $("#scrapbookNext")?.addEventListener("click", () => move(1));
    render();
  }

  function setupBloomHoldReveal() {
    const button = $("#bloomHoldButton");
    const result = $("#bloomResult");
    if (!button || !result) return;
    let holding = false;
    let last = 0;
    const tick = now => {
      if (!last) last = now;
      const delta = now - last;
      last = now;
      state.bloomProgress += holding ? delta / 1500 : -delta / 900;
      state.bloomProgress = clamp(state.bloomProgress, 0, 1);
      button.style.setProperty("--bloom", `${state.bloomProgress * 360}deg`);
      if (state.bloomProgress >= 1) {
        holding = false;
        state.bloomProgress = 0;
        result.textContent = "You are the reason our home feels like home.";
        const rect = button.getBoundingClientRect();
        flowerBloom(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);
        heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 14);
        setTimeout(() => button.style.setProperty("--bloom", "0deg"), 260);
      }
      state.bloomFrame = requestAnimationFrame(tick);
    };
    button.addEventListener("pointerdown", event => {
      event.preventDefault();
      holding = true;
      last = 0;
      result.textContent = "Keep holding. The flowers are blooming...";
    });
    window.addEventListener("pointerup", () => {
      holding = false;
      if (state.bloomProgress > 0 && state.bloomProgress < 1) result.textContent = "Almost. Hold a little longer.";
    });
    state.bloomFrame = requestAnimationFrame(tick);
  }

  function setupFlowerShow() {
    const button = $("#launchFlowerShow");
    if (!button) return;
    button.addEventListener("click", () => flowerFireworks(8));
  }


  function setupMemoryRoom() {
    const scene = $("#memoryRoomScene");
    const panel = $("#memoryRoomPanel");
    if (!scene || !panel) return;

    const buttons = $$(".room-object", scene);
    const renderPanel = index => {
      const item = roomObjects[index];
      if (!item) return;
      buttons.forEach((button, buttonIndex) => button.classList.toggle("is-active", buttonIndex === index));
      panel.innerHTML = `
        <p class="eyebrow">${escapeHtml(item.eyebrow)}</p>
        <h3>${escapeHtml(item.title)}</h3>
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" style="object-position:50% 35%" />
        <p>${escapeHtml(item.body)}</p>
      `;
    };

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        renderPanel(index);
        const rect = button.getBoundingClientRect();
        heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 6);
      });
    });

    if (!prefersReducedMotion) {
      scene.addEventListener("pointermove", event => {
        const rect = scene.getBoundingClientRect();
        const px = ((event.clientX - rect.left) / rect.width - .5) * 10;
        const py = ((event.clientY - rect.top) / rect.height - .5) * -8;
        scene.style.setProperty("--room-rotate-x", `${py}deg`);
        scene.style.setProperty("--room-rotate-y", `${px}deg`);
      });
      scene.addEventListener("pointerleave", () => {
        scene.style.setProperty("--room-rotate-x", `0deg`);
        scene.style.setProperty("--room-rotate-y", `0deg`);
      });
    }

    renderPanel(0);
  }

  function setupPhotoGalaxy() {
    const wrap = $("#photoGalaxyOrbiters");
    const panel = $("#photoGalaxyPanel");
    const stage = $("#photoGalaxyStage");
    if (!wrap || !panel || !stage) return;

    wrap.innerHTML = photos.map((photo, index) => {
      const angle = (index * (360 / photos.length)).toFixed(2);
      const radius = 118 + (index % 4) * 38;
      const duration = 20 + (index % 5) * 2.5;
      const delay = -(index * 1.35);
      return `
        <button class="galaxy-photo magnetic" style="--index:${index}; --total:${photos.length}; --angle:${angle}deg; --radius:${radius}px; --duration:${duration}s; --delay:${delay}s; --focus:${escapeHtml(photo.focus || "50% 50%")};" data-index="${index}" type="button" aria-label="Open ${escapeHtml(photo.title)}">
          <img src="${escapeHtml(photo.thumb)}" alt="${escapeHtml(photo.title)}" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" />
        </button>
      `;
    }).join("");

    const buttons = $$(".galaxy-photo", wrap);

    const renderPanel = index => {
      const photo = photos[index];
      if (!photo) return;
      state.photoGalaxyIndex = index;
      buttons.forEach((button, buttonIndex) => button.classList.toggle("is-active", buttonIndex === index));
      panel.innerHTML = `
        <p class="eyebrow">Photo Galaxy</p>
        <h3>${escapeHtml(photo.title)}</h3>
        <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.title)}" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" />
        <p>${escapeHtml(photo.short)} · ${escapeHtml(photo.caption)}</p>
      `;
    };

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        renderPanel(index);
        const rect = button.getBoundingClientRect();
        burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
      });
    });

    renderPanel(0);
  }


  function setupAuroraPortal() {
    if (!dom.auroraStage || !dom.auroraCore || !dom.auroraGems || !dom.auroraPanel) return;
    const portalPhotos = (featurePhotos.length ? featurePhotos : photos).slice(0, 8);

    dom.auroraGems.innerHTML = portalPhotos.map((photo, index) => `
      <button class="aurora-gem magnetic" style="--i:${index}; --total:${portalPhotos.length}; --p:${escapeHtml(photo.focus || "50% 50%")}" type="button" aria-label="Light ${escapeHtml(photo.title)}">
        <img src="${escapeHtml(photo.thumb)}" alt="${escapeHtml(photo.title)}" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" />
      </button>
    `).join("");

    const makeParticles = () => {
      if (!dom.auroraParticles) return;
      dom.auroraParticles.innerHTML = Array.from({ length: 54 }, (_, i) => `
        <span style="--i:${i}; --x:${Math.random() * 100}%; --y:${Math.random() * 100}%; --s:${6 + Math.random() * 18}px; --d:${(Math.random() * 7).toFixed(2)}s;"></span>
      `).join("");
    };
    makeParticles();

    const renderPortal = index => {
      const photo = portalPhotos[index % portalPhotos.length];
      dom.auroraPanel.innerHTML = `
        <p class="eyebrow">Portal memory</p>
        <h3>${escapeHtml(photo.title)}</h3>
        <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.title)}" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" />
        <p>${escapeHtml(photo.short)} — ${escapeHtml(photo.caption)}</p>
      `;
      $$(".aurora-gem", dom.auroraGems).forEach((gem, gemIndex) => gem.classList.toggle("is-active", gemIndex === index));
    };

    dom.auroraCore.addEventListener("click", event => {
      dom.auroraStage.classList.toggle("is-awake");
      const x = event.clientX || window.innerWidth / 2;
      const y = event.clientY || window.innerHeight / 2;
      flowerBloom(x, y, 36);
      heartsAt(x, y, 14);
      showToast(dom.auroraStage.classList.contains("is-awake") ? "Aurora portal opened." : "Aurora portal resting.");
    });

    $$(".aurora-gem", dom.auroraGems).forEach((gem, index) => {
      gem.addEventListener("click", event => {
        dom.auroraStage.classList.add("is-awake");
        renderPortal(index);
        const rect = gem.getBoundingClientRect();
        burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 32);
      });
    });

    renderPortal(0);
  }

  function setupFlowerGarden() {
    const bed = $("#flowerBed");
    if (!bed) return;

    bed.innerHTML = gardenWords.map((word, index) => {
      const petalCount = 7 + (index % 3);
      const petals = Array.from({ length: petalCount }, (_, petalIndex) => `<i style="--petal:${petalIndex}; --petals:${petalCount}"></i>`).join("");
      return `
        <button class="garden-flower garden-flower--living magnetic" style="--i:${index}; --height:${92 + (index % 4) * 18}px; --tilt:${(index % 5) - 2}deg;" type="button" aria-label="${escapeHtml(word)} flower">
          <span class="garden-flower__stem"></span>
          <span class="garden-flower__leaf garden-flower__leaf--left"></span>
          <span class="garden-flower__leaf garden-flower__leaf--right"></span>
          <span class="garden-flower__bloom">
            ${petals}
            <strong>${escapeHtml(word)}</strong>
          </span>
          <span class="garden-flower__glow"></span>
        </button>
      `;
    }).join("");

    if (dom.gardenFireflies) {
      dom.gardenFireflies.innerHTML = Array.from({ length: 38 }, (_, i) => `<span style="--i:${i}; --x:${Math.random() * 100}%; --y:${12 + Math.random() * 76}%; --d:${(Math.random() * 8).toFixed(2)}s"></span>`).join("");
    }

    if (dom.gardenButterflies) {
      dom.gardenButterflies.innerHTML = Array.from({ length: 7 }, (_, i) => `<span class="garden-butterfly" style="--i:${i}; --y:${18 + i * 9}%"><i></i><i></i></span>`).join("");
    }

    const flowers = $$(".garden-flower", bed);
    flowers.forEach((flower, index) => {
      flower.addEventListener("click", () => {
        flower.classList.toggle("is-highlighted");
        flower.classList.add("is-dancing");
        setTimeout(() => flower.classList.remove("is-dancing"), 900);
        const label = $("strong", flower)?.textContent || "Love";
        showToast(label);
        const rect = flower.getBoundingClientRect();
        flowerBloom(rect.left + rect.width / 2, rect.top + rect.height / 3, 20 + (index % 5) * 3);
      });
    });

    const bloomAgain = () => {
      bed.classList.remove("is-blooming");
      void bed.offsetWidth;
      bed.classList.add("is-blooming");
      const card = $("#livingGardenCard");
      const rect = card?.getBoundingClientRect();
      flowerBloom((rect?.left || 0) + (rect?.width || window.innerWidth) / 2, (rect?.top || 0) + 120, 44);
      showToast("The living garden bloomed again.");
    };

    if (dom.gardenRain) dom.gardenRain.addEventListener("click", bloomAgain);

    if (window.IntersectionObserver) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            bed.classList.add("is-blooming");
            observer.disconnect();
          }
        });
      }, { threshold: .25 });
      observer.observe(bed);
    } else {
      bed.classList.add("is-blooming");
    }
  }

  function setupAwards() {
    const grid = $("#awardsGrid");
    if (!grid) return;
    awards.forEach((award, index) => {
      const card = document.createElement("article");
      card.className = "award-card";
      card.tabIndex = 0;
      card.style.setProperty("--delay", `${index * 80}ms`);
      card.innerHTML = `<div class="award-card__trophy">${award.trophy}</div><h3>${escapeHtml(award.title)}</h3><p>${escapeHtml(award.body)}</p>`;
      card.addEventListener("click", () => {
        card.classList.toggle("is-open");
        const rect = card.getBoundingClientRect();
        burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
      });
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          card.click();
        }
      });
      grid.appendChild(card);
    });
  }

  function setupSecretUnlock() {
    const progress = $("#secretProgress");
    const vault = $("#secretVault");
    if (!progress || !vault) return;
    const spots = [
      { left: "6%", top: "28%" },
      { left: "91%", top: "34%" },
      { left: "12%", top: "76%" },
      { left: "86%", top: "72%" },
      { left: "50%", top: "88%" }
    ];
    spots.forEach((spot, index) => {
      const heart = document.createElement("button");
      heart.type = "button";
      heart.className = "secret-heart";
      heart.textContent = "♡";
      heart.style.left = spot.left;
      heart.style.top = spot.top;
      heart.style.animationDelay = `${index * .35}s`;
      heart.setAttribute("aria-label", `Hidden heart ${index + 1}`);
      heart.addEventListener("click", () => {
        state.secretFound.add(index);
        heart.classList.add("is-found");
        progress.textContent = `${state.secretFound.size} of 5 secret hearts found.`;
        heartsAt(window.innerWidth * parseFloat(spot.left) / 100, window.innerHeight * parseFloat(spot.top) / 100, 6);
        if (state.secretFound.size >= 5) {
          vault.classList.add("is-unlocked");
          vault.innerHTML = `<span>💖</span><h3>The secret message is unlocked</h3><p>Mum, the message saved just for you is this: even if I do not say it enough, I notice everything you do, and I love you more than words can explain.</p>`;
          flowerFireworks(6);
        }
      });
      document.body.appendChild(heart);
    });
  }

  function flowerFireworks(rounds = 5) {
    if (state.motionPaused) return;
    for (let i = 0; i < rounds; i++) {
      setTimeout(() => {
        const x = window.innerWidth * (.18 + Math.random() * .64);
        const y = window.innerHeight * (.18 + Math.random() * .38);
        flowerBloom(x, y, 26 + Math.floor(Math.random() * 18));
      }, i * 280);
    }
  }

  function flowerBloom(x, y, count = 28) {
    const flowers = ["✿", "❀", "✦", "♡", "✧"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.className = "flower-burst";
      piece.textContent = flowers[Math.floor(Math.random() * flowers.length)];
      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 220;
      piece.style.setProperty("--x", `${x}px`);
      piece.style.setProperty("--y", `${y}px`);
      piece.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
      piece.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
      piece.style.setProperty("--r", `${Math.random() * 520 - 260}deg`);
      piece.style.setProperty("--duration", `${900 + Math.random() * 900}ms`);
      piece.style.color = ["#ff4f87", "#ffd589", "#8769ff", "#62d6ff", "#ffffff"][Math.floor(Math.random() * 5)];
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 1900);
    }
  }

  function setupPhotoPrismBlast() {
    if (!dom.photoPrism || !dom.prismScene) return;

    const prismIndexes = [11, 9, 8, 7, 3, 2].filter(index => photos[index]);
    let rotationY = 0;
    let tiltX = -14;
    let tiltY = 0;
    let pointerTiltX = 0;
    let pointerTiltY = 0;
    let boost = 0;
    let glow = 0;
    let lastTime = performance.now();
    let rafId = 0;

    dom.photoPrism.innerHTML = prismIndexes.map((index, faceIndex) => {
      const photo = photos[index];
      return `
        <button class="photo-prism__face photo-prism__face--side" style="--i:${faceIndex}" data-index="${index}" type="button" aria-label="Open ${escapeHtml(photo.title)}">
          <img class="photo-prism__image" src="${escapeHtml(photo.thumb || photo.src)}" alt="${escapeHtml(photo.title)}" loading="lazy" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" />
          <span class="photo-prism__sheen"></span>
          <span class="photo-prism__edge"></span>
          <span class="photo-prism__glint"></span>
        </button>`;
    }).join("") + '<div class="photo-prism__cap photo-prism__cap--top"></div><div class="photo-prism__cap photo-prism__cap--bottom"></div>';

    $$(".photo-prism__face", dom.photoPrism).forEach(face => {
      face.addEventListener("click", event => {
        const index = Number(face.dataset.index || 0);
        const rect = face.getBoundingClientRect();
        burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
        heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
        openLightbox(index);
        event.stopPropagation();
      });
    });

    const spawnShards = () => {
      if (!dom.prismShards) return;
      const total = 12;
      dom.prismShards.innerHTML = Array.from({ length: total }, (_, i) => {
        const photo = photos[(prismIndexes[i % prismIndexes.length] + i) % photos.length];
        const angle = (Math.PI * 2 * i) / total + Math.random() * 0.4;
        const distance = 150 + Math.random() * 230;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance + (Math.random() * 120 - 60);
        const rotation = `${Math.random() * 120 - 60}deg`;
        const delay = `${i * 22}ms`;
        return `<span class="prism-shard" style="--x:${x.toFixed(1)}px; --y:${y.toFixed(1)}px; --r:${rotation}; --delay:${delay}"><img src="${escapeHtml(photo.thumb || photo.src)}" alt="" loading="lazy" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" /></span>`;
      }).join("");
      setTimeout(() => { if (dom.prismShards) dom.prismShards.innerHTML = ""; }, 1800);
    };

    const triggerBlast = () => {
      const rect = dom.prismScene.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height * 0.56;
      boost = 7.4;
      glow = 1;
      dom.prismScene.classList.add("is-blasting");
      burstAt(x, y, 86);
      heartsAt(x, y, 22);
      flowerFireworks(2);
      spawnShards();
      clearTimeout(triggerBlast.timer);
      triggerBlast.timer = setTimeout(() => dom.prismScene.classList.remove("is-blasting"), 1100);
    };

    dom.prismBlastButton?.addEventListener("click", event => {
      triggerBlast();
      event.stopPropagation();
    });

    dom.prismScene.addEventListener("pointermove", event => {
      const rect = dom.prismScene.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      pointerTiltY = x * 10;
      pointerTiltX = -14 + y * -8;
    }, { passive: true });

    dom.prismScene.addEventListener("pointerleave", () => {
      pointerTiltX = -14;
      pointerTiltY = 0;
    }, { passive: true });

    dom.prismScene.addEventListener("click", event => {
      if (event.target.closest('.photo-prism__face') || event.target.closest('.prism-trigger')) return;
      triggerBlast();
    });

    if (!prefersReducedMotion) {
      setInterval(() => {
        if (state.motionPaused) return;
        triggerBlast();
      }, 9200);
    }

    const animate = now => {
      const delta = Math.min((now - lastTime) / 16.6667, 2);
      lastTime = now;
      if (!state.motionPaused) {
        rotationY += (0.14 + boost) * delta;
        boost *= Math.pow(0.9, delta);
        glow *= Math.pow(0.92, delta);
      }
      tiltX = lerp(tiltX, pointerTiltX, 0.08);
      tiltY = lerp(tiltY, pointerTiltY, 0.08);
      const wobble = Math.sin(now * 0.0013) * 1.4;
      const lift = Math.sin(now * 0.0019) * 10;
      dom.photoPrism.style.transform = `translate3d(-50%, calc(-50% + ${lift}px), 0) rotateX(${tiltX + wobble}deg) rotateY(${rotationY}deg) rotateZ(${Math.sin(now * 0.0008) * 1.1}deg) scale(${1 + glow * 0.04})`;
      dom.photoPrism.style.filter = `drop-shadow(0 22px 38px rgba(0,0,0,0.48)) drop-shadow(0 0 ${28 + glow * 40}px rgba(255, 149, 196, ${0.18 + glow * 0.42}))`;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    window.addEventListener("beforeunload", () => cancelAnimationFrame(rafId), { once: true });
  }


  function setupMemoryConstellationBlast() {
    if (!dom.memoryConstellationStage || !dom.memoryConstellationCloud || !dom.memoryConstellationSvg) return;

    const picks = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 11].filter(index => photos[index]);
    dom.memoryConstellationCloud.innerHTML = picks.map((index, i) => {
      const photo = photos[index];
      return `
        <button class="constellation-memory-node" data-index="${index}" data-order="${i}" type="button" aria-label="Open ${escapeHtml(photo.title)}">
          <span class="constellation-memory-node__halo"></span>
          <span class="constellation-memory-node__ring"></span>
          <span class="constellation-memory-node__card"><img src="${escapeHtml(photo.thumb || photo.src)}" alt="${escapeHtml(photo.title)}" loading="lazy" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" /></span>
        </button>`;
    }).join("");

    if (dom.memoryConstellationStars) {
      dom.memoryConstellationStars.innerHTML = Array.from({ length: 42 }, (_, i) => {
        const left = 6 + (i * 17.7) % 88;
        const top = 8 + (i * 11.3) % 72;
        return `<span style="left:${left}%; top:${top}%; --d:${i};"></span>`;
      }).join("");
    }

    const nodeEls = $$(".constellation-memory-node", dom.memoryConstellationCloud);
    const svgNS = "http://www.w3.org/2000/svg";
    const lines = [];
    dom.memoryConstellationSvg.setAttribute("viewBox", "0 0 100 100");
    dom.memoryConstellationSvg.innerHTML = "";
    for (let i = 0; i < nodeEls.length; i += 1) {
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", "50");
      line.setAttribute("y1", "50");
      line.setAttribute("x2", "50");
      line.setAttribute("y2", "50");
      line.style.opacity = "0";
      dom.memoryConstellationSvg.appendChild(line);
      lines.push(line);
    }

    nodeEls.forEach(node => {
      node.addEventListener("click", event => {
        const rect = node.getBoundingClientRect();
        burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
        heartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
        openLightbox(Number(node.dataset.index || 0));
        event.stopPropagation();
      });
    });

    let rect = dom.memoryConstellationStage.getBoundingClientRect();
    let morph = 0;
    let morphTarget = 0;
    let blast = 0;
    let timeStart = performance.now();
    let last = performance.now();
    let entered = false;
    let rafId = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const orbitConfig = [
      { count: 5, rx: 0.22, ry: 0.15, speed: 0.00055, size: 0.90 },
      { count: 4, rx: 0.34, ry: 0.24, speed: -0.00036, size: 0.84 },
      { count: 3, rx: 0.46, ry: 0.32, speed: 0.00028, size: 0.80 }
    ];

    function heartTarget(index, total, beat = 1) {
      const t = Math.PI - (Math.PI * 2 * index) / total;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const scale = Math.min(rect.width, rect.height) * 0.0152 * beat;
      return { x: x * scale, y: -y * scale * 0.82 };
    }

    const trigger = () => {
      morphTarget = 1;
      blast = 1;
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height * 0.52;
      dom.memoryConstellationStage.classList.add("is-activated", "is-bursting");
      burstAt(centerX, centerY, 90);
      heartsAt(centerX, centerY, 24);
      flowerFireworks(2);
      clearTimeout(trigger.timer);
      trigger.timer = setTimeout(() => dom.memoryConstellationStage.classList.remove("is-bursting"), 1200);
    };

    const releaseToOrbit = () => { morphTarget = 0; };

    dom.memoryConstellationTrigger?.addEventListener("click", event => {
      trigger();
      event.stopPropagation();
    });
    dom.memoryConstellationStage.addEventListener("click", event => {
      if (event.target.closest('.constellation-memory-node') || event.target.closest('.memory-constellation-trigger')) return;
      trigger();
    });

    dom.memoryConstellationStage.addEventListener("pointermove", event => {
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      pointer.tx = x;
      pointer.ty = y;
    }, { passive: true });
    dom.memoryConstellationStage.addEventListener("pointerleave", () => {
      pointer.tx = 0;
      pointer.ty = 0;
    }, { passive: true });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entered) {
          entered = true;
          setTimeout(trigger, 420);
          if (!prefersReducedMotion) setTimeout(releaseToOrbit, 4800);
        }
      });
    }, { threshold: 0.4 });
    observer.observe(dom.memoryConstellationStage);

    window.addEventListener("resize", () => {
      rect = dom.memoryConstellationStage.getBoundingClientRect();
    });

    const animate = now => {
      const elapsed = now - timeStart;
      const dt = Math.min((now - last) / 16.6667, 2);
      last = now;
      pointer.x = lerp(pointer.x, pointer.tx, 0.08);
      pointer.y = lerp(pointer.y, pointer.ty, 0.08);
      morph = lerp(morph, morphTarget, prefersReducedMotion ? 0.14 : 0.07);
      blast *= Math.pow(0.92, dt);
      const beat = 1 + 0.06 * Math.sin(elapsed * 0.0048) * morph;

      nodeEls.forEach((node, i) => {
        const ringIndex = i < 5 ? 0 : i < 9 ? 1 : 2;
        const config = orbitConfig[ringIndex];
        const localIndex = ringIndex === 0 ? i : ringIndex === 1 ? i - 5 : i - 9;
        const theta = elapsed * config.speed + localIndex * ((Math.PI * 2) / config.count) + ringIndex * 0.65;
        const bx = Math.cos(theta) * rect.width * config.rx + pointer.x * (26 + ringIndex * 12);
        const by = Math.sin(theta) * rect.height * config.ry + pointer.y * (18 + ringIndex * 9);
        const depth = (Math.sin(theta) + 1) / 2;
        const baseScale = config.size + depth * 0.25;

        const target = heartTarget(i, nodeEls.length, beat);
        const x = lerp(bx, target.x, morph);
        const y = lerp(by, target.y, morph);
        const scale = lerp(baseScale, 1.02 + (i % 3) * 0.03, morph) + blast * 0.06;
        const rotation = lerp(Math.cos(theta) * 5, Math.sin(theta * 1.2) * 2.5, morph);
        node.style.transform = `translate(${rect.width / 2 + x}px, ${rect.height / 2 + y}px) translate(-50%, -50%) scale(${scale}) rotate(${rotation}deg)`;
        node.style.zIndex = `${10 + Math.round(depth * 30)}`;
        node.style.opacity = `${lerp(0.6 + depth * 0.4, 0.98, morph)}`;

        const nextTarget = heartTarget((i + 1) % nodeEls.length, nodeEls.length, beat);
        const nextRingIndex = (i + 1) < 5 ? 0 : (i + 1) < 9 ? 1 : 2;
        const nextCfg = orbitConfig[nextRingIndex];
        const nextLocal = nextRingIndex === 0 ? (i + 1) : nextRingIndex === 1 ? (i + 1) - 5 : (i + 1) - 9;
        const nextTheta = elapsed * nextCfg.speed + nextLocal * ((Math.PI * 2) / nextCfg.count) + nextRingIndex * 0.65;
        const nbx = Math.cos(nextTheta) * rect.width * nextCfg.rx + pointer.x * (26 + nextRingIndex * 12);
        const nby = Math.sin(nextTheta) * rect.height * nextCfg.ry + pointer.y * (18 + nextRingIndex * 9);
        const nx = lerp(nbx, nextTarget.x, morph);
        const ny = lerp(nby, nextTarget.y, morph);
        const line = lines[i];
        if (line) {
          line.setAttribute('x1', `${50 + (x / rect.width) * 100}`);
          line.setAttribute('y1', `${50 + (y / rect.height) * 100}`);
          line.setAttribute('x2', `${50 + (nx / rect.width) * 100}`);
          line.setAttribute('y2', `${50 + (ny / rect.height) * 100}`);
          line.style.opacity = `${morph * 0.78}`;
        }
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    window.addEventListener("beforeunload", () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    }, { once: true });
  }


  function setupFinaleSky() {
    if (!dom.finaleFloats) return;
    const floats = (featurePhotos.length ? featurePhotos : photos).slice(0, 6);
    dom.finaleFloats.innerHTML = floats.map((photo, index) => `
      <figure class="finale-float" style="--i:${index}; --p:${escapeHtml(photo.focus || "50% 50%")};">
        <img src="${escapeHtml(photo.thumb)}" alt="${escapeHtml(photo.title)}" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" />
      </figure>
    `).join("");
  }


  function setupCelestialFinalSky() {
    if (dom.celestialStars) {
      dom.celestialStars.innerHTML = Array.from({ length: 96 }, (_, index) => `
        <span style="--i:${index}; --x:${Math.random() * 100}%; --y:${Math.random() * 100}%; --s:${2 + Math.random() * 4}px; --d:${(Math.random() * 6).toFixed(2)}s"></span>
      `).join("");
    }

    if (dom.celestialConstellation) {
      const constellationPhotos = (featurePhotos.length ? featurePhotos : photos).slice(0, 5);
      dom.celestialConstellation.innerHTML = constellationPhotos.map((photo, index) => `
        <span class="celestial-node" style="--i:${index}; --x:${14 + index * 18}%; --y:${index % 2 ? 34 : 22}%">
          <img src="${escapeHtml(photo.thumb)}" alt="${escapeHtml(photo.title)}" style="object-position:${escapeHtml(photo.focus || "50% 50%")}" />
        </span>
      `).join("") + `<svg viewBox="0 0 100 60" aria-hidden="true"><path d="M14 22 L32 34 L50 22 L68 34 L86 22" /></svg>`;
    }
  }

  function spawnPetalFlare(x, y, count = 12) {
    if (state.motionPaused) return;
    const symbols = ["✿", "❀", "✦", "♡"];
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("span");
      petal.className = "petal-burst";
      petal.textContent = symbols[i % symbols.length];
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
      const distance = 44 + Math.random() * 140;
      petal.style.left = `${x}px`;
      petal.style.top = `${y}px`;
      petal.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
      petal.style.setProperty("--y", `${Math.sin(angle) * distance - 20}px`);
      petal.style.setProperty("--r", `${Math.random() * 120 - 60}deg`);
      petal.style.setProperty("--float", `${900 + Math.random() * 700}ms`);
      document.body.appendChild(petal);
      setTimeout(() => petal.remove(), 1800);
    }
  }

  function setupButterflyTrail() {
    const spawn = throttle((x, y) => {
      if (state.motionPaused) return;
      const wing = document.createElement("span");
      wing.className = "pointer-butterfly";
      wing.style.left = `${x}px`;
      wing.style.top = `${y}px`;
      wing.style.setProperty("--dx", `${(Math.random() * 70 - 35).toFixed(1)}px`);
      wing.style.setProperty("--dy", `${(-30 - Math.random() * 55).toFixed(1)}px`);
      wing.style.setProperty("--dr", `${(Math.random() * 60 - 30).toFixed(1)}deg`);
      document.body.appendChild(wing);
      setTimeout(() => wing.remove(), 1350);
    }, prefersReducedMotion ? 220 : 90);

    window.addEventListener("pointermove", event => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") spawn(event.clientX, event.clientY);
    }, { passive: true });
    window.addEventListener("touchmove", event => {
      const touch = event.touches[0];
      if (touch) spawn(touch.clientX, touch.clientY);
    }, { passive: true });
  }

  function setupMomOrbitTrails() {
    if (!dom.momOrbitTrails) return;
    dom.momOrbitTrails.innerHTML = Array.from({ length: 16 }, (_, i) => `<span class="mom-orbit-trail" style="--i:${i}; --delay:${(i * 0.24).toFixed(2)}s"></span>`).join("");
  }

  function setupPhotoPetalTransitions() {
    if (dom.timelineButtons) {
      dom.timelineButtons.addEventListener("click", event => {
        const button = event.target.closest(".timeline-button");
        if (!button) return;
        const rect = button.getBoundingClientRect();
        spawnPetalFlare(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
      });
    }
    if (dom.cinematicPrev) {
      [dom.cinematicPrev, dom.cinematicNext].forEach(button => {
        button?.addEventListener("click", () => {
          const rect = dom.cinematicStage.getBoundingClientRect();
          spawnPetalFlare(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
        });
      });
    }
  }

  function setupConfettiButtons() {
    dom.burstLove.addEventListener("click", event => {
      burstAt(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2, 55);
      heartsAt(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2, 16);
      showToast("Love sent to Mum.");
    });

    if (!dom.finalConfetti) return;
    dom.finalConfetti.addEventListener("click", event => {
      const x = event.clientX || window.innerWidth / 2;
      const y = event.clientY || window.innerHeight / 2;
      burstAt(x, y, 120);
      heartsAt(x, y, 32);
      flowerFireworks(9);
      showToast("Happy Mother’s Day.");
    });
  }

  function setupKeyboardShortcuts() {
    window.addEventListener("keydown", event => {
      if (dom.lightbox.open) {
        if (event.key === "ArrowRight") moveLightbox(1);
        if (event.key === "ArrowLeft") moveLightbox(-1);
        if (event.key === "Escape") closeLightbox();
      }
    });
  }

  function setupPetalCanvas() {
    const canvas = $("#petalCanvas");
    const ctx = canvas.getContext("2d");
    const petals = [];
    const petalCount = prefersReducedMotion ? 10 : 46;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createPetal = resetY => ({
      x: Math.random() * width,
      y: resetY ? -20 - Math.random() * height : Math.random() * height,
      size: 6 + Math.random() * 14,
      speed: .28 + Math.random() * .9,
      drift: -0.4 + Math.random() * .8,
      spin: Math.random() * Math.PI * 2,
      spinSpeed: -0.02 + Math.random() * .04,
      alpha: .18 + Math.random() * .35,
      hue: Math.random() > .55 ? "255, 79, 135" : "232, 171, 83"
    });

    const drawPetal = petal => {
      ctx.save();
      ctx.translate(petal.x, petal.y);
      ctx.rotate(petal.spin);
      ctx.globalAlpha = petal.alpha;
      ctx.fillStyle = `rgba(${petal.hue}, .75)`;
      ctx.beginPath();
      ctx.ellipse(0, 0, petal.size * .45, petal.size, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const update = () => {
      ctx.clearRect(0, 0, width, height);
      for (const petal of petals) {
        petal.y += state.motionPaused ? 0 : petal.speed;
        petal.x += state.motionPaused ? 0 : petal.drift + Math.sin(petal.y * .01) * .2;
        petal.spin += state.motionPaused ? 0 : petal.spinSpeed;
        if (petal.y > height + 30 || petal.x < -40 || petal.x > width + 40) {
          Object.assign(petal, createPetal(true));
        }
        drawPetal(petal);
      }
      requestAnimationFrame(update);
    };

    resize();
    for (let i = 0; i < petalCount; i++) petals.push(createPetal(false));
    update();
    window.addEventListener("resize", debounce(resize, 150));
  }



  function setupPremiumScrollEffects() {
    if (prefersReducedMotion) return;
    const root = document.documentElement;
    const stack = $("#photoStack");
    let ticking = false;

    const update = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const ratio = clamp(window.scrollY / maxScroll, 0, 1);
      root.style.setProperty("--hero-drift", `${Math.round(window.scrollY * 0.035)}px`);
      root.style.setProperty("--ambient-x", `${Math.round((ratio - .5) * 34)}px`);
      root.style.setProperty("--ambient-y", `${Math.round((ratio - .5) * -26)}px`);
      if (stack) stack.style.setProperty("--stack-drift", `${Math.round(window.scrollY * -0.012)}px`);
      ticking = false;
    };

    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
  }

  function setupSectionMood() {
    const sections = $$("[data-section]");
    if (!sections.length || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) document.documentElement.dataset.mood = visible.target.dataset.section || "hero";
    }, { threshold: [.28, .45, .62], rootMargin: "-18% 0px -45% 0px" });

    sections.forEach(section => observer.observe(section));
  }

  function setupFloatingSparkles() {
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion) return;
    let lastSparkle = 0;

    window.addEventListener("pointermove", event => {
      const now = performance.now();
      if (state.motionPaused || now - lastSparkle < 90 || Math.random() > .34) return;
      lastSparkle = now;
      const sparkle = document.createElement("span");
      sparkle.className = "cursor-spark";
      sparkle.style.left = `${event.clientX}px`;
      sparkle.style.top = `${event.clientY}px`;
      sparkle.style.setProperty("--sx", `${(Math.random() - .5) * 70}px`);
      sparkle.style.setProperty("--sy", `${-22 - Math.random() * 58}px`);
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 900);
    }, { passive: true });
  }

  function setupPhotoStackAutoplay() {
    const stack = $("#photoStack");
    if (!stack) return;
    const cards = $$(".stack-card", stack);
    if (!cards.length) return;

    const layouts = [
      { shift: "0px", rotate: "-5deg", scale: "1", z: 7 },
      { shift: "24px", rotate: "4deg", scale: ".955", z: 6 },
      { shift: "50px", rotate: "-1deg", scale: ".91", z: 5 }
    ];
    let active = 0;
    let hovering = false;

    const apply = () => {
      cards.forEach((card, index) => {
        const position = (index - active + cards.length) % cards.length;
        const layout = layouts[position] || layouts.at(-1);
        card.style.setProperty("--card-shift", layout.shift);
        card.style.setProperty("--card-rotate", layout.rotate);
        card.style.setProperty("--card-scale", layout.scale);
        card.style.setProperty("--card-z", String(layout.z));
        card.classList.toggle("is-active", position === 0);
      });
    };

    apply();
    stack.addEventListener("pointerenter", () => hovering = true);
    stack.addEventListener("pointerleave", () => hovering = false);
    stack.addEventListener("click", () => {
      active = (active + 1) % cards.length;
      apply();
    });

    if (!prefersReducedMotion) {
      setInterval(() => {
        if (hovering || state.motionPaused) return;
        active = (active + 1) % cards.length;
        apply();
      }, 3600);
    }
  }

  function setupGallerySpotlight() {
    dom.galleryGrid.addEventListener("pointermove", event => {
      const item = event.target.closest(".gallery-item");
      if (!item) return;
      const rect = item.getBoundingClientRect();
      item.style.setProperty("--gx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      item.style.setProperty("--gy", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    }, { passive: true });
  }

  function burstAt(x, y, count = 40) {
    if (state.motionPaused) return;
    const colours = ["#ff4f87", "#ff7ba7", "#ffd589", "#8769ff", "#62d6ff", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 260;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance + 120;
      piece.style.left = `${x}px`;
      piece.style.top = `${y}px`;
      piece.style.background = colours[Math.floor(Math.random() * colours.length)];
      piece.style.setProperty("--x", `${tx}px`);
      piece.style.setProperty("--y", `${ty}px`);
      piece.style.setProperty("--r", `${Math.random() * 760 - 380}deg`);
      piece.style.setProperty("--fall", `${900 + Math.random() * 900}ms`);
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 1900);
    }
  }

  function heartsAt(x, y, count = 8) {
    if (state.motionPaused) return;
    for (let i = 0; i < count; i++) {
      const heart = document.createElement("span");
      heart.className = "heart-pop";
      heart.textContent = Math.random() > .25 ? "♡" : "✦";
      const angle = -Math.PI / 2 + (Math.random() - .5) * Math.PI;
      const distance = 70 + Math.random() * 160;
      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;
      heart.style.fontSize = `${18 + Math.random() * 24}px`;
      heart.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
      heart.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
      heart.style.setProperty("--r", `${Math.random() * 80 - 40}deg`);
      heart.style.setProperty("--float", `${900 + Math.random() * 900}ms`);
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1900);
    }
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add("is-visible");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => dom.toast.classList.remove("is-visible"), 1900);
  }

  function handleResize() {
    $$(".stack-card").forEach(card => card.style.transform = "");
  }

  function debounce(fn, delay) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  function throttle(fn, delay) {
    let waiting = false;
    return (...args) => {
      if (waiting) return;
      waiting = true;
      fn(...args);
      setTimeout(() => waiting = false, delay);
    };
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

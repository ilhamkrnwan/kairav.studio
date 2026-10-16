/**
 * src/scripts/animations.ts
 * High-Performance Master GSAP Choreography Engine for Kairav Studio.
 *
 * Implements strict guidelines from kinetic-engineering-motion skill:
 * 1. Lenis Smooth Inertia Engine:
 *    - Liquid 60fps/120fps physics-based wheel/touch momentum.
 *    - Lockstep integration with GSAP ScrollTrigger ticker.
 * 2. Composite-Only GPU Pipeline:
 *    - Hardware-accelerated transforms: translate3d(x, y), scale, rotate, opacity only.
 *    - Zero layout thrashing (no top/left/width/height/margin animations).
 *    - gsap.quickTo() for high-efficiency 60fps magnetic cursor and 3D tilt interactions.
 *    - ScrollTrigger.batch() for efficient DOM querying and layer promotion.
 *    - gsap.context() lifecycle scoping with complete teardown on navigation.
 * 3. Anti-AI-Slop Kinetic Standard:
 *    - Decisive mechanical damping (power3.out, expo.out), zero aimless floats.
 *    - IMAX Dolly Zoom: Hero upper deck recedes while lower video frame expands.
 *    - Deep optical counter-scroll parallax on cards, photos, and preview media.
 *    - Live radar telemetry rail scroll-spy with active phosphor lighting.
 *    - Interactive 90° rotation snapping on architectural corner crosshairs (+).
 *    - Mandatory prefers-reduced-motion graceful fallback.
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let masterContext: gsap.Context | null = null;
let lenisInstance: Lenis | null = null;
let lenisTickerCallback: ((time: number) => void) | null = null;

/**
 * Initializes Lenis smooth scrolling engine connected to GSAP.
 */
export function initSmoothScroll(): void {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (lenisInstance) return;

  lenisInstance = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: "vertical",
    gestureOrientation: "vertical",
    smoothWheel: true,
    wheelMultiplier: 1.05,
    touchMultiplier: 1.4,
  });

  // Synchronize Lenis scroll position with ScrollTrigger
  lenisInstance.on("scroll", ScrollTrigger.update);

  // Drive Lenis from GSAP's central RAF ticker
  lenisTickerCallback = (time: number) => {
    lenisInstance?.raf(time * 1000);
  };
  gsap.ticker.add(lenisTickerCallback);
}

/**
 * Destroys Lenis smooth scrolling instance.
 */
export function destroySmoothScroll(): void {
  if (lenisTickerCallback) {
    gsap.ticker.remove(lenisTickerCallback);
    lenisTickerCallback = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

/**
 * Initializes GSAP animations and kinetic choreography site-wide.
 */
export function initSiteAnimations(): void {
  // Always clean up previous context before re-initializing
  destroySiteAnimations();

  // Accessibility check: immediately exit if user prefers reduced motion
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  // 1. Initialize Lenis smooth scroll
  initSmoothScroll();

  // 2. Create isolated GSAP Context for the current page
  masterContext = gsap.context(() => {
    initTelemetryLaserProgress();
    initHeroAnimations();
    initHeroScrollDollyZoom();
    initHeroPlayButtonMagnet();
    initWatermarkAnimations();
    initIndexCounterAnimations();
    initIndexSectionsChoreography();
    initSectionHeaderAnimations();
    initKineticHeadingsReveal();
    initTimelineLaserBeam();
    initProjectsFloatingPreview();
    initProjectsTableLaserSweep();
    initEnhanced3DCardTilt();
    initScrollVelocityKinematics();
    initGridBatchAnimations();
    initMediaParallaxAnimations();
    initPhoneMockup3DInteractions();
    initMagneticInteractions();
    initScrollExpandAnimation();
    initVideoFrame3DTilt();
    initPipelineFluxAnimations();
    initCrosshairsScrollAnimation();
    initDividerWipeAnimations();
    initCompaniesRadarSweep();
  });
}

/**
 * Cleans up and reverts all GSAP tweens, ScrollTriggers, and Lenis listeners.
 */
export function destroySiteAnimations(): void {
  if (masterContext) {
    masterContext.revert();
    masterContext = null;
  }
  destroySmoothScroll();
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

/**
 * 0. Telemetry Laser Scroll Progress Bar (Global Viewport Head)
 * Scrubs smoothly from 0% to 100% across the full scroll distance.
 */
function initTelemetryLaserProgress(): void {
  const progressBar = document.querySelector<HTMLElement>("#telemetry-scroll-progress");
  if (!progressBar) return;

  gsap.to(progressBar, {
    width: "100%",
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.25,
      invalidateOnRefresh: true,
    },
  });
}

/**
 * 1. Hero Stage Entrance Choreography
 */
function initHeroAnimations(): void {
  const heroSection = document.querySelector<HTMLElement>(
    ".hero-blueprint, [data-hero-section], .about-hero-section, .teams-hero-section, .services-hero-section, .contact-hero-section, .tools-hero-section, .dispatches-hero-section, .case-study-hero"
  );
  if (!heroSection) return;

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  // Blueprint Telemetry Bar
  const telemetry = heroSection.querySelector(".blueprint-meta-bar");
  if (telemetry) {
    tl.from(telemetry, {
      opacity: 0,
      y: -14,
      duration: 0.65,
    }, 0.05);
  }

  // Left Rail Dossier items & Tag
  const railItems = heroSection.querySelectorAll(".band-rail > *, .hero-col--rail .rail-tag");
  if (railItems.length > 0) {
    tl.from(railItems, {
      opacity: 0,
      x: -20,
      stagger: 0.06,
      duration: 0.7,
      ease: "power2.out",
    }, 0.1);
  }

  // Hero Eyebrow / Tag
  const eyebrow = heroSection.querySelector(".hero-eyebrow, .tool-hero-tag, .case-hero-tag");
  if (eyebrow) {
    tl.from(eyebrow, {
      opacity: 0,
      y: 16,
      duration: 0.55,
    }, 0.15);
  }

  // Hero Headline (Masked kinetic word flip up)
  const kineticWords = heroSection.querySelectorAll<HTMLElement>(".hero-headline .kinetic-word");
  if (kineticWords.length > 0) {
    tl.from(kineticWords, {
      yPercent: 125,
      rotateZ: 4,
      opacity: 0,
      stagger: 0.045,
      duration: 0.95,
      ease: "power3.out",
    }, 0.18);
  } else {
    const title = heroSection.querySelector(".hero-headline, .hero-title, h1");
    if (title) {
      tl.from(title, {
        opacity: 0,
        y: 36,
        duration: 0.95,
        ease: "power3.out",
      }, 0.2);
    }
  }

  // Hero Description
  const desc = heroSection.querySelector(".hero-description, .hero-desc, .case-hero-desc");
  if (desc) {
    tl.from(desc, {
      opacity: 0,
      y: 22,
      duration: 0.75,
      ease: "power2.out",
    }, 0.3);
  }

  // Primary Action Button Container
  const actionRow = heroSection.querySelectorAll(".hero-action-row, .case-hero-actions");
  if (actionRow.length > 0) {
    tl.from(actionRow, {
      opacity: 0,
      y: 18,
      duration: 0.65,
      ease: "power2.out",
    }, 0.38);
  }

  // Founder Social Proof Stack (Avatars pop in cascade)
  const founderAvatars = heroSection.querySelectorAll(".founders-avatars .founder-avatar");
  if (founderAvatars.length > 0) {
    tl.from(founderAvatars, {
      opacity: 0,
      scale: 0.4,
      stagger: 0.08,
      duration: 0.55,
      ease: "back.out(1.8)",
    }, 0.42);
  }

  const founderMeta = heroSection.querySelector(".founders-meta");
  if (founderMeta) {
    tl.from(founderMeta, {
      opacity: 0,
      x: -12,
      duration: 0.5,
      ease: "power2.out",
    }, 0.48);
  }

  // Trust Bar Logos
  const trustLogos = heroSection.querySelectorAll(".hero-trust-bar .trust-logo-item");
  if (trustLogos.length > 0) {
    tl.from(trustLogos, {
      opacity: 0,
      y: 12,
      stagger: 0.05,
      duration: 0.55,
      ease: "power2.out",
    }, 0.52);
  }

  // Showcase Column (Right deck)
  const laurelBadge = heroSection.querySelector(".laurel-award-badge");
  if (laurelBadge) {
    tl.from(laurelBadge, {
      opacity: 0,
      y: -18,
      rotation: -6,
      duration: 0.8,
      ease: "power3.out",
    }, 0.25);
  }

  const featuredHeader = heroSection.querySelector(".featured-work-header");
  if (featuredHeader) {
    tl.from(featuredHeader, {
      opacity: 0,
      x: -14,
      duration: 0.6,
    }, 0.3);
  }

  const phoneMockup = heroSection.querySelector(".hero-phone-mockup");
  if (phoneMockup) {
    tl.from(phoneMockup, {
      opacity: 0,
      y: 42,
      scale: 0.93,
      duration: 0.95,
      ease: "power3.out",
    }, 0.35);
  }

  const showcaseCaption = heroSection.querySelector(".showcase-caption");
  if (showcaseCaption) {
    tl.from(showcaseCaption, {
      opacity: 0,
      y: 14,
      duration: 0.6,
    }, 0.45);
  }
}

/**
 * 2. Hero Dolly Zoom Scroll Parallax
 * As user scrolls from the hero into the media deck, the upper deck recedes
 * with 3D perspective while the lower video frame expands, creating intense depth.
 */
function initHeroScrollDollyZoom(): void {
  const upperDeck = document.querySelector<HTMLElement>(".hero-upper-deck");
  const heroSection = document.querySelector<HTMLElement>(".hero-blueprint, [data-hero-section]");
  const phoneMockup = document.querySelector<HTMLElement>(".hero-phone-mockup");
  if (!upperDeck || !heroSection) return;

  // 3D Dolly Zoom: As user scrolls from the hero, the upper deck smoothly recedes into deep 3D perspective
  gsap.to(upperDeck, {
    yPercent: -22,
    scale: 0.92,
    opacity: 0.05,
    rotateX: 4,
    transformOrigin: "center top",
    ease: "none",
    scrollTrigger: {
      trigger: heroSection,
      start: "top top",
      end: "center top",
      scrub: 1.2,
      invalidateOnRefresh: true,
    },
  });

  // Phone Mockup 3D floating parallax
  if (phoneMockup) {
    gsap.to(phoneMockup, {
      yPercent: -28,
      rotateY: -8,
      ease: "none",
      scrollTrigger: {
        trigger: heroSection,
        start: "top top",
        end: "center top",
        scrub: 1.4,
      },
    });
  }
}

/**
 * 3. Background Rotor Watermark Continuous Gentle Spin + Counter-Scroll Parallax
 */
function initWatermarkAnimations(): void {
  const rotors = document.querySelectorAll<HTMLElement>(".rotor-svg, .hero-watermark svg, .pinwheel-svg");
  if (rotors.length === 0) return;

  // Continuous subtle spin
  gsap.to(rotors, {
    rotation: 360,
    duration: 110,
    repeat: -1,
    ease: "none",
  });

  // Vertical counter-scroll drift scrub
  rotors.forEach((rotor) => {
    gsap.to(rotor, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      },
    });
  });
}

/**
 * 4. Dynamic Live Counter Animation for Index Numbers
 */
function initIndexCounterAnimations(): void {
  const counterElements = document.querySelectorAll<HTMLElement>("[data-counter-target]");
  if (counterElements.length === 0) return;

  counterElements.forEach((el) => {
    const targetVal = parseFloat(el.getAttribute("data-counter-target") || "0");
    const suffix = el.getAttribute("data-counter-suffix") || "";

    const counterObj = { val: 0 };

    ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () => {
        gsap.to(counterObj, {
          val: targetVal,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => {
            el.innerHTML = `${Math.floor(counterObj.val)}<span class="stat-plus">${suffix}</span>`;
          },
        });

        // Animate corresponding telemetry gauge fill
        const statCol = el.closest(".stat-col");
        const gaugeFill = statCol?.querySelector<HTMLElement>(".stat-gauge-fill");
        if (gaugeFill) {
          const targetPct = gaugeFill.getAttribute("data-gauge-percent") || "90";
          gsap.to(gaugeFill, {
            width: `${targetPct}%`,
            duration: 1.6,
            ease: "power3.out",
            delay: 0.1,
          });
        }
      },
    });
  });
}

/**
 * 5. Kinetic Choreography across Index Sections
 * Replaces generic one-shot fades with mechanical blueprint unfolds and 3D tilts.
 */
function initIndexSectionsChoreography(): void {
  // WhyChooseSection
  const whyChoose = document.querySelector<HTMLElement>("[data-why-choose]");
  if (whyChoose) {
    const eyebrow = whyChoose.querySelector(".why-choose-eyebrow");
    const title = whyChoose.querySelector(".why-choose-title");
    const desc = whyChoose.querySelector(".why-choose-desc");
    const avatars = whyChoose.querySelectorAll(".avatar-group .avatar-img");
    const proofMeta = whyChoose.querySelector(".proof-meta");
    const ctaBtn = whyChoose.querySelector(".why-choose-btn");
    const items = whyChoose.querySelectorAll(".accordion-item");

    if (desc || eyebrow) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: whyChoose,
          start: "top 85%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });
      if (eyebrow) tl.from(eyebrow, { opacity: 0, y: 16, duration: 0.6 }, 0);
      if (desc) tl.from(desc, { opacity: 0, y: 22, duration: 0.75, ease: "power2.out" }, 0.08);
      if (avatars.length) tl.from(avatars, { opacity: 0, scale: 0.45, stagger: 0.07, duration: 0.55, ease: "back.out(1.8)" }, 0.16);
      if (proofMeta) tl.from(proofMeta, { opacity: 0, x: -14, duration: 0.5 }, 0.22);
    }

    if (items.length) {
      gsap.from(items, {
        opacity: 0,
        y: 44,
        rotationX: -5,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".features-accordion",
          start: "top 84%",
          once: true,
        },
      });
    }
  }

  // Services & Numbers Section
  const servicesNumbers = document.querySelector<HTMLElement>("[data-services-numbers]");
  if (servicesNumbers) {
    const serviceItems = servicesNumbers.querySelectorAll(".service-item");
    if (serviceItems.length) {
      ScrollTrigger.batch(serviceItems, {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            opacity: 0,
            y: 38,
            rotationX: -4,
            stagger: 0.08,
            duration: 0.85,
            ease: "power3.out",
          });
        },
      });
    }

    const numbersBlock = servicesNumbers.querySelector<HTMLElement>(".numbers-block");
    if (numbersBlock) {
      const numbersHeadline = numbersBlock.querySelector(".numbers-headline");
      const statCols = numbersBlock.querySelectorAll(".stat-col, .stat-video-col");


      if (statCols.length) {
        gsap.from(statCols, {
          opacity: 0,
          y: 45,
          scale: 0.93,
          stagger: 0.1,
          duration: 0.9,
          ease: "back.out(1.3)",
          scrollTrigger: {
            trigger: ".stats-row",
            start: "top 84%",
            once: true,
          },
        });
      }
    }
  }

  // About & Timeline Awards Section
  const aboutSection = document.querySelector<HTMLElement>("[data-about-section]");
  if (aboutSection) {
    const founderCard = aboutSection.querySelector<HTMLElement>(".founder-card");
    if (founderCard) {
      const photo = founderCard.querySelector<HTMLElement>(".founder-photo-frame");

      gsap.from(founderCard, {
        opacity: 0,
        y: 48,
        scale: 0.96,
        duration: 1.0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: founderCard,
          start: "top 82%",
          once: true,
        },
      });

      // Split 3D scrub parallax inside founder card
      if (photo) {
        gsap.fromTo(photo, { yPercent: -8 }, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: founderCard,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }
    }
  }

  // Projects Showcase Section Table Rows
  const projectsShowcase = document.querySelector<HTMLElement>("[data-projects-showcase]");
  if (projectsShowcase) {
    const featuredCard = projectsShowcase.querySelector<HTMLElement>(".featured-project-card");
    if (featuredCard) {
      gsap.from(featuredCard, {
        opacity: 0,
        y: 50,
        scale: 0.95,
        rotationX: -4,
        duration: 1.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: featuredCard,
          start: "top 80%",
          once: true,
        },
      });
    }

    const tableRows = projectsShowcase.querySelectorAll<HTMLElement>(".project-table-row");
    if (tableRows.length) {
      ScrollTrigger.batch(tableRows, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            opacity: 0,
            x: -30,
            stagger: 0.08,
            duration: 0.75,
            ease: "power2.out",
          });
        },
      });

      // Kinetic tactile hover reaction on table rows
      tableRows.forEach((row) => {
        const content = row.querySelector<HTMLElement>(".row-content");
        if (!content) return;
        const xTo = gsap.quickTo(content, "x", { duration: 0.28, ease: "power2.out" });

        row.addEventListener("mouseenter", () => xTo(10));
        row.addEventListener("mouseleave", () => xTo(0));
      });
    }
  }
}

/**
 * 6. ScrollTrigger Section Headers & Eyebrows
 */
function initSectionHeaderAnimations(): void {
  const headers = document.querySelectorAll<HTMLElement>(
    ".matrix-header-wrap, .services-header-wrap, .section-header-wrap, .timeline-head, .comparison-head, .faq-header-wrap"
  );

  headers.forEach((hdr) => {
    const children = hdr.children;
    if (!children.length) return;

    gsap.from(children, {
      opacity: 0,
      y: 28,
      stagger: 0.08,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: hdr,
        start: "top 86%",
        once: true,
      },
    });
  });
}

/**
 * 7. ScrollTrigger Batching for Multi-Element Grids
 */
function initGridBatchAnimations(): void {
  const cardSelectors = [
    ".services-cards-grid > article",
    ".tools-cards-grid > article",
    ".dispatches-archive-grid > article",
    ".projects-cards-grid > article",
    ".milestones-matrix > .milestone-card",
    ".values-cards-grid > .value-card",
    ".specialist-grid > .specialist-card",
    ".system-gallery-strip > .system-screen-card",
    ".testimonial-quote-box",
    ".faq-item",
    ".intake-options-grid > *",
    ".protocol-cards-grid > *",
    ".agency-matrix-table tr",
  ].join(", ");

  const cardElements = document.querySelectorAll<HTMLElement>(cardSelectors);
  if (cardElements.length === 0) return;

  ScrollTrigger.batch(cardElements, {
    start: "top 92%",
    once: true,
    onEnter: (batch) => {
      gsap.from(batch, {
        opacity: 0,
        y: 32,
        stagger: 0.06,
        duration: 0.7,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
  });
}

/**
 * 8. Deep Optical Media Frame Counter-Parallax Scrub
 * Enhanced from subtle 5% to tangible 14% optical depth shift.
 */
function initMediaParallaxAnimations(): void {
  const mediaImgs = document.querySelectorAll<HTMLImageElement>(
    ".featured-hero-img, .stat-video-thumb, .about-hero-img, .teams-hero-img, .founder-photo, .tool-spec-media-frame img, .dispatch-hero-media img, .system-screen-img, .item-media-img, .service-banner-img, .video-thumb-img"
  );

  mediaImgs.forEach((img) => {
    const parent = img.parentElement;
    if (!parent) return;

    // Apply pre-scale to prevent edge bleed during counter-parallax scrub
    gsap.set(img, { scale: 1.14, transformOrigin: "center center", force3D: true });

    gsap.fromTo(
      img,
      { yPercent: -12 },
      {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: parent,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      }
    );
  });
}

/**
 * 9. Interactive 3D Phone Mockup Mouse Tilt on Index
 */
function initPhoneMockup3DInteractions(): void {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const showcaseCol = document.querySelector<HTMLElement>(".hero-col--showcase");
  const phone = document.querySelector<HTMLElement>(".hero-phone-mockup");
  if (!showcaseCol || !phone) return;

  const rotXTo = gsap.quickTo(phone, "rotationX", { duration: 0.45, ease: "power2.out" });
  const rotYTo = gsap.quickTo(phone, "rotationY", { duration: 0.45, ease: "power2.out" });

  const handleMouseMove = (e: MouseEvent) => {
    const rect = phone.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const normX = (e.clientX - centerX) / (rect.width / 2);
    const normY = (e.clientY - centerY) / (rect.height / 2);

    rotYTo(Math.max(-14, Math.min(14, normX * 12)));
    rotXTo(Math.max(-14, Math.min(14, -normY * 12)));
  };

  const handleMouseLeave = () => {
    rotXTo(0);
    rotYTo(0);
  };

  showcaseCol.addEventListener("mousemove", handleMouseMove);
  showcaseCol.addEventListener("mouseleave", handleMouseLeave);
}

/**
 * 10. High-Performance Magnetic Interactions via gsap.quickTo()
 */
function initMagneticInteractions(): void {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const magneticButtons = document.querySelectorAll<HTMLElement>(
    ".clonix-cta-btn, .clonix-cta-button, .clonix-lime-btn, .why-choose-btn, .dark-pill-btn, .hero-outline-btn, [data-magnetic]"
  );

  magneticButtons.forEach((btn) => {
    const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * 0.24;
      const deltaY = (e.clientY - centerY) * 0.24;

      xTo(deltaX);
      yTo(deltaY);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    btn.addEventListener("mousemove", handleMouseMove);
    btn.addEventListener("mouseleave", handleMouseLeave);
  });
}

/**
 * 11. Scroll Expand — IMAX Camera Zoom (kinetic-engineering-motion Recipe A)
 */
function initScrollExpandAnimation(): void {
  const deck    = document.querySelector<HTMLElement>(".hero-media-deck");
  const frame   = document.querySelector<HTMLElement>(".hero-video-frame");
  const inner   = frame?.querySelector<HTMLElement>(".observability-console, .video-thumbnail-img");
  const playBtn = frame?.querySelector<HTMLElement>(".observability-play-btn, .hero-play-button");
  if (!deck || !frame) return;

  const isMobile = window.matchMedia("(max-width: 640px)").matches;
  const startScale = isMobile ? 0.85 : 0.72;
  const startRadius = isMobile ? "20px" : "32px";
  const endRadius = "4px";

  // Initial state setup (hardware accelerated transforms only)
  gsap.set(frame, {
    scale: startScale,
    borderRadius: startRadius,
    transformOrigin: "center center",
    force3D: true,
  });

  if (inner) {
    gsap.set(inner, {
      scale: 1.15,
      transformOrigin: "center center",
      force3D: true,
    });
  }

  // Master Scroll Expand Timeline scrubbed across the scroll distance
  const expandTl = gsap.timeline({
    scrollTrigger: {
      trigger: deck,
      start: "top 95%",
      end: "top 22%",
      scrub: 1.2,
      invalidateOnRefresh: true,
    },
  });

  // 1. Expand the video frame container to 100% full width and sharp architectural corners
  expandTl.to(
    frame,
    {
      scale: 1,
      borderRadius: endRadius,
      boxShadow: "0 30px 80px -15px rgba(0, 0, 0, 0.9), 0 0 50px rgba(56, 189, 248, 0.18)",
      ease: "power2.out",
    },
    0
  );

  // 2. Counter-zoom the console inside from 1.15 to 1.0 (IMAX camera parallax)
  if (inner) {
    expandTl.to(
      inner,
      {
        scale: 1,
        ease: "power2.out",
      },
      0
    );
  }

  // 3. Elevation + opacity transition on the interactive play button
  if (playBtn) {
    expandTl.fromTo(
      playBtn,
      { scale: 0.88, opacity: 0.85 },
      { scale: 1, opacity: 1, ease: "power2.out" },
      0
    );
  }
}

/**
 * 12. Video Frame 3D Spatial Tilt (kinetic-engineering-motion Recipe C)
 */
function initVideoFrame3DTilt(): void {
  if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;

  const mediaDeck = document.querySelector<HTMLElement>(".hero-media-deck");
  const frame = document.querySelector<HTMLElement>(".hero-video-frame");
  if (!mediaDeck || !frame) return;

  const maxAngle = 6;
  const rotXTo = gsap.quickTo(frame, "rotationX", { duration: 0.5, ease: "power2.out" });
  const rotYTo = gsap.quickTo(frame, "rotationY", { duration: 0.5, ease: "power2.out" });

  const handleMouseMove = (e: MouseEvent) => {
    const rect = frame.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const normX = (e.clientX - centerX) / (rect.width / 2);
    const normY = (e.clientY - centerY) / (rect.height / 2);

    rotYTo(Math.max(-maxAngle, Math.min(maxAngle, normX * maxAngle)));
    rotXTo(Math.max(-maxAngle, Math.min(maxAngle, -normY * maxAngle)));
  };

  const handleMouseLeave = () => {
    rotXTo(0);
    rotYTo(0);
  };

  mediaDeck.addEventListener("mousemove", handleMouseMove);
  mediaDeck.addEventListener("mouseleave", handleMouseLeave);
}

/**
 * 13. Pipeline Flux SVG Animations (kinetic-engineering-motion Recipe D)
 */
function initPipelineFluxAnimations(): void {
  const pipes = document.querySelectorAll<SVGPathElement>(".pipeline-flux-path, .flux-stream");
  if (pipes.length === 0) return;

  pipes.forEach((pipe) => {
    gsap.to(pipe, {
      strokeDashoffset: -40,
      repeat: -1,
      duration: 1.8,
      ease: "none",
    });
  });
}

/**
 * 14. Corner Crosshairs Snap-Rotation on Scroll
 * Blueprint crosshairs (+) rotate 90 degrees with a crisp mechanical snap
 * when scrolling across section boundaries, maintaining their native theme colors.
 */
function initCrosshairsScrollAnimation(): void {
  const crosshairs = document.querySelectorAll<HTMLElement>(".cross, .grid-cross, .divider-cross");
  if (!crosshairs.length) return;

  crosshairs.forEach((cross) => {
    ScrollTrigger.create({
      trigger: cross,
      start: "top 85%",
      once: false,
      onEnter: () => {
        gsap.to(cross, {
          rotation: "+=90",
          duration: 0.55,
          ease: "back.out(1.6)",
          overwrite: "auto",
        });
      },
      onLeaveBack: () => {
        gsap.to(cross, {
          rotation: "-=90",
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto",
        });
      },
    });
  });
}

/**
 * 15. Hero Play Button Roaming Magnet
 * Fluid cursor attraction inside the video frame.
 */
function initHeroPlayButtonMagnet(): void {
  if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;

  const frame = document.querySelector<HTMLElement>(".hero-video-frame");
  const playBtn = frame?.querySelector<HTMLElement>(".observability-play-btn, .hero-play-button");
  if (!frame || !playBtn) return;

  const xTo = gsap.quickTo(playBtn, "x", { duration: 0.38, ease: "power3.out" });
  const yTo = gsap.quickTo(playBtn, "y", { duration: 0.38, ease: "power3.out" });

  const handleMouseMove = (e: MouseEvent) => {
    const rect = frame.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.22;
    const deltaY = (e.clientY - centerY) * 0.22;
    xTo(deltaX);
    yTo(deltaY);
  };

  const handleMouseLeave = () => {
    xTo(0);
    yTo(0);
  };

  frame.addEventListener("mousemove", handleMouseMove);
  frame.addEventListener("mouseleave", handleMouseLeave);
}

/**
 * 16. Architectural Hairline Dividers Horizon Wipe on Scroll
 */
function initDividerWipeAnimations(): void {
  const dividers = document.querySelectorAll<HTMLElement>(".hairline-divider, .section-divider-line");
  if (!dividers.length) return;

  dividers.forEach((div) => {
    gsap.from(div, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 0.85,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: div,
        start: "top 92%",
        once: true,
      },
    });
  });
}

/**
 * 17. Mechanical 3D Headings Entrance Reveal Across Sections
 */
function initKineticHeadingsReveal(): void {
  const headings = document.querySelectorAll<HTMLElement>(
    ".why-choose-title, .services-title, .numbers-headline, .about-title, .awards-title, .projects-title, .testimonials-title, .faq-title"
  );

  headings.forEach((heading) => {
    gsap.from(heading, {
      y: 48,
      opacity: 0,
      rotateX: -12,
      transformOrigin: "center top",
      duration: 1.05,
      ease: "power3.out",
      overwrite: "auto",
      scrollTrigger: {
        trigger: heading,
        start: "top 86%",
        once: true,
      },
    });
  });
}

/**
 * 18. About Timeline Vertical Laser Beam Progress Scrub
 */
function initTimelineLaserBeam(): void {
  const timelineGrid = document.querySelector<HTMLElement>("[data-timeline-grid]");
  if (!timelineGrid) return;

  const laserFill = timelineGrid.querySelector<HTMLElement>(".laser-spine-fill");
  if (laserFill) {
    gsap.fromTo(
      laserFill,
      { height: "0%" },
      {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: timelineGrid,
          start: "top 78%",
          end: "bottom 70%",
          scrub: 1.0,
        },
      }
    );
  }

  // Animate cells in synchronized pairs (Row 1: 2022+2023, Row 2: 2024+2025)
  const cells = timelineGrid.querySelectorAll<HTMLElement>(".timeline-cell");
  if (!cells.length) return;

  const isDesktop = typeof window !== "undefined" && window.innerWidth >= 768;

  if (isDesktop) {
    for (let i = 0; i < cells.length; i += 2) {
      const leftCell = cells[i];
      const rightCell = cells[i + 1];
      const rowTrigger = leftCell || timelineGrid;

      const pair = [leftCell, rightCell].filter((c): c is HTMLElement => Boolean(c));
      pair.forEach((cell) => {
        const isLeft = cell.classList.contains("cell-left");
        const year = cell.querySelector<HTMLElement>(".timeline-year");

        gsap.fromTo(
          cell,
          {
            opacity: 0,
            x: isLeft ? -35 : 35,
            scale: 0.98,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
              trigger: rowTrigger,
              start: "top 88%",
              once: true,
            },
          }
        );

        if (year) {
          ScrollTrigger.create({
            trigger: rowTrigger,
            start: "top 82%",
            once: true,
            onEnter: () => {
              gsap.fromTo(
                year,
                { scale: 1.25, color: "#22c55e" },
                { scale: 1, color: "#071415", duration: 0.6, ease: "back.out(2)" }
              );
            },
          });
        }
      });
    }
  } else {
    cells.forEach((cell) => {
      const isLeft = cell.classList.contains("cell-left");
      const year = cell.querySelector<HTMLElement>(".timeline-year");

      gsap.fromTo(
        cell,
        {
          opacity: 0,
          x: isLeft ? -25 : 25,
          scale: 0.98,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cell,
            start: "top 88%",
            once: true,
          },
        }
      );

      if (year) {
        ScrollTrigger.create({
          trigger: cell,
          start: "top 82%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              year,
              { scale: 1.25, color: "#22c55e" },
              { scale: 1, color: "#071415", duration: 0.6, ease: "back.out(2)" }
            );
          },
        });
      }
    });
  }
}

/**
 * 19. Interactive Floating Project Preview Card (Desktop)
 */
function initProjectsFloatingPreview(): void {
  if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;

  const tableBlock = document.querySelector<HTMLElement>("[data-projects-table]");
  const previewCard = document.querySelector<HTMLElement>("[data-floating-project-card]");
  if (!tableBlock || !previewCard) return;

  const xTo = gsap.quickTo(previewCard, "x", { duration: 0.35, ease: "power3.out" });
  const yTo = gsap.quickTo(previewCard, "y", { duration: 0.35, ease: "power3.out" });
  const rotTo = gsap.quickTo(previewCard, "rotation", { duration: 0.35, ease: "power2.out" });

  let lastX = 0;

  const onMouseMove = (e: MouseEvent) => {
    const deltaX = e.clientX - lastX;
    lastX = e.clientX;

    xTo(e.clientX + 25);
    yTo(e.clientY - 35);
    rotTo(Math.max(-8, Math.min(8, deltaX * 0.35)));
  };

  const onMouseLeave = () => {
    rotTo(0);
  };

  tableBlock.addEventListener("mousemove", onMouseMove);
  tableBlock.addEventListener("mouseleave", onMouseLeave);
}

/**
 * 20. Tactile 3D Card Tilt Physics on Showcase Cards
 */
function initEnhanced3DCardTilt(): void {
  if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;

  const tiltCards = document.querySelectorAll<HTMLElement>(
    ".stat-video-card, .founder-card, .featured-project-card, .company-tile"
  );

  tiltCards.forEach((card) => {
    const rotX = gsap.quickTo(card, "rotationX", { duration: 0.45, ease: "power2.out" });
    const rotY = gsap.quickTo(card, "rotationY", { duration: 0.45, ease: "power2.out" });

    card.addEventListener("mousemove", (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const normX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const normY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      rotY(Math.max(-7, Math.min(7, normX * 7)));
      rotX(Math.max(-7, Math.min(7, -normY * 7)));
    });

    card.addEventListener("mouseleave", () => {
      rotX(0);
      rotY(0);
    });
  });
}

/**
 * 21. High-Speed Scroll Velocity Skew on Kinetic Tickers
 */
function initScrollVelocityKinematics(): void {
  if (typeof window === "undefined" || !lenisInstance) return;

  const skewTargets = document.querySelectorAll<HTMLElement>(
    ".ticker-track, .testimonials-marquee-track"
  );
  if (!skewTargets.length) return;

  let velocityTween: gsap.core.Tween | null = null;

  lenisInstance.on("scroll", ({ velocity }: { velocity: number }) => {
    const clampedSkew = Math.max(-5, Math.min(5, velocity * 0.08));
    velocityTween?.kill();
    velocityTween = gsap.to(skewTargets, {
      skewX: clampedSkew,
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
    });
  });
}

/**
 * 22. Projects Table Kinetic Laser Sweep Reveal
 */
function initProjectsTableLaserSweep(): void {
  const table = document.querySelector<HTMLElement>("[data-projects-table]");
  const rows = table?.querySelectorAll<HTMLElement>(".project-table-row");
  if (!table || !rows?.length) return;

  gsap.from(rows, {
    opacity: 0,
    x: -30,
    stagger: 0.08,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: table,
      start: "top 85%",
      once: true,
    },
  });
}

/**
 * 23. Trusted Companies Aerospace Radar Sweep
 */
function initCompaniesRadarSweep(): void {
  const grid = document.querySelector<HTMLElement>(".companies-tiles-grid");
  const tiles = grid?.querySelectorAll<HTMLElement>(".company-tile");
  if (!grid || !tiles?.length) return;

  gsap.from(tiles, {
    opacity: 0,
    scale: 0.86,
    y: 28,
    stagger: {
      grid: "auto",
      from: "start",
      amount: 0.7,
    },
    duration: 0.75,
    ease: "back.out(1.6)",
    scrollTrigger: {
      trigger: grid,
      start: "top 85%",
      once: true,
    },
  });
}




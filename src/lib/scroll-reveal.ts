export type RevealDirection = "up" | "left" | "right" | "down";

const revealDirections: RevealDirection[] = ["up", "left", "right", "down"];

function getOffset(direction: string, distance: number, isMobile: boolean) {
  // On narrow mobile viewports, avoid horizontal x-axis shifts that can feel jittery or clip
  if (isMobile && (direction === "left" || direction === "right")) {
    return { x: 0, y: distance };
  }
  switch (direction) {
    case "left":
      return { x: -distance, y: 0 };
    case "right":
      return { x: distance, y: 0 };
    case "down":
      return { x: 0, y: -distance };
    default:
      return { x: 0, y: distance };
  }
}

function prepareReveal(
  target: HTMLElement | null,
  direction = "up",
  delay = 0,
  distance = 20,
  isMobile = true,
) {
  if (!target || target.dataset.srReady === "true") {
    return;
  }

  const { x, y } = getOffset(direction, distance, isMobile);
  target.style.setProperty("--sr-x", `${x}px`);
  target.style.setProperty("--sr-y", `${y}px`);
  target.style.setProperty("--sr-delay", `${delay}ms`);
  target.classList.add("sr-reveal");
  target.dataset.srReady = "true";
}

function setupGroupedReveal(
  mainContent: HTMLElement,
  observeTarget: (el: HTMLElement) => void,
  isMobile: boolean,
) {
  const groups = mainContent.querySelectorAll<HTMLElement>("[data-sr-group]");

  groups.forEach((group) => {
    const groupDirection = group.dataset.sr || "up";
    const baseStagger = Number(group.dataset.srStagger || 110);
    const stagger = isMobile ? Math.min(65, baseStagger) : baseStagger;
    const startDelay = Number(group.dataset.srStartDelay || 0);
    const distance = isMobile
      ? 14
      : Number(group.dataset.srDistance || 24);
    const useEarlyObserver = group.dataset.srEarly === "true";
    const items = group.querySelectorAll<HTMLElement>("[data-sr-item]");

    items.forEach((item, index) => {
      const itemDirection = item.dataset.sr || groupDirection;
      const itemDelay = Number(
        item.dataset.srDelay || startDelay + index * stagger,
      );
      if (useEarlyObserver && item.dataset.srEarly !== "true") {
        item.dataset.srEarly = "true";
      }
      prepareReveal(item, itemDirection, itemDelay, distance, isMobile);
      observeTarget(item);
    });
  });
}

function setupSingleReveal(
  mainContent: HTMLElement,
  observeTarget: (el: HTMLElement) => void,
  isMobile: boolean,
) {
  const singles = mainContent.querySelectorAll<HTMLElement>("[data-sr]");

  singles.forEach((item) => {
    if (item.hasAttribute("data-sr-item")) {
      return;
    }

    const direction = item.dataset.sr || "up";
    const delay = Number(item.dataset.srDelay || 0);
    const distance = isMobile ? 16 : Number(item.dataset.srDistance || 24);
    prepareReveal(item, direction, delay, distance, isMobile);
    observeTarget(item);
  });
}

function setupAutoReveal(
  mainContent: HTMLElement,
  observeTarget: (el: HTMLElement) => void,
  isMobile: boolean,
) {
  const autoBlocks = mainContent.querySelectorAll<HTMLElement>(
    ":scope > * > section, :scope > * > article",
  );

  autoBlocks.forEach((item, index) => {
    if (item.dataset.sr || item.dataset.srReady === "true") {
      return;
    }

    const direction = isMobile
      ? "up"
      : revealDirections[index % revealDirections.length];
    const delay = index * (isMobile ? 55 : 85);
    prepareReveal(item, direction, delay, isMobile ? 14 : 22, isMobile);
    observeTarget(item);
  });
}

export function initScrollReveal(mainContent: HTMLElement | null) {
  if (!mainContent || typeof window === "undefined") {
    return () => {};
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reducedMotion) {
    return () => {};
  }

  const isMobile = window.matchMedia("(max-width: 767px)").matches;

  const createObserver = (rootMargin: string) => {
    return new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.intersectionRatio <= 0) {
            return;
          }

          entry.target.classList.add("sr-visible");
          defaultObserver.unobserve(entry.target);
          earlyObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0,
        rootMargin,
      },
    );
  };

  const defaultObserver = createObserver(isMobile ? "0px 0px 4% 0px" : "0px 0px -2% 0px");
  const earlyObserver = createObserver("16% 0px 20% 0px");

  const observeTarget = (target: HTMLElement) => {
    if (target.dataset.srEarly === "true") {
      earlyObserver.observe(target);
      return;
    }
    defaultObserver.observe(target);
  };

  setupGroupedReveal(mainContent, observeTarget, isMobile);
  setupSingleReveal(mainContent, observeTarget, isMobile);
  setupAutoReveal(mainContent, observeTarget, isMobile);

  // Immediately reveal anything already visible in the initial mobile/desktop viewport
  requestAnimationFrame(() => {
    const viewportHeight =
      window.innerHeight || document.documentElement.clientHeight;
    const readyItems = mainContent.querySelectorAll<HTMLElement>(
      '[data-sr-ready="true"]',
    );

    readyItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportHeight * 0.96 && rect.bottom > 0) {
        el.classList.add("sr-visible");
        defaultObserver.unobserve(el);
        earlyObserver.unobserve(el);
      }
    });
  });

  return () => {
    defaultObserver.disconnect();
    earlyObserver.disconnect();
  };
}

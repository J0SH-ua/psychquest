export type RevealDirection = "up" | "left" | "right" | "down";

const revealDirections: RevealDirection[] = ["up", "left", "right", "down"];

function getOffset(direction: string, distance: number) {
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
  distance = 28,
) {
  if (!target || target.dataset.srReady === "true") {
    return;
  }

  const { x, y } = getOffset(direction, distance);
  target.style.setProperty("--sr-x", `${x}px`);
  target.style.setProperty("--sr-y", `${y}px`);
  target.style.setProperty("--sr-delay", `${delay}ms`);
  target.classList.add("sr-reveal");
  target.dataset.srReady = "true";
}

function setupGroupedReveal(
  mainContent: HTMLElement,
  observeTarget: (el: HTMLElement) => void,
) {
  const groups = mainContent.querySelectorAll<HTMLElement>("[data-sr-group]");

  groups.forEach((group) => {
    const groupDirection = group.dataset.sr || "up";
    const stagger = Number(group.dataset.srStagger || 150);
    const startDelay = Number(group.dataset.srStartDelay || 0);
    const distance = Number(group.dataset.srDistance || 26);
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
      prepareReveal(item, itemDirection, itemDelay, distance);
      observeTarget(item);
    });
  });
}

function setupInferredEachReveal(
  mainContent: HTMLElement,
  observeTarget: (el: HTMLElement) => void,
) {
  const containers = mainContent.querySelectorAll<HTMLElement>(":scope *");

  containers.forEach((container) => {
    if (
      container.dataset.srGroup ||
      container.dataset.srGroupAuto === "true" ||
      container.closest("[data-sr-group]")
    ) {
      return;
    }

    const items = Array.from(container.children).filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement &&
        child.tagName !== "SCRIPT" &&
        child.tagName !== "STYLE" &&
        !child.hasAttribute("data-sr") &&
        !child.hasAttribute("data-sr-item") &&
        !child.hasAttribute("data-sr-group"),
    );

    if (items.length < 3) {
      return;
    }

    const firstTag = items[0].tagName;
    const sameTagCount = items.filter(
      (item) => item.tagName === firstTag,
    ).length;
    if (sameTagCount < Math.ceil(items.length * 0.75)) {
      return;
    }

    const hasCardLikeChild = items.some((item) => {
      const classes = typeof item.className === "string" ? item.className : "";
      return /card|group|rounded|border|shadow/i.test(classes);
    });

    if (!hasCardLikeChild && items.length < 4) {
      return;
    }

    container.dataset.srGroupAuto = "true";

    items.forEach((item, index) => {
      const direction = item.dataset.sr || "up";
      const delay = index * 120;
      prepareReveal(item, direction, delay, 22);
      observeTarget(item);
    });
  });
}

function setupSingleReveal(
  mainContent: HTMLElement,
  observeTarget: (el: HTMLElement) => void,
) {
  const singles = mainContent.querySelectorAll<HTMLElement>("[data-sr]");

  singles.forEach((item) => {
    if (item.hasAttribute("data-sr-item")) {
      return;
    }

    const direction = item.dataset.sr || "up";
    const delay = Number(item.dataset.srDelay || 0);
    const distance = Number(item.dataset.srDistance || 28);
    prepareReveal(item, direction, delay, distance);
    observeTarget(item);
  });
}

function setupAutoReveal(
  mainContent: HTMLElement,
  observeTarget: (el: HTMLElement) => void,
) {
  const autoBlocks = mainContent.querySelectorAll<HTMLElement>(
    ":scope > * > div, :scope > * > section, :scope > * > article",
  );

  autoBlocks.forEach((item, index) => {
    if (item.dataset.sr || item.dataset.srReady === "true") {
      return;
    }

    const direction = revealDirections[index % revealDirections.length];
    const delay = index * 90;
    prepareReveal(item, direction, delay, 24);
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

  const defaultObserver = createObserver("0px 0px -2% 0px");
  const earlyObserver = createObserver("16% 0px 20% 0px");

  const observeTarget = (target: HTMLElement) => {
    if (target.dataset.srEarly === "true") {
      earlyObserver.observe(target);
      return;
    }

    defaultObserver.observe(target);
  };

  const refreshRevealTargets = () => {
    setupGroupedReveal(mainContent, observeTarget);
    setupInferredEachReveal(mainContent, observeTarget);
    setupSingleReveal(mainContent, observeTarget);
    setupAutoReveal(mainContent, observeTarget);
  };

  refreshRevealTargets();

  const mutationObserver = new MutationObserver(() => {
    refreshRevealTargets();
  });

  mutationObserver.observe(mainContent, { childList: true, subtree: true });

  return () => {
    mutationObserver.disconnect();
    defaultObserver.disconnect();
    earlyObserver.disconnect();
  };
}

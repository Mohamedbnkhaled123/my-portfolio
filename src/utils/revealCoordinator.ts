/**
 * Shared pointer proximity coordinator for RevealCard & RevealInteractive.
 *
 * Batches ALL getBoundingClientRect() reads into a single pass per animation frame
 * BEFORE any CSS custom property writes, completely preventing forced reflows /
 * layout thrashing across dozens of reveal-enabled elements.
 */

interface RevealEntry {
  element: HTMLElement;
  maxDist: number;
  targetProximity: number;
  currentProximity: number;
  lastMouseX: number | null;
  lastMouseY: number | null;
  shouldWriteMouse: boolean;
}

const entries = new Set<RevealEntry>();

let pointerX = 0;
let pointerY = 0;
let hasPointerMoved = false;
let readScheduled = false;
let animRafId: number | null = null;
let listenerAttached = false;

function runAnimationStep() {
  let anyActive = false;

  entries.forEach((entry) => {
    entry.currentProximity += (entry.targetProximity - entry.currentProximity) * 0.08;

    if (entry.currentProximity > 0.001) {
      entry.element.style.setProperty('--proximity', entry.currentProximity.toFixed(4));
      anyActive = true;
    } else if (entry.currentProximity !== 0) {
      entry.currentProximity = 0;
      entry.element.style.setProperty('--proximity', '0');
    }
  });

  if (anyActive) {
    animRafId = requestAnimationFrame(runAnimationStep);
  } else {
    animRafId = null;
  }
}

function scheduleAnimation() {
  if (animRafId === null) {
    animRafId = requestAnimationFrame(runAnimationStep);
  }
}

function processPointerFrame() {
  readScheduled = false;
  if (!hasPointerMoved || entries.size === 0) return;

  // PHASE 1: READ ONLY — collect bounding rects without any DOM writes
  const measurements: Array<{ entry: RevealEntry; rect: DOMRect }> = [];
  entries.forEach((entry) => {
    if (entry.element.isConnected) {
      measurements.push({ entry, rect: entry.element.getBoundingClientRect() });
    }
  });

  // PHASE 2: COMPUTE + WRITE ONLY — update CSS variables with zero reflows
  let needsAnimation = false;

  for (let i = 0; i < measurements.length; i++) {
    const { entry, rect } = measurements[i];
    const x = pointerX - rect.left;
    const y = pointerY - rect.top;

    const dx = Math.max(0, -x, x - rect.width);
    const dy = Math.max(0, -y, y - rect.height);
    const dist = Math.sqrt(dx * dx + dy * dy);

    entry.targetProximity = dist === 0 ? 1 : Math.max(0, 1 - dist / entry.maxDist);

    if (entry.targetProximity === 0 && entry.currentProximity < 0.001) {
      continue;
    }

    if (dist > 0 && entry.targetProximity > 0) {
      entry.element.style.setProperty('--mouse-x', `${x}px`);
      entry.element.style.setProperty('--mouse-y', `${y}px`);
    }

    needsAnimation = true;
  }

  if (needsAnimation) {
    scheduleAnimation();
  }
}

function onGlobalMouseMove(e: MouseEvent) {
  pointerX = e.clientX;
  pointerY = e.clientY;
  hasPointerMoved = true;

  if (!readScheduled) {
    readScheduled = true;
    requestAnimationFrame(processPointerFrame);
  }
}

export function registerRevealElement(element: HTMLElement, maxDist = 80): () => void {
  const entry: RevealEntry = {
    element,
    maxDist,
    targetProximity: 0,
    currentProximity: 0,
    lastMouseX: null,
    lastMouseY: null,
    shouldWriteMouse: false,
  };

  entries.add(entry);

  if (!listenerAttached && typeof window !== 'undefined') {
    window.addEventListener('mousemove', onGlobalMouseMove, { passive: true });
    listenerAttached = true;
  }

  return () => {
    entries.delete(entry);
    if (entries.size === 0 && listenerAttached && typeof window !== 'undefined') {
      window.removeEventListener('mousemove', onGlobalMouseMove);
      listenerAttached = false;
      if (animRafId !== null) {
        cancelAnimationFrame(animRafId);
        animRafId = null;
      }
    }
  };
}

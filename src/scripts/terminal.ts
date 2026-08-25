export function initializeTerminal() {
  const clock = document.querySelector<HTMLElement>("#system-clock");

  if (!clock) {
    return;
  }

  const updateClock = () => {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    clock.textContent = `${hours}:${minutes}:${seconds}`;
  };

  updateClock();

  window.setInterval(updateClock, 1000);
}

export function initializeSectionReveal() {
  const sections = document.querySelectorAll<HTMLElement>(
    "main section",
  );

  if (!("IntersectionObserver" in window)) {
    sections.forEach((section) => {
      section.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
    },
  );

  sections.forEach((section) => {
    section.classList.add("reveal-section");
    observer.observe(section);
  });
}

export function initializeKeyboardNavigation() {
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>(
      ".terminal-nav a",
    ),
  );

  document.addEventListener("keydown", (event) => {
    const keyMap: Record<string, number> = {
      "1": 0,
      "2": 1,
      "3": 2,
      "4": 3,
      "5": 4,
      "6": 5,
      "7": 6,
      "8": 7,
      "9": 8,
      "0": 9,
    };
    

    if (!(event.key in keyMap)) {
      return;
    }

    const index = keyMap[event.key];
    const link = links[index];

    if (!link) {
      return;
    }

    link.click();
  });
}
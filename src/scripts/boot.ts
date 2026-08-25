const bootLines = [
  {
    text: "INITIALIZING CAREER TERMINAL...",
    type: "system",
  },
  {
    text: "LOADING SECURITY PROFILE...",
    type: "system",
  },
  {
    text: "VERIFYING CAREER PATHWAY...",
    type: "system",
  },
  {
    text: "LOADING SKILL MATRIX...",
    type: "system",
  },
  {
    text: "LOADING CERTIFICATION DATABASE...",
    type: "system",
  },
  {
    text: "ESTABLISHING PROFILE CONNECTION...",
    type: "system",
  },
  {
    text: "ALL MODULES ONLINE.",
    type: "success",
  },
];

export function initializeBootSequence() {
  const boot = document.querySelector<HTMLElement>("#boot-sequence");
  const output = document.querySelector<HTMLElement>("#boot-output");
  const progress = document.querySelector<HTMLElement>("#boot-progress");
  const percentage = document.querySelector<HTMLElement>("#boot-percentage");

  if (!boot || !output || !progress || !percentage) {
    return;
  }

  let current = 0;

  const runLine = () => {
    if (current >= bootLines.length) {
      setTimeout(() => {
        boot.classList.add("opacity-0", "pointer-events-none");

        setTimeout(() => {
          boot.remove();

          document.body.classList.add("system-ready");

          window.dispatchEvent(new CustomEvent("terminal:ready"));
        }, 700);
      }, 500);

      return;
    }

    const line = bootLines[current];

    const element = document.createElement("div");

    element.className =
      line.type === "success"
        ? "text-[#9bbc0f]"
        : "text-[#718078]";

    element.innerHTML = `
      <span class="mr-2 text-[#9bbc0f]">&gt;</span>
      ${line.text}
    `;

    output.appendChild(element);

    current++;

    const percent = Math.round(
      (current / bootLines.length) * 100,
    );

    progress.style.width = `${percent}%`;
    percentage.textContent = `${percent}%`;

    setTimeout(runLine, 260);
  };

  runLine();
}
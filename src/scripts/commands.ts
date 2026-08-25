const commands: Record<string, string[]> = {
  help: [
    "AVAILABLE COMMANDS",
    "",
    "profile      → career profile",
    "skills       → technical and soft skills",
    "certs        → certifications",
    "tools        → technology database",
    "careers      → employment sectors",
    "pathway      → career progression",
    "reflection   → personal reflection",
    "sources      → research sources",
    "clear        → clear terminal",
  ],

  profile: [
    "CAREER PROFILE",
    "",
    "TARGET ROLE: Cybersecurity Analyst",
    "FIELD: Cybersecurity",
    "EDUCATION: BSIT",
    "STATUS: STUDENT",
  ],
  role: [
  "ROLE OVERVIEW",
  "",
  "Protect digital assets, networks, and systems",
  "from cyber threats.",
  "",
  "PRIMARY FUNCTIONS:",
  "IDENTIFY → ASSESS → MITIGATE → RESPOND",
  ],

  jobs: [
    "COMMON JOB TITLES",
    "",
    "Junior SOC Analyst",
    "Senior SOC Analyst",
    "Cyber Threat Intelligence Analyst",
    "Incident Response Analyst",
    "Information Security Analyst",
  ],

  responsibilities: [
    "COMMON RESPONSIBILITIES",
    "",
    "Monitor security alerts",
    "Investigate potential threats",
    "Respond to security incidents",
    "Assess vulnerabilities",
    "Develop security policies",
    "Analyze threat intelligence",
    "Collaborate across teams",
  ],

  skills: [
    "SKILL MATRIX",
    "",
    "TECHNICAL: Cybersecurity, Networking, Linux,",
    "Windows Server, Bash, PowerShell, Python, SIEM",
    "",
    "SOFT: Analytical Thinking, Problem Solving,",
    "Attention to Detail, Communication, Teamwork",
  ],

  certs: [
    "CERTIFICATION DATABASE",
    "",
    "A+ / Network+ / Security+ / CySA+",
    "ISC2 CC / GSEC / OSCP / CISSP",
    "CEH / CISM",
  ],

  tools: [
    "TECHNOLOGY DATABASE",
    "",
    "OS: Windows / macOS / Linux",
    "CODE: Python / Java / C++ / JavaScript / Ruby",
    "DEV: Git / Jenkins / GitLab CI/CD",
    "CLOUD: AWS / Azure / Google Cloud",
    "SECURITY: Firewalls / IDS / SIEM",
  ],

  careers: [
    "EMPLOYMENT SECTORS",
    "",
    "Government Agencies",
    "Private Companies",
    "Non-Profit Organizations",
    "Financial Institutions",
    "Healthcare Organizations",
    "Education Institutions",
  ],

  pathway: [
    "CAREER PATHWAY",
    "",
    "01  BSIT 1ST–2ND YEAR",
    "02  BSIT 3RD–4TH YEAR",
    "03  INTERNSHIP / OJT",
    "04  ENTRY-LEVEL IT",
    "05  JUNIOR SOC ANALYST",
    "06  CYBERSECURITY ANALYST",
  ],

  reflection: [
    "PERSONAL LOG",
    "",
    "Reflection entry pending personal input.",
    "Required length: 150–200 words.",
  ],

  sources: [
    "SOURCE DATABASE",
    "",
    "BLS",
    "CyberSeek",
    "CompTIA",
    "ISC2",
    "SANS",
  ],
};

function scrollToSection(command: string) {
  const sectionMap: Record<string, string> = {
    profile: "profile",
    role: "role",
    jobs: "jobs",
    responsibilities: "responsibilities",
    skills: "skills",
    certs: "certifications",
    tools: "tools",
    careers: "environment",
    pathway: "pathway",
    reflection: "reflection",
    sources: "sources",
  };

  const id = sectionMap[command];

  if (id) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth" });
  }
}

export function initializeCommands() {
  const form = document.querySelector<HTMLFormElement>("#command-form");
  const input = document.querySelector<HTMLInputElement>("#command-input");
  const output = document.querySelector<HTMLElement>("#command-output");

  if (!form || !input || !output) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const command = input.value.trim().toLowerCase();

    if (!command) {
      return;
    }

    const commandLine = document.createElement("p");

    commandLine.innerHTML = `
      <span class="text-[#9bbc0f]">guest@career:~$</span>
      <span class="text-[#d5ddd7]"> ${command}</span>
    `;

    output.appendChild(commandLine);

    if (command === "clear") {
      output.innerHTML = "";
      input.value = "";
      return;
    }

    const response = commands[command];

    if (!response) {
      const error = document.createElement("p");

      error.className = "text-[#d5a84f]";
      error.textContent =
        `command not found: ${command}. Type " help" for available commands.`;

      output.appendChild(error);
    } else {
      response.forEach((line) => {
        const element = document.createElement("p");

        element.textContent = line;

        if (
          line.includes("PROFILE") ||
          line.includes("DATABASE") ||
          line.includes("PATHWAY")
        ) {
          element.className = "text-[#9bbc0f]";
        }

        output.appendChild(element);
      });

      scrollToSection(command);
    }

    input.value = "";

    output.scrollTop = output.scrollHeight;
  });
}
# Career Reaseach - CyberSecurity Analyst

A Universtiy Career research and pathway website developed as part of a *Bachelor of Science in Information Technology (BSIT)* assignment. The website was built to present the research into the **Cybersecurity Analyst** career pathway through an interactive terminal-inspired interface influenced by retro computing systems and "*headless*" or desktop less operating systems of servers. 

---
## Overview
This project was created to present my a researched career profile for the Cybersecurity Analyst profession while demonstrating practical web development using Astro framework along with TailwindCSS.

Rather than presenting the inforamation as a conventional career report, or powerpoint presentation, the project uses a website to make a more fitting way to present the research in my opinion.

The website covers:<br/>
- Career Profile and Overview<br/>
- What a Cybersecurity analyst does<br/>
- Common CyberSecurity Analyst job titles<br/>
- Common Responsibilites<br/>
- Required technical and soft skills<br/>
- Education and Certifications<br/>
- Common tools and technologies<br/>
- Employment opportunities<br/>
- Career progression and pathway<br/>
- Personal reflection<br/>
- Research Sources<br/>

The project is designed so that the academic information remains easy to locate and read while the visual desgin provides a disctinctive presentation.

---

## Assignment Context:
**Couse:** *Bachelor of Science in Information Technology (BSIT) Year 1, Semester 1 ICT-102*<br/>
**Project Type:** [Career Research / Career Pathway Assignment](public/ICT 102 - 2nd Laboratory.pdf)
**Developer/Author:** Kaiden Frederik Daryl Reid

---

## Project Structure
The project uses Astro's component-based structure.

```
├── 📁 public
│   ├── 📄 Astro-favicon.ico
│   ├── 🖼️ Astro-favicon.svg
│   ├── 📕 ICT 102 - 2nd Laboratory.pdf
│   ├── 📄 ICT-102-Assingment2-DraftingNotes.txt
│   ├── 🖼️ cool-retro-map.webp
│   ├── 📄 favicon.ico
│   ├── 🖼️ favicon.svg
│   ├── 🖼️ network-rack.jpeg
│   └── 🖼️ soc-analyst.jpeg
├── 📁 src
│   ├── 📁 assets
│   │   ├── 🖼️ astro.svg
│   │   └── 🖼️ background.svg
│   ├── 📁 components
│   │   ├── 📄 BootSequence.astro
│   │   ├── 📄 CareerEnvironment.astro
│   │   ├── 📄 CareerPathway.astro
│   │   ├── 📄 CareerProfile.astro
│   │   ├── 📄 Certifications.astro
│   │   ├── 📄 CommandTerminal.astro
│   │   ├── 📄 ImageBreak.astro
│   │   ├── 📄 JobTitles.astro
│   │   ├── 📄 PathwayMap.astro
│   │   ├── 📄 Reflection.astro
│   │   ├── 📄 Responsibilities.astro
│   │   ├── 📄 RoleOverview.astro
│   │   ├── 📄 SkillMatrix.astro
│   │   ├── 📄 Sources.astro
│   │   ├── 📄 SystemDiagnostics.astro
│   │   └── 📄 TechnologyGrid.astro
│   ├── 📁 layouts
│   ├── 📁 pages
│   │   └── 📄 index.astro
│   ├── 📁 scripts
│   │   ├── 📄 boot.ts
│   │   ├── 📄 commands.ts
│   │   └── 📄 terminal.ts
│   └── 📁 styles
│       └── 🎨 global.css
├── ⚙️ .gitignore
├── 📝 ASTRO-README.md
├── 📄 Original-astro.config.mjs
├── 📝 README.md
├── 📄 astro.config.mjs
├── ⚙️ origninal-package.json
├── ⚙️ package-lock.json
├── ⚙️ package.json
├── 📦 personal-docs.7z
└── ⚙️ tsconfig.json
```

---

## Page Structure

The main page is organised around the assignment requirements.

```text
01  Career Profile
02  What the Role Does
03  Common Job Titles
04  Common Responsibilities
05  Skills
06  Education & Certifications
07  Tools & Technologies
08  Employment Opportunities
09  Career Pathway
10  Personal Reflection
11  Sources
12  Interactive Terminal
```

This structure was intentionally designed to make the assignment easy to navigate and assess.

The numbered sections also allow visitors to understand the progression from:

```text
Career
   ↓
Role
   ↓
Responsibilities
   ↓
Skills
   ↓
Education
   ↓
Tools
   ↓
Employment
   ↓
Career Pathway
   ↓
Reflection
```

---


## Technology Stack

### Astro

The website is built using [Astro](https://astro.build).

### TailwindCSS
[TailwindCSS](https://tailwindcss.com) is used for utility-based styling and responsive layout.

### JavaScript

JavaScript is used for interactive functionality such as:<br/>
* Keyboard Navigation<br/>
* Boot Sequence Effects<br/>
* Terminal behaviour<br/>
* Command Interaction<br/>
* System Interface<br/>

### HTML / CSS

HTML and CSS are used to structure the website and style it 


## Running the Project

####Requirements
Before running the project, make sure you have: <br/>
* Node.js installed <br/>
* npm installed<br/>
* A modern web browser<br/>

#####Install Dependencies:

Clone or download the project and navigate into the project directory.<br/>

`cd ict102-assign02-reid`<br/>

##### Install the required dependencies:
`npm install`
##### Start the Development Server
**Run:**
`npm run dev`<br/>
Astro will start a local development server.
**The terminal will provide the local URL, normally:** <br/>
`http://localhost:4321`<br/>
Open that address in a web browser to view the website.

## Building the Project:
Requirements
* Node.js Installed<br/>
* npm installed <br/>
* basic terminal knowledge <br/>
* a Modern web browser<br/>

Then you must:<br/>
`cd ict102-assign02-reid`<br/>
then<br/>
`npm run build`<br/>
The files will be compiled/recompiled into the `/dist` folder.

## Viewing The Project
After much pain and tinkering..I was able to get astro to properly compile everything into a more standard web architecture that would allow the user to open `index.html` and be able to see website properly with all javascript and styling.


**SIMPLY OPEN `index.html` inside the `/dist` folder.**

---

## Sources:
[**Assignment**](https://github.com/BSIT-Academic/ict102-assign02-reid/blob/main/public/ICT%20102%20-%202nd%20Laboratory.pdf)
[**Research-Notes**](https://github.com/BSIT-Academic/ict102-assign02-reid/blob/main/public/ICT-102-Assingment2-DraftingNotes.txt)

### Research Sources
* [Source 1](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm)
* [Source 2](https://niccs.cisa.gov/tools/nice-framework/work-role/data-analysis)
* [Source 3](https://www.cyberseek.org/pathway.html)
* [Source 4](https://www.comptia.org/en-us/blog/the-comptia-cybersecurity-career-pathway-employable-skills-found-here/)
* [Source 5](https://www.comptia.org/en-us/explore-careers/job-roles/cybersecurity-analyst/)
* [Source 6] (https://www.netacad.com/career-paths/splunk-cybersecurity-defense-analyst)
* [Source 7](https://www.coursera.org/articles/cybersecurity-analyst-job-guide)
* [Source 8](https://www.wgu.edu/career-guide/information-technology/cybersecurity-analyst-career.html)
* [Source 9](https://www.edx.org/become/how-to-become-a-cybersecurity-analyst)


### Supplemental/Additional Research Sources
* [Supplemental Source 1](https://www.sans.org/mlp/roadmap-download)
* [Supplemental Source 2](https://www.sans.org/security-resources)
* [Supplemental Source 3](https://www.isc2.org/Insights/2024/02/cybersecurity-career-paths-navigating-the-options)
* [Supplemental Source 4](https://www.isc2.org/certifications/cc)
* [Supplemental Source 5](https://www.pluralsight.com/resources/blog/cybersecurity/cybersecurity-career-guide-2025)
* [Supplemental Source 6](https://www.nu.edu/blog/essential-soft-and-hard-skills-for-cybersecurity-professionals/)

### Images Used:
* [Cool Retro Term](https://itsfoss.com/cool-retro-term/)
* [Network Rack and Professional](https://www.linkedin.com/pulse/main-duties-responsibilities-soc-analyst-what-motivated-kumar)

---

## Academic Integrity

This project is intended as a university assignment.

All research material should be appropriately acknowledged, and external information should not be presented as original work.

Where external sources, images, code examples, libraries, or other materials have been used, they should be credited appropriately according to the requirements of the course or assignment.

---


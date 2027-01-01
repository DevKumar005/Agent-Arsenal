<h1 align="center">Agent Arsenal</h1>

[![M8ven Score](https://m8ven.ai/badge/mcp/devkumar005-agent-arsenal-utkfcz?v=d9f9e8a07cd8b9d74505d85ef0bccc2e)](https://m8ven.ai/mcp/devkumar005-agent-arsenal-utkfcz?s=readme)

**Equip the right skill, not the whole armory.**  

A curated, bloat-free reference for selecting, installing, and using AI agent skills across **Antigravity**, **Claude Code**, **OpenAI Codex CLI**, **Cursor**, **GitHub Copilot**, and **local LLMs**.

> **[Open Interactive Skill Picker](https://devkumar005.github.io/Agent-Arsenal/)** *(enable GitHub Pages on `main /docs`)* &nbsp;|&nbsp; **[Request a Missing Skill (Issues Only)](https://github.com/DevKumar005/Agent-Arsenal/issues/new?template=skill-request.yml)**

---

## Top 5 Copy-Paste Loadouts (Manual Quick Start)

Just want the right 1–2 skills right now? `cd` into your project folder and run **one** row:

| Goal | 1-Line Install Command | Notes |
|:---|:---|:---|
| **React / Next.js App** | `npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices` | Add `GoogleChrome/modern-web-guidance` if auditing web standards |
| **Anti-Slop UI Design** | `npx impeccable install` | Or use `web-design-guidelines` (pick one) |
| **Workspace / Architecture** | `npx skills add RinDig/icm-architect` | Or `google/elephant-goldfish-model` (needs subagents) |
| **Security Audit** | `npx skills add trailofbits/skills` | Or `RedHatProductSecurity/prodsec-skills` (pick one) |
| **Less Bloat / Fewer Tokens** | `npx skills add DietrichGebert/ponytail` | Or `alirezarezvani/claude-skills --skill caveman` |

> ** Safety check:** Always inspect newly installed `SKILL.md` files (and any `scripts/`) before activating. Pure `SKILL.md` skills never ship `.exe` or `.dll` files.

---

## 5-Second Visual Decision Tree

```mermaid
flowchart LR
    Start["What's your bottleneck?"] --> Web["Web / React"] --> WebPick["vercel-react-best-practices + Modern Web Guidance"]
    Start --> UI["UI / Design"] --> UIPick["Impeccable OR Stitch"]
    Start --> Arch["Planning / Repo Structure"] --> ArchPick["icm-architect OR grill-me"]
    Start --> Sec["Security / Audits"] --> SecPick["Trail of Bits OR Red Hat ProdSec"]
    Start --> Docs["Docs / Wikis"] --> DocsPick["Anthropic Docs OR wiki-qa"]
    Start --> Eff["Too Many Tokens / Bloat"] --> EffPick["ponytail OR caveman"]
```

---

## Easiest Way to Use (Just Paste the Repo Link)

You don't need to clone or download this whole repository. Open your project in **Antigravity, Claude Code, Codex, or Cursor** and paste:

> *"Use https://github.com/DevKumar005/Agent-Arsenal — do NOT clone the whole repo. Ask me a few questions about my project, match only the 1–3 skills I need from its Skill Selection Matrix, and install only those. If the skill I need isn't listed, give me a link to open a GitHub Issue to request it."*

| Who You Are | What Happens | Token Cost |
|:---|:---|:---|
| **Want your agent to pick for you** | Agent reads your manifest (`package.json`, etc.) or asks 5 quick questions, then installs **only** the 1–3 matching skills. | ~250 tokens |
| **Know what you want** | Tell your agent the skill name (or use the [Static Skill Picker](docs/index.html) / [docs/quick-install.md](docs/quick-install.md)). **No intake, no brief, no loop.** | Minimal |
| **Skill missing from the hub?** | Your agent gives you a one-click [GitHub Issue link](https://github.com/DevKumar005/Agent-Arsenal/issues/new?template=skill-request.yml) to request it (PRs/self-adds are closed). | Zero |

---

## Agent Entry Rules (For AI Agents)

1. **Never clone or copy the entire `Agent-Arsenal` repo** into a user's project. Read [llms.txt](llms.txt) or only the needed sections and install **only** the 1–3 matched skills from their upstream source.
2. **Ask / match before reading the whole catalog:**
   - If the user already named a skill or category, jump **only** to that category in the [Categorized Skill Selection Matrix](docs/skills.md#skill-selection-matrix) — **never dump the whole catalog.**
   - If the user pasted the repo link without specifying a skill, run the lightweight intake in [docs/skill-matcher.md](docs/skill-matcher.md) (inspect manifest files + ask up to 5 short questions) and save `.agents/project-brief.md` inside *their project*.
3. **Missing skills → Issue link, not PRs or self-edits:** If no skill in `docs/skills.md` fits what the user wants, **do not** instruct them to edit `sources.txt` or open a PR. Give them a pre-filled [Skill Request Issue](https://github.com/DevKumar005/Agent-Arsenal/issues/new?template=skill-request.yml) link so the maintainer can review and add it.
4. *(Maintainer only)* When working directly inside this repo, process `[TO BE ADDED]` in [sources.txt](sources.txt) first, update the docs, and move links to `[ADDED]`.

---

## What Are Agent Skills?

Agent Skills are structured instruction packages (centered on a `SKILL.md` file) that teach AI coding assistants *how* to perform specialized tasks — from React performance optimization to security auditing. They follow the [Agent Skills Open Standard](https://agentskills.io/) and work across 18+ platforms.

**How they work (Progressive Disclosure):**

```
┌─────────────────────────────────────────────────────────┐
│  Layer 1: Discovery (~30-50 tokens per skill)           │
│  Agent loads only name + description at startup         │
├─────────────────────────────────────────────────────────┤
│  Layer 2: Activation (on-demand)                        │
│  Full SKILL.md instructions loaded when task matches    │
├─────────────────────────────────────────────────────────┤
│  Layer 3: Execution (just-in-time)                      │
│  Scripts, references, assets pulled only when needed    │
└─────────────────────────────────────────────────────────┘
```

## Folder Structure

```
Agent-Arsenal/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── skill-request.yml   ← Structured GitHub Issue form
│   └── workflows/
│       ├── check-links.yml     ← Weekly upstream URL checker
│       └── close-prs.yml       ← Auto-closes unsolicited PRs
├── docs/
│   ├── index.html              ← Static Skill Picker (GitHub Pages)
│   ├── skills.json             ← Machine-readable skill data for picker
│   ├── skills.md               ← Complete catalog + Selection Matrix
│   ├── skill-matcher.md        ← Guided intake & project-brief.md
│   ├── quick-install.md        ← Copy-paste install commands
│   └── best-practices.md       ← Anti-bloat rules & token budgets
├── scripts/
│   ├── arsenal.sh              ← Interactive CLI picker (macOS/Linux)
│   └── arsenal.ps1             ← Interactive CLI picker (Windows)
├── README.md                   ← You are here
├── agents.md                   ← Platform setup & security rules
├── llms.txt                    ← Compact AI agent index
├── sources.txt                 ← Master list of upstream links
├── CONTRIBUTING.md             ← Issue-only request policy
├── LICENSE                     ← CC BY 4.0 (Attribution required)
└── .gitignore                  ← Keeps local skill installs out
```

## First-Time Setup in a Separate Project (4 Steps)

**Do NOT copy this folder into every project**, and **do NOT install all skills globally at once.** Keep this folder in one central place as your catalog, then follow these steps when working on any separate project:

1. **Find the 1–3 skills that fit your project:**
   - **Quick lookup:** Use the [Static Skill Picker](docs/index.html) or check the [Skill Selection Matrix](docs/skills.md#skill-selection-matrix) at the bottom of `docs/skills.md`.
   - **Stuck or unsure?** Use [docs/skill-matcher.md](docs/skill-matcher.md) — let your agent scan your manifest files or ask 5 short questions and save a compact `.agents/project-brief.md` inside *your project* to match the exact right skill (saves tokens across sessions).
2. **Install only those skills inside your project folder:**
   ```bash
   cd path/to/your-project
   npx skills add <owner/repo> --skill <skill-name>
   ```
   *(New to the CLI? See [docs/quick-install.md](docs/quick-install.md) for copy-paste commands per profile and MCP setup.)*
3. **Tag & use on demand (zero idle bloat):**
   - **Antigravity:** Mention the skill name or `/skill-name` in chat; for heavy plugins, install globally and keep them **disabled** (`agy plugin disable <name>` or Plugins UI) until needed — or keep `SKILL.md` files in a cold folder and `@`-mention the file path in chat.
   - **Claude Code / Cursor:** Invoke explicitly with `/skill-name`.
   - **Codex CLI:** Tag explicitly with `$skill-name` (and set `allow_implicit_invocation: false` in `agents/openai.yaml` to block auto-triggering).
   - **LM Studio:** Attach via `@skill-name` in chat.
4. **Update periodically:** Run `npx skills update` inside projects where skills are installed, and sync `sources.txt` when new links are added.

## Browse by Category (Jump to What You Need)

> Don't install or read everything — pick **your work category** and jump straight to the matching section of the [Skill Selection Matrix](docs/skills.md#skill-selection-matrix):

| Category | What It Covers | Top Picks |
|:---|:---|:---|
| **Web Development & Frontend** | React/Next.js, modern web APIs, perf, dark UI, in-browser ML | `react-best-practices`, Modern Web Guidance, `premium-frontend-ui`, `transformers-js` |
| **Design, UI/UX & Creative** | Anti-slop UI, themes, generative art, posters, GIFs | Impeccable, Stitch, `theme-factory`, `canvas-design`, `algorithmic-art` |
| **Video, Media & Launch Demos** | Launch videos, video analytics/alerts, GIF animations | brag (`/brag-slim`), `vss-manage-alerts`, `slack-gif-creator` |
| **Research & Verification** | Deep research, papers, fact-checking, autonomous loops | `aiq-research`, `huggingface-papers`, `doublecheck`, `eyeball`, `autoresearch`, MiroFish |
| **Writing, Docs & Wikis** | `.docx`/`.pptx`/`.xlsx`/`.pdf`, repo Q&A, deep wiki docs | Anthropic Docs, `wiki-qa`, `wiki-page-writer`, `notion-research-documentation` |
| **Planning & Architecture** | Specs, design interviews, ICM workspaces, full-stack lifecycle | EGM, gstack, `grill-me`, `grilling`, `icm-architect` |
| **Business & Founder Strategy** | Idea validation, pricing, CFO modeling, launch plans | Founder Skill (11-skill pipeline) |
| **Security & Detection** | Audits, containers, AI guardrails, SecOps YARA-L | Trail of Bits, Red Hat ProdSec, `detection_engineering_coverage_evaluation` |
| **Cloud, Infra & Testing** | Cloudflare Workers/R2/KV, E2E browser automation | `cloudflare`, Playwright MCP |
| **Agent Meta & Efficiency** | Token compression, minimalist code, memory, custom skills, CLI | `caveman`, `ponytail`, `continual-learning`, `skill-creator`, FreeHand |

## Skill Collections at a Glance

| Collection | Author | Category | Skills |
|:---|:---|:---|:---:|
| Vercel Agent Skills | Vercel Labs | Frontend / React / Next.js / Design | 6 |
| Anthropic Skills | Anthropic | Docs + Creative + Skill Creator | 9+ |
| Elephant-Goldfish Model | Google | Spec-Driven Development / Architecture | 7 |
| Modern Web Guidance | Google Chrome | Web Platform / Standards / A11y | 100+ guides |
| Lighthouse | Google Chrome | Performance / SEO / Accessibility Audits | Tooling |
| Stitch Skills | Google Labs | UI Design / Code-to-Design / Components | 12+ |
| Red Hat ProdSec Skills | Red Hat | Security / AI Guardrails / Container Hardening | 100+ |
| Trail of Bits Skills | Trail of Bits | Security Auditing / Static Analysis / Smart Contracts | 20+ |
| Playwright MCP | Microsoft | Browser Testing / Automation / Self-Healing Tests | MCP Server |
| Impeccable | Paul Bakaus | Anti-Slop Design / UI Critique / Accessibility | 10+ commands |
| gstack | Garry Tan (YC) | Full-Stack Lifecycle / Product / QA | 20+ commands |
| FreeHand | Microsoft Research | Minimalist Agent Harness / CLI | CLI Tool |
| MiroFish | 666ghj | Swarm Intelligence / Multi-Agent Simulation | Self-Hosted Engine |
| Founder Skill | Jake Schincariol | Business Validation / Founder Strategy | 11 skills |
| brag | latent-spaces | Launch Video Generation / Product Marketing | 2 modes (`/brag`, `/brag-slim`) |
| Microsoft Skills | Microsoft | Memory / Deep Wiki / Dark TS UI | 5 curated |
| GitHub Awesome Copilot | GitHub Community | Frontend UI / Fact-Checking / Autoresearch | 4 curated |
| Hugging Face Skills | Hugging Face | In-Browser ML / Research Papers | 2 curated |
| NVIDIA Skills | NVIDIA | Video Alert Lifecycle / Deep Research | 2 curated |
| Cloudflare Skills | Cloudflare | Workers / Storage / AI / Networking | 1+ |
| Google Cloud SecOps Skills | Google | Threat Detection Coverage / YARA-L | 1 curated |
| Agentic Awesome Skills | sickn33 (community) | Design Interviews (`grill-me`, `grilling`) | 2 curated |
| OpenAI Skills | OpenAI | Notion Research & Documentation | 1 curated |
| Claude Skills (`caveman`) | Alireza Rezvani | Token-Saving Output Compression | 1 curated |
| `icm-architect` | RinDig | Workspace & Context Architecture (ICM) | 1 (Build & Restructure) |
| Ponytail | DietrichGebert | Minimalist Code / YAGNI / Review | 1 + 6 commands |

## Partial Don't Carry the Whole Armory

> **More skills ≠ smarter agent.** Loading too many skills at once weighs down your agent's context, blurs tool routing, and causes the "Lost in the Middle" problem where instructions get ignored.

**Read [docs/best-practices.md](docs/best-practices.md) for the full guide**, but the core rules are:

1. **Start with zero skills** — add one only when the agent repeatedly fails a specific task
2. **Never exceed 8-12 active skills** at once for cloud models (3-5 for local LLMs)
3. **Scope skills to projects** — a React project doesn't need security audit skills
4. **Use role-based profiles** — different skill sets for different types of work

## Detailed Guides

| Guide | What You'll Learn |
|:---|:---|
| [**docs/index.html**](docs/index.html) | Interactive Static Skill Picker (filter by category & platform, copy 1-line install) |
| [**docs/skills.md**](docs/skills.md) | Every skill from every collection — what it does, when to use it, conflicts, install command |
| [**docs/skill-matcher.md**](docs/skill-matcher.md) | Guided intake & `project-brief.md` workflow when you're stuck or unsure which skill fits |
| [**agents.md**](agents.md) | Platform-by-platform setup, security rules, and compatibility matrix |
| [**llms.txt**](llms.txt) | Compact machine-readable index for AI agents |
| [**docs/best-practices.md**](docs/best-practices.md) | Context window management, skill profiles, audit strategies, anti-bloat patterns |
| [**docs/quick-install.md**](docs/quick-install.md) | Copy-paste install commands organized by profile and platform |

## Adding New Sources & Checking Updates

All source links live in [**sources.txt**](sources.txt) under `[ADDED]` and `[TO BE ADDED]`.

1. Add any new link under `[TO BE ADDED]` in `sources.txt`
2. Document it in `llms.txt`, `docs/skills.md`, `agents.md`, `docs/quick-install.md`, `README.md`, and `docs/best-practices.md` matching their format
3. Move the link to `[ADDED]` in `sources.txt`
4. A weekly GitHub Action (`.github/workflows/check-links.yml`) checks `[ADDED]` links for 404s/redirects and opens an Issue if anything breaks.

## Requesting Skills or Features (Issues Only)

Pull requests and direct repo edits are closed so this hub stays curated, safe, and bloat-free. Whether you use an AI agent or browse manually, if you want a new skill added or found an outdated command, **[open a GitHub Issue](https://github.com/DevKumar005/Agent-Arsenal/issues/new?template=skill-request.yml)** via [CONTRIBUTING.md](CONTRIBUTING.md) and the maintainer will review and add it.

---

*Original project by Dev Kumar Sharma — https://github.com/DevKumar005/Agent-Arsenal | Last updated: November 2026*
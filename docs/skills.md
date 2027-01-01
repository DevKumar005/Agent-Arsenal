# The Arsenal Catalog

> Every skill, MCP server, and tool in the collection — what it does, when to deploy it, when to leave it on the rack, token cost, and how to install it.  
> **Canonical Upstream Hub:** https://github.com/DevKumar005/Agent-Arsenal

---

## Table of Contents

- [1. Vercel Agent Skills](#1-vercel-agent-skills)
- [2. Anthropic Skills](#2-anthropic-skills)
- [3. Elephant-Goldfish Model (EGM)](#3-elephant-goldfish-model-egm)
- [4. Modern Web Guidance](#4-modern-web-guidance)
- [5. Google Lighthouse](#5-google-lighthouse)
- [6. Stitch Skills (Google Labs)](#6-stitch-skills-google-labs)
- [7. Red Hat Product Security Skills](#7-red-hat-product-security-skills)
- [8. Trail of Bits Security Skills](#8-trail-of-bits-security-skills)
- [9. Playwright MCP](#9-playwright-mcp)
- [10. Impeccable (Anti-Slop Design)](#10-impeccable-anti-slop-design)
- [11. gstack (Full-Stack Lifecycle)](#11-gstack-full-stack-lifecycle)
- [12. FreeHand (Microsoft)](#12-freehand-microsoft)
- [13. MiroFish (Swarm Intelligence Engine)](#13-mirofish-swarm-intelligence-engine)
- [14. Founder Skill](#14-founder-skill)
- [15. brag (Launch Video Skill)](#15-brag-launch-video-skill)
- [16. Microsoft Skills (Memory, Deep Wiki & Dark TS UI)](#16-microsoft-skills-memory-deep-wiki--dark-ts-ui)
- [17. GitHub Awesome Copilot Skills](#17-github-awesome-copilot-skills)
- [18. Hugging Face Skills](#18-hugging-face-skills)
- [19. NVIDIA Skills](#19-nvidia-skills)
- [20. Cloudflare Skills](#20-cloudflare-skills)
- [21. Google Cloud SecOps Skills](#21-google-cloud-secops-skills)
- [22. Agentic Awesome Skills (`grill-me`, `grilling`)](#22-agentic-awesome-skills-grill-me-grilling)
- [23. OpenAI Skills (`notion-research-documentation`)](#23-openai-skills-notion-research-documentation)
- [24. Claude Skills (`caveman`)](#24-claude-skills-caveman)
- [25. `icm-architect` (Interpretable Context Methodology)](#25-icm-architect-interpretable-context-methodology)
- [26. Ponytail (Minimalist Senior Dev & Code Efficiency)](#26-ponytail-minimalist-senior-dev--code-efficiency)
- [Categorized Skill Selection Matrix](#skill-selection-matrix)

---

## How to Pick, Install & Tag Any Skill (Quick Flow)

> **Working in a separate project and unsure which skill fits?** Jump straight to the [Skill Selection Matrix](#skill-selection-matrix) below — or use [skill-matcher.md](skill-matcher.md) to build a compact `project-brief.md` inside your project so an agent picks the exact 1–3 skills for you.

1. **Install inside your project folder** (`cd your-project && npx skills add <owner/repo> --skill <name>`).
2. **Use / Tag on demand:**
   - **Auto-trigger:** Prompt naturally on the matching task (agents match the skill's `description`).
   - **Explicit tag:** `/skill-name` (Claude Code, Cursor, Antigravity slash commands), `$skill-name` (Codex CLI), `@skill-name` (LM Studio), or name the skill / `@`-reference its `SKILL.md` in Antigravity.

> ** Security & Supply-Chain Trust:**
> - **Verify upstream `owner/repo`:** Never run `curl ... | sh` or `npx` from unverified forks — confirm the `owner/repo` matches [sources.txt](../sources.txt).
> - **Inspect before activating:** Read newly installed `SKILL.md` files (and any `scripts/` folder) for unexpected shell or network commands.
> - **No native binaries:** Pure `SKILL.md` skills never ship `.exe` or `.dll` files.

---

## 1. Vercel Agent Skills

**Category:** Frontend Development / React / Next.js / Design
**Install all:** `npx skills add vercel-labs/agent-skills`
**How to use:** After installing in your React/Next.js project, prompt naturally (e.g., *"review this component with `vercel-react-best-practices`"* or *"deploy with `deploy-to-vercel`"*) or tag explicitly (`/skill-name` in Claude/Cursor, `$skill-name` in Codex).

> The `vercel-labs/skills` repo is the **CLI tool** (`npx skills`) used to install these. The `vercel-labs/agent-skills` repo contains the actual skill content.

---

### 1.1 `vercel-react-best-practices`

| Field | Detail |
|:---|:---|
| **What it does** | 40+ rules across 8 categories for React and Next.js performance optimization — hooks best practices, bundle optimization, data fetching patterns, eliminating render waterfalls |
| **When to use** | Any React/Next.js project where you care about performance, code quality, or following current React 19 patterns |
| **When NOT to use** | Vue, Svelte, Angular, or vanilla JS projects; pure backend/API work |
| **Token impact** | Medium (~2-3K tokens when activated) |
| **Install** | `npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices` |

**Key capabilities:**
- Prevents common anti-patterns (unnecessary re-renders, prop drilling)
- Guides proper Server Component vs Client Component decisions
- Optimizes data fetching to prevent waterfall chains
- Enforces bundle splitting and lazy loading

---

### 1.2 `vercel-composition-patterns`

| Field | Detail |
|:---|:---|
| **What it does** | Advanced React composition patterns that scale — compound components, render props, React 19 patterns, avoiding boolean prop proliferation |
| **When to use** | Building reusable component libraries, complex UI systems, or refactoring prop-heavy components |
| **When NOT to use** | Simple one-off pages; non-React projects |
| **Token impact** | Low-Medium (~1.5-2K tokens) |
| **Install** | `npx skills add vercel-labs/agent-skills --skill vercel-composition-patterns` |

---

### 1.3 `vercel-react-view-transitions`

| Field | Detail |
|:---|:---|
| **What it does** | Guides implementation of native View Transition API for smooth page/route transitions, shared element animations, and list reorder effects |
| **When to use** | Adding polished animations to React/Next.js apps; building SPA-like page transitions |
| **When NOT to use** | Static sites, server-rendered pages with no client-side transitions |
| **Token impact** | Low (~1-1.5K tokens) |
| **Install** | `npx skills add vercel-labs/agent-skills --skill vercel-react-view-transitions` |

---

### 1.4 `web-design-guidelines`

| Field | Detail |
|:---|:---|
| **What it does** | Comprehensive web design standards for building polished, high-end interfaces — anti-slop layouts, typography, spacing, color systems |
| **When to use** | Any frontend project where visual quality matters; building landing pages, marketing sites, dashboards |
| **When NOT to use** | Backend-only work; projects with an existing strict design system; use Impeccable instead if you want audit + critique commands |
| **Token impact** | Medium (~2-3K tokens) |
| **Install** | `npx skills add vercel-labs/agent-skills --skill web-design-guidelines` |

---

### 1.5 `vercel-react-native-skills`

| Field | Detail |
|:---|:---|
| **What it does** | React Native and Expo best practices — list performance, animations, native modules, platform-specific optimizations |
| **When to use** | React Native / Expo mobile development |
| **When NOT to use** | Web-only projects; Flutter, SwiftUI, or Kotlin projects |
| **Token impact** | Medium (~2K tokens) |
| **Install** | `npx skills add vercel-labs/agent-skills --skill vercel-react-native-skills` |

---

### 1.6 `deploy-to-vercel`

| Field | Detail |
|:---|:---|
| **What it does** | Teaches agents to instantly deploy apps to Vercel — auto-detects frameworks, returns preview URLs |
| **When to use** | Deploying any web app to Vercel; getting preview deployments during development |
| **When NOT to use** | Deploying to AWS, GCP, Cloudflare, Netlify, or self-hosted |
| **Token impact** | Low (~1K tokens) |
| **Install** | `npx skills add vercel-labs/agent-skills --skill deploy-to-vercel` |

---

## 2. Anthropic Skills

**Category:** Document Creation, Editing & Skill Authoring
**Install (Claude Code):** `/plugin marketplace add anthropics/skills`
**How to use:** For `docx`, `pptx`, `xlsx`, and `pdf`, simply ask Claude to create/parse that file type (works best in Claude Code's sandbox). For `skill-creator`, prompt: *"Use the skill-creator skill to build a skill for..."*

---

### 2.1 `docx` — Word Document Creation

| Field | Detail |
|:---|:---|
| **What it does** | Generates and modifies professional `.docx` / `.dotx` files — tables of contents, headers/footers, letterheads, structured corporate layouts, styling guidelines |
| **When to use** | Creating reports, proposals, letters, contracts, or any structured Word document |
| **When NOT to use** | Simple markdown notes; spreadsheet or slide work |
| **Token impact** | High (~3-5K tokens, includes code execution scripts) |
| **Install** | `/plugin install document-skills@anthropic-agent-skills` (Claude Code) |

---

### 2.2 `pptx` — PowerPoint Presentation Creation

| Field | Detail |
|:---|:---|
| **What it does** | Creates, parses, and modifies `.pptx` / `.potx` files — slide structuring, pitch decks, layout constraints, font rules, speaker notes |
| **When to use** | Generating presentations, pitch decks, training materials |
| **When NOT to use** | Web slides (reveal.js, etc.); pure data work |
| **Token impact** | High (~3-5K tokens) |
| **Install** | `/plugin install document-skills@anthropic-agent-skills` (Claude Code) |

---

### 2.3 `xlsx` — Excel Spreadsheet Generation

| Field | Detail |
|:---|:---|
| **What it does** | Creates spreadsheets with data, formulas, formatting — rows, columns, data grids, structured calculations |
| **When to use** | Generating data reports, budgets, inventory sheets, analytics exports |
| **When NOT to use** | Simple CSV output; database queries |
| **Token impact** | Medium-High (~2-4K tokens) |
| **Install** | `/plugin install document-skills@anthropic-agent-skills` (Claude Code) |

---

### 2.4 `pdf` — PDF Parsing & Document Handling

| Field | Detail |
|:---|:---|
| **What it does** | Inspects, reads, extracts, and interacts with PDF files — form field filling, layout analysis, content extraction |
| **When to use** | Processing PDF invoices, extracting data from forms, analyzing document layouts |
| **When NOT to use** | Creating PDFs from scratch (use docx + export); simple text extraction |
| **Token impact** | Medium (~2-3K tokens) |
| **Install** | `/plugin install document-skills@anthropic-agent-skills` (Claude Code) |

---

### 2.5 `skill-creator` — Meta-Skill for Authoring New Skills

| Field | Detail |
|:---|:---|
| **What it does** | Guides you through creating, testing, benchmarking, and iteratively improving custom `SKILL.md` files. Generates proper frontmatter, test cases, and variance analysis (with-skill vs without-skill) |
| **When to use** | Building a new custom skill for your team or project; optimizing an existing skill's trigger accuracy |
| **When NOT to use** | Using pre-made skills that already work well; one-off prompt engineering |
| **Token impact** | Medium (~2-3K tokens) |
| **Install** | `cp -R /tmp/agenticskills/skills/skill-creator ~/.claude/skills/` or via plugin marketplace |

**Key capabilities:**
- Scaffolds properly formatted `SKILL.md` with accurate frontmatter
- Generates test prompts and expected outputs (evals)
- Benchmarks performance with vs without the skill
- Iterative improvement mode for edge cases

---

### 2.6 `algorithmic-art` — Generative Art with `p5.js`

| Field | Detail |
|:---|:---|
| **Category** | Design, UI/UX & Creative Assets |
| **What it does** | Creates generative and algorithmic art (flow fields, particle systems, seeded randomness) using `p5.js` driven by a structured algorithmic philosophy |
| **When to use** | Building interactive generative visuals, hero backgrounds, or creative coding art pieces |
| **When NOT to use** | Standard business UI layouts or data charts |
| **Install** | `npx skills add anthropics/skills --skill algorithmic-art` |

---

### 2.7 `theme-factory` — Curated Fonts & Color Palettes

| Field | Detail |
|:---|:---|
| **Category** | Design, UI/UX & Creative Assets |
| **What it does** | Provides curated font pairings and color palettes to consistently style UIs, documents, landing pages, and slide decks |
| **When to use** | Applying a cohesive visual theme quickly across an app, report, or deck |
| **When NOT to use** | Projects with a locked corporate brand system already defined |
| **Install** | `npx skills add anthropics/skills --skill theme-factory` |

---

### 2.8 `canvas-design` — Static Posters & Visual Compositions

| Field | Detail |
|:---|:---|
| **Category** | Design, UI/UX & Creative Assets |
| **What it does** | Designs high-resolution static visual compositions and posters exported as `.png` or `.pdf` using a structured design philosophy |
| **When to use** | Creating posters, cover graphics, social cards, or print-ready static visuals |
| **When NOT to use** | Interactive web apps or animated videos |
| **Install** | `npx skills add anthropics/skills --skill canvas-design` |

---

### 2.9 `slack-gif-creator` — Optimized Animated GIFs

| Field | Detail |
|:---|:---|
| **Category** | Video, Media & Launch Demos / Design & Creative |
| **What it does** | Builds, validates, and compresses custom animated GIFs and emoji animations tailored to Slack's dimension, color, and file-size limits |
| **When to use** | Making custom Slack emojis, lightweight reaction GIFs, or tiny looped product previews |
| **When NOT to use** | Full HD launch videos (use `brag` instead) |
| **Install** | `npx skills add anthropics/skills --skill slack-gif-creator` |

---

## 3. Elephant-Goldfish Model (EGM)

**Category:** Spec-Driven Development / Architecture Reviews
**Install:** `npx skills add google/elephant-goldfish-model`
**How to use:** Run the slash commands in sequence during design: `/egm-brainstorm` → `/egm-draft` → `/egm-review` → `/egm-resolve` → implement → `/egm-drift-report`.

> **Philosophy:** Separate design from implementation. The "Elephant" (long-context session) brainstorms and drafts specs. The "Goldfish" (stateless reviewers) audit specs with fresh eyes. Requires subagent support (Antigravity, Claude Code, Codex only).

---

### 3.1 `/egm-brainstorm`

| Field | Detail |
|:---|:---|
| **What it does** | Interactively explores a problem space with the "elephant" context session; produces an initial concept brief |
| **When to use** | Starting a new feature, product, or system design; green-field architecture |
| **When NOT to use** | Bug fixes; small UI tweaks; well-defined implementation tasks |
| **Token impact** | Low (trigger only, ~500 tokens) |

### 3.2 `/egm-draft`

| Field | Detail |
|:---|:---|
| **What it does** | Translates a brief or technical notes into a structured, formal Markdown software design document |
| **When to use** | After brainstorming, when you need a reviewable design doc |
| **When NOT to use** | Directly implementing code; documentation of existing systems |
| **Token impact** | Medium (~2K tokens) |

### 3.3 `/egm-review`

| Field | Detail |
|:---|:---|
| **What it does** | Deploys independent, zero-context "goldfish" reviewer subagents that audit the spec cold — exposing blind spots, unstated assumptions, over-engineering |
| **When to use** | Before implementing any significant design; catching architectural flaws early |
| **When NOT to use** | Code reviews (use linters/tests); trivial changes |
| **Token impact** | High (spawns subagents, ~3-5K tokens total) |

### 3.4 `/egm-resolve`

| Field | Detail |
|:---|:---|
| **What it does** | Works through feedback and risks highlighted by goldfish reviewers to refine the spec |
| **When to use** | After `/egm-review` surfaces issues |
| **When NOT to use** | If review passed cleanly |
| **Token impact** | Medium (~2K tokens) |

### 3.5 `/egm-review-loop`

| Field | Detail |
|:---|:---|
| **What it does** | Manages multi-round review cycles with custom standards; supports non-software documents |
| **When to use** | Complex specs needing multiple review passes; policy or compliance documents |
| **When NOT to use** | Simple one-shot reviews |
| **Token impact** | High (multiple rounds) |

### 3.6 `/egm-bootstrap`

| Field | Detail |
|:---|:---|
| **What it does** | Scans an existing codebase to bootstrap or update documentation for legacy components |
| **When to use** | Onboarding to an undocumented codebase; creating specs for existing systems |
| **When NOT to use** | Green-field projects; already documented systems |
| **Token impact** | High (codebase scanning) |

### 3.7 `/egm-drift-report`

| Field | Detail |
|:---|:---|
| **What it does** | Compares final implementation code diff against the approved spec to check for implementation "drift" |
| **When to use** | After implementation, before merging; CI/CD spec compliance checks |
| **When NOT to use** | Pre-implementation phases |
| **Token impact** | Medium (~2K tokens) |

---

## 4. Modern Web Guidance

**Category:** Web Platform Standards / Browser APIs / Accessibility / Performance
**Install:** `npx modern-web-guidance@latest install` or `npx skills add GoogleChrome/modern-web-guidance`

> **Why this exists:** LLMs are trained on massive amounts of *outdated* web code. This skill injects expert-curated modern web platform knowledge from Google Chrome, Microsoft Edge, Mozilla, and MDN.

---

### How It Works (Dynamic Guide System)

Unlike other skills with fixed instructions, Modern Web Guidance operates as a **searchable database** of hundreds of guides:

| Command | What it does |
|:---|:---|
| `search "<query>"` | Look up a 2-5 word action query (e.g., "light dismiss dialog") |
| `retrieve "<guide-id>"` | Pull precise implementation docs for a specific modern API or pattern |
| `legacy-scan <path>` | Scan a codebase for outdated patterns, redundant libraries, dead polyfills |

### Coverage Areas

| Area | Examples |
|:---|:---|
| **Modern Browser APIs** | Native `<dialog>`, `<popover>`, CSS Anchor Positioning, Container Queries, View Transitions |
| **Accessibility** | Keyboard focus management (`inert`), form validation, `prefers-reduced-motion` |
| **Performance** | LCP optimization, INP task scheduling, speculation rules, loading primitives |
| **Security** | HTML sanitization, CSP policies, Passkey credential management |
| **Layout & Styling** | CSS Grid, modern selectors, logical properties, color functions |

### Token Impact
- **Discovery:** Very low (~50 tokens for the index)
- **Per-guide retrieval:** Low-Medium (~500-2K tokens per guide)
- **This is the ideal skill architecture** — it loads almost nothing until needed

---

## 5. Google Lighthouse

**Category:** Web Quality Audits (Performance, Accessibility, SEO, Best Practices)
**Install:** `npm install -g lighthouse` or use Chrome DevTools MCP

> Lighthouse is primarily a **tool** rather than a SKILL.md package, but it has skill integrations and MCP server bindings that allow agents to run audits programmatically.

---

### Capabilities

| Capability | Detail |
|:---|:---|
| **Performance Audits** | Core Web Vitals (LCP, CLS, INP), loading speed, rendering metrics |
| **Accessibility Audits** | ARIA compliance, color contrast, keyboard navigation (axe-core rules) |
| **SEO Audits** | Meta tags, crawlability, structured data, mobile-friendliness |
| **Best Practices Audits** | HTTPS, vulnerable libraries, modern APIs, image optimization |
| **Stack Packs** | Framework-specific advice for React, WordPress, Angular, etc. |

### Agent Workflow (Closed-Loop Audit Cycle)

```
1. Establish Baseline  →  Run `lighthouse <URL> --output json`
2. Analyze Failures    →  Parse failing audits from JSON report
3. Localize & Fix      →  Map DOM selectors to source files
4. Verify              →  Re-run audit to confirm improvement
```

### How to Use with Agents

| Method | Setup |
|:---|:---|
| **CLI Tool** | `npm install -g lighthouse` → agent runs `lighthouse <url> --output json` |
| **Chrome DevTools MCP** | Enables live browser interaction + `lighthouse_audit` commands |
| **Node Module** | Programmatic integration via `import lighthouse from 'lighthouse'` |
| **Lighthouse CI** | GitHub Actions integration for PR-based regression blocking |

### Token Impact
- Lighthouse itself is a tool, not a SKILL.md — zero discovery tokens
- When used via MCP or CLI, the agent receives JSON output (~1-5K tokens per report)

---

## 6. Stitch Skills (Google Labs)

**Category:** UI Design / Code-to-Design / Design-to-Code
**Install:** `npx skills add google-labs-code/stitch-skills`
**How to use:** Connect the Stitch MCP server first, then ask your agent to invoke the specific workflow (e.g., *"use `enhance-prompt` then `generate-design` for a settings page"*, or *"convert this Stitch screen using `react-components`"*).

> **Prerequisite:** These skills require the **Stitch MCP server** to be registered in your agent environment. They don't function standalone.

---

### Design Plugin (`stitch-design`)

| Skill | What it does | When to use |
|:---|:---|:---|
| `generate-design` | Generates high-fidelity UI screens from text prompts, sketches, or reference images | Starting a new UI from scratch or a rough concept |
| `code-to-design` | Converts existing frontend code into a structured Stitch design | Reverse-engineering existing UIs into editable designs |
| `manage-design-system` | Handles design tokens, themes, and design system elements | Maintaining consistent design language across projects |
| `extract-design-md` | Analyzes apps to extract design tokens into a `DESIGN.md` format | Documenting an existing app's design system |
| `extract-static-html` | Extracts static HTML from running web applications | Creating snapshots of live apps |
| `upload-to-stitch` | Uploads local assets/images/code to an active Stitch project | Importing existing assets into Stitch |

### Build Plugin (`stitch-build`)

| Skill | What it does | When to use |
|:---|:---|:---|
| `react-components` | Converts Stitch UI screens into clean React/React Native components | Turning approved designs into production code |
| `remotion` | Generates walkthrough/preview videos of UI flows | Creating demo videos or walkthroughs |
| `shadcn-ui` | Integration with shadcn/ui component library | Building with shadcn/ui component system |

### Utilities Plugin (`stitch-utilities`)

| Skill | What it does | When to use |
|:---|:---|:---|
| `enhance-prompt` | Expands vague UI prompts into structured, Stitch-optimized prompts | When your design prompt is too vague |
| `design-md` | Creates standard `DESIGN.md` documentation for design systems | Establishing design system documentation |

---

## 7. Red Hat Product Security Skills

**Category:** Application Security / AI Agent Guardrails / Container Hardening
**Install:** `npx skills add RedHatProductSecurity/prodsec-skills`
**How to use:** Install only the specific security sub-skills you need (avoid loading all 100+ at once), then tag or reference them during security-sensitive coding or PR reviews (e.g., *"review this Dockerfile and auth flow using the prodsec skills"*).

> 100+ security skills covering secure development, AI-generated code reviews, agent-to-agent authentication, container hardening, and enterprise security baselines.

---

| Field | Detail |
|:---|:---|
| **What it does** | Embeds expert security recommendations directly into agent workflows — input/output sanitization, OIDC, container hardening, secrets detection, differential security reviews, and AI-specific guardrails (mTLS/SPIFFE for agent auth, MCP server protection) |
| **When to use** | Any project handling sensitive data, auth flows, container deployments, or CI/CD pipelines; hardening AI agent integrations themselves |
| **When NOT to use** | Pure frontend/UI work with no security surface; toy/prototype projects with no production intent |
| **Token impact** | Variable — 100+ skills total, but use progressive disclosure to load only relevant ones |
| **Platforms** | Antigravity Yes, Claude Code Yes, Codex Yes, Cursor Yes, Copilot Yes, Local LLMs Partial (pick 1-2 skills only) |

**Key sub-categories:**
- **Secure Development:** Input validation, auth patterns, OIDC, operator security
- **AI Systems Security:** Agent-to-agent auth, MCP server protection, AI code review guardrails
- **Testing & Auditing:** Differential reviews, cargo-fuzz harnesses, dependency audits
- **Container Security:** Hardening, secrets detection, enterprise baselines (`ge-core` set)

---

## 8. Trail of Bits Security Skills

**Category:** Security Auditing / Static Analysis / Smart Contract Security
**Install:** `npx skills add trailofbits/skills`
**How to use:** Install only the specific audit skill matching your target (e.g., `agentic-actions-auditor` for GitHub Actions, `audit-context-building` for code audits), then explicitly invoke it before merging or deploying.

> Enterprise-grade security audit skills from one of the world's top security research firms.

---

| Field | Detail |
|:---|:---|
| **What it does** | Turns AI agents into specialized security reviewers — structured code audits, vulnerability research, static analysis (CodeQL, Semgrep), GitHub Actions auditing, smart contract security, false-positive verification |
| **When to use** | Security audits, code reviews before production, CI/CD security hardening, smart contract development, pre-merge vulnerability scanning |
| **When NOT to use** | General feature development; non-security-critical projects; local LLMs (too complex) |
| **Token impact** | Medium-High per skill (~2-4K tokens); install only the specific audit skills you need |
| **Platforms** | Antigravity Yes, Claude Code Yes, Codex Yes, Cursor Partial, Copilot Partial, Local LLMs No |

**Key skills:**
- `agentic-actions-auditor` — Audits GitHub Actions workflows for security vulnerabilities
- `audit-context-building` — Line-by-line code analysis for bug hunting
- `fp-check` — Systematic false-positive verification with gate reviews
- Static analysis integration (CodeQL, Semgrep)
- Smart contract security toolkits (multi-blockchain)

---

## 9. Playwright MCP

**Category:** Browser Testing / Automation / Self-Healing Test Specs
**Install:** `npx @playwright/mcp@latest` (MCP server, not a SKILL.md)

> An MCP server that gives AI agents direct browser control using structured accessibility snapshots (not screenshots/vision). Token-efficient, deterministic, and fast.

---

| Field | Detail |
|:---|:---|
| **What it does** | Exposes browser automation to AI agents via MCP — navigate pages, interact with elements using semantic locators, run assertions, generate Playwright test specs, and self-heal broken tests |
| **When to use** | Writing E2E tests, verifying UI implementations in a real browser, automating repetitive browser workflows, testing auth flows |
| **When NOT to use** | Static code analysis; backend-only testing; when you need screenshot-based visual regression (use a vision model instead) |
| **Token impact** | Zero discovery tokens (MCP, not SKILL.md). ~1-3K tokens per accessibility snapshot response |
| **Platforms** | Antigravity Yes, Claude Code Yes, Codex Yes, Cursor Yes, Copilot Partial, Local LLMs No |

**Setup by platform:**

| Platform | Command |
|:---|:---|
| **Claude Code** | `claude mcp add playwright npx @playwright/mcp@latest` |
| **VS Code / Cursor** | Add to `mcp.json`: `{"mcpServers": {"playwright": {"command": "npx", "args": ["@playwright/mcp@latest"]}}}` |
| **Antigravity** | Configure MCP server in Antigravity settings |

**Three layers of Playwright agent integration:**
1. **MCP Server** — Live exploratory testing, form filling, UI verification
2. **Test Agents** (`npx playwright init-agents`) — Auto-generate `.spec.ts` files with Planner + Generator + Healer subagents
3. **CLI** (`npx playwright cli`) — Token-efficient shell commands for coding agents

---

## 10. Impeccable (Anti-Slop Design)

**Category:** Design Quality / UI Critique / Accessibility Auditing
**Install:** `npx impeccable install`

> Solves "AI slop" — the tendency for coding models to default to generic Inter fonts, purple-to-blue gradients, and monotonous card layouts. Gives agents a shared design vocabulary.

---

| Field | Detail |
|:---|:---|
| **What it does** | Provides precise design commands (`/impeccable init`, `critique`, `audit`, `typeset`, `layout`, `colorize`, `animate`, `polish`, `harden`) plus a deterministic Rust-based slop detector (`npx impeccable detect`) with 60+ rule-based checks |
| **When to use** | Any frontend project where you care about visual quality and unique design character; fighting generic "AI slop" layouts; accessibility audits |
| **When NOT to use** | Backend-only work; projects using a strict pre-existing design system with its own enforcement tools |
| **Token impact** | Medium (~2-3K tokens when activated) |
| **Platforms** | Antigravity Yes, Claude Code Yes, Codex Yes, Cursor Yes, Copilot Yes, Local LLMs Partial |

**Key commands:**
- `/impeccable init` — Sets up `PRODUCT.md` + `DESIGN.md` for your project
- `/impeccable critique` — Scores layout against usability heuristics
- `/impeccable audit` — Checks accessibility (WCAG), performance, responsiveness
- `/impeccable harden` — Handles edge cases: text overflow, empty slots, error states
- `/typeset`, `/layout`, `/colorize`, `/animate`, `/polish` — Targeted layer tweaks
- `npx impeccable detect` — Standalone rule-based scanner (no LLM needed, 60+ checks)

**How it differs from `web-design-guidelines` (Vercel):**
- `web-design-guidelines` = passive rules the agent follows while coding
- Impeccable = active commands you invoke + a standalone CLI scanner

---

## 11. gstack (Full-Stack Lifecycle)

**Category:** Full-Stack Development Lifecycle / Product / QA / Code Review
**Install:** `git clone --depth 1 https://github.com/garrytan/gstack.git ~/gstack && cd ~/gstack && ./setup --host auto`

> Created by Garry Tan (Y Combinator CEO). Turns a single LLM assistant into a coordinated virtual engineering team following a strict Think → Plan → Build → Review → Test → Ship loop.

---

| Field | Detail |
|:---|:---|
| **What it does** | 20+ specialized agent roles/commands covering the full software development lifecycle — product strategy, architecture review, design, QA automation (headless browser testing), code review, and deployment |
| **When to use** | Full-stack app development where you want structured engineering discipline; solo developers who want a "virtual team" of reviewers |
| **When NOT to use** | Simple scripts or one-off tasks; projects that already have established team review processes; local LLMs (too many commands, requires subagent-like orchestration) |
| **Token impact** | High overall (20+ commands), but each individual command is ~1-3K tokens |
| **Platforms** | Claude Code Yes (primary), Codex Yes, Antigravity Partial (manual setup), Cursor Partial, Local LLMs No |

**Key commands:**
- `/office-hours` — Turns vague feature requests into structured design docs (CEO/PM perspective)
- `/plan-ceo-review` — Challenges product scope, finds the tightest product wedge
- `/plan-eng-review` — Generates architecture flows, data-flow diagrams, failure-mode matrices
- `/plan-design-review` — Reviews UI/UX against design standards
- `/review` — Senior-engineer code review for bugs, security gaps, edge cases
- `/qa` — Spins up headless browser to test the app interactively, catches regressions

**How it differs from EGM:**
- EGM = focused on spec writing and spec review (design phase only)
- gstack = covers the entire lifecycle from ideation to deployment

---

## 12. FreeHand (Microsoft)

**Category:** Minimalist Agent Harness / Autonomous CLI
**Install:** `curl -LsSf https://raw.githubusercontent.com/microsoft/FreeHand/main/install.sh | sh` or `pip install freehand-ai` / `uv tool install freehand-ai`

> FreeHand is a **minimalist standalone agent harness** (CLI tool, not a `SKILL.md` package) from Microsoft Research. Inspired by Richard Sutton's *The Bitter Lesson*, it gives frontier models a ~200-word system prompt, a single `bash` tool, self-managed context, and a real-time resource meter.

---

| Field | Detail |
|:---|:---|
| **What it does** | Replaces opinionated agent harnesses (preset workflows, rigid tool suites, automated threshold compaction) with a ~200-word runtime prompt, a single `bash` tool, an editable `transcript.json` memory file, and per-turn telemetry (context size, token usage, cost, elapsed time) |
| **When to use** | Benchmarking or running frontier models with minimal harness overhead, running headless coding tasks (`freehand -p`), or reducing token cost and latency from bloated tool definitions |
| **When NOT to use** | If you need interactive sandbox permission prompts by default (FreeHand runs with local user permissions — use a container/VM for untrusted code), or native Windows without WSL2 |
| **Token impact** | Zero `SKILL.md` discovery tokens (standalone harness); ~200-word system prompt |
| **Platforms** | Standalone CLI — macOS / Linux / WSL2 (supports OpenAI / ChatGPT and Anthropic models) |

**Key commands:**
- `freehand login` / `freehand login anthropic` — Authenticate with ChatGPT (Plus/Pro) or save an API key
- `freehand check` — Verify authentication works end-to-end
- `freehand` / `freehand -c` — Start an interactive session or continue the previous one
- `freehand -p "fix the failing test"` — Run a headless task (also supports piped stdin via `-`)
- `freehand web` — Open the session interface in a local browser window
- `freehand models` / `freehand sessions` / `freehand stats` — Manage models, export sessions, view 7-day token usage
- `freehand doctor` / `freehand update` — Offline self-check and in-place updates

---

## 13. MiroFish (Swarm Intelligence Engine)

**Category:** Swarm Intelligence / Multi-Agent Simulation & Prediction Engine
**Install:** Docker (`docker compose up -d` or `docker run -d -p 3000:3000 -p 5001:5001 --name mirofish 666ghj/mirofish:latest`) or source (`npm run setup:all` && `npm run dev`)

> MiroFish is a **self-hosted multi-agent prediction and simulation engine** (standalone app, not a `SKILL.md` package) that turns seed documents (news, policy drafts, financial signals, or narratives) into a simulated digital world of thousands of autonomous agents powered by OASIS (CAMEL-AI).

---

| Field | Detail |
|:---|:---|
| **What it does** | Extracts entities into a GraphRAG knowledge base (with Zep Cloud memory), spawns thousands of virtual agent personas via OASIS, simulates social interactions (posting, commenting, forming coalitions), synthesizes a predictive report via `ReportAgent`, and lets users chat with individual agents or inject "what-if" counterfactuals |
| **When to use** | Forecasting public reaction, stress-testing policy/product/market scenarios, financial or PR simulation, and multi-agent "what-if" analysis |
| **When NOT to use** | Routine coding, refactoring, or IDE workflows; environments without an OpenAI-compatible LLM API key and Zep Cloud key |
| **Token impact** | Zero agent-harness discovery tokens (standalone app); API usage scales with simulated agent count and rounds |
| **Platforms** | Standalone Web App (Python 3.11–3.12 backend, Vue.js frontend, Node 18+, `uv`, optional Docker) |

**Prerequisites & `.env` configuration:**
- `LLM_API_KEY`, `LLM_BASE_URL`, `LLM_MODEL_NAME` (any OpenAI-SDK-compatible provider; commonly paired with `qwen-plus`)
- `ZEP_API_KEY` (for GraphRAG / long-term memory graph)

**Core 5-stage workflow:**
1. **Seed Extraction** — Upload news, policy drafts, financial docs, or narrative text with your prediction goal
2. **Graph & World Construction** — Build entity relationship graphs and agent personas
3. **Swarm Simulation** — Run autonomous social interactions via OASIS
4. **Report Generation** — `ReportAgent` monitors opinion shifts and outputs a structured forecast
5. **Interactive Deep-Dive** — Chat with individual personas, query `ReportAgent`, or re-run with "what-if" variables

---

## 14. Founder Skill

**Category:** Business Validation / Founder & Product Strategy
**Install (Claude Code):** `/plugin marketplace add Jakeschincariol/founder-skill` then `/plugin install founder-skill@founder-skill`

> Created by Jake Schincariol. A free, MIT-licensed pipeline of 11 agent skills that pressure-test and validate a business idea before launch using structured local files (a shared `founder/` folder) — no subscriptions, API keys, or signups required.

---

| Field | Detail |
|:---|:---|
| **What it does** | Runs an ordered 11-skill validation pipeline: simulated board of directors, competitor analysis, 100-buyer simulated consumer panel, Van Westendorp pricing, offer design, unit economics/CFO modeling, marketing, brand, ops, launch timeline, and final business plan with verdict (*Profitable*, *Not yet*, or *Incomplete*) |
| **When to use** | Validating a new business or SaaS idea before writing production code, testing pricing and objections, modeling break-even/unit economics, or assembling a structured launch plan |
| **When NOT to use** | Pure technical debugging, UI styling, or established engineering workflows; local LLMs with small context windows (running all 11 skills sequentially is heavy) |
| **Token impact** | Medium-High across the full pipeline; run skills individually in sequence as files accumulate in `founder/` |
| **Platforms** | Claude Code Yes (primary / plugin marketplace), Antigravity Partial (manual SKILL.md), Codex CLI Partial (manual SKILL.md), Cursor Partial (manual SKILL.md), Local LLMs No |

**Included skills (11-step pipeline):**
- `founder-board` — Three-member simulated board (Hormozi *Offers*, Thiel *Monopoly*, Jobs *Product* lenses)
- `founder-competitors` — Market competitor analysis and positioning
- `founder-consumer` — Panel of 100 simulated buyer agents to test reactions and tally objections
- `founder-pricing` — Pricing sensitivity testing (e.g., Van Westendorp) from simulated buyers
- `founder-offer` — Core product/service offer refinement
- `founder-cfo` — Unit economics, margins, daily break-even, cash needs, month-one forecast
- `founder-marketing` — Early marketing channel and acquisition strategy
- `founder-brand` — Brand identity and naming strategy
- `founder-ops` — Day-to-day operational workflow design
- `founder-launch` — Structured, dated launch execution timeline
- `founder-plan` — Synthesizes all `founder/` outputs into a final verdict (*Profitable*, *Not yet*, or *Incomplete*)

*(Optional: some utilities use Python 3.8+, with no extra `pip install` required.)*

---

## 15. brag (Launch Video Skill)

**Category:** Launch Video Generation / Product Marketing
**Install:** `npx skills add https://github.com/latent-spaces/brag --skill brag` (or `--skill brag-slim`)

> Built by latent-spaces. Reads your project's codebase directly (no live URL or manual screenshots needed) and turns it into a short, shareable launch video complete with motion, music, and share copy.

---

| Field | Detail |
|:---|:---|
| **What it does** | Analyzes your repo to identify the product angle, tone, and key moments, then generates a short launch video and accompanying share copy directly from the codebase |
| **When to use** | Shipping a new app, open-source tool, or feature and wanting a quick launch/demo video without manual screen recording or video editing |
| **When NOT to use** | Backend infrastructure with no user-facing narrative; environments that don't need video output |
| **Token impact** | Low-Medium for `/brag-slim`; Medium-High for `/brag --full` (Hyperframes workflow) |
| **Platforms** | Claude Code Yes, Codex CLI Yes, Cursor Yes, Copilot Yes, Antigravity Yes (via `npx skills`), Local LLMs No |

**Two modes:**
- **`/brag-slim` (Default):** Lean, model-driven workflow using tools already on your machine without bundled asset dependencies
- **`/brag --full`:** Classic workflow powered by **Hyperframes** for richer motion, timing, music, and rendering (supports `--voice` for narration)

**Install by platform:**
- **Claude Code:** `/plugin marketplace add latent-spaces/brag` → `/plugin install brag@brag` (update: `claude plugin update brag`)
- **Codex CLI:** `codex plugin marketplace add latent-spaces/brag` → `codex plugin add brag@brag`
- **Universal (`npx skills`):** `npx skills add https://github.com/latent-spaces/brag --skill brag` (or `--skill brag-slim`; add `-g` for global)

---

## 16. Microsoft Skills (Memory, Deep Wiki & Dark TS UI)

**Category:** Agent Meta & Efficiency / Writing, Docs & Wikis / Web Development
**Source:** `https://github.com/microsoft/skills`
**Install:** `npx skills add microsoft/skills --skill <skill-name>`

| Skill | Category | What it does | When to use |
|:---|:---|:---|:---|
| `continual-learning` | Agent Meta & Efficiency | Two-tier persistent memory (global user preferences + local repo conventions) using hooks/logging to capture failures and prevent repeating mistakes | Long-lived repos where you want agents to remember conventions across sessions |
| `wiki-qa` | Writing, Docs & Wikis | Answers repository questions grounded strictly in source-code evidence with inline citations | Onboarding to large repos or verifying architecture details from code |
| `wiki-researcher` | Research & Verification | Multi-turn deep investigation of architecture, dependencies, and data flows across a codebase | Mapping complex subsystems before writing docs or refactoring |
| `wiki-page-writer` | Writing, Docs & Wikis | Generates structured technical deep-dive documentation pages (code-path tracing, VitePress frontmatter, dark-mode Mermaid diagrams) | Writing thorough engineering wikis and architecture docs |
| `frontend-ui-dark-ts` | Web Development & Frontend | Pattern-matches TypeScript frontend UI components following dark-mode design standards and layout rules | Building dark-theme TypeScript web UIs and dashboards |

---

## 17. GitHub Awesome Copilot Skills

**Category:** Web Development / Research & Verification
**Source:** `https://github.com/github/awesome-copilot`
**Install:** `gh skills install github/awesome-copilot <skill-name>` or `npx skills add github/awesome-copilot --skill <skill-name>`

| Skill | Category | What it does | When to use |
|:---|:---|:---|:---|
| `premium-frontend-ui` | Web Development & Frontend | Guides high-craft frontend engineering with advanced motion design, modern typography, and polished layouts | Building flagship marketing sites, portfolios, or high-end web apps |
| `doublecheck` | Research & Verification | Three-layer verification pipeline: extracts claims, searches supporting/contradicting web sources, runs adversarial review, outputs cited report | Fact-checking AI-generated briefs, technical claims, or research notes |
| `eyeball` | Research & Verification | Analyzes PDFs, Word docs, or web URLs and outputs a Word doc pairing every factual claim with a highlighted screenshot of the source | Auditing compliance docs, contracts, or research where visual source proof matters |
| `autoresearch` | Research & Verification | Autonomous iterative experimentation loop (goal → metric → modify → test → keep/discard), inspired by Karpathy's autoresearch | Automated optimization loops for code performance, benchmarks, or experiments |

---

## 18. Hugging Face Skills

**Category:** Web Development / Research & Verification
**Source:** `https://github.com/huggingface/skills`
**Install:** `npx skills add huggingface/skills --skill <skill-name>` (or `hf skills add <skill-name> --global`)

| Skill | Category | What it does | When to use |
|:---|:---|:---|:---|
| `transformers-js` | Web Development & Frontend | Guides running ML models directly in browsers or JS runtimes via `@huggingface/transformers` (WebGPU/WASM) with no Python backend | Building client-side AI features in web apps |
| `huggingface-papers` | Research & Verification | Connects agents to the Hugging Face Papers API and daily papers to fetch metadata, abstracts, arXiv IDs, and linked code/models | Literature review, tracking daily AI papers, finding paper implementations |

---

## 19. NVIDIA Skills

**Category:** Video, Media & Launch Demos / Research & Verification
**Source:** `https://github.com/NVIDIA/skills`
**Install:** `npx skills add NVIDIA/skills --skill <skill-name>` *(requires corresponding NVIDIA Blueprint backend)*

| Skill | Category | What it does | When to use |
|:---|:---|:---|:---|
| `vss-manage-alerts` | Video, Media & Launch Demos | Manages Video Search & Summarization (VSS) alert lifecycles (CV/VLM mode routing, Alert Bridge rules, Slack webhooks, incident queries) | Operating NVIDIA Metropolis VSS video-analytics deployments |
| `aiq-research` | Research & Verification | Connects an agent to a running NVIDIA AI-Q Research Assistant backend for async multi-source deep research and cited report generation | Long-running technical deep research with NeMo Retriever / AI-Q |

---

## 20. Cloudflare Skills

**Category:** Cloud, Infrastructure & Testing
**Source:** `https://github.com/cloudflare/skills`
**Install:** `/plugin marketplace add cloudflare/skills` (Claude Code) or `npx skills add cloudflare/skills --skill cloudflare`

| Field | Detail |
|:---|:---|
| **What it does** | Modular on-demand instructions for building, deploying, and debugging apps on Cloudflare — Workers, R2/KV storage, AI, networking, Access tokens, and `cf-cli` / Local Explorer |
| **When to use** | Developing or troubleshooting any Cloudflare Workers, Pages, R2, KV, or Agents SDK project |
| **When NOT to use** | Pure AWS/GCP/Vercel projects or offline scripts |
| **Token impact** | Low (loads only the relevant Cloudflare product reference) |

---

## 21. Google Cloud SecOps Skills

**Category:** Security, Detection & Compliance
**Source:** `https://github.com/google/skills`
**Install:** `npx skills add google/skills --skill detection_engineering_coverage_evaluation` *(requires Google SecOps MCP tools)*

| Field | Detail |
|:---|:---|
| **What it does** | Automates the threat-detection lifecycle in Google SecOps: extracts threat intel → generates TDOs → simulates synthetic UDM events → evaluates rule coverage → drafts YARA-L 2.0 rules to close gaps (prompts before deploy) |
| **When to use** | Automating threat-intel coverage checks and gap-closing YARA-L rules in Google SecOps |
| **When NOT to use** | Manual standalone rule tuning or live SOC incident response |
| **Token impact** | Medium-High (multi-step MCP workflow) |

---

## 22. Agentic Awesome Skills (`grill-me`, `grilling`)

**Category:** Planning, Architecture & Product Strategy
**Source:** `https://github.com/sickn33/agentic-awesome-skills`
**Install:** `npx skills add sickn33/agentic-awesome-skills --skill grill-me` (or `--skill grilling`)

| Skill | What it does | When to use |
|:---|:---|:---|
| `grill-me` | Stateless design/idea stress-test interview: asks dependency-ordered questions in rounds to help you commit to a clear plan without writing workspace files | Sharpening a vague feature, product, or architecture idea before coding |
| `grilling` | Stateful variation aligned against an existing codebase, helping produce ADRs or glossaries (`GLOSSARY.md`) during the interview | Stress-testing design decisions inside an existing repo |

---

## 23. OpenAI Skills (`notion-research-documentation`)

**Category:** Research & Verification / Writing, Docs & Wikis
**Source:** `https://github.com/openai/skills`
**Install:** `npx skills add openai/skills --skill notion-research-documentation` *(requires Notion access/MCP)*

| Field | Detail |
|:---|:---|
| **What it does** | Searches, pulls, and synthesizes context across multiple Notion workspace pages into structured briefs, comparisons, or reports with source citations |
| **When to use** | Turning scattered Notion docs into a single cited brief or decision memo |
| **When NOT to use** | Code-only repos with no Notion workspace |

---

## 24. Claude Skills (`caveman`)

**Category:** Agent Meta & Efficiency
**Source:** `https://github.com/alirezarezvani/claude-skills/tree/main/engineering/caveman/skills/caveman`
**Install:** `npx skills add alirezarezvani/claude-skills --skill caveman`

| Field | Detail |
|:---|:---|
| **What it does** | Strips conversational filler, pleasantries, hedging, and extra articles to enforce an ultra-compressed, telegraphic response style while preserving technical accuracy |
| **When to use** | Cutting output token costs, reducing verbosity, and keeping long coding sessions concise on any platform (including local LLMs) |
| **When NOT to use** | Writing user-facing prose, marketing copy, or polished client documentation |

---

## 25. `icm-architect` (Interpretable Context Methodology)

**Category:** Planning, Architecture & Product Strategy
**Source:** `https://github.com/RinDig/icm-architect`
**Install:** `npx skills add RinDig/icm-architect` (or place `icm-architect/` in `.agents/skills/` or `~/.agents/skills/`)

| Field | Detail |
|:---|:---|
| **What it does** | Designs any process, idea, or repo into an **ICM workspace** (folder structure as agent architecture) using numbered sequences, shelves, and catalogs, or restructures messy repos/vaults via **Build** and **Restructure** modes validated by a zero-memory **walk test** |
| **When to use** | Structuring multi-step agent workflows, knowledge bundles, or messy repositories using plain Markdown (`AGENTS.md`) and folders instead of orchestration code |
| **When NOT to use** | Single-file scripts or projects that already have a rigid framework layout |
| **Token impact** | Low-Medium (loads `SKILL.md` on demand; optional Python 3 scripts in `_tools/`) |

---

## 26. Ponytail (Minimalist Senior Dev & Code Efficiency)

**Category:** Agent Meta & Efficiency
**Source:** `https://github.com/DietrichGebert/ponytail`
**Install:**
- **Claude Code:** `/plugin marketplace add DietrichGebert/ponytail` then `/plugin install ponytail@ponytail`
- **Codex CLI:** `codex plugin marketplace add DietrichGebert/ponytail` then `codex plugin add ponytail@ponytail`
- **Other agents:** Copy `AGENTS.md` or install `skills/ponytail/SKILL.md` (`npx skills add DietrichGebert/ponytail`)

| Field | Detail |
|:---|:---|
| **What it does** | Enforces YAGNI and minimalist coding ("the best code is the code you never wrote") with `lite`, `full`, and `ultra` intensity modes, plus commands for diff review (`/ponytail-review`), repo audits (`/ponytail-audit`), deferred debt harvesting (`/ponytail-debt`), and PR loops (`/ponytail-task-to-pr`) |
| **When to use** | Preventing AI over-engineering, cutting unnecessary abstractions/tokens, and enforcing concise, test-backed changes |
| **When NOT to use** | Greenfield exploratory prototyping where you explicitly want verbose scaffolding or multiple speculative variants |
| **Token impact** | Low (reduces overall session tokens and generated LOC) |

---

## Skill Selection Matrix

> **Agents:** Always ask the user **what kind of work they are doing** first, then check **only that single category table below** and recommend **1–3 exact skills** — never dump the entire catalog.
>
> **Partial Conflict / Mutual-Exclusion Warnings (`conflicts_with`):**
> - **`gstack`:** Standalone full-stack orchestrator — **do not mix** with other skill collections.
> - **Security packs:** Pick **either** `Trail of Bits` **or** `Red Hat ProdSec` (never both active at once).
> - **`caveman` + `ponytail`:** Both compress/strip output; **do not combine** them when writing client-facing prose or documentation.
> - **`Impeccable` vs `web-design-guidelines`:** Pick **one** primary UI design system per project to avoid conflicting style rules.

### 1.  Web Development & Frontend

| If you're building... | Exact Recommended Skills | Optional | Skip |
|:---|:---|:---|:---|
| **React / Next.js web app** | `vercel-react-best-practices`, Modern Web Guidance | `vercel-composition-patterns`, `vercel-react-view-transitions` | Security, docs, research skills |
| **Flagship / high-craft UI** | `premium-frontend-ui`, Modern Web Guidance | `frontend-ui-dark-ts` (dark TS), Impeccable | EGM, security, video skills |
| **React Native mobile app** | `vercel-react-native-skills` | `vercel-composition-patterns` | Web standards, Lighthouse |
| **In-browser ML / WebGPU app** | `transformers-js` | `vercel-react-best-practices` | Backend/research skills |
| **Web performance / legacy audit** | Lighthouse, Modern Web Guidance (`legacy-scan`) | `vercel-react-best-practices` | Docs, Stitch, creative skills |

### 2.  Design, UI/UX & Creative Assets

| If you're building... | Exact Recommended Skills | Optional | Skip |
|:---|:---|:---|:---|
| **UI design / anti-slop polish** | Impeccable, Stitch Skills (with MCP) | `web-design-guidelines`, `theme-factory` | Research, security, docs |
| **Theme / color & font system** | `theme-factory` | `web-design-guidelines` | Heavy UI frameworks |
| **Generative art / posters** | `algorithmic-art` (`p5.js`) OR `canvas-design` (PNG/PDF) | `theme-factory` | Coding/testing skills |
| **Slack emojis / custom GIFs** | `slack-gif-creator` | — | Video/web skills |

### 3.  Video, Media & Launch Demos

| If you're building... | Exact Recommended Skills | Optional | Skip |
|:---|:---|:---|:---|
| **Product launch / demo video** | `brag` (`/brag-slim` default, `/brag --full` Hyperframes) | `slack-gif-creator` | Security, EGM, docs |
| **Video analytics alerts (NVIDIA)** | `vss-manage-alerts` *(requires VSS backend)* | — | Frontend/design skills |

### 4.  Research, Verification & Papers

| If you're doing... | Exact Recommended Skills | Optional | Skip |
|:---|:---|:---|:---|
| **Fact-checking AI outputs** | `doublecheck` | `eyeball` (inline screenshot Word proof) | Coding/design skills |
| **Document audit with visual proof** | `eyeball` | `doublecheck` | Frontend skills |
| **AI / academic paper review** | `huggingface-papers` | `doublecheck` | UI/design skills |
| **Deep research report** | `aiq-research` *(NVIDIA backend)* OR `notion-research-documentation` *(Notion)* | `wiki-researcher` (codebase) | UI/video skills |
| **Autonomous optimization loop** | `autoresearch` | — | Design/docs skills |
| **Multi-agent scenario prediction** | MiroFish *(self-hosted engine)* | — | Coding/UI skill collections |

### 5.  Writing, Documents & Wikis

| If you're creating... | Exact Recommended Skills | Optional | Skip |
|:---|:---|:---|:---|
| **Office files (`.docx`, `.pptx`, `.xlsx`, `.pdf`)** | Anthropic Document Skills | `theme-factory` | Web/security skills |
| **Codebase wiki / tech deep-dives** | `wiki-qa`, `wiki-page-writer` | `wiki-researcher` | Creative/video skills |
| **Notion synthesis briefs** | `notion-research-documentation` | `doublecheck` | Code/UI skills |

### 6.  Planning, Architecture & Product Strategy

| If you're doing... | Exact Recommended Skills | Optional | Skip |
|:---|:---|:---|:---|
| **Formal specs & blind reviews** | EGM (`brainstorm`, `draft`, `review`) | `egm-drift-report` | Creative/design skills |
| **Quick stress-test interview** | `grill-me` (stateless) OR `grilling` (repo-aware ADRs) | — | Heavy lifecycle tools |
| **Workspace / folder architecture (ICM)** | `icm-architect` | `grill-me` | Heavy orchestration frameworks |
| **Full-stack solo lifecycle** | gstack *(use alone)* | `deploy-to-vercel` | Don't mix with other packs |

### 7.  Business Validation & Founder Workflows

| If you're doing... | Exact Recommended Skills | Optional | Skip |
|:---|:---|:---|:---|
| **Validating a business / SaaS idea** | Founder Skill (`founder-board` → `founder-plan`) | `brag` (at launch) | Frontend/security skills during validation |

### 8.  Security, Detection & Compliance

| If you're doing... | Exact Recommended Skills | Optional | Skip |
|:---|:---|:---|:---|
| **Code / PR / container security** | Trail of Bits OR Red Hat ProdSec *(pick one)* | Playwright MCP (auth tests) | Design/creative skills |
| **Google SecOps detection coverage** | `detection_engineering_coverage_evaluation` *(SecOps MCP)* | — | Frontend/creative skills |

### 9.  Cloud, Infrastructure & Testing

| If you're building... | Exact Recommended Skills | Optional | Skip |
|:---|:---|:---|:---|
| **Cloudflare Workers / R2 / KV / AI** | `cloudflare` | Playwright MCP | Vercel/Stitch skills |
| **E2E browser testing** | Playwright MCP | gstack `/qa` | Docs/creative skills |

### 10.  Agent Efficiency, Memory & Meta-Tools

| If you need... | Exact Recommended Skills | Optional | Skip |
|:---|:---|:---|:---|
| **Lower token output / terse mode** | `caveman` | — | Don't use for client prose |
| **Minimalist code & YAGNI enforcement** | `ponytail` (`lite` / `full` / `ultra`) | `caveman` | Exploratory multi-variant prototyping |
| **Cross-session repo memory** | `continual-learning` | — | One-off throwaway tasks |
| **Author a custom `SKILL.md`** | `skill-creator` (Anthropic) | — | Everything else while authoring |
| **Minimalist standalone CLI harness** | FreeHand *(standalone CLI)* | — | Don't layer heavy skill packs |
| **Local LLM (lean)** | Pick ONE: Modern Web Guidance OR `vercel-react-best-practices` OR `caveman` | — | Multi-skill collections |

---

*See [agents.md](../agents.md) for platform-specific installation instructions and [best-practices.md](best-practices.md) for how to combine skills without overloading your agent.*
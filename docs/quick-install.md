# Quick Loadouts (Copy-Paste Install Commands)

> Ready-to-use install commands organized by role and platform. Pick ONE loadout that fits your current mission — don't equip multiple at once.

> **Working in a separate project?** `cd` into your project folder first, run only the 1–3 commands you need (never clone the whole `Agent-Arsenal` repo), then tag them in chat (`/skill-name` in Claude/Cursor, `$skill-name` in Codex, or by name/`@` in Antigravity). **Unsure which profile fits?** Paste the repo link into your agent with [skill-matcher.md](skill-matcher.md) — it will ask a few questions, install only what you need, or give you a [GitHub Issue link](https://github.com/DevKumar005/Agent-Arsenal/issues/new?template=skill-request.yml) if a skill is missing.

---

## Jump to Your Tool (Platform-First Quick Setup)

Prefer to pick by the tool you use? Expand your platform below for the fastest 1-line setup (or run `scripts/arsenal.ps1` / `scripts/arsenal.sh` for an interactive terminal menu):

<details>
<summary><strong>Google Antigravity</strong></summary>

```bash
# Install 1-3 skills scoped to your project
npx skills add <owner/repo> --skill <skill-name> -a antigravity

# Or manage as a plugin (disable when not in use to save context)
agy plugin install <github-url>
agy plugin disable <plugin-name>
```

</details>

<details>
<summary><strong>Claude Code</strong></summary>

```bash
# Option A: Universal CLI
npx skills add <owner/repo> --skill <skill-name> -a claude-code

# Option B: Native Plugin Marketplace (e.g., Anthropic Docs, Ponytail, Cloudflare)
/plugin marketplace add <owner/repo>
/plugin install <plugin-name>
```

</details>

<details>
<summary><strong>OpenAI Codex CLI</strong></summary>

```bash
# Install skill into .agents/skills/
npx skills add <owner/repo> --skill <skill-name> -a codex

# Invoke explicitly in chat
codex "$<skill-name> <your prompt>"
```

</details>

<details>
<summary><strong>Cursor</strong></summary>

```bash
# Install skill into .cursor/skills/
npx skills add <owner/repo> --skill <skill-name> -a cursor
```
*(Note: Cursor does not support subagent-heavy skills like EGM.)*

</details>

<details>
<summary><strong>GitHub Copilot</strong></summary>

```bash
# Install skill into .github/skills/
npx skills add <owner/repo> --skill <skill-name> -a copilot
```

</details>

<details>
<summary><strong>Local LLMs (Ollama / LM Studio)</strong></summary>

```bash
# Pick ONE lean skill only (small context windows)
npx skills add DietrichGebert/ponytail
# OR: npx skills add alirezarezvani/claude-skills --skill caveman
# OR: npx skills add GoogleChrome/modern-web-guidance
```

</details>

---

## By Profile → Platform

### Profile: React / Next.js Frontend

<details>
<summary><strong>Antigravity / Claude Code / Codex / Cursor / Copilot</strong></summary>

```bash
# Universal (auto-detects all agents)
npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices
npx skills add vercel-labs/agent-skills --skill vercel-composition-patterns
npx skills add GoogleChrome/modern-web-guidance

# Or target a specific agent
npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices -a claude-code
npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices -a antigravity
npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices -a cursor
```

</details>

<details>
<summary><strong>Local LLMs (Ollama / LM Studio)</strong></summary>

```bash
# Download the skill, then copy to your agent harness directory
npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices
cp -r .agents/skills/vercel-react-best-practices ~/.agent/skills/
```

</details>

---

### Profile: Architecture / Spec-Driven Development

<details>
<summary><strong>Antigravity / Claude Code / Codex</strong></summary>

```bash
npx skills add google/elephant-goldfish-model
```

</details>

<details>
<summary><strong>Not recommended for:</strong></summary>

- Cursor (no subagent support — EGM goldfish reviewers won't work)
- GitHub Copilot (no subagent support)
- Local LLMs (requires subagent spawning)

</details>

---

### Profile: Web Standards / Modernization

<details>
<summary><strong>All Platforms</strong></summary>

```bash
# Interactive installer (recommended — detects your agents)
npx modern-web-guidance@latest install

# Or via skills CLI
npx skills add GoogleChrome/modern-web-guidance
```

</details>

---

### Profile: Performance & Quality Audits

<details>
<summary><strong>All Platforms</strong></summary>

```bash
# Install Lighthouse CLI
npm install -g lighthouse

# Install Modern Web Guidance for standards knowledge
npx skills add GoogleChrome/modern-web-guidance
```

</details>

---

### Profile: Security Auditing

<details>
<summary><strong>Antigravity / Claude Code / Codex</strong></summary>

```bash
# Pick ONE — don't install both simultaneously
# Option A: Trail of Bits (deep audit, static analysis, smart contracts)
npx skills add trailofbits/skills

# Option B: Red Hat ProdSec (enterprise security, containers, AI guardrails)
npx skills add RedHatProductSecurity/prodsec-skills
```

</details>

---

### Profile: E2E Testing (Playwright)

<details>
<summary><strong>Claude Code</strong></summary>

```bash
claude mcp add playwright npx @playwright/mcp@latest
```

</details>

<details>
<summary><strong>VS Code / Cursor</strong></summary>

Add to your `mcp.json`:
```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

</details>

<details>
<summary><strong>Test Agent initialization</strong></summary>

```bash
# Auto-generate test specs with Planner + Generator + Healer subagents
npx playwright init-agents
```

</details>

---

### Profile: UI/UX Design (Stitch)

<details>
<summary><strong>Antigravity / Claude Code / Codex / Cursor</strong></summary>

```bash
npx skills add google-labs-code/stitch-skills
# Requires Stitch MCP server configured first
```

</details>

---

### Profile: Anti-Slop Design (Impeccable)

<details>
<summary><strong>All Platforms</strong></summary>

```bash
npx impeccable install
# Then in your agent session:
# /impeccable init
```

</details>

---

### Profile: Document Generation

<details>
<summary><strong>Claude Code (Best Platform)</strong></summary>

```bash
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills
# Skills included: docx, pptx, xlsx, pdf
```

</details>

---

### Profile: Full-Stack Lifecycle (gstack)

<details>
<summary><strong>Claude Code / Codex (Primary platforms)</strong></summary>

```bash
git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/gstack
cd ~/gstack && ./setup --host auto
# Use as your ONLY skill system — gstack manages its own orchestration
```

</details>

---

### Profile: Building Your Own Skills

<details>
<summary><strong>Claude Code (Best Platform)</strong></summary>

```bash
# Install the skill-creator meta-skill
mkdir -p ~/.claude/skills/
git clone --depth 1 https://github.com/anthropics/skills.git /tmp/agenticskills
cp -R /tmp/agenticskills/skills/skill-creator ~/.claude/skills/

# Then use it:
# "Use the skill-creator skill to help me build a skill for..."
```

</details>

---

### Profile: Minimalist Agent Harness (FreeHand)

<details>
<summary><strong>macOS / Linux / WSL2 (Standalone CLI)</strong></summary>

```bash
# Official install script (handles uv/Python setup if needed)
curl -LsSf https://raw.githubusercontent.com/microsoft/FreeHand/main/install.sh | sh

# Or install via PyPI / uv (Python 3.10+)
pip install freehand-ai
# uv tool install freehand-ai

# Authenticate and verify
freehand login            # ChatGPT (Plus/Pro)
# freehand login anthropic
freehand check

# Run in your project
cd your/project
freehand
```

</details>

---

### Profile: Swarm Simulation & Prediction (MiroFish)

<details>
<summary><strong>Docker Compose (Recommended)</strong></summary>

```bash
git clone https://github.com/666ghj/MiroFish.git
cd MiroFish
cp .env.example .env
# Edit .env with LLM_API_KEY, LLM_BASE_URL, LLM_MODEL_NAME, ZEP_API_KEY
docker compose up -d

# Single-container alternative:
# docker pull 666ghj/mirofish:latest
# docker run -d -p 3000:3000 -p 5001:5001 --name mirofish 666ghj/mirofish:latest
# Access at http://localhost:3000
```

</details>

<details>
<summary><strong>From Source (Node 18+, Python 3.11–3.12, uv)</strong></summary>

```bash
git clone https://github.com/666ghj/MiroFish.git
cd MiroFish
cp .env.example .env
# Edit .env with your API keys
npm run setup:all
npm run dev
```

</details>

---

### Profile: Business Validation (Founder Skill)

<details>
<summary><strong>Claude Code (Primary Platform)</strong></summary>

```bash
/plugin marketplace add Jakeschincariol/founder-skill
/plugin install founder-skill@founder-skill
```

</details>

<details>
<summary><strong>Manual Clone (Other SKILL.md Hosts)</strong></summary>

```bash
git clone https://github.com/Jakeschincariol/founder-skill.git
# Copy the desired skill folders into ~/.claude/skills/ (or your host's skills dir)
# Or paste https://github.com/Jakeschincariol/founder-skill into Claude and say "Install skill"
```

</details>

---

### Profile: Launch Video Generation (brag)

<details>
<summary><strong>Claude Code</strong></summary>

```bash
/plugin marketplace add latent-spaces/brag
/plugin install brag@brag
# Update later: claude plugin update brag
```

</details>

<details>
<summary><strong>Codex CLI</strong></summary>

```bash
codex plugin marketplace add latent-spaces/brag
codex plugin add brag@brag
```

</details>

<details>
<summary><strong>Antigravity / Cursor / Copilot / Universal (`npx skills`)</strong></summary>

```bash
# Classic Hyperframes workflow
npx skills add https://github.com/latent-spaces/brag --skill brag

# Lean default workflow (/brag-slim)
npx skills add https://github.com/latent-spaces/brag --skill brag-slim

# Add -g to install globally
```

</details>

---

### Profile: Creative Assets & In-Browser ML

```bash
# Creative visuals / themes / GIFs (Anthropic)
npx skills add anthropics/skills --skill algorithmic-art
npx skills add anthropics/skills --skill theme-factory
npx skills add anthropics/skills --skill canvas-design
npx skills add anthropics/skills --skill slack-gif-creator

# High-craft / dark TS frontend UI
npx skills add github/awesome-copilot --skill premium-frontend-ui
npx skills add microsoft/skills --skill frontend-ui-dark-ts

# In-browser ML (WebGPU/WASM)
npx skills add huggingface/skills --skill transformers-js
```

---

### Profile: Research, Verification & Autonomous Loops

```bash
# Fact-checking & visual-proof document audits
npx skills add github/awesome-copilot --skill doublecheck
npx skills add github/awesome-copilot --skill eyeball

# Autonomous optimization loop
npx skills add github/awesome-copilot --skill autoresearch

# Research papers & Notion synthesis
npx skills add huggingface/skills --skill huggingface-papers
npx skills add openai/skills --skill notion-research-documentation

# NVIDIA Blueprint skills (require running NVIDIA backend)
npx skills add NVIDIA/skills --skill aiq-research
npx skills add NVIDIA/skills --skill vss-manage-alerts
```

---

### Profile: Deep Wiki & Codebase Documentation

```bash
npx skills add microsoft/skills --skill wiki-qa
npx skills add microsoft/skills --skill wiki-researcher
npx skills add microsoft/skills --skill wiki-page-writer
```

---

### Profile: Design Interviews (`grill-me` / `grilling`)

```bash
# Stateless idea stress-test interview
npx skills add sickn33/agentic-awesome-skills --skill grill-me

# Stateful repo-aware interview (ADRs / GLOSSARY.md)
npx skills add sickn33/agentic-awesome-skills --skill grilling
```

---

### Profile: Cloudflare & Google SecOps Detection

```bash
# Cloudflare Workers / R2 / KV / AI
/plugin marketplace add cloudflare/skills   # Claude Code
# or: npx skills add cloudflare/skills --skill cloudflare

# Google SecOps detection coverage (requires SecOps MCP)
npx skills add google/skills --skill detection_engineering_coverage_evaluation
```

---

### Profile: Agent Memory & Token Compression

```bash
# Ultra-compressed token-saving responses
npx skills add alirezarezvani/claude-skills --skill caveman

# Persistent two-tier memory across sessions
npx skills add microsoft/skills --skill continual-learning
```

---

### Profile: ICM Workspace Architecture (`icm-architect`)

```bash
# Universal install (Codex, Antigravity, Claude Code, Cursor, Gemini CLI)
npx skills add RinDig/icm-architect

# Gemini CLI native
gemini skills install https://github.com/RinDig/icm-architect
```

---

### Profile: Minimalist Code & YAGNI (Ponytail)

```bash
# Claude Code
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail

# Codex CLI
codex plugin marketplace add DietrichGebert/ponytail
codex plugin add ponytail@ponytail

# Universal / other agents (or copy AGENTS.md from the repo)
npx skills add DietrichGebert/ponytail
```

---

## Managing Your Installation

```bash
# List all installed skills
npx skills list

# Update all skills to latest
npx skills update

# Remove a specific skill
npx skills remove <skill-name>

# Share skills with your team (generates .skills.json)
npx skills add <owner/repo>  # in project root
git add .skills.json skills-lock.json
git commit -m "Add agent skills"

# Teammates install shared skills
npx skills install
```

---

*See [best-practices.md](best-practices.md) for why profiles matter and how to avoid skill bloat.*
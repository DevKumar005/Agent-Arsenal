# Platform Installation & Usage Guide

> How to install and use Agent Skills on every major AI coding platform. See [sources.txt](sources.txt) for the master link list.

---

## Agent Startup Protocol (Read First)

When an AI agent accesses this repository (either via its GitHub link or locally):

### 1. External User Mode (Default — User Pasted the Repo Link)
If the user is working on their own project and pasted `https://github.com/DevKumar005/Agent-Arsenal`:

1. **NEVER clone or download the whole `Agent-Arsenal` folder** into the user's project. Fetch only what you need (e.g., `llms.txt`, `docs/skill-matcher.md`, `docs/skills.md`, or `docs/quick-install.md`).
2. **Do NOT tell the user to edit `sources.txt` or open a PR.** This hub is maintainer-curated; users cannot add skills themselves.
3. **Match only what they need (1–3 skills max):**
   - **If they already named a skill or category:** Look up **only that category** in the [Categorized Skill Selection Matrix](docs/skills.md#skill-selection-matrix) (or [docs/quick-install.md](docs/quick-install.md)) and give/run the exact install command(s) for **only** those 1–3 skills. **Never dump the whole catalog.**
   - **If they are unsure or starting fresh:** Inspect **only** their project's manifest/config files (`package.json`, `pyproject.toml`, `Cargo.toml`, `README.md`), ask the **5 short questions** from [docs/skill-matcher.md](docs/skill-matcher.md) for anything unclear, save `.agents/project-brief.md` inside *their project*, and install **only** the 1–3 matched skills.
4. **If the skill they need is NOT in Agent Arsenal:**
   - Give them a **pre-filled GitHub Issue link** so they can request it in one click:
     `https://github.com/DevKumar005/Agent-Arsenal/issues/new?template=skill-request.yml&title=%5BRequest%5D+`
   - Optionally suggest `npx skills find <keyword>` if they need an immediate workaround.

### 2. Maintainer Mode (Repo Owner Only)
Only when you are opened **directly inside the local `Agent-Arsenal` workspace** and the owner explicitly asks to add/update sources:
- Process `[TO BE ADDED]` in `sources.txt`, document them across `README.md`, `llms.txt`, `docs/skills.md`, `agents.md`, `docs/quick-install.md`, and `docs/best-practices.md`, then move them to `[ADDED]`.
- Periodically verify `[ADDED]` source links for changed commands/deprecations and run `npx skills update` / `agy plugin list`.

---

## Security & Supply-Chain Trust

Before installing or activating any skill:
- **Verify exact `owner/repo`:** Never run `curl ... | sh` or `npx` from unverified forks. Always confirm the `owner/repo` matches [sources.txt](sources.txt).
- **Inspect before activating:** Read newly installed `SKILL.md` files (and any `scripts/` folder) for unexpected shell, filesystem, or network commands.
- **No native binaries:** Pure `SKILL.md` skills never ship `.exe` or `.dll` files. If a copy includes executables, do not run it.

---

## Table of Contents

- [Universal CLI (`npx skills`)](#universal-cli-npx-skills)
- [Google Antigravity](#google-antigravity)
- [Claude Code (Anthropic)](#claude-code-anthropic)
- [OpenAI Codex CLI](#openai-codex-cli)
- [Cursor](#cursor)
- [GitHub Copilot](#github-copilot)
- [Local LLMs (Ollama / LM Studio)](#local-llms-ollama--lm-studio)
- [MCP Servers (Playwright, Stitch, etc.)](#mcp-servers)
- [Platform Comparison Table](#platform-comparison-table)

---

## Universal CLI (`npx skills`)

The `npx skills` CLI (by Vercel Labs) is the **fastest cross-platform installer**. It auto-detects which agents are configured on your system and writes `SKILL.md` files to their expected directories.

### Prerequisites
- Node.js 22+ installed

### Core Commands

```bash
# Search the public registry
npx skills find <keyword>

# Install a full skill collection
npx skills add <owner/repo>

# Install a specific skill
npx skills add <owner/repo> --skill <skill-name>

# Install targeting a specific agent
npx skills add <owner/repo> --skill <skill-name> -a <agent-name>
# agent-name: claude-code, cursor, codex, copilot, antigravity

# Install globally (all projects)
npx skills add <owner/repo> -g

# Install locally (current project only, shared via git)
npx skills add <owner/repo>

# List installed skills
npx skills list

# Update all skills
npx skills update

# Remove a skill
npx skills remove <skill-name>

# Scaffold a new skill
npx skills init <name>

# One-shot test without installing
npx skills use <source>
```

### Project-Level Skill Sharing

When you run `npx skills add` locally, it generates:
- `.skills.json` — manifest of installed skills (commit this)
- `skills-lock.json` — pinned versions (commit this)

Teammates run `npx skills install` after pulling to get the same skill set.

---

## Google Antigravity

### Skill Directory Locations

| Scope | Path | Use Case |
|:---|:---|:---|
| **Project** | `<project>/.agents/skills/<skill-folder>/` | Shared with team via git |
| **Global** | `~/.gemini/config/skills/<skill-folder>/` | Available across all repos |
| **Legacy fallback** | `~/.gemini/skills/` or `~/.agents/skills/` | Backward compatibility |

### Installation Methods

#### Method 1: Via `npx skills` CLI
```bash
npx skills add vercel-labs/agent-skills -a antigravity
npx skills add GoogleChrome/modern-web-guidance -a antigravity
npx skills add google/elephant-goldfish-model -a antigravity
```

#### Method 2: Via Antigravity Plugin System
```bash
# Install a skill repo as a plugin
agy plugin install https://github.com/vercel-labs/agent-skills.git

# List installed plugins/skills
agy plugin list

# Import from legacy Gemini CLI setup
agy plugin import gemini
```

#### Method 3: Manual Installation
```bash
# Create the skills directory
mkdir -p .agents/skills/my-skill

# Place your SKILL.md inside
# .agents/skills/my-skill/SKILL.md
```

### Antigravity-Specific Features
- **Marketplace plugins:** Search and install via the Antigravity Marketplace UI
- **Progressive disclosure:** Native support — only frontmatter loaded at startup
- **Slash commands:** Skills can register as `/skill-name` commands
- **MCP servers:** Skills can reference MCP tools (e.g., Stitch, Chrome DevTools)
- **Hooks:** Pre/post execution hooks for validation

### Verifying Installation
```bash
# In Antigravity CLI
agy plugin list

# Or ask the agent
"What skills do you have available?"
```

---

## Claude Code (Anthropic)

### Skill Directory Locations

| Scope | Path | Use Case |
|:---|:---|:---|
| **Project** | `<project>/.claude/skills/<skill-folder>/` | Shared with team |
| **Global** | `~/.claude/skills/<skill-folder>/` | All repos |
| **Config file** | `<project>/.claude/settings.json` | Plugin/skill registry |

### Installation Methods

#### Method 1: Plugin Marketplace (Recommended for Anthropic skills)
```bash
# Add a marketplace source
/plugin marketplace add anthropics/skills

# Install specific skill plugins
/plugin install document-skills@anthropic-agent-skills
/plugin install example-skills@anthropic-agent-skills
```

#### Method 2: Via `npx skills` CLI
```bash
npx skills add vercel-labs/agent-skills -a claude-code
npx skills add GoogleChrome/modern-web-guidance -a claude-code
npx skills add google/elephant-goldfish-model -a claude-code
```

#### Method 3: Native Installer (Modern Web Guidance)
```bash
# Interactive installer detects Claude Code
npx modern-web-guidance@latest install
```

#### Method 4: Manual Installation
```bash
mkdir -p .claude/skills/my-skill
# Place SKILL.md inside
```

### Claude Code-Specific Features
- **CLAUDE.md:** Project-level context file (similar to `AGENTS.md`)
- **Hooks:** Pre/post command hooks for skill validation
- **Extended thinking:** Skills can leverage Claude's extended thinking for complex tasks
- **Code execution:** Document skills (docx, pptx, xlsx) use Claude's sandbox for file generation

### Best For
- Document creation skills (docx, pptx, xlsx, pdf) — these are **native** to Claude
- Complex reasoning tasks (EGM spec reviews)
- Multi-file refactoring with large context windows

---

## OpenAI Codex CLI

### Skill Directory Locations

| Scope | Path | Use Case |
|:---|:---|:---|
| **Project** | `<project>/.agents/skills/<skill-folder>/` | Shared with team |
| **Global** | `~/.agents/skills/` or `~/.codex/skills/` | All repos |
| **Config** | `<project>/agents/openai.yaml` | Advanced settings |

### Installation Methods

#### Method 1: Via `npx skills` CLI
```bash
npx skills add vercel-labs/agent-skills -a codex
npx skills add GoogleChrome/modern-web-guidance -a codex
```

#### Method 2: Built-in Skill Installer
```bash
# Within Codex CLI session
$skill-installer <skill-name>

# From a GitHub URL
$skill-installer install https://github.com/openai/skills/tree/main/skills/.experimental/create-plan
```

#### Method 3: Manual Installation
```bash
mkdir -p .agents/skills/my-skill
# Place SKILL.md inside
```

### Invoking Skills
```bash
# Implicit: Codex auto-matches prompt to skill description
codex "optimize my React components for performance"

# Explicit: Force a specific skill
codex "$react-best-practices review this component"
```

### Configuration
```yaml
# agents/openai.yaml
skills:
  allow_implicit_invocation: true  # or false to require explicit $skill-name
```

### Project Context
Create an `AGENTS.md` at your project root for overarching instructions:
```bash
# Generate a baseline AGENTS.md
codex /init
```

---

## Cursor

### Skill Directory Locations

| Scope | Path | Use Case |
|:---|:---|:---|
| **Project** | `<project>/.cursor/skills/<skill-folder>/` | Shared with team |
| **Global** | `~/.cursor/skills/<skill-folder>/` | All repos |
| **Rules** | `.cursorrules` or `.cursor/rules/` | Cursor-native rules |

### Installation Methods

#### Method 1: Via `npx skills` CLI (Recommended)
```bash
npx skills add vercel-labs/agent-skills -a cursor
npx skills add GoogleChrome/modern-web-guidance -a cursor
```

#### Method 2: Manual Installation
```bash
mkdir -p .cursor/skills/my-skill
# Place SKILL.md inside
```

### Verifying
Go to **Cursor Settings → Rules** and check that your skills appear in the list.

### Invoking
- Use `/` command palette to browse skills
- Or prompt naturally — Cursor auto-matches based on descriptions

### Best For
- Inline coding skills (React patterns, design guidelines)
- IDE-integrated workflows

---

## GitHub Copilot

### Skill Directory Locations

| Scope | Path | Use Case |
|:---|:---|:---|
| **Project** | `<project>/.github/skills/<skill-folder>/` | Shared with team |
| **Instructions** | `<project>/.github/copilot-instructions.md` | Project context |

### Installation Methods

#### Method 1: Via Plugin Marketplace
```bash
# In Copilot CLI
/plugin marketplace add GoogleChrome/modern-web-guidance
/plugin install modern-web-guidance@googlechrome
```

#### Method 2: Via `npx skills` CLI
```bash
npx skills add vercel-labs/agent-skills -a copilot
```

#### Method 3: Manual Installation
```bash
mkdir -p .github/skills/my-skill
# Place SKILL.md inside
```

---

## Local LLMs (Ollama / LM Studio)

> **Critical Consideration:** Local models (8B-32B parameters) have much smaller context windows and weaker instruction-following than cloud models. Skill management is MORE important here, not less.

### LM Studio

LM Studio has **native Agent Skills support** via its Bionic agent environment:

1. **Create/download** a skill folder with `SKILL.md`
2. **Place** it in LM Studio's designated skills directory
3. **Invoke** via `@` symbol in the chat composer to attach a skill
4. The model automatically triggers `agent.skill_activated` when prompts match

### Ollama

Ollama is an inference runtime — pair it with an **agent harness** that supports SKILL.md:

#### Method A: Agent Harness (OpenCode, Continue, etc.)
```bash
# Point your agent CLI to Ollama
# e.g., via OpenAI-compatible endpoint at http://localhost:11434
# Place skills in .agent/skills/ or .skills/
```

#### Method B: Custom Python Script
```python
import os
import ollama

def load_skill(skill_path):
    with open(os.path.join(skill_path, "SKILL.md"), "r") as f:
        return f.read()

# Load skill ONLY when needed (progressive disclosure)
skill_content = load_skill("./skills/react-best-practices")

response = ollama.chat(
    model='llama3',
    messages=[
        {'role': 'system', 'content': f'Follow this skill:\n{skill_content}'},
        {'role': 'user', 'content': 'Review this React component for performance'}
    ]
)
print(response['message']['content'])
```

### Best Practices for Local LLMs

| Rule | Why |
|:---|:---|
| **Max 3-5 active skills** | Small context windows can't handle more |
| **Action-first descriptions** | Local models need very clear triggers |
| **Keep SKILL.md under 1000 words** | Move heavy content to `references/` subfolder |
| **Add explicit "Do NOT" rules** | Local models respond well to negative constraints |
| **One skill at a time in system prompt** | Load dynamically, never all at once |
| **Use quantized 32B+ models** | Smaller models struggle with complex skill instructions |

### Recommended Skills for Local LLMs
1. **Modern Web Guidance** — dynamic guide lookup, minimal base tokens
2. **react-best-practices** — focused, well-structured rules
3. **web-design-guidelines** — clear, actionable patterns

### Skills to Avoid on Local LLMs
- **EGM** — requires subagent spawning (not supported by most local setups)
- **Stitch Skills** — requires MCP server connection
- **Document Skills** — require code execution sandbox

---

## Platform Comparison Table

| Feature | Antigravity | Claude Code | Codex CLI | Cursor | Copilot | LM Studio | Ollama |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Native SKILL.md support | Yes | Yes | Yes | Yes | Yes | Yes | Via harness |
| `npx skills` CLI | Yes | Yes | Yes | Yes | Yes | No | No |
| Plugin marketplace | Yes | Yes | Partial | No | Yes | No | No |
| MCP server support | Yes | Yes | Yes | Yes | Yes | Partial | No |
| Subagent spawning | Yes | Yes | Yes | No | No | No | No |
| Progressive disclosure | Yes | Yes | Yes | Yes | Yes | Yes | Manual |
| Code execution sandbox | Yes | Yes | Yes | Yes | Partial | No | No |
| Context window | 1M+ | 200K+ | 200K+ | 200K+ | 128K+ | 8-128K | 8-128K |
| Max recommended skills | 15-20 | 15-20 | 10-15 | 10-15 | 10-15 | 3-5 | 1-3 |

**Legend:** Yes Full support | Partial/limited | No Not supported

---

## MCP Servers

MCP (Model Context Protocol) servers give agents access to live tools beyond static instructions. These are **not SKILL.md files** — they're background servers that expose tool endpoints.

### Playwright MCP (Browser Automation)

| Platform | Setup |
|:---|:---|
| **Claude Code** | `claude mcp add playwright npx @playwright/mcp@latest` |
| **VS Code / Cursor** | Add to `.vscode/mcp.json` or project `mcp.json`: `{"mcpServers": {"playwright": {"command": "npx", "args": ["@playwright/mcp@latest"]}}}` |
| **Antigravity** | Configure in Antigravity MCP settings or `agy` CLI |

### Stitch MCP (UI Design)

Required by all Stitch Skills. Register the Stitch MCP server in your agent's MCP configuration before installing stitch-skills.

### Chrome DevTools MCP (Lighthouse + Live Browser)

Enables `lighthouse_audit` commands and live page interaction. See your platform's MCP documentation for setup.

---

## Skill Compatibility Matrix

| Skill Collection | Antigravity | Claude Code | Codex CLI | Cursor | Copilot | Local LLMs |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| Vercel Agent Skills | Yes | Yes | Yes | Yes | Yes | Yes |
| Anthropic Document Skills | Yes | Yes (native) | Partial | Partial | Partial | No |
| Anthropic Skill Creator | Yes | Yes (native) | Partial | Partial | No | No |
| Elephant-Goldfish Model | Yes | Yes | Yes | Partial | No | No |
| Modern Web Guidance | Yes | Yes | Yes | Yes | Yes | Yes |
| Lighthouse (tool) | Yes | Yes | Yes | Yes | Yes | Yes |
| Stitch Skills (needs MCP) | Yes | Yes | Yes | Yes | Partial | No |
| Red Hat ProdSec Skills | Yes | Yes | Yes | Yes | Yes | Partial |
| Trail of Bits Skills | Yes | Yes | Yes | Partial | Partial | No |
| Playwright MCP | Yes | Yes | Yes | Yes | Partial | No |
| Impeccable | Yes | Yes | Yes | Yes | Yes | Partial |
| gstack | Partial | Yes (primary) | Yes | Partial | No | No |
| FreeHand (CLI harness) | N/A | N/A | N/A | N/A | N/A | Partial (via API) |
| MiroFish (simulation engine) | N/A | N/A | N/A | N/A | N/A | Partial (via OpenAI-compat API) |
| Founder Skill | Partial | Yes (primary) | Partial | Partial | No | No |
| brag | Yes | Yes | Yes | Yes | Yes | No |
| Microsoft Skills (`continual-learning`, `wiki-*`, `frontend-ui-dark-ts`) | Yes | Yes | Yes | Yes | Yes | No |
| GitHub Awesome Copilot (`premium-frontend-ui`, `doublecheck`, `eyeball`, `autoresearch`) | Yes | Yes | Yes | Yes | Yes (native) | Partial (`eyeball` needs doc tools) |
| Hugging Face Skills (`transformers-js`, `huggingface-papers`) | Yes | Yes | Yes | Yes | Yes | Partial (needs web/API) |
| NVIDIA Skills (`vss-manage-alerts`, `aiq-research`) | Yes | Yes | Yes | Partial | Partial | No (needs NVIDIA backend) |
| Cloudflare Skills (`cloudflare`) | Yes | Yes | Yes | Yes | Yes | Partial |
| Google Cloud SecOps (`detection_engineering_coverage_evaluation`) | Partial | Yes | Partial | Partial | Partial | No (needs SecOps MCP) |
| Agentic Awesome Skills (`grill-me`, `grilling`) | Yes | Yes | Yes | Yes | Yes | Partial |
| OpenAI Skills (`notion-research-documentation`) | Yes | Yes | Yes | Partial | Partial | No (needs Notion access) |
| Claude Skills (`caveman`) | Yes | Yes | Yes | Yes | Yes | Yes |
| `icm-architect` | Yes | Yes | Yes | Yes | Yes | Yes |
| Ponytail | Yes | Yes (native) | Yes (plugin) | Partial (rules + hooks) | Partial (`AGENTS.md` rules) | Yes (`AGENTS.md` compact) |

**Legend:** Yes Works fully | Partial Works with limitations (may lack sandbox/MCP/subagents) | No Not compatible

---

*See [docs/best-practices.md](docs/best-practices.md) for how to combine skills effectively across platforms.*
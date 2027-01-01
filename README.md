# Agent Arsenal

Curated index of AI agent skills (`SKILL.md`), MCP servers, and CLI tools for **Antigravity**, **Claude Code**, **OpenAI Codex CLI**, **Cursor**, **GitHub Copilot**, and **local LLMs**.

**[Skill Picker](https://devkumar005.github.io/Agent-Arsenal/)** · **[Full Catalog](docs/skills.md)** · **[Quick Install](docs/quick-install.md)** · **[Request a Skill](https://github.com/DevKumar005/Agent-Arsenal/issues/new?template=skill-request.yml)**

---

## Use with an AI Agent

Do not clone this repository into your project. Paste the link into your agent with this prompt:

```text
Use https://github.com/DevKumar005/Agent-Arsenal — do NOT clone the repo.
Ask me a few questions about my project, match only the 1–3 skills I need
from its Skill Selection Matrix, and install only those. If what I need
isn't listed, give me a link to open a GitHub Issue to request it.
```

Agents read [llms.txt](llms.txt) and [agents.md](agents.md) for intake rules, platform compatibility, and conflict checks.

---

## Use Manually

Browse the [Interactive Skill Picker](https://devkumar005.github.io/Agent-Arsenal/), run the terminal picker inside your project:

```bash
# macOS / Linux
./scripts/arsenal.sh

# Windows PowerShell
.\scripts\arsenal.ps1
```

Or run one of the common installs directly inside your project directory:

| Goal | Command | Alternative |
|:---|:---|:---|
| React / Next.js | `npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices` | `GoogleChrome/modern-web-guidance` |
| UI Design | `npx impeccable install` | `vercel-labs/agent-skills --skill web-design-guidelines` |
| Workspace / Architecture | `npx skills add RinDig/icm-architect` | `google/elephant-goldfish-model` (needs subagents) |
| Security Audit | `npx skills add trailofbits/skills` | `RedHatProductSecurity/prodsec-skills` (pick one) |
| Minimalist Code / Fewer Tokens | `npx skills add DietrichGebert/ponytail` | `alirezarezvani/claude-skills --skill caveman` |

---

## Categories

Full details and conflict notes are in [docs/skills.md](docs/skills.md#skill-selection-matrix).

| Category | Included Skills |
|:---|:---|
| **Web Development** | `vercel-react-best-practices`, `vercel-composition-patterns`, `vercel-react-native-skills`, Modern Web Guidance, `premium-frontend-ui`, `frontend-ui-dark-ts`, `transformers-js`, Lighthouse |
| **Design & Creative** | Impeccable, Stitch Skills, `web-design-guidelines`, `theme-factory`, `algorithmic-art`, `canvas-design` |
| **Video & Media** | `brag` (`/brag-slim`), `slack-gif-creator`, `vss-manage-alerts` |
| **Research & Verification** | `doublecheck`, `eyeball`, `huggingface-papers`, `autoresearch`, `aiq-research`, MiroFish |
| **Writing & Docs** | Anthropic Document Skills (`docx`, `pptx`, `xlsx`, `pdf`), `wiki-qa`, `wiki-researcher`, `wiki-page-writer`, `notion-research-documentation` |
| **Planning & Architecture** | EGM, `icm-architect`, `grill-me`, `grilling`, `gstack` |
| **Business & Founder** | Founder Skill (11-skill pipeline) |
| **Security & Detection** | Trail of Bits, Red Hat ProdSec, `detection-engineering-coverage-evaluation` |
| **Cloud & Testing** | `cloudflare`, Playwright MCP |
| **Agent Efficiency** | `ponytail`, `caveman`, `continual-learning`, `skill-creator`, FreeHand |

---

## Safety

- Verify `owner/repo` against [sources.txt](sources.txt) before running `npx` or install scripts.
- Inspect newly installed `SKILL.md` files and `scripts/` directories before activating.
- Pure `SKILL.md` skills never ship `.exe` or `.dll` binaries.

---

## Documentation

- [docs/skills.md](docs/skills.md) — Complete catalog, token impact, and Skill Selection Matrix
- [docs/quick-install.md](docs/quick-install.md) — Platform-first and profile-based install commands
- [docs/skill-matcher.md](docs/skill-matcher.md) — 5-question intake and `.agents/project-brief.md` template
- [docs/best-practices.md](docs/best-practices.md) — Context limits, subagent isolation, and pruning
- [agents.md](agents.md) — Agent startup protocol and platform compatibility matrix
- [llms.txt](llms.txt) — Compact machine-readable index for AI agents

---

## Contributing

Pull requests are closed to keep the catalog curated and consistent. To request a skill or report a broken link, [open a GitHub Issue](https://github.com/DevKumar005/Agent-Arsenal/issues/new?template=skill-request.yml) (see [CONTRIBUTING.md](CONTRIBUTING.md)).

*Maintained by Dev Kumar Sharma · [LICENSE](LICENSE)*

#!/usr/bin/env bash
set -euo pipefail

echo "=== Agent Arsenal — Interactive Skill Picker ==="
echo "Tip: Run this inside YOUR project folder (not inside Agent-Arsenal)."
echo ""
echo "1) Select your AI platform:"
echo "   1) Antigravity"
echo "   2) Claude Code"
echo "   3) OpenAI Codex CLI"
echo "   4) Cursor"
echo "   5) GitHub Copilot"
echo "   6) Local LLM (Ollama / LM Studio — 1 lean skill max)"
echo "   7) Universal (auto-detect)"
read -rp "Platform [1-7]: " plat_choice

AGENT_FLAG=""
case "$plat_choice" in
  1) AGENT_FLAG="-a antigravity" ;;
  2) AGENT_FLAG="-a claude-code" ;;
  3) AGENT_FLAG="-a codex" ;;
  4) AGENT_FLAG="-a cursor" ;;
  5) AGENT_FLAG="-a copilot" ;;
  6) AGENT_FLAG="" ;;
  7) AGENT_FLAG="" ;;
  *) echo "Invalid choice."; exit 1 ;;
esac

echo ""
echo "2) Select your work category:"
echo "   1) Web Development & Frontend (React / Next.js)"
echo "   2) Design & Anti-Slop UI"
echo "   3) Video & Launch Demos"
echo "   4) Research & Fact-Checking"
echo "   5) Writing, Docs & Codebase Wikis"
echo "   6) Planning & Workspace Architecture (ICM / Grill)"
echo "   7) Business & Founder Validation"
echo "   8) Security & Auditing"
echo "   9) Cloud & E2E Testing (Cloudflare / Playwright)"
echo "  10) Minimalist Code & Token Efficiency (Ponytail / Caveman)"
echo "  11) Skill missing? Open a GitHub Issue"
read -rp "Category [1-11]: " cat_choice

CMD=""
case "$cat_choice" in
  1)
    if [ "$plat_choice" = "6" ]; then
      CMD="npx skills add GoogleChrome/modern-web-guidance"
    else
      CMD="npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices $AGENT_FLAG"
    fi
    ;;
  2) CMD="npx impeccable install" ;;
  3) CMD="npx skills add latent-spaces/brag --skill brag-slim $AGENT_FLAG" ;;
  4) CMD="npx skills add github/awesome-copilot --skill doublecheck $AGENT_FLAG" ;;
  5) CMD="npx skills add microsoft/skills --skill wiki-qa $AGENT_FLAG" ;;
  6) CMD="npx skills add RinDig/icm-architect $AGENT_FLAG" ;;
  7) echo "In Claude Code, run: /plugin marketplace add Jakeschincariol/founder-skill"; exit 0 ;;
  8) CMD="npx skills add trailofbits/skills $AGENT_FLAG" ;;
  9) CMD="npx skills add cloudflare/skills --skill cloudflare $AGENT_FLAG" ;;
  10) CMD="npx skills add DietrichGebert/ponytail $AGENT_FLAG" ;;
  11)
    echo "Request a skill here (PRs are closed):"
    echo "https://github.com/DevKumar005/Agent-Arsenal/issues/new?template=skill-request.yml"
    exit 0
    ;;
  *) echo "Invalid choice."; exit 1 ;;
esac

echo ""
echo "Recommended command:"
echo "  $CMD"
echo ""
read -rp "Run this command in $(pwd)? [y/N]: " confirm
if [[ "$confirm" =~ ^[Yy]$ ]]; then
  $CMD
  echo ""
  echo "Done! Security reminder: inspect the newly installed SKILL.md (and any scripts/) before activating."
else
  echo "Cancelled. Copy and run the command above whenever you're ready."
fi

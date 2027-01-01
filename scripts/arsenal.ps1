Write-Host "=== Agent Arsenal - Interactive Skill Picker ===" -ForegroundColor Cyan
Write-Host "Tip: Run this inside YOUR project folder (not inside Agent-Arsenal).`n"

Write-Host "1) Select your AI platform:"
Write-Host "   1) Antigravity"
Write-Host "   2) Claude Code"
Write-Host "   3) OpenAI Codex CLI"
Write-Host "   4) Cursor"
Write-Host "   5) GitHub Copilot"
Write-Host "   6) Local LLM (Ollama / LM Studio - 1 lean skill max)"
Write-Host "   7) Universal (auto-detect)"
$platChoice = Read-Host "Platform [1-7]"

$agentArgs = @()
switch ($platChoice) {
    "1" { $agentArgs = @("-a", "antigravity") }
    "2" { $agentArgs = @("-a", "claude-code") }
    "3" { $agentArgs = @("-a", "codex") }
    "4" { $agentArgs = @("-a", "cursor") }
    "5" { $agentArgs = @("-a", "copilot") }
    "6" { $agentArgs = @() }
    "7" { $agentArgs = @() }
    default { Write-Host "Invalid choice." -ForegroundColor Red; exit 1 }
}

Write-Host "`n2) Select your work category:"
Write-Host "   1) Web Development & Frontend (React / Next.js)"
Write-Host "   2) Design & Anti-Slop UI"
Write-Host "   3) Video & Launch Demos"
Write-Host "   4) Research & Fact-Checking"
Write-Host "   5) Writing, Docs & Codebase Wikis"
Write-Host "   6) Planning & Workspace Architecture (ICM / Grill)"
Write-Host "   7) Business & Founder Validation"
Write-Host "   8) Security & Auditing"
Write-Host "   9) Cloud & E2E Testing (Cloudflare / Playwright)"
Write-Host "  10) Minimalist Code & Token Efficiency (Ponytail / Caveman)"
Write-Host "  11) Skill missing? Open a GitHub Issue"
$catChoice = Read-Host "Category [1-11]"

$cmdArgs = @()
$exe = "npx"

switch ($catChoice) {
    "1" {
        if ($platChoice -eq "6") {
            $cmdArgs = @("skills", "add", "GoogleChrome/modern-web-guidance")
        } else {
            $cmdArgs = @("skills", "add", "vercel-labs/agent-skills", "--skill", "vercel-react-best-practices") + $agentArgs
        }
    }
    "2" { $cmdArgs = @("impeccable", "install") }
    "3" { $cmdArgs = @("skills", "add", "latent-spaces/brag", "--skill", "brag-slim") + $agentArgs }
    "4" { $cmdArgs = @("skills", "add", "github/awesome-copilot", "--skill", "doublecheck") + $agentArgs }
    "5" { $cmdArgs = @("skills", "add", "microsoft/skills", "--skill", "wiki-qa") + $agentArgs }
    "6" { $cmdArgs = @("skills", "add", "RinDig/icm-architect") + $agentArgs }
    "7" {
        Write-Host "`nIn Claude Code, run: /plugin marketplace add Jakeschincariol/founder-skill" -ForegroundColor Yellow
        exit 0
    }
    "8" { $cmdArgs = @("skills", "add", "trailofbits/skills") + $agentArgs }
    "9" { $cmdArgs = @("skills", "add", "cloudflare/skills", "--skill", "cloudflare") + $agentArgs }
    "10" { $cmdArgs = @("skills", "add", "DietrichGebert/ponytail") + $agentArgs }
    "11" {
        Write-Host "`nRequest a skill here (PRs are closed):" -ForegroundColor Yellow
        Write-Host "https://github.com/DevKumar005/Agent-Arsenal/issues/new?template=skill-request.yml"
        exit 0
    }
    default { Write-Host "Invalid choice." -ForegroundColor Red; exit 1 }
}

$displayCmd = "$exe $($cmdArgs -join ' ')"
Write-Host "`nRecommended command:" -ForegroundColor Green
Write-Host "  $displayCmd`n"

$confirm = Read-Host "Run this command in $((Get-Location).Path)? [y/N]"
if ($confirm -match "^[Yy]$") {
    & $exe @cmdArgs
    Write-Host "`nDone! Security reminder: inspect the newly installed SKILL.md (and any scripts/) before activating." -ForegroundColor Yellow
} else {
    Write-Host "Cancelled. Copy and run the command above whenever you're ready."
}

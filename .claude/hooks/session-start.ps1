# SessionStart hook: runs automatically when a Claude Code session opens in this project.
# Anything printed here is added to Claude's context, so Claude starts already knowing
# the latest progress and what's in flight.

$root = Split-Path (Split-Path $PSScriptRoot)   # .claude\hooks -> .claude -> project root

$progress = Join-Path $root "docs\PROGRESS.md"
if (Test-Path $progress) {
    Write-Output "=== docs/PROGRESS.md (latest) ==="
    Get-Content $progress -TotalCount 25
}

$current = Join-Path $root "docs\plans\Current_Plans"
$plans = Get-ChildItem $current -File -ErrorAction SilentlyContinue | Where-Object Name -ne ".gitkeep"
if ($plans) {
    Write-Output ""
    Write-Output "=== Active plans (docs/plans/Current_Plans) ==="
    $plans | ForEach-Object { "- " + $_.Name }
}

exit 0

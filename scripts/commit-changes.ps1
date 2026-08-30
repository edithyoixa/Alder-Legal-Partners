<#
Usage:
  .\commit-changes.ps1 -Message "your commit message" [-Push]

This script stages the files changed by the inquiry and email work, commits them with the provided message,
and optionally pushes. It requires `git` to be installed and available in PATH.
#>

param(
  [string]$Message = "fix: support admin inquiry form actions",
  [switch]$Push
)

Set-Location -Path (Split-Path -Path $PSScriptRoot -Parent)

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Error "git is not installed or not in PATH. Install Git and re-run this script."
  exit 1
}

$files = @(
  "app/api/inquiries/route.ts",
  "README.md",
  "app/api/contact/route.ts",
  "app/api/email/test/route.ts",
  ".env.local.example"
)

git add -- $files
git commit -m $Message

if ($Push) {
  git push
}

Write-Output "Done. Committed changes with message: $Message"

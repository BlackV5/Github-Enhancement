param(
    [Parameter(Mandatory = $true)]
    [ValidatePattern('^[A-Za-z0-9_.-]+$')]
    [string]$Owner,

    [Parameter(Mandatory = $true)]
    [ValidatePattern('^[A-Za-z0-9_.-]+$')]
    [string]$Repo
)

$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$targets = @(
    (Join-Path $root 'Github-Enhancement-High-Speed-Download.user.js'),
    (Join-Path $root 'README.md')
)
$utf8 = New-Object System.Text.UTF8Encoding($false)
$userscript = $targets[0]
$userscriptText = [System.IO.File]::ReadAllText($userscript, $utf8)
if ($userscriptText -match '@homepageURL\s+https://github\.com/([^/\s]+)/([^/\s]+)') {
    $oldOwner = $Matches[1]
    $oldRepo = $Matches[2]
} else {
    throw 'Cannot find current repository from @homepageURL in userscript'
}

foreach ($file in $targets) {
    if (-not (Test-Path -LiteralPath $file)) {
        throw "File not found: $file"
    }
    $text = [System.IO.File]::ReadAllText($file, $utf8)
    $text = $text.Replace('YOUR_GITHUB_USERNAME', $Owner).Replace('YOUR_REPO_NAME', $Repo)
    $text = $text.Replace("$oldOwner/$oldRepo", "$Owner/$Repo")
    [System.IO.File]::WriteAllText($file, $text, $utf8)
}

Write-Host "已更新 GitHub 仓库信息：https://github.com/$Owner/$Repo"
Write-Host "请确认默认分支为 main，并提交、推送后再通过 Raw 链接安装脚本。"

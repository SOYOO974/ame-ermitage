<#
  Garde une copie locale identique à la branche GitHub « encyclopedie ».
  Avance rapide seulement : rien n'est écrasé, supprimé ni envoyé. Ne lit pas .env.local.

  Une synchronisation :    powershell -ExecutionPolicy Bypass -File scripts\sync-pc.ps1
  Automatique (30 min) :   powershell -ExecutionPolicy Bypass -File scripts\sync-pc.ps1 -Installer
  Arrêter l'automatique :  powershell -ExecutionPolicy Bypass -File scripts\sync-pc.ps1 -Desinstaller
#>
param(
  [string]$Projet = (Split-Path -Parent $PSScriptRoot),
  [string]$Branche = 'encyclopedie',
  [int]$Minutes = 30,
  [string]$Journal,
  [switch]$Installer,
  [switch]$Desinstaller
)

$Tache = 'Gardiens du Lagon - synchro'
if (-not $Journal) { $Journal = Join-Path (Split-Path -Parent $Projet) 'gardiens-lagon-sync.log' }

function Write-Journal([string]$Texte) {
  $ligne = '{0}  {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Texte
  Write-Host $ligne
  $avant = @(Get-Content -LiteralPath $Journal -Encoding UTF8 -ErrorAction SilentlyContinue | Select-Object -Last 199)
  Set-Content -LiteralPath $Journal -Value ($avant + $ligne) -Encoding UTF8
}

if ($Desinstaller) {
  Unregister-ScheduledTask -TaskName $Tache -Confirm:$false -ErrorAction SilentlyContinue
  Write-Journal 'Synchro automatique retiree.'
  exit 0
}

if ($Installer) {
  try {
    $arguments = '-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "{0}"' -f $PSCommandPath
    $action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument $arguments
    $declencheur = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes $Minutes)
    $reglages = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
    Register-ScheduledTask -TaskName $Tache -Action $action -Trigger $declencheur -Settings $reglages -Force -ErrorAction Stop | Out-Null
    Write-Journal "Synchro automatique installee : toutes les $Minutes minutes."
  } catch {
    Write-Journal "ECHEC de l'installation : $($_.Exception.Message)"
    exit 1
  }
}

$env:GIT_TERMINAL_PROMPT = '0'
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Write-Journal 'ARRET : git introuvable.'; exit 1 }

$actuelle = git -C $Projet symbolic-ref --short HEAD
if ($actuelle -ne $Branche) { Write-Journal "ARRET : la branche ouverte est '$actuelle', pas '$Branche'."; exit 1 }

$modifies = @(git -C $Projet status --porcelain --untracked-files=no)
if ($modifies.Count -gt 0) { Write-Journal "ARRET : $($modifies.Count) fichier(s) modifie(s) sur le PC. Rien n'a ete touche."; exit 1 }

$ref = "refs/remotes/origin/$Branche"
git -C $Projet fetch --quiet origin "+refs/heads/${Branche}:$ref"
if ($LASTEXITCODE -ne 0) { Write-Journal 'ECHEC : GitHub ne repond pas.'; exit 1 }

$avantMaj = git -C $Projet rev-parse HEAD
git -C $Projet merge --ff-only --quiet $ref
if ($LASTEXITCODE -ne 0) { Write-Journal 'ARRET : le PC contient des commits absents de GitHub.'; exit 1 }

$local = git -C $Projet rev-parse HEAD
$distant = git -C $Projet rev-parse $ref
if ($local -ne $distant) { Write-Journal "DIFFERENT : PC $($local.Substring(0,7)), GitHub $($distant.Substring(0,7))."; exit 1 }

if ($local -eq $avantMaj) { Write-Journal "IDENTIQUE : $($local.Substring(0,7))." }
else {
  Write-Journal "MIS A JOUR : $($avantMaj.Substring(0,7)) -> $($local.Substring(0,7))."
  if (git -C $Projet diff --name-only $avantMaj $local -- package-lock.json) { Write-Journal 'A FAIRE : npm install (les dependances ont change).' }
}
exit 0

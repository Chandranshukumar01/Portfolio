# Qoder AI (Tongyi Lingma) ULTIMATE Reset Script for Windows
# This script performs a deep system-wide wipe of all Qoder/Lingma identifiers.

Write-Host "Stopping Qoder and Lingma processes..." -ForegroundColor Cyan
$processes = @("*Qoder*", "*Lingma*", "*Alibaba*", "*Aliyun*")
foreach ($proc in $processes) {
    Get-Process | Where-Object { $_.Name -like $proc } | Stop-Process -Force -ErrorAction SilentlyContinue
}

# 1. Clean Registry Keys (HKEY_CURRENT_USER)
Write-Host "`nCleaning Registry Keys..." -ForegroundColor Cyan
$regPaths = @(
    "HKCU:\Software\Qoder",
    "HKCU:\Software\Lingma",
    "HKCU:\Software\Alibaba",
    "HKCU:\Software\Aliyun"
)
foreach ($regPath in $regPaths) {
    if (Test-Path $regPath) {
        Remove-Item -Path $regPath -Recurse -Force -ErrorAction SilentlyContinue
        Write-Host "  Removed: $regPath"
    }
}

# 2. Gather all potential base directories
$userProfiles = Get-ChildItem "C:\Users" -Directory -ErrorAction SilentlyContinue
$potentialBasePaths = New-Object System.Collections.Generic.List[string]

$potentialBasePaths.Add("C:\ProgramData\Qoder")
$potentialBasePaths.Add("C:\ProgramData\Lingma")
$potentialBasePaths.Add("C:\Users\Extra\AppData\Local\Programs\Qoder")

foreach ($profile in $userProfiles) {
    $name = $profile.Name
    if ($name -eq "Public" -or $name -eq "Default" -or $name -eq "Default User") { continue }
    $potentialBasePaths.Add("C:\Users\$name\AppData\Roaming\Qoder")
    $potentialBasePaths.Add("C:\Users\$name\AppData\Local\Qoder")
    $potentialBasePaths.Add("C:\Users\$name\.qoder")
    $potentialBasePaths.Add("C:\Users\$name\.lingma")
    $potentialBasePaths.Add("C:\Users\$name\.aliyun")
}

$foundAny = $false

# 3. Process each found directory
foreach ($basePath in $potentialBasePaths | Select-Object -Unique) {
    if (Test-Path $basePath) {
        $foundAny = $true
        $scanPaths = @($basePath, (Join-Path $basePath "User"), (Join-Path $basePath "globalStorage"))
        
        foreach ($qoderData in $scanPaths) {
            if (Test-Path $qoderData) {
                Write-Host "`n[FOUND] $qoderData" -ForegroundColor Green
                
                $storageJson = Join-Path $qoderData "globalStorage\storage.json"
                if (-not (Test-Path $storageJson)) { $storageJson = Join-Path $qoderData "storage.json" }

                $filesToRemove = @("machineid", "deviceid", "hardware_uuid", "system_uuid", "Local State", "Cookies", "telemetry.json", "access_token", "installation_id", "login_state")
                foreach ($file in $filesToRemove) {
                    $path = Join-Path $qoderData $file
                    if (Test-Path $path) {
                        Remove-Item -Path $path -Force -ErrorAction SilentlyContinue
                        Write-Host "  Removed: $file"
                    }
                }

                $foldersToClear = @("Cache", "GPUCache", "Code Cache", "DawnGraphiteCache", "ShaderCache", "IndexedDB", "Local Storage", "History")
                foreach ($folder in $foldersToClear) {
                    $path = Join-Path $qoderData $folder
                    if (Test-Path $path) {
                        Remove-Item -Path $path -Recurse -Force -ErrorAction SilentlyContinue
                        Write-Host "  Cleared: $folder"
                    }
                }

                if (Test-Path $storageJson) {
                    Write-Host "  Resetting storage.json identifiers..." -ForegroundColor Yellow
                    try {
                        $json = Get-Content $storageJson -Raw | ConvertFrom-Json
                        $newUuid = [guid]::NewGuid().ToString()
                        $fields = @("telemetry.machineId", "machineId", "deviceId", "telemetry.devDeviceId", "telemetry.installationId", "telemetry.macMachineId", "telemetry.sqmId")
                        foreach ($field in $fields) {
                            if ($json.PSObject.Properties[$field]) { $json.$field = $newUuid }
                        }
                        $json | ConvertTo-Json -Depth 10 | Set-Content $storageJson
                        Write-Host "    IDs randomized."
                    } catch { Write-Host "    Skipped JSON reset." -ForegroundColor Gray }
                }
            }
        }
    }
}

Write-Host "`n" + ("=" * 50) -ForegroundColor Cyan
Write-Host "DEEP RESET COMPLETE!" -ForegroundColor Cyan
Write-Host "CRITICAL NEXT STEPS:" -ForegroundColor White
Write-Host "1. LOGOUT from qoder.com and alibaba.com in your web browser." -ForegroundColor Yellow
Write-Host "2. Use an Incognito/Private window for the NEW sign-up." -ForegroundColor Yellow
Write-Host "3. Change your IP address (VPN or Mobile Hotspot) before first login." -ForegroundColor Yellow
Write-Host "4. If still blocked, you may need to manually change HKLM\SOFTWARE\Microsoft\Cryptography\MachineGuid" -ForegroundColor Red
Write-Host ("=" * 50) -ForegroundColor Cyan

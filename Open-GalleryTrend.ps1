$ErrorActionPreference = "Stop"

$project = "D:\Android application projects\Trend Gallery"
$serverScript = Join-Path $project "Start-GalleryTrendServer.ps1"
$url = "http://127.0.0.1:8001"

Add-Type -AssemblyName System.Windows.Forms

function Show-LaunchError($message) {
    [System.Windows.Forms.MessageBox]::Show(
        $message,
        "Gallery Trend",
        [System.Windows.Forms.MessageBoxButtons]::OK,
        [System.Windows.Forms.MessageBoxIcon]::Error
    ) | Out-Null
}

try {
    # Check whether port 8001 is already listening
    $listener = Get-NetTCPConnection -LocalPort 8001 -State Listen -ErrorAction SilentlyContinue

    if (!$listener) {
        # Start the local web server in the background
        Start-Process -FilePath "powershell.exe" `
            -WindowStyle Hidden `
            -ArgumentList @(
                "-NoProfile",
                "-ExecutionPolicy", "Bypass",
                "-File", "`"$serverScript`""
            )
    }

    # Wait for the website to become available
    $ready = $false

    for ($i = 0; $i -lt 30; $i++) {
        Start-Sleep -Milliseconds 500

        try {
            $response = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2

            if ($response.StatusCode -eq 200 -and
                $response.Content.Contains("Gallery Trend")) {
                $ready = $true
                break
            }
        }
        catch {
            # Keep waiting
        }
    }

    if (!$ready) {
        throw "The website did not become ready on port 8001. Check whether Python is installed or whether another application is using this port."
    }

    # Open website in default browser
    Start-Process $url
}
catch {
    Show-LaunchError $_.Exception.Message
}

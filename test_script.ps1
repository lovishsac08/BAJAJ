$baseUrl = "http://localhost:3000"

function Test-Endpoint {
    param($Name, $Method, $Path, $Body, $ExpectedStatus)
    Write-Host "Testing $Name..." -NoNewline
    try {
        if ($Method -eq "GET") {
            $response = Invoke-RestMethod -Uri "$baseUrl$Path" -Method Get -ErrorAction Stop
        } else {
             $response = Invoke-RestMethod -Uri "$baseUrl$Path" -Method Post -Body ($Body | ConvertTo-Json) -ContentType "application/json" -ErrorAction Stop
        }
        Write-Host " [PASS]" -ForegroundColor Green
        # Write-Host ($response | ConvertTo-Json -Depth 2)
    } catch {
        $errorResponse = $_.Exception.Response
         if ($ExpectedStatus -and $errorResponse.StatusCode.value__ -eq $ExpectedStatus) {
            Write-Host " [PASS] (Expected Error)" -ForegroundColor Green
        } else {
            Write-Host " [FAIL]" -ForegroundColor Red
            Write-Host $_.Exception.Message
            if ($errorResponse) {
                # Write-Host ($errorResponse.GetResponseStream() | Out-String)
            }
        }
    }
}

Test-Endpoint -Name "Health Check" -Method "GET" -Path "/health"

Test-Endpoint -Name "Fibonacci (10)" -Method "POST" -Path "/bfhl" -Body @{ fibonacci = 10 }
Test-Endpoint -Name "Prime ([1,2,3,4,5])" -Method "POST" -Path "/bfhl" -Body @{ prime = @(1, 2, 3, 4, 5) }
Test-Endpoint -Name "LCM ([4,6])" -Method "POST" -Path "/bfhl" -Body @{ lcm = @(4, 6) }
Test-Endpoint -Name "HCF ([8,12])" -Method "POST" -Path "/bfhl" -Body @{ hcf = @(8, 12) }
Test-Endpoint -Name "AI (Hello)" -Method "POST" -Path "/bfhl" -Body @{ AI = "Hello" }

# Invalid cases
Test-Endpoint -Name "Invalid: Empty Body" -Method "POST" -Path "/bfhl" -Body @{} -ExpectedStatus 400
Test-Endpoint -Name "Invalid: Multiple Keys" -Method "POST" -Path "/bfhl" -Body @{ fibonacci = 1; prime = @(2) } -ExpectedStatus 400
Test-Endpoint -Name "Invalid: Wrong Type" -Method "POST" -Path "/bfhl" -Body @{ fibonacci = "ten" } -ExpectedStatus 400

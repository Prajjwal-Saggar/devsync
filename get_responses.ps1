
# Get detailed response samples for documentation
$devBody = '{"email":"alice@devsync.io","password":"password123"}'
$devLogin = Invoke-RestMethod -Uri "http://localhost:8081/api/auth/login" -Method Post -Body $devBody -ContentType "application/json"
$devToken = $devLogin.token

$leadBody = '{"email":"bob@devsync.io","password":"password123"}'
$leadLogin = Invoke-RestMethod -Uri "http://localhost:8081/api/auth/login" -Method Post -Body $leadBody -ContentType "application/json"
$leadToken = $leadLogin.token

Write-Host "=== AUTH LOGIN RESPONSE (DEVELOPER) ==="
$devLogin | ConvertTo-Json -Depth 3

Write-Host ""
Write-Host "=== AUTH LOGIN RESPONSE (TEAM_LEAD) ==="
$leadLogin | ConvertTo-Json -Depth 3

$devHeaders = @{ "Authorization" = "Bearer $devToken" }
$leadHeaders = @{ "Authorization" = "Bearer $leadToken" }

Write-Host ""
Write-Host "=== MY STANDUPS (DEVELOPER) ==="
$myStandups = Invoke-RestMethod -Uri "http://localhost:8082/api/standup/my" -Method Get -Headers $devHeaders
$myStandups | ConvertTo-Json -Depth 5

Write-Host ""
Write-Host "=== TODAY STANDUP (DEVELOPER) ==="
$todayStandup = Invoke-RestMethod -Uri "http://localhost:8082/api/standup/today" -Method Get -Headers $devHeaders
$todayStandup | ConvertTo-Json -Depth 5

Write-Host ""
Write-Host "=== TEAM STANDUP FEED (TEAM_LEAD) ==="
$teamData = Invoke-RestMethod -Uri "http://localhost:8082/api/standup/team/alpha" -Method Get -Headers $leadHeaders
$teamData | ConvertTo-Json -Depth 5

Write-Host ""
Write-Host "=== TEAM BLOCKERS (TEAM_LEAD) ==="
$blockersData = Invoke-RestMethod -Uri "http://localhost:8082/api/standup/team/alpha/blockers" -Method Get -Headers $leadHeaders
$blockersData | ConvertTo-Json -Depth 5

$from = (Get-Date).AddDays(-7).ToString("yyyy-MM-dd")
$to = (Get-Date -Format "yyyy-MM-dd")
$reportBody = "{`"teamName`":`"alpha`",`"from`":`"$from`",`"to`":`"$to`"}"

Write-Host ""
Write-Host "=== WEEKLY SUMMARY ANALYTICS ==="
$weeklySummary = Invoke-RestMethod -Uri "http://localhost:8083/api/analytics/report/WEEKLY_SUMMARY" -Method Post -Body $reportBody -ContentType "application/json" -Headers $leadHeaders
$weeklySummary | ConvertTo-Json -Depth 5

Write-Host ""
Write-Host "=== HEATMAP ANALYTICS ==="
$heatmap = Invoke-RestMethod -Uri "http://localhost:8083/api/analytics/report/HEATMAP" -Method Post -Body $reportBody -ContentType "application/json" -Headers $leadHeaders
$heatmap | ConvertTo-Json -Depth 5

Write-Host ""
Write-Host "=== BLOCKER FREQUENCY ANALYTICS ==="
$blockerFreq = Invoke-RestMethod -Uri "http://localhost:8083/api/analytics/report/BLOCKER_FREQUENCY" -Method Post -Body $reportBody -ContentType "application/json" -Headers $leadHeaders
$blockerFreq | ConvertTo-Json -Depth 5

Write-Host ""
Write-Host "=== BLOCKERS REPORT (via /blockers endpoint) ==="
$blockerReport = Invoke-RestMethod -Uri "http://localhost:8083/api/analytics/blockers" -Method Post -Body $reportBody -ContentType "application/json" -Headers $leadHeaders
$blockerReport | ConvertTo-Json -Depth 5

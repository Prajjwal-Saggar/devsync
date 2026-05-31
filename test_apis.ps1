
# DevSync API Test Script
param()

$results = [System.Collections.ArrayList]::new()
$devToken = ""
$leadToken = ""

function Test-Api {
    param($name, $method, $url, $body, $headers, $expectFail = $false, $expectStatus = 0)
    try {
        $params = @{
            Uri = $url
            Method = $method
            ContentType = "application/json"
            TimeoutSec = 10
        }
        if ($body) { $params.Body = $body }
        if ($headers) { $params.Headers = $headers }
        
        $r = Invoke-RestMethod @params
        if ($expectFail) {
            $null = $results.Add("FAIL  [$name] Expected failure but got success")
        } else {
            $null = $results.Add("PASS  [$name] OK")
        }
        return $r
    } catch {
        $statusCode = $_.Exception.Response.StatusCode.value__
        $responseBody = ""
        try {
            $stream = $_.Exception.Response.GetResponseStream()
            $reader = New-Object System.IO.StreamReader($stream)
            $responseBody = $reader.ReadToEnd()
        } catch {}
        
        if ($expectFail) {
            $null = $results.Add("PASS  [$name] Correctly rejected (HTTP $statusCode): $responseBody")
        } else {
            $null = $results.Add("FAIL  [$name] HTTP $statusCode - $responseBody")
        }
        return $null
    }
}

Write-Host "================================================"
Write-Host "     DEVSYNC API COMPREHENSIVE TEST SUITE"
Write-Host "================================================"
Write-Host ""

# =========================================
# AUTH SERVICE TESTS (port 8081)
# =========================================
Write-Host "=== AUTH SERVICE (port 8081) ==="

# Health
$r = Test-Api -name "AUTH_HEALTH" -method "GET" -url "http://localhost:8081/api/auth/health"

# Valid Register DEVELOPER
$body = '{"name":"Alice Dev","email":"alice@devsync.io","password":"password123","role":"DEVELOPER"}'
$r = Test-Api -name "REGISTER_DEVELOPER" -method "POST" -url "http://localhost:8081/api/auth/register" -body $body
if ($r) { $devToken = $r.token }

# Valid Register TEAM_LEAD
$body = '{"name":"Bob Lead","email":"bob@devsync.io","password":"password123","role":"TEAM_LEAD"}'
$r = Test-Api -name "REGISTER_TEAM_LEAD" -method "POST" -url "http://localhost:8081/api/auth/register" -body $body
if ($r) { $leadToken = $r.token }

# Valid Register ADMIN
$body = '{"name":"Carol Admin","email":"carol@devsync.io","password":"password123","role":"ADMIN"}'
$r = Test-Api -name "REGISTER_ADMIN" -method "POST" -url "http://localhost:8081/api/auth/register" -body $body

# Duplicate email
$body = '{"name":"Alice Dev","email":"alice@devsync.io","password":"password123","role":"DEVELOPER"}'
Test-Api -name "REGISTER_DUPLICATE_EMAIL" -method "POST" -url "http://localhost:8081/api/auth/register" -body $body -expectFail $true | Out-Null

# Missing required fields
$body = '{"email":"partial@test.com"}'
Test-Api -name "REGISTER_MISSING_FIELDS" -method "POST" -url "http://localhost:8081/api/auth/register" -body $body -expectFail $true | Out-Null

# Invalid role
$body = '{"name":"Test","email":"invalid_role@test.com","password":"pass123","role":"SUPERUSER"}'
Test-Api -name "REGISTER_INVALID_ROLE" -method "POST" -url "http://localhost:8081/api/auth/register" -body $body -expectFail $true | Out-Null

# Short password (<6 chars)
$body = '{"name":"Test","email":"short@test.com","password":"abc","role":"DEVELOPER"}'
Test-Api -name "REGISTER_SHORT_PASSWORD" -method "POST" -url "http://localhost:8081/api/auth/register" -body $body -expectFail $true | Out-Null

# Invalid email format
$body = '{"name":"Test","email":"notanemail","password":"password123","role":"DEVELOPER"}'
Test-Api -name "REGISTER_INVALID_EMAIL" -method "POST" -url "http://localhost:8081/api/auth/register" -body $body -expectFail $true | Out-Null

# Valid login
$body = '{"email":"alice@devsync.io","password":"password123"}'
$r = Test-Api -name "LOGIN_VALID" -method "POST" -url "http://localhost:8081/api/auth/login" -body $body
if ($r -and $r.token) { $devToken = $r.token }

# Login TEAM_LEAD
$body = '{"email":"bob@devsync.io","password":"password123"}'
$r = Test-Api -name "LOGIN_TEAM_LEAD" -method "POST" -url "http://localhost:8081/api/auth/login" -body $body
if ($r -and $r.token) { $leadToken = $r.token }

# Wrong password
$body = '{"email":"alice@devsync.io","password":"wrongpassword"}'
Test-Api -name "LOGIN_WRONG_PASSWORD" -method "POST" -url "http://localhost:8081/api/auth/login" -body $body -expectFail $true | Out-Null

# User not found
$body = '{"email":"nobody@devsync.io","password":"password123"}'
Test-Api -name "LOGIN_USER_NOT_FOUND" -method "POST" -url "http://localhost:8081/api/auth/login" -body $body -expectFail $true | Out-Null

# Empty body login
$body = '{}'
Test-Api -name "LOGIN_EMPTY_BODY" -method "POST" -url "http://localhost:8081/api/auth/login" -body $body -expectFail $true | Out-Null

Write-Host ""
Write-Host "devToken captured: $($devToken.Length -gt 0)"
Write-Host "leadToken captured: $($leadToken.Length -gt 0)"

# =========================================
# STANDUP SERVICE TESTS (port 8082)
# =========================================
Write-Host ""
Write-Host "=== STANDUP SERVICE (port 8082) ==="

# Health
Test-Api -name "STANDUP_HEALTH" -method "GET" -url "http://localhost:8082/api/standup/health" | Out-Null

# POST standup without auth
$body = '{"didYesterday":"Worked on auth","doingToday":"Working on standup","teamName":"alpha"}'
Test-Api -name "STANDUP_POST_NO_AUTH" -method "POST" -url "http://localhost:8082/api/standup" -body $body -expectFail $true | Out-Null

if ($devToken) {
    $authHeaders = @{ "Authorization" = "Bearer $devToken" }
    
    # POST standup - valid (DEV user)
    $body = '{"didYesterday":"Completed auth endpoints and JWT integration","doingToday":"Starting standup service endpoints and testing","teamName":"alpha"}'
    $r = Test-Api -name "STANDUP_POST_VALID_DEV" -method "POST" -url "http://localhost:8082/api/standup" -body $body -headers $authHeaders

    # POST standup - duplicate (same day)
    $body = '{"didYesterday":"more work","doingToday":"more work today","teamName":"alpha"}'
    Test-Api -name "STANDUP_POST_DUPLICATE" -method "POST" -url "http://localhost:8082/api/standup" -body $body -headers $authHeaders -expectFail $true | Out-Null

    # POST standup - missing required fields
    $body = '{"didYesterday":"only this field"}'
    Test-Api -name "STANDUP_POST_MISSING_FIELDS" -method "POST" -url "http://localhost:8082/api/standup" -body $body -headers $authHeaders -expectFail $true | Out-Null

    # POST standup with blocker
    # (can't post today again, using second user if we had one - skip for now)
    
    # GET /my - list my standups
    Test-Api -name "STANDUP_GET_MY" -method "GET" -url "http://localhost:8082/api/standup/my" -headers $authHeaders | Out-Null

    # GET /today - today's standup
    Test-Api -name "STANDUP_GET_TODAY" -method "GET" -url "http://localhost:8082/api/standup/today" -headers $authHeaders | Out-Null

    # GET team standups as DEVELOPER (should be 403)
    Test-Api -name "STANDUP_TEAM_AS_DEV_FORBIDDEN" -method "GET" -url "http://localhost:8082/api/standup/team/alpha" -headers $authHeaders -expectFail $true | Out-Null

    # GET team blockers as DEVELOPER (should be 403)
    Test-Api -name "STANDUP_BLOCKERS_AS_DEV_FORBIDDEN" -method "GET" -url "http://localhost:8082/api/standup/team/alpha/blockers" -headers $authHeaders -expectFail $true | Out-Null
}

if ($leadToken) {
    $leadHeaders = @{ "Authorization" = "Bearer $leadToken" }
    
    # POST standup as TEAM LEAD
    $body = '{"didYesterday":"Reviewed all PRs and ran sprint retrospective","doingToday":"Planning sprint 3 backlog grooming","blockers":"Waiting for stakeholder approval on design","teamName":"alpha"}'
    $r = Test-Api -name "STANDUP_POST_TEAM_LEAD" -method "POST" -url "http://localhost:8082/api/standup" -body $body -headers $leadHeaders

    # GET team standups as TEAM_LEAD (should work)
    $r = Test-Api -name "STANDUP_TEAM_AS_LEAD" -method "GET" -url "http://localhost:8082/api/standup/team/alpha" -headers $leadHeaders

    # GET team blockers as TEAM_LEAD
    $r = Test-Api -name "STANDUP_BLOCKERS_AS_LEAD" -method "GET" -url "http://localhost:8082/api/standup/team/alpha/blockers" -headers $leadHeaders

    # GET team standups with date filter
    $today = (Get-Date -Format "yyyy-MM-dd")
    $r = Test-Api -name "STANDUP_TEAM_WITH_DATE" -method "GET" -url "http://localhost:8082/api/standup/team/alpha?date=$today" -headers $leadHeaders

    # GET team standups range
    $from = (Get-Date).AddDays(-7).ToString("yyyy-MM-dd")
    $to = (Get-Date -Format "yyyy-MM-dd")
    $r = Test-Api -name "STANDUP_TEAM_RANGE" -method "GET" -url "http://localhost:8082/api/standup/team/alpha/range?from=$from&to=$to" -headers $leadHeaders
}

# Invalid/expired token
$fakeHeaders = @{ "Authorization" = "Bearer this.is.fake.token" }
Test-Api -name "STANDUP_INVALID_TOKEN" -method "GET" -url "http://localhost:8082/api/standup/my" -headers $fakeHeaders -expectFail $true | Out-Null

# =========================================
# ANALYTICS SERVICE TESTS (port 8083)
# =========================================
Write-Host ""
Write-Host "=== ANALYTICS SERVICE (port 8083) ==="

# Health
Test-Api -name "ANALYTICS_HEALTH" -method "GET" -url "http://localhost:8083/api/analytics/health" | Out-Null

$from = (Get-Date).AddDays(-7).ToString("yyyy-MM-dd")
$to = (Get-Date -Format "yyyy-MM-dd")

if ($leadToken) {
    $leadHeaders = @{ "Authorization" = "Bearer $leadToken" }
    
    # WEEKLY_SUMMARY report
    $body = "{`"teamName`":`"alpha`",`"from`":`"$from`",`"to`":`"$to`"}"
    $r = Test-Api -name "ANALYTICS_WEEKLY_SUMMARY" -method "POST" -url "http://localhost:8083/api/analytics/report/WEEKLY_SUMMARY" -body $body -headers $leadHeaders

    # HEATMAP report
    $r = Test-Api -name "ANALYTICS_HEATMAP" -method "POST" -url "http://localhost:8083/api/analytics/report/HEATMAP" -body $body -headers $leadHeaders

    # BLOCKER_FREQUENCY report
    $r = Test-Api -name "ANALYTICS_BLOCKER_FREQ" -method "POST" -url "http://localhost:8083/api/analytics/report/BLOCKER_FREQUENCY" -body $body -headers $leadHeaders

    # Blockers endpoint
    $r = Test-Api -name "ANALYTICS_BLOCKERS_REPORT" -method "POST" -url "http://localhost:8083/api/analytics/blockers" -body $body -headers $leadHeaders

    # Unknown report type
    $r = Test-Api -name "ANALYTICS_UNKNOWN_REPORT_TYPE" -method "POST" -url "http://localhost:8083/api/analytics/report/INVALID_TYPE" -body $body -headers $leadHeaders -expectFail $true

    # Missing required fields
    $r = Test-Api -name "ANALYTICS_MISSING_FIELDS" -method "POST" -url "http://localhost:8083/api/analytics/report/WEEKLY_SUMMARY" -body '{"teamName":"alpha"}' -headers $leadHeaders -expectFail $true
}

if ($devToken) {
    $authHeaders = @{ "Authorization" = "Bearer $devToken" }
    
    # Analytics as DEVELOPER (should be FORBIDDEN)
    $body = "{`"teamName`":`"alpha`",`"from`":`"$from`",`"to`":`"$to`"}"
    Test-Api -name "ANALYTICS_AS_DEV_FORBIDDEN" -method "POST" -url "http://localhost:8083/api/analytics/report/WEEKLY_SUMMARY" -body $body -headers $authHeaders -expectFail $true | Out-Null
}

# No auth on analytics
$body = "{`"teamName`":`"alpha`",`"from`":`"$from`",`"to`":`"$to`"}"
Test-Api -name "ANALYTICS_NO_AUTH" -method "POST" -url "http://localhost:8083/api/analytics/report/WEEKLY_SUMMARY" -body $body -expectFail $true | Out-Null

# =========================================
# PRINT RESULTS
# =========================================
Write-Host ""
Write-Host "================================================"
Write-Host "               FINAL TEST RESULTS"
Write-Host "================================================"
$passCount = 0
$failCount = 0
foreach ($r in $results) {
    if ($r.StartsWith("PASS")) { $passCount++ } else { $failCount++ }
    Write-Host $r
}
Write-Host ""
Write-Host "Total: $($results.Count) | Passed: $passCount | Failed: $failCount"

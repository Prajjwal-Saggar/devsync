package com.devsync.analytics_service.controller;



import com.devsync.analytics_service.dto.ReportRequest;
import com.devsync.analytics_service.service.AnalyticsService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
@Slf4j
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    // POST /api/analytics/report/{type}
    // type = WEEKLY_SUMMARY | HEATMAP | BLOCKER_FREQUENCY
    @PostMapping("/report/{type}")
    public ResponseEntity<Object> generateReport(
            @PathVariable String type,
            @Valid @RequestBody ReportRequest request,
            HttpServletRequest httpRequest) {

        // only TEAM_LEAD and ADMIN can access analytics
        String role = (String) httpRequest.getAttribute("userRole");
        if (!role.equals("TEAM_LEAD") && !role.equals("ADMIN")) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error",
                            "Only TEAM_LEAD and ADMIN can access analytics"));
        }

        // forward the raw JWT to standup-service
        String rawToken = (String) httpRequest.getAttribute("rawToken");

        log.info("Generating {} report for team: {} by: {}",
                type, request.getTeamName(),
                httpRequest.getAttribute("userEmail"));

        Object report = analyticsService.generateReport(
                type, request, rawToken);

        return ResponseEntity.ok(report);
    }

    // POST /api/analytics/blockers
    @PostMapping("/blockers")
    public ResponseEntity<Object> getBlockerReport(
            @Valid @RequestBody ReportRequest request,
            HttpServletRequest httpRequest) {

        String role = (String) httpRequest.getAttribute("userRole");
        if (!role.equals("TEAM_LEAD") && !role.equals("ADMIN")) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error",
                            "Only TEAM_LEAD and ADMIN can access analytics"));
        }

        String rawToken = (String) httpRequest.getAttribute("rawToken");
        Object report = analyticsService.getBlockerReport(request, rawToken);
        return ResponseEntity.ok(report);
    }

    // health check
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "analytics-service");
        return ResponseEntity.ok(response);
    }
}

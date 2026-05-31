package com.devsync.standup_service.controller;



import com.devsync.standup_service.dto.CreateStandupRequest;
import com.devsync.standup_service.dto.StandupResponse;
import com.devsync.standup_service.dto.TeamStandupResponse;
import com.devsync.standup_service.service.StandupService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/standup")
@RequiredArgsConstructor
@Slf4j
public class StandupController {

    private final StandupService standupService;

    // POST /api/standup — post today's standup
    @PostMapping
    public ResponseEntity<StandupResponse> createStandup(
            @Valid @RequestBody CreateStandupRequest request,
            HttpServletRequest httpRequest) {

        // read email + name from request attributes set by JwtFilter
        String userEmail = (String) httpRequest.getAttribute("userEmail");
        String userName  = (String) httpRequest.getAttribute("userName");

        StandupResponse response = standupService.createStandup(
                request, userEmail, userName);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // GET /api/standup/my — get my own standups
    @GetMapping("/my")
    public ResponseEntity<List<StandupResponse>> getMyStandups(
            HttpServletRequest httpRequest) {

        String userEmail = (String) httpRequest.getAttribute("userEmail");
        return ResponseEntity.ok(standupService.getMyStandups(userEmail));
    }

    // GET /api/standup/today — get my standup for today
    @GetMapping("/today")
    public ResponseEntity<StandupResponse> getTodayStandup(
            HttpServletRequest httpRequest) {

        String userEmail = (String) httpRequest.getAttribute("userEmail");
        return ResponseEntity.ok(standupService.getTodayStandup(userEmail));
    }

    // GET /api/standup/team/{teamName}?date=2024-01-15
    @GetMapping("/team/{teamName}")
    public ResponseEntity<?> getTeamStandups(
            @PathVariable String teamName,
            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            HttpServletRequest httpRequest) {

        // only TEAM_LEAD and ADMIN can see team standups
        String role = (String) httpRequest.getAttribute("userRole");
        if (!role.equals("TEAM_LEAD") && !role.equals("ADMIN")) {
            Map<String, String> err = new HashMap<>();
            err.put("error", "Access denied: TEAM_LEAD or ADMIN role required");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(err);
        }

        LocalDate targetDate = date != null ? date : LocalDate.now();
        return ResponseEntity.ok(
                standupService.getTeamStandups(teamName, targetDate));
    }

    // GET /api/standup/team/{teamName}/blockers
    @GetMapping("/team/{teamName}/blockers")
    public ResponseEntity<?> getTeamBlockers(
            @PathVariable String teamName,
            HttpServletRequest httpRequest) {

        String role = (String) httpRequest.getAttribute("userRole");
        if (!role.equals("TEAM_LEAD") && !role.equals("ADMIN")) {
            Map<String, String> err = new HashMap<>();
            err.put("error", "Access denied: TEAM_LEAD or ADMIN role required");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(err);
        }

        return ResponseEntity.ok(standupService.getTeamBlockers(teamName));
    }

    // GET /api/standup/team/{teamName}/range?from=2024-01-01&to=2024-01-07
    @GetMapping("/team/{teamName}/range")
    public ResponseEntity<?> getTeamStandupsBetween(
            @PathVariable String teamName,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate to,
            HttpServletRequest httpRequest) {

        String role = (String) httpRequest.getAttribute("userRole");
        if (!role.equals("TEAM_LEAD") && !role.equals("ADMIN")) {
            Map<String, String> err = new HashMap<>();
            err.put("error", "Access denied: TEAM_LEAD or ADMIN role required");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(err);
        }

        return ResponseEntity.ok(
                standupService.getTeamStandupsBetween(teamName, from, to));
    }

    // health check
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "standup-service");
        return ResponseEntity.ok(response);
    }
}

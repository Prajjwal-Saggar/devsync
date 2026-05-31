package com.devsync.analytics_service.report;



import com.devsync.analytics_service.dto.ReportRequest;
import com.devsync.analytics_service.dto.SprintSummary;
import com.devsync.analytics_service.dto.StandupResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.stream.Collectors;

@Component
@Slf4j
public class WeeklySummaryReport implements ReportGenerator {

    @Override
    public String getReportType() {
        return "WEEKLY_SUMMARY";
    }

    @Override
    public Object generate(List<StandupResponse> standups,
                           ReportRequest request) {

        log.info("Generating weekly summary for team: {}",
                request.getTeamName());

        // count standups per member
        Map<String, Integer> countPerMember = standups.stream()
                .collect(Collectors.groupingBy(
                        StandupResponse::getUserName,
                        Collectors.collectingAndThen(
                                Collectors.counting(),
                                Long::intValue
                        )
                ));

        // collect all key activities (doingToday from each standup)
        List<String> keyActivities = standups.stream()
                .map(s -> s.getUserName() + ": " + s.getDoingToday())
                .collect(Collectors.toList());

        // collect unresolved blockers (non-null, non-empty)
        List<String> unresolvedBlockers = standups.stream()
                .filter(s -> s.getBlockers() != null
                        && !s.getBlockers().isBlank())
                .map(s -> s.getUserName() + ": " + s.getBlockers())
                .collect(Collectors.toList());

        // unique member count
        long totalMembers = standups.stream()
                .map(StandupResponse::getUserEmail)
                .distinct()
                .count();

        return SprintSummary.builder()
                .teamName(request.getTeamName())
                .weekStart(request.getFrom())
                .weekEnd(request.getTo())
                .totalStandups(standups.size())
                .totalMembers((int) totalMembers)
                .standupCountPerMember(countPerMember)
                .keyActivities(keyActivities)
                .unresolvedBlockers(unresolvedBlockers)
                .build();
    }
}
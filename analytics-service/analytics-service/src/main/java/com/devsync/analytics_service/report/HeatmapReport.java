package com.devsync.analytics_service.report;



import com.devsync.analytics_service.dto.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Component
@Slf4j
public class HeatmapReport implements ReportGenerator {

    @Override
    public String getReportType() {
        return "HEATMAP";
    }

    @Override
    public Object generate(List<StandupResponse> standups,
                           ReportRequest request) {

        log.info("Generating heatmap for team: {}",
                request.getTeamName());

        // get all unique members from standups
        Map<String, String> emailToName = standups.stream()
                .collect(Collectors.toMap(
                        StandupResponse::getUserEmail,
                        StandupResponse::getUserName,
                        (a, b) -> a // keep first if duplicate
                ));

        // get all dates in range
        List<LocalDate> allDates = request.getFrom()
                .datesUntil(request.getTo().plusDays(1))
                .collect(Collectors.toList());

        // group standups by userEmail + date
        Map<String, Set<LocalDate>> postedDates = standups.stream()
                .collect(Collectors.groupingBy(
                        StandupResponse::getUserEmail,
                        Collectors.mapping(
                                StandupResponse::getStandupDate,
                                Collectors.toSet()
                        )
                ));

        // build heatmap entries per user
        Map<String, List<HeatmapEntry>> heatmapByUser = new LinkedHashMap<>();
        Map<String, Integer> consistencyScore = new LinkedHashMap<>();

        emailToName.forEach((email, name) -> {
            Set<LocalDate> userPostedDates = postedDates
                    .getOrDefault(email, Collections.emptySet());

            // one entry per date — posted true/false
            List<HeatmapEntry> entries = allDates.stream()
                    .map(date -> HeatmapEntry.builder()
                            .userEmail(email)
                            .userName(name)
                            .date(date)
                            .posted(userPostedDates.contains(date))
                            .build())
                    .collect(Collectors.toList());

            heatmapByUser.put(email, entries);

            // consistency = (posted days / total days) * 100
            int score = allDates.isEmpty() ? 0
                    : (int) ((userPostedDates.size() * 100.0)
                    / allDates.size());
            consistencyScore.put(email, score);
        });

        return HeatmapResponse.builder()
                .teamName(request.getTeamName())
                .from(request.getFrom())
                .to(request.getTo())
                .heatmapByUser(heatmapByUser)
                .consistencyScore(consistencyScore)
                .build();
    }
}
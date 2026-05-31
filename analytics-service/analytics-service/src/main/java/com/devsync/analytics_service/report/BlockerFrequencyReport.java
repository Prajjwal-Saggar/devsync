package com.devsync.analytics_service.report;



import com.devsync.analytics_service.dto.BlockerReport;
import com.devsync.analytics_service.dto.ReportRequest;
import com.devsync.analytics_service.dto.StandupResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.stream.Collectors;

@Component
@Slf4j
public class BlockerFrequencyReport implements ReportGenerator {

    @Override
    public String getReportType() {
        return "BLOCKER_FREQUENCY";
    }

    @Override
    public Object generate(List<StandupResponse> standups,
                           ReportRequest request) {

        log.info("Generating blocker report for team: {}",
                request.getTeamName());

        // filter only standups that have blockers
        List<StandupResponse> withBlockers = standups.stream()
                .filter(s -> s.getBlockers() != null
                        && !s.getBlockers().isBlank())
                .collect(Collectors.toList());

        // count blockers per member
        Map<String, Integer> blockerCount = withBlockers.stream()
                .collect(Collectors.groupingBy(
                        StandupResponse::getUserName,
                        Collectors.collectingAndThen(
                                Collectors.counting(),
                                Long::intValue
                        )
                ));

        // find who is blocked most
        String mostBlocked = blockerCount.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("No blockers reported");

        // collect all blocker descriptions
        List<String> allBlockers = withBlockers.stream()
                .map(s -> s.getUserName() + ": " + s.getBlockers())
                .collect(Collectors.toList());

        return BlockerReport.builder()
                .teamName(request.getTeamName())
                .blockerCountPerMember(blockerCount)
                .mostBlockedMember(mostBlocked)
                .totalBlockers(withBlockers.size())
                .allBlockers(allBlockers)
                .build();
    }
}
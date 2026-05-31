package com.devsync.analytics_service.service;



import com.devsync.analytics_service.client.StandupClient;
import com.devsync.analytics_service.dto.ReportRequest;
import com.devsync.analytics_service.dto.StandupResponse;
import com.devsync.analytics_service.report.ReportGenerator;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@Slf4j
public class AnalyticsService {

    private final StandupClient standupClient;
    private final Map<String, ReportGenerator> generators;

    // Spring injects ALL ReportGenerator beans as a List
    // we convert it to a Map keyed by report type
    public AnalyticsService(StandupClient standupClient,
                            List<ReportGenerator> reportGenerators) {
        this.standupClient = standupClient;
        this.generators = reportGenerators.stream()
                .collect(Collectors.toMap(
                        ReportGenerator::getReportType,
                        Function.identity()
                ));
        log.info("Loaded report generators: {}", this.generators.keySet());
    }

    public Object generateReport(String reportType,
                                 ReportRequest request,
                                 String jwtToken) {

        // find the right strategy
        ReportGenerator generator = generators.get(reportType.toUpperCase());

        if (generator == null) {
            throw new RuntimeException(
                    "Unknown report type: " + reportType
                            + ". Available: " + generators.keySet());
        }

        // fetch standup data from standup-service
        List<StandupResponse> standups = standupClient
                .getTeamStandupsBetween(
                        request.getTeamName(),
                        request.getFrom(),
                        request.getTo(),
                        jwtToken);

        if (standups.isEmpty()) {
            log.warn("No standup data found for team: {} between {} and {}",
                    request.getTeamName(), request.getFrom(), request.getTo());
        }

        // delegate to the correct strategy
        return generator.generate(standups, request);
    }

    public Object getBlockerReport(ReportRequest request,
                                   String jwtToken) {

        // blockers use a dedicated endpoint on standup-service
        List<StandupResponse> blockers = standupClient
                .getTeamBlockers(request.getTeamName(), jwtToken);

        ReportGenerator generator = generators.get("BLOCKER_FREQUENCY");
        return generator.generate(blockers, request);
    }
}
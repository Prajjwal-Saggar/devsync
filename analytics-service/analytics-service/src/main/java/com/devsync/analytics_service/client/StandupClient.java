package com.devsync.analytics_service.client;

import com.devsync.analytics_service.dto.StandupResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.util.Collections;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class StandupClient {

    private final RestTemplate restTemplate;

    @Value("${standup.service.url}")
    private String standupServiceUrl;

    // fetch standups for a team between two dates
    public List<StandupResponse> getTeamStandupsBetween(
            String teamName,
            LocalDate from,
            LocalDate to,
            String jwtToken) {

        String url = standupServiceUrl
                + "/api/standup/team/" + teamName
                + "/range?from=" + from + "&to=" + to;

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setBearerAuth(jwtToken);
            HttpEntity<Void> entity = new HttpEntity<>(headers);

            ResponseEntity<List<StandupResponse>> response = restTemplate.exchange(
                    url,
                    HttpMethod.GET,
                    entity,
                    new ParameterizedTypeReference<List<StandupResponse>>() {}
            );

            return response.getBody() != null
                    ? response.getBody()
                    : Collections.emptyList();

        } catch (Exception e) {
            log.error("Failed to fetch standups from standup-service: {}", e.getMessage());
            return Collections.emptyList();
        }
    }

    // fetch blockers for a team
    public List<StandupResponse> getTeamBlockers(
            String teamName,
            String jwtToken) {

        String url = standupServiceUrl
                + "/api/standup/team/" + teamName + "/blockers";

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setBearerAuth(jwtToken);
            HttpEntity<Void> entity = new HttpEntity<>(headers);

            ResponseEntity<List<StandupResponse>> response = restTemplate.exchange(
                    url,
                    HttpMethod.GET,
                    entity,
                    new ParameterizedTypeReference<List<StandupResponse>>() {}
            );

            return response.getBody() != null
                    ? response.getBody()
                    : Collections.emptyList();

        } catch (Exception e) {
            log.error("Failed to fetch blockers from standup-service: {}", e.getMessage());
            return Collections.emptyList();
        }
    }
}
package com.devsync.standup_service.service;



import com.devsync.standup_service.dto.CreateStandupRequest;
import com.devsync.standup_service.dto.StandupResponse;
import com.devsync.standup_service.dto.TeamStandupResponse;
import com.devsync.standup_service.model.Standup;
import com.devsync.standup_service.repository.StandupRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class StandupService {

    private final StandupRepository standupRepository;

    @Transactional
    public StandupResponse createStandup(CreateStandupRequest request,
                                         String userEmail,
                                         String userName) {

        // prevent duplicate standup for same day
        if (standupRepository.existsByUserEmailAndStandupDate(
                userEmail, LocalDate.now())) {
            throw new RuntimeException(
                    "You have already posted your standup for today");
        }

        Standup standup = Standup.builder()
                .userEmail(userEmail)
                .userName(userName)
                .didYesterday(request.getDidYesterday())
                .doingToday(request.getDoingToday())
                .blockers(request.getBlockers())
                .teamName(request.getTeamName())
                .build();

        Standup saved = standupRepository.save(standup);
        log.info("Standup posted by {} for team {}",
                userEmail, request.getTeamName());

        return mapToResponse(saved);
    }

    // get my standups — developer sees only their own
    public List<StandupResponse> getMyStandups(String userEmail) {
        return standupRepository
                .findByUserEmailOrderByStandupDateDesc(userEmail)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // get today's standup for a specific user
    public StandupResponse getTodayStandup(String userEmail) {
        Standup standup = standupRepository
                .findByUserEmailAndStandupDate(userEmail, LocalDate.now())
                .orElseThrow(() ->
                        new RuntimeException("No standup posted for today yet"));
        return mapToResponse(standup);
    }

    // get team standups — team lead sees everyone's
    public TeamStandupResponse getTeamStandups(String teamName,
                                               LocalDate date) {
        List<Standup> standups = standupRepository
                .findByTeamNameAndStandupDate(teamName, date);

        List<StandupResponse> responses = standups.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return TeamStandupResponse.builder()
                .teamName(teamName)
                .date(date)
                .totalMembers(standups.size())
                .submittedCount(responses.size())
                .standups(responses)
                .build();
    }

    // get blockers for a team — analytics use case
    public List<StandupResponse> getTeamBlockers(String teamName) {
        return standupRepository
                .findBlockersByTeam(teamName)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // get standups between two dates — for sprint summaries
    public List<StandupResponse> getTeamStandupsBetween(String teamName,
                                                        LocalDate from,
                                                        LocalDate to) {
        return standupRepository
                .findByTeamNameAndStandupDateBetweenOrderByStandupDateDesc(
                        teamName, from, to)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // reusable mapper — entity to DTO
    private StandupResponse mapToResponse(Standup standup) {
        return StandupResponse.builder()
                .id(standup.getId())
                .userEmail(standup.getUserEmail())
                .userName(standup.getUserName())
                .didYesterday(standup.getDidYesterday())
                .doingToday(standup.getDoingToday())
                .blockers(standup.getBlockers())
                .teamName(standup.getTeamName())
                .standupDate(standup.getStandupDate())
                .submittedAt(standup.getSubmittedAt())
                .status(standup.getStatus().name())
                .build();
    }
}

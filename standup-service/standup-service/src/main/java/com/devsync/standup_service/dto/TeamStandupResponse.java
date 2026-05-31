package com.devsync.standup_service.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;


// this is what team leads see


@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TeamStandupResponse {
    private String teamName;
    private LocalDate date;
    private int totalMembers;
    private int submittedCount;
    private List<StandupResponse> standups;
    private List<String> missingMembers;
}


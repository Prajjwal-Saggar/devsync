package com.devsync.analytics_service.dto;



import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SprintSummary {
    private String teamName;
    private LocalDate weekStart;
    private LocalDate weekEnd;
    private int totalStandups;
    private int totalMembers;
    private Map<String, Integer> standupCountPerMember;
    // key = date, value = list of what people did
    private List<String> keyActivities;
    private List<String> unresolvedBlockers;
}

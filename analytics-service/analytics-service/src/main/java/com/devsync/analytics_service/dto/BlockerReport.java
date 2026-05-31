package com.devsync.analytics_service.dto;



import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BlockerReport {
    private String teamName;
    // key = userName, value = blocker count
    private Map<String, Integer> blockerCountPerMember;
    private String mostBlockedMember;
    private int totalBlockers;
    private List<String> allBlockers;
}
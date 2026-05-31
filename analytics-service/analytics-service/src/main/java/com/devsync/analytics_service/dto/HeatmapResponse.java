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
public class HeatmapResponse {
    private String teamName;
    private LocalDate from;
    private LocalDate to;
    // key = userEmail, value = list of daily entries
    private Map<String, List<HeatmapEntry>> heatmapByUser;
    private Map<String, Integer> consistencyScore; // percentage per user
}
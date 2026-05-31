package com.devsync.analytics_service.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HeatmapEntry {
    private String userEmail;
    private String userName;
    private LocalDate date;
    private boolean posted;  // true = posted, false = missed
}
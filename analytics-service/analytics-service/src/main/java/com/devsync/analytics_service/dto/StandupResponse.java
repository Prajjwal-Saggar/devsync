package com.devsync.analytics_service.dto;



import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class StandupResponse {
    private Long id;
    private String userEmail;
    private String userName;
    private String didYesterday;
    private String doingToday;
    private String blockers;
    private String teamName;
    private LocalDate standupDate;
    private LocalDateTime submittedAt;
    private String status;
}
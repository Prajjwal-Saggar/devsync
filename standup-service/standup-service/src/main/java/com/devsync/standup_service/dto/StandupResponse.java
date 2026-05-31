package com.devsync.standup_service.dto;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;


@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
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

package com.devsync.standup_service.dto;


import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CreateStandupRequest {
    @NotBlank(message = "What you did yesterday is required")
    private String didYesterday;
    @NotBlank(message = "What you are doing today is required")
    private String doingToday;
    // optional — not everyone has blockers
    private String blockers;
    @NotBlank(message = "Team name is required")
    private String teamName;
}

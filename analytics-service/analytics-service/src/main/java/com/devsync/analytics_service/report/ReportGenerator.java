package com.devsync.analytics_service.report;

import com.devsync.analytics_service.dto.ReportRequest;
import com.devsync.analytics_service.dto.StandupResponse;

import java.util.List;

public interface ReportGenerator {
    Object generate(List<StandupResponse> standups, ReportRequest request);
    String getReportType();
}

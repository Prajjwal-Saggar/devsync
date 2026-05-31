import { useMutation } from '@tanstack/react-query';
import { analyticsAxios } from '@/lib/axios';
import { HeatmapResponse, SprintSummary, BlockerReport } from '@/types';

interface ReportParams {
  teamName: string;
  from: string;
  to: string;
}

export const useHeatmapReport = () => {
  return useMutation({
    mutationFn: async (params: ReportParams) => {
      const { data } = await analyticsAxios.post<HeatmapResponse>('/api/analytics/report/HEATMAP', params);
      return data;
    }
  });
};

export const useWeeklySummaryReport = () => {
  return useMutation({
    mutationFn: async (params: ReportParams) => {
      const { data } = await analyticsAxios.post<SprintSummary>('/api/analytics/report/WEEKLY_SUMMARY', params);
      return data;
    }
  });
};

export const useBlockersReport = () => {
  return useMutation({
    mutationFn: async (params: ReportParams) => {
      const { data } = await analyticsAxios.post<BlockerReport>('/api/analytics/blockers', params);
      return data;
    }
  });
};

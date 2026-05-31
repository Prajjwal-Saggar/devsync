import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { standupAxios } from '@/lib/axios';
import { StandupResponse, TeamStandupResponse } from '@/types';

export const useMyStandups = () => {
  return useQuery({
    queryKey: ['standups', 'my'],
    queryFn: async () => {
      const { data } = await standupAxios.get<StandupResponse[]>('/api/standup/my');
      return data;
    }
  });
};

export const useTodayStandup = () => {
  return useQuery({
    queryKey: ['standups', 'today'],
    queryFn: async () => {
      const { data } = await standupAxios.get<StandupResponse>('/api/standup/today');
      return data;
    },
    retry: false // Don't retry since 400 is expected if not posted
  });
};

export const useTeamStandups = (teamName: string, date?: string) => {
  return useQuery({
    queryKey: ['standups', 'team', teamName, date],
    queryFn: async () => {
      const url = date ? `/api/standup/team/${teamName}?date=${date}` : `/api/standup/team/${teamName}`;
      const { data } = await standupAxios.get<TeamStandupResponse>(url);
      return data;
    },
    enabled: !!teamName
  });
};

export const usePostStandup = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (payload: { didYesterday: string; doingToday: string; blockers?: string | null; teamName: string }) => {
      const { data } = await standupAxios.post<StandupResponse>('/api/standup', payload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['standups'] });
    }
  });
};

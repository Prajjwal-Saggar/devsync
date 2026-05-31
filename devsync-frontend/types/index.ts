export interface StandupResponse {
  id: number
  userEmail: string
  userName: string
  didYesterday: string
  doingToday: string
  blockers: string | null
  teamName: string
  standupDate: string       // "YYYY-MM-DD"
  submittedAt: string       // "YYYY-MM-DDTHH:mm:ss"
  status: 'SUBMITTED' | 'REVIEWED'
}

export interface TeamStandupResponse {
  teamName: string
  date: string
  totalMembers: number
  submittedCount: number
  standups: StandupResponse[]
  missingMembers: string[]
}

export interface HeatmapEntry {
  userEmail: string
  userName: string
  date: string
  posted: boolean
}

export interface HeatmapResponse {
  teamName: string
  from: string
  to: string
  heatmapByUser: Record<string, HeatmapEntry[]>
  consistencyScore: Record<string, number>
}

export interface SprintSummary {
  teamName: string
  weekStart: string
  weekEnd: string
  totalStandups: number
  totalMembers: number
  standupCountPerMember: Record<string, number>
  keyActivities: string[]
  unresolvedBlockers: string[]
}

export interface BlockerReport {
  teamName: string
  blockerCountPerMember: Record<string, number>
  mostBlockedMember: string
  totalBlockers: number
  allBlockers: string[]
}

export interface AuthResponse {
  token: string
  name: string
  email: string
  role: 'DEVELOPER' | 'TEAM_LEAD' | 'ADMIN'
  message: string
}

export interface User {
  name: string
  email: string
  role: 'DEVELOPER' | 'TEAM_LEAD' | 'ADMIN'
}

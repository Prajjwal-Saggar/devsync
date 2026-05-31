import React from 'react';
import { HeatmapResponse } from '@/types';
import { parseISO, format } from 'date-fns';
import { cn } from '@/lib/utils';

interface HeatmapGridProps {
  data: HeatmapResponse;
}

export function HeatmapGrid({ data }: HeatmapGridProps) {
  // Extract all unique dates from the heatmap data to form columns
  const allDates = new Set<string>();
  Object.values(data.heatmapByUser).forEach(entries => {
    entries.forEach(entry => allDates.add(entry.date));
  });
  
  const sortedDates = Array.from(allDates).sort();

  return (
    <div className="overflow-x-auto pb-4 no-scrollbar">
      <div className="min-w-max">
        {/* Date Headers */}
        <div className="flex ml-[200px] gap-[2px] mb-2">
          {sortedDates.map(date => {
            const dayInitial = format(parseISO(date), 'eeeee'); // M, T, W, etc.
            return (
              <div key={date} className="w-4 flex justify-center">
                <span className="text-[10px] font-mono text-ghost-muted" title={format(parseISO(date), 'MMM d')}>
                  {dayInitial}
                </span>
              </div>
            );
          })}
        </div>

        {/* User Rows */}
        <div className="space-y-[2px]">
          {Object.entries(data.heatmapByUser).map(([email, entries]) => {
            const score = data.consistencyScore[email] || 0;
            const userName = entries[0]?.userName || email.split('@')[0];
            
            // Re-map entries by date for easy lookup
            const entryMap = new Map(entries.map(e => [e.date, e]));

            return (
              <div key={email} className="flex items-center gap-4">
                <div className="w-[184px] flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <div className="w-6 h-6 rounded-full bg-surface-elevated flex items-center justify-center text-xs font-dm shrink-0">
                      {userName[0].toUpperCase()}
                    </div>
                    <span className="text-sm font-dm text-ghost truncate" title={userName}>
                      {userName}
                    </span>
                  </div>
                  
                  <span className={cn(
                    "text-xs font-mono px-1.5 py-0.5 rounded ml-2 shrink-0",
                    score >= 90 ? "bg-success/20 text-success" : 
                    score >= 70 ? "bg-persian/20 text-ghost" : 
                    "bg-warning/20 text-warning"
                  )}>
                    {score >= 90 ? '🔥' : score >= 70 ? '✓' : '⚠'} {score}%
                  </span>
                </div>

                <div className="flex gap-[2px]">
                  {sortedDates.map(date => {
                    const entry = entryMap.get(date);
                    const posted = entry?.posted;
                    const dateFormatted = format(parseISO(date), 'MMM d');
                    const tooltip = `${dateFormatted} — ${posted ? 'Posted' : 'Missed'}`;

                    return (
                      <div
                        key={date}
                        title={tooltip}
                        className={cn(
                          "w-4 h-4 rounded-[2px] transition-all duration-200 hover:ring-1 hover:ring-ghost/30 cursor-crosshair",
                          posted 
                            ? "bg-[#1D9E75] opacity-90 hover:opacity-100" 
                            : "bg-border-subtle"
                        )}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

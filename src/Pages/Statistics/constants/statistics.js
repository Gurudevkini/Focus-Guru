import { Timer, Calendar, Flame, CheckCircle, Award, Zap } from 'lucide-react';

export const dashboardStatistics = [
  {
    id: "today",
    title: "Today's Focus",
    value: "3h 42m",
    subtitle: "Compared to yesterday",
    change: "+24%",
    trend: "up",
    icon: Timer
  },
  {
    id: "weekly",
    title: "Weekly Focus",
    value: "18h 15m",
    subtitle: "Compared to last week",
    change: "-5%",
    trend: "down",
    icon: Calendar
  },
  {
    id: "streak",
    title: "Current Streak",
    value: "12 Days",
    subtitle: "Personal best: 14 days",
    change: "+2",
    trend: "up",
    icon: Flame
  },
  {
    id: "total",
    title: "Total Sessions",
    value: "156",
    subtitle: "Since joining FocusGuru",
    change: "+12",
    trend: "up",
    icon: CheckCircle
  },
  {
    id: "longest",
    title: "Longest Session",
    value: "2h 15m",
    subtitle: "Achieved on Aug 1st",
    change: "0%",
    trend: "neutral",
    icon: Award
  },
  {
    id: "score",
    title: "Productivity Score",
    value: "84",
    subtitle: "Out of 100",
    change: "+8",
    trend: "up",
    icon: Zap
  }
];

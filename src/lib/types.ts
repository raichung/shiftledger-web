// same shapes the spring api sends back

export type User = { id: number; email: string; displayName: string };

export type Job = {
  id: number;
  employerName: string;
  weekdayRate: number;
  saturdayRate: number;
  sundayRate: number;
  publicHolidayRate: number;
};

export type Shift = {
  id: number;
  jobId: number;
  employerName: string;
  startTime: string; // like 2026-12-02T09:00:00+10:30
  endTime: string;
  breakMinutes: number;
  note: string | null;
  pay: number;
};

// one visa fortnight, monday to the sunday 13 days later
export type FortnightHours = {
  start: string; // like 2026-11-30
  end: string;
  hoursWorked: number;
  hoursLeft: number;
  limitHours: number;
  overLimit: boolean;
};

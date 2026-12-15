export const TRIAL_TIMES_BY_DAY: Record<string, string[]> = {
  Mon: [], // Closed on Mondays
  Tue: ["10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
  Wed: ["10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
  Thu: ["10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
  Fri: ["10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
  Sat: ["13:00", "17:00"],
  Sun: ["11:00", "13:00", "16:00", "17:00"],
};

const DAY_FULL_BY_SHORT: Record<string, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

export function formatTimeTo12Hour(timeStr: string): string {
  if (!timeStr) return "";
  const [hStr, mStr] = timeStr.split(":");
  const h = parseInt(hStr, 10);
  const ampm = h >= 12 ? "PM" : "AM";
  const dh = h % 12 || 12;
  return `${dh}:${mStr || "00"} ${ampm}`;
}

export function getTrialSlotsForDay(dayShort: string) {
  const times = TRIAL_TIMES_BY_DAY[dayShort] || [];
  const dayFull = DAY_FULL_BY_SHORT[dayShort] || dayShort;
  return times.map((t) => ({
    id: `${dayShort.toLowerCase()}-${t.replace(":", "")}`,
    day: dayShort,
    dayFull,
    time: t,
    formattedTime: formatTimeTo12Hour(t),
    label: formatTimeTo12Hour(t),
    remaining: 5,
    level: "Trial",
    isAvailable: true,
  }));
}

export const ALL_TRIAL_SLOTS = Object.keys(TRIAL_TIMES_BY_DAY).flatMap((day) =>
  getTrialSlotsForDay(day).map((s) => ({
    ...s,
    label: `${s.dayFull} • ${s.formattedTime}`,
  }))
);

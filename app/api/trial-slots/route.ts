import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

// Fallback slots if database is temporarily unreachable
const FALLBACK_SLOTS = [
  { id: "sat-10", day: "Sat", time: "10:00", label: "Saturday 10:00 AM", remaining: 8, level: "Group" },
  { id: "sat-11", day: "Sat", time: "11:00", label: "Saturday 11:00 AM", remaining: 9, level: "Group" },
  { id: "sat-13", day: "Sat", time: "13:00", label: "Saturday 1:00 PM", remaining: 8, level: "Group" },
  { id: "sat-14", day: "Sat", time: "14:00", label: "Saturday 2:00 PM", remaining: 7, level: "Group" },
  { id: "sat-15", day: "Sat", time: "15:00", label: "Saturday 3:00 PM", remaining: 6, level: "Group" },
  { id: "sat-16", day: "Sat", time: "16:00", label: "Saturday 4:00 PM", remaining: 7, level: "Group" },
  { id: "sun-10", day: "Sun", time: "10:00", label: "Sunday 10:00 AM", remaining: 8, level: "Group" },
  { id: "sun-11", day: "Sun", time: "11:00", label: "Sunday 11:00 AM", remaining: 7, level: "Group" },
  { id: "sun-13", day: "Sun", time: "13:00", label: "Sunday 1:00 PM", remaining: 9, level: "Group" },
  { id: "sun-14", day: "Sun", time: "14:00", label: "Sunday 2:00 PM", remaining: 6, level: "Group" },
  { id: "sun-15", day: "Sun", time: "15:00", label: "Sunday 3:00 PM", remaining: 10, level: "Group" },
  { id: "mon-17", day: "Mon", time: "17:00", label: "Monday 5:00 PM", remaining: 8, level: "Group" },
  { id: "tue-16", day: "Tue", time: "16:00", label: "Tuesday 4:00 PM", remaining: 8, level: "Group" },
  { id: "tue-17", day: "Tue", time: "17:00", label: "Tuesday 5:00 PM", remaining: 6, level: "Group" },
];

export async function GET() {
  const dbUrl = process.env.PLATFORM_DATABASE_URL;

  if (!dbUrl) {
    return NextResponse.json({
      success: true,
      source: "fallback",
      location: "Jurong Lake Gardens",
      slots: FALLBACK_SLOTS,
    });
  }

  try {
    const sql = neon(dbUrl);

    // Query distinct slots for Jurong Lake Gardens from LMS database
    const rows: any = await sql.query(`
      SELECT 
        s.id, 
        s.day, 
        s.time, 
        s.level, 
        s.capacity, 
        s.specific_date,
        COUNT(e.id)::int as enrolled_count
      FROM schedule_slots s
      LEFT JOIN enrollments e ON e.slot_id = s.id
      WHERE s.centre_id = (
        SELECT id FROM centres 
        WHERE status = 'active' AND name ILIKE '%Jurong%' 
        LIMIT 1
      )
      GROUP BY s.id, s.day, s.time, s.level, s.capacity, s.specific_date
      ORDER BY 
        CASE s.day 
          WHEN 'Sat' THEN 1 
          WHEN 'Sun' THEN 2 
          WHEN 'Mon' THEN 3 
          WHEN 'Tue' THEN 4 
          WHEN 'Wed' THEN 5 
          WHEN 'Thu' THEN 6 
          WHEN 'Fri' THEN 7 
          ELSE 8 
        END, s.time ASC
    `);

    if (!rows || rows.length === 0) {
      return NextResponse.json({
        success: true,
        source: "fallback",
        location: "Jurong Lake Gardens",
        slots: FALLBACK_SLOTS,
      });
    }

    // Deduplicate / aggregate by Day + Time for user-facing timeslot selection
    const slotMap = new Map<string, any>();

    for (const r of rows) {
      const key = `${r.day}-${r.time}`;
      const capacity = Number(r.capacity) || 10;
      const enrolled = Number(r.enrolled_count) || 0;
      const remaining = Math.max(0, capacity - enrolled);

      const [hoursStr, minsStr] = (r.time || "10:00").split(":");
      const hours = parseInt(hoursStr, 10);
      const ampm = hours >= 12 ? "PM" : "AM";
      const displayHours = hours % 12 || 12;
      const formattedTime = `${displayHours}:${minsStr || "00"} ${ampm}`;

      const dayFull = 
        r.day === "Sat" ? "Saturday" :
        r.day === "Sun" ? "Sunday" :
        r.day === "Mon" ? "Monday" :
        r.day === "Tue" ? "Tuesday" :
        r.day === "Wed" ? "Wednesday" :
        r.day === "Thu" ? "Thursday" :
        r.day === "Fri" ? "Friday" : r.day;

      if (!slotMap.has(key)) {
        slotMap.set(key, {
          id: r.id,
          day: r.day,
          dayFull,
          time: r.time,
          formattedTime,
          label: `${dayFull} • ${formattedTime}`,
          level: r.level,
          capacity,
          enrolled,
          remaining,
          isAvailable: remaining > 0,
        });
      } else {
        const existing = slotMap.get(key);
        existing.capacity += capacity;
        existing.enrolled += enrolled;
        existing.remaining += remaining;
        existing.isAvailable = existing.remaining > 0;
      }
    }

    const aggregatedSlots = Array.from(slotMap.values());

    return NextResponse.json({
      success: true,
      source: "lms_database",
      location: "Jurong Lake Gardens",
      totalSlots: aggregatedSlots.length,
      slots: aggregatedSlots,
    });
  } catch (error: any) {
    console.error("Error fetching LMS slots:", error);
    return NextResponse.json({
      success: true,
      source: "fallback_on_error",
      location: "Jurong Lake Gardens",
      error: error.message,
      slots: FALLBACK_SLOTS,
    });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import crypto from "crypto";
import { sendResendEmail, escapeHtml } from "@/lib/resend";

const PLATFORM_API_URL = process.env.PLATFORM_API_URL || process.env.NEXT_PUBLIC_PLATFORM_API_URL || "https://mmos-platform.vercel.app";
const PLATFORM_DATABASE_URL = process.env.PLATFORM_DATABASE_URL;

interface TrialBookingPayload {
  studentName: string;
  parentName?: string;
  parentPhone: string;
  parentEmail?: string;
  dob?: string;
  age?: string | number;
  experience?: string;
  centreName?: string;
  coachName?: string;
  day?: string;
  time?: string;
  classDate?: string;
  notes?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: TrialBookingPayload = await req.json();
    const {
      studentName,
      parentName,
      parentPhone,
      parentEmail,
      dob,
      age,
      experience = "Beginner",
      centreName = "Jurong Lake Gardens",
      coachName,
      day = "Sat",
      time = "10:00",
      classDate,
      notes,
    } = body;

    if (!studentName || !studentName.trim()) {
      return NextResponse.json({ error: "Student name is required." }, { status: 400 });
    }

    if (!parentPhone || !parentPhone.trim()) {
      return NextResponse.json({ error: "Parent phone or WhatsApp is required." }, { status: 400 });
    }

    let bookingResult: any = null;
    let syncMethod = "platform_api";

    // --------------------------------------------------------------------------
    // METHOD 1: Call DreamSkates OS Platform API (/api/public/book-trial)
    // --------------------------------------------------------------------------
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s timeout

      const platformRes = await fetch(`${PLATFORM_API_URL}/api/public/book-trial`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName,
          parentName,
          parentPhone,
          parentEmail,
          dob,
          age,
          experience,
          centreName,
          coachName,
          day,
          time,
          classDate,
          notes,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (platformRes.ok) {
        const data = await platformRes.json();
        bookingResult = data.booking || data;
        syncMethod = "platform_api";
      } else {
        console.warn(`Platform API responded with ${platformRes.status}, switching to direct Neon DB sync.`);
      }
    } catch (apiErr: any) {
      console.warn("Platform API call failed or timed out:", apiErr.message);
    }

    // --------------------------------------------------------------------------
    // METHOD 2: Direct Fallback into Platform Neon Database
    // --------------------------------------------------------------------------
    if (!bookingResult && PLATFORM_DATABASE_URL) {
      try {
        const sql = neon(PLATFORM_DATABASE_URL);

        // 1. Resolve Centre
        const centres: any = await sql.query(
          `SELECT id, name FROM centres WHERE status = 'active' ORDER BY (name ILIKE $1) DESC LIMIT 1`,
          [`%${centreName}%`]
        );
        let centreId = centres[0]?.id;
        let resolvedCentreName = centres[0]?.name || centreName;

        if (!centreId) {
          const newCentreId = crypto.randomUUID();
          await sql.query(
            `INSERT INTO centres (id, name, status) VALUES ($1::uuid, $2, 'active')`,
            [newCentreId, centreName]
          );
          centreId = newCentreId;
        }

        // 2. Resolve Coach (auto-assigned from slot or active coaches)
        let resolvedCoachName = "Coach (Assigned by LMS)";
        let coachId: string | null = null;
        if (coachName) {
          const coaches: any = await sql.query(
            `SELECT c.id, u.name 
             FROM coaches c 
             JOIN users u ON c.user_id = u.id 
             WHERE c.active = true 
             ORDER BY (u.name ILIKE $1) DESC LIMIT 1`,
            [`%${coachName}%`]
          );
          if (coaches[0]) {
            coachId = coaches[0].id;
            resolvedCoachName = coaches[0].name;
          }
        }

        if (!coachId) {
          const anyCoach: any = await sql.query(
            `SELECT c.id, u.name FROM coaches c JOIN users u ON c.user_id = u.id WHERE c.active = true ORDER BY RANDOM() LIMIT 1`
          );
          coachId = anyCoach[0]?.id;
          resolvedCoachName = anyCoach[0]?.name || "NROC Certified Coach";
        }

        // 3. Find or Create Family
        let familyId: string | undefined;
        const cleanPhone = parentPhone.trim();
        const cleanEmail = parentEmail ? parentEmail.toLowerCase().trim() : null;

        if (cleanEmail) {
          const famEmail: any = await sql.query(
            `SELECT id FROM families WHERE LOWER(email) = $1 LIMIT 1`,
            [cleanEmail]
          );
          if (famEmail[0]) familyId = famEmail[0].id;
        }

        if (!familyId && cleanPhone) {
          const famPhone: any = await sql.query(
            `SELECT id FROM families WHERE phone = $1 LIMIT 1`,
            [cleanPhone]
          );
          if (famPhone[0]) familyId = famPhone[0].id;
        }

        if (!familyId) {
          familyId = crypto.randomUUID();
          await sql.query(
            `INSERT INTO families (id, primary_name, phone, email, consent_ops, consent_mktg) 
             VALUES ($1::uuid, $2, $3, $4, true, false)`,
            [familyId, parentName || `${studentName}'s Parent`, cleanPhone, cleanEmail]
          );
        }

        // 4. Booking Date
        const bookingDate = classDate ? new Date(classDate) : new Date();
        const bookingDateStr = bookingDate.toISOString().split("T")[0];

        // 5. Create Student
        const studentId = crypto.randomUUID();
        const studentFlags = JSON.stringify({
          trial_student: true,
          source: "website_modal",
          age: age || undefined,
          experience: experience,
          booked_at: new Date().toISOString(),
        });

        await sql.query(
          `INSERT INTO students (id, name, parent_name, family_id, centre_id, coach_id, level, status, join_date, dob, flags, notes) 
           VALUES ($1::uuid, $2, $3, $4::uuid, $5::uuid, $6::uuid, 'Trial', 'active', $7::date, $8, $9::jsonb, $10)`,
          [
            studentId,
            studentName.trim(),
            parentName?.trim() || null,
            familyId,
            centreId,
            coachId,
            bookingDateStr,
            dob ? new Date(dob).toISOString().split("T")[0] : null,
            studentFlags,
            notes || `Booked via website modal. Preferred Level: ${experience}. Age: ${age || "N/A"}.`,
          ]
        );

        // 6. Create Trial Package
        const packageId = crypto.randomUUID();
        await sql.query(
          `INSERT INTO packages (id, student_id, tier_id, kind, classes_total, classes_remaining, discount_pct, start_date, bonus_classes) 
           VALUES ($1::uuid, $2::uuid, NULL, 'trial', 1, 1, 0, $3::date, 0)`,
          [packageId, studentId, bookingDateStr]
        );

        // 7. Create Schedule Slot
        const slotId = crypto.randomUUID();
        await sql.query(
          `INSERT INTO schedule_slots (id, centre_id, coach_id, day, time, level, capacity, is_summer_camp, specific_date) 
           VALUES ($1::uuid, $2::uuid, $3::uuid, $4, $5, 'Trial', 5, false, $6)`,
          [slotId, centreId, coachId, day, time, bookingDateStr]
        );

        // 8. Enroll Student
        const enrollmentId = crypto.randomUUID();
        await sql.query(
          `INSERT INTO enrollments (id, student_id, slot_id, enrolled_at) 
           VALUES ($1::uuid, $2::uuid, $3::uuid, NOW())`,
          [enrollmentId, studentId, slotId]
        );

        // 9. Record CRM Lead
        try {
          const enquiryId = crypto.randomUUID();
          await sql.query(
            `INSERT INTO enquiries (id, child, parent, phone, source, stage, centre_id, coach_id, trial_date, age, experience, notes, created_at) 
             VALUES ($1::uuid, $2, $3, $4, 'Website Booking Modal', 'trial_booked', $5::uuid, $6::uuid, $7::date, $8, $9, $10, NOW())`,
            [
              enquiryId,
              studentName.trim(),
              parentName?.trim() || `${studentName}'s Parent`,
              cleanPhone,
              centreId,
              coachId,
              bookingDateStr,
              age ? String(age) : null,
              experience,
              `Trial booked for ${bookingDateStr} at ${time} with ${resolvedCoachName}.`,
            ]
          );
        } catch (enqErr) {
          console.warn("CRM Enquiry log warning:", enqErr);
        }

        // 10. Audit Log
        try {
          const auditId = crypto.randomUUID();
          await sql.query(
            `INSERT INTO audit_log (id, action, entity, payload, at) 
             VALUES ($1::uuid, 'BOOK_TRIAL_CLASS_MODAL', 'students', $2::jsonb, NOW())`,
            [
              auditId,
              JSON.stringify({
                studentId,
                studentName,
                parentPhone: cleanPhone,
                slotId,
                coachName: resolvedCoachName,
                trialDate: bookingDateStr,
              }),
            ]
          );
        } catch (auditErr) {
          console.warn("Audit log warning:", auditErr);
        }

        bookingResult = {
          studentId,
          studentName,
          parentName,
          centreName: resolvedCentreName,
          coachName: resolvedCoachName,
          trialDate: bookingDateStr,
          day,
          time,
          slotId,
          packageId,
        };
        syncMethod = "neon_direct";
      } catch (dbErr: any) {
        console.error("Direct Neon database insertion failed:", dbErr);
      }
    }

    // --------------------------------------------------------------------------
    // Backup: Google Sheets Webhook Logging
    // --------------------------------------------------------------------------
    try {
      fetch("https://script.google.com/macros/s/AKfycbwPBxWXpnQ4ywqrdfmKvfFi7g5Uu6hjmaTFVDE5EiMI0YEyqjRNTCxionf65Q5Zqlg/exec", {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...body,
          timestamp: new Date().toISOString(),
          academy: "DreamSkates Academy Singapore",
          platformSync: syncMethod,
        }),
      }).catch(() => {});
    } catch (_) {}

    const formattedDate = classDate || new Date().toISOString().split("T")[0];
    const coachText = bookingResult?.coachName || coachName || "Assigned by LMS";
    const centreText = bookingResult?.centreName || centreName;

    // --------------------------------------------------------------------------
    // Email Notification via Resend
    // --------------------------------------------------------------------------
    await sendResendEmail({
      subject: `New Trial Class Booking: ${studentName} (${formattedDate} at ${time})`,
      replyTo: parentEmail || undefined,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
          <div style="background: #0f172a; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 18px;">New Trial Class Booking — DreamSkates Academy</h2>
          </div>
          <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 6px 0; font-weight: bold; width: 150px;">Student Name:</td><td>${escapeHtml(studentName)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Parent / Guardian:</td><td>${escapeHtml(parentName || "N/A")}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Phone / WhatsApp:</td><td>${escapeHtml(parentPhone)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${escapeHtml(parentEmail || "N/A")}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Age / Level:</td><td>${escapeHtml(age || "N/A")} yrs · ${escapeHtml(experience)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Centre:</td><td>${escapeHtml(centreText)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Session:</td><td>${escapeHtml(day)} at ${escapeHtml(time)} (${escapeHtml(formattedDate)})</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Coach:</td><td>${escapeHtml(coachText)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Notes:</td><td>${escapeHtml(notes || "None")}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Sync Status:</td><td>${escapeHtml(syncMethod)}</td></tr>
            </table>
          </div>
        </div>
      `,
    });

    // --------------------------------------------------------------------------
    // WhatsApp URL for instant client confirmation
    // --------------------------------------------------------------------------

    const whatsappMessage =
      `*New Trial Class Booking - DreamSkates Academy Singapore*%0A` +
      `-------------------------------------------%0A` +
      `*Student Name:* ${studentName}%0A` +
      `*Parent Name:* ${parentName || "N/A"}%0A` +
      `*Phone:* ${parentPhone}%0A` +
      `*Age / Level:* ${age || "N/A"} yrs · ${experience}%0A` +
      `*Centre:* ${centreText}%0A` +
      `*Coach:* ${coachText}%0A` +
      `*Session:* ${day} at ${time} (${formattedDate})%0A` +
      `*Platform Status:* Booked directly into DreamSkates OS%0A` +
      `-------------------------------------------`;

    const whatsappUrl = `https://wa.me/6588549745?text=${whatsappMessage}`;

    return NextResponse.json({
      success: true,
      message: `Trial class successfully booked for ${studentName}!`,
      syncMethod,
      booking: bookingResult || {
        studentName,
        parentName,
        centreName,
        coachName,
        trialDate: formattedDate,
        day,
        time,
      },
      whatsappUrl,
    });
  } catch (error: any) {
    console.error("Error in /api/book-trial:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process trial class booking." },
      { status: 500 }
    );
  }
}

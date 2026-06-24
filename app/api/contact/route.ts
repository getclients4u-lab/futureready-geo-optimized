import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, title, revenue, employees, industry, message, interest } = body;

    // Basic validation
    if (!name || !email || !company) {
      return NextResponse.json(
        { error: "Name, email, and company are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    // ── Send notification email via Resend ──────────────────────────────────
    // Uncomment and configure when RESEND_API_KEY is set in .env.local
    //
    // const { Resend } = await import("resend");
    // const resend = new Resend(process.env.RESEND_API_KEY);
    //
    // await resend.emails.send({
    //   from: "FutureReady Website <noreply@futurereadyadvisors.com>",
    //   to: process.env.CONTACT_EMAIL ?? "hello@futurereadyadvisors.com",
    //   subject: `New Assessment Request — ${company} (${name})`,
    //   html: `
    //     <h2>New Contact Form Submission</h2>
    //     <table>
    //       <tr><td><strong>Name</strong></td><td>${name}</td></tr>
    //       <tr><td><strong>Email</strong></td><td>${email}</td></tr>
    //       <tr><td><strong>Company</strong></td><td>${company}</td></tr>
    //       <tr><td><strong>Title</strong></td><td>${title ?? "—"}</td></tr>
    //       <tr><td><strong>Revenue</strong></td><td>${revenue ?? "—"}</td></tr>
    //       <tr><td><strong>Employees</strong></td><td>${employees ?? "—"}</td></tr>
    //       <tr><td><strong>Interest</strong></td><td>${interest ?? "—"}</td></tr>
    //       <tr><td><strong>Message</strong></td><td>${message ?? "—"}</td></tr>
    //     </table>
    //   `,
    // });

    // ── Push to HubSpot CRM ─────────────────────────────────────────────────
    // Uncomment and configure when HUBSPOT_API_KEY is set in .env.local
    //
    // if (process.env.HUBSPOT_API_KEY) {
    //   await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //       Authorization: `Bearer ${process.env.HUBSPOT_API_KEY}`,
    //     },
    //     body: JSON.stringify({
    //       properties: {
    //         firstname: name.split(" ")[0],
    //         lastname: name.split(" ").slice(1).join(" "),
    //         email,
    //         company,
    //         jobtitle: title,
    //         annualrevenue: revenue,
    //         message,
    //       },
    //     }),
    //   });
    // }

    // Log submission to console in development
    if (process.env.NODE_ENV === "development") {
      console.log("📬 New contact form submission:", {
        name, email, company, title, revenue, employees, interest, message,
      });
    }

    return NextResponse.json(
      { success: true, message: "Submission received. We'll be in touch within one business day." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or email us directly." },
      { status: 500 }
    );
  }
}

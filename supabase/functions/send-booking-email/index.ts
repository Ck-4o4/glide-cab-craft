import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const RESEND_FROM_EMAIL =
  Deno.env.get("RESEND_FROM_EMAIL") ?? "Kanha Cabs <onboarding@resend.dev>";
const RESEND_TO_EMAIL =
  Deno.env.get("RESEND_TO_EMAIL") ?? "kanhacabs.service@gmail.com";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface BookingRequest {
  name: string;
  email: string;
  phone: string;
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  vehicle: string;
  passengers: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const booking: BookingRequest = await req.json();
    console.log("Received booking request:", booking);

    const emailHtml = `
      <h1>New Booking Request from Kanha Cabs Website</h1>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr><td style="padding: 10px; border: 1px solid #ddd;"><strong>Customer Name:</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${booking.name}</td></tr>
        <tr><td style="padding: 10px; border: 1px solid #ddd;"><strong>Email:</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${booking.email || "Not provided"}</td></tr>
        <tr><td style="padding: 10px; border: 1px solid #ddd;"><strong>Phone:</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${booking.phone}</td></tr>
        <tr><td style="padding: 10px; border: 1px solid #ddd;"><strong>Pickup Location:</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${booking.pickup}</td></tr>
        <tr><td style="padding: 10px; border: 1px solid #ddd;"><strong>Drop-off Location:</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${booking.dropoff}</td></tr>
        <tr><td style="padding: 10px; border: 1px solid #ddd;"><strong>Date:</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${booking.date}</td></tr>
        <tr><td style="padding: 10px; border: 1px solid #ddd;"><strong>Time:</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${booking.time}</td></tr>
        <tr><td style="padding: 10px; border: 1px solid #ddd;"><strong>Vehicle:</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${booking.vehicle}</td></tr>
        <tr><td style="padding: 10px; border: 1px solid #ddd;"><strong>Passengers:</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${booking.passengers || "Not specified"}</td></tr>
        <tr><td style="padding: 10px; border: 1px solid #ddd;"><strong>Additional Message:</strong></td><td style="padding: 10px; border: 1px solid #ddd;">${booking.message || "None"}</td></tr>
      </table>
    `;

    if (!RESEND_API_KEY) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: {
            name: "configuration_error",
            message: "Email service is not configured yet.",
          },
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: RESEND_FROM_EMAIL,
        to: [RESEND_TO_EMAIL],
        subject: `New Booking Request - ${booking.name}`,
        html: emailHtml,
      }),
    });

    if (!res.ok) {
      let parsed: any = null;
      try {
        parsed = await res.json();
      } catch {
        parsed = { message: await res.text() };
      }

      console.error("Resend API error:", parsed);

      return new Response(
        JSON.stringify({
          ok: false,
          error: parsed,
          needsDomainVerification: parsed?.name === "validation_error",
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const data = await res.json();
    console.log("Email sent successfully:", data);

    return new Response(JSON.stringify({ ok: true, data }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error sending booking email:", error);
    return new Response(
      JSON.stringify({
        ok: false,
        error: { name: "runtime_error", message: error?.message ?? "Unknown error" },
      }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);

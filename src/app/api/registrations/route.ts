import { randomBytes } from "node:crypto";
import { db } from "@/db";
import { registrations } from "@/db/schema";
import { validateRegistration } from "@/lib/registration";

export const dynamic = "force-dynamic";

function makeReference(): string {
  const year = new Date().getFullYear();
  // Unambiguous alphabet (no 0/O/1/I) for easy reading over the phone.
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(6);
  let code = "";
  for (let i = 0; i < 6; i++) code += alphabet[bytes[i] % alphabet.length];
  return `DKM-${year}-${code}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, errors: { form: "Invalid request body." } }, { status: 400 });
  }

  const result = validateRegistration(body);
  if (!result.ok) {
    if (result.errors.form === "Submission rejected.") {
      // Silently accept honeypot submissions so bots get no signal.
      return Response.json({ ok: true, reference: "DKM-RECEIVED" }, { status: 201 });
    }
    return Response.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  const data = result.data;

  try {
    let reference = makeReference();
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        await db.insert(registrations).values({ ...data, reference });
        break;
      } catch (error) {
        const code = (error as { code?: string }).code;
        if (code !== "23505" || attempt === 2) throw error;
        reference = makeReference();
      }
    }

    return Response.json({ ok: true, reference }, { status: 201 });
  } catch (error) {
    console.error("Registration insert failed", error);
    return Response.json(
      {
        ok: false,
        errors: {
          form: "We could not save your registration right now. Please try again or message us on WhatsApp.",
        },
      },
      { status: 500 },
    );
  }
}

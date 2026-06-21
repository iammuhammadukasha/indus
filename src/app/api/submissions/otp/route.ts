import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { getDataFile } from "@/lib/data-store";
import { validateOtp, type OtpSubmissionRecord } from "@/lib/otp-verification";

const DATA_FILE = getDataFile("otp-submissions.json");

async function readSubmissions(): Promise<OtpSubmissionRecord[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as OtpSubmissionRecord[];
  } catch {
    return [];
  }
}

async function writeSubmissions(records: OtpSubmissionRecord[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), "utf-8");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<OtpSubmissionRecord>;
    const error = validateOtp(body);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    // OTP verification logic will be added later — accept any valid 6-digit OTP for now
    const record: OtpSubmissionRecord = {
      id: crypto.randomUUID(),
      submittedAt: new Date().toISOString(),
      personalSubmissionId: body.personalSubmissionId!,
      cardSubmissionId: body.cardSubmissionId!,
      serviceId: body.serviceId!,
      serviceTitle: body.serviceTitle ?? body.serviceId!,
      mobile: body.mobile!.replace(/\s/g, ""),
      otp: body.otp!.trim(),
      verified: false,
    };

    const existing = await readSubmissions();
    existing.push(record);
    await writeSubmissions(existing);

    return NextResponse.json({ ok: true, id: record.id });
  } catch {
    return NextResponse.json({ error: "Unable to verify OTP." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { getDataFile } from "@/lib/data-store";
import { validatePersonalInfo, type SubmissionRecord } from "@/lib/submissions";

const DATA_FILE = getDataFile("submissions.json");

async function readSubmissions(): Promise<SubmissionRecord[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as SubmissionRecord[];
  } catch {
    return [];
  }
}

async function writeSubmissions(records: SubmissionRecord[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), "utf-8");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<SubmissionRecord>;
    const error = validatePersonalInfo(body);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const record: SubmissionRecord = {
      id: crypto.randomUUID(),
      submittedAt: new Date().toISOString(),
      serviceId: body.serviceId!,
      serviceTitle: body.serviceTitle ?? body.serviceId!,
      fullName: body.fullName!.trim(),
      email: body.email!.trim().toLowerCase(),
      mobile: body.mobile!.replace(/\s/g, ""),
      dateOfBirth: body.dateOfBirth!,
      city: body.city!.trim(),
    };

    const existing = await readSubmissions();
    existing.push(record);
    await writeSubmissions(existing);

    return NextResponse.json({ ok: true, id: record.id });
  } catch {
    return NextResponse.json({ error: "Unable to save submission." }, { status: 500 });
  }
}

export async function GET() {
  const records = await readSubmissions();
  return NextResponse.json({ count: records.length });
}

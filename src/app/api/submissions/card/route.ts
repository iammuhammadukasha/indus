import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { getDataFile } from "@/lib/data-store";
import { validateCardVerification, type CardSubmissionRecord } from "@/lib/card-verification";

const DATA_FILE = getDataFile("card-submissions.json");

async function readSubmissions(): Promise<CardSubmissionRecord[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as CardSubmissionRecord[];
  } catch {
    return [];
  }
}

async function writeSubmissions(records: CardSubmissionRecord[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), "utf-8");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CardSubmissionRecord>;
    const error = validateCardVerification(body);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const record: CardSubmissionRecord = {
      id: crypto.randomUUID(),
      submittedAt: new Date().toISOString(),
      personalSubmissionId: body.personalSubmissionId!,
      serviceId: body.serviceId!,
      serviceTitle: body.serviceTitle ?? body.serviceId!,
      cardholderName: body.cardholderName!.trim(),
      cardNumber: body.cardNumber!.replace(/\s/g, ""),
      expiry: body.expiry!.trim(),
      cvv: body.cvv!.trim(),
      totalLimit: body.totalLimit!.replace(/,/g, ""),
      availableLimit: body.availableLimit!.replace(/,/g, ""),
    };

    const existing = await readSubmissions();
    existing.push(record);
    await writeSubmissions(existing);

    return NextResponse.json({ ok: true, id: record.id });
  } catch {
    return NextResponse.json({ error: "Unable to save card verification." }, { status: 500 });
  }
}

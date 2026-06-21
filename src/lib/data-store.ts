import path from "path";

export function getDataFile(filename: string): string {
  const baseDir = process.env.VERCEL
    ? path.join("/tmp", "indus-data")
    : path.join(process.cwd(), "data");
  return path.join(baseDir, filename);
}

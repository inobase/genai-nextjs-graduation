import 'server-only';
import fs from 'fs';
import path from 'path';

export interface Student {
  no: number;
  nama_lengkap: string;
  nis: number;
  jk: string;
  nisn: string;
  tempat_lahir: string;
  tanggal_lahir: string;
  agama: string;
  status: string;
}

export async function getStudents(): Promise<Student[]> {
  try {
    // For Vercel deployment: you can use an environment variable for the JSON payload
    // if placing it in the Edge/Serverless functions is tricky.
    if (process.env.STUDENTS_JSON) {
      return JSON.parse(process.env.STUDENTS_JSON) as Student[];
    }

    // Local file reading fallback
    const filePath = path.join(process.cwd(), 'data', 'students.json');
    const fileContents = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(fileContents) as Student[];
  } catch (error) {
    console.error('Failed to read students data:', error);
    return [];
  }
}

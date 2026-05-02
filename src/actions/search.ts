'use server';

import { getStudents, Student } from '@/lib/data';

export async function searchStudent(nisn: string, tanggalLahir: string): Promise<Student | null> {
  const students = await getStudents();
  
  const found = students.find((student) => {
    return student.nisn === nisn && student.tanggal_lahir === tanggalLahir;
  });

  return found || null;
}

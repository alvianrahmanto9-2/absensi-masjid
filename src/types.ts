export interface Student {
  id: string;
  name: string;
  class: 'Praremaja' | 'Remaja';
}

export interface AttendanceRecord {
  id: string;
  date: string; // ISO string YYYY-MM-DD
  studentId: string;
  status: 'Hadir' | 'Izin' | 'Alfa';
  teacherName: string;
  class: 'Praremaja' | 'Remaja';
}

export interface Teacher {
  id: string;
  name: string;
}

export type View = 'absensi' | 'siswa' | 'monitoring' | 'pengaturan';

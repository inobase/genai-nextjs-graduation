'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { searchStudent } from '@/actions/search';
import { Student } from '@/lib/data';
import { StudentDetailModal } from '@/components/StudentDetailModal';

export function SearchClient() {
  const [nisn, setNisn] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [student, setStudent] = useState<Student | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (nisn.length < 10) return;
    
    setIsLoading(true);
    setHasSearched(true);
    setStudent(null);
    
    try {
      const result = await searchStudent(nisn, tanggalLahir);
      setStudent(result);
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8">
      <div className="max-w-xl mx-auto space-y-6">
        <Link 
          href="/" 
          className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-green-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Kembali ke Beranda
        </Link>
        
        <Card className="shadow-lg border-t-4 border-t-green-700">
          <CardHeader>
            <CardTitle className="text-2xl">Cek Status Kelulusan</CardTitle>
            <CardDescription>
              Masukkan NISN dan Tanggal Lahir untuk melihat status kelulusan Anda.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="nisn" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  NISN
                </label>
                <Input
                  id="nisn"
                  type="text"
                  placeholder="Contoh: 0089667985"
                  value={nisn}
                  onChange={(e) => setNisn(e.target.value.replace(/\D/g, ''))}
                  maxLength={10}
                  className="w-full"
                  required
                />
                {nisn.length > 0 && nisn.length < 10 && (
                  <p className="text-xs text-red-500 flex items-center mt-1">
                    <AlertCircle className="w-3 h-3 mr-1" /> NISN harus 10 digit angka
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="tanggalLahir" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Tanggal Lahir
                </label>
                <Input
                  id="tanggalLahir"
                  type="date"
                  value={tanggalLahir}
                  onChange={(e) => setTanggalLahir(e.target.value)}
                  className="w-full"
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold"
                disabled={isLoading || nisn.length < 10 || !tanggalLahir}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Mencari...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Search className="w-4 h-4" /> Cari Data
                  </span>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {hasSearched && !isLoading && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {student ? (
              <Card className="border-green-100 bg-white shadow-md overflow-hidden">
                <div className="bg-green-50 p-4 border-b border-green-100 flex items-center gap-3">
                  <CheckCircle2 className="text-green-600 w-6 h-6" />
                  <h3 className="font-semibold text-green-900">Data Ditemukan</h3>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Nama Lengkap</p>
                      <p className="text-lg font-bold text-gray-900">{student.nama_lengkap}</p>
                    </div>
                    
                    <div className="flex items-center justify-between py-2 border-t border-b border-gray-100">
                      <p className="text-sm text-gray-500 font-medium">Status Kelulusan</p>
                      <Badge 
                        variant={student.status.toLowerCase() === 'lulus' ? 'default' : 'destructive'}
                        className={student.status.toLowerCase() === 'lulus' ? 'bg-green-600 px-3 py-1 text-sm' : 'px-3 py-1 text-sm'}
                      >
                        {student.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      className="w-full mt-4"
                      onClick={() => setIsModalOpen(true)}
                    >
                      Lihat Detail Lengkap
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-red-100 bg-red-50/50 shadow-sm">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <XCircle className="w-12 h-12 text-red-500 mb-3" />
                  <h3 className="text-lg font-bold text-red-900 mb-1">Data Tidak Ditemukan</h3>
                  <p className="text-sm text-red-700/80">
                    Pastikan NISN dan Tanggal Lahir yang Anda masukkan sudah benar.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>

      <StudentDetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        student={student} 
      />
    </div>
  );
}

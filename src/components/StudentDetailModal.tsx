'use client';

import { useState } from 'react';
import { APP_CONFIG } from '@/lib/config';
import { Student } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface StudentDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
}

export function StudentDetailModal({ isOpen, onClose, student }: StudentDetailModalProps) {
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(!APP_CONFIG.requirePin);

  if (!student) return null;

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === APP_CONFIG.detailPin) {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleClose = () => {
    setPin('');
    setPinError(false);
    setIsAuthenticated(!APP_CONFIG.requirePin);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Detail Kelulusan</DialogTitle>
        </DialogHeader>

        {!isAuthenticated ? (
          <form onSubmit={handlePinSubmit} className="space-y-4 py-4">
            <div className="space-y-2">
              <p className="text-sm text-gray-500">
                Masukkan PIN untuk melihat detail lengkap.
              </p>
              <Input
                type="password"
                placeholder="PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className={pinError ? 'border-red-500' : ''}
              />
              {pinError && <p className="text-sm text-red-500">PIN salah.</p>}
            </div>
            <Button type="submit" className="w-full">
              Verifikasi
            </Button>
          </form>
        ) : (
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-3 gap-2 text-sm border-b pb-2">
              <span className="font-semibold text-gray-500">Nama Lengkap</span>
              <span className="col-span-2 font-medium">{student.nama_lengkap}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm border-b pb-2">
              <span className="font-semibold text-gray-500">NIS / NISN</span>
              <span className="col-span-2">{student.nis} / {student.nisn}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm border-b pb-2">
              <span className="font-semibold text-gray-500">Jenis Kelamin</span>
              <span className="col-span-2">{student.jk === 'L' ? 'Laki-Laki' : 'Perempuan'}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm border-b pb-2">
              <span className="font-semibold text-gray-500">Tempat, Tgl Lahir</span>
              <span className="col-span-2">
                {student.tempat_lahir}, {student.tanggal_lahir}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm border-b pb-2">
              <span className="font-semibold text-gray-500">Agama</span>
              <span className="col-span-2">{student.agama}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm pt-2 items-center">
              <span className="font-semibold text-gray-500">Status</span>
              <span className="col-span-2">
                <Badge
                  variant={student.status.toLowerCase() === 'lulus' ? 'default' : 'destructive'}
                  className={student.status.toLowerCase() === 'lulus' ? 'bg-green-600 hover:bg-green-700' : ''}
                >
                  {student.status.toUpperCase()}
                </Badge>
              </span>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

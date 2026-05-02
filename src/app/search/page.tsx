import Link from 'next/link';
import { ArrowLeft, Clock } from 'lucide-react';
import { APP_CONFIG } from '@/lib/config';
import { SearchClient } from './search-client';

export default async function SearchPage() {
  const isReleased = Date.now() >= APP_CONFIG.targetDate.getTime();

  if (!isReleased) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8 flex items-center justify-center">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="flex justify-center">
            <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-full">
              <Clock className="w-12 h-12 text-green-700 dark:text-green-400" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Belum Waktunya
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Pengumuman kelulusan {APP_CONFIG.schoolName} belum dirilis. Silakan kembali ke halaman countdown.
          </p>
          <div className="pt-4">
            <Link 
              href="/" 
              className="inline-flex items-center justify-center text-sm font-semibold text-white bg-green-700 hover:bg-green-800 transition-colors px-6 py-3 rounded-full w-full sm:w-auto"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali ke Countdown
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <SearchClient />;
}

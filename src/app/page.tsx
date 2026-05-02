'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { School, Clock } from 'lucide-react';
import { APP_CONFIG } from '@/lib/config';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isClient, setIsClient] = useState(false);
  const [isReleased, setIsReleased] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    const calculateTimeLeft = () => {
      const now = new Date();
      const target = APP_CONFIG.targetDate;
      
      if (now >= target) {
        setIsReleased(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      
      setTimeLeft({
        days: differenceInDays(target, now),
        hours: differenceInHours(target, now) % 24,
        minutes: differenceInMinutes(target, now) % 60,
        seconds: differenceInSeconds(target, now) % 60,
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    
    return () => clearInterval(timer);
  }, []);

  if (!isClient) return null; // Avoid hydration mismatch

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-green-700/10 to-transparent pointer-events-none" />
      
      <Card className="w-full max-w-lg shadow-xl border-t-4 border-t-green-700 backdrop-blur-sm bg-white/90 dark:bg-gray-800/90">
        <CardContent className="pt-10 pb-8 px-6 flex flex-col items-center text-center">
          <div className="mb-6 rounded-full bg-green-50 p-4 relative overflow-hidden shadow-sm">
            {APP_CONFIG.logoPath ? (
              <Image 
                src={APP_CONFIG.logoPath} 
                alt="School Logo" 
                width={80} 
                height={80}
                className="object-contain"
                priority
              />
            ) : (
              <School className="w-16 h-16 text-green-700" />
            )}
          </div>
          
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">
            Pengumuman Kelulusan
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 font-medium mb-8">
            {APP_CONFIG.schoolName}
          </p>
          
          {isReleased ? (
            <div className="w-full py-8 mb-8 bg-green-50 dark:bg-green-900/20 rounded-2xl border border-green-100 dark:border-green-900/50 transform transition-all hover:scale-[1.02]">
              <h2 className="text-2xl font-bold text-green-700 dark:text-green-400 mb-2">
                Pengumuman Telah Dirilis!
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Silakan periksa status kelulusan Anda sekarang.
              </p>
            </div>
          ) : (
            <div className="w-full mb-10">
              <div className="flex items-center justify-center gap-2 mb-4 text-gray-500 font-medium">
                <Clock className="w-4 h-4" />
                <span>Menunggu Waktu Pengumuman</span>
              </div>
              <div className="grid grid-cols-4 gap-3 sm:gap-4">
                {[
                  { label: 'Hari', value: timeLeft.days },
                  { label: 'Jam', value: timeLeft.hours },
                  { label: 'Menit', value: timeLeft.minutes },
                  { label: 'Detik', value: timeLeft.seconds },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-full bg-white dark:bg-gray-800 border shadow-sm rounded-xl py-3 px-1 mb-2 transform transition-transform hover:-translate-y-1">
                      <span className="text-2xl sm:text-3xl font-bold text-green-700 dark:text-green-400">
                        {item.value.toString().padStart(2, '0')}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wider">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <Link 
            href="/search"
            className={buttonVariants({ 
              size: "lg", 
              className: "w-full sm:w-auto px-10 rounded-full font-semibold shadow-md bg-green-700 hover:bg-green-800 text-white transition-all" 
            })}
          >
            Cek Status Kelulusan
          </Link>
        </CardContent>
      </Card>
      
      <p className="mt-8 text-sm text-gray-500 font-medium">
        &copy; {new Date().getFullYear()} {APP_CONFIG.schoolName}
      </p>
    </div>
  );
}

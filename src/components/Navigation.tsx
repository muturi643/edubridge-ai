'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Home, CheckSquare, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: '/dashboard', label: 'Home', icon: Home },
    { href: '/learn', label: 'Tutor', icon: BookOpen },
    { href: '/assess', label: 'Quiz', icon: CheckSquare },
  ];

  // Don't show nav on landing page
  if (pathname === '/') return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-6 shadow-lg z-50 md:sticky md:top-0 md:bottom-auto">
      <div className="max-w-md mx-auto flex justify-between items-center">
        <Link href="/" className="hidden md:flex items-center gap-2 font-bold text-blue-600">
            <GraduationCap className="h-6 w-6" />
            <span>EduBridge</span>
        </Link>
        
        <div className="flex w-full md:w-auto justify-between md:gap-8">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
                  isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-900"
                )}
              >
                <Icon className="h-6 w-6" />
                <span className="text-[10px] uppercase tracking-wider font-medium">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
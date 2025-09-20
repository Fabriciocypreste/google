'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Clapperboard,
  Menu,
  Search,
  User,
  Tv,
  Film,
  Home,
  ListVideo,
  Shield,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/series', label: 'TV Ao Vivo', icon: Tv },
  { href: '/movies', label: 'Filmes', icon: Film },
  { href: '/channels', label: 'Canais', icon: ListVideo },
  { href: '/adult', label: 'Adulto', icon: Shield, className: 'text-red-500 hover:text-red-600' },
];

export function Header() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [isSheetOpen, setSheetOpen] = useState(false);

  const renderNavLinks = (isMobileLayout = false) => (
    <nav
      className={cn(
        'flex items-center gap-4 lg:gap-6',
        isMobileLayout
          ? 'flex-col items-start gap-2'
          : 'hidden md:flex'
      )}
    >
      {navLinks.map(({ href, label, icon: Icon, className }) => (
        <Link
          key={href}
          href={href}
          onClick={() => isMobileLayout && setSheetOpen(false)}
          className={cn(
            'transition-colors hover:text-foreground/80 flex items-center gap-2',
            pathname === href ? 'text-foreground' : 'text-foreground/60',
            isMobileLayout ? 'text-lg font-semibold' : 'text-sm font-medium',
            className
          )}
        >
          {isMobileLayout && <Icon className="h-5 w-5" />}
          {label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Clapperboard className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">StreamView</span>
          </Link>
          {!isMobile && renderNavLinks()}
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2 sm:space-x-4">
          <div className="flex-1 sm:grow-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="pl-9 w-full sm:w-[200px] lg:w-[300px]"
              />
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">Guest User</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    guest@streamview.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile">Profile</Link>
              </DropdownMenuItem>
               <DropdownMenuItem asChild>
                <Link href="/admin/content">Admin</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" className="md:hidden" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0 sm:max-w-xs">
              <Link
                href="/"
                className="mb-6 flex items-center space-x-2"
                onClick={() => setSheetOpen(false)}
              >
                <Clapperboard className="h-6 w-6 text-primary" />
                <span className="font-bold">StreamView</span>
              </Link>
              <div className="flex flex-col space-y-3">{renderNavLinks(true)}</div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

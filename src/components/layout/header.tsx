"use client";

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
  LogOut,
  LogIn,
  Settings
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
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { useAuth } from '@/contexts/auth-context';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/series', label: 'Séries', icon: Tv },
  { href: '/movies', label: 'Filmes', icon: Film },
  { href: '/channels', label: 'Canais', icon: ListVideo },
  { href: '/adult', label: 'Adulto', icon: Shield, className: 'text-red-500 hover:text-red-600' },
];

const adminNavLinks = [
    { href: '/admin/content', label: 'Admin', icon: Settings },
]

export function Header() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const { user, signOut } = useAuth();

  const allNavLinks = user ? [...navLinks, ...adminNavLinks] : navLinks;

  const renderNavLinks = (isMobileLayout = false) => (
    <nav
      className={cn(
        'flex items-center gap-4 lg:gap-6',
        isMobileLayout
          ? 'flex-col items-start gap-2'
          : 'hidden md:flex'
      )}
    >
      {allNavLinks.map(({ href, label, icon: Icon, className }) => (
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

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'User'} />
                    <AvatarFallback>{user.email?.[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.displayName || 'Usuário'}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <User className="mr-2" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/admin/content">
                    <Settings className="mr-2" />
                    Admin
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut}>
                  <LogOut className="mr-2" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild variant="outline">
              <Link href="/login">
                <LogIn className="mr-2" />
                Login
              </Link>
            </Button>
          )}

          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" className="md:hidden" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0 sm:max-w-xs">
                <SheetHeader>
                    <SheetTitle className="sr-only">Menu</SheetTitle>
                </SheetHeader>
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

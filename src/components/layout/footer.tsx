import { Clapperboard } from 'lucide-react';
import Link from 'next/link';

function SocialLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground transition-colors hover:text-foreground"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="bg-background/50 border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Link href="/" className="flex items-center space-x-2">
            <Clapperboard className="h-6 w-6 text-primary" />
            <p className="text-lg font-bold">StreamView</p>
          </Link>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for modern streaming.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} StreamView, Inc.</p>
          <div className="flex items-center gap-4">
            <SocialLink href="#">Twitter</SocialLink>
            <SocialLink href="#">GitHub</SocialLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

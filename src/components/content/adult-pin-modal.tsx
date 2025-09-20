'use client';

import { useState, useTransition, ReactNode, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { verifyPin } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export function AdultPinModal({ children }: { children: ReactNode }) {
  const [pin, setPin] = useState('');
  const [isOpen, setIsOpen] = useState(true);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    // Prevent closing the dialog by pressing Escape
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleVerify = () => {
    startTransition(async () => {
      const { data, error } = await verifyPin(pin);
      if (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error,
        });
      } else if (data?.isValid) {
        setIsOpen(false);
        toast({
          title: 'Access Granted',
          description: 'You can now view adult content.',
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Invalid PIN',
          description: 'The PIN you entered is incorrect. Please try again.',
        });
        setPin('');
      }
    });
  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <>
      <Dialog open={isOpen}>
        <DialogContent
          className="sm:max-w-[425px]"
          onInteractOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle>Enter Adult Content PIN</DialogTitle>
            <DialogDescription>
              You need to enter a PIN to view this content.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Input
              id="pin"
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="****"
              className="col-span-3"
              maxLength={4}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={handleGoBack}>Go Back</Button>
            <Button type="submit" onClick={handleVerify} disabled={isPending || pin.length !== 4}>
              {isPending ? 'Verifying...' : 'Verify PIN'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {!isOpen && children}
    </>
  );
}
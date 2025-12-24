import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { XCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Payment Failed',
};

export default function FailurePage() {
  return (
    <div className="text-center">
      <XCircle className="mx-auto h-16 w-16 text-destructive mb-4" />
      <h1 className="font-headline text-4xl font-bold mb-4">Payment Unsuccessful</h1>
      <p className="text-lg text-muted-foreground mb-8">
        There was an issue with your payment. Your order was not placed.
      </p>
      <Button asChild>
        <Link href="/products">Try Again</Link>
      </Button>
    </div>
  );
}

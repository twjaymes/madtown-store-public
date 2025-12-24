import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Order Successful!',
};

export default function SuccessPage() {
  return (
    <div className="text-center">
      <CheckCircle2 className="mx-auto h-16 w-16 text-green-500 mb-4" />
      <h1 className="font-headline text-4xl font-bold mb-4">Thank You for Your Order!</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Your payment was successful and your order is being processed.
      </p>
      <Button asChild>
        <Link href="/">Continue Shopping</Link>
      </Button>
    </div>
  );
}

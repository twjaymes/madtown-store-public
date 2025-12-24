'use client';

import * as React from 'react';
import Image from 'next/image';
import { Check, Info, Loader2 } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';

import type { Product, ProductColor, ProductSize, ProductGraphic } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useToast } from '@/hooks/use-toast';
import { createCheckoutSession } from '@/app/actions';

interface ProductSelectorProps {
  product: Product;
}

// Load stripe on the client
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string
);

export function ProductSelector({ product }: ProductSelectorProps) {
  const [selectedSize, setSelectedSize] = React.useState<ProductSize>(product.sizes[0]);
  const [selectedColor, setSelectedColor] = React.useState<ProductColor>(product.colors[0]);
  const [selectedGraphic, setSelectedGraphic] = React.useState<ProductGraphic>(product.graphics[0]);
  const { toast } = useToast();
  const [isCheckingOut, setIsCheckingOut] = React.useState(false);

  const selectedVariant = React.useMemo(() => {
    return product.variants.find(
      (v) =>
        v.size === selectedSize && v.color === selectedColor && v.graphic === selectedGraphic.id
    );
  }, [selectedSize, selectedColor, selectedGraphic, product.variants]);

  const selectedImage = React.useMemo(() => {
    const image = PlaceHolderImages.find((img) => img.id === selectedVariant?.imageId);
    return image || PlaceHolderImages[0];
  }, [selectedVariant]);

  const handleBuyNow = async () => {
    setIsCheckingOut(true);
    if (!selectedVariant) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please select a valid product variant.',
      });
      setIsCheckingOut(false);
      return;
    }

    const formData = new FormData();
    formData.append('productId', product.id);
    formData.append('variantSku', selectedVariant.sku);
    
    const result = await createCheckoutSession(null, formData);

    if (result.message !== 'success' || !result.sessionId) {
      toast({
        variant: 'destructive',
        title: 'Checkout Error',
        description: result.message || 'Could not create a checkout session.',
      });
      setIsCheckingOut(false);
      return;
    }
    
    const stripe = await stripePromise;
    if (!stripe) {
       toast({
        variant: 'destructive',
        title: 'Stripe Error',
        description: 'Stripe.js failed to load.',
      });
      setIsCheckingOut(false);
      return;
    }

    const { error } = await stripe.redirectToCheckout({
      sessionId: result.sessionId,
    });

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Redirect Error',
        description: error.message || 'Failed to redirect to Stripe.',
      });
    }
    
    setIsCheckingOut(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="aspect-square w-full bg-secondary">
            {selectedImage && (
              <Image
                src={selectedImage.imageUrl}
                alt={`${product.name} - ${selectedColor} - ${selectedGraphic.name}`}
                width={800}
                height={800}
                priority
                className="h-full w-full object-cover transition-opacity duration-300 animate-fade-in"
                key={selectedImage.id}
                data-ai-hint={selectedImage.imageHint}
              />
            )}
          </div>
        </CardContent>
      </Card>
      
      <div className="flex flex-col justify-center">
        <h1 className="font-headline text-3xl font-bold lg:text-4xl">{product.name}</h1>
        <p className="mt-4 text-2xl font-semibold text-primary">${product.price.toFixed(2)}</p>
        <p className="mt-4 text-muted-foreground">{product.description}</p>
        
        <div className="mt-6 space-y-6">
          {/* Color Selector */}
          <div>
            <h3 className="text-sm font-medium text-foreground">Color: <span className="text-muted-foreground">{selectedColor}</span></h3>
            <div className="mt-2 flex gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    'h-10 w-10 rounded-full border-2 transition-all',
                    selectedColor === color ? 'border-primary scale-110' : 'border-border'
                  )}
                  style={{ backgroundColor: color.toLowerCase() }}
                  aria-label={`Select color ${color}`}
                />
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <h3 className="text-sm font-medium text-foreground">Size: <span className="text-muted-foreground">{selectedSize}</span></h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? 'default' : 'outline'}
                  onClick={() => setSelectedSize(size)}
                  className="w-16"
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>
          
          {/* Graphic Selector */}
          <div>
             <div className="flex items-center gap-2">
                <h3 className="text-sm font-medium text-foreground">Graphic: <span className="text-muted-foreground">{selectedGraphic.name}</span></h3>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{selectedGraphic.description}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {product.graphics.map((graphic) => {
                 const graphicImage = PlaceHolderImages.find((img) => img.id === product.variants.find(v => v.graphic === graphic.id && v.color === selectedColor)?.imageId);
                 return (
                  <button
                    key={graphic.id}
                    onClick={() => setSelectedGraphic(graphic)}
                    className={cn(
                      'relative aspect-square rounded-md border-2 p-1 transition-all',
                      selectedGraphic.id === graphic.id ? 'border-primary' : 'border-transparent hover:border-primary/50'
                    )}
                  >
                    {graphicImage && (
                       <Image
                          src={graphicImage.imageUrl}
                          alt={graphic.name}
                          width={100}
                          height={100}
                          className="rounded-sm object-cover"
                       />
                    )}
                    {selectedGraphic.id === graphic.id && (
                      <div className="absolute inset-0 flex items-center justify-center rounded-md bg-primary/70">
                        <Check className="h-6 w-6 text-primary-foreground" />
                      </div>
                    )}
                  </button>
                 );
              })}
            </div>
          </div>
        </div>

        <Button size="lg" className="mt-8 w-full" onClick={handleBuyNow} disabled={isCheckingOut}>
          {isCheckingOut ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Redirecting...
            </>
          ) : (
            'Buy Now'
          )}
        </Button>
      </div>
    </div>
  );
}

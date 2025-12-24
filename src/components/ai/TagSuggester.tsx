'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Sparkles, Loader2 } from 'lucide-react';

import { getSuggestedTags } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface TagSuggesterProps {
  productDescription: string;
  productAttributes: string;
}

const initialState = {
  message: '',
  tags: [],
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Suggesting...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Suggest Tags
        </>
      )}
    </Button>
  );
}

export function TagSuggester({ productDescription, productAttributes }: TagSuggesterProps) {
  const [state, formAction] = useFormState(getSuggestedTags, initialState);

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>AI Tag Suggester</CardTitle>
        <CardDescription>
          Generate relevant product tags using AI to improve discoverability.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <Input type="hidden" name="description" value={productDescription} />
          <Input type="hidden" name="attributes" value={productAttributes} />
          <SubmitButton />
        </form>
        {state.tags && state.tags.length > 0 && (
          <div className="mt-4">
            <h4 className="font-medium text-sm mb-2">Suggested Tags:</h4>
            <div className="flex flex-wrap gap-2">
              {state.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
        {state.message && state.message !== 'success' && (
          <p className="mt-4 text-sm text-destructive">{state.message}</p>
        )}
      </CardContent>
    </Card>
  );
}

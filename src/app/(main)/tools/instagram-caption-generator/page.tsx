'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Copy, Sparkles, Instagram } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateSocialPost } from '@/app/actions/social';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export default function InstagramCaptionGeneratorPage() {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('Casual');
  const [caption, setCaption] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setCaption('');
    const result = await generateSocialPost({
      platform: 'Instagram',
      prompt,
      options: {
        tone: tone as any,
        includeHashtags: true,
      },
    });
    setIsLoading(false);
    if (result.success && result.data) {
      setCaption(result.data.post);
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
  };

  const copyToClipboard = () => {
    if (caption) {
      navigator.clipboard.writeText(caption);
      toast({ title: 'Copied!', description: 'Caption copied to clipboard.' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline flex items-center gap-2">
          <Instagram /> AI Instagram Caption Generator
        </h1>
        <p className="text-muted-foreground">Generate creative captions for your photos.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Caption Details</CardTitle>
            <CardDescription>Describe your photo and select a tone.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A picture of me hiking on a sunny day with mountains in the background."
                rows={4}
              />
              <div className="space-y-2">
                <Label>Tone of Voice</Label>
                <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a tone" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Casual">Casual</SelectItem>
                        <SelectItem value="Witty">Witty</SelectItem>
                        <SelectItem value="Inspirational">Inspirational</SelectItem>
                        <SelectItem value="Informative">Informative</SelectItem>
                    </SelectContent>
                </Select>
              </div>
              <Button onClick={handleGenerate} className="w-full" disabled={isLoading}>
                <Sparkles className="mr-2" />
                {isLoading ? 'Generating...' : 'Generate Caption'}
              </Button>
            </div>
            
            {(isLoading || caption) && (
              <div className="mt-6 border-t pt-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold">Generated Caption</h3>
                  {!isLoading && (
                    <Button variant="ghost" size="icon" onClick={copyToClipboard}>
                      <Copy />
                    </Button>
                  )}
                </div>
                {isLoading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                ) : (
                    <div className="p-4 bg-secondary rounded-lg whitespace-pre-wrap">
                      {caption}
                    </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

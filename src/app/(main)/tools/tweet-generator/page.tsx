'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Copy, Sparkles, Twitter } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateSocialPost } from '@/app/actions/social';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export default function TweetGeneratorPage() {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('Witty');
  const [tweet, setTweet] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setTweet('');
    const result = await generateSocialPost({
      platform: 'Twitter',
      prompt,
      options: {
        tone: tone as any,
        includeHashtags: true,
      },
    });
    setIsLoading(false);
    if (result.success && result.data) {
      setTweet(result.data.post);
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
  };

  const copyToClipboard = () => {
    if (tweet) {
      navigator.clipboard.writeText(tweet);
      toast({ title: 'Copied!', description: 'Tweet copied to clipboard.' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline flex items-center gap-2">
          <Twitter /> AI Tweet Generator
        </h1>
        <p className="text-muted-foreground">Generate witty and concise tweets for X.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Tweet Details</CardTitle>
            <CardDescription>Describe your topic and select a tone.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., The challenges of debugging CSS."
                rows={3}
              />
              <div className="space-y-2">
                <Label>Tone of Voice</Label>
                <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a tone" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Witty">Witty</SelectItem>
                        <SelectItem value="Informative">Informative</SelectItem>
                        <SelectItem value="Casual">Casual</SelectItem>
                        <SelectItem value="Professional">Professional</SelectItem>
                    </SelectContent>
                </Select>
              </div>
              <Button onClick={handleGenerate} className="w-full" disabled={isLoading}>
                <Sparkles className="mr-2" />
                {isLoading ? 'Generating...' : 'Generate Tweet'}
              </Button>
            </div>
            
            {(isLoading || tweet) && (
              <div className="mt-6 border-t pt-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold">Generated Tweet</h3>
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
                    </div>
                ) : (
                    <div className="p-4 bg-secondary rounded-lg whitespace-pre-wrap">
                      {tweet}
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

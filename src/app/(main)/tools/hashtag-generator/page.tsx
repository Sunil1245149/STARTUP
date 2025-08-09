'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Copy, Hash, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getHashtagSuggestions } from '@/ai/flows/hashtag-generator';
import { Skeleton } from '@/components/ui/skeleton';

export default function HashtagGeneratorPage() {
  const [topic, setTopic] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    setHashtags([]);
    try {
      const result = await getHashtagSuggestions(topic);
      setHashtags(result.hashtags);
    } catch (e) {
      toast({ variant: 'destructive', title: 'Error', description: 'Could not generate hashtags.' });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (hashtags.length > 0) {
      navigator.clipboard.writeText(hashtags.map(h => `#${h}`).join(' '));
      toast({ title: 'Copied!', description: 'Hashtags copied to clipboard.' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">AI Hashtag Generator</h1>
        <p className="text-muted-foreground">Generate relevant hashtags for your social media posts.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>Generate Hashtags</CardTitle>
            <CardDescription>Describe your post topic, and we'll generate hashtags for you.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., A beautiful sunset over the mountains"
                rows={4}
              />
              <Button onClick={handleGenerate} className="w-full" disabled={isLoading}>
                <Sparkles className="mr-2" />
                {isLoading ? 'Generating...' : 'Generate Hashtags'}
              </Button>
            </div>
            
            {isLoading && (
                <div className="mt-6 space-y-2">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-2/3" />
                    <Skeleton className="h-6 w-full" />
                </div>
            )}
            
            {hashtags.length > 0 && (
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold">Generated Hashtags</h3>
                  <Button variant="ghost" size="icon" onClick={copyToClipboard}>
                    <Copy />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 p-3 bg-secondary rounded-lg">
                  {hashtags.map((tag, index) => (
                    <span key={index} className="flex items-center bg-primary/10 text-primary px-2 py-1 rounded-full text-sm">
                      <Hash className="w-3 h-3 mr-1"/>{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

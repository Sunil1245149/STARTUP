'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Copy, Sparkles, MessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateSocialPost } from '@/app/actions/social';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

export default function SocialPostGeneratorPage() {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('Casual');
  const [includeHashtags, setIncludeHashtags] = useState(true);
  const [post, setPost] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setPost('');
    const result = await generateSocialPost({
      platform: 'Generic',
      prompt,
      options: {
        tone: tone as any,
        includeHashtags: includeHashtags,
      },
    });
    setIsLoading(false);
    if (result.success && result.data) {
      setPost(result.data.post);
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
  };

  const copyToClipboard = () => {
    if (post) {
      navigator.clipboard.writeText(post);
      toast({ title: 'Copied!', description: 'Post copied to clipboard.' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline flex items-center gap-2">
          <MessageSquare /> AI Social Post Generator
        </h1>
        <p className="text-muted-foreground">Generate engaging social media posts from a prompt.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Post Details</CardTitle>
            <CardDescription>Describe your topic and select your options.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A new blog post about the benefits of remote work for small teams."
                rows={4}
              />
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Tone of Voice</Label>
                    <Select value={tone} onValueChange={setTone}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a tone" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Casual">Casual</SelectItem>
                            <SelectItem value="Professional">Professional</SelectItem>
                            <SelectItem value="Witty">Witty</SelectItem>
                            <SelectItem value="Inspirational">Inspirational</SelectItem>
                            <SelectItem value="Informative">Informative</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-end pb-2">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="hashtags" checked={includeHashtags} onCheckedChange={(checked) => setIncludeHashtags(Boolean(checked))} />
                        <Label htmlFor="hashtags">Include hashtags</Label>
                    </div>
                </div>
              </div>
              <Button onClick={handleGenerate} className="w-full" disabled={isLoading}>
                <Sparkles className="mr-2" />
                {isLoading ? 'Generating...' : 'Generate Post'}
              </Button>
            </div>
            
            {(isLoading || post) && (
              <div className="mt-6 border-t pt-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold">Generated Post</h3>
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
                      {post}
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

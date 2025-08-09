'use client';

import { useState, useMemo } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function WordCounterPage() {
  const [text, setText] = useState('');

  const stats = useMemo(() => {
    const words = text.trim().split(/\s+/).filter(Boolean);
    const characters = text.length;
    const sentences = text.split(/[.!?]+/).filter(Boolean).length;
    const paragraphs = text.split('\n').filter(line => line.trim() !== '').length;

    return {
      words: words.length,
      characters,
      sentences,
      paragraphs,
    };
  }, [text]);

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Word Counter</h1>
        <p className="text-muted-foreground">Instantly count words, characters, sentences, and paragraphs.</p>
      </header>
      <main className="mt-6 flex-1 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 flex flex-col">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start typing or paste your text here..."
            className="flex-1 text-base"
            rows={20}
          />
        </div>
        <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold">Statistics</h2>
            <div className="grid grid-cols-2 gap-4">
                <Card>
                    <CardHeader className="p-4">
                        <CardTitle className="text-3xl font-bold">{stats.words}</CardTitle>
                        <CardDescription>Words</CardDescription>
                    </CardHeader>
                </Card>
                 <Card>
                    <CardHeader className="p-4">
                        <CardTitle className="text-3xl font-bold">{stats.characters}</CardTitle>
                        <CardDescription>Characters</CardDescription>
                    </CardHeader>
                </Card>
                 <Card>
                    <CardHeader className="p-4">
                        <CardTitle className="text-3xl font-bold">{stats.sentences}</CardTitle>
                        <CardDescription>Sentences</CardDescription>
                    </CardHeader>
                </Card>
                 <Card>
                    <CardHeader className="p-4">
                        <CardTitle className="text-3xl font-bold">{stats.paragraphs}</CardTitle>
                        <CardDescription>Paragraphs</CardDescription>
                    </CardHeader>
                </Card>
            </div>
        </div>
      </main>
    </div>
  );
}

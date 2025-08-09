'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Copy, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function CaseConverterPage() {
  const [text, setText] = useState('');
  const { toast } = useToast();

  const toSentenceCase = () => {
    setText(text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase()));
  };
  
  const toLowerCase = () => setText(text.toLowerCase());
  const toUpperCase = () => setText(text.toUpperCase());
  
  const toTitleCase = () => {
    setText(text.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '));
  };

  const copyToClipboard = () => {
    if (text) {
      navigator.clipboard.writeText(text);
      toast({ title: 'Copied!', description: 'Text copied to clipboard.' });
    }
  };

  const clearText = () => setText('');

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Case Converter</h1>
        <p className="text-muted-foreground">Easily convert text between different letter cases.</p>
      </header>
      <main className="mt-6 flex flex-col gap-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <Button onClick={toSentenceCase}>Sentence Case</Button>
            <Button onClick={toLowerCase}>lowercase</Button>
            <Button onClick={toUpperCase}>UPPERCASE</Button>
            <Button onClick={toTitleCase}>Title Case</Button>
        </div>
        <div className="relative flex-1">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here..."
            className="h-full resize-none text-base"
          />
           <div className="absolute top-2 right-2 flex gap-1">
             <Button size="icon" variant="ghost" onClick={copyToClipboard}><Copy className="size-4"/></Button>
             <Button size="icon" variant="ghost" onClick={clearText}><Trash2 className="size-4"/></Button>
           </div>
        </div>
      </main>
    </div>
  );
}

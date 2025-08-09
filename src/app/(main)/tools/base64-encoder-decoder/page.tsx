'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Base64EncoderDecoderPage() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const { toast } = useToast();

  const handleEncode = () => {
    try {
      setOutput(btoa(input));
    } catch (e) {
       toast({ variant: 'destructive', title: 'Error', description: 'Could not encode the input.' });
    }
  };
  
  const handleDecode = () => {
    try {
      setOutput(atob(input));
    } catch (e) {
      toast({ variant: 'destructive', title: 'Error', description: 'Invalid Base64 string.' });
    }
  };

  const copyToClipboard = () => {
    if (output) {
      navigator.clipboard.writeText(output);
      toast({ title: 'Copied!', description: 'Output copied to clipboard.' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Base64 Encoder / Decoder</h1>
        <p className="text-muted-foreground">Encode or decode Base64 strings.</p>
      </header>
       <main className="mt-6 flex-1 grid grid-cols-1 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="input-area">Input</Label>
          <Textarea
            id="input-area"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter a string to encode or decode..."
            className="flex-1"
            rows={8}
          />
        </div>

        <div className="flex items-center justify-center gap-4">
          <Button onClick={handleEncode} className="w-full">Encode to Base64</Button>
          <Button onClick={handleDecode} variant="secondary" className="w-full">Decode from Base64</Button>
        </div>

        <div className="flex flex-col gap-2 relative">
          <Label htmlFor="output-area">Output</Label>
          <Textarea
            id="output-area"
            value={output}
            readOnly
            placeholder="Result will appear here..."
            className="flex-1 bg-muted"
            rows={8}
          />
           {output && (
              <Button size="icon" variant="ghost" className="absolute top-6 right-1" onClick={copyToClipboard}>
                <Copy />
              </Button>
            )}
        </div>
      </main>
    </div>
  );
}

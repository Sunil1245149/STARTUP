'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const LOREM_IPSUM_TEXT = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

export default function LoremIpsumGeneratorPage() {
  const [count, setCount] = useState(5);
  const [type, setType] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [generatedText, setGeneratedText] = useState('');
  const { toast } = useToast();

  const generateText = () => {
    let result = '';
    const words = LOREM_IPSUM_TEXT.split(' ');
    const sentences = LOREM_IPSUM_TEXT.split('. ');

    if (type === 'paragraphs') {
      result = Array(count).fill(LOREM_IPSUM_TEXT).join('\n\n');
    } else if (type === 'sentences') {
      let s = [];
      for(let i=0; i < count; i++) {
        s.push(sentences[i % sentences.length]);
      }
       result = s.join('. ') + '.';
    } else { // words
        let w = [];
        for(let i=0; i < count; i++) {
            w.push(words[i % words.length]);
        }
        result = w.join(' ');
    }
    
    setGeneratedText(result);
  };
  
  const copyToClipboard = () => {
    if (generatedText) {
      navigator.clipboard.writeText(generatedText);
      toast({ title: 'Copied!', description: 'Generated text copied to clipboard.' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Lorem Ipsum Generator</h1>
        <p className="text-muted-foreground">Generate placeholder text for your projects.</p>
      </header>
      <main className="mt-6 grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Generator Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label>Generate</Label>
                <div className="flex items-center gap-4">
                     <Input 
                        type="number" 
                        value={count} 
                        onChange={(e) => setCount(Number(e.target.value))}
                        className="w-24"
                    />
                    <RadioGroup defaultValue="paragraphs" onValueChange={(v: any) => setType(v)} className="flex">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="paragraphs" id="r1" />
                        <Label htmlFor="r1">Paragraphs</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="sentences" id="r2" />
                        <Label htmlFor="r2">Sentences</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="words" id="r3" />
                        <Label htmlFor="r3">Words</Label>
                      </div>
                    </RadioGroup>
                </div>
            </div>
            
            <Button onClick={generateText} className="w-full">Generate</Button>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-4 relative">
          <Textarea
            value={generatedText}
            readOnly
            placeholder="Generated text will appear here..."
            className="flex-1 min-h-[200px]"
          />
           {generatedText && (
              <Button size="icon" variant="ghost" className="absolute top-1 right-1" onClick={copyToClipboard}>
                <Copy />
              </Button>
            )}
        </div>
      </main>
    </div>
  );
}

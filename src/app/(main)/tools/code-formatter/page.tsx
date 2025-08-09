'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// A simple formatter function placeholder
const formatCode = (code: string, language: string) => {
  // In a real app, you'd use a library like Prettier here
  try {
    // Basic JSON formatting
    if (language === 'json') {
      if (!code.trim()) return '';
      return JSON.stringify(JSON.parse(code), null, 2);
    }
  } catch (error) {
    return `Error formatting ${language}: ${(error as Error).message}`;
  }
  // Placeholder for other languages
  if (!code.trim()) return '';
  return code.split('\n').map(line => line.trim()).join('\n');
};

export default function CodeFormatterPage() {
  const [code, setCode] = useState('');
  const [formattedCode, setFormattedCode] = useState('');
  const [language, setLanguage] = useState('json');
  const { toast } = useToast();

  const handleFormat = () => {
    const result = formatCode(code, language);
    setFormattedCode(result);
  };

  const copyToClipboard = () => {
    if (formattedCode) {
      navigator.clipboard.writeText(formattedCode);
      toast({ title: 'Copied!', description: 'Formatted code copied to clipboard.' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Code Formatter</h1>
        <p className="text-muted-foreground">Format your code snippets beautifully.</p>
      </header>
      <main className="mt-6 flex-1 grid md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
           <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger>
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="json">JSON</SelectItem>
              <SelectItem value="html">HTML</SelectItem>
              <SelectItem value="css">CSS</SelectItem>
              <SelectItem value="javascript">JavaScript</SelectItem>
            </SelectContent>
          </Select>
          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste your code here..."
            className="flex-1 font-code"
            rows={20}
          />
          <Button onClick={handleFormat}>
            <Wand2 className="mr-2" />
            Format Code
          </Button>
        </div>
        <div className="flex flex-col gap-4">
          <div className="relative flex-1">
            <Textarea
              value={formattedCode}
              readOnly
              placeholder="Formatted code will appear here..."
              className="flex-1 bg-muted font-code"
              rows={20}
            />
            {formattedCode && (
              <Button size="icon" variant="ghost" className="absolute top-2 right-2" onClick={copyToClipboard}>
                <Copy />
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

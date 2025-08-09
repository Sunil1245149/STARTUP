'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, Unlock, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Simple XOR encryption for demonstration
const processText = (text: string, key: string): string => {
  if (!key) return text;
  let result = '';
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
  }
  return result;
};


export default function TextEncryptorPage() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const { toast } = useToast();

  const handleEncrypt = () => {
    if (!inputText || !secretKey) {
        toast({variant: "destructive", title:"Error", description: "Please provide both text and a secret key."});
        return;
    }
    const encrypted = btoa(processText(inputText, secretKey));
    setOutputText(encrypted);
  };
  
  const handleDecrypt = () => {
     if (!inputText || !secretKey) {
        toast({variant: "destructive", title:"Error", description: "Please provide both text and a secret key."});
        return;
    }
    try {
        const decrypted = processText(atob(inputText), secretKey);
        setOutputText(decrypted);
    } catch(e) {
        toast({variant: "destructive", title:"Error", description: "Decryption failed. Check your input text and key."});
    }
  };
  
  const copyToClipboard = () => {
    if (outputText) {
      navigator.clipboard.writeText(outputText);
      toast({ title: 'Copied!', description: 'Output text copied to clipboard.' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Text Encryptor</h1>
        <p className="text-muted-foreground">Encrypt and decrypt text with a secret key.</p>
      </header>
      <main className="mt-6 flex-1 grid md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
           <h2 className="text-lg font-semibold">Input</h2>
            <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter text to encrypt or decrypt..."
                className="flex-1"
                rows={10}
            />
             <div className="space-y-2">
                <Label htmlFor="secret-key">Secret Key</Label>
                <Input
                id="secret-key"
                type="password"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                placeholder="Your secret key..."
                />
            </div>
            <div className="flex gap-2">
                <Button onClick={handleEncrypt} className="w-full"><Lock className="mr-2"/>Encrypt</Button>
                <Button onClick={handleDecrypt} variant="secondary" className="w-full"><Unlock className="mr-2"/>Decrypt</Button>
            </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Output</h2>
             {outputText && (
              <Button size="icon" variant="ghost" onClick={copyToClipboard}>
                <Copy />
              </Button>
            )}
          </div>
          <Textarea
            value={outputText}
            readOnly
            placeholder="Result will appear here..."
            className="flex-1 bg-muted"
            rows={10}
          />
        </div>
      </main>
    </div>
  );
}

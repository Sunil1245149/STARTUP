'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Copy, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function PasswordGeneratorPage() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const { toast } = useToast();

  const generatePassword = () => {
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    let charset = lower;
    if (includeUppercase) charset += upper;
    if (includeNumbers) charset += numbers;
    if (includeSymbols) charset += symbols;

    let newPassword = '';
    for (let i = 0, n = charset.length; i < length; ++i) {
      newPassword += charset.charAt(Math.floor(Math.random() * n));
    }
    setPassword(newPassword);
  };
  
  useState(() => {
    generatePassword();
  });

  const copyPassword = () => {
    if (password) {
      navigator.clipboard.writeText(password);
      toast({ title: 'Copied!', description: 'Password copied to clipboard.' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Password Generator</h1>
        <p className="text-muted-foreground">Generate strong and secure passwords.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Generated Password</CardTitle>
            <CardDescription>Use the options below to create a new password.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative mb-4">
              <Input
                readOnly
                value={password}
                className="pr-20 text-lg font-mono"
              />
              <div className="absolute top-0 right-0 flex items-center h-full">
                <Button variant="ghost" size="icon" onClick={copyPassword}>
                  <Copy />
                </Button>
                <Button variant="ghost" size="icon" onClick={generatePassword}>
                  <RefreshCw />
                </Button>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <Label htmlFor="length">Password Length: {length}</Label>
                <Slider
                  id="length"
                  min={8}
                  max={64}
                  value={[length]}
                  onValueChange={(val) => setLength(val[0])}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="uppercase" checked={includeUppercase} onCheckedChange={(checked) => setIncludeUppercase(Boolean(checked))} />
                <Label htmlFor="uppercase">Include Uppercase Letters</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="numbers" checked={includeNumbers} onCheckedChange={(checked) => setIncludeNumbers(Boolean(checked))} />
                <Label htmlFor="numbers">Include Numbers</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="symbols" checked={includeSymbols} onCheckedChange={(checked) => setIncludeSymbols(Boolean(checked))} />
                <Label htmlFor="symbols">Include Symbols</Label>
              </div>
               <Button onClick={generatePassword} className="w-full">
                <RefreshCw className="mr-2" />
                Regenerate Password
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import QRCode from 'qrcode.react';
import { Download } from 'lucide-react';

export default function QrCodeGeneratorPage() {
  const [text, setText] = useState('https://firebase.google.com/');
  const [qrValue, setQrValue] = useState('https://firebase.google.com/');

  const handleGenerate = () => {
    setQrValue(text);
  };
  
  const handleDownload = () => {
    const canvas = document.getElementById('qr-code') as HTMLCanvasElement;
    const pngUrl = canvas
      .toDataURL('image/png')
      .replace('image/png', 'image/octet-stream');
    let downloadLink = document.createElement('a');
    downloadLink.href = pngUrl;
    downloadLink.download = 'qrcode.png';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };


  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">QR Code Generator</h1>
        <p className="text-muted-foreground">Create QR codes from text or URLs.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Generator</CardTitle>
            <CardDescription>Enter the text or URL to encode.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text or URL"
            />
            <Button onClick={handleGenerate} className="w-full">Generate QR Code</Button>

            {qrValue && (
              <div className="flex flex-col items-center gap-4 pt-4 border-t">
                <QRCode
                  id="qr-code"
                  value={qrValue}
                  size={256}
                  level={'H'}
                  includeMargin={true}
                />
                 <Button onClick={handleDownload} variant="outline" className="w-full">
                    <Download className="mr-2"/> Download QR Code
                 </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

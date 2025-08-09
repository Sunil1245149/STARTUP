'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Download, Copy, Wand2 } from 'lucide-react';

export default function JsonToCsvPage() {
  const [jsonInput, setJsonInput] = useState('[{"id":1,"name":"Alice"},{"id":2,"name":"Bob"}]');
  const [csvOutput, setCsvOutput] = useState('');
  const [error, setError] = useState('');
  const { toast } = useToast();

  const convertJsonToCsv = () => {
    try {
      setError('');
      if (!jsonInput.trim()) {
        setCsvOutput('');
        return;
      }
      const jsonData = JSON.parse(jsonInput);
      if (!Array.isArray(jsonData)) {
        setError('Input must be an array of objects.');
        return;
      }
      if (jsonData.length === 0) {
        setCsvOutput('');
        return;
      }

      const headers = Object.keys(jsonData[0]);
      const csvRows = [headers.join(',')];

      for (const row of jsonData) {
        const values = headers.map(header => {
          const escaped = ('' + row[header]).replace(/"/g, '""');
          return `"${escaped}"`;
        });
        csvRows.push(values.join(','));
      }
      
      setCsvOutput(csvRows.join('\n'));
    } catch (err) {
      setError('Invalid JSON format.');
      setCsvOutput('');
    }
  };

  const copyToClipboard = () => {
    if (csvOutput) {
      navigator.clipboard.writeText(csvOutput);
      toast({ title: 'Copied!', description: 'CSV data copied to clipboard.' });
    }
  };

  const downloadCsv = () => {
    if (csvOutput) {
      const blob = new Blob([csvOutput], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'data.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };


  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">JSON to CSV Converter</h1>
        <p className="text-muted-foreground">Easily convert your JSON data to CSV format.</p>
      </header>
      <main className="mt-6 flex-1 grid md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
           <h2 className="text-lg font-semibold">JSON Input</h2>
          <Textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder="Paste your JSON array here..."
            className="flex-1 font-code"
            rows={20}
          />
          <Button onClick={convertJsonToCsv}>
            <Wand2 className="mr-2" />
            Convert
          </Button>
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">CSV Output</h2>
            {csvOutput && (
              <div className="flex gap-2">
                <Button size="icon" variant="ghost" onClick={copyToClipboard}><Copy /></Button>
                <Button size="icon" variant="ghost" onClick={downloadCsv}><Download /></Button>
              </div>
            )}
          </div>
          <Textarea
            value={csvOutput}
            readOnly
            placeholder="CSV output will appear here..."
            className="flex-1 bg-muted font-code"
            rows={20}
          />
        </div>
      </main>
    </div>
  );
}

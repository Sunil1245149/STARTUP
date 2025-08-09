'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const markdownToHtml = (markdown: string): string => {
  // Basic Heading
  markdown = markdown.replace(/^###### (.*$)/gim, '<h6>$1</h6>');
  markdown = markdown.replace(/^##### (.*$)/gim, '<h5>$1</h5>');
  markdown = markdown.replace(/^#### (.*$)/gim, '<h4>$1</h4>');
  markdown = markdown.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  markdown = markdown.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  markdown = markdown.replace(/^# (.*$)/gim, '<h1>$1</h1>');

  // Bold and Italic
  markdown = markdown.replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>');
  markdown = markdown.replace(/\*(.*)\*/gim, '<em>$1</em>');

  // Lists
  markdown = markdown.replace(/^\* (.*$)/gim, '<ul>\n<li>$1</li>\n</ul>');
  markdown = markdown.replace(/^\s*\d+\.\s*(.*)/gim, '<ol>\n<li>$1</li>\n</ol>');
  
  // Links and Images
  markdown = markdown.replace(/!\[(.*?)\]\((.*?)\)/gim, "<img alt='$1' src='$2' />");
  markdown = markdown.replace(/\[(.*?)\]\((.*?)\)/gim, "<a href='$2'>$1</a>");

  // Blockquotes
  markdown = markdown.replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>');
  
  // Code
  markdown = markdown.replace(/`(.*?)`/gim, '<code>$1</code>');

  // Paragraphs
  markdown = markdown.split(/\n\n+/).map(p => p.trim() ? `<p>${p}</p>` : '').join('');

  return markdown;
};

export default function MarkdownToHtmlPage() {
  const [markdown, setMarkdown] = useState('# Hello World\n\nThis is a **Markdown** to *HTML* converter.');
  const { toast } = useToast();

  const html = markdownToHtml(markdown);

  const copyToClipboard = () => {
    if (html) {
      navigator.clipboard.writeText(html);
      toast({ title: 'Copied!', description: 'HTML copied to clipboard.' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Markdown to HTML</h1>
        <p className="text-muted-foreground">Convert your Markdown text to HTML markup.</p>
      </header>
      <main className="mt-6 flex-1 grid md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">Markdown Input</h2>
          <Textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Type your Markdown here..."
            className="flex-1 font-mono"
            rows={20}
          />
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">HTML Output</h2>
          <div className="relative flex-1">
            <Textarea
              value={html}
              readOnly
              placeholder="HTML will appear here..."
              className="flex-1 bg-muted font-mono"
              rows={20}
            />
            {html && (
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
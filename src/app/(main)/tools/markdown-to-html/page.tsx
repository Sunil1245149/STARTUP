'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// A more robust markdown to html converter
const markdownToHtml = (markdown: string): string => {
  if (!markdown) return '';
  let html = markdown;

  // Headers
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  html = html.replace(/^#### (.*$)/gim, '<h4>$1</h4>');
  html = html.replace(/^##### (.*$)/gim, '<h5>$1</h5>');
  html = html.replace(/^###### (.*$)/gim, '<h6>$1</h6>');

  // Blockquotes
  html = html.replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>');

  // Lists
  html = html.replace(/^\s*\n\* (.*)/gim, '<ul>\n<li>$1</li>');
  html = html.replace(/^(\*.+)\s*\n([^\*])/gim, '$1\n</ul>\n\n$2');
  html = html.replace(/^\s*\n\d\.(.*)/gim, '<ol>\n<li>$1</li>');
  html = html.replace(/^(\d\..+)\s*\n([^\d\.])/gim, '$1\n</ol>\n\n$2');
  
  // Bold, Italic, Strikethrough
  html = html.replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>');
  html = html.replace(/\*(.*)\*/gim, '<em>$1</em>');
  html = html.replace(/~~(.*)~~/gim, '<del>$1</del>');

  // Links and Images
  html = html.replace(/!\[(.*?)\]\((.*?)\)/gim, "<img alt='$1' src='$2' />");
  html = html.replace(/\[(.*?)\]\((.*?)\)/gim, "<a href='$2'>$1</a>");
  
  // Code blocks
  html = html.replace(/```([\s\S]*?)```/gim, '<pre><code>$1</code></pre>');
  html = html.replace(/`(.*?)`/gim, '<code>$1</code>');
  
  // Paragraphs
  html = html.split(/\n\n+/).map(p => {
    if (p.match(/<\/?(h|ul|ol|li|blockquote|pre|img|a)/)) {
      return p;
    }
    return p.trim() ? `<p>${p}</p>` : '';
  }).join('');

  return html;
};

export default function MarkdownToHtmlPage() {
  const [markdown, setMarkdown] = useState('# Hello World\n\nThis is a **Markdown** to *HTML* converter.');
  const [html, setHtml] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    setHtml(markdownToHtml(markdown));
  }, [markdown]);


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
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">HTML Output</h2>
            {html && (
              <Button size="icon" variant="ghost" onClick={copyToClipboard}>
                <Copy />
              </Button>
            )}
          </div>
          <div className="relative flex-1">
            <Textarea
              value={html}
              readOnly
              placeholder="HTML will appear here..."
              className="flex-1 bg-muted font-mono"
              rows={20}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

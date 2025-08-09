'use client'

import { useState, useMemo } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';

// A very basic markdown to HTML converter
const convertMarkdownToHtml = (markdown: string): string => {
  let html = markdown
    // Headers
    .replace(/^###### (.*$)/gim, '<h6>$1</h6>')
    .replace(/^##### (.*$)/gim, '<h5>$1</h5>')
    .replace(/^#### (.*$)/gim, '<h4>$1</h4>')
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    // Bold
    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
    .replace(/__(.*)__/gim, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.*)\*/gim, '<em>$1</em>')
    .replace(/_(.*)_/gim, '<em>$1</em>')
    // Strikethrough
    .replace(/~~(.*)~~/gim, '<del>$1</del>')
    // Unordered List
    .replace(/^\s*\n\*/gm, '<ul>\n*')
    .replace(/^(\*.+)/gm, '<li>$1</li>')
    .replace(/<\/li>\n<ul>/gm, '</li><ul>')
    .replace(/<\/ul>\n<li>/gm, '</ul>\n<li>')
    // Ordered List
    .replace(/^\s*\n\d\./gm, '<ol>\n1.')
    .replace(/^(\d\..+)/gm, '<li>$1</li>')
    .replace(/<\/li>\n<ol>/gm, '</li><ol>')
    .replace(/<\/ol>\n<li>/gm, '</ol>\n<li>')
    // Blockquote
    .replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>')
    // Links
    .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>')
    // Images
    .replace(/!\[(.*?)\]\((.*?)\)/gim, '<img alt="$1" src="$2" />')
    // Code blocks
    .replace(/```(\w+)?\n([\s\S]*?)\n```/gim, '<pre><code class="language-$1">$2</code></pre>')
    // Inline code
    .replace(/`(.*?)`/gim, '<code>$1</code>')
    // Paragraphs
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>');

  return `<p>${html}</p>`;
};

export default function MarkdownToHtmlPage() {
  const [markdown, setMarkdown] = useState('# Hello, World!\n\nThis is a *Markdown* to **HTML** converter.');
  const { toast } = useToast();

  const htmlOutput = useMemo(() => convertMarkdownToHtml(markdown), [markdown]);

  const copyToClipboard = () => {
    if (htmlOutput) {
      navigator.clipboard.writeText(htmlOutput);
      toast({ title: 'Copied!', description: 'HTML copied to clipboard.' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Markdown to HTML</h1>
        <p className="text-muted-foreground">Convert your Markdown text to HTML code instantly.</p>
      </header>
      <main className="mt-6 flex-1 grid md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">Markdown Input</h2>
          <Textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="flex-1 font-code"
            rows={20}
          />
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">HTML Output</h2>
            <Button size="icon" variant="ghost" onClick={copyToClipboard}><Copy /></Button>
          </div>
          <div className="flex-1 bg-muted p-4 rounded-lg font-code text-sm overflow-auto" dangerouslySetInnerHTML={{ __html: htmlOutput }}>
          </div>
        </div>
      </main>
    </div>
  );
}

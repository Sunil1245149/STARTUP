'use client';

import { useState } from 'react';
import type { ResumeData } from '@/app/(main)/tools/resume-builder/page';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Sparkles } from 'lucide-react';
import { generateResumeSuggestions } from '@/app/actions/resume';
import { ResumeContentSuggestionsOutput } from '@/ai/flows/resume-content-suggestion';
import { Skeleton } from '../ui/skeleton';

interface AiAssistantProps {
  resumeData: ResumeData;
  setResumeData: (data: ResumeData) => void;
}

export default function AiAssistant({ resumeData, setResumeData }: AiAssistantProps) {
  const { toast } = useToast();
  const [jobTitle, setJobTitle] = useState('Full-Stack Developer');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<ResumeContentSuggestionsOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuggestions(null);

    const input = {
      jobTitle,
      skills: resumeData.skills.join(', '),
      experience: resumeData.experience.map(exp => `${exp.title} at ${exp.company}: ${exp.description}`).join('\n\n'),
      education: resumeData.education.map(edu => `${edu.degree} from ${edu.school}`).join('\n'),
    };

    const result = await generateResumeSuggestions(input);
    setIsLoading(false);

    if (result.success && result.data) {
      setSuggestions(result.data);
      toast({ title: "Suggestions generated!", description: "AI has provided some feedback." });
    } else {
      toast({ variant: 'destructive', title: "Error", description: result.error });
    }
  };

  const applySuggestion = (field: keyof ResumeData, value: any) => {
    if (field === 'summary') {
      setResumeData({ ...resumeData, summary: value });
    }
    toast({ title: "Suggestion applied!" });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Content Suggestions</CardTitle>
        <CardDescription>Get AI-powered suggestions to improve your resume content.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="job-title">Target Job Title</Label>
            <Input id="job-title" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} placeholder="e.g., Software Engineer" />
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            <Sparkles className="mr-2 h-4 w-4" />
            {isLoading ? 'Generating...' : 'Get Suggestions'}
          </Button>
        </form>

        {isLoading && (
          <div className="mt-6 space-y-4">
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-16 w-full" />
          </div>
        )}

        {suggestions && (
          <div className="mt-6 space-y-4">
            <div>
              <h3 className="font-semibold">Suggested Summary:</h3>
              <p className="text-sm text-muted-foreground bg-secondary p-2 rounded-md">{suggestions.summary}</p>
              <Button size="sm" variant="outline" className="mt-1" onClick={() => applySuggestion('summary', suggestions.summary)}>Apply</Button>
            </div>
            <div>
              <h3 className="font-semibold">Experience Suggestions:</h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                {suggestions.experienceSuggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Skills Suggestions:</h3>
              <p className="text-sm text-muted-foreground">{suggestions.skillsSuggestions.join(', ')}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

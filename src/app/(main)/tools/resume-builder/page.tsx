'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Share2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ResumeForm from '@/components/resume-builder/resume-form';
import ResumePreview from '@/components/resume-builder/resume-preview';
import AiAssistant from '@/components/resume-builder/ai-assistant';

export interface ResumeData {
  personal: {
    name: string;
    email: string;
    phone: string;
    address: string;
    photoUrl: string;
  };
  summary: string;
  experience: {
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
  }[];
  education: {
    degree: string;
    school: string;
    location: string;
    gradDate: string;
  }[];
  skills: string[];
}

const initialResumeData: ResumeData = {
  personal: {
    name: 'Sunil Sakhare',
    email: 'sunil.sakhare@example.com',
    phone: '123-456-7890',
    address: 'Pune, India',
    photoUrl: 'https://placehold.co/150x150.png',
  },
  summary:
    'A passionate full-stack developer with expertise in creating modern, responsive web applications using React, Next.js, and Node.js. Skilled in building beautiful user interfaces and robust backend systems.',
  experience: [
    {
      title: 'Senior Software Engineer',
      company: 'Tech Solutions Inc.',
      location: 'San Francisco, CA',
      startDate: 'Jan 2020',
      endDate: 'Present',
      description: '- Led the development of a new client-facing dashboard, improving user engagement by 25%.\n- Mentored junior developers and conducted code reviews to maintain high code quality.',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of Technology',
      location: 'Mumbai, India',
      gradDate: 'May 2019',
    },
  ],
  skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Firebase'],
};

const templates = [
  { id: 'modern', name: 'Modern' },
  { id: 'classic', name: 'Classic' },
  { id: 'creative', name: 'Creative' },
];

export default function ResumeBuilderPage() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between pb-4 border-b">
        <div>
          <h1 className="text-2xl font-bold font-headline">Resume/Biodata Maker</h1>
          <p className="text-muted-foreground">Create and customize your professional resume.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Share2 className="mr-2" /> Share</Button>
          <Button><Download className="mr-2" /> Export</Button>
        </div>
      </header>

      <div className="grid md:grid-cols-[400px_1fr] gap-8 mt-6 flex-1">
        <aside className="w-full">
          <Tabs defaultValue="editor" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="editor">Editor</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="ai">AI Assistant</TabsTrigger>
            </TabsList>
            <TabsContent value="editor" className="mt-4">
              <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
            </TabsContent>
            <TabsContent value="templates" className="mt-4">
               <div className="grid grid-cols-2 gap-4">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`border-2 rounded-lg overflow-hidden transition-all ${selectedTemplate === template.id ? 'border-primary shadow-lg' : 'border-border'}`}
                  >
                    <div className="p-4 bg-muted/50">
                      <p className="font-semibold text-center">{template.name}</p>
                    </div>
                  </button>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="ai" className="mt-4">
              <AiAssistant resumeData={resumeData} setResumeData={setResumeData} />
            </TabsContent>
          </Tabs>
        </aside>
        
        <main className="bg-muted/30 p-8 rounded-lg">
          <div className="w-full max-w-[210mm] mx-auto">
            <ResumePreview data={resumeData} template={selectedTemplate} />
          </div>
        </main>
      </div>
    </div>
  );
}

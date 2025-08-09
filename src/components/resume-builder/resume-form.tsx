'use client';

import type { ResumeData } from '@/app/(main)/tools/resume-builder/page';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface ResumeFormProps {
  resumeData: ResumeData;
  setResumeData: (data: ResumeData) => void;
}

export default function ResumeForm({ resumeData, setResumeData }: ResumeFormProps) {
  const handleChange = (section: keyof ResumeData, field: string, value: any) => {
    setResumeData({
      ...resumeData,
      [section]: {
        ...(resumeData[section] as object),
        [field]: value,
      },
    });
  };

  return (
    <Accordion type="multiple" defaultValue={['personal', 'summary']} className="w-full">
      <AccordionItem value="personal">
        <AccordionTrigger>Personal Details</AccordionTrigger>
        <AccordionContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={resumeData.personal.name} onChange={(e) => handleChange('personal', 'name', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={resumeData.personal.email} onChange={(e) => handleChange('personal', 'email', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" value={resumeData.personal.phone} onChange={(e) => handleChange('personal', 'phone', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" value={resumeData.personal.address} onChange={(e) => handleChange('personal', 'address', e.target.value)} />
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="summary">
        <AccordionTrigger>Summary</AccordionTrigger>
        <AccordionContent>
           <Textarea 
            placeholder="Tell us about yourself" 
            value={resumeData.summary}
            onChange={(e) => setResumeData({...resumeData, summary: e.target.value})}
            rows={5}
          />
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="experience">
        <AccordionTrigger>Experience</AccordionTrigger>
        <AccordionContent>
           <Textarea 
            placeholder="Describe your work experience" 
            value={resumeData.experience.map(e => `${e.title} at ${e.company}`).join('\n')}
            rows={5}
          />
        </AccordionContent>
      </AccordionItem>
       <AccordionItem value="education">
        <AccordionTrigger>Education</AccordionTrigger>
        <AccordionContent>
           <Textarea 
            placeholder="Describe your education" 
            value={resumeData.education.map(e => `${e.degree} from ${e.school}`).join('\n')}
            rows={5}
          />
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="skills">
        <AccordionTrigger>Skills</AccordionTrigger>
        <AccordionContent>
          <Textarea 
            placeholder="List your skills, separated by commas"
            value={resumeData.skills.join(', ')}
            onChange={(e) => setResumeData({...resumeData, skills: e.target.value.split(',').map(s => s.trim())})}
          />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

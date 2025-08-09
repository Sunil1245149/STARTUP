'use client';

import type { ResumeData } from '@/app/(main)/tools/resume-builder/page';
import Image from 'next/image';

interface ResumePreviewProps {
  data: ResumeData;
  template: string;
}

export default function ResumePreview({ data, template }: ResumePreviewProps) {
  const { personal, summary, experience, education, skills } = data;

  return (
    <div className="resume-preview aspect-[210/297]" data-template={template}>
      <style>{`:root { --resume-primary-color: var(--resume-primary); }`}</style>
      <header className="flex items-center justify-between pb-4 border-b-2" style={{ borderColor: 'var(--resume-primary-color)' }}>
        <div>
          <h1 className="text-4xl font-bold" style={{ color: 'var(--resume-primary-color)' }}>{personal.name}</h1>
          <div className="flex items-center gap-4 mt-2 text-sm">
            <span>{personal.email}</span>
            <span>|</span>
            <span>{personal.phone}</span>
            <span>|</span>
            <span>{personal.address}</span>
          </div>
        </div>
        <Image
          src={personal.photoUrl}
          alt={personal.name}
          width={100}
          height={100}
          className="rounded-full"
          data-ai-hint="person portrait"
        />
      </header>

      <main className="mt-6">
        <section>
          <h2 className="text-xl font-bold border-b pb-1 mb-2" style={{ color: 'var(--resume-primary-color)' }}>Summary</h2>
          <p className="text-sm">{summary}</p>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-bold border-b pb-1 mb-2" style={{ color: 'var(--resume-primary-color)' }}>Experience</h2>
          {experience.map((job, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-lg font-semibold">{job.title}</h3>
              <div className="flex justify-between text-sm italic">
                <span>{job.company}, {job.location}</span>
                <span>{job.startDate} - {job.endDate}</span>
              </div>
              <ul className="list-disc list-inside text-sm mt-1">
                {job.description.split('\n').map((line, i) => <li key={i}>{line.replace('-', '').trim()}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-bold border-b pb-1 mb-2" style={{ color: 'var(--resume-primary-color)' }}>Education</h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-2">
               <div className="flex justify-between">
                <h3 className="text-lg font-semibold">{edu.degree}</h3>
                <span className="italic text-sm">{edu.gradDate}</span>
              </div>
              <p className="italic text-sm">{edu.school}, {edu.location}</p>
            </div>
          ))}
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-bold border-b pb-1 mb-2" style={{ color: 'var(--resume-primary-color)' }}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span key={index} className="text-sm px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--resume-primary-color)', color: '#fff' }}>
                {skill}
              </span>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export interface JourneyStop {
  period: string
  title: string
  place: string
  points: string[]
  /** short commit hash shown in the git graph */
  hash: string
  /** branch label shown next to the commit */
  branch?: string
  /** drawn on a side branch that hasn't merged into main */
  side?: boolean
}

// Keep in step with public/resume.pdf (source: F:/portfolio/resume/resume.html).
export const journey: JourneyStop[] = [
  {
    period: 'Jun 2026 – Present',
    title: 'Full-Stack Developer',
    place: '1socio, Surat',
    hash: 'a1f9c02',
    branch: 'HEAD → main',
    points: [
      'Building and maintaining full-stack web applications with Next.js, React, TypeScript, Node.js, Express and MongoDB',
      'Working across frontend development, backend API design, database management and authentication',
    ],
  },
  {
    period: 'Jan 2026 – Mar 2026',
    title: 'Node.js Developer Intern',
    place: 'Webito Infotech, Ahmedabad',
    hash: '4b8e2f7',
    points: [
      'Built REST APIs with Node.js and Express; designed MongoDB schemas and CRUD operations',
      'Implemented authentication and middleware; tested APIs with Postman',
    ],
  },
  {
    period: '1.5 months',
    title: 'React Developer Intern',
    place: 'Internship · frontend',
    hash: '9d05c3a',
    points: [
      'Built reusable UI components with React, hooks, and REST API integration',
      'Enhanced UI with Material UI and CSS',
    ],
  },
  {
    period: '2023 – 2026',
    title: 'BCA (Hons)',
    place: 'Gujarat University, Ahmedabad',
    hash: '2e6a0b4',
    points: ['CGPA 8.4'],
  },
]

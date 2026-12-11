import type { Project } from '@/types'

export const projects: Project[] = [
    {
    title: 'Receiptry – Invoice Review Workbench',
    description:
      'Full-stack invoice review app that reads uploaded invoices and receipts with open-source OCR in a background job queue, extracts supplier, GSTIN, tax and totals, and lets reviewers verify fields next to the original, raise disputes, approve with a full audit trail, and export CSV.',
    stack: ['Next.js', 'TypeScript', 'Express.js', 'PostgreSQL', 'Prisma', 'BullMQ', 'Tesseract OCR', 'Tailwind CSS'],
    repoLink: 'https://github.com/srushtigajera11/receiptry-api',
    liveLink: 'https://receiptry-front.vercel.app',
    image: '/projects/receiptry.png',
    featured: true,
  },
  {
    title: 'Learnify – LMS',
    description:
      'Full-stack Learning Management System built with the MERN stack featuring authentication, course enrollment, wishlist, and payment integration using Razorpay.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'Razorpay'],
    repoLink: 'https://github.com/srushtigajera11/Learnify-lms',
    liveLink: 'https://learnify-lms-five-kappa.vercel.app',
    image: '/projects/Learnify.png',
    featured: true,
  },
  {
    title: 'TaskFlow – Task Manager API',
    description:
      'REST API inspired by Jira for managing projects and tasks with JWT authentication, role-based authorization, priority levels, and due dates.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'MVC'],
    repoLink: 'https://github.com/srushtigajera11/TaskFlow',
    image: '/projects/TaskManager.png',
    featured: true,
  },
]

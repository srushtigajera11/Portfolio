import type { IconType } from 'react-icons'
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiMui,
  SiHtml5, SiCss, SiRedux, SiGreensock, SiNodedotjs, SiExpress, SiMongodb,
  SiMysql, SiPostgresql, SiPrisma, SiJsonwebtokens, SiRazorpay, SiGit, SiGithub,
  SiPostman, SiRender, SiCloudinary, SiVercel, SiLeetcode,
} from 'react-icons/si'
import { TbApi } from 'react-icons/tb'

export interface Skill {
  label: string
  icon?: IconType
  /** names in a project's `stack` that count as this skill (default: the label) */
  matches?: string[]
  /** project title prefixes that used it, when the stack list doesn't say so */
  usedIn?: string[]
  /** shown instead of projects when none are listed */
  note?: string
}

export interface SkillGroupIconed {
  title: string
  items: Skill[]
}

const ALL = ['*']

export const skillGroups: SkillGroupIconed[] = [
  {
    title: 'Frontend',
    items: [
      { label: 'React.js', icon: SiReact, matches: ['React.js', 'React Hooks', 'Next.js'] },
      { label: 'Next.js', icon: SiNextdotjs },
      { label: 'TypeScript', icon: SiTypescript },
      { label: 'JavaScript', icon: SiJavascript },
      { label: 'Tailwind CSS', icon: SiTailwindcss },
      { label: 'Material UI', icon: SiMui },
      { label: 'Redux', icon: SiRedux },
      { label: 'GSAP', icon: SiGreensock, note: 'Every animation on this page.' },
      { label: 'HTML5', icon: SiHtml5 },
      { label: 'CSS3', icon: SiCss, matches: ['CSS', 'CSS3'] },
    ],
  },
  {
    title: 'Backend',
    items: [
      { label: 'Node.js', icon: SiNodedotjs, matches: ['Node.js', 'Express.js'] },
      { label: 'Express.js', icon: SiExpress },
      { label: 'MongoDB', icon: SiMongodb },
      { label: 'PostgreSQL', icon: SiPostgresql },
      { label: 'Prisma', icon: SiPrisma },
      { label: 'SQL', icon: SiMysql, matches: ['SQL', 'MySQL', 'PostgreSQL'] },
      { label: 'REST APIs', icon: TbApi, matches: ['API', 'REST APIs', 'Express.js'] },
      { label: 'JWT Auth', icon: SiJsonwebtokens, matches: ['JWT'] },
      { label: 'Razorpay', icon: SiRazorpay },
    ],
  },
  {
    title: 'Tools',
    items: [
      { label: 'Git', icon: SiGit, matches: ALL },
      { label: 'GitHub', icon: SiGithub, matches: ALL },
      { label: 'Postman', icon: SiPostman },
      { label: 'MongoDB Atlas', icon: SiMongodb },
      { label: 'Render', icon: SiRender, usedIn: ['Receiptry'] },
      { label: 'Cloudinary', icon: SiCloudinary },
      { label: 'Vercel', icon: SiVercel, usedIn: ['Receiptry'] },
      { label: 'LeetCode', icon: SiLeetcode, note: '80+ data structures and algorithms problems solved.' },
    ],
  },
]

import { DiPostgresql } from 'react-icons/di'
import { FaHtml5, FaCss3Alt } from 'react-icons/fa'
import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiMysql,
  SiGit,
  SiGithub,
  SiVite,
  SiExpress,
  SiTypescript,
  SiPrisma,
  SiTailwindcss,
  SiDocker
} from 'react-icons/si'

// learning: true  → etiqueta tracejada (ainda praticando e aprofundando)
// icon: null      → mostra uma sigla de duas letras no lugar do logo
export const skillGroups = [
  {
    title: 'Back-end',
    items: [ 
      { name: 'Node.js', icon: SiNodedotjs, learning: true, color: '#5FA04E'},
      { name: 'Express', icon: SiExpress, learning: true, color: '#2C2C2C' },
      { name: 'TypeScript', icon: SiTypescript, learning: true, color: '#3178C6' },
      { name: 'Prisma', icon: SiPrisma, learning: true, color: '#2D3748' }
    ],
  },
  {
    title: 'Banco de dados',
    items: [
      { name: 'PostgreSQL', icon: DiPostgresql, color: '#4479A1', learning: true },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1', learning: true }
    ],
  },
  {
    title: 'Front-end',
    items: [
      { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'React', icon: SiReact, learning: true, color: '#61DAFB' },
      { name: 'TypeScript', icon: SiTypescript, learning: true, color: '#3178C6' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, learning: false, color: '#06B6D4' }
    ],
  },
  {
    title: 'Ferramentas',
    items: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: 'var(--text)'},
      { name: 'Vite', icon: SiVite,  color: '#646CFF'},
      { name: 'Docker', icon: SiDocker, color: '#2496ED' }
    ],
  },
]
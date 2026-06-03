import type { LucideIcon } from 'lucide-react'

export interface SectionLink {
  id: string
  label: string
}

export interface ProjectData {
  id: string
  title: string
  description: string
  tech: string[]
  image: string
  githubUrl: string
  demoUrl: string
  badge: string
}

export interface SkillNode {
  id: string
  label: string
  category: 'Frontend' | 'Backend' | 'tools' | 'soft-skills'
  
  x: number
  y: number
  connectedTo: string[]
  accent: string
}

export interface SkillCategory {
  category: string
  tags: string[]
  accent: string
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  date: string
  bullets: string[]
  icon: LucideIcon
}

export interface HireReason {
  id: string
  title: string
  description: string
  icon: LucideIcon
  accent: string
}

export interface SocialLink {
  id: string
  label: string
  url: string
  icon: LucideIcon
}

export interface ContactFormState {
  name: string
  email: string
  message: string
}

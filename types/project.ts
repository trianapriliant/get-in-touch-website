export interface Project {
  id: number
  title: string
  description: string
  image: string
  link: string
  sizeClass: string
  category: string
  visual: 'ollo' | 'timeblck' | 'stalll' | 'invoice'
  links: {
    label: string
    href: string
  }[]
  metrics?: {
    value: string
    label: string
  }[]
}

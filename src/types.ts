export type NavItem = {
  label: string
  path: string
}

export type FooterLink = {
  label: string
  href: string
}

export type HeroImage = {
  src: string
  alt: string
}

export type HeroContent = {
  eyebrow?: string
  title: string
  subtitle?: string
  quote?: string
  supportText?: string
  image?: HeroImage
}

export type GalleryImage = {
  src: string
  alt: string
}

export type HighlightCard = {
  title: string
  body: string
  image: GalleryImage
}

export type Metric = {
  label: string
  value: string
}

export type AccordionItem = {
  id: string
  title: string
  subtitle?: string
  paragraphs?: string[]
  bullets?: string[]
  image?: GalleryImage
}

export type TimelineItem = {
  date: string
  title: string
  body: string
}

export type SdgCard = {
  title: string
  body: string
}

export type AboutPage = {
  kind: 'about'
  path: string
  navLabel: string
  hero: HeroContent
  paragraphs: string[]
}

export type FellowshipPage = {
  kind: 'fellowship'
  path: string
  navLabel: string
  hero: HeroContent
  narrative: string[]
  highlightsIntro: string
  highlights: HighlightCard[]
}

export type JourneyPage = {
  kind: 'journey'
  path: string
  navLabel: string
  hero: HeroContent
  intro: string[]
  metrics: Metric[]
  accordionTitle: string
  goals: AccordionItem[]
}

export type BtcpPage = {
  kind: 'btcp'
  path: string
  navLabel: string
  hero: HeroContent
  seed: string[]
  why: string[]
  vision: string[]
  beliefs: string[]
  journeyTitle: string
  journey: AccordionItem[]
  timeline: TimelineItem[]
  sdgs: SdgCard[]
  partnerHref: string
}

export type PageData = AboutPage | FellowshipPage | JourneyPage | BtcpPage

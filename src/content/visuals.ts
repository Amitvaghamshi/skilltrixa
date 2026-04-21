/** Curated Unsplash imagery (replace with your own CDN assets anytime). */
export const hero = {
  main: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1400&q=85&auto=format&fit=crop',
  alt: 'Students collaborating on campus with laptops',
}

/** Secondary tiles in the hero collage */
export const heroCollage = {
  workshop: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=82&auto=format&fit=crop',
  lab: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=82&auto=format&fit=crop',
  interview: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=82&auto=format&fit=crop',
}

/** Full-bleed band behind stats / proof */
export const statsBackdrop =
  'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=2000&q=75&auto=format&fit=crop'

/** Bento grid cells */
export const bento = {
  flagship: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1400&q=80&auto=format&fit=crop',
  analytics: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80&auto=format&fit=crop',
  team: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&q=80&auto=format&fit=crop',
  graduate: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1000&q=80&auto=format&fit=crop',
}

export const strips = {
  /** University / workshop scene (verified CDN params; replaces prior photo that could fail to load). */
  campus:
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=85&ixlib=rb-4.0.3',
  classroom: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80&auto=format&fit=crop',
  laptop: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80&auto=format&fit=crop',
  handshake: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80&auto=format&fit=crop',
  celebrate: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80&auto=format&fit=crop',
}

export const offeringCovers = [
  'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&q=80&auto=format&fit=crop',
]

export const ecosystemVisuals = [
  strips.laptop,
  strips.classroom,
  strips.handshake,
]

/** Programs page — hero, cards, and track headers */
export const programsVisuals = {
  hero: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f4?w=1800&q=85&auto=format&fit=crop',
  heroAccent: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=82&auto=format&fit=crop',
  offeringBand: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=78&auto=format&fit=crop',
  trackCovers: [
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517694712202-189dd123b03f?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=1000&q=80&auto=format&fit=crop',
  ] as const,
  deliveryCovers: [
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80&auto=format&fit=crop',
  ] as const,
}

/** Partnerships page */
export const partnershipsVisuals = {
  hero: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1800&q=85&auto=format&fit=crop',
  heroAccent: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1000&q=82&auto=format&fit=crop',
  band: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&q=78&auto=format&fit=crop',
  painCovers: [
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&q=80&auto=format&fit=crop',
  ] as const,
  stakeholderCovers: [
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&q=80&auto=format&fit=crop',
  ] as const,
  journeyCovers: [
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f4?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format&fit=crop',
    strips.handshake,
  ] as const,
  reporting: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80&auto=format&fit=crop',
  commercialCovers: [
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop',
  ] as const,
}

/** Campus placements page */
export const placementsPageVisuals = {
  hero: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1800&q=85&auto=format&fit=crop',
  heroAccent: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&q=82&auto=format&fit=crop',
  statsBand: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=2000&q=75&auto=format&fit=crop',
  employerBand: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=78&auto=format&fit=crop',
  builtStrip: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f4?w=1400&q=80&auto=format&fit=crop',
  trackCovers: [
    'https://images.unsplash.com/photo-1517694712202-189dd123b03f?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&q=80&auto=format&fit=crop',
  ] as const,
  pipelineCovers: [
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80&auto=format&fit=crop',
  ] as const,
}

/** Why Skilltrixa page */
export const whyPageVisuals = {
  heroMeshSide: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=82&auto=format&fit=crop',
  collageA: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80&auto=format&fit=crop',
  collageB: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80&auto=format&fit=crop',
  pedagogyCovers: [
    'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop',
  ] as const,
  testimonialBand: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=75&auto=format&fit=crop',
}

/** Outcomes page */
export const outcomesPageVisuals = {
  hero: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1800&q=82&auto=format&fit=crop',
  heroAccent: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80&auto=format&fit=crop',
  milestoneCovers: [
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f4?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop',
  ] as const,
}

/** Contact page */
export const contactPageVisuals = {
  hero: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1800&q=85&auto=format&fit=crop',
  heroAccent: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1000&q=82&auto=format&fit=crop',
  formBand: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&q=78&auto=format&fit=crop',
  sideCard: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80&auto=format&fit=crop',
}

/** Join (campus partner) page */
export const joinPageVisuals = {
  hero: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f4?w=1800&q=85&auto=format&fit=crop',
  heroAccent: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=1200&q=82&auto=format&fit=crop',
  highlightCovers: [
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80&auto=format&fit=crop',
  ] as const,
  pathCovers: [
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop',
    strips.handshake,
  ] as const,
}

/** Blog list + fallbacks when API omits hero */
export const blogPageVisuals = {
  listHero:
    'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1800&q=85&auto=format&fit=crop&ixlib=rb-4.0.3',
  cardFallbacks: [
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=80&auto=format&fit=crop&ixlib=rb-4.0.3',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop&ixlib=rb-4.0.3',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop&ixlib=rb-4.0.3',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&q=80&auto=format&fit=crop&ixlib=rb-4.0.3',
    'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=80&auto=format&fit=crop&ixlib=rb-4.0.3',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80&auto=format&fit=crop&ixlib=rb-4.0.3',
  ] as const,
}

/** About page */
export const aboutPageVisuals = {
  hero: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1800&q=85&auto=format&fit=crop&ixlib=rb-4.0.3',
  heroAccent: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000&q=82&auto=format&fit=crop&ixlib=rb-4.0.3',
  mission: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80&auto=format&fit=crop&ixlib=rb-4.0.3',
  vision: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80&auto=format&fit=crop&ixlib=rb-4.0.3',
  operating: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1400&q=80&auto=format&fit=crop&ixlib=rb-4.0.3',
}

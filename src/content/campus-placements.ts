export const campusPlacementsHero = {
  eyebrow: 'Campus partnerships',
  title: 'Training that prepares students—and placements that open doors',
  subtitle:
    'We work with colleges and universities to deliver structured skilling, assessments on our LMS and test platforms, and placement support so learners move from classroom concepts to confident interviews.',
}

export const campusStats = [
  {
    value: '10,000+',
    label: 'Students trained',
    hint: 'Through campus and cohort programs (illustrative — replace with audited figure).',
  },
  {
    value: 'Placements',
    label: 'Interview prep & drives',
    hint: 'Mock interviews, company-aligned practice, and placement-season support.',
  },
  {
    value: 'Multi-track',
    label: 'Hands-on skills',
    hint: 'Engineering, analytics, AI/ML, DSA, and add-on modules mapped to your calendar.',
  },
]

export const employerIntro =
  'Learners from our campus and cohort programs have gone on to join product teams and engineering orgs at global tech leaders and fast-growing product companies—building real features, not just ticking checklists.'

export type EmployerCell = { name: string; tag: string }

export const employers: EmployerCell[] = [
  { name: 'Amazon', tag: 'E-commerce & cloud' },
  { name: 'Google', tag: 'Search & product' },
  { name: 'Microsoft', tag: 'Product & cloud' },
  { name: 'Adobe', tag: 'Creative cloud' },
  { name: 'Salesforce', tag: 'SaaS & CRM' },
  { name: 'Atlassian', tag: 'Product & dev tools' },
  { name: 'Uber', tag: 'Mobility & product' },
  { name: 'Flipkart', tag: 'E-commerce' },
  { name: 'Razorpay', tag: 'Fintech' },
  { name: 'Zomato', tag: 'Product & tech' },
  { name: 'Swiggy', tag: 'Product & ops tech' },
  { name: 'PhonePe', tag: 'Fintech' },
]

export const employerDisclaimer =
  'Roles include software development, data & analytics, and product-adjacent engineering—outcomes vary by cohort, skills, and hiring cycles.'

export const builtForCampuses = {
  title: 'Built for campuses—not one-size-fits-all slides',
  body: 'Every partnership blends live training, hands-on labs, and measurable outcomes. Students get repetition where it matters; institutions get a partner accountable for engagement and employability.',
  bullets: [
    'University-wide skilling and placement readiness programs',
    'Workshops, bootcamps, and semester-aligned learning paths',
    'Industry mentors and structured assessments on our LMS and test platforms',
  ],
}

/** From weekly practice to offer-ready—how we keep placement season legible */
export const placementPipeline = [
  {
    title: 'Signal & practice',
    body: 'Aptitude, DSA, and communication ladders on the LMS and test stack—so gaps surface before drives, not after.',
  },
  {
    title: 'Mock realism',
    body: 'Timed rounds, system-design intros, HR panels, and take-home simulations aligned to employer archetypes you target.',
  },
  {
    title: 'Drive orchestration',
    body: 'Resume clinics, shortlists, day-of logistics, and debrief rituals so T&P teams run fewer chaotic pivots.',
  },
  {
    title: 'Post-drive learning',
    body: 'Structured retrospectives: what broke, what to fix in the next cohort—so improvements compound semester to semester.',
  },
]

export const campusTracks = [
  {
    title: 'MERN stack',
    body: 'Full-stack web development with MongoDB, Express, React, and Node—projects, code reviews, and portfolio-ready work.',
    bullets: ['Auth & APIs', 'React patterns & state', 'Deployable portfolio apps'],
  },
  {
    title: 'Data analytics',
    body: 'SQL, visualization, and analytics workflows so students can turn data into decisions employers care about.',
    bullets: ['SQL to dashboards', 'Stakeholder storytelling', 'Ethics of metrics'],
  },
  {
    title: 'AI / ML',
    body: 'Foundations through applied projects—models, tooling, and responsible use cases aligned with industry demand.',
    bullets: ['Feature thinking', 'Model limits & eval', 'Capstone with open or campus data'],
  },
  {
    title: 'DSA',
    body: 'Problem-solving patterns, contests, and interview-focused practice to build confidence for technical rounds.',
    bullets: ['Topic ladders', 'Contest series on test stack', 'Interview archives'],
  },
  {
    title: 'And more',
    body: 'Cloud basics, system design intros, aptitude, and soft skills—customized to each campus partnership.',
    bullets: ['Aptitude & reasoning', 'Cloud & DevOps literacy', 'Soft skills & GD'],
  },
]

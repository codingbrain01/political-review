export interface Review {
  id: string
  title: string
  subtitle: string
  author: string
  position: string
  dateReviewed: string    // ISO — used for sorting
  displayDate: string
  description: string
  path: string
  tags: string[]
  sections: number        // number of sections / tabs
}

export const reviews: Review[] = [
  {
    id: 'aquino-1986-1992',
    title: 'The Structural Entrapment of the Philippine Economy',
    subtitle: "A Longitudinal Analysis of the Aquino Administration's Policy Legacy (1986–2026)",
    author: 'Camden Francisco',
    position: 'Full Stack Engineer',
    dateReviewed: '2026-04-10',
    displayDate: 'April 10, 2026',
    description:
      'An exhaustive review of how three pivotal decisions—the mothballing of the BNPP, full repayment of Marcos-era external debt, and the SDO loophole in agrarian reform—continue to structurally bind the Philippine economy forty years later. Includes 46 inline citations from the Bureau of the Treasury, PSA, IMF, IEA, and DOE Philippines.',
    path: '/review/aquino-1986-1992',
    tags: ['Philippines', 'Energy Policy', 'Fiscal Policy', 'Agrarian Reform'],
    sections: 4,
  },
]

/** Returns reviews sorted newest → oldest */
export function sortedReviews(): Review[] {
  return [...reviews].sort(
    (a, b) => new Date(b.dateReviewed).getTime() - new Date(a.dateReviewed).getTime(),
  )
}

// @ts-nocheck
// Learning section course registry.
// Each course is a self-contained HTML study page served from /public/learning
// and embedded on /admin/learning/[slug]. Add a course by dropping its HTML in
// public/learning and appending an entry here. Visible to every signed-in role.

export const COURSES = [
  {
    slug: 'fabric-architect-prep',
    title: 'Microsoft Fabric architect prep',
    topic: 'Microsoft Fabric',
    summary:
      'Play, drill and study for a Microsoft Fabric architecture interview. Scale a capacity from F2 to F2048 in the Capacity Climb quiz, flip flashcards, read deep dives on OneLake, Direct Lake, capacity throttling, security and networking, then run timed scenario drills.',
    sections: ['Capacity Climb quiz', 'Flashcards', 'Deep dives', 'Scenario drills'],
    src: '/learning/fabric-architect-prep.html',
    addedOn: '2026-12-29',
    note: 'Fabric changes often. Confirm limits and preview status on Microsoft Learn before quoting them.',
  },
]

export function getCourse(slug) {
  return COURSES.find(c => c.slug === slug) || null
}

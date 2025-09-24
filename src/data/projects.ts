// This defines the "shape" of a project object for TypeScript
export interface Project {
  id: number;
  title: string;
  category: 'Commercial' | 'Residential' | 'Industrial' | 'Public Safety';
  image: string;
  description: string;
}

// This is your list of all projects
export const allProjects: Project[] = [
  {
    id: 1,
    title: 'Metro Tower Fire Safety Overhaul',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2070&auto=format&fit=crop',
    description: 'A complete redesign of the fire suppression and alarm systems for a 50-story high-rise.'
  },
  {
    id: 2,
    title: 'Oakwood Residential Complex Audit',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1974&auto=format&fit=crop',
    description: 'Comprehensive safety audit and upgrade for a 200-unit residential community.'
  },
  {
    id: 3,
    title: 'Apex Industrial Plant Compliance',
    category: 'Industrial',
    image: 'https://images.unsplash.com/photo-1481253127865-919931a5a498?q=80&w=2070&auto=format&fit=crop',
    description: 'Ensured full compliance with national safety codes for a large-scale manufacturing plant.'
  },
  {
    id: 4,
    title: 'City General Hospital Evacuation Plan',
    category: 'Public Safety',
    image: 'https://images.unsplash.com/photo-1586773860414-7f72625def39?q=80&w=2070&auto=format&fit=crop',
    description: 'Developed and implemented a state-of-the-art emergency evacuation and response plan.'
  },
  {
    id: 5,
    title: 'Grand Hotel Sprinkler System',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
    description: 'Installation of an advanced, multi-zone sprinkler system in a luxury hotel.'
  },
  {
    id: 6,
    title: 'Suburban Villa Fireproofing',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=2070&auto=format&fit=crop',
    description: 'Applied modern fire-retardant materials and detection systems to a high-value private residence.'
  },
  // You can add more projects here...
];
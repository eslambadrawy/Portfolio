/**
 * Technical skills organized by category.
 * Note: Intentionally avoids arbitrary proficiency percentages or progress bars.
 */
export const skillCategories = [
  {
    id: 'backend',
    category: 'Backend Development',
    subtitle: 'Server-side architecture, routing, and API design',
    accent: 'blue',
    icon: 'Server',
    skills: [
      {
        name: 'PHP',
        tag: 'Server Language',
        icon: 'FileCode2',
      },
      {
        name: 'Laravel',
        tag: 'MVC Framework',
        icon: 'Boxes',
      },
      {
        name: 'RESTful APIs',
        tag: 'API Architecture',
        icon: 'Webhook',
      },
    ],
  },
  {
    id: 'programming',
    category: 'Programming',
    subtitle: 'Core computer science & software design paradigms',
    accent: 'purple',
    icon: 'Cpu',
    skills: [
      {
        name: 'C++',
        tag: 'Systems & Algorithms',
        icon: 'Terminal',
      },
      {
        name: 'Object-Oriented Programming (OOP)',
        tag: 'Design Paradigm',
        icon: 'Component',
      },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    subtitle: 'Relational schema design & structured querying',
    accent: 'blue',
    icon: 'Database',
    skills: [
      {
        name: 'MySQL',
        tag: 'Relational RDBMS',
        icon: 'Database',
      },
      {
        name: 'SQL',
        tag: 'Query Language',
        icon: 'Table2',
      },
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend Fundamentals',
    subtitle: 'Web standards for full-stack collaboration',
    accent: 'purple',
    icon: 'Layout',
    skills: [
      {
        name: 'HTML',
        tag: 'Semantic Markup',
        icon: 'Code2',
      },
      {
        name: 'CSS',
        tag: 'Responsive Styling',
        icon: 'Palette',
      },
      {
        name: 'JavaScript',
        tag: 'Client Scripting',
        icon: 'Braces',
      },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    subtitle: 'Version control, collaboration, and development workflow',
    accent: 'blue',
    icon: 'Wrench',
    skills: [
      {
        name: 'Git',
        tag: 'Version Control',
        icon: 'GitBranch',
      },
      {
        name: 'GitHub',
        tag: 'Code Hosting',
        icon: 'Github',
      },
      {
        name: 'VS Code',
        tag: 'Code Editor',
        icon: 'SquareTerminal',
      },
    ],
  },
];

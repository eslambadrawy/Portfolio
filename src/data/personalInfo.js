import profilePhoto from '../assets/images/profile.jpg';

/**
 * Centralized personal, contact, about, and education data.
 * Update any field here to reflect changes across the entire portfolio.
 */
export const personalInfo = {
  fullName: 'Eslam Badrawy Samy',
  brandName: 'ESLAM.DEV',
  title: 'Software Engineer',
  specialization: 'Laravel Backend Engineer',
  educationBadge: 'Computer Science Student',
  availabilityBadge: 'AVAILABLE FOR OPPORTUNITIES',

  hero: {
    greeting: "Hi, I'm Eslam Badrawy Samy",
    professionalHeading: 'Software Engineer & Laravel Backend Developer',
    description:
      'I build reliable, scalable, and efficient backend systems. Passionate about software engineering, problem-solving, and developing practical solutions through clean and maintainable code.',
    /**
     * Profile photo displayed in the Hero section.
     */
    profileImage: profilePhoto,
    profileImageAlt: 'Eslam Badrawy Samy — Software Engineer & Laravel Backend Developer',
  },

  contact: {
    email: 'zosaranime@gmail.com',
    phone: '+201222545772',
    whatsappNumber: '+201222545772',
    whatsappUsername: '@solo_dbst',
    whatsappUrl: 'https://wa.me/201222545772',
    githubUrl: 'https://github.com/eslambadrawy',
    githubUsername: 'eslambadrawy',
    heading: "Let's Work Together",
    description:
      'Have a project in mind, an opportunity, or just want to connect? Feel free to reach out.',
  },

  about: {
    title: 'About Me',
    paragraphs: [
      "I'm Eslam Badrawy Samy, a Computer Science student and aspiring Software Engineer specializing in Laravel Backend Development.",
      "I'm passionate about building backend applications, designing database structures, developing RESTful APIs, and understanding how software systems work.",
      'I continuously work on improving my programming skills, software engineering knowledge, and problem-solving abilities.',
    ],
    pillars: [
      {
        id: 'software-engineering',
        title: 'Software Engineering',
        description:
          'Writing clean, structured, and maintainable code grounded in object-oriented design and sound engineering principles.',
        icon: 'Layers',
      },
      {
        id: 'backend-development',
        title: 'Backend Development',
        description:
          'Designing relational database schemas, building RESTful APIs with PHP & Laravel, and structuring reliable server-side logic.',
        icon: 'Server',
      },
      {
        id: 'continuous-learning',
        title: 'Continuous Learning',
        description:
          'Deepening my Computer Science fundamentals and sharpening algorithmic problem-solving abilities every day.',
        icon: 'BookOpen',
      },
    ],
  },

  education: {
    sectionTitle: 'Education',
    degree: 'Computer Science Student',
    /**
     * Replace `[Add Institution Name]` with your university or institute name.
     */
    institution: '[Add Institution Name]',
    academicStatus: 'Currently Studying',
    focusAreas: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Software Engineering Foundations',
    ],
  },

  footer: {
    tagline: 'Designed & Developed by Eslam Badrawy Samy',
    copyright: '© 2026 Eslam Badrawy Samy. All Rights Reserved.',
  },
};

export const navigationLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

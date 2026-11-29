import type {
  AboutHighlight,
  ContactLinkItem,
  ExperienceItem,
  ProcessStep,
} from '../types/portfolio';

export const siteConfig = {
  name: 'Nikhil Ranjan',
  wordmark: 'NIKHIL RANJAN',
  title: 'VIDEO EDITOR / VIDEO EDITING LEAD',
  tools: ['DaVinci Resolve', 'CapCut'] as const,
  driveShowcaseUrl:
    'https://drive.google.com/drive/folders/1m6_R_cqeSnl2AYnIQ2mMeezrPKXb8q3s?usp=sharing',
  hero: {
    eyebrow: 'VIDEO EDITOR / VIDEO EDITING LEAD',
    headline: '8 YEARS OF CREATING, EDITING & REFINING STORIES.',
    supportingText:
      'Turning raw footage into visual stories through thoughtful editing, rhythm, sound, and storytelling.',
    startupName: 'The Amraunik',
    startupHandle: '@the.amraunik',
    startupUrl:
      'https://www.instagram.com/the.amraunik?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw==',
    backgroundVideo: null as string | null,
    backgroundImage: '/hero/opening-frame.jpg',
  },
  about: {
    paragraphs: [
      "Editing has always been more than assembling clips. It's about understanding a story, finding its rhythm, knowing when to hold a moment, and making every frame feel intentional.",
      'With 8 years of freelance experience and currently working as a Video Editing Lead at The Amraunik, I work across creative execution, storytelling, color grading, and post-production workflows using DaVinci Resolve and CapCut.',
    ],
    highlights: [
      { primary: '8 YEARS', secondary: 'EXPERIENCE' },
      { primary: 'FREELANCE', secondary: 'CREATIVE BACKGROUND' },
      { primary: 'VIDEO EDITING LEAD', secondary: 'THE AMRAUNIK' },
      { primary: 'DaVinci Resolve and CapCut', secondary: 'PRIMARY TOOLKIT' },
    ] satisfies AboutHighlight[],
  },
  capabilities: [
    'Video Editing',
    'Short-Form Content',
    'YouTube Editing',
    'Commercial & Promotional Videos',
    'Motion Graphics',
    'Color Correction & Grading',
    'Sound Design',
    'Visual Storytelling',
  ],
  process: [
    {
      number: '01',
      title: 'UNDERSTAND',
      description: 'Understand the brief, audience, objective, and visual direction.',
    },
    {
      number: '02',
      title: 'STRUCTURE',
      description: 'Organize footage, identify key moments, and shape the narrative.',
    },
    {
      number: '03',
      title: 'EDIT',
      description: 'Create pacing, rhythm, transitions, sound, and visual flow.',
    },
    {
      number: '04',
      title: 'REFINE',
      description: 'Polish color, audio, motion, details, and quality.',
    },
    {
      number: '05',
      title: 'DELIVER',
      description: 'Prepare the final video for its intended platform and audience.',
    },
  ] satisfies ProcessStep[],
  experience: [
    {
      role: 'VIDEO EDITING LEAD',
      organization: 'The Amraunik',
      organizationHandle: '@the.amraunik',
      organizationUrl:
        'https://www.instagram.com/the.amraunik?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw==',
      period: 'Current Role – Present',
      bullets: [
        'Lead video editing and creative execution across assigned projects.',
        'Manage editing workflows, project priorities, and delivery timelines.',
        'Maintain consistency in visual quality and creative direction.',
        'Review edits and incorporate feedback into final deliverables.',
        'Collaborate with relevant teams to align video content with project objectives.',
        'Handle multiple editing tasks while maintaining production standards.',
      ],
    },
    {
      role: 'FREELANCE VIDEO EDITOR',
      organization: 'Independent',
      period: '2018 – Present',
      bullets: [
        'Delivered video editing services across diverse client projects and content formats.',
        'Managed projects from initial briefs and footage review through final delivery.',
        'Adapted editing styles to suit different audiences, creative directions, and platforms.',
        'Coordinated client feedback, revisions, and project requirements.',
        'Maintained consistent quality and met agreed deadlines.',
        'Managed project communication and editing responsibilities independently.',
      ],
    },
  ] satisfies ExperienceItem[],
  contact: {
    headlineLines: ["LET'S MAKE", 'SOMETHING', 'WORTH WATCHING.'],
    supportingText: "Have a project, creative idea, or opportunity in mind? Let's talk.",
    emailAddress: 'clickwithnick001@gmail.com',
    phoneDisplay: '+91 6299084381',
    phoneHref: 'tel:+916299084381',
    links: [
      {
        id: 'email',
        label: 'Email',
        displayValue: 'clickwithnick001@gmail.com',
        href: 'mailto:clickwithnick001@gmail.com',
        isExternal: false,
      },
      {
        id: 'instagram',
        label: 'Instagram',
        displayValue: '@clickwith_nik',
        href: 'https://www.instagram.com/clickwith_nik?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==',
        isExternal: true,
      },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        displayValue: '+91 6299084381',
        href: 'https://wa.me/916299084381',
        isExternal: true,
      },
      {
        id: 'drive',
        label: 'Video Archive',
        displayValue: 'Google Drive Reel',
        href: 'https://drive.google.com/drive/folders/1m6_R_cqeSnl2AYnIQ2mMeezrPKXb8q3s?usp=sharing',
        isExternal: true,
      },
    ] satisfies ContactLinkItem[],
  },
  footer: {
    roleSubtitle: 'Video Editor / Video Editing Lead at The Amraunik',
    year: new Date().getFullYear(),
  },
} as const;

// The page's sections, in display order. The nav is built from this list.
// Text in [square brackets] is a placeholder from the old site; those items are `draft`.

import { site } from './site.ts';
import type { SectionContent } from './types.ts';

export const sections: SectionContent[] = [
  {
    id: 'unity',
    navLabel: 'Unity',
    title: 'Development environment',
    lead: 'Building with Unity and Magic Leap',
    variant: 'light',
    status: 'draft',
    blocks: [
      {
        type: 'text',
        heading: 'Unity engine and Magic Leap integration',
        paragraphs: [
          '[How you chose Unity for development, Magic Leap device selection, initial prototyping approach, and key challenges overcome]',
        ],
        media: {
          kind: 'image',
          src: 'images/Environment.jpeg',
          alt: 'Unity scene view showing the red mesh lacrosse goal with a headset avatar standing in front of it',
          caption: 'The goal and player avatar in the Unity scene view',
        },
        status: 'draft',
      },
      {
        type: 'cards',
        title: 'What we built with',
        cards: [
          {
            title: 'Magic Leap device',
            body: '[Technical specs, advantages, challenges]',
            status: 'draft',
          },
          {
            title: 'Unity development',
            body: '[Unity version, plugins, custom scripts, performance optimization]',
            status: 'draft',
          },
          {
            title: 'Game engine features',
            body: '[Rendering pipeline, physics, tracking, UI systems]',
            status: 'draft',
          },
        ],
      },
      {
        type: 'media',
        title: 'Early development demo',
        media: {
          kind: 'video',
          src: 'videos/2_animation-midterm-demo.mp4',
          poster: 'images/posters/2_animation-midterm-demo.jpg',
          label: 'Midterm demo of the shooter animation in Unity',
          caption: '[Caption: what this demo shows]',
        },
      },
    ],
  },
  {
    id: 'hardware',
    navLabel: 'Hardware',
    title: 'Hardware integration',
    lead: 'The Magic Leap headset and controller',
    variant: 'alt',
    status: 'draft',
    blocks: [
      {
        type: 'text',
        heading: 'Headset and controller',
        paragraphs: [
          '[The Magic Leap headset and controller, how the controller is used in training, calibration process, tracking accuracy]',
          '[Which controller inputs the system uses and what each one does in training]',
        ],
        media: {
          kind: 'image',
          src: 'images/ML_Glasses.jpeg',
          alt: 'A team member wearing the Magic Leap headset and holding the controller in a lab',
          caption: 'The Magic Leap headset and controller in use',
        },
        status: 'draft',
      },
      {
        type: 'specs',
        title: 'Technical specifications',
        specs: [
          { label: 'Tracking accuracy', value: 'XX mm', status: 'draft' },
          { label: 'Refresh rate', value: 'XX Hz', status: 'draft' },
          { label: 'Latency', value: 'XX ms', status: 'draft' },
          { label: 'Battery life', value: 'XX h', status: 'draft' },
        ],
      },
      {
        type: 'media',
        title: 'Instrumented lacrosse stick',
        media: {
          kind: 'image',
          src: 'images/ZipTie.jpeg',
          alt: 'A white goalie lacrosse stick with a black sensor housing zip-tied to the shaft below the head',
          caption: 'Goalie stick with the tracking sensor attached to the shaft',
        },
      },
      {
        type: 'media',
        title: 'Hardware architecture',
        media: {
          kind: 'placeholder',
          label: 'System architecture diagram',
          hint: 'Block diagram showing all connections',
        },
      },
    ],
  },
  {
    id: 'integration',
    navLabel: 'Integration',
    title: 'Full system integration',
    lead: 'Bringing it all together',
    variant: 'light',
    status: 'draft',
    blocks: [
      {
        type: 'text',
        heading: 'End-to-end system architecture',
        paragraphs: [
          '[How the Magic Leap headset, controller and Unity communicate; data flow; synchronization strategy; latency management; real-time processing pipeline]',
        ],
        media: {
          kind: 'placeholder',
          label: 'Complete system architecture',
          hint: 'Data flow, protocols, timing diagram',
        },
        status: 'draft',
      },
      {
        type: 'cards',
        title: 'What the system does',
        cards: [
          {
            title: 'Real-time tracking',
            body: '[How real-time motion tracking is achieved]',
            status: 'draft',
          },
          {
            title: 'Immersive visualization',
            body: '[How the AR environment displays training scenarios]',
            status: 'draft',
          },
          {
            title: 'Performance metrics',
            body: '[How goalie performance is captured and analyzed]',
            status: 'draft',
          },
          {
            title: 'Training scenarios',
            body: '[Different scenarios implemented in the system]',
            status: 'draft',
          },
        ],
      },
      {
        type: 'media',
        title: 'Full system demo',
        media: {
          kind: 'video',
          src: 'videos/1_midterm-demo.mp4',
          poster: 'images/posters/1_midterm-demo.jpg',
          label: 'Midterm demo of the full goalie training system',
          caption: '[Caption: what this demo shows]',
        },
      },
    ],
  },
  {
    id: 'testing',
    navLabel: 'Testing',
    title: 'Testing and results',
    lead: 'Validation and performance analysis',
    variant: 'alt',
    status: 'draft',
    blocks: [
      {
        type: 'text',
        heading: 'Testing methodology',
        paragraphs: [
          '[Testing methodology, user testing process, validation metrics, and how you measured success]',
        ],
        media: {
          kind: 'placeholder',
          label: 'Results charts and graphs',
          hint: 'Performance data visualization',
        },
        status: 'draft',
      },
      {
        type: 'media',
        title: 'Player shot history',
        media: {
          kind: 'video',
          src: 'videos/3_player-history.mp4',
          poster: 'images/posters/3_player-history.jpg',
          label: 'Recording of the player shot history feature',
          caption: '[Caption: what this demo shows]',
        },
      },
      { type: 'metrics', title: 'Key metrics' },
      { type: 'testimonials', title: 'User feedback' },
    ],
  },
  {
    id: 'results',
    navLabel: 'Results',
    title: 'Project outcomes',
    lead: "What we achieved and what's next",
    variant: 'dark',
    status: 'draft',
    blocks: [
      {
        type: 'media',
        media: {
          kind: 'placeholder',
          label: 'Final product showcase',
          hint: 'Professional product photography',
        },
      },
      {
        type: 'cards',
        title: 'Key achievements',
        cards: [
          { title: 'Achievement', body: '[What you accomplished]', status: 'draft' },
          { title: 'Achievement', body: '[What you accomplished]', status: 'draft' },
          { title: 'Achievement', body: '[What you accomplished]', status: 'draft' },
          { title: 'Achievement', body: '[What you accomplished]', status: 'draft' },
        ],
      },
      {
        type: 'cards',
        title: 'Future work',
        cards: [
          {
            title: 'Where this could go next',
            body: '[Potential improvements, scalability, commercialization opportunities, research directions]',
            status: 'draft',
          },
        ],
      },
      {
        type: 'links',
        title: 'Dig into the code',
        text: 'The full XR project is on GitHub.',
        links: [{ label: 'View the project on GitHub', href: site.projectRepo }],
      },
    ],
  },
  {
    id: 'timeline',
    navLabel: 'Timeline',
    title: 'Project timeline',
    lead: 'The major milestones, from first idea to final showcase',
    variant: 'light',
    status: 'final',
    blocks: [{ type: 'timeline' }],
  },
  {
    id: 'learnings',
    navLabel: 'Learnings',
    title: 'What we learned',
    lead: 'Lessons from building an XR training system as a team',
    variant: 'alt',
    status: 'final',
    blocks: [{ type: 'learnings' }],
  },
  {
    id: 'team',
    navLabel: 'Team',
    title: 'The team',
    variant: 'light',
    status: 'final',
    blocks: [{ type: 'team' }],
  },
];

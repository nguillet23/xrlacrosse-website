// The page's sections, in display order. The nav is built from this list.
// Source for all copy: the final report and final presentation (December 2026).

import { site } from './site.ts';
import type { SectionContent } from './types.ts';

export const sections: SectionContent[] = [
  {
    id: 'team',
    navLabel: 'Team',
    title: 'The team',
    lead: `Advised by ${site.advisor}`,
    variant: 'light',
    status: 'final',
    blocks: [
      {
        type: 'media',
        media: {
          kind: 'image',
          src: 'images/team/team.jpg',
          alt: 'The three team members standing together in suits and blazers in a Villanova classroom',
          caption: 'The team at the final presentation',
        },
      },
      { type: 'team' },
      {
        type: 'media',
        title: 'Final demo',
        media: {
          kind: 'video',
          src: 'videos/final-demo.mp4',
          poster: 'images/team/final-demo-poster.jpg',
          label: 'Final presentation demo of the goalie training system, seen through the headset',
          caption: 'The live demo from our final presentation, seen through the headset',
        },
      },
    ],
  },
  {
    id: 'software',
    navLabel: 'Software',
    title: 'The software',
    lead: 'A standalone Unity 6 app on the Magic Leap 2',
    variant: 'alt',
    status: 'final',
    blocks: [
      {
        type: 'text',
        heading: 'Built in Unity, running on the headset',
        paragraphs: [
          'The app is a Unity 6 (URP) project built for Android on the Magic Leap 2, using the Magic Leap Unity SDK and OpenXR. It runs entirely on the headset’s compute pack, so no PC or internet connection is needed.',
          'Because the Magic Leap 2 is see-through, the goalie still sees the real room. The app adds a regulation 6 × 6 ft goal behind them, field lines on the real floor, and a motion-captured virtual shooter 10 yards out.',
        ],
        media: {
          kind: 'image',
          src: 'images/software/headset-view.jpg',
          alt: 'Headset view of a white virtual shooter standing across a real lab, seen past the edge of the virtual goal net',
          caption: 'Through the headset: the virtual shooter, seen from the goal',
        },
        status: 'final',
      },
      {
        type: 'media',
        title: 'How it works',
        media: {
          kind: 'image',
          src: 'images/software/project-overview.jpg',
          alt: 'Project overview diagram in three parts. What the player sees: a virtual shooter throws a virtual ball with real physics toward the real goalie, who wears the Magic Leap 2 headset and holds a stick with the controller in a 3D-printed mount, in front of a virtual goal; each shot aims at a random spot in one of four goal quadrants and is either a save or a goal. One training session: look at the START ring for 3 seconds, countdown, the avatar shoots, the stick buzzes and the crowd cheers or boos for a save or goal, the next shot follows after a random wait until all shots are taken, then results show a heatmap, shot paths and a spoken summary. How it’s built: Magic Leap 2 hardware with the controller on a real stick; Unity 6 with the Magic Leap Unity SDK and OpenXR, built as an Android app; C# scripts where RandomLauncher runs the session and GoalDetector decides save or goal; and a settings board for players, difficulty (High school, College, Pro) and history, with voice commands and sessions saved as JSON on the headset.',
          caption:
            'Project overview: what the goalie sees, how a session runs, and how the system is built',
        },
      },
      {
        type: 'gallery',
        title: 'After every session',
        images: [
          {
            kind: 'image',
            src: 'images/software/heatmap.jpg',
            alt: 'Headset view of the goal after a session, covered by a red-to-green heatmap with a legend from Goals to Saves and corner scores above it',
            caption: 'Heatmap on the goal: color shows the save rate',
          },
          {
            kind: 'image',
            src: 'images/software/shot-trails.jpg',
            alt: 'Headset view of red and green ball trails curving from the virtual shooter toward the goal, with Recenter and Start targets floating in the room',
            caption: 'A trail for every shot, with the START and RECENTER targets',
          },
        ],
      },
    ],
  },
  {
    id: 'hardware',
    navLabel: 'Hardware',
    title: 'The hardware',
    lead: 'The Magic Leap 2 and the goalie’s own stick',
    variant: 'light',
    status: 'final',
    blocks: [
      {
        type: 'text',
        heading: 'Headset, compute pack and controller',
        paragraphs: [
          'The Magic Leap 2 headset has see-through displays, eye and head tracking, microphones and speakers. The compute pack is worn on the hip and runs the app, so the whole system is standalone and trains anywhere.',
          'The Magic Leap 2 controller rides in a 3D-printed mount on the goalie’s stick. The headset tracks the controller every frame, so it stands in for the stick head, and its haptic motor gives save and goal feedback. Nothing about the stick is modified, so goalies train with the stick they play with.',
        ],
        media: {
          kind: 'image',
          src: 'images/hardware/ml-glasses.jpg',
          alt: 'A team member wearing the Magic Leap headset and holding the controller in a lab',
          caption: 'The Magic Leap 2 headset and controller',
        },
        status: 'final',
      },
      {
        type: 'text',
        heading: 'A tool-free stick mount',
        paragraphs: [
          'The original plan was a VIVE tracker on the stick, but it would not calibrate or connect to the Magic Leap 2 without a PC. We switched to the headset’s own controller, which is tracked without base stations and gives us haptics for free.',
          'The controller has to sit in the same spot every time for the virtual stick head to line up, so we designed a mount in SolidWorks and printed four versions. The final one uses a cam lever with an M3 × 25 screw as the pivot, so it slides onto the shaft and locks without any tools. A plastic leaf spring holds the controller in its sleeve.',
        ],
        media: {
          kind: 'image',
          src: 'images/hardware/final-mount.jpg',
          alt: 'A navy 3D-printed clamp with a white hinged latch holding the black Magic Leap controller on the shaft of a white goalie stick, just below the head',
          caption:
            'The final mount: a tool-free cam-lever clamp that holds the controller on the shaft',
        },
        status: 'final',
      },
    ],
  },
];

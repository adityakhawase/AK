// Portfolio sections rendered as liquid-glass panels.

export type CardLibrary = 'vgpu' | 'motion';

export interface CardData {
  readonly id: string;
  readonly library: CardLibrary;
  readonly title: string;
  readonly line: string;
  readonly detail: string;
  readonly code: string;
  readonly hue: number;
}

export const CARDS: readonly CardData[] = [
  {
    id: 'about',
    library: 'vgpu',
    title: 'About',
    line: "I'm Aditya Khawase — a digital creative turning raw footage into polished visual experiences.",
    detail:
      "I enjoy turning raw footage into polished videos, creating visually compelling thumbnails, and experimenting with new creative workflows. My interests extend beyond editing into AI-powered media production, automation, and digital development. I'm constantly learning and improving to deliver better visual experiences.",
    code: 'Video Editor · Thumbnail Designer · Digital Creative',
    hue: 0,
  },
  {
    id: 'video-editing',
    library: 'vgpu',
    title: 'Video Editing',
    line: 'Long-form, Shorts, gaming, cinematic edits — paced for attention and story.',
    detail:
      'YouTube long-form and Shorts, Instagram Reels, gaming/Minecraft edits, cinematic montages, smooth transitions, motion blur, text animation, green screen, color correction/grading, audio enhancement, sound design, and engaging storytelling pace.',
    code: 'Premiere Pro · DaVinci Resolve · FFmpeg',
    hue: 0,
  },
  {
    id: 'thumbnails',
    library: 'vgpu',
    title: 'Thumbnails',
    line: 'Clean, bold designs that stop the scroll and stay readable on mobile.',
    detail:
      'YouTube, Minecraft, and gaming thumbnails built with strong composition, eye-catching typography, subject cutouts, background enhancement, and professional image manipulation — designed to earn the click without clutter.',
    code: 'Photopea · composition · typography',
    hue: 0,
  },
  {
    id: 'short-form',
    library: 'motion',
    title: 'Short-Form',
    line: 'Hooks, captions, and pacing built for Reels, Shorts, and highlights.',
    detail:
      'YouTube Shorts, Instagram Reels, gaming/stream highlights, and podcast clips. Vertical formatting, captions/subtitles, sharp hooks, and tight pacing that keeps viewers watching.',
    code: 'Shorts · Reels · Highlights',
    hue: 1,
  },
  {
    id: 'workflow',
    library: 'motion',
    title: 'Workflow',
    line: 'Understand. Create. Refine. Deliver.',
    detail:
      '1) Understand the idea, audience, and goal. 2) Build the edit or visual concept. 3) Refine pacing, visuals, sound, composition, and details. 4) Deliver a polished final project ready to publish.',
    code: 'Clear process · reliable delivery',
    hue: 1,
  },
  {
    id: 'tools',
    library: 'motion',
    title: 'Toolkit',
    line: 'A practical creative stack — from edit timelines to AI-assisted workflows.',
    detail:
      'Premiere Pro, DaVinci Resolve, FFmpeg, GPU Screen Recorder, Photopea, AI-assisted clipping/transcription workflows (Whisper/Parakeet), VS Code, Git/GitHub, Python/JS/Java, Linux/Fedora, and Roblox Studio/Rojo.',
    code: 'Creative + technical workflow',
    hue: 1,
  },
  {
    id: 'why-me',
    library: 'motion',
    title: 'Why Work With Me',
    line: 'Detail-focused creative work with a real understanding of gaming and YouTube.',
    detail:
      'Attention to detail, creative thinking, mobile-friendly visual design, understanding of modern content formats, technical problem-solving, and a commitment to improving every project. I care about the final result, not just the export.',
    code: 'Quality · creativity · consistency',
    hue: 0,
  },
  {
    id: 'contact',
    library: 'vgpu',
    title: 'Contact',
    line: "Have a project in mind? Let's create something worth watching.",
    detail:
      "Email: tadi7206@gmail.com · Instagram: @knockback.gg · Discord: knockback_69 · YouTube: @Knockbackkk · GitHub: adityakhawase. Reach out for video edits, thumbnails, or creative projects.",
    code: 'tadi7206@gmail.com',
    hue: 0,
  },
];

export const CARD_BY_ID: ReadonlyMap<string, CardData> = new Map(CARDS.map((card) => [card.id, card]));

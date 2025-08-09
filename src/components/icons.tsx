import type { SVGProps } from 'react';
import { Code, Palette, Braces, BrainCircuit, Github, Linkedin, Twitter, Mail, Phone, School } from 'lucide-react';

export const Icons = {
  html: Code,
  css: Palette,
  javascript: Braces,
  react: (props: SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <title>React</title>
      <circle cx="12" cy="12" r="2"></circle>
      <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path>
    </svg>
  ),
  python: (props: SVGProps<SVGSVGElement>) => (
    <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <title>Python</title>
        <path d="M13.86 6.14a3.5 3.5 0 0 0-5.72 0l-3.5 6.06a3.5 3.5 0 0 0 3.06 5.25h7a3.5 3.5 0 0 0 3.06-5.25zM12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM12 12a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"></path>
    </svg>
  ),
  django: (props: SVGProps<SVGSVGElement>) => (
    <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <title>Django</title>
        <path d="M2.5 7.5c.667-4.167 4.167-6.5 7.5-6.5S17.5 3.333 18 7.5c.333 2.5-1 5-3.5 5.5s-4.5 0-5.5-2-1.5-4-1.5-4" />
        <path d="M8.5 14S6 15.5 6 17.5s2.5 3.5 4.5 3.5S15 20 15 18c0-2-2.5-4-2.5-4" />
        <path d="M14.5 7.5c-5 0-4.5 7-4.5 7" />
    </svg>
  ),
  wordpress: (props: SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <title>WordPress</title>
      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
      <path d="M7.5 15.5L4 12L7.5 8.5" />
      <path d="M12 15.5L8.5 12L12 8.5" />
      <path d="M18.5 15.15C18.5 15.15 17.766 12 15.5 12C13.234 12 12.5 15.15 12.5 15.15" />
      <path d="M12.5 8.5L14.5 12L16.5 8.5" />
    </svg>
  ),
  ai: BrainCircuit,
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
  phone: Phone,
  school: School,
};

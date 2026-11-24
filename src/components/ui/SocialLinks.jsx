import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { links } from '../../data/portfolio';
import { cn } from './cn';
import IconButton from './IconButton';

const SOCIALS = [
  { label: 'GitHub profile', href: links.github, icon: FaGithub, external: true },
  { label: 'LinkedIn profile', href: links.linkedin, icon: FaLinkedinIn, external: true },
  { label: `Email ${links.email}`, href: `mailto:${links.email}`, icon: Mail },
];

export default function SocialLinks({ className }) {
  return (
    <ul className={cn('flex items-center gap-3', className)}>
      {SOCIALS.map((social) => (
        <li key={social.href}>
          <IconButton {...social} />
        </li>
      ))}
    </ul>
  );
}

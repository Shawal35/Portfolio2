import { cn } from './cn';

// Glass card for projects. It used to tilt toward the pointer; that was removed
// because 3D-transforming a blurred card stutters on modest laptops. The image
// zoom on hover (a plain transform inside the card) is kept.
export default function TiltCard({ className, children }) {
  return (
    <article
      className={cn('glass group overflow-hidden transition-shadow duration-300 hover:shadow-glow', className)}
    >
      {children}
    </article>
  );
}

import { ArrowUp } from 'lucide-react';
import { footer, site } from '../../data/portfolio';
import IconButton from '../ui/IconButton';
import SocialLinks from '../ui/SocialLinks';

export default function Footer() {
  return (
    <footer className="border-t border-line/15">
      <div className="shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display font-semibold text-ink">{site.name}</p>
          <p className="mt-1 text-sm text-muted">
            &copy; {new Date().getFullYear()} {site.shortName}. {footer.note}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <SocialLinks />
          <IconButton href="#top" label="Back to top" icon={ArrowUp} />
        </div>
      </div>
    </footer>
  );
}

import { ArrowUp } from 'lucide-react';
import { footer, site } from '../../data/portfolio';
import IconButton from '../ui/IconButton';
import LogoMark from '../ui/LogoMark';
import SocialLinks from '../ui/SocialLinks';

export default function Footer() {
  return (
    <footer className="border-t border-line/15">
      <div className="shell py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <LogoMark className="h-8 w-auto shrink-0" />
            <div>
              <p className="font-display font-semibold text-ink">{site.name}</p>
              <p className="text-sm text-muted">
                {site.role} <span aria-hidden="true">&middot;</span> {site.location}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <SocialLinks />
            <IconButton href="#top" label="Back to top" icon={ArrowUp} />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="font-mono">{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}

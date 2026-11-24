import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import IconButton from './IconButton';

// Copies `value` to the clipboard and confirms with a check for two seconds.
export default function CopyButton({ value, label, copiedLabel = 'Copied', className }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard access denied: the value is still visible to select by hand.
    }
  };

  return (
    <>
      <IconButton
        label={copied ? copiedLabel : label}
        icon={copied ? Check : Copy}
        onClick={copy}
        className={className}
      />
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ''}
      </span>
    </>
  );
}

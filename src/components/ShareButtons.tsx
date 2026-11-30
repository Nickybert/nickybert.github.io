import { useEffect, useRef, useState } from 'react';
import { Check, Facebook, Link2, Linkedin, MessageCircle, Twitter } from 'lucide-react';

interface ShareButtonsProps {
  title: string;
  url: string;
  compact?: boolean;
}

const ShareButtons = ({ title, url, compact = false }: ShareButtonsProps) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    };
  }, []);

  const shareUrl = encodeURIComponent(url);
  const shareText = encodeURIComponent(title);

  const links = [
    {
      label: 'X',
      href: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`,
      Icon: Twitter,
    },
    {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
      Icon: Linkedin,
    },
    {
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      Icon: Facebook,
    },
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${shareText}%20${shareUrl}`,
      Icon: MessageCircle,
    },
  ];

  const copyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const ta = document.createElement('textarea');
        ta.value = url;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buttonClass = compact
    ? 'inline-flex items-center justify-center rounded-full border border-foreground/15 p-2 text-muted-foreground hover:text-[#e0a35e] hover:border-[#e0a35e] transition-colors'
    : 'inline-flex items-center gap-2 rounded-full border border-foreground/15 px-3 py-1.5 text-[13px] text-muted-foreground hover:text-[#e0a35e] hover:border-[#e0a35e] transition-colors';

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${label}`}
          title={compact ? `Share on ${label}` : undefined}
          className={buttonClass}
        >
          <Icon size={15} />
          {!compact && label}
        </a>
      ))}
      <button
        type="button"
        onClick={copyLink}
        aria-label="Copy link"
        title={compact ? 'Copy link' : undefined}
        className={buttonClass}
      >
        {copied ? <Check size={15} /> : <Link2 size={15} />}
        {!compact && (copied ? 'Copied!' : 'Copy link')}
      </button>
    </div>
  );
};

export default ShareButtons;

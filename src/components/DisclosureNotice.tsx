import React from 'react';
import { Info } from 'lucide-react';

interface DisclosureNoticeProps {
  title: string;
  body: string;
  variant?: 'warm' | 'dark';
  className?: string;
}

export const DisclosureNotice: React.FC<DisclosureNoticeProps> = ({
  title,
  body,
  variant = 'warm',
  className = '',
}) => {
  const styles =
    variant === 'dark'
      ? 'bg-[#172923] border-[#87917A]/35 text-[#E9DFCE]'
      : 'bg-[#E9DFCE]/70 border-[#D8CCBA] text-[#252522]';

  const titleColor = variant === 'dark' ? 'text-[#F5F0E7]' : 'text-[#20372F]';

  return (
    <aside
      aria-label={title}
      className={`rounded border px-4 py-3.5 text-sm leading-relaxed ${styles} ${className}`}
    >
      <div className="flex items-start gap-3">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B8734E]" aria-hidden="true" />
        <div>
          <p className={`font-medium ${titleColor}`}>{title}</p>
          <p className="mt-0.5 opacity-85">{body}</p>
        </div>
      </div>
    </aside>
  );
};

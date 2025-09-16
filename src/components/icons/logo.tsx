import { cn } from '@/lib/utils';
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('h-6 w-6', props.className)}
      {...props}
    >
      <path d="M10 18.5a2.5 2.5 0 1 0 5 0" />
      <path d="M12 2a3 3 0 0 0-3 3v5h6V5a3 3 0 0 0-3-3Z" />
      <path d="M19 12h-2" />
      <path d="M7 12H5" />
      <path d="M19 17h.01" />
      <path d="M5 17h.01" />
      <path d="M22 12c0 2.8-1.6 5.2-4 6.3" />
      <path d="M2 12c0 2.8 1.6 5.2 4 6.3" />
      <path d="M15 12a3 3 0 1 0-6 0" />
    </svg>
  );
}

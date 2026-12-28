import { useId } from 'react';

export function JaliPattern({ className = '' }) {
  const patternId = `jali-${useId().replace(/:/g, '')}`;
  return <svg className={className} width="100%" height="100%" aria-hidden="true" focusable="false">
    <defs><pattern id={patternId} width="96" height="96" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="currentColor" strokeWidth=".8" opacity=".72">
        <path d="M48 4 92 48 48 92 4 48Z" /><path d="M48 18 78 48 48 78 18 48Z" opacity=".62" /><circle cx="48" cy="48" r="11" />
        <path d="M48 28c7 7 7 13 0 20-7-7-7-13 0-20Zm0 20c7 7 7 13 0 20-7-7-7-13 0-20ZM28 48c7-7 13-7 20 0-7 7-13 7-20 0Zm20 0c7-7 13-7 20 0-7 7-13 7-20 0Z" />
        <path d="M0 48c7-7 13-7 20 0-7 7-13 7-20 0Zm76 0c7-7 13-7 20 0-7 7-13 7-20 0ZM48 0c7 7 7 13 0 20-7-7-7-13 0-20Zm0 76c7 7 7 13 0 20-7-7-7-13 0-20Z" />
        <path d="M18 18l8 8M78 18l-8 8M18 78l8-8M78 78l-8-8" opacity=".48" />
      </g>
      <g fill="currentColor" opacity=".55"><circle cx="48" cy="48" r="2.2" /><circle cx="0" cy="0" r="2.2" /><circle cx="96" cy="0" r="2.2" /><circle cx="0" cy="96" r="2.2" /><circle cx="96" cy="96" r="2.2" /></g>
    </pattern></defs><rect width="100%" height="100%" fill={`url(#${patternId})`} />
  </svg>;
}

export function OrnateCorner({ className = '' }) {
  return <svg className={className} viewBox="0 0 240 240" fill="none" aria-hidden="true" focusable="false">
    <path d="M10 234V68C10 36 36 10 68 10h166M22 222V74c0-28 22-50 50-50h156" stroke="currentColor" strokeWidth="1.15" />
    <path d="M10 234h26M10 234v-26" stroke="currentColor" strokeWidth="1.15" />
    <g stroke="currentColor" strokeWidth=".95"><path d="M48 154c25-8 42-25 48-50 18 16 21 41 8 58 22-4 40-18 49-37 5 30-12 56-42 65M154 46c-8 25-25 42-50 48 16 18 41 21 58 8-4 22-18 40-37 49 30 5 56-12 65-42" /><path d="M46 112c-16-10-23-25-21-44 17 6 27 18 28 36M112 42c10-16 25-23 44-21-6 17-18 27-36 28" opacity=".65" /><path d="M160 132c19 4 32 15 38 32-19 4-34-3-44-18M130 160c4 19-3 34-18 44-4-19 3-34 18-44Z" opacity=".55" /></g>
    <g fill="currentColor"><circle cx="52" cy="170" r="2.4" /><circle cx="72" cy="133" r="1.8" /><circle cx="170" cy="48" r="2.4" /><circle cx="133" cy="72" r="1.8" /><path d="M104 104l4.5 9.5 9.5 4.5-9.5 4.5-4.5 9.5-4.5-9.5-9.5-4.5 9.5-4.5z" /></g>
  </svg>;
}

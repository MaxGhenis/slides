'use client';

import { useState } from 'react';
import { IconArrowsMaximize, IconExternalLink, IconX } from '@tabler/icons-react';

/** A live page inside a slide, with Open and Expand controls. */
export function LivePanel({ url, title }: { url: string; title: string }) {
  const [expanded, setExpanded] = useState(false);

  const controls = (
    <div className="absolute right-3 top-3 z-10 flex gap-2">
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-700 shadow-sm"
      >
        <IconExternalLink size={14} aria-hidden="true" /> Open
      </a>
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-700 shadow-sm"
      >
        {expanded ? <IconX size={14} aria-hidden="true" /> : <IconArrowsMaximize size={14} aria-hidden="true" />}
        {expanded ? 'Close' : 'Expand'}
      </button>
    </div>
  );

  return (
    <>
      <div
        className="relative h-full min-h-0 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-lg pointer-events-auto"
        onClick={(event) => event.stopPropagation()}
      >
        <iframe src={url} title={title} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        {!expanded && controls}
      </div>
      {expanded && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-pe-dark/70 p-6 pointer-events-auto"
          onClick={(event) => {
            event.stopPropagation();
            setExpanded(false);
          }}
        >
          <div
            className="relative h-full w-full overflow-hidden rounded-2xl bg-white shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={`${title}, expanded`}
            onClick={(event) => event.stopPropagation()}
          >
            <iframe src={url} title={`${title}, expanded`} className="h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
            {controls}
          </div>
        </div>
      )}
    </>
  );
}

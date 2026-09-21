'use client';

import { useState } from 'react';
import BasePathImage from '@/components/core/BasePathImage';
import DeckFrame from './DeckFrame';
import { LivePanel } from './LivePanel';

const expectationsSource = (
  <a href="https://maxghenis.com/expectations" target="_blank" rel="noreferrer">
    Philadelphia Fed and ECB Surveys of Professional Forecasters; maxghenis.com/expectations
  </a>
);

export function BaselineSlide() {
  const [live, setLive] = useState(false);
  const trackerUrl = 'https://maxghenis.com/expectations/';
  return (
    <DeckFrame footer={false} title="Forecasters are less sure about next year than in 1992–2020" source={expectationsSource}>
      <div className="relative h-full">
        <button
          type="button"
          onClick={(event) => { event.stopPropagation(); setLive(!live); }}
          className="absolute right-0 -top-16 z-20 rounded-lg border border-pe-200 bg-white px-4 py-2 text-sm font-semibold text-pe-dark shadow-sm pointer-events-auto"
        >
          {live ? 'Show the chart' : 'Show the live tracker'}
        </button>
        {live ? (
          <LivePanel url={trackerUrl} title="Expectations tracker, live" />
        ) : (
          <div className="flex h-full flex-col">
        <p className="text-xl text-gray-600">Professional forecasters’ stated uncertainty about next-year US real GDP growth</p>
        <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1fr_245px] items-center gap-8">
          <div className="relative h-full min-h-0">
            <BasePathImage src="/images/how-sure-are-the-pros/expectations-us-ea-sd.png" alt="Pooled forecast standard deviations in the US and euro area over time, with a US spike in 2021." fill className="object-contain" priority />
          </div>
          <div className="space-y-5 border-l border-gray-200 pl-7">
            <div><p className="text-5xl font-bold text-pe-teal">1.41</p><p className="mt-1 text-base text-gray-700">2026</p></div>
            <div><p className="text-4xl font-semibold text-pe-dark">1.29</p><p className="mt-1 text-base text-gray-700">1992–2020 average</p></div>
            <div><p className="text-4xl font-semibold text-pe-amber">2.18</p><p className="mt-1 text-base text-gray-700">2021 spike</p></div>
            <p className="text-sm leading-relaxed text-gray-500">Pooled standard deviation,<br />percentage points.<br />First-quarter survey rounds.</p>
          </div>
        </div>
      </div>
    
        )}
      </div>
    </DeckFrame>
  );
}

export function GrowthSlide() {
  return (
    <DeckFrame footer={false} title="Forecasters marked growth down, and the upper tail with it" source={
      <>{expectationsSource}<br /><a href="https://forecastingresearch.org/research/economic-effects-of-ai" target="_blank" rel="noreferrer">Karger et al. (2026), Forecasting Research Institute · forecastingresearch.org/research/economic-effects-of-ai</a></>
    }>
      <div className="flex h-full flex-col gap-4">
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_270px] items-center gap-7">
          <div className="relative h-full min-h-0">
            <BasePathImage src="/images/how-sure-are-the-pros/expectations-growth-density.png" alt="US next-year growth forecast distribution: the mean falls from 2.19% in 2015–19 to 1.89% in 2025–26, and probability above 4% falls from 5.6% to 4.2%." fill className="object-contain" priority />
          </div>
          <div className="space-y-6">
            <p className="text-base font-medium text-gray-600">2015–19 → 2025–26</p>
            <div><p className="text-sm text-gray-500">Mean next-year growth</p><p className="mt-1 text-3xl font-bold text-pe-dark">2.19% → 1.89%</p></div>
            <div><p className="text-sm text-gray-500">Probability of growth above 4%</p><p className="mt-1 text-3xl font-bold text-pe-teal">5.6% → 4.2%</p></div>
            <p className="border-l-4 border-pe-amber pl-3 text-sm leading-relaxed text-gray-600">First-quarter rounds. The later window covers two survey rounds.</p>
          </div>
        </div>
        <p className="shrink-0 rounded-lg bg-pe-light px-5 py-3 text-[17px] leading-relaxed text-pe-dark">
          FRI’s AI expert forecasts imply a probability that rounds to <strong>0.0%</strong> of US growth averaging above <strong>10%</strong> a year over <strong>2025–29</strong>, and <strong>3.5%</strong> if AI progress is rapid.
        </p>
      </div>
    </DeckFrame>
  );
}

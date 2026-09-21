import { SlideshowConfig } from '@/lib/types';
import { speakers } from '@/lib/speakers';
import { SpfTitleSlide, AiGrowthStudiesSlide, SeriesQuestionSlide, SpfChartSlide, SpfRealizedSlide, SpfEndSlide } from './slides/TalkSlides';
import { BaselineSlide, GrowthSlide } from './slides/SurveySlides';
import { ScoreboardSlide } from './slides/ScoreboardSlide';

// Lightning talk at The Overhang 2026: published AI-growth estimates, a scorable series of probability
// forecasts since 1968, point estimates, bounds, the trend in stated uncertainty, the upper tail, the
// outcomes (22 of 33 years inside the band), and the same rule applied to AI agents.
export const howSureAreTheProsConfig: SlideshowConfig = {
  id: 'how-sure-are-the-pros',
  title: 'How sure are the pros?',
  description: 'Scoring three decades of probabilistic economic forecasts: a lightning talk at The Overhang 2026.',
  date: '2026-09-19',
  location: 'The Overhang 2026, American Geophysical Union, Washington DC',
  footerText: 'Max Ghenis · The Overhang · September 2026',
  speakers: [speakers['max-ghenis']],
  private: false,
  slides: [
    SpfTitleSlide,
    AiGrowthStudiesSlide,
    SeriesQuestionSlide,
    { component: SpfChartSlide, builds: 2 },
    BaselineSlide,
    GrowthSlide,
    SpfRealizedSlide,
    ScoreboardSlide,
    SpfEndSlide,
  ],
};

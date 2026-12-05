// Icon tiles stay in one cool palette (navy to teal). Green and red are kept
// for status only: availability and form feedback.
export type Tone = 'brand' | 'navy' | 'blue' | 'sky' | 'cyan' | 'teal'

export const tones: Record<Tone, string> = {
    brand: 'bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100',
    navy: 'bg-brand-50 text-brand-800 ring-1 ring-inset ring-brand-100',
    blue: 'bg-blue-50 text-blue-600 ring-1 ring-inset ring-blue-100',
    sky: 'bg-sky-50 text-sky-600 ring-1 ring-inset ring-sky-100',
    cyan: 'bg-cyan-50 text-cyan-700 ring-1 ring-inset ring-cyan-100',
    teal: 'bg-teal-50 text-teal-600 ring-1 ring-inset ring-teal-100',
}

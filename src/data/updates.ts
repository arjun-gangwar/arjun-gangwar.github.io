export interface Update {
  date: string; // ISO date, e.g. '2026-07-01'
  html: string; // may contain inline links
}

// Style: "<What happened>: <a href=...><em>Paper title</em></a>." with the
// title matching src/data/publications.ts. Italics are only for paper titles.
const arxiv = (id: string, title: string) =>
  `<a href="https://arxiv.org/abs/${id}"><em>${title}</em></a>`;

export const UPDATES: Update[] = [
  {
    date: '2026-11-29',
    html: 'Started a research internship with the TTS team at <a href="https://bodhan.ai/">Bodhan AI</a>.',
  },
  {
    date: '2026-10-31',
    html: 'Selected to attend the Google DeepMind APAC Research Symposium 2026.',
  },
  {
    date: '2026-10-31',
    html: `New preprint (under review at ICASSP 2027): ${arxiv('2611.01268', 'EZ-Ar-VC: Robust Arabic Voice Anonymization with Cross-Dialectal and Cross-Lingual Generalization')}.`,
  },
  {
    date: '2026-10-10',
    html: `Paper accepted at the Multi-LLL Workshop, AACL 2026: ${arxiv('2610.14826', 'Cross-Lingual TTS for Indian Languages: A Benchmark and Inference-Time Duration Estimation Strategies')}.`,
  },
  {
    date: '2026-10-01',
    html: 'Attended <a href="https://interspeech2026.org/">Interspeech 2026</a> in Sydney, Australia.',
  },
  {
    date: '2026-06-10',
    html: `New preprint: ${arxiv('2606.14750', 'Pixel-TTS: Image based Text Rendering for Robust Text-to-Speech')}.`,
  },
  {
    date: '2026-06-04',
    html: `Paper accepted at Interspeech 2026: ${arxiv('2606.06743', 'HybridCodec: Fast Dual-Stream, Semantically Enhanced Neural Audio Codec')}.`,
  },
  {
    date: '2026-06-04',
    html: `Paper accepted at Interspeech 2026: ${arxiv('2606.06740', 'Multilingual Multi-Speaker Unit Vocoders: A Systematic Analysis of Discrete Speech Representations')}.`,
  },
  {
    date: '2026-05-13',
    html: 'Awarded the IndiaAI Graduate Fellowship for my MS.',
  },
  {
    date: '2026-02-25',
    html: 'Started a visiting research internship at MBZUAI, working with Prof. Monojit Choudhury.',
  },
  {
    date: '2025-11-19',
    html: `Paper at the MADASR 2.0 challenge, ASRU 2025: ${arxiv('2511.15418', 'Building Robust and Scalable Multilingual ASR for Indian Languages')}.`,
  },
  {
    date: '2025-05-19',
    html: `Paper accepted at Interspeech 2025: ${arxiv('2506.16127', 'Improved Intelligibility of Dysarthric Speech via Conditional Flow Matching')}.`,
  },
  {
    date: '2023-10-24',
    html: 'Released <a href="https://asr.iitm.ac.in/dataset">SPRING-INX</a>, a multilingual Indian language speech corpus from SPRING Lab, IIT Madras.',
  },
];

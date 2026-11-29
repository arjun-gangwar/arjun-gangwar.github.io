export interface Publication {
  key: string; // BibTeX citation key
  title: string;
  authors: string[]; // 'Arjun Gangwar' is highlighted automatically
  venue: string;
  year: number;
  arxiv?: string; // arXiv ID, e.g. '2310.14654'
  pdf?: string; // direct PDF link (defaults to arXiv PDF when arxiv is set)
  code?: string;
  demo?: string;
}

// Kept in sync with the publication list in resume/main.tex.
export const PUBLICATIONS: Publication[] = [
  {
    key: 'gangwar2026inhc',
    title: 'IN-HC: Building Speech Tokenizer for Indian Languages at Scale',
    authors: ['Arjun Gangwar', 'Umesh S'],
    venue: 'Under review at ARR (Oct 2026)',
    year: 2026,
  },
  {
    key: 'gangwar2026faithful',
    title:
      'Faithful or Flattened? A Framework for Measuring Instrument Preservation in AI-Generated Music',
    authors: ['Arjun Gangwar', 'Atharva Mehta', 'Monojit Choudhury'],
    venue: 'Under review at ARR (Oct 2026)',
    year: 2026,
  },
  {
    key: 'arigala2026pixeltts',
    title: 'Pixel-TTS: Image based Text Rendering for Robust Text-to-Speech',
    authors: ['Adarsh Arigala', 'Arjun Gangwar', 'Umesh S', 'Yova Kementchedjhieva'],
    venue: 'Under review at ARR (Oct 2026)',
    year: 2026,
    arxiv: '2606.14750',
  },
  {
    key: 'arigala2026crosslingualtts',
    title:
      'Cross-Lingual TTS for Indian Languages: A Benchmark and Inference-Time Duration Estimation Strategies',
    authors: ['Adarsh Arigala*', 'Arjun Gangwar*', 'Umesh S'],
    venue: 'Multi-LLL Workshop, AACL 2026',
    year: 2026,
    arxiv: '2610.14826',
  },
  {
    key: 'hamed2026ezarvc',
    title:
      'EZ-Ar-VC: Robust Arabic Voice Anonymization with Cross-Dialectal and Cross-Lingual Generalization',
    authors: [
      'Injy Hamed',
      'Adarsh Arigala',
      'Rufeal Marew',
      'Arjun Gangwar',
      'Atharva Kulkarni',
      'Hanan Aldarmaki',
      'Umesh S',
    ],
    venue: 'Under review at ICASSP 2027',
    year: 2026,
    arxiv: '2611.01268',
  },
  {
    key: 'gangwar2026hybridcodec',
    title: 'HybridCodec: Fast Dual-Stream, Semantically Enhanced Neural Audio Codec',
    authors: ['Arjun Gangwar', 'Umesh S'],
    venue: 'Interspeech 2026',
    year: 2026,
    arxiv: '2606.06743',
  },
  {
    key: 'kothari2026vocoders',
    title:
      'Multilingual Multi-Speaker Unit Vocoders: A Systematic Analysis of Discrete Speech Representations',
    authors: ['Naman Kothari', 'Arjun Gangwar', 'Umesh S'],
    venue: 'Interspeech 2026',
    year: 2026,
    arxiv: '2606.06740',
  },
  {
    key: 'gangwar2025multilingualasr',
    title: 'Building Robust and Scalable Multilingual ASR for Indian Languages',
    authors: ['Arjun Gangwar', 'Kaousheik Jayakumar', 'Umesh S'],
    venue: 'MADASR 2.0 Challenge (ASRU 2025)',
    year: 2025,
    arxiv: '2511.15418',
  },
  {
    key: 'das2025dysarthric',
    title: 'Improved Intelligibility of Dysarthric Speech via Conditional Flow Matching',
    authors: ['Shoutrik Das', 'Nishant Singh', 'Arjun Gangwar', 'Umesh S'],
    venue: 'Interspeech 2025',
    year: 2025,
    arxiv: '2506.16127',
    pdf: 'https://www.isca-archive.org/interspeech_2025/das25b_interspeech.pdf',
  },
  {
    key: 'gangwar2023springinx',
    title:
      'SPRING-INX: A Multilingual Indian Language Speech Corpus by SPRING Lab, IIT Madras',
    authors: [
      'Arjun Gangwar',
      'Umesh S',
      'R. Sarab',
      'A. K. Dubey',
      'G. Divakaran',
      'S. V. Gangashetty',
    ],
    venue: 'arXiv preprint',
    year: 2023,
    arxiv: '2310.14654',
  },
];

export function bibtex(pub: Publication): string {
  const authors = pub.authors.map((a) => a.replace(/\*$/, '')).join(' and ');
  const unpublished = /preprint|review/i.test(pub.venue);
  const lines = unpublished
    ? [
        `@article{${pub.key},`,
        `  title   = {${pub.title}},`,
        `  author  = {${authors}},`,
        pub.arxiv
          ? `  journal = {arXiv preprint arXiv:${pub.arxiv}},`
          : `  note    = {${pub.venue}},`,
        `  year    = {${pub.year}}`,
        `}`,
      ]
    : [
        `@inproceedings{${pub.key},`,
        `  title     = {${pub.title}},`,
        `  author    = {${authors}},`,
        `  booktitle = {${pub.venue}},`,
        `  year      = {${pub.year}}`,
        `}`,
      ];
  return lines.join('\n');
}

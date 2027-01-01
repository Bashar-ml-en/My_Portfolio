export type Publication = {
  id: string
  title: string
  author: string
  type: string
  date: string
  status: string
  summary: string
  reportUrl: string
  pdfUrl: string
  tested: string
  findings: string[]
  figure: { src: string; width: number; height: number; alt: string; caption: string }
  notes: Array<{ title: string; text: string }>
  licences: string
  citation: string
}

// The wording matches the report on Zenodo. Do not change a number, and keep
// "not peer reviewed" and the note about AI assistance.
export const publications: Publication[] = [
  {
    id: 'retrieval-cutoffs',
    title: 'Do Retrieval Cut-offs Travel? Evidence Loss When Settings Are Reused Across Datasets',
    author: 'Bashar Ibrahem Ahmed Hagag, independent researcher.',
    type: 'Research report',
    date: '1 January 2027',
    status: 'Not peer reviewed.',
    summary:
      'Can the setting that decides how much text a question-answering system keeps be reused on new data? In a pilot with three public datasets, 33 of 90 reused settings clearly lost evidence. Paper, code and results are open.',
    reportUrl: 'https://doi.org/10.5281/zenodo.25842493',
    pdfUrl: 'https://zenodo.org/records/25842493/files/report.pdf',
    tested:
      'I tuned five cut-off rules on one dataset and used them on another, with three public datasets and three scoring methods. I measured how often all the needed evidence was kept, compared with a setting tuned on the new dataset.',
    findings: [
      '33 of 90 reused settings clearly lost evidence. The largest loss was 68 points, and every loss above 12 points involved the news dataset.',
      'In three clear losses that I checked afterwards, re-tuning on 10 usable, labelled questions brought average evidence survival back to about 90%, but in 5% of samples it was about 75% or lower.',
      'A second experiment compared adaptive rules with a simple top-k rule at the same amount of text. It was inconclusive, and the report says why.',
    ],
    figure: {
      src: '/publications/reused-cutoffs.svg',
      width: 760,
      height: 410,
      alt: 'Dot chart of 90 reused settings in six dataset pairs. 33 are clear losses, and the largest losses involve the news dataset.',
      caption:
        '33 of 90 reused settings clearly lost evidence. Each dot is one rule with one scorer; further left means more evidence lost.',
    },
    notes: [
      {
        title: 'What to do with it',
        text: 'Before you reuse a cut-off, check it on labelled questions from the new collection.',
      },
      {
        title: 'Limits',
        text: 'The study counts only questions whose evidence the first search found, uses small models, and does not measure the quality of the final answers.',
      },
      {
        title: 'AI assistance',
        text: 'An AI assistant (Claude) helped search the literature, write the code, run the analysis, make the graphs and draft the text.',
      },
    ],
    licences: 'Licences: CC BY 4.0 (text), MIT (code)',
    citation:
      'Hagag, B. I. A. (2027). Do Retrieval Cut-offs Travel? Evidence Loss When Settings Are Reused Across Datasets. Zenodo. https://doi.org/10.5281/zenodo.25842493',
  },
]

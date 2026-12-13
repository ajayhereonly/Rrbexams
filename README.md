# RRB Exams

A standalone RRB NTPC practice website, kept separate from the existing `Testss` repository.

## Live website
https://rrbexams.vercel.app

## Question bank
The three supplied English response-sheet PDFs were converted into JSON Lines datasets:

| Source | Shift range in source | Extracted questions |
|---|---:|---:|
| Part 1 | 01–18 | 1,718 |
| Part 2 | 19–36 | 1,748 |
| Part 3 | 37–53 | 1,572 |
| **Total** | **53 listed shifts** | **5,038** |

The datasets are in `data/part1.jsonl`, `data/part2.jsonl`, and `data/part3.jsonl`. Each line is one question with four options, the marked answer, source PDF name, and source page.

## CBT practice
- Select Part 1, Part 2, or Part 3.
- Choose 25, 50, 100, or all questions from the selected part.
- Questions are shuffled for each attempt.
- 90-minute timer, question palette, answer selection, and submit action.
- Scoring: +1 for correct, −1/3 for incorrect, 0 for unattempted.

## Data limitations
The source PDFs were estimated to contain 5,340 questions. 5,038 text-based questions were extracted; 302 image-only, diagram-based, or otherwise unparsed questions are not in the editable bank. The extracted records have four options and an answer key, but have not been manually verified question by question. Some extracted text may retain artifacts from PDF layout. Use the original source PDFs to verify any important question or answer. The source PDFs themselves are not hosted as public downloads by this site.

## Scope
RRB NTPC content is available. RRB Group D and RRB ALP sections are placeholders for future datasets. The practice-by-subject cards are informational; the current test picker filters by PDF part, not subject.

This is an independent exam-preparation resource and is not affiliated with Railway Recruitment Boards.


## Subject-wise practice update (13 Dec 2026)
- Added three subject sections: Mathematics, Reasoning, and General Awareness (including General Science).
- Custom Test Builder supports 10, 20, 30, 40, 50, 60, 70, 80, 90, or all questions, drawing from all three available parts.
- Added wrong-answer review with the source answer key and source PDF page reference.
- Added a 10-question drill generator for supported quantitative question patterns. Other question types are not given fabricated drill variants.
- Subject labels are assigned by question-text classification and should be treated as provisional; ambiguous items need manual review.
- The PDFs contain marked correct options but no worked explanations. The review page states this instead of presenting an unverified explanation.

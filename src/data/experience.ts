import type { TimelineEntry } from './types';

// Newest first.
export const experience: TimelineEntry[] = [
    {
        id: 'deepmechanix-ai-engineer',
        title: 'AI Engineer, Document Intelligence',
        organization: 'DeepMechanix',
        period: 'May 2026 - Present',
        highlights: [
            'Built the evaluation harness that governs the production pipeline: gold datasets, regression gating, and per-run cost and latency tracing, used to validate every change before release.',
            'Designed multi-document RAG with per-field provenance and confidence gating.',
            'Designed a multi-stage multimodal extraction system using page-level classification, field-specialist LLM extractors, and vision-language models for CAD drawings.',
        ],
    },
    {
        id: 'ibm-research-intern',
        title: 'AI Research Intern',
        organization: 'IBM Research Labs India',
        period: 'May 2025 - July 2025',
        logo: 'ibm',
        highlights: [
            'Designed and implemented an agentic RAG pipeline using a generate-then-retrieve approach with BM25 and FAISS retrievers to improve multi-hop question answering and reasoning.',
            'Achieved consistent performance gains over baseline (ReAct) across datasets like HotpotQA, FEVER, and Z/OS, with improvements in F1, ROUGE, precision, and recall.',
            'Integrated knowledge-ingested models, along with grading and re-ranking modules, to enhance retrieval relevance and output accuracy.',
        ],
    },
    {
        id: 'ibm-research-extern',
        title: 'AI Research Extern',
        organization: 'IBM Research Labs India',
        period: 'May 2024 - July 2024',
        logo: 'ibm',
        highlights: [
            'Worked on the problem of bias and stereotype detection using a multi-task learning framework.',
            'Experimented with different encoder models and LLMs in single-task and multi-task setups using the StereoSet and ToxicBias datasets.',
            'Achieved up to 13.9% F1 improvement in bias detection by integrating stereotype detection into bias tasks.',
        ],
    },
];

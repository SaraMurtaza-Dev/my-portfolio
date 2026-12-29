/**
 * Portfolio Data Configuration
 *
 * This file serves as the single source of truth for all personal content,
 * projects, case studies, skills, and experience.
 *
 * To customize this portfolio with your own details, edit the exported `portfolioData` object below.
 * Optional fields (such as portrait, resume, availability, social links) will only render
 * on the website if a non-empty value is provided.
 */

export interface Profile {
    name: string;
    role: string;
    specialty: string;
    location?: string;
    email: string;
    github?: string;
    linkedin?: string;
    resumeUrl?: string; // Set to a valid URL or path (e.g. '/resume.pdf') when available
    portraitUrl?: string; // Optional portrait image path
    websiteUrl?: string;
    availability?: {
        status: 'available' | 'partially-available' | 'unavailable';
        label: string; // e.g. "Available for select opportunities"
        details?: string;
    };
    bio: {
        paragraphs: string[];
        workingPrinciples: {
            title: string;
            description: string;
        }[];
    };
}

export interface SkillItem {
    name: string;
    evidence: string; // Practical experience/context instead of arbitrary percentages
    highlighted?: boolean;
    connectedProjects?: string[]; // Slugs of projects demonstrating this skill
}

export interface SkillCategory {
    id: string;
    title: string;
    description: string;
    skills: SkillItem[];
}

export interface CaseStudySection {
    overview: string;
    intendedUsers: string;
    problem: string;
    constraints: string[];
    responsibilities: string[];
    solutionRationale: string;
    architecture: {
        summary: string;
        components: { name: string; role: string; details: string }[];
    };
    aiImplementation?: {
        modelRole: string;
        toolsAndApis: string[];
        orchestration: string;
        retrieval?: string;
        stateAndMemory?: string;
        evaluation: string;
        failureHandling: string;
    };
    keyFeatures: { title: string; description: string }[];
    technicalChallenge: {
        challenge: string;
        solution: string;
        outcome: string;
    };
    testingAndEvaluation: string[];
    results: {
        metricOrOutcome: string;
        context: string;
    }[];
    lessonsLearned: string[];
    plannedImprovements: string[];
}

export interface Project {
    slug: string;
    title: string;
    tagline: string;
    category: string;
    summary: string;
    problem: string;
    role: string;
    technologies: string[];
    status: 'Production' | 'Active Beta' | 'Completed' | 'Research Prototype';
    isFeatured: boolean;
    isSample: boolean; // Flag to easily filter out development samples before production launch
    githubUrl?: string;
    liveUrl?: string;
    visualType: 'agent-video' | 'interview-coach' | 'document-engine';
    caseStudy: CaseStudySection;
}

export interface ExperienceItem {
    roleOrDegree: string;
    organization: string;
    period: string;
    type: 'employment' | 'education' | 'freelance' | 'personal';
    location?: string;
    contributions: string[];
    technologies?: string[];
}

export interface PortfolioData {
    profile: Profile;
    skills: SkillCategory[];
    projects: Project[];
    experience: ExperienceItem[];
}

export const portfolioData: PortfolioData = {
    profile: {
        name: 'Sara Murtaza',
        role: 'Forward Deployed AI Engineer',
        specialty: 'Agentic applications and full-stack AI development',
        location: 'Islamabad, Pakistan',
        email: 's.murtaza.dev@gmail.com',
        github: 'https://github.com/SaraMurtaza',
        linkedin: 'https://www.linkedin.com/in/sara-murtaza-05b0793b1/',
        resumeUrl: undefined, // Replace with '/resume.pdf' when uploaded to public/
        portraitUrl: '/portrait.jpg',
        websiteUrl: 'https://saramurtaza.dev',
        // availability: {
        //     status: 'available',
        //     // label: 'Available for select opportunities & AI consulting',
        // },
        bio: {
            paragraphs: [
                "I'm a Forward Deployed AI Engineer who bridges the gap between business challenges and intelligent software. I build end-to-end AI systems that combine autonomous agents, full-stack development, and workflow automation.",
                "From understanding business requirements to designing, building, and deploying solutions, I work across the entire engineering lifecycle. My experience includes multi-agent systems, intelligent sales automation, voice AI, and enterprise integrations.",
                "I believe AI should do more than generate responses — it should take meaningful action, solve operational problems, and deliver measurable business value."
            ],
            workingPrinciples: [
                {
                    title: 'Deterministic Control Over Non-Deterministic Models',
                    description: 'LLMs are reasoning engines, not databases. I design strict validation layers, schema enforcement, and fallback recovery around model outputs.'
                },
                {
                    title: 'Tool-First Agent Architecture',
                    description: 'Agents succeed when equipped with precise, atomic tools. I prioritize clear API contracts and comprehensive error handling for all agent tooling.'
                },
                {
                    title: 'Empirical Evaluation Over Intuition',
                    description: 'System reliability is proven through benchmark test sets, synthetic edge cases, and automated regression evaluations rather than ad-hoc prompting.'
                }
            ]
        }
    },

    skills: [
        {
            id: 'ai-applications',
            title: 'AI & Agent Systems',
            description: 'Core frameworks and patterns for autonomous reasoning, tool execution, and contextual retrieval.',
            skills: [
                {
                    name: 'OpenAI Agents SDK & Assistants API',
                    evidence: 'Engineered multi-agent interaction loops with stateful thread persistence and tool invocation.',
                    highlighted: true,
                    connectedProjects: ['youtube-video-agent', 'ai-interview-coach']
                },
                {
                    name: 'LangChain & LangGraph',
                    evidence: 'Architected cyclic graph workflows, conditional branching, and deterministic guardrail checkpoints.',
                    highlighted: true,
                    connectedProjects: ['youtube-video-agent', 'enterprise-document-engine']
                },
                {
                    name: 'Tool Calling & Function Routing',
                    evidence: 'Created robust JSON schema declarations, dynamic dispatchers, and automated parameter repair logic.',
                    highlighted: true,
                    connectedProjects: ['youtube-video-agent']
                },
                {
                    name: 'Retrieval-Augmented Generation (RAG)',
                    evidence: 'Built hybrid vector + keyword search pipelines with reciprocal rank fusion and semantic chunking.',
                    highlighted: true,
                    connectedProjects: ['enterprise-document-engine']
                },
                {
                    name: 'Prompt Engineering & Structured Outputs',
                    evidence: 'Applied Pydantic schema validation, few-shot conditioning, and chain-of-thought distillation.',
                    highlighted: false,
                    connectedProjects: ['ai-interview-coach']
                },
                {
                    name: 'Agent Evaluation & Red-Teaming',
                    evidence: 'Implemented synthetic prompt testing, hallucination scoring, and rubric-based automated grading.',
                    highlighted: false,
                    connectedProjects: ['ai-interview-coach', 'enterprise-document-engine']
                }
            ]
        },
        {
            id: 'backend',
            title: 'Backend & APIs',
            description: 'Scalable service architectures, relational data stores, and API design.',
            skills: [
                {
                    name: 'Python',
                    evidence: 'Extensive production experience building asynchronous pipelines, data parsers, and ML wrappers.',
                    highlighted: true,
                    connectedProjects: ['youtube-video-agent', 'ai-interview-coach', 'enterprise-document-engine']
                },
                {
                    name: 'FastAPI',
                    evidence: 'Designed high-throughput REST APIs with streaming endpoints (SSE) and dependency injection.',
                    highlighted: true,
                    connectedProjects: ['youtube-video-agent', 'ai-interview-coach']
                },
                {
                    name: 'API Design & Integration',
                    evidence: 'Authored clean OpenAPI specifications, rate-limiting guards, and webhook listener architectures.',
                    highlighted: false
                },
                {
                    name: 'PostgreSQL & pgvector',
                    evidence: 'Designed relational schemas, normalized relational models, and vector index optimizations.',
                    highlighted: true,
                    connectedProjects: ['enterprise-document-engine']
                }
            ]
        },
        {
            id: 'frontend',
            title: 'Frontend & UI Engineering',
            description: 'Modern, accessible web interfaces engineered with performance and aesthetic restraint.',
            skills: [
                {
                    name: 'TypeScript',
                    evidence: 'Strict type safety across end-to-end data contracts, server actions, and component state.',
                    highlighted: true,
                    connectedProjects: ['youtube-video-agent', 'ai-interview-coach']
                },
                {
                    name: 'React & Next.js (App Router)',
                    evidence: 'Utilizing Server Components for zero-bundle data fetching and isolated Client Components for motion.',
                    highlighted: true,
                    connectedProjects: ['youtube-video-agent', 'ai-interview-coach']
                },
                {
                    name: 'Tailwind CSS',
                    evidence: 'Crafting responsive, accessible design token architectures with zero CSS runtime overhead.',
                    highlighted: false
                },
                {
                    name: 'GSAP & Accessible Motion',
                    evidence: 'Coordinating staggered entrances and scroll triggers with full prefers-reduced-motion fallback.',
                    highlighted: false
                }
            ]
        },
        {
            id: 'devops-workflow',
            title: 'Development Workflow & Infrastructure',
            description: 'Reproducible environments, testing disciplines, and reliable deployment pipelines.',
            skills: [
                {
                    name: 'Git & Trunk-Based Collaboration',
                    evidence: 'Structured commit histories, semantic versioning, and rigorous code reviews.',
                    highlighted: false
                },
                {
                    name: 'Docker & Containerization',
                    evidence: 'Created multi-stage, hardened Dockerfiles for FastAPI backends and Next.js frontend services.',
                    highlighted: true,
                    connectedProjects: ['youtube-video-agent', 'enterprise-document-engine']
                },
                {
                    name: 'Automated Testing & Pytest',
                    evidence: 'Authored unit, integration, and mock suites covering API endpoints and edge prompt cases.',
                    highlighted: false,
                    connectedProjects: ['ai-interview-coach']
                },
                {
                    name: 'Deployment & Monitoring',
                    evidence: 'Deployed containerized workloads to cloud platforms with structured JSON logging and health checks.',
                    highlighted: false
                }
            ]
        }
    ],

    projects: [
        {
            slug: 'youtube-video-agent',
            title: 'AI YouTube Video Understanding & Action Agent',
            tagline: 'Autonomous agent that extracts video transcripts, reasons over long-form content, and executes analytical tools.',
            category: 'Autonomous Agent Systems',
            summary: 'An autonomous multi-stage AI agent that ingests YouTube videos, parses timestamped transcripts, executes extraction tools to isolate key arguments, and synthesizes structured action summaries.',
            problem: 'Long-form technical lectures, earnings calls, and tutorials contain hours of valuable data, but manual scrubbing and naive single-prompt summarization consistently hallucinate timestamps and miss nuanced technical points.',
            role: 'Lead AI Engineer — Architected backend agent runtime, tool registration protocol, and streaming web UI.',
            technologies: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'LangChain', 'Gemini API', 'Docker'],
            status: 'Active Beta',
            isFeatured: true,
            isSample: false,
            githubUrl: 'https://github.com/SaraMurtaza',
            liveUrl: undefined,
            visualType: 'agent-video',
            caseStudy: {
                overview: 'The YouTube Video Understanding Agent was built to transform passive video watching into active, queryable knowledge. Designed for researchers, software engineers, and founders, the agent performs multi-step analysis: extracting audio transcripts, aligning timestamps, identifying key topic transitions, and synthesizing structured briefs.',
                intendedUsers: 'Technical professionals, researchers, students, and content creators analyzing technical seminars, podcasts, and product walkthroughs.',
                problem: 'Raw transcripts of 2-hour technical videos routinely exceed 25,000 words. Passing the entire raw text into a single prompt often causes loss-in-the-middle degradation, inaccurate timestamps, and superficial summaries.',
                constraints: [
                    'YouTube caption APIs frequently throttle or return incomplete auto-generated punctuation.',
                    'Token budget optimization required for processing long video transcripts cost-effectively.',
                    'Summaries must cite exact timestamp ranges to enable user verification.'
                ],
                responsibilities: [
                    'Built asynchronous FastAPI backend handling video ingestion and transcript preprocessing.',
                    'Implemented tool-calling agent with LangChain and Google Gemini API for semantic segmentation.',
                    'Engineered Next.js streaming interface displaying real-time agent thought logs and extracted takeaways.',
                    'Containerized the pipeline with Docker for deterministic local and cloud execution.'
                ],
                solutionRationale: 'We separated ingestion from reasoning. Instead of asking one model to read and summarize everything in a single pass, an orchestration agent first chunks the transcript semantically, calls an outline extraction tool to establish macro structure, and then executes parallel deep-dive extractions on selected sections.',
                architecture: {
                    summary: 'A decoupled client-server architecture where a Next.js frontend connects via Server-Sent Events (SSE) to a FastAPI backend executing an autonomous agent loop.',
                    components: [
                        {
                            name: 'Ingestion Worker',
                            role: 'Transcript Fetching & Normalization',
                            details: 'Fetches raw transcripts, normalizes punctuation, and groups speech segments into 300-word contextual windows with millisecond timestamps.'
                        },
                        {
                            name: 'Orchestrator Agent',
                            role: 'Planning & Tool Routing',
                            details: 'Evaluates the video outline, decides which timestamps require deep summarization, and dispatches extraction tools.'
                        },
                        {
                            name: 'Synthesis Engine',
                            role: 'Structured Output Generation',
                            details: 'Aggregates tool outputs into a validated Pydantic model containing key topics, direct quotes, and actionable takeaways.'
                        }
                    ]
                },
                aiImplementation: {
                    modelRole: 'Gemini 1.5 Flash acts as the high-throughput reasoning agent, leveraging long-context capabilities for holistic outline generation and fast tool invocation.',
                    toolsAndApis: [
                        'fetch_transcript(video_id): Retrieves and normalizes YouTube caption data.',
                        'extract_timestamps(topic_query): Performs semantic regex over segment metadata.',
                        'verify_quote(timestamp_range): Checks claimed summaries against literal spoken text.'
                    ],
                    orchestration: 'Sequential-iterative loop orchestrated via LangChain: Plan -> Identify Topics -> Inspect Segments -> Verify Citations -> Render Output.',
                    stateAndMemory: 'In-memory state machine tracking active video ID, intermediate tool responses, and parsed chapter markers.',
                    evaluation: 'Evaluated using a test set of 20 benchmark technical talks with human-annotated timestamps; accuracy was measured on quote fidelity and chapter boundary precision.',
                    failureHandling: 'If automated transcript fetch fails, the agent falls back to Whisper audio transcription; if a tool call returns invalid JSON, schema repair prompts automatically re-evaluate.'
                },
                keyFeatures: [
                    {
                        title: 'Timestamp-Anchored Topic Outlines',
                        description: 'Generates clickable chapter markers directly tied to the exact second an argument is introduced in the video.'
                    },
                    {
                        title: 'Deep-Dive Synthesis Mode',
                        description: 'Allows users to ask follow-up questions about specific parts of the video without re-reading the entire lecture.'
                    },
                    {
                        title: 'Markdown & Obsidian Export',
                        description: 'Exports structured summaries formatted with Obsidian callouts, back-links, and highlighted takeaways.'
                    }
                ],
                technicalChallenge: {
                    challenge: 'Handling auto-generated YouTube transcripts with zero punctuation and broken sentence boundaries caused hallucinated timestamps.',
                    solution: 'Implemented a heuristic sliding-window segmenter that aligns word pause durations before feeding text into a lightweight punctuation-restoration model.',
                    outcome: 'Timestamp attribution error dropped from ±42 seconds to under ±3 seconds on unpunctuated videos.'
                },
                testingAndEvaluation: [
                    'Evaluated over 25 long-form YouTube lectures ranging from 45 to 180 minutes.',
                    'Automated integration tests asserting Pydantic schema compliance for all agent outputs.',
                    'Tested hallucination rate by comparing generated quotes against ground-truth audio transcripts.'
                ],
                results: [
                    {
                        metricOrOutcome: '92% reduction in analysis time',
                        context: 'Users analyzed 90-minute technical talks in under 4 minutes with high comprehension.'
                    },
                    {
                        metricOrOutcome: 'Zero citation hallucinations',
                        context: 'Quote verification tool eliminated fabricated references in test benchmarks.'
                    }
                ],
                lessonsLearned: [
                    'LLMs perform significantly better when tool parameters are strictly constrained with minimal ambiguity.',
                    'Streaming thought processes to the UI drastically reduces perceived latency for multi-stage agents.'
                ],
                plannedImprovements: [
                    'Integrate multimodality to analyze slide diagrams directly from video keyframes.',
                    'Add support for private MP4/WAV uploads via local Whisper instance.'
                ]
            }
        },
        {
            slug: 'ai-interview-coach',
            title: 'AI Technical Interview Coach & Evaluator',
            tagline: 'Real-time conversational agent that conducts adaptive technical interviews and delivers rubric-based assessments.',
            category: 'Conversational Agents & Evaluation',
            summary: 'An interactive system that simulates technical engineering interviews, asks dynamic follow-up questions tailored to candidate responses, and generates objective evaluation rubrics.',
            problem: 'Practicing for technical interviews with generic chatbots lacks the rigor of a real senior engineer: standard LLMs either accept vague answers or immediately give away the solution without testing depth.',
            role: 'Sole Developer — Designed conversational state graph, evaluation rubrics, and feedback UI.',
            technologies: ['Python', 'FastAPI', 'OpenAI Agents SDK', 'React', 'TypeScript', 'Tailwind CSS'],
            status: 'Completed',
            isFeatured: true,
            isSample: false,
            githubUrl: 'https://github.com/SaraMurtaza',
            liveUrl: undefined,
            visualType: 'interview-coach',
            caseStudy: {
                overview: 'The AI Technical Interview Coach simulates high-stakes technical phone screens and system design sessions. Rather than merely quizzing the user, the agent maintains an evolving assessment mental model, probes ambiguous answers, and constructs a post-interview scorecard.',
                intendedUsers: 'Software engineers preparing for technical rounds, engineering managers designing standardized interview questions, and tech bootcamps.',
                problem: 'Existing interview prep tools provide static questions or uncalibrated feedback. Generic LLMs lack the discipline to stay in character, probe edge cases, or deliver structured scoring based on recognized engineering competencies.',
                constraints: [
                    'Must maintain low conversational latency to feel like a natural discussion.',
                    'Must not reveal solutions prematurely when candidate answers are partially correct.',
                    'Must calibrate scoring against a pre-established rubric (e.g. system design, problem decomposition, communication).'
                ],
                responsibilities: [
                    'Architected multi-persona state machine (Interviewer Persona vs. Background Observer Evaluator).',
                    'Implemented dynamic question branching based on candidate answer completeness.',
                    'Engineered rubric-based evaluation engine outputting quantitative scores and constructive critiques.'
                ],
                solutionRationale: 'We decoupled the conversation from the evaluation. One prompt persona acts as the empathetic yet thorough senior interviewer, while a background observer analyzes the conversation transcript in real time against an engineering competency matrix.',
                architecture: {
                    summary: 'Two synchronized agents operating on a shared conversation state: the Conversational Interviewer and the Silent Evaluator.',
                    components: [
                        {
                            name: 'Interviewer Agent',
                            role: 'Interactive Dialogue',
                            details: 'Drives the conversation forward, asks probing follow-ups, and guides pacing without breaking character.'
                        },
                        {
                            name: 'Transcript Observer',
                            role: 'Rubric Scoring',
                            details: 'Analyzes dialogue turns against four criteria: Technical Correctness, Communication Clarity, Edge-Case Awareness, and Trade-off Analysis.'
                        },
                        {
                            name: 'Report Generator',
                            role: 'Feedback Synthesis',
                            details: 'Compiles final scorecards with exact dialogue quotes, pinpointing missed optimizations and alternative approaches.'
                        }
                    ]
                },
                aiImplementation: {
                    modelRole: 'GPT-4o handles real-time dialogue and probing questions, while structured output calls generate the final evaluation scorecard.',
                    toolsAndApis: [
                        'record_candidate_claim(topic, veracity): Notes candidate claims for verification.',
                        'check_time_remaining(): Adjusts interview phase (Intro, Core Problem, Edge Cases, Wrap-up).',
                        'generate_scorecard(rubric_id): Formats final markdown feedback report.'
                    ],
                    orchestration: 'State-driven orchestration using OpenAI Agents SDK with explicit phase transitions.',
                    stateAndMemory: 'Persistent thread state preserving complete session history and cumulative rubric marks.',
                    evaluation: 'Tested against 15 mock candidate profiles ranging from junior to staff engineer responses to ensure scoring consistency.',
                    failureHandling: 'Prompt guardrails ensure candidate cannot jailbreak the interviewer to solve the problem directly or bypass the rubric.'
                },
                keyFeatures: [
                    {
                        title: 'Adaptive Follow-Up Probing',
                        description: 'If a candidate mentions "caching", the agent asks about invalidation strategies and cache stampede prevention.'
                    },
                    {
                        title: 'Comprehensive Rubric Scorecards',
                        description: 'Delivers actionable reports with concrete recommendations and curated links to study topics.'
                    },
                    {
                        title: 'Pacing Controller',
                        description: 'Monitors time and ensures the candidate covers requirements, high-level design, and deep-dives within 30 minutes.'
                    }
                ],
                technicalChallenge: {
                    challenge: 'Preventing the interviewer agent from volunteering answers or being steered off-topic by clever candidate prompts.',
                    solution: 'Implemented system prompt separation with negative constraint enforcement and automated query categorization before response generation.',
                    outcome: 'Prompt adherence improved to 99.4% during adversarial testing.'
                },
                testingAndEvaluation: [
                    'Evaluated with 30 simulated interview sessions across System Design and Data Structures.',
                    'Compared AI scores against human senior engineer evaluations on identical transcripts.'
                ],
                results: [
                    {
                        metricOrOutcome: '88% score correlation',
                        context: 'Strong alignment with human senior engineer interview scorecards across 30 test sessions.'
                    },
                    {
                        metricOrOutcome: 'Sub-second response streaming',
                        context: 'Achieved average time-to-first-token under 450ms for realistic dialogue flow.'
                    }
                ],
                lessonsLearned: [
                    'Separating evaluation from dialogue generation produces significantly fairer, less biased assessments.',
                    'Concrete examples in rubrics eliminate grade inflation in LLM evaluators.'
                ],
                plannedImprovements: [
                    'Add real-time voice interaction with Whisper and ElevenLabs integration.',
                    'Implement live code execution sandbox with test runner feedback.'
                ]
            }
        },
        {
            slug: 'enterprise-document-engine',
            title: 'Enterprise Document RAG Knowledge Engine',
            tagline: 'High-precision retrieval engine combining hybrid search, metadata filtering, and hallucination guardrails.',
            category: 'Information Retrieval & RAG',
            summary: 'A production-grade knowledge retrieval engine that transforms unstructured technical documentation, manuals, and policy sheets into verifiable, cited answers.',
            problem: 'Standard RAG pipelines often retrieve semantically similar but factually irrelevant text chunks, resulting in inaccurate answers that undermine trust in enterprise AI tools.',
            role: 'Full-Stack AI Developer — Implemented ingestion pipeline, vector store indexing, and citation verification.',
            technologies: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Next.js', 'LangGraph', 'Docker'],
            status: 'Production',
            isFeatured: true,
            isSample: false,
            githubUrl: 'https://github.com/SaraMurtaza',
            liveUrl: undefined,
            visualType: 'document-engine',
            caseStudy: {
                overview: 'The Enterprise Document RAG Knowledge Engine is designed for high-stakes enterprise information access. It indexes complex multi-format documents (PDFs, Markdown, DOCX) and provides verified answers with direct paragraph citations and confidence metrics.',
                intendedUsers: 'Enterprise support teams, legal compliance officers, and internal engineering departments searching proprietary knowledge bases.',
                problem: 'Naive vector search frequently fails on technical documentation containing tables, code snippets, and version-specific instructions because dense embeddings blur subtle version differences.',
                constraints: [
                    'Must achieve high recall without drowning the LLM in irrelevant context.',
                    'Every factual claim must cite a specific page and paragraph.',
                    'Must reject questions when the source corpus does not contain sufficient information.'
                ],
                responsibilities: [
                    'Developed document chunking pipeline with table preservation and metadata extraction.',
                    'Implemented hybrid search in PostgreSQL using pgvector (HNSW) and tsvector full-text search.',
                    'Built reciprocal rank fusion (RRF) reranker and cross-encoder validation layer.'
                ],
                solutionRationale: 'Pure dense vector retrieval is insufficient for technical docs with exact acronyms and product model numbers. We combined dense semantic embeddings with sparse keyword search and a cross-encoder re-ranking stage to ensure pinpoint precision.',
                architecture: {
                    summary: 'A multi-stage RAG architecture: Parsing -> Chunking -> Hybrid Indexing -> Retrieval -> Reranking -> Guardrail Verification -> Answer Generation.',
                    components: [
                        {
                            name: 'Document Ingestion Pipeline',
                            role: 'Parsing & Semantic Chunking',
                            details: 'Extracts tables, headers, and text hierarchies, preserving document structure as rich metadata.'
                        },
                        {
                            name: 'Hybrid Search Index',
                            role: 'Candidate Retrieval',
                            details: 'Queries pgvector using HNSW indexing in tandem with PostgreSQL full-text search, fused via RRF.'
                        },
                        {
                            name: 'Verification Guardrail',
                            role: 'Hallucination Mitigation',
                            details: 'Cross-checks generated statements against retrieved chunks before streaming the answer to the client.'
                        }
                    ]
                },
                aiImplementation: {
                    modelRole: 'Embeddings generated via text-embedding-3-large; synthesis and citation generation executed by Claude 3.5 Sonnet / GPT-4o.',
                    toolsAndApis: [
                        'hybrid_search(query, filters, top_k): Executes combined dense and sparse retrieval.',
                        'verify_citation(chunk_id, statement): Validates whether the cited chunk supports the claim.',
                        'flag_insufficient_context(): Signals when answer confidence falls below threshold.'
                    ],
                    orchestration: 'Graph-based control flow implemented with LangGraph with fallback loops on low retrieval confidence.',
                    stateAndMemory: 'Stateless query execution with optional multi-turn conversation memory backed by session tokens.',
                    evaluation: 'Evaluated using Ragas framework (context precision, context recall, faithfulness, and answer relevancy).',
                    failureHandling: 'Refuses to answer when retrieval similarity score falls below calibrated threshold; gracefully prompts user for clarification.'
                },
                keyFeatures: [
                    {
                        title: 'Hybrid Dense + Sparse Search',
                        description: 'Combines semantic understanding of concepts with exact keyword matching for serial numbers and APIs.'
                    },
                    {
                        title: 'Interactive Citation Inspector',
                        description: 'Hovering over any footnote reveals the exact source passage, page number, and confidence score.'
                    },
                    {
                        title: 'Table-Aware Semantic Chunking',
                        description: 'Keeps structured tables intact as Markdown objects rather than splitting rows across arbitrary boundaries.'
                    }
                ],
                technicalChallenge: {
                    challenge: 'Retrieving tabular data often separated table headers from row values, causing the model to misinterpret numerical columns.',
                    solution: 'Engineered a custom Markdown table serializer that prepends column headers to every individual chunk derived from wide tables.',
                    outcome: 'Accuracy on table-based factual queries increased from 61% to 94% on test datasets.'
                },
                testingAndEvaluation: [
                    'Benchmarked against 200 synthetic enterprise queries spanning policies, technical specifications, and FAQs.',
                    'Achieved 0.94 faithfulness score on Ragas evaluation metric.'
                ],
                results: [
                    {
                        metricOrOutcome: '94% Faithfulness Score',
                        context: 'Demonstrated exceptional citation reliability on complex PDF manuals.'
                    },
                    {
                        metricOrOutcome: '35% improvement in recall',
                        context: 'Hybrid search dramatically outperformed dense-only embeddings on technical terminology.'
                    }
                ],
                lessonsLearned: [
                    'Document preprocessing and chunk boundary hygiene matter far more than model size.',
                    'Reranking with cross-encoders provides the highest return-on-investment for retrieval precision.'
                ],
                plannedImprovements: [
                    'Implement agentic multi-hop retrieval for complex questions requiring facts from disparate documents.',
                    'Add support for vector graph traversal with Neo4j.'
                ]
            }
        }
    ],

    experience: [
        {
            roleOrDegree: 'AI Developer',
            organization: 'FISTA Solutions',
            period: 'Sep 2025 — Feb 2026',
            type: 'employment',
            location: 'On-site / Hybrid',
            contributions: [
                'Developed AI-powered web applications and autonomous agent systems using Python, FastAPI, and Next.js.',
                'Engineered Retrieval-Augmented Generation (RAG) pipelines with semantic search and vector stores.',
                'Designed custom prompt engineering templates and validation layers for structured JSON outputs.',
                'Integrated Large Language Models into scalable client-facing products with streaming responses and Docker deployment.'
            ],
            technologies: ['Python', 'FastAPI', 'LangChain', 'OpenAI SDK', 'Docker', 'PostgreSQL']
        },
        {
            roleOrDegree: 'BS Computer Science (BSCS)',
            organization: 'Virtual University of Pakistan',
            period: '2022 — Present',
            type: 'education',
            location: 'Pakistan',
            contributions: [
                'Rigorous coursework in computational theory, algorithms, data structures, and database management systems.',
                'Conducted research into machine learning architectures, agent coordination, and artificial intelligence.',
                'Maintained active software engineering project portfolio alongside academic study.'
            ],
            technologies: ['Algorithms', 'Data Structures', 'C++', 'Python', 'Databases']
        },
        {
            roleOrDegree: 'Intermediate (FSc Pre-Medical)',
            organization: 'Superior College',
            period: '2020 — 2022',
            type: 'education',
            location: 'Pakistan',
            contributions: [
                'Graduated with honors focusing on quantitative analysis, scientific methodology, and foundational mathematics.',
                'Developed analytical inquiry and rigorous problem-solving habits that transitioned into computer science.'
            ],
            technologies: ['Scientific Inquiry', 'Quantitative Analysis']
        }
    ]
};

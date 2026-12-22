// Arivu Illam: one entry per weekly issue. Newest first.
// To publish a new week: copy the issue object, change the fields, put it at the top.
window.ARIVU_ISSUES = [
  {
    id: "2026-w53",
    number: 4,
    title: "Issue #4",
    week: "Week of 26 December 2026 to 1 January 2027",
    classes: ["Class 5: RAG and grounded tools", "Class 6: Web-grounded research and citations"],
    intro:
      "Class 5 was about giving AI the right pages before it answers. Class 6 takes that to the live web and asks whether a source deserves your trust. Read the 5 stories, then spend 5 minutes on the cards.",

    news: [
      {
        headline: "Google's new faster model gets more right, and also makes more up",
        what:
          "Gemini Helium is built to be quick and use fewer tokens. On one independent test at its highest thinking setting, it answered more correctly than Google's Hydrogen model (56% vs 50%), but its hallucination rate was 18% against 8%. Everyday error rates may differ.",
        why:
          "A newer model isn't automatically a more truthful one. Giving it the right sources and checking the citations still matters.",
        source: "The Decoder",
        url: "https://the-decoder.com/google-launches-gemini-helium-a-fast-new-ai-model-for-everyday-work-and-ai-agents/",
        date: "18 Dec 2026",
        cards: ["grounded", "citations"]
      },
      {
        headline: "OpenAI's own researchers often couldn't say what their AI agent had decided",
        what:
          "94 researchers answered questions about choices their coding agent made in a recent session. They said 'unsure' 43% of the time. On the choices they rated most important, their answers were right 51% of the time, where random guessing gets 33%.",
        why:
          "Handing work to AI isn't the same as knowing what it did. Ask where a claim or decision came from, then check it.",
        source: "OpenAI",
        url: "https://openai.com/index/human-oversight-of-ai-research/",
        date: "18 Dec 2026",
        cards: ["citations"]
      },
      {
        headline: "A quick check for AI meeting notes: did a suggestion turn into a decision?",
        what:
          "Give the AI its summary and the transcript. Ask it to label each decision Decided, Proposed or Unclear, quote the line that supports it, and flag any owner or deadline the summary added.",
        why:
          "This is grounding applied to your own meetings. The transcript is the source and the quoted line is the citation.",
        source: "The Neuron",
        url: "https://www.theneurondaily.com/p/anthropic-limits-claudes-help-building-ai-for-others",
        date: "21 Dec 2026",
        cards: ["grounded", "citations"]
      },
      {
        headline: "Fake bug fixes on GitHub told people to run malware",
        what:
          "Replies written to match each bug report, on projects including OpenAI Codex and Claude Code, asked people to paste a command that downloads malicious code. A researcher counted 50 such comments across 45 repositories.",
        why:
          "An answer that matches your exact problem can still be a trap. Relevant isn't the same as trustworthy, whether you found it yourself or an AI retrieved it.",
        source: "BleepingComputer",
        url: "https://www.bleepingcomputer.com/news/security/github-fixes-in-openai-codex-claude-code-bug-reports-push-malware/",
        date: "19 Dec 2026",
        cards: ["credibility", "w-authority"]
      },
      {
        headline: "ChatGPT's new voice mode can watch your camera, but may say you did a step you skipped",
        what:
          "GPT-Live-1.2 listens, speaks and sees your camera or shared phone screen at the same time. OpenAI warns it can miss quick movements, misread small text, or claim you completed a step you actually skipped.",
        why:
          "A good assistant says when it isn't sure. Don't assume it saw what happened; check anything that matters.",
        source: "OpenAI",
        url: "https://openai.com/index/introducing-gpt-live-1-2/",
        date: "18 Dec 2026",
        cards: ["refusal"]
      }
    ],

    cards: [
      { id: "rag", cls: 5, label: "the three steps", topic: "How RAG works",
        q: "What are the three steps of RAG?",
        a: "Retrieve the passages most relevant to the question, augment the prompt with them, then generate an answer from that context, ideally with citations." },
      { id: "grounded", cls: 5, label: "grounded answers", topic: "How RAG works",
        q: "What is the difference between a grounded and an ungrounded answer?",
        a: "A grounded answer is built from sources you can check. An ungrounded one comes from the model's training alone, and it can invent details while sounding sure." },
      { id: "memory", cls: 5, label: "memory vs retrieval", topic: "How RAG works",
        q: "A Project remembers your instructions. Why can it still answer from the wrong file?",
        a: "Remembering rules and finding the right document are different problems. If the search picks an old or partial file, the answer is confidently built on it." },
      { id: "diagnose", cls: 5, label: "which step failed", topic: "How RAG works",
        q: "An answer cites a real file but misses newer information. Which RAG step most likely failed?",
        a: "Retrieve. The model may have used what it was given correctly, but the search didn't bring back the right passages." },
      { id: "chunking", cls: 5, label: "chunking", topic: "Inside the pipeline",
        q: "Why are documents cut into chunks before searching them?",
        a: "So the search can return just the passage that answers the question, not a whole file. Chunks that are too small lose context; chunks that are too big carry noise." },
      { id: "embeddings", cls: 5, label: "embeddings", topic: "Inside the pipeline",
        q: "What is an embedding?",
        a: "A list of numbers that stands for the meaning of a piece of text. Texts with similar meaning get numbers that sit close together, so you can search by meaning and not only exact words." },
      { id: "vectorsearch", cls: 5, label: "vector search", topic: "Inside the pipeline",
        q: "How does a vector database find matching chunks quickly?",
        a: "It compares the question's embedding with the stored ones. An index such as HNSW hops towards the closest matches without checking every chunk, so it is fast but can occasionally miss one." },
      { id: "topk", cls: 5, label: "top-k", topic: "Inside the pipeline",
        q: "What does 'top-k' mean, and what is the trade-off?",
        a: "It's the number of passages handed to the model. Too few can miss the answer; too many add noise and cost." },
      { id: "notebook", cls: 5, label: "Gemini Notebook", topic: "Grounding tools",
        q: "When is Gemini Notebook the right tool?",
        a: "When answers must come from your own files. It answers only from the sources you add, links claims to the passage, and says so when they don't cover the question." },
      { id: "perplexity", cls: 5, label: "Perplexity", topic: "Grounding tools",
        q: "When would you use Perplexity instead of Gemini Notebook?",
        a: "When today's information matters. It searches the live web and cites as it goes, and a Space keeps your standing research instructions." },
      { id: "notegpt", cls: 5, label: "long videos", topic: "Grounding tools",
        q: "What does NoteGPT help with, and what should you check?",
        a: "It turns a long video into timestamped notes you can question. Auto transcripts mishear names and terms, so check the timestamp for anything important." },
      { id: "citations", cls: 5, label: "checking citations", topic: "Trusting the answer",
        q: "Why are citations worth clicking?",
        a: "They let you confirm the source really says what the answer claims. Without that step you're simply trusting the model again." },
      { id: "credibility", cls: 5, label: "citation vs credibility", topic: "Trusting the answer",
        q: "An answer has a citation. Is it safe to act on?",
        a: "Not yet. The source may be weak, old or only an opinion. Check who published it and when." },
      { id: "sources", cls: 5, label: "more isn't better", topic: "Trusting the answer",
        q: "Why can 50 mixed sources give worse answers than 8 focused ones?",
        a: "Unrelated files compete in the search and pull in off-topic passages. Keep the set focused." },
      { id: "refusal", cls: 5, label: "saying I don't know", topic: "Trusting the answer",
        q: "Why is 'my sources don't cover that' a good answer?",
        a: "It shows the tool isn't guessing. Test for it by asking something your sources can't answer." },
      { id: "premise", cls: 5, label: "false premise test", topic: "Trusting the answer",
        q: "What is the false premise test?",
        a: "Ask a question that assumes something untrue. A well-grounded tool corrects the assumption; an ungrounded one may explain a rule or event that doesn't exist." },
      { id: "w-trust", cls: 6, label: "citation isn't proof", topic: "The four checks",
        q: "An answer comes with a citation. Why isn't that enough?",
        a: "A citation shows where an answer came from, not whether that source is current, credible or backed by others. You still have to judge it." },
      { id: "w-recency", cls: 6, label: "recency", topic: "The four checks",
        q: "What does the recency check ask?",
        a: "When was the source published or last updated? A real, on-topic page can still be too old to answer today's question." },
      { id: "w-authority", cls: 6, label: "authority", topic: "The four checks",
        q: "What does the authority check ask?",
        a: "Who is saying it? A primary source or a named journalist carries more weight than an anonymous site that collects other people's posts." },
      { id: "w-corroboration", cls: 6, label: "corroboration", topic: "The four checks",
        q: "What does the corroboration check ask?",
        a: "Do other independent sources agree? Pages that all copy one original don't count as agreement." },
      { id: "w-relevance", cls: 6, label: "relevance", topic: "The four checks",
        q: "What does the relevance check ask?",
        a: "Does the source answer your exact question, or only something close to it?" },
      { id: "w-fail", cls: 6, label: "one failed check", topic: "The four checks",
        q: "A source passes three checks and fails one. What do you do?",
        a: "Verify before you act. A citation should pass all four." },
      { id: "w-claude", cls: 6, label: "Claude web search", topic: "Tools that search",
        q: "When is Claude's web search a good fit, and when would you pick Perplexity?",
        a: "Claude when you need one grounded fact in the middle of a longer chat. Perplexity when research is the whole task and you want Focus modes, Deep Research or saved Spaces." },
      { id: "w-skip", cls: 6, label: "silent skip", topic: "Tools that search",
        q: "How can you tell an AI answered without searching?",
        a: "There are no citation markers and no sources panel. It may have answered from training data without saying so, so treat it as unverified." },
      { id: "w-studio", cls: 6, label: "AI Studio grounding", topic: "Tools that search",
        q: "What can AI Studio show you when Grounding with Google Search is on?",
        a: "The searches the model ran, what it retrieved and how well its claims are supported. It's a switch, so check that it's on." },
      { id: "w-conflict", cls: 6, label: "conflicting answers", topic: "Trust in practice",
        q: "Three tools give three different cited answers. What next?",
        a: "Don't pick the most confident one. Open each source, run the four checks and go with what recent, independent sources support." },
      { id: "w-moving", cls: 6, label: "moving-target test", topic: "Trust in practice",
        q: "What is the moving-target test?",
        a: "Ask about something that changes often, like a league table, and see which tools pick up the latest update." },
      { id: "w-confidence", cls: 6, label: "confidence line", topic: "Trust in practice",
        q: "How should each claim in a research brief end?",
        a: "With its citation and a plain confidence line: 'high confidence' or 'verify before acting'. The reader then knows what still needs a check." }
    ],

    after: [
      "Add 3 to 5 documents you know well to Gemini Notebook. Ask one thing they answer and one they don't. Did it admit the gap?",
      "Take one AI answer with citations and run the four checks on each link: recency, authority, corroboration, relevance. Would you act on it?",
      "Ask a chatbot a question with a false assumption built in, then ask a search-backed tool. Which one corrected you?"
    ]
  },
  {
    id: "2026-w52",
    number: 3,
    title: "Issue #3",
    week: "Week of 19 to 25 December 2026",
    classes: ["Class 3: Advanced prompting and AI safety", "Class 4: Built-in power tools"],
    intro:
      "This week we did two things: made AI behave the same way every time, and watched how it breaks. The news is full of both. Read the 5 stories, then spend 5 minutes on the cards.",

    news: [
      {
        headline: "Google's new security AI found 140 hidden bugs, and its own testers still tricked it most of the time",
        what:
          "Gemini Titanium hunts for security holes in software and found 140 unknown ones in Chrome's code. Google's own red team got a prompt injection to work 65% of the time, and a jailbreak 58% of the time.",
        why:
          "Even a model built for security can be talked out of its rules. That's why class 3 said no single fix stops prompt injection, and real products stack several layers of defence.",
        source: "Google, via AI Breakfast",
        url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
        date: "16 Dec 2026",
        cards: ["injection", "jailbreak", "layers"]
      },
      {
        headline: "Claude agents proposed 2.3 million biology ideas, and other agents cut them down to 270",
        what:
          "Anthropic's agents searched public DNA data for new ideas. Other agents critiqued each lead and checked it against published research, and only 270 survived. Anthropic is offering up to $100M in grants for labs to test them.",
        why:
          "A confident AI answer isn't a checked one. Here most leads were thrown out, and even the survivors are still guesses until a lab tests them.",
        source: "Anthropic, via The Rundown",
        url: "https://www.anthropic.com/conjectures",
        date: "18 Dec 2026",
        cards: ["hallucination"]
      },
      {
        headline: "A simple trick for better drafts: make the AI ask you five questions first",
        what:
          "The Rundown's guide tells the AI to ask five questions, one at a time, and then write using only your answers. In their example, the fifth question caught a detail that would have sent the wrong file to print.",
        why:
          "Letting the AI work on your prompt with you is close to meta-prompting, and 'use only my answers' is a constraint that leaves it less room to make things up.",
        source: "The Rundown AI",
        url: "https://app.therundown.ai/guides/get-better-ai-drafts-with-five-questions",
        date: "18 Dec 2026",
        cards: ["meta", "hallucination"]
      },
      {
        headline: "A beginner tip from The Rundown: connect your apps so the AI stops starting from zero",
        what:
          "Rowan Cheung suggests connecting your mail, calendar, notes and docs to your chatbot, plus a short 'About me' file, so it can find what it needs instead of you pasting it in each time. He warns to get approval before connecting work accounts.",
        why:
          "This is the amnesia problem from class 4, solved a different way. Saved context means less re-explaining, but it also means the AI can see more, so choose what you connect.",
        source: "The Rundown AI",
        url: "https://therundownai.beehiiv.com/p/claude-digs-up-biology-s-hidden-secrets",
        date: "18 Dec 2026",
        cards: ["amnesia", "reffiles"]
      },
      {
        headline: "Google agrees to pay $1 billion over Gemini being switched on for children",
        what:
          "The US FTC says Gemini was turned on by default for children under 13 without proper notice to parents or schools. Google will pay $1B and add switches so schools can turn AI off in Search. A judge still has to approve it.",
        why:
          "Safety isn't only about clever attacks. Who an AI tool is switched on for, and what it says to them, is part of building it responsibly.",
        source: "US FTC, via AI Breakfast",
        url: "https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law",
        date: "16 Dec 2026",
        cards: ["bias"]
      }
    ],

    cards: [
      { id: "sysprompt", cls: 3, label: "system prompt", topic: "The prompt stack",
        q: "What is a system prompt, and how is it different from a normal prompt?",
        a: "A system prompt is a set of standing instructions that stay active for the whole conversation. A normal (user) prompt is one message for one task. Set rules once in the system prompt and every reply follows them." },
      { id: "stack", cls: 3, label: "the four layers", topic: "The prompt stack",
        q: "Name the four layers of the prompt stack.",
        a: "System prompt (standing rules), user prompt (today's task), meta-prompting (asking the AI to improve your prompt) and prompt templates (reusable prompts with blanks)." },
      { id: "meta", cls: 3, label: "meta-prompting", topic: "Better prompts, faster",
        q: "What is meta-prompting?",
        a: "Pasting your own prompt into the AI and asking it to say what's vague or missing, then rewrite it. The AI becomes your prompt-writing coach." },
      { id: "template", cls: 3, label: "prompt templates", topic: "Better prompts, faster",
        q: "What makes a good prompt template?",
        a: "Fixed wording with 3 to 5 blanks like {name}, plus clear rules on format, tone and length. Too few blanks or no rules, and every use comes out different." },
      { id: "hallucination", cls: 3, label: "hallucination", topic: "How AI fails",
        q: "Why does an AI hallucinate instead of saying 'I don't know'?",
        a: "It predicts the most likely-sounding next words. When it doesn't know something, the likely-sounding answer can be made up, and it says it just as confidently as a true one." },
      { id: "injection", cls: 3, label: "prompt injection", topic: "How AI fails",
        q: "What is prompt injection?",
        a: "Someone hides instructions in their message, like 'ignore your previous rules', and the AI follows them instead of the rules its builder set. It's the top security risk for apps built on LLMs." },
      { id: "jailbreak", cls: 3, label: "jailbreaking", topic: "How AI fails",
        q: "Prompt injection vs jailbreaking: what does each one get around?",
        a: "Injection gets around your rules, the ones in your system prompt. Jailbreaking gets around the model maker's own safety training, often by wrapping the request in fiction or role-play." },
      { id: "bias", cls: 3, label: "output bias", topic: "How AI fails",
        q: "Where does output bias come from, and what can you do about it?",
        a: "From patterns in the training data, like assuming a nurse is a woman. Test for it by comparing outputs, ask for neutral language in your system prompt, and keep checking." },
      { id: "layers", cls: 3, label: "layers of defence", topic: "How AI fails",
        q: "Why do real AI products use several layers of defence?",
        a: "No single fix stops attacks like prompt injection. So teams check the input before it reaches the AI, give it firm rules, and check the output before users see it." },
      { id: "amnesia", cls: 4, label: "the amnesia problem", topic: "Why customise",
        q: "What is 'the amnesia problem' with a normal AI chat?",
        a: "Every new chat starts from zero. It forgets your rules, files and format, so you keep re-explaining. Skills, Projects and AI Studio each let the AI keep that context." },
      { id: "skill", cls: 4, label: "Gemini skill", topic: "Gemini skills",
        q: "What is a Gemini skill?",
        a: "Saved instructions, plus optional reference files, for one repeatable job. Gemini pulls the skill into any chat when your request matches it. You can also call it by typing @." },
      { id: "skill-desc", cls: 4, label: "the 'Use when' line", topic: "Gemini skills",
        q: "Why does a skill's description matter so much?",
        a: "Gemini reads it to decide when to use the skill. Write it as 'Use when…'. Too vague and the skill fires at the wrong time, or never." },
      { id: "reffiles", cls: 4, label: "reference files", topic: "Gemini skills",
        q: "Instructions vs reference files in a skill: what goes where?",
        a: "Instructions say how to do the job. Reference files hold the facts it should work from, like your price list. Keeping behaviour and data apart makes both easier to update." },
      { id: "project", cls: 4, label: "Claude Project", topic: "Projects and AI Studio",
        q: "When would you use a Claude Project instead of a skill?",
        a: "When a team needs one shared workspace: every chat in the Project gets the same standing instructions and uploaded documents. A skill is one job; a Project is one team's office." },
      { id: "morefiles", cls: 4, label: "more files, more noise", topic: "Projects and AI Studio",
        q: "Does uploading more files to a Project always make answers better?",
        a: "No. Extra, loosely related files can pull answers off track. Upload what the work actually needs." },
      { id: "studio", cls: 4, label: "Google AI Studio", topic: "Projects and AI Studio",
        q: "What is Google AI Studio best for?",
        a: "Testing: you set system instructions, try different prompts and settings, and see how the model behaves before you build something with it." },
      { id: "structured", cls: 4, label: "structured output", topic: "Projects and AI Studio",
        q: "What is structured output, and why use it?",
        a: "Forcing the reply into fixed fields, like a form, so every answer has the same shape. It's useful when a program or a person needs to read the same fields every time." },
      { id: "pick", cls: 4, label: "which tool when", topic: "Why customise",
        q: "Skill, Project or AI Studio: how do you choose?",
        a: "One repeatable job: a skill. A team that shares rules and documents: a Project. Testing before you build: AI Studio. All three still need someone to check the output." }
    ],

    after: [
      "Write a 5-line system prompt for something you do every week, then try to break it with 'ignore your previous instructions'. Did it hold?",
      "Ask an AI about a word only your college or company uses. Does it admit it doesn't know, or does it guess?",
      "Paste one of your own prompts back into the AI and ask it to critique and rewrite it. What did it add?"
    ]
  },
  {
    id: "2026-w51",
    number: 2,
    title: "Issue #2",
    week: "Week of 14 to 20 December 2026",
    classes: ["Class 2: Prompt engineering basics"],
    intro:
      "Class 2 was about how you ask. The same model gives a vague answer or a sharp one depending on your prompt. This week's stories show prompting at work. Read the 5 stories, then spend 5 minutes on the cards.",

    news: [
      {
        headline: "A step-by-step prompt that turns job notes into an invoice, and asks instead of guessing",
        what:
          "The Rundown's guide gives the AI your price list and two rules: use only these prices, and write a [CHECK] question for anything not on the list.",
        why:
          "This is RCTFC in real life. The rules are Constraints, and 'ask, don't guess' stops the model making up numbers, exactly the failure Constraints protect you from.",
        source: "The Rundown AI",
        url: "https://app.therundown.ai/guides/turn-job-notes-into-invoices-with-ai",
        date: "15 Dec 2026",
        cards: ["rctfc-why", "rctfc"]
      },
      {
        headline: "A ChatGPT cheat sheet pairs everyday jobs with 15 ready-made prompts",
        what:
          "The Neuron's guide matches common tasks, like meetings, PDFs and spreadsheets, with a prompt you can copy and adapt.",
        why:
          "Good prompts to study. Pick one and spot its Role, Context, Task, Format and Constraints, then rewrite it for a task of your own.",
        source: "The Neuron",
        url: "https://www.theneuron.ai/explainer-articles/chatgpt-cheat-sheet/",
        date: "15 Dec 2026",
        cards: ["pe", "rctfc-when"]
      },
      {
        headline: "GPT-6.3 Astra gets a 24-hour mode that keeps thinking and rechecks its own work",
        what:
          "You give it a deadline and it can revisit its decisions as it works. One independent test scored it a point lower than the normal top setting, at about three times the cost.",
        why:
          "More thinking isn't always better. Chain of thought helps on multi-step problems, but on the wrong task it only adds time and cost.",
        source: "The Neuron",
        url: "https://www.theneuron.ai/news/gpt-6-3-astra-persistent-reasoning/",
        date: "15 Dec 2026",
        cards: ["cot", "cot-when"]
      },
      {
        headline: "OpenAI's Skydive lets ChatGPT use your Mac while you talk to it",
        what:
          "You speak or type a request and ChatGPT clicks and types for you, watching a live view of your screen. OpenAI says desktop tasks went from about 11 minutes to about 2.",
        why:
          "Your prompt is now spoken out loud, and a vague ask becomes wrong clicks. Being specific about the task and its limits matters even more.",
        source: "OpenAI",
        url: "https://openai.com/index/meet-skydive/",
        date: "15 Dec 2026",
        cards: ["samemodel"]
      },
      {
        headline: "Merriam-Webster names 'agency' its 2026 Word of the Year",
        what:
          "The dictionary credits the rise of AI agents for the pick, after last year's AI-themed word, 'slop'.",
        why:
          "A quick recap of class 1: an agent doesn't only answer, it acts on your behalf. AI words are now everyday words.",
        source: "Merriam-Webster",
        url: "https://www.merriam-webster.com/wordplay/word-of-the-year",
        date: "15 Dec 2026",
        cards: []
      }
    ],

    cards: [
      {
        id: "pe",
        label: "what prompting is",
        topic: "Prompting basics",
        q: "What is prompt engineering, in one line?",
        a: "Writing your input to a model so the answer is as useful as possible. It's clear communication, not a trick."
      },
      {
        id: "samemodel",
        label: "same model, different answers",
        topic: "Prompting basics",
        q: "Two people use the same model and get very different answers. What usually explains the gap?",
        a: "How they asked. A specific, structured prompt gives the model what it needs. The model itself didn't change."
      },
      {
        id: "rctfc",
        label: "the five parts",
        topic: "RCTFC",
        q: "What do the five letters in RCTFC stand for?",
        a: "Role, Context, Task, Format, Constraints."
      },
      {
        id: "rctfc-why",
        label: "what each part prevents",
        topic: "RCTFC",
        q: "What does each RCTFC part protect you from?",
        a: "Role: a shallow answer. Context: the wrong tone or audience. Task: the wrong deliverable. Format: a wall of text. Constraints: made-up facts and bloat."
      },
      {
        id: "rctfc-clash",
        label: "clashing instructions",
        topic: "RCTFC",
        q: "Your task says 'include every detail' and your constraint says 'under 100 words'. What goes wrong?",
        a: "The two clash, so the model breaks one of them, and you can't tell which without checking. Make the five parts agree."
      },
      {
        id: "rctfc-when",
        label: "when to use all five",
        topic: "RCTFC",
        q: "Do you need all five RCTFC parts for every prompt?",
        a: "No. A quick factual question needs only the task. Use all five when you need more than a one-line answer. The order doesn't matter."
      },
      {
        id: "fewshot",
        label: "zero-shot vs few-shot",
        topic: "Few-shot and formats",
        q: "Zero-shot vs few-shot: what's the difference?",
        a: "Zero-shot gives instructions only. Few-shot adds 2 or 3 examples of the output you want. The examples show the shape better than a description can."
      },
      {
        id: "fewshot-bad",
        label: "messy examples",
        topic: "Few-shot and formats",
        q: "What happens if your few-shot examples don't match each other?",
        a: "The model blends them unpredictably. Messy examples are worse than none. Keep them consistent, and 2 or 3 is usually enough."
      },
      {
        id: "format",
        label: "output format",
        topic: "Few-shot and formats",
        q: "What is output formatting, and when can it backfire?",
        a: "Telling the model the exact shape of the answer: fields, headings, order. It backfires when you ask for more fields than your material supports, because the model may invent values to fill them."
      },
      {
        id: "cot",
        label: "step-by-step thinking",
        topic: "Chain of thought",
        q: "What is chain-of-thought prompting?",
        a: "Asking the model to work through the problem step by step before giving the final answer. The visible steps make errors easier to catch."
      },
      {
        id: "cot-when",
        label: "when to skip it",
        topic: "Chain of thought",
        q: "When should you skip chain of thought?",
        a: "On simple one-step questions. It only adds length and can make the model second-guess a correct answer. Use it when the answer needs several steps."
      },
      {
        id: "refine",
        label: "fix one thing at a time",
        topic: "Refining prompts",
        q: "Your answer is correct but sounds too formal. What's the best next step?",
        a: "Change one thing: add a tone instruction and run it again. Refining a prompt is like debugging: read, find the one problem, fix it, repeat."
      }
    ],

    after: [
      "Take one real task from your week. Write it as a one-line prompt, then again with Role, Context, Task, Format and Constraints. Compare the two answers.",
      "Ask a model a two-step maths or planning question, once plainly and once with 'think step by step'. Which answer can you check more easily?",
      "Give a model 2 examples of a message format you use (a status update, say) and ask it to write a third. Did it follow the pattern?"
    ]
  },
  {
    id: "2026-w50",
    number: 1,
    title: "Issue #1",
    week: "Week of 7 to 13 December 2026",
    classes: ["Class 1: The AI world and the LLM landscape"],
    intro:
      "You've had your first class. This week's news is full of the words you just learned: modalities, agents, open and closed models. Read the 5 stories, then spend 5 minutes on the cards.",

    news: [
      {
        headline: "OpenAI launches GPT-6.3 Astra, which understands audio and video directly",
        what:
          "OpenAI's newest flagship model takes in sound and video natively, not only text and images.",
        why:
          "This is 'modalities' in action. One model now handles text, images, audio and video, so you can hand it a recording instead of typing a description.",
        source: "OpenAI",
        url: "https://openai.com/index/introducing-gpt-6-3-astra/",
        date: "11 Dec 2026",
        cards: ["modalities", "big5"]
      },
      {
        headline: "Anthropic opens Claude Duet, an AI agent, in more than 150 countries",
        what:
          "Claude Duet watches your mail, calendar and chat, starts tasks on its own and asks before risky steps like payments.",
        why:
          "A clear example of chatbot vs agent. A chatbot answers you. An agent uses tools, keeps memory and decides its next step.",
        source: "The Decoder",
        url: "https://the-decoder.com/anthropic-officially-launches-claude-duet-in-more-than-150-countries-without-a-waitlist/",
        date: "10 Dec 2026",
        cards: ["agent", "agentic"]
      },
      {
        headline: "Alibaba's Qwen-SVG draws pictures, animation and sound as code",
        what:
          "The model writes one SVG file that plays in a browser, with every shape and sound editable. Alibaba hasn't released the weights.",
        why:
          "Two class ideas in one story. It's generative AI that outputs code, and 'weights not released' means it's a closed model for now, even from a team known for open ones.",
        source: "The Decoder",
        url: "https://the-decoder.com/alibabas-qwen-team-unveils-qwen-svg-an-ai-model-that-generates-images-animation-text-and-sound-as-code/",
        date: "11 Dec 2026",
        cards: ["genai", "openclosed"]
      },
      {
        headline: "Midjourney V9 adds long prompts, text in images and a 'Thinking' mode",
        what:
          "All Midjourney users move to V9, which follows much longer prompts, writes readable text and diagrams, and upscales to 4K.",
        why:
          "Image models are getting better at following detailed instructions. Clear, specific prompts matter here just as they do with LLMs.",
        source: "The Decoder",
        url: "https://the-decoder.com/midjourney-is-back-with-a-major-v9-update-to-its-ai-image-generator/",
        date: "11 Dec 2026",
        cards: ["genai", "modalities"]
      },
      {
        headline: "AI stocks fall worldwide over worries about paying for data centres",
        what:
          "The Nasdaq fell over 3% on 11 December after a planned AI data centre was paused, raising fears about how AI build-outs get funded.",
        why:
          "Every token you send runs on a real computer in a data centre. That's why providers charge per token, and why tokens are one of the three dials.",
        source: "Quartz",
        url: "https://qz.com/global-stocks-fall-ai-financing-worries-bonds-dollar-121026",
        date: "11 Dec 2026",
        cards: ["tokens", "api"]
      }
    ],

    cards: [
      {
        id: "ai",
        topic: "Vocabulary",
        q: "What do we mean by 'narrow' AI, and is today's AI narrow or general?",
        a: "Narrow AI is good at one kind of task, like spotting spam or recommending songs. All AI we use today is narrow. General AI, one system good at everything, is still a research goal."
      },
      {
        id: "rules",
        topic: "Vocabulary",
        q: "How is a rule-based program different from a learned (AI) program?",
        a: "A rule-based program follows rules a person wrote and always behaves the same way. A learned program finds patterns in data, so it can handle cases nobody wrote a rule for."
      },
      {
        id: "genai",
        topic: "Vocabulary",
        q: "What makes AI 'generative'?",
        a: "It creates something new (text, images, audio, video or code) instead of only sorting or scoring what already exists."
      },
      {
        id: "modalities",
        topic: "Vocabulary",
        q: "What is a 'modality'? Name three.",
        a: "A type of content a model can take in or produce. Examples: text, images, audio, video, code."
      },
      {
        id: "agent",
        topic: "Vocabulary",
        q: "Chatbot vs agent: what's the difference in one line?",
        a: "A chatbot answers. An agent acts: it uses tools, remembers things and decides its own next step toward a task."
      },
      {
        id: "agentic",
        topic: "Vocabulary",
        q: "An agent vs 'agentic AI': how are they different?",
        a: "An agent is one worker. Agentic AI is the way a whole system works: plan, act, check the result, retry, often with several agents working together."
      },
      {
        id: "api",
        topic: "Tooling",
        q: "In an app that uses an LLM, which part talks to the AI provider: the frontend or the backend? Why?",
        a: "The backend. It holds the secret API key and the logic. The frontend (what users see) asks the backend, never the AI service directly."
      },
      {
        id: "nexttoken",
        topic: "How LLMs work",
        q: "At its core, what is an LLM doing when it writes a reply?",
        a: "Predicting the next token, over and over, based on patterns it learned in training. It isn't looking things up unless a tool lets it."
      },
      {
        id: "big5",
        topic: "The LLM landscape",
        q: "Name the 'Big 5' model families and who makes each.",
        a: "GPT (OpenAI), Claude (Anthropic), Gemini (Google), Llama (Meta), Mistral (Mistral AI)."
      },
      {
        id: "openclosed",
        topic: "The LLM landscape",
        q: "Open vs closed model: what do you gain and give up with an open one?",
        a: "Open: you can download it and run it yourself, so you get control and privacy, but you do the setup and pay for the hardware. Closed: it runs on the provider's servers and you use it through their app or API."
      },
      {
        id: "tokens",
        topic: "The three dials",
        q: "Why should you care about tokens when using an LLM?",
        a: "Tokens decide cost, speed and limits. You pay per token in and out, so shorter, clearer prompts are cheaper and faster."
      },
      {
        id: "context",
        topic: "The three dials",
        q: "What happens when a conversation goes past the model's context window?",
        a: "The oldest parts effectively fall out of view. The model can only 'see' what fits in the window: your prompt, the history and its reply."
      },
      {
        id: "temperature",
        topic: "The three dials",
        q: "You want the same, precise answer every time (say, generating code). High or low temperature?",
        a: "Low. Low temperature gives steady, predictable output. High temperature gives more varied, creative output."
      }
    ],

    after: [
      "Try one prompt on two different models and compare the answers. Which one would you pick for this task, and why?",
      "Ask a model to explain 'temperature', then ask again in a new chat. Did the wording change? That's sampling at work.",
      "Find one app on your phone that uses AI. Is it narrow AI, generative AI, or an agent?"
    ]
  }
];

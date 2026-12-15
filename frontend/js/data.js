// Arivu Illam: one entry per weekly issue. Newest first.
// To publish a new week: copy the issue object, change the fields, put it at the top.
window.ARIVU_ISSUES = [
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

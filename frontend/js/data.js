// Arivu Illam: one entry per weekly issue. Newest first.
// To publish a new week: copy the issue object, change the fields, put it at the top.
window.ARIVU_ISSUES = [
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

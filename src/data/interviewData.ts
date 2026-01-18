export const interviewData = [
    {
        id: 1,
        question: "Tell me about yourself",
        tip: "Foque na sua jornada profissional recente e resultados.",
        whyItWorks: "Esta estrutura evita detalhes pessoais irrelevantes e foca no seu 'Product Fit' para a vaga.",
        baseText: "I have been working as a [POSITION] for [TIME]. In my last experience at [COMPANY], I was responsible for [RESPONSIBILITY]. I describe myself as a [STRENGTH] professional.",
        options: {
            POSITION: ["Project Manager", "Software Engineer", "Marketing Specialist", "Sales Leader"],
            TIME: ["over 5 years", "nearly a decade", "the last 3 years", "a long period"],
            COMPANY: ["a multinational company", "a fast-growing startup", "a global agency", "a tech firm"],
            RESPONSIBILITY: ["leading cross-functional teams", "developing scalable solutions", "managing high-budget campaigns", "optimizing internal processes"],
            STRENGTH: ["results-driven", "problem-solver", "highly adaptable", "strategic-thinking"]
        }
    },
    {
        id: 2,
        question: "What is your greatest strength?",
        tip: "Escolha uma habilidade que resolva um problema da empresa.",
        whyItWorks: "Conecta sua habilidade técnica a um resultado financeiro ou operacional direto.",
        baseText: "My greatest strength is my [SKILL]. At [CONTEXT], I used this to [ACTION], which led to [RESULT].",
        options: {
            SKILL: ["ability to lead under pressure", "data-driven mindset", "excellent communication", "technical expertise"],
            CONTEXT: ["my previous role", "a critical project", "a challenging period", "a global launch"],
            ACTION: ["streamline the workflow", "negotiate better terms", "solve complex bugs", "increase team efficiency"],
            RESULT: ["a 20% cost reduction", "meeting all deadlines", "surpassing sales targets", "improving client satisfaction"]
        }
    },
    {
        id: 3,
        question: "Why should we hire you?",
        tip: "Mostre que você é a solução para o problema deles.",
        whyItWorks: "Transforma você de um 'candidato' em uma 'solução' para os problemas da empresa.",
        baseText: "You should hire me because I bring [EXPERIENCE] and I am ready to [GOAL] for your team. I am confident that my [VALUE] will help the company grow.",
        options: {
            EXPERIENCE: ["solid industry knowledge", "a fresh perspective", "proven leadership skills", "expert technical background"],
            GOAL: ["deliver immediate value", "scale the operations", "improve the product quality", "achieve new milestones"],
            VALUE: ["dedication", "proactive attitude", "problem-solving skills", "adaptability"]
        }
    },
    {
        id: 4,
        question: "What are your salary expectations?",
        tip: "Para cargos altos, evite dar um número exato de imediato. Foque no valor de mercado e na flexibilidade.",
        whyItWorks: "Usar termos como 'range' e 'market research' evita que você se desvalorize ou seja descartado por um preço fixo.",
        baseText: "Based on my [RESEARCH] and my [EXPERIENCE_LEVEL], I am looking for a compensation package in the range of [RANGE]. However, I am open to discussing the [TOTAL_REWARD] based on the full benefits package.",
        options: {
            RESEARCH: ["current market research", "industry standards", "the responsibilities of this role", "benchmarking for this position"],
            EXPERIENCE_LEVEL: ["seniority and expertise", "background in this field", "track record of results", "specialized skills"],
            RANGE: ["market average", "competitive executive levels", "a fair professional range", "the company's budget guidelines"],
            TOTAL_REWARD: ["overall offer", "total compensation package", "full benefits and bonuses", "remuneration structure"]
        }
    },
    {
        id: 5,
        question: "How do you handle pressure and tight deadlines?",
        tip: "O recrutador quer saber se você mantém a calma e a organização sob stress.",
        whyItWorks: "Mostra que você é um profissional processual e calmo, essencial para cargos de liderança.",
        baseText: "I handle pressure by [STRATEGY] and [PRIORITIZING]. For instance, when facing a tight deadline, I focus on [ACTION_PLAN] to ensure the [OUTCOME] is not compromised.",
        options: {
            STRATEGY: ["staying calm and focused", "breaking down tasks", "maintaining clear communication", "using time-management tools"],
            PRIORITIZING: ["ranking tasks by impact", "delegating when necessary", "setting realistic milestones", "focusing on critical path"],
            ACTION_PLAN: ["executing with precision", "re-allocating resources", "streamlining the workflow", "constant progress tracking"],
            OUTCOME: ["quality of work", "project deadline", "client's expectations", "team's performance"]
        }
    },
    {
        id: 6,
        question: "What is your greatest professional achievement?",
        tip: "Use o método STAR aqui. Seja específico sobre o impacto financeiro ou de performance.",
        whyItWorks: "Utiliza métricas reais para provar seu valor. Números são universais e geram autoridade imediata.",
        baseText: "My most significant achievement was when I [CHALLENGE]. I took the initiative to [STRATEGY], and as a result, the company [METRIC].",
        options: {
            CHALLENGE: ["faced a 20% drop in sales", "implemented a new global system", "led a struggling department", "launched a new product line"],
            STRATEGY: ["redesign the entire process", "implement an AI-driven tool", "restructure the team's workflow", "negotiate better vendor contracts"],
            METRIC: ["saved $100k annually", "increased revenue by 15%", "reduced turnover significantly", "achieved a record-breaking launch"]
        }
    },
    {
        id: 7,
        question: "Where do you see yourself in five years?",
        tip: "Demonstre ambição, mas alinhe o seu crescimento com o crescimento da empresa.",
        whyItWorks: "Demonstra que sua ambição está alinhada ao crescimento da empresa, gerando segurança no recrutador.",
        baseText: "In five years, I plan to be a [ROLE] where I can contribute to [IMPACT]. I am looking for a company where I can [GROWTH] and take on more [RESPONSIBILITIES].",
        options: {
            ROLE: ["senior leader in this field", "strategic director", "subject matter expert", "key contributor to global ops"],
            IMPACT: ["large-scale projects", "long-term company goals", "innovative solutions", "market expansion"],
            GROWTH: ["develop my leadership skills", "evolve professionally", "expand my technical horizon", "build a long-term career"],
            RESPONSIBILITIES: ["strategic challenges", "mentoring new talents", "international operations", "high-level decision making"]
        }
    },
    {
        id: 8,
        question: "Why are you leaving your current job?",
        tip: "Nunca fale mal do antigo emprego. Foque em 'busca de novos desafios'.",
        whyItWorks: "Foca em evolução profissional em vez de problemas passados, mantendo sua postura ética impecável.",
        baseText: "I am looking for a new opportunity because I want to [REASON]. While I am grateful for my time at [CURRENT_CO], I feel ready to [NEW_STEP] in a more [ENVIRONMENT] company.",
        options: {
            REASON: ["expand my global experience", "take on a leadership role", "work with more modern tech", "focus on strategic impact"],
            CURRENT_CO: ["my current employer", "the organization", "the previous firm", "my recent team"],
            NEW_STEP: ["apply my skills to new challenges", "scale my expertise", "contribute to a larger mission", "step out of my comfort zone"],
            ENVIRONMENT: ["innovation-driven", "fast-paced and global", "result-oriented", "collaborative and diverse"]
        }
    },
    {
        id: 9,
        question: "How do you handle conflict with a coworker?",
        tip: "O foco aqui é inteligência emocional e resolução de problemas.",
        whyItWorks: "Prova sua inteligência emocional e capacidade de manter a produtividade mesmo em ambientes desafiadores.",
        baseText: "When a conflict arises, I prefer to [APPROACH] and find a [RESOLUTION]. I believe that [COMMUNICATION] is the key to maintaining a professional [ATMOSPHERE].",
        options: {
            APPROACH: ["address it directly and calmly", "listen to their perspective first", "focus on objective facts", "seek a neutral ground"],
            RESOLUTION: ["win-win solution", "common ground", "professional compromise", "productive way forward"],
            COMMUNICATION: ["open and honest dialogue", "transparent feedback", "active listening", "respectful communication"],
            ATMOSPHERE: ["work environment", "team synergy", "collaboration", "partnership"]
        }
    },
    {
        id: 10,
        question: "Do you have any questions for us?",
        tip: "Sempre faça perguntas! Isso demonstra interesse e proatividade.",
        whyItWorks: "Inverte o jogo. Mostra que você também está avaliando se a empresa é boa o suficiente para o seu talento.",
        baseText: "Yes, I would like to know more about the [TOPIC] and how the company handles [CHALLENGE]. Also, what does [SUCCESS] look like for this position?",
        options: {
            TOPIC: ["team's culture", "onboarding process", "company's 3-year vision", "current digital transformation"],
            CHALLENGE: ["market competition", "remote work collaboration", "professional development", "scaling the product"],
            SUCCESS: ["high performance", "great leadership", "exceeding expectations", "a successful first year"]
        }
    }
];

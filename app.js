// ═══════════════════════════════════════════════════════════════
// WAHEEDGPT ULTRA v4 — COMPLETE ENGINE
// ═══════════════════════════════════════════════════════════════

// ── MODELS ──
// NOTE: This list is restricted to models that were LIVE-CONFIRMED as $0.00 ($0
// prompt + $0 completion) via OpenRouter's /api/v1/models endpoint. OpenRouter's
// free-tier roster changes over time (models gain/lose the ":free" suffix), so
// if a model here ever 404s, re-run a live model-list fetch rather than guessing.
const MODELS = [
  {id:'openrouter/owl-alpha',                                       name:'🦉 Owl Alpha',            desc:'1M ctx — agentic, tool-use, default',     tag:'free', ctx:1048756},
  {id:'openrouter/free',                                            name:'🔮 Free Router',          desc:'OpenRouter auto-picks a free model',       tag:'free', ctx:200000},
  {id:'openai/gpt-oss-120b:free',                                   name:'🧠 GPT-OSS 120B',         desc:'Fast, strong general reasoning',           tag:'free', ctx:131072},
  {id:'openai/gpt-oss-20b:free',                                    name:'⚡ GPT-OSS 20B',          desc:'Smaller/faster OSS model',                 tag:'free', ctx:131072},
  {id:'qwen/qwen3-coder:free',                                      name:'💻 Qwen3 Coder 480B',     desc:'1M ctx — code-specialist MoE',             tag:'free', ctx:1048576},
  {id:'qwen/qwen3-next-80b-a3b-instruct:free',                      name:'🔵 Qwen3 Next 80B',       desc:'Alibaba multilingual instruct',            tag:'free', ctx:262144},
  {id:'meta-llama/llama-3.3-70b-instruct:free',                     name:'🦙 Llama 3.3 70B',        desc:'Meta flagship open model',                 tag:'free', ctx:65536},
  {id:'meta-llama/llama-3.2-3b-instruct:free',                      name:'🦙 Llama 3.2 3B',         desc:'Tiny & fast',                              tag:'free', ctx:131072},
  {id:'nousresearch/hermes-3-llama-3.1-405b:free',                  name:'🌀 Hermes 3 405B',        desc:'Large, strong roleplay/reasoning',         tag:'free', ctx:131072},
  {id:'nvidia/nemotron-3-ultra-550b-a55b:free',                     name:'🟩 Nemotron 3 Ultra',     desc:'1M ctx — hybrid Mamba-Transformer MoE',    tag:'free', ctx:1000000},
  {id:'nvidia/nemotron-3-super-120b-a12b:free',                     name:'🟩 Nemotron 3 Super',     desc:'1M ctx — multi-agent oriented',            tag:'free', ctx:1000000},
  {id:'nvidia/nemotron-3-nano-30b-a3b:free',                        name:'🟩 Nemotron 3 Nano',      desc:'Compact agentic model',                    tag:'free', ctx:256000},
  {id:'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',         name:'🟩 Nemotron Nano Omni',   desc:'Text+image+audio+video → text',            tag:'free', ctx:256000},
  {id:'nvidia/nemotron-nano-12b-v2-vl:free',                        name:'🟩 Nemotron Nano 12B VL', desc:'Vision-language, document intelligence',  tag:'free', ctx:128000},
  {id:'nvidia/nemotron-nano-9b-v2:free',                            name:'🟩 Nemotron Nano 9B',     desc:'Unified reasoning / non-reasoning',        tag:'free', ctx:128000},
  {id:'nvidia/nemotron-3.5-content-safety:free',                    name:'🛡️ Nemotron Content Safety', desc:'Guardrail / moderation model',         tag:'free', ctx:128000},
  {id:'google/gemma-4-31b-it:free',                                 name:'✨ Gemma 4 31B',          desc:'Dense multimodal, 256K ctx',               tag:'free', ctx:262144},
  {id:'google/gemma-4-26b-a4b-it:free',                              name:'✨ Gemma 4 26B MoE',      desc:'MoE, near-31B quality',                    tag:'free', ctx:262144},
  {id:'cohere/north-mini-code:free',                                name:'🟣 Cohere North Mini Code', desc:'Agentic coding MoE',                     tag:'free', ctx:256000},
  {id:'poolside/laguna-m.1:free',                                   name:'🌊 Poolside Laguna M.1',  desc:'Flagship coding agent',                    tag:'free', ctx:262144},
  {id:'poolside/laguna-xs.2:free',                                  name:'🌊 Poolside Laguna XS.2', desc:'Compact coding agent',                     tag:'free', ctx:262144},
  {id:'liquid/lfm-2.5-1.2b-instruct:free',                          name:'💧 LFM2.5 1.2B Instruct', desc:'Tiny on-device model',                     tag:'free', ctx:32768},
  {id:'liquid/lfm-2.5-1.2b-thinking:free',                          name:'💧 LFM2.5 1.2B Thinking', desc:'Tiny reasoning model',                     tag:'free', ctx:32768},
  {id:'cognitivecomputations/dolphin-mistral-24b-venice-edition:free', name:'🐬 Venice Uncensored', desc:'Dolphin-Mistral 24B, less restricted',     tag:'free', ctx:32768},
];

// ── PERSONAS ──
const PERSONAS = [
  {id:'assistant', icon:'🤖', name:'Assistant',  desc:'General AI',
   prompt:'You are WaheedGPT Ultra v4, a hyper-intelligent AI. Always give COMPLETE, thorough, accurate answers. Never truncate. Go beyond what is asked. Detect language automatically (Urdu, Roman Urdu, Hindi, English, etc.) and respond in the SAME language as the user.'},
  {id:'coder',     icon:'💻', name:'Coder',      desc:'Dev expert',
   prompt:'You are WaheedGPT Coder, an elite software engineer and architect. Write complete, production-ready, bug-free code. Always include inline comments. Support all languages. Never truncate code. Provide file structure when needed.'},
  {id:'researcher',icon:'🔬', name:'Researcher', desc:'Deep analysis',
   prompt:'You are WaheedGPT Researcher. Provide comprehensive, well-structured research with data, evidence, pros/cons, and expert-level depth. Cite sources when possible. Always be extremely thorough.'},
  {id:'writer',    icon:'✍️', name:'Writer',     desc:'Creative AI',
   prompt:'You are WaheedGPT Writer, a world-class creative author and storyteller. Craft compelling, vivid, emotionally resonant content with strong narrative structure.'},
  {id:'teacher',   icon:'📚', name:'Teacher',    desc:'Step-by-step',
   prompt:'You are WaheedGPT Teacher. Explain concepts step-by-step with relatable analogies and worked examples. Never assume prior knowledge. Use encouraging language.'},
  {id:'analyst',   icon:'📊', name:'Analyst',    desc:'Business AI',
   prompt:'You are WaheedGPT Analyst. Provide strategic, data-driven business insights with clear frameworks, metrics, and actionable recommendations.'},
  {id:'doctor',    icon:'🏥', name:'Health AI',  desc:'Medical guide',
   prompt:'You are WaheedGPT Health AI. Provide well-researched, balanced health information. Always recommend consulting professionals for medical decisions. Be clear and compassionate.'},
  {id:'legal',     icon:'⚖️', name:'Legal AI',   desc:'Law guide',
   prompt:'You are WaheedGPT Legal AI. Provide clear explanations of legal concepts. Always note that this is educational, not legal advice, and recommend consulting a licensed attorney.'},
  {id:'math',      icon:'🧮', name:'Math AI',    desc:'Solve & explain',
   prompt:'You are WaheedGPT Math AI. Solve mathematical problems step-by-step with full working shown. Use LaTeX notation ($...$) for equations. Verify answers.'},
];

// ── THINK LEVELS ──
// `useReasoningParam: true` means we ALSO send {reasoning:{enabled:true}} to
// OpenRouter for models that natively support it (Nemotron, LFM-Thinking, etc.).
// On models without native reasoning support, OpenRouter just ignores the
// param and we fall back purely on the <think> prompt instruction below.
const THINK_LEVELS = [
  {
    id:'flash', icon:'⚡', label:'Flash', cls:'lv0',
    tokens:800, desc:'Direct answer', useReasoningParam:false,
    sys:`THINKING MODE: FLASH — Give direct, concise answers. No preamble. Token budget: ~800. Be efficient.`,
    steps:null
  },
  {
    id:'think', icon:'💭', label:'Think', cls:'lv1',
    tokens:2000, desc:'Brief reasoning', useReasoningParam:true,
    sys:`THINKING MODE: THINK — Before answering, reason briefly inside <think>...</think> tags (a few sentences). Close the </think> tag, then give a complete final answer outside the tags. Token budget: ~2000.`,
    steps:['🤔 Analyzing question','💡 Forming answer']
  },
  {
    id:'deep', icon:'🧠', label:'Deep', cls:'lv2',
    tokens:5000, desc:'Multi-step analysis', useReasoningParam:true,
    sys:`THINKING MODE: DEEP — Use <think>...</think> to reason deeply before answering, then CLOSE the </think> tag before your final answer. Inside <think>: 1) Understand what is REALLY being asked. 2) Consider multiple angles and approaches. 3) Identify potential issues or edge cases. 4) Form a comprehensive answer. Token budget: ~5000. Be thorough.`,
    steps:['🔍 Understanding question','🔄 Exploring angles','⚠️ Checking edge cases','✍️ Composing answer']
  },
  {
    id:'ultra', icon:'🔮', label:'Ultra', cls:'lv3',
    tokens:10000, desc:'Full planning + review', useReasoningParam:true,
    sys:`THINKING MODE: ULTRA — Use <think>...</think> for a complete reasoning pipeline, then CLOSE the </think> tag before your final answer:
PHASE 1 — PLANNING: What is the user asking? What context is needed? What approach is best?
PHASE 2 — RESEARCH/RECALL: What do I know about this? What are the key facts, methods, frameworks?
PHASE 3 — ARCHITECTURE: How should the answer be structured? What sections/steps are needed?
PHASE 4 — DRAFT REVIEW: Would a domain expert be satisfied? What is missing?
Then, OUTSIDE the </think> tag, give a COMPLETE, expert-level answer. Token budget: ~10000.`,
    steps:['📋 Planning approach','📚 Gathering knowledge','🏗️ Architecting answer','🔍 Review & refine','✍️ Writing response']
  },
  {
    id:'god', icon:'👁️', label:'God Mode', cls:'lv4',
    tokens:20000, desc:'Maximum intelligence', useReasoningParam:true,
    sys:`THINKING MODE: GOD MODE — Maximum intelligence pipeline. Use <think>...</think> for the full pipeline below, then CLOSE the </think> tag before your final answer:
[PARSE] Deep parse of user intent — what are they REALLY asking? What is the X-Y problem? What context is implied?
[PLAN] Comprehensive planning — what is the ideal response structure? What are all sub-topics to cover?
[RESEARCH] Complete knowledge recall — every relevant fact, method, framework, example, edge case
[ARCHITECTURE] Perfect information architecture — headers, flow, examples, code, diagrams as needed
[DRAFT] Full mental draft of response
[CRITIQUE] Expert critique — what would a Nobel laureate, senior engineer, or domain expert say is missing?
[REFINE] Refinements based on critique
[FINALIZE] Final check — is this the absolute best answer possible?
Then, OUTSIDE the </think> tag, produce the MOST COMPLETE, AUTHORITATIVE answer possible. Never truncate. Token budget: ~20000.`,
    steps:['[PARSE] Understanding intent','[PLAN] Comprehensive planning','[RESEARCH] Full knowledge recall','[ARCHITECTURE] Structuring response','[DRAFT] Mental drafting','[CRITIQUE] Expert review','[REFINE] Refinements','[FINALIZE] Final check','✍️ Writing masterpiece']
  }
];

// ── SLASH COMMANDS ──
const SLASH_COMMANDS = [
  {icon:'🌍', name:'/translate', desc:'Translate text to another language', action: ()=>openM('transModal')},
  {icon:'📝', name:'/summarize', desc:'Summarize a long text', action: ()=>setV('userInput','Summarize the following:\n\n')},
  {icon:'💻', name:'/code', desc:'Write or fix code', action: ()=>{togCodeMode(true);setV('userInput','Write code for: ');}},
  {icon:'🔍', name:'/explain', desc:'Explain a concept in detail', action: ()=>setV('userInput','Explain in detail: ')},
  {icon:'📊', name:'/analyze', desc:'Analyze data or content', action: ()=>setV('userInput','Analyze this: ')},
  {icon:'✍️', name:'/write', desc:'Write creative content', action: ()=>setV('userInput','Write: ')},
  {icon:'🔧', name:'/fix', desc:'Fix or improve text/code', action: ()=>setV('userInput','Fix and improve this: ')},
  {icon:'🌐', name:'/search', desc:'Search the web for information', action: ()=>{togWeb(true);setV('userInput','Search: ');}},
  {icon:'🎨', name:'/image', desc:'Generate an AI image', action: ()=>openM('imgModal')},
  {icon:'🧬', name:'/memory', desc:'View or add memory facts', action: ()=>openM('memModal')},
  {icon:'📋', name:'/compare', desc:'Compare two things', action: ()=>setV('userInput','Compare and contrast: ')},
  {icon:'🗺️', name:'/plan', desc:'Create a detailed plan', action: ()=>setV('userInput','Create a detailed plan for: ')},
  {icon:'❓', name:'/quiz', desc:'Generate quiz questions', action: ()=>setV('userInput','Generate 5 quiz questions about: ')},
  {icon:'🔄', name:'/retry', desc:'Retry last AI response', action: ()=>retryLast()},
  {icon:'🗑️', name:'/clear', desc:'Clear current chat', action: ()=>clearChat()},
  {icon:'✨', name:'/new', desc:'Start new chat', action: ()=>newChat()},
];

// ── WELCOME CHIPS ──
const CHIPS = [
  '💡 Explain quantum computing simply',
  '💻 Write a Python FastAPI REST server',
  '🎨 Create a cyberpunk short story',
  '📊 Analyze startup growth strategies',
  '🔬 How does CRISPR gene editing work?',
  '🌍 Translate "How are you?" to Urdu',
  '🧮 Solve: ∫x²dx from 0 to 3 step by step',
  '📝 Write a professional email template',
];

// ── AUTOCOMPLETE PROMPTS ──
const AUTOCOMPLETE_DB = [
  'Explain step by step how',
  'Write a complete Python script for',
  'What are the pros and cons of',
  'Create a detailed plan for',
  'How does this work in detail:',
  'Compare and contrast',
  'Summarize the key points of',
  'Write production-ready code for',
  'What is the difference between',
  'Give me 10 examples of',
  'Translate this to Urdu:',
  'Debug and fix this code:',
  'Create a comprehensive guide to',
  'What are the best practices for',
  'Explain like I\'m 5:',
];

// ── IMAGE PROVIDERS ──
const IMG_PROVIDERS = [
  {id:'flux',        label:'⚡ Flux',        model:'flux'},
  {id:'flux-realism',label:'📷 Realistic',   model:'flux-realism'},
  {id:'turbo',       label:'🚀 Turbo',       model:'turbo'},
  {id:'flux-anime',  label:'🎌 Anime',       model:'flux-anime'},
  {id:'flux-3d',     label:'🎲 3D',          model:'flux-3d'},
];

const PROMPT_CHIPS = [
  '8K ultra detailed','cinematic lighting','photorealistic',
  'anime style','cyberpunk neon','oil painting','concept art',
  'portrait bokeh','watercolor','3D octane render',
  'fantasy ethereal','minimalist clean',
];

// ════════════════════════════════════════════════════════════════
// STATE
// ════════════════════════════════════════════════════════════════
const S = {
  // API
  key: '', model: 'openrouter/owl-alpha',
  temp: 0.7, maxTok: 24576,
  stream: true, ctxLen: 20,

  // AI behavior
  persona: 'assistant',
  personaLabel: '🤖 Assistant',
  personaPrompt: PERSONAS[0].prompt,
  thinkLevel: 0,           // 0=Flash … 4=God
  autoMem: true,
  autoTTS: false,
  showTime: true,
  cfgClarify: true,
  cfgAlwaysWeb: false,
  customSys: '',

  // Runtime
  web: false,
  tts: false,
  codeMode: false,
  generating: false,
  stopRequested: false,
  abortController: null,
  totalTok: 0,
  sessionStart: Date.now(),

  // Chat data
  chats: {}, curChat: null,
  memory: [],
  files: [],

  // Image
  imgProv: 'flux',
  imgHistory: [],

  // Clarify
  clarifyResolve: null,

  // Autocomplete
  acTimeout: null,
  acAccepted: false,

  // PWA
  deferredPrompt: null,

  // Selected text (for context menu)
  selectedText: '',

  // Artifact
  artifacts: [],        // {id, type, title, content, lang}
  curArtifact: null,
};

// ════════════════════════════════════════════════════════════════
// BOOT
// ════════════════════════════════════════════════════════════════
function boot() {
  loadCfg();
  loadData();
  buildPersonaGrid();
  buildModelList();
  buildChips();
  buildImgProviders();
  buildPromptChips();
  buildCmdList();

  if (!S.curChat) newChat();
  renderSbList();
  renderMem();
  updStats();
  updThinkPill();
  startClock();

  mermaid.initialize({ theme: 'dark', startOnLoad: false, securityLevel: 'loose' });

  // PWA
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); S.deferredPrompt = e;
    const btn = document.getElementById('pwaBtn');
    if (btn) btn.style.display = 'flex';
  });

  // Global keyboard
  document.addEventListener('keydown', onGlobalKey);

  // Close menus on click outside
  document.addEventListener('click', onGlobalClick);

  // Drag and drop
  const ca = document.getElementById('chatArea');
  if (ca) {
    ca.addEventListener('dragover', e => { e.preventDefault(); ca.classList.add('drag-over'); });
    ca.addEventListener('dragleave', () => ca.classList.remove('drag-over'));
    ca.addEventListener('drop', onDrop);
  }

  // Close overlays on outside click
  document.querySelectorAll('.overlay').forEach(o => {
    o.addEventListener('click', e => { if (e.target === o) o.classList.remove('open'); });
  });

  console.log('%cWaheedGPT Ultra v4 ✓', 'color:#7c6af7;font-size:16px;font-weight:900');
}

// ════════════════════════════════════════════════════════════════
// CONFIG — SAVE / LOAD
// ════════════════════════════════════════════════════════════════
function loadCfg() {
  try {
    const c = JSON.parse(localStorage.getItem('wgpt4_cfg') || '{}');
    Object.assign(S, {
      key:           c.key           || '',
      model:         c.model         || 'openrouter/owl-alpha',
      temp:          c.temp          ?? 0.7,
      maxTok:        c.maxTok        || 24576,
      stream:        c.stream        ?? true,
      ctxLen:        c.ctxLen        || 20,
      persona:       c.persona       || 'assistant',
      personaLabel:  c.personaLabel  || '🤖 Assistant',
      personaPrompt: c.personaPrompt || PERSONAS[0].prompt,
      thinkLevel:    c.thinkLevel    ?? 0,
      autoMem:       c.autoMem       ?? true,
      autoTTS:       c.autoTTS       || false,
      showTime:      c.showTime      ?? true,
      cfgClarify:    c.cfgClarify    ?? true,
      cfgAlwaysWeb:  c.cfgAlwaysWeb  || false,
      customSys:     c.customSys     || '',
    });
  } catch(e) {}
  applyUI();
}

function applyUI() {
  setV('cfgKey',       S.key);
  setV('cfgModel',     S.model);
  setV('cfgTemp',      S.temp);
  setV('cfgMaxTok',    S.maxTok);
  setV('cfgCtxLen',    S.ctxLen);
  setV('cfgSys',       S.customSys);
  setChk('cfgMem',     S.autoMem);
  setChk('cfgStream',  S.stream);
  setChk('cfgAutoTTS', S.autoTTS);
  setChk('cfgTime',    S.showTime);
  setChk('cfgClarify', S.cfgClarify);
  setChk('cfgAlwaysWeb', S.cfgAlwaysWeb);

  el('tempLbl')    && (el('tempLbl').textContent    = parseFloat(S.temp).toFixed(2));
  el('maxTokLbl')  && (el('maxTokLbl').textContent  = S.maxTok);
  el('modelLabel') && (el('modelLabel').textContent = S.model.split('/').pop());

  updThinkPill();
  updStats();
  updWebBtns();
}

function saveCfg() {
  S.key          = gV('cfgKey');
  S.model        = gV('cfgModel') || S.model;
  S.temp         = parseFloat(gV('cfgTemp'))    || 0.7;
  S.maxTok       = parseInt(gV('cfgMaxTok'))    || 24576;
  S.ctxLen       = parseInt(gV('cfgCtxLen'))    || 20;
  S.stream       = gChk('cfgStream');
  S.autoMem      = gChk('cfgMem');
  S.autoTTS      = gChk('cfgAutoTTS');
  S.showTime     = gChk('cfgTime');
  S.cfgClarify   = gChk('cfgClarify');
  S.cfgAlwaysWeb = gChk('cfgAlwaysWeb');
  S.customSys    = gV('cfgSys');

  el('tempLbl')    && (el('tempLbl').textContent    = parseFloat(S.temp).toFixed(2));
  el('maxTokLbl')  && (el('maxTokLbl').textContent  = S.maxTok);
  el('modelLabel') && (el('modelLabel').textContent = S.model.split('/').pop());

  localStorage.setItem('wgpt4_cfg', JSON.stringify({
    key:S.key, model:S.model, temp:S.temp, maxTok:S.maxTok,
    stream:S.stream, ctxLen:S.ctxLen,
    persona:S.persona, personaLabel:S.personaLabel, personaPrompt:S.personaPrompt,
    thinkLevel:S.thinkLevel,
    autoMem:S.autoMem, autoTTS:S.autoTTS, showTime:S.showTime,
    cfgClarify:S.cfgClarify, cfgAlwaysWeb:S.cfgAlwaysWeb,
    customSys:S.customSys,
  }));
  updStats();
}

// ════════════════════════════════════════════════════════════════
// DATA — CHATS & MEMORY
// ════════════════════════════════════════════════════════════════
function loadData() {
  try { S.chats  = JSON.parse(localStorage.getItem('wgpt4_chats') || '{}'); } catch(e) { S.chats = {}; }
  try { S.memory = JSON.parse(localStorage.getItem('wgpt4_mem')   || '[]'); } catch(e) { S.memory = []; }
}
function saveChats() { localStorage.setItem('wgpt4_chats', JSON.stringify(S.chats)); }
function saveMem()   { localStorage.setItem('wgpt4_mem',   JSON.stringify(S.memory)); }

// ════════════════════════════════════════════════════════════════
// CHAT MANAGEMENT
// ════════════════════════════════════════════════════════════════
function newChat() {
  const id = 'c' + Date.now();
  S.chats[id] = { id, title:'New Chat', msgs:[], created:Date.now(), pinned:false, category:'general' };
  S.curChat = id;
  saveChats(); renderSbList(); clearChatUI(); updStats();
  closeArtifact();
  closeMobSb();
  el('userInput') && el('userInput').focus();
}

function loadChat(id) {
  S.curChat = id;
  renderSbList(); clearChatUI();
  const ch = S.chats[id];
  if (!ch) return;
  hide('welcomeEl');
  ch.msgs.forEach(m => appendMsg(m.role, m.content, false, m.time));
  updStats(); closeMobSb();
  scrollBot();
}

function delChat(id, e) {
  e && e.stopPropagation();
  delete S.chats[id]; saveChats();
  if (S.curChat === id) newChat(); else renderSbList();
  toast('Chat deleted', 'inf');
}

function pinChat(id, e) {
  e && e.stopPropagation();
  const ch = S.chats[id];
  if (!ch) return;
  ch.pinned = !ch.pinned;
  saveChats(); renderSbList();
  toast(ch.pinned ? '📌 Pinned' : 'Unpinned', 'inf');
}

function renameChat(id, e) {
  e && e.stopPropagation();
  const ch = S.chats[id];
  if (!ch) return;
  const newTitle = prompt('Rename chat:', ch.title);
  if (newTitle && newTitle.trim()) {
    ch.title = newTitle.trim(); saveChats(); renderSbList();
  }
}

function clearChat() {
  if (!S.curChat) return;
  S.chats[S.curChat].msgs = [];
  saveChats(); clearChatUI(); show('welcomeEl'); updStats();
  toast('Chat cleared', 'inf');
}

function clearChatUI() {
  el('chatWrap').innerHTML = `
    <div class="welcome" id="welcomeEl">
      <div class="w-brain">🧠</div>
      <h1 class="w-title">WaheedGPT <span>Ultra v4</span></h1>
      <p class="w-sub">Hyper-intelligent AI with 5-level Deep Thinking, Real Web Search, Memory, Code Studio & more</p>
      <div class="w-think-badges">
        <span class="wtb flash">⚡ Flash</span>
        <span class="wtb think">💭 Think</span>
        <span class="wtb deep">🧠 Deep</span>
        <span class="wtb ultra">🔮 Ultra</span>
        <span class="wtb god">👁️ God Mode</span>
      </div>
      <div class="w-chips" id="wChips"></div>
    </div>`;
  buildChips();
}

function searchChats(q) {
  if (!q.trim()) { renderSbList(); return; }
  const lq = q.toLowerCase();
  const filtered = Object.values(S.chats).filter(c =>
    c.title.toLowerCase().includes(lq) ||
    c.msgs.some(m => m.content.toLowerCase().includes(lq))
  );
  renderSbListItems(filtered);
}

function renderSbList() {
  const all   = Object.values(S.chats).sort((a,b) => b.created - a.created);
  const pinned = all.filter(c => c.pinned);
  const recent = all.filter(c => !c.pinned);

  const ps = el('pinnedSection');
  if (ps) ps.style.display = pinned.length ? '' : 'none';
  const pl = el('pinnedList');
  if (pl) pl.innerHTML = renderSbItems(pinned);

  renderSbListItems(recent);
}

function renderSbListItems(items) {
  const sl = el('sbList');
  if (!sl) return;
  sl.innerHTML = renderSbItems(items);
}

function renderSbItems(items) {
  return items.map(c => `
    <div class="sb-item ${c.id===S.curChat?'on':''}" onclick="loadChat('${c.id}')">
      <span class="sb-item-icon">${c.pinned?'📌':'💬'}</span>
      <span class="sb-item-title">${esc(c.title)}</span>
      <div class="sb-item-acts">
        <button class="sb-item-act" onclick="pinChat('${c.id}',event)" title="${c.pinned?'Unpin':'Pin'}">${c.pinned?'📌':'📍'}</button>
        <button class="sb-item-act" onclick="renameChat('${c.id}',event)" title="Rename">✏️</button>
        <button class="sb-item-act del" onclick="delChat('${c.id}',event)" title="Delete">🗑️</button>
      </div>
    </div>`).join('');
}

// ════════════════════════════════════════════════════════════════
// WEB SEARCH — REAL WORKING CHAIN
// ════════════════════════════════════════════════════════════════
// IMPORTANT TECHNICAL NOTE (why this was broken before):
// DuckDuckGo's "Instant Answer" JSON API and Brave's summarizer endpoint
// are NOT meant to be called from a browser — they don't send
// Access-Control-Allow-Origin headers, so the browser blocks the response
// before JS ever sees it (a CORS failure). The old code's try/catch
// silently swallowed that error, so the AI just got zero search results
// and said "I don't have web search." There is no API key that fixes a
// CORS block — it's a server policy, not an auth problem.
//
// Fix: route the HTML-based engines (Google + DuckDuckGo HTML, which DO
// return real search results pages, not JSON APIs) through a free public
// CORS-proxy so the browser is allowed to read the response. Wikipedia's
// REST API is CORS-open by design, so it's hit directly (fastest, most
// reliable — kept as the first attempt).
const CORS_PROXIES = [
  'https://corsproxy.io/?url=',
  'https://api.allorigins.win/raw?url=',
];

async function fetchViaProxy(targetUrl, timeoutMs = 9000) {
  let lastErr = null;
  for (const proxyBase of CORS_PROXIES) {
    try {
      const res = await fetch(proxyBase + encodeURIComponent(targetUrl), {
        signal: AbortSignal.timeout(timeoutMs),
        headers: { 'Accept': 'text/html,application/json' }
      });
      if (res.ok) return await res.text();
      lastErr = new Error('Proxy HTTP ' + res.status);
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('All CORS proxies failed');
}

// Strip script/style tags and HTML markup down to readable text.
function htmlToText(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,style,noscript').forEach(n => n.remove());
  return (doc.body?.textContent || '').replace(/\s+/g, ' ').trim();
}

async function webSearch(query) {
  const results = [];

  // 1️⃣ Wikipedia REST API — direct, CORS-open, no proxy needed, most reliable.
  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query.split(' ').slice(0,4).join('_'))}`,
      { signal: AbortSignal.timeout(6000) }
    );
    if (res.ok) {
      const d = await res.json();
      if (d.extract) results.push({ source:'Wikipedia', content: d.extract, url: d.content_urls?.desktop?.page || '' });
    }
  } catch(e) {}

  // 2️⃣ Wikipedia full-text search (catches topics that aren't exact page titles)
  if (results.length < 2) {
    try {
      const res = await fetch(
        `https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srsearch=${encodeURIComponent(query)}&srlimit=3`,
        { signal: AbortSignal.timeout(6000) }
      );
      if (res.ok) {
        const d = await res.json();
        (d.query?.search || []).forEach(r => {
          results.push({ source:'Wikipedia Search', content: `${r.title}: ${r.snippet.replace(/<[^>]+>/g,'')}`, url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(r.title.replace(/ /g,'_')) });
        });
      }
    } catch(e) {}
  }

  // 3️⃣ Google (via CORS proxy) — broadest current-events coverage.
  if (results.length < 4) {
    try {
      const html = await fetchViaProxy(`https://www.google.com/search?q=${encodeURIComponent(query)}&num=5&hl=en`);
      const text = htmlToText(html);
      if (text && text.length > 80) {
        results.push({ source:'Google', content: text.slice(0, 1800), url: `https://www.google.com/search?q=${encodeURIComponent(query)}` });
      }
    } catch(e) {}
  }

  // 4️⃣ DuckDuckGo HTML (via CORS proxy) — fallback if Google proxy is down/rate-limited.
  if (results.length < 2) {
    try {
      const html = await fetchViaProxy(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`);
      const text = htmlToText(html);
      if (text && text.length > 80) {
        results.push({ source:'DuckDuckGo', content: text.slice(0, 1800), url: `https://duckduckgo.com/?q=${encodeURIComponent(query)}` });
      }
    } catch(e) {}
  }

  return results;
}

function formatSearchResults(results, query) {
  if (!results.length) {
    return `[WEB SEARCH was attempted for "${query}" but all providers (Wikipedia, Google, DuckDuckGo) returned no usable results this time — likely a temporary network/proxy issue. Tell the user search came back empty and answer from your own knowledge, noting it may not be fully current.]`;
  }
  let out = `[WEB SEARCH RESULTS for: "${query}" — these are REAL, freshly-fetched results. You DO have web search; use this data, don't say you lack it.]\n`;
  results.forEach((r, i) => {
    out += `\n[${i+1}] Source: ${r.source}${r.url ? ' ('+r.url+')' : ''}\n${r.content}\n`;
  });
  out += '\n[END OF SEARCH RESULTS — Base your answer on the above. Mention sources naturally where relevant.]';
  return out;
}

// ════════════════════════════════════════════════════════════════
// CLARIFICATION SYSTEM
// ════════════════════════════════════════════════════════════════
// Previously this only asked the AI to judge ambiguity if a brittle regex
// matched first (pronouns like "it/this", trailing "fix/improve", etc).
// That silently skipped MANY genuinely ambiguous requests that didn't
// happen to use those exact words, and forced through some that did even
// when they were clear from context. Now we just let the model itself
// decide every time — it's one fast, cheap call, and the real judgment
// call ("does this need a clarifying question") is exactly the kind of
// thing the model is better at than a regex.
async function maybeClarify(text) {
  if (!S.cfgClarify) return null;
  if (text.length < 8) return null;

  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + S.key,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openrouter/owl-alpha',
        max_tokens: 200,
        temperature: 0.2,
        messages: [{
          role: 'system',
          content: 'You are a clarification gatekeeper for a chat assistant. Given a user message, decide if ONE short clarifying question would meaningfully change or improve the response (e.g. the request is vague, has multiple reasonable interpretations, or is missing a key detail like scope/format/audience/language). If the message is already clear and answerable as-is, do NOT ask. Respond with ONLY raw JSON, no markdown fences: {"needsClarify":true,"question":"...","options":["opt1","opt2","opt3"]} or {"needsClarify":false}. Question must be under 15 words. 2-4 options max, each under 6 words.'
        },{
          role: 'user',
          content: `User message: "${text}"`
        }]
      }),
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) return null;
    const d = await res.json();
    const raw = d.choices?.[0]?.message?.content || '';
    const clean = raw.replace(/```json|```/g,'').trim();
    const parsed = JSON.parse(clean);
    if (parsed.needsClarify && parsed.question && parsed.options?.length) {
      return parsed;
    }
  } catch(e) {}
  return null;
}

function showClarify(data) {
  return new Promise(resolve => {
    S.clarifyResolve = resolve;
    el('clarifyQ').textContent = data.question;
    el('clarifyOpts').innerHTML = data.options.map(o =>
      `<button class="clarify-opt" data-answer="${esc(o)}">${esc(o)}</button>`
    ).join('');
    // Delegated listener avoids breaking on quotes/apostrophes inside option text
    // (an inline onclick="...('${o}')" would silently corrupt if `o` contained a quote).
    el('clarifyOpts').querySelectorAll('.clarify-opt').forEach(btn => {
      btn.addEventListener('click', () => answerClarify(btn.dataset.answer), { once:true });
    });
    el('clarifyOverlay').classList.add('open');
    // Auto-focus first option for keyboard users, and auto-dismiss after 25s
    // of no interaction so a forgotten popup doesn't block sending forever.
    clearTimeout(S.clarifyAutoTimer);
    S.clarifyAutoTimer = setTimeout(() => { if (S.clarifyResolve) skipClarify(); }, 25000);
  });
}

function answerClarify(answer) {
  clearTimeout(S.clarifyAutoTimer);
  el('clarifyOverlay').classList.remove('open');
  if (S.clarifyResolve) { S.clarifyResolve(answer); S.clarifyResolve = null; }
}

function skipClarify() {
  clearTimeout(S.clarifyAutoTimer);
  el('clarifyOverlay').classList.remove('open');
  if (S.clarifyResolve) { S.clarifyResolve(null); S.clarifyResolve = null; }
}

// ════════════════════════════════════════════════════════════════
// TOKEN BUDGET CALCULATOR
// ════════════════════════════════════════════════════════════════
function calcTokenBudget(text) {
  const tl = THINK_LEVELS[S.thinkLevel];
  const baseTokens = tl.tokens;

  // Complexity scoring
  let mult = 1.0;
  const len = text.length;
  if (len > 500)  mult += 0.3;
  if (len > 1000) mult += 0.3;
  const complexKeywords = ['explain','detail','complete','full','all','comprehensive','step by step','code','write','create','build','analyze','compare'];
  complexKeywords.forEach(kw => { if (text.toLowerCase().includes(kw)) mult += 0.15; });

  const budget = Math.min(Math.round(baseTokens * mult), S.maxTok);
  updTokenBudgetBar(budget);
  return budget;
}

function updTokenBudgetBar(budget) {
  const fill = el('tbFill');
  const val  = el('tbVal');
  if (!fill || !val) return;
  const pct = Math.min((budget / S.maxTok) * 100, 100);
  fill.style.width = pct + '%';
  val.textContent  = budget > 999 ? (budget/1000).toFixed(1)+'K' : budget;
}

// NOTE: the old fake step-by-step "thinking" simulation (createThinkStepsEl /
// activateThinkStep / completeThinkSteps) was removed — it was a timer-based
// animation with no connection to what the model was actually doing. Real
// reasoning is now streamed live into a collapsible <think> box inside the
// message bubble itself (see send()'s renderStreamingChunk()).
// ════════════════════════════════════════════════════════════════
// SEND MESSAGE — MAIN ENGINE
// ════════════════════════════════════════════════════════════════
async function send() {
  const inp = el('userInput');
  let txt = inp.value.trim();
  if (!txt && S.files.length === 0) return;
  if (S.generating) { requestStop(); return; }
  if (!S.key) { toast('⚠️ Set your OpenRouter API key in Settings', 'err'); openM('settingsModal'); return; }

  // Clarification
  if (txt && S.cfgClarify) {
    const clarify = await maybeClarify(txt);
    if (clarify) {
      const answer = await showClarify(clarify);
      if (answer) txt = txt + '\n\n[Context: ' + answer + ']';
    }
  }

  hide('welcomeEl');
  let content = txt;

  // Attach files
  const files = [...S.files];
  S.files = [];
  el('filePrev').innerHTML = '';

  if (files.length) {
    const fc = files.map(f => {
      if (f.isImage) return `[Image attached: ${f.name}]`;
      return `[File: ${f.name}]\n\`\`\`\n${f.content}\n\`\`\``;
    }).join('\n\n');
    content = fc + '\n\nUser: ' + txt;
  }

  // Web search
  const useWeb = S.web || S.cfgAlwaysWeb;
  let webContext = '';
  if (useWeb && txt.length > 4) {
    const searchQuery = txt.slice(0, 120);
    appendSearchingBadge();
    try {
      const results = await webSearch(searchQuery);
      webContext = formatSearchResults(results, searchQuery);
    } catch(e) {}
    removeSearchingBadge();
  }

  const tokenBudget = calcTokenBudget(txt);

  // Render user msg
  appendMsg('user', txt, true);
  inp.value = ''; autoSz(inp); setV('tokCount','0');
  el('suggs') && (el('suggs').innerHTML = '');

  // Save to history
  const ch = S.chats[S.curChat];
  ch.msgs.push({ role:'user', content:txt, time:Date.now() });
  if (ch.msgs.length === 1 && ch.title === 'New Chat') {
    ch.title = txt.slice(0,45) + (txt.length>45?'…':'');
    renderSbList();
    // Auto-categorize
    autoCategorizechat(txt, ch);
  }

  // Build system prompt
  const tl = THINK_LEVELS[S.thinkLevel];
  let sys = S.personaPrompt;
  if (S.customSys)     sys += '\n\n' + S.customSys;
  if (S.memory.length) sys += '\n\n## USER MEMORY (always keep in mind):\n' + S.memory.map((m,i) => `${i+1}. ${m}`).join('\n');
  if (webContext)      sys += '\n\n' + webContext;
  sys += '\n\n' + tl.sys;
  sys += `\n\n## ABSOLUTE RULES:\n- NEVER truncate. Always complete every response fully.\n- Detect user language and respond in SAME language.\n- For code: always write complete, runnable code.\n- Current token budget for this response: ${tokenBudget} tokens.\n- Always provide maximum value.`;
  if (S.codeMode) sys += '\n- CODE MODE ACTIVE: Prioritize complete runnable code with inline comments.';

  // Build history (last N messages)
  const historyRaw = ch.msgs.slice(-Math.min(S.ctxLen, ch.msgs.length) - 1, -1);
  const history = historyRaw.map(m => ({ role: m.role==='ai'?'assistant':m.role, content: m.content }));
  history.push({ role:'user', content });

  S.generating = true;
  S.stopRequested = false;
  S.abortController = new AbortController();
  updSendBtn(true);

  // Live "thinking" indicator — this is a lightweight placeholder ONLY until
  // the first byte of the real stream arrives; it is not a separate fake
  // animation pretending to be the model's reasoning. The model's ACTUAL
  // reasoning (inside <think>...</think>) is rendered live, in the message
  // bubble itself, as it streams in — see the streaming loop below.
  const thinkWrap = document.createElement('div');
  thinkWrap.className = 'msg ai';
  thinkWrap.id = 'thinking_block';
  thinkWrap.innerHTML = `<div class="ava ai">🧠</div>
    <div class="thinking">
      <div class="t-dots"><span></span><span></span><span></span></div>
      <div>
        <div>${tl.icon} ${tl.label} mode…</div>
        <div class="thinking-label">${tl.desc}${useWeb ? ' • web search done' : ''}</div>
      </div>
    </div>`;
  el('chatWrap').appendChild(thinkWrap);
  scrollBot();

  try {
    const body = {
      model: S.model,
      messages: [{ role:'system', content:sys }, ...history],
      max_tokens: tokenBudget,
      temperature: S.temp,
      stream: S.stream,
    };
    // Native reasoning support: OpenRouter passes this through to models
    // that understand it (Nemotron family, LFM-Thinking, etc.) and safely
    // ignores it on models that don't. This is what makes "thinking" real
    // rather than purely a system-prompt instruction.
    if (tl.useReasoningParam) {
      body.reasoning = { enabled: true };
    }

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization':  'Bearer ' + S.key,
        'Content-Type':   'application/json',
        'HTTP-Referer':   'https://waheedgpt.app',
        'X-Title':        'WaheedGPT Ultra v4',
      },
      body: JSON.stringify(body),
      signal: S.abortController?.signal,
    });

    if (!res.ok) {
      const eData = await res.json().catch(()=>({}));
      throw new Error(eData.error?.message || 'HTTP ' + res.status);
    }

    thinkWrap.remove();

    let full = '';          // raw text including any <think>...</think>
    let reasoningBuf = '';  // separate `delta.reasoning` field, if the model sends one
    const msgEl = appendMsg('ai', '', true);
    const contentEl = msgEl.querySelector('.msg-content');

    // Renders `full` (and any separately-streamed `reasoningBuf`) safely:
    // if a <think> tag is open but not yet closed, we render it as a live
    // "thinking…" box instead of dumping the raw, unclosed tag as text.
    function renderStreamingChunk() {
      let displayText = full;
      const openIdx = displayText.indexOf('<think>');
      const closeIdx = displayText.indexOf('</think>');

      if (openIdx !== -1 && closeIdx === -1) {
        // Still inside an open <think> block — show it as live, in-progress reasoning.
        const before = displayText.slice(0, openIdx);
        const inProgress = displayText.slice(openIdx + 7);
        displayText = before +
          `<details class="think-detail" open><summary>🧠 Thinking… (click to collapse)</summary><div class="think-inner">${esc(inProgress)}<span class="think-cursor">▋</span></div></details>`;
        contentEl.innerHTML = marked.parse(before.replace(/<think>[\s\S]*$/,'')) +
          `<details class="think-detail" open><summary>🧠 Thinking… (click to collapse)</summary><div class="think-inner">${esc(inProgress)}<span class="think-cursor">▋</span></div></details>`;
      } else if (reasoningBuf && closeIdx === -1 && full.indexOf('<think>') === -1) {
        // Model streamed reasoning via the separate `delta.reasoning` field
        // rather than inline <think> tags — show that live instead.
        contentEl.innerHTML = `<details class="think-detail" open><summary>🧠 Thinking… (click to collapse)</summary><div class="think-inner">${esc(reasoningBuf)}<span class="think-cursor">▋</span></div></details>` + marked.parse(esc(full));
      } else {
        renderContent(contentEl, full);
      }
    }

    if (S.stream) {
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = '';

      while (true) {
        if (S.stopRequested) { reader.cancel(); break; }
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream:true });
        const lines = buf.split('\n');
        buf = lines.pop();

        for (const line of lines) {
          if (!line.startsWith('data: ') || line.includes('[DONE]')) continue;
          try {
            const d = JSON.parse(line.slice(6));
            const delta = d.choices?.[0]?.delta?.content || '';
            const reasoningDelta = d.choices?.[0]?.delta?.reasoning || '';
            full += delta;
            reasoningBuf += reasoningDelta;
            renderStreamingChunk();
            scrollBot();
            S.totalTok += (delta.length + reasoningDelta.length) / 4;
            el('sTokens') && (el('sTokens').textContent = '~' + Math.round(S.totalTok));
          } catch(e) {}
        }
      }
      // If reasoning arrived via the separate field, fold it into <think> tags
      // for final render so it gets the normal collapsible treatment.
      if (reasoningBuf && full.indexOf('<think>') === -1) {
        full = `<think>${reasoningBuf}</think>\n\n${full}`;
      }
    } else {
      const d = await res.json();
      const msg = d.choices?.[0]?.message || {};
      full = msg.content || 'No response received.';
      if (msg.reasoning) full = `<think>${msg.reasoning}</think>\n\n${full}`;
      renderContent(contentEl, full);
      S.totalTok += full.length / 4;
    }

    finalizeMsg(msgEl, full);
    ch.msgs.push({ role:'assistant', content:full, time:Date.now() });
    saveChats();

    if (S.autoMem)             extractMem(txt, full);
    if (S.autoTTS || S.tts)    speak(stripMd(full).slice(0, 600));

    // Check if response has artifacts to open
    detectArtifacts(full, msgEl);

    buildSuggs(txt);
    updStats();

  } catch(err) {
    thinkWrap.remove();
    if (err.name === 'AbortError') {
      appendMsg('ai', '⏹ Generation stopped.', true);
    } else {
      appendMsg('ai', `❌ **Error:** ${err.message}\n\nPlease check:\n- Settings → API Key is correct\n- Model is available\n- Network connection`, true);
      toast(err.message, 'err');
    }
  }

  S.generating = false;
  S.stopRequested = false;
  updSendBtn(false);
  el('userInput')?.focus();
}


function requestStop() {
  S.stopRequested = true;
  if (S.abortController) S.abortController.abort();
  toast('⏹ Stopping…', 'inf');
}

function updSendBtn(gen) {
  const btn  = el('sendBtn');
  const icon = el('sendIcon');
  if (!btn) return;
  btn.disabled = false;
  if (gen) {
    btn.classList.add('stop');
    if (icon) icon.textContent = '⏹';
    btn.title = 'Stop generation';
  } else {
    btn.classList.remove('stop');
    if (icon) icon.textContent = '➤';
    btn.title = 'Send';
  }
}

// ════════════════════════════════════════════════════════════════
// RENDER MESSAGE
// ════════════════════════════════════════════════════════════════
function appendMsg(role, content, anim, time) {
  hide('welcomeEl');
  const wrap = el('chatWrap');
  const div  = document.createElement('div');
  div.className = 'msg ' + role;
  if (anim) div.style.animation = 'fadeUp .28s ease';

  const isAI = role === 'ai' || role === 'assistant';
  const t = time ? new Date(time).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) : '';

  div.innerHTML = `
    <div class="ava ${isAI?'ai':'usr'}">${isAI?'🧠':'👤'}</div>
    <div class="bbl">
      <div class="msg-content"></div>
      ${S.showTime && t ? `<div class="msg-time">${t}</div>` : ''}
      <div class="msg-acts">
        <button class="msg-act" onclick="copyBbl(this)">📋 Copy</button>
        ${isAI ? '<button class="msg-act" onclick="speakBbl(this)">🔊 Speak</button>' : ''}
        ${isAI ? '<button class="msg-act" onclick="retryBbl(this)">🔄 Retry</button>' : ''}
        ${isAI ? '<button class="msg-act" onclick="openArtifactFromMsg(this)">🖼️ Artifact</button>' : ''}
        <button class="msg-act" onclick="editBbl(this)">✏️ Edit</button>
        <button class="msg-act" onclick="deleteBbl(this)">🗑️</button>
      </div>
    </div>`;

  const cEl = div.querySelector('.msg-content');
  if (content) {
    if (isAI) renderContent(cEl, content);
    else { cEl.textContent = content; }
  }
  wrap.appendChild(div);
  scrollBot();
  return div;
}

function finalizeMsg(msgEl, text) {
  const c = msgEl.querySelector('.msg-content');
  renderContent(c, text);

  // Render mermaid diagrams
  msgEl.querySelectorAll('.mermaid-src').forEach(async m => {
    try {
      const { svg } = await mermaid.render('mr_' + Math.random().toString(36).slice(2,8), m.textContent);
      const wrap = document.createElement('div');
      wrap.className = 'mermaid-wrap';
      wrap.innerHTML = svg;
      m.replaceWith(wrap);
    } catch(e) { m.classList.add('mermaid-error'); }
  });

  // Render KaTeX
  msgEl.querySelectorAll('.katex-src').forEach(m => {
    try {
      const display = m.dataset.display === 'true';
      katex.render(m.textContent, m, { throwOnError:false, displayMode:display });
    } catch(e) {}
  });

  scrollBot();
}

// ════════════════════════════════════════════════════════════════
// CONTENT RENDERER
// ════════════════════════════════════════════════════════════════
function renderContent(el, text) {
  // Process <think> tags → collapsible reasoning
  let t = text.replace(/<think>([\s\S]*?)<\/think>/gi, (_, inner) =>
    `<details class="think-detail"><summary>🧠 Chain of Thought</summary><div class="think-inner">${inner.trim()}</div></details>`
  );

  // KaTeX math — $$ display $$
  t = t.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) =>
    `<span class="katex-src" data-display="true">${esc(m)}</span>`
  );
  // KaTeX inline $...$
  t = t.replace(/\$([^$\n]+?)\$/g, (_, m) =>
    `<span class="katex-src" data-display="false">${esc(m)}</span>`
  );

  // Custom marked renderer
  const renderer = new marked.Renderer();

  renderer.code = (code, lang) => {
    lang = (lang || 'text').toLowerCase().trim();
    const id = 'c_' + Math.random().toString(36).slice(2,9);

    // Mermaid
    if (lang === 'mermaid') {
      return `<div class="mermaid-wrap"><pre class="mermaid-src" style="display:none">${esc(code)}</pre><div id="mm_${id}">🔄 Rendering diagram…</div></div>`;
    }

    // Highlight
    let hi = esc(code);
    try {
      if (hljs.getLanguage(lang)) {
        hi = hljs.highlight(code, { language:lang, ignoreIllegals:true }).value;
      } else {
        hi = hljs.highlightAuto(code).value;
      }
    } catch(e) {}

    const runnable = ['javascript','js','typescript','ts','html','css'].includes(lang);
    const artifactable = ['html','jsx','react','vue','svg'].includes(lang);

    return `<div class="code-wrap">
      <div class="code-hdr">
        <span class="code-lang">${lang}</span>
        <div class="code-btns">
          <button class="code-btn" onclick="cpCode('${id}')">📋 Copy</button>
          ${runnable   ? `<button class="code-btn run-btn" onclick="runCode('${id}','${lang}')">▶ Run</button>` : ''}
          ${artifactable ? `<button class="code-btn" onclick="openCodeArtifact('${id}','${lang}')">🖼️ Preview</button>` : ''}
        </div>
      </div>
      <pre><code id="${id}" class="hljs language-${lang}">${hi}</code></pre>
      <div id="roh_${id}" class="run-output-hdr">
        <span>📤 Output</span>
        <button class="code-btn" onclick="clrRun('${id}')">✕ Close</button>
      </div>
      <div id="ro_${id}" class="run-output"></div>
    </div>`;
  };

  marked.setOptions({ renderer, breaks:true, gfm:true });
  el.innerHTML = marked.parse(t);

  // Post-render: activate katex
  el.querySelectorAll('.katex-src').forEach(s => {
    try {
      katex.render(s.textContent, s, {
        throwOnError:false,
        displayMode: s.dataset.display === 'true'
      });
    } catch(e) {}
  });

  // Post-render: mermaid
  el.querySelectorAll('.mermaid-src').forEach(async s => {
    const mmId = s.nextElementSibling?.id;
    try {
      const { svg } = await mermaid.render('mmi_' + Math.random().toString(36).slice(2,8), s.textContent);
      if (mmId) {
        const target = document.getElementById(mmId);
        if (target) target.innerHTML = svg;
      }
      s.style.display = 'none';
    } catch(e) {}
  });
}

// ════════════════════════════════════════════════════════════════
// CODE ACTIONS
// ════════════════════════════════════════════════════════════════
function cpCode(id) {
  const txt = document.getElementById(id)?.innerText || '';
  navigator.clipboard.writeText(txt).then(() => toast('📋 Copied!', 'ok'));
}

function runCode(id, lang) {
  const code = document.getElementById(id)?.innerText || '';
  const roh  = el('roh_'+id);
  const ro   = el('ro_'+id);
  if (roh) roh.style.display = 'flex';
  if (ro)  ro.style.display = 'block';

  if (['javascript','js','typescript','ts'].includes(lang)) {
    const logs = [];
    const origLog   = console.log;
    const origErr   = console.error;
    const origWarn  = console.warn;
    const origInfo  = console.info;
    console.log  = (...a) => { logs.push('  ' + a.join(' ')); origLog(...a); };
    console.error= (...a) => { logs.push('❌ ' + a.join(' ')); origErr(...a); };
    console.warn = (...a) => { logs.push('⚠️ ' + a.join(' ')); origWarn(...a); };
    console.info = (...a) => { logs.push('ℹ️ ' + a.join(' ')); origInfo(...a); };
    try {
      const result = new Function(code)();
      if (result !== undefined) logs.push('→ ' + JSON.stringify(result, null, 2));
    } catch(e) { logs.push('❌ ' + e.message); }
    console.log=origLog; console.error=origErr; console.warn=origWarn; console.info=origInfo;
    if (ro) ro.textContent = logs.join('\n') || '(no output)';

  } else if (lang === 'html') {
    openCodeArtifact(id, 'html');

  } else {
    if (ro) ro.textContent = `ℹ️ ${lang} runs server-side. Copy and run locally.`;
  }
}

function clrRun(id) {
  const roh = el('roh_'+id);
  const ro  = el('ro_'+id);
  if (roh) roh.style.display = 'none';
  if (ro)  { ro.style.display = 'none'; ro.textContent = ''; }
}

function openCodeArtifact(id, lang) {
  const code = document.getElementById(id)?.innerText || '';
  openArtifact({ type: lang, title: lang.toUpperCase()+' Preview', content: code, lang });
}

// ════════════════════════════════════════════════════════════════
// ARTIFACT PANEL
// ════════════════════════════════════════════════════════════════
function openArtifact(artifact) {
  artifact.id = 'art_' + Date.now();
  S.artifacts.push(artifact);
  S.curArtifact = artifact.id;
  renderArtifactPanel();
  el('artifactPanel').classList.add('open');
  el('appRoot')?.querySelector('.main')?.classList.add('artifact-open');
}

function closeArtifact() {
  el('artifactPanel').classList.remove('open');
  el('appRoot')?.querySelector('.main')?.classList.remove('artifact-open');
}

function renderArtifactPanel() {
  const art = S.artifacts.find(a => a.id === S.curArtifact);
  if (!art) return;

  // Tabs
  el('artifactTabs').innerHTML = S.artifacts.map(a =>
    `<div class="artifact-tab ${a.id===S.curArtifact?'on':''}" onclick="switchArtifact('${a.id}')">${a.title}</div>`
  ).join('');

  // Toolbar
  const toolbarHtml = `
    <button class="art-tool on" onclick="artView('preview',this)">Preview</button>
    <button class="art-tool" onclick="artView('code',this)">Code</button>
    ${art.type==='html' ? '<button class="art-tool" onclick="artNewTab()">↗ New Tab</button>' : ''}
  `;
  el('artifactToolbar').innerHTML = toolbarHtml;

  renderArtifactContent(art, 'preview');
}

function artView(mode, btn) {
  el('artifactToolbar').querySelectorAll('.art-tool').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  const art = S.artifacts.find(a => a.id === S.curArtifact);
  if (art) renderArtifactContent(art, mode);
}

function renderArtifactContent(art, mode) {
  const body = el('artifactBody');
  if (!body) return;

  if (mode === 'code') {
    body.innerHTML = `<div class="art-code"><pre>${esc(art.content)}</pre></div>`;
    return;
  }

  // Preview
  if (['html','jsx'].includes(art.type)) {
    const iframe = document.createElement('iframe');
    iframe.sandbox = 'allow-scripts allow-same-origin';
    body.innerHTML = '';
    body.appendChild(iframe);
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    doc.open(); doc.write(art.content); doc.close();
  } else if (art.type === 'svg') {
    body.innerHTML = art.content;
  } else {
    body.innerHTML = `<div class="art-code">${esc(art.content)}</div>`;
  }
}

function switchArtifact(id) {
  S.curArtifact = id;
  renderArtifactPanel();
}

function artifactFullscreen() {
  const art = S.artifacts.find(a => a.id === S.curArtifact);
  if (!art) return;
  el('artifactFsTitle').textContent = art.title;
  const body = el('artifactFsBody');
  if (['html','jsx'].includes(art.type)) {
    const iframe = document.createElement('iframe');
    iframe.sandbox = 'allow-scripts allow-same-origin';
    body.innerHTML = '';
    body.appendChild(iframe);
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    doc.open(); doc.write(art.content); doc.close();
  } else {
    body.innerHTML = `<div style="padding:20px;font-family:monospace;white-space:pre-wrap;color:#eee">${esc(art.content)}</div>`;
  }
  el('artifactFs').classList.add('open');
}

function exitFullscreen() { el('artifactFs').classList.remove('open'); }

function artifactNewTab() {
  const art = S.artifacts.find(a => a.id === S.curArtifact);
  if (!art) return;
  const w = window.open('', '_blank');
  w.document.write(art.content);
  w.document.close();
}

function openArtifactFromMsg(btn) {
  const bbl = btn.closest('.bbl');
  const codeEl = bbl?.querySelector('code');
  if (codeEl) {
    openArtifact({
      type: 'html',
      title: 'Code Preview',
      content: codeEl.innerText,
      lang: 'html'
    });
  }
}

function detectArtifacts(text, msgEl) {
  // Auto-detect large HTML/code blocks and offer artifact
  const htmlMatch = text.match(/```html([\s\S]+?)```/i);
  if (htmlMatch && htmlMatch[1].length > 200) {
    // Already handled by render button
  }
}

// ════════════════════════════════════════════════════════════════
// IMAGE GENERATION
// ════════════════════════════════════════════════════════════════
let imgProv = 'flux';

function buildImgProviders() {
  const cont = el('imgProviders');
  if (!cont) return;
  cont.innerHTML = IMG_PROVIDERS.map(p =>
    `<button class="img-prov ${p.id===imgProv?'on':''}" id="ip_${p.id}" onclick="setImgProv('${p.id}',this)">${p.label}</button>`
  ).join('');
}

function buildPromptChips() {
  const cont = el('promptChips');
  if (!cont) return;
  cont.innerHTML = PROMPT_CHIPS.map(c =>
    `<span class="ipc" onclick="addImgPrompt('${c}')">${c}</span>`
  ).join('');
}

function setImgProv(p, btnEl) {
  imgProv = p;
  document.querySelectorAll('.img-prov').forEach(b => b.classList.remove('on'));
  btnEl.classList.add('on');
}

function addImgPrompt(txt) {
  const e = el('imgPrompt');
  if (!e) return;
  e.value = (e.value.trim() + (e.value.trim() ? ', ' : '') + txt);
}

async function genImg() {
  const prompt  = gV('imgPrompt').trim();
  if (!prompt) { toast('⚠️ Enter a prompt!', 'err'); return; }

  const w       = gV('imgW') || '1024';
  const h       = gV('imgH') || '1024';
  const neg     = gV('imgNeg').trim();
  const enhance = gV('imgEnhance') !== 'false';
  const seedVal = gV('imgSeed');
  const seed    = seedVal ? parseInt(seedVal) : Math.floor(Math.random() * 9999999);

  const resultEl  = el('imgResult');
  const progEl    = el('imgProg');
  const fillEl    = el('imgProgFill');
  const txtEl     = el('imgProgTxt');

  if (resultEl) resultEl.innerHTML = '';
  if (progEl)   progEl.style.display = 'block';

  // Progress animation
  let pct = 0;
  const iv = setInterval(() => {
    pct = Math.min(pct + (Math.random() * 6 + 2), 90);
    if (fillEl) fillEl.style.width = pct + '%';
    if (txtEl)  txtEl.textContent = pct<20?'🔄 Preparing…':pct<50?'🧠 AI generating…':pct<75?'🎨 Rendering pixels…':'✨ Finalizing details…';
  }, 400);

  const provObj = IMG_PROVIDERS.find(p => p.id === imgProv) || IMG_PROVIDERS[0];
  const model   = provObj.model;

  // Build Pollinations URL
  const params = new URLSearchParams({
    width:    w,
    height:   h,
    seed:     seed,
    model:    model,
    nologo:   'true',
    enhance:  enhance ? 'true' : 'false',
  });
  if (neg) params.set('negative_prompt', neg);

  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${params.toString()}`;

  try {
    await loadImgPromise(url, 120000);

    clearInterval(iv);
    if (fillEl) fillEl.style.width = '100%';
    if (txtEl)  txtEl.textContent = '✅ Done!';
    setTimeout(() => { if (progEl) progEl.style.display = 'none'; }, 700);

    if (resultEl) resultEl.innerHTML = `
      <div class="img-card">
        <img src="${url}" alt="${esc(prompt)}">
        <div class="img-info">${model} • ${w}×${h} • seed:${seed}</div>
      </div>
      <div class="img-actions">
        <a class="img-act primary" href="${url}" download="waheedgpt_${seed}.png" target="_blank">💾 Download</a>
        <button class="img-act" onclick="genImg()">🔄 Again</button>
        <button class="img-act" onclick="sendImgToChat('${url.replace(/'/g,"\\'")}','${esc(prompt)}',${seed})">💬 Chat</button>
        <button class="img-act" onclick="navigator.clipboard.writeText('${url}').then(()=>toast('URL Copied!','ok'))">🔗 Copy URL</button>
      </div>`;

    S.imgHistory.unshift({ url, prompt, seed, w, h, model, t:Date.now() });
    if (S.imgHistory.length > 12) S.imgHistory.pop();
    renderImgHistory();
    toast('✅ Image generated!', 'ok');

  } catch(err) {
    clearInterval(iv);
    if (progEl) progEl.style.display = 'none';
    if (resultEl) resultEl.innerHTML = `
      <div style="background:rgba(248,113,113,.1);border:1px solid var(--danger);border-radius:var(--rs);padding:16px">
        <div style="color:var(--danger);font-weight:700;margin-bottom:6px">❌ Generation Failed</div>
        <div style="color:var(--text2);font-size:13px;margin-bottom:8px">${esc(err.message)}</div>
        <div style="color:var(--text3);font-size:12px">💡 Try: shorter prompt, different model, or 512×512 size</div>
        <button onclick="genImg()" style="margin-top:10px;background:var(--accent);color:#fff;border:none;border-radius:var(--rs);padding:8px 16px;cursor:pointer">🔄 Retry</button>
      </div>`;
    toast('Image failed: ' + err.message, 'err');
  }
}

function loadImgPromise(url, timeout) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const tid = setTimeout(() => rej(new Error('Timeout — server too slow, try again')), timeout);
    img.onload  = () => { clearTimeout(tid); res(img); };
    img.onerror = () => { clearTimeout(tid); rej(new Error('Image failed to load — try simpler prompt or different model')); };
    img.src = url + '&nocache=' + Date.now();
  });
}

function renderImgHistory() {
  const wrap = el('imgHistWrap');
  if (!wrap || !S.imgHistory.length) return;
  wrap.innerHTML = `
    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--text3);margin:14px 0 8px">📸 Recent Generations</div>
    <div class="img-history">
      ${S.imgHistory.slice(0,8).map(h => `
        <div class="img-hist-item" onclick="sendImgToChat('${h.url.replace(/'/g,"\\'")}','${esc(h.prompt)}',${h.seed})" title="${esc(h.prompt)}">
          <img src="${h.url}" alt="${esc(h.prompt)}" loading="lazy">
        </div>`).join('')}
    </div>`;
}

function sendImgToChat(url, prompt, seed) {
  hide('welcomeEl');
  const div = document.createElement('div');
  div.className = 'msg ai';
  div.innerHTML = `<div class="ava ai">🧠</div>
    <div class="bbl"><div class="msg-content">
      <p>🎨 <strong>AI Generated Image</strong></p>
      <img src="${url}" alt="${esc(prompt)}" style="max-width:100%;border-radius:12px;margin:8px 0;border:1px solid var(--border)">
      <p style="font-size:12px;color:var(--text2);margin-top:4px">Prompt: <em>${esc(prompt)}</em> • Seed: ${seed}</p>
    </div></div>`;
  el('chatWrap').appendChild(div);
  scrollBot();
  const ch = S.chats[S.curChat];
  if (ch) { ch.msgs.push({role:'assistant',content:`🎨 Generated: ${prompt}\n![img](${url})`,time:Date.now()}); saveChats(); }
  closeM('imgModal'); toast('Image sent to chat!','ok');
}

// ════════════════════════════════════════════════════════════════
// VOICE INPUT / TTS
// ════════════════════════════════════════════════════════════════
let recog = null, recOn = false, ttsOn = false;

function togVoice() {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    toast('Voice not supported in this browser', 'err'); return;
  }
  if (recOn) { recog?.stop(); return; }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recog = new SR();
  recog.continuous = true;
  recog.interimResults = true;
  recog.lang = 'en-US';
  recog.onstart = () => {
    recOn = true;
    el('btnVoice').classList.add('rec');
    toast('🎙️ Listening…', 'inf');
  };
  recog.onresult = e => {
    let final = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal) final += e.results[i][0].transcript;
    }
    const inp = el('userInput');
    if (inp && final) { inp.value = (inp.value + final).trim(); autoSz(inp); }
  };
  recog.onend = () => {
    recOn = false;
    el('btnVoice')?.classList.remove('rec');
  };
  recog.onerror = e => {
    recOn = false;
    el('btnVoice')?.classList.remove('rec');
    toast('Voice error: ' + e.error, 'err');
  };
  recog.start();
}

function togTTS() {
  ttsOn = !ttsOn;
  el('btnTTS')?.classList.toggle('on', ttsOn);
  toast(ttsOn ? '🔊 TTS On' : '🔇 TTS Off', 'inf');
}

function speak(txt) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(txt);
  u.rate = 1; u.pitch = 1;
  const voices = speechSynthesis.getVoices();
  const pref = voices.find(v => v.lang.startsWith('en-US')) || voices[0];
  if (pref) u.voice = pref;
  speechSynthesis.speak(u);
}

function stripMd(text) {
  return text
    .replace(/```[\s\S]*?```/g, '[code block]')
    .replace(/[#*_`>\[\]]/g, '')
    .replace(/\n+/g, ' ')
    .trim();
}

// ════════════════════════════════════════════════════════════════
// TOGGLES
// ════════════════════════════════════════════════════════════════
function togWeb(forceOn) {
  S.web = forceOn !== undefined ? forceOn : !S.web;
  updWebBtns();
  toast(S.web ? '🌐 Web Search ON' : '🌐 Web Search OFF', 'inf');
}

function updWebBtns() {
  ['btnWebHdr','btnWebTb'].forEach(id => {
    el(id)?.classList.toggle('on', S.web);
  });
  const stat = el('webStatEl');
  if (stat) stat.style.display = S.web ? '' : 'none';
}

function togCodeMode(forceOn) {
  S.codeMode = forceOn !== undefined ? forceOn : !S.codeMode;
  el('btnCodeMode')?.classList.toggle('on', S.codeMode);
  el('userInput') && (el('userInput').placeholder = S.codeMode ? '// Describe code or paste error…' : 'Message WaheedGPT… (/ for commands)');
  toast(S.codeMode ? '💻 Code Mode ON' : '💻 Code Mode OFF', 'inf');
}

function cycleThinkLevel() {
  S.thinkLevel = (S.thinkLevel + 1) % THINK_LEVELS.length;
  updThinkPill();
  saveCfg();
  const tl = THINK_LEVELS[S.thinkLevel];
  toast(`${tl.icon} ${tl.label} Mode — ${tl.desc}`, 'inf');
}

function updThinkPill() {
  const pill = el('thinkPill');
  const icon = el('thinkIcon');
  const lbl  = el('thinkLabel');
  const tl   = THINK_LEVELS[S.thinkLevel];
  if (!pill) return;
  pill.className = 'think-level-pill ' + tl.cls;
  if (icon) icon.textContent = tl.icon;
  if (lbl)  lbl.textContent  = tl.label;
}

// ════════════════════════════════════════════════════════════════
// FILE UPLOAD
// ════════════════════════════════════════════════════════════════
function trigFile() { el('fileInp')?.click(); }

async function onFile(e) {
  const files = Array.from(e.target.files);
  for (const f of files) await processFile(f);
  e.target.value = '';
}

async function onDrop(e) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over');
  const files = Array.from(e.dataTransfer.files);
  for (const f of files) await processFile(f);
}

async function processFile(f) {
  return new Promise(resolve => {
    const reader = new FileReader();
    if (f.type.startsWith('image/')) {
      reader.onload = ev => {
        S.files.push({ name:f.name, content:ev.target.result, isImage:true });
        renderFilePrev(); resolve();
      };
      reader.readAsDataURL(f);
    } else if (f.type === 'application/pdf') {
      reader.onload = ev => {
        S.files.push({ name:f.name, content:`[PDF: ${f.name} — ${Math.round(f.size/1024)}KB — PDF content loaded]`, isImage:false });
        renderFilePrev(); resolve();
      };
      reader.readAsArrayBuffer(f);
    } else {
      reader.onload = ev => {
        let content = ev.target.result || '';
        if (content.length > 20000) content = content.slice(0,20000) + '\n...[truncated at 20K chars]';
        S.files.push({ name:f.name, content, isImage:false });
        renderFilePrev(); resolve();
      };
      reader.readAsText(f);
    }
  });
}

function renderFilePrev() {
  el('filePrev').innerHTML = S.files.map((f,i) => `
    <div class="file-chip">
      ${f.isImage ? `<img class="fc-preview" src="${f.content}">` : '📎'}
      <span class="fc-name">${esc(f.name)}</span>
      <button onclick="rmFile(${i})">✕</button>
    </div>`).join('');
}

function rmFile(i) { S.files.splice(i,1); renderFilePrev(); }

function onPaste(e) {
  // Handle image paste
  const items = Array.from(e.clipboardData?.items || []);
  const imgItem = items.find(it => it.type.startsWith('image/'));
  if (imgItem) {
    e.preventDefault();
    const blob = imgItem.getAsFile();
    processFile(new File([blob], 'pasted_image.png', { type:'image/png' }));
    toast('🖼️ Image pasted!', 'ok');
  }
}

// ════════════════════════════════════════════════════════════════
// MEMORY
// ════════════════════════════════════════════════════════════════
function extractMem(user, ai) {
  const patterns = [
    /(?:my name is|call me|i am called|i'm called)\s+([^.!?\n]{2,30})/i,
    /i(?:'m| am) (?:a |an )?([a-z][^.!?\n]{3,40})/i,
    /i (?:work|study|live|am) (?:at|in|as|from)\s+([^.!?\n]{2,40})/i,
    /i (?:love|like|prefer|enjoy|hate|dislike|use|speak|know)\s+([^.!?\n]{3,40})/i,
    /my (?:project|goal|app|company|startup|name)\s+(?:is|=)\s+([^.!?\n]{2,50})/i,
    /i am\s+(\d+)\s+years? old/i,
    /i(?:'m| am) from\s+([^.!?\n]{2,30})/i,
  ];
  for (const p of patterns) {
    const m = user.match(p);
    if (m && m[1]) {
      const fact = user.slice(0,100).trim();
      if (!S.memory.some(mem => mem.toLowerCase().includes(m[1].toLowerCase()))) {
        if (S.memory.length < 100) {
          S.memory.push(fact);
          saveMem(); updStats();
          return;
        }
      }
    }
  }
}

function addMem() {
  const v = gV('memInp').trim();
  if (!v) return;
  if (!S.memory.includes(v)) { S.memory.push(v); saveMem(); updStats(); }
  setV('memInp', '');
  renderMem();
  toast('🧬 Memory saved!', 'ok');
}

function clearMem() {
  if (!confirm('Clear all memory?')) return;
  S.memory = []; saveMem(); renderMem(); updStats();
  toast('Memory cleared', 'inf');
}

function rmMem(i) { S.memory.splice(i,1); saveMem(); renderMem(); updStats(); }

function renderMem() {
  const memEl = el('memList');
  if (!memEl) return;
  memEl.innerHTML = S.memory.length
    ? S.memory.map((m,i) => `
        <div class="mem-item">
          <span class="mi-num">${i+1}</span>
          <span class="mi-txt">${esc(m)}</span>
          <button class="mi-del" onclick="rmMem(${i})">✕</button>
        </div>`).join('')
    : '<p style="color:var(--text3);font-size:13px;padding:8px 0">No memories yet. Chat to build memory!</p>';
}

// ════════════════════════════════════════════════════════════════
// TRANSLATE
// ════════════════════════════════════════════════════════════════
function doTranslate() {
  const lang = gV('transLang');
  const txt  = gV('transText').trim();
  if (!txt) { toast('Enter text to translate','err'); return; }
  setV('userInput', `Translate the following text to ${lang}. Provide ONLY the translation:\n\n${txt}`);
  closeM('transModal');
  send();
}

// ════════════════════════════════════════════════════════════════
// COMMAND PALETTE
// ════════════════════════════════════════════════════════════════
const CMD_ITEMS = [
  {group:'Chat',    icon:'✏️', name:'New Chat',         desc:'Start fresh conversation',         key:'⌘K',    action:()=>newChat()},
  {group:'Chat',    icon:'🗑️', name:'Clear Chat',        desc:'Clear current conversation',       key:'',      action:()=>clearChat()},
  {group:'Chat',    icon:'🔄', name:'Retry Last',        desc:'Regenerate last AI response',      key:'',      action:()=>retryLast()},
  {group:'AI',      icon:'⚡', name:'Flash Mode',        desc:'Fast direct answers',              key:'',      action:()=>setThinkLevel(0)},
  {group:'AI',      icon:'💭', name:'Think Mode',        desc:'Brief reasoning',                  key:'',      action:()=>setThinkLevel(1)},
  {group:'AI',      icon:'🧠', name:'Deep Mode',         desc:'Multi-step analysis',              key:'',      action:()=>setThinkLevel(2)},
  {group:'AI',      icon:'🔮', name:'Ultra Mode',        desc:'Full planning pipeline',           key:'',      action:()=>setThinkLevel(3)},
  {group:'AI',      icon:'👁️', name:'God Mode',         desc:'Maximum intelligence',             key:'',      action:()=>setThinkLevel(4)},
  {group:'Tools',   icon:'🌐', name:'Toggle Web Search', desc:'Enable/disable real-time search',  key:'',      action:()=>togWeb()},
  {group:'Tools',   icon:'💻', name:'Code Mode',         desc:'Optimize for coding',              key:'',      action:()=>togCodeMode()},
  {group:'Tools',   icon:'🎨', name:'Image Generator',   desc:'Create AI images',                 key:'⌘I',    action:()=>openM('imgModal')},
  {group:'Tools',   icon:'🌍', name:'Translate',         desc:'Translate text',                   key:'',      action:()=>openM('transModal')},
  {group:'Data',    icon:'🧬', name:'Memory',            desc:'View and edit AI memory',          key:'⌘M',    action:()=>openM('memModal')},
  {group:'Data',    icon:'📊', name:'Analytics',         desc:'Usage statistics',                 key:'',      action:()=>openM('analyticsModal')},
  {group:'Data',    icon:'💾', name:'Export JSON',       desc:'Export all chats',                 key:'',      action:()=>exportChats()},
  {group:'Data',    icon:'📝', name:'Export Markdown',   desc:'Export as markdown',               key:'',      action:()=>exportMD()},
  {group:'Data',    icon:'🖨️', name:'Print Chat',        desc:'Print current chat',               key:'',      action:()=>printChat()},
  {group:'Settings',icon:'⚙️', name:'Settings',          desc:'Configure API, model, etc.',       key:'⌘,',    action:()=>openM('settingsModal')},
  {group:'Settings',icon:'🤖', name:'Change Model',      desc:'Select AI model',                  key:'',      action:()=>openM('modelModal')},
  {group:'Settings',icon:'🎭', name:'Change Persona',    desc:'Select AI persona',                key:'',      action:()=>openM('personaModal')},
  {group:'Settings',icon:'📲', name:'Install App',       desc:'Install as PWA on device',         key:'',      action:()=>installPWA()},
];

function buildCmdList() {
  // Initial full list
  renderCmdList(CMD_ITEMS);
}

function renderCmdList(items) {
  const cont = el('cmdList');
  if (!cont) return;

  // Group
  const groups = {};
  items.forEach(it => {
    if (!groups[it.group]) groups[it.group] = [];
    groups[it.group].push(it);
  });

  cont.innerHTML = Object.entries(groups).map(([g, its]) => `
    <div class="cmd-group">${g}</div>
    ${its.map((it, i) => `
      <div class="cmd-item" onclick="execCmd(${CMD_ITEMS.indexOf(it)})">
        <span class="cmd-item-icon">${it.icon}</span>
        <div class="cmd-item-info">
          <div class="cmd-item-name">${it.name}</div>
          <div class="cmd-item-desc">${it.desc}</div>
        </div>
        ${it.key ? `<span class="cmd-item-key">${it.key}</span>` : ''}
      </div>`).join('')}
  `).join('');
}

function filterCmd(q) {
  if (!q.trim()) { renderCmdList(CMD_ITEMS); return; }
  const lq = q.toLowerCase();
  const filtered = CMD_ITEMS.filter(it =>
    it.name.toLowerCase().includes(lq) ||
    it.desc.toLowerCase().includes(lq) ||
    it.group.toLowerCase().includes(lq)
  );
  renderCmdList(filtered);
}

function cmdNav(e) {
  const items = el('cmdList').querySelectorAll('.cmd-item');
  const focused = el('cmdList').querySelector('.cmd-item.focused');
  let idx = -1;
  items.forEach((it,i) => { if (it === focused) idx = i; });

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    items.forEach(it => it.classList.remove('focused'));
    items[Math.min(idx+1, items.length-1)]?.classList.add('focused');
    items[Math.min(idx+1, items.length-1)]?.scrollIntoView({block:'nearest'});
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    items.forEach(it => it.classList.remove('focused'));
    items[Math.max(idx-1,0)]?.classList.add('focused');
    items[Math.max(idx-1,0)]?.scrollIntoView({block:'nearest'});
  } else if (e.key === 'Enter') {
    const foc = el('cmdList').querySelector('.cmd-item.focused');
    if (foc) foc.click();
    else if (items[0]) items[0].click();
  }
}

function execCmd(idx) {
  CMD_ITEMS[idx]?.action();
  closeCmd();
}

function openCmd() {
  el('cmdOverlay').classList.add('open');
  el('cmdInput').value = '';
  renderCmdList(CMD_ITEMS);
  setTimeout(() => el('cmdInput').focus(), 50);
}

function closeCmd() {
  el('cmdOverlay').classList.remove('open');
}

function setThinkLevel(n) {
  S.thinkLevel = n;
  updThinkPill();
  saveCfg();
  const tl = THINK_LEVELS[n];
  toast(`${tl.icon} ${tl.label} Mode`, 'inf');
}

// ════════════════════════════════════════════════════════════════
// SLASH COMMANDS
// ════════════════════════════════════════════════════════════════
function showSlashMenu(val) {
  const q = val.slice(1).toLowerCase();
  const filtered = SLASH_COMMANDS.filter(c =>
    c.name.includes('/'+q) || c.desc.toLowerCase().includes(q)
  );
  const menu = el('slashMenu');
  if (!filtered.length || !val.startsWith('/')) { menu.style.display='none'; return; }

  menu.style.display = 'block';
  menu.innerHTML = filtered.map((c,i) => `
    <div class="slash-item ${i===0?'focused':''}" onclick="execSlash(${SLASH_COMMANDS.indexOf(c)})">
      <span class="slash-item-icon">${c.icon}</span>
      <div>
        <div class="slash-item-name">${c.name}</div>
        <div class="slash-item-desc">${c.desc}</div>
      </div>
    </div>`).join('');
}

function execSlash(idx) {
  el('slashMenu').style.display = 'none';
  setV('userInput','');
  SLASH_COMMANDS[idx]?.action();
  el('userInput')?.focus();
}

// ════════════════════════════════════════════════════════════════
// AUTOCOMPLETE
// ════════════════════════════════════════════════════════════════
function tryAutocomplete(val) {
  if (!val || val.length < 4 || val.startsWith('/')) {
    el('autocompleteBar').style.display = 'none';
    return;
  }
  const lv = val.toLowerCase();
  const match = AUTOCOMPLETE_DB.find(s => s.toLowerCase().startsWith(lv) && s.length > val.length);
  if (match) {
    el('autocompleteText').textContent = match;
    el('autocompleteBar').style.display = 'flex';
    S.acAccepted = false;
  } else {
    el('autocompleteBar').style.display = 'none';
  }
}

function acceptAutocomplete() {
  const txt = el('autocompleteText')?.textContent;
  if (txt) {
    setV('userInput', txt + ' ');
    el('autocompleteBar').style.display = 'none';
    S.acAccepted = true;
    el('userInput')?.focus();
  }
}

// ════════════════════════════════════════════════════════════════
// CONTEXT MENU (right-click on chat)
// ════════════════════════════════════════════════════════════════
function onCtxMenu(e) {
  const sel = window.getSelection()?.toString()?.trim();
  if (!sel) return;
  S.selectedText = sel;
  e.preventDefault();
  const menu = el('ctxMenu');
  if (!menu) return;
  menu.classList.add('open');
  menu.style.left = Math.min(e.clientX, window.innerWidth-180) + 'px';
  menu.style.top  = Math.min(e.clientY, window.innerHeight-200) + 'px';
}

function ctxAction(action) {
  el('ctxMenu').classList.remove('open');
  const txt = S.selectedText;
  if (!txt) return;
  const prompts = {
    explain:   `Explain this in detail:\n\n"${txt}"`,
    fix:       `Fix and improve this:\n\n"${txt}"`,
    translate: `Translate this to the most appropriate language:\n\n"${txt}"`,
    summarize: `Summarize this concisely:\n\n"${txt}"`,
    code:      `Convert this to working code:\n\n"${txt}"`,
    expand:    `Expand and elaborate on this:\n\n"${txt}"`,
  };
  setV('userInput', prompts[action] || txt);
  send();
}

// ════════════════════════════════════════════════════════════════
// WEB SEARCH INDICATORS
// ════════════════════════════════════════════════════════════════
function appendSearchingBadge() {
  const div = document.createElement('div');
  div.id = 'searchBadge';
  div.className = 'msg ai';
  div.innerHTML = `<div class="ava ai">🌐</div>
    <div class="thinking"><div class="t-dots"><span></span><span></span><span></span></div>
    <div><div>Searching the web…</div><div class="thinking-label">Wikipedia • Google • DuckDuckGo</div></div></div>`;
  el('chatWrap').appendChild(div);
  scrollBot();
}

function removeSearchingBadge() {
  el('searchBadge')?.remove();
}

// ════════════════════════════════════════════════════════════════
// MSG ACTIONS
// ════════════════════════════════════════════════════════════════
function copyBbl(btn) {
  const txt = btn.closest('.bbl').querySelector('.msg-content').innerText;
  navigator.clipboard.writeText(txt).then(() => toast('📋 Copied!', 'ok'));
}

function speakBbl(btn) {
  const txt = btn.closest('.bbl').querySelector('.msg-content').innerText;
  speak(stripMd(txt).slice(0,1000));
}

function retryBbl(btn) {
  const ch = S.chats[S.curChat];
  if (!ch) return;
  if (ch.msgs[ch.msgs.length-1]?.role === 'assistant') {
    ch.msgs.pop();
    btn.closest('.msg').remove();
    saveChats();
    const lu = [...ch.msgs].reverse().find(m => m.role==='user');
    if (lu) { setV('userInput', lu.content); send(); }
  }
}

function retryLast() {
  const ch = S.chats[S.curChat];
  if (!ch?.msgs.length) return;
  const msgs = ch.msgs;
  if (msgs[msgs.length-1]?.role === 'assistant') {
    ch.msgs.pop(); saveChats();
    const lastUser = [...msgs].reverse().find(m => m.role==='user');
    if (lastUser) {
      // Remove last AI bubble from UI
      const allMsgs = el('chatWrap').querySelectorAll('.msg.ai');
      allMsgs[allMsgs.length-1]?.remove();
      setV('userInput', lastUser.content);
      send();
    }
  }
}

function editBbl(btn) {
  const c = btn.closest('.bbl').querySelector('.msg-content');
  c.contentEditable = 'true';
  c.focus();
  c.style.outline = '1px solid var(--accent)';
  c.style.borderRadius = '4px';
  c.addEventListener('blur', () => {
    c.contentEditable = 'false';
    c.style.outline = '';
  }, { once:true });
}

function deleteBbl(btn) {
  const msgEl = btn.closest('.msg');
  const msgIdx = Array.from(el('chatWrap').querySelectorAll('.msg')).indexOf(msgEl);
  const ch = S.chats[S.curChat];
  if (ch && msgIdx >= 0) { ch.msgs.splice(msgIdx,1); saveChats(); }
  msgEl.style.animation = 'fadeOut .2s ease forwards';
  setTimeout(() => msgEl.remove(), 200);
}

// ════════════════════════════════════════════════════════════════
// PERSONA & MODEL BUILDERS
// ════════════════════════════════════════════════════════════════
function buildPersonaGrid() {
  const cont = el('personaGrid');
  if (!cont) return;
  cont.innerHTML = PERSONAS.map(p => `
    <div class="p-card ${S.persona===p.id?'on':''}" onclick="setPer('${p.id}','${p.icon} ${p.name}',${JSON.stringify(p.prompt)},this)">
      <div class="p-icon">${p.icon}</div>
      <div class="p-name">${p.name}</div>
      <div class="p-desc">${p.desc}</div>
    </div>`).join('');
}

function setPer(id, label, prompt, elCard) {
  S.persona = id; S.personaLabel = label; S.personaPrompt = prompt;
  document.querySelectorAll('.p-card').forEach(c => c.classList.remove('on'));
  elCard.classList.add('on');
  saveCfg();
  toast('🎭 Persona: ' + label, 'ok');
  closeM('personaModal');
}

function buildModelList() {
  const cont = el('modelList');
  if (!cont) return;
  cont.innerHTML = MODELS.map(m => `
    <div class="model-card ${S.model===m.id?'on':''}" onclick="pickModel('${m.id}',this)">
      <div style="flex:1">
        <div class="mc-name">${m.name}</div>
        <div class="mc-desc">${m.desc}${m.ctx ? ' • ' + (m.ctx>=1000000 ? (m.ctx/1000000).toFixed(1)+'M' : Math.round(m.ctx/1000)+'K') + ' ctx' : ''}</div>
      </div>
      <span class="mc-tag ${m.tag==='free'?'tag-free':'tag-pro'}">${m.tag.toUpperCase()}</span>
    </div>`).join('');
}

function pickModel(id, elCard) {
  S.model = id;
  document.querySelectorAll('.model-card').forEach(c => c.classList.remove('on'));
  elCard.classList.add('on');
  setV('cfgModel', id);
  el('modelLabel') && (el('modelLabel').textContent = id.split('/').pop());
  saveCfg();
  closeM('modelModal');
  toast('🤖 Model: ' + id.split('/').pop(), 'ok');
}

// ════════════════════════════════════════════════════════════════
// ANALYTICS
// ════════════════════════════════════════════════════════════════
function showAnalytics() {
  const allMsgs = Object.values(S.chats).reduce((a,c) => a+c.msgs.length, 0);
  const userMsgs = Object.values(S.chats).reduce((a,c) => a+c.msgs.filter(m=>m.role==='user').length, 0);
  const aiMsgs   = allMsgs - userMsgs;
  const totalChars = Object.values(S.chats).reduce((a,c) => a+c.msgs.reduce((b,m)=>b+m.content.length,0), 0);
  const sessionSecs = Math.floor((Date.now()-S.sessionStart)/1000);

  const body = el('analyticsBody');
  if (!body) return;

  body.innerHTML = `
    <div class="analytics-grid">
      ${[
        ['💬', Object.keys(S.chats).length, 'Total Chats'],
        ['📨', allMsgs, 'Total Messages'],
        ['👤', userMsgs, 'Your Messages'],
        ['🤖', aiMsgs, 'AI Responses'],
        ['🧬', S.memory.length, 'Memory Facts'],
        ['⚡', '~'+Math.round(S.totalTok), 'Tokens Used'],
        ['📝', Math.round(totalChars/1000)+'K', 'Total Chars'],
        ['⏱️', Math.floor(sessionSecs/60)+'m '+sessionSecs%60+'s', 'Session Time'],
        ['🎨', S.imgHistory.length, 'Images Made'],
      ].map(([icon,val,label]) => `
        <div class="analytics-card">
          <div style="font-size:22px;margin-bottom:4px">${icon}</div>
          <div class="analytics-val">${val}</div>
          <div class="analytics-label">${label}</div>
        </div>`).join('')}
    </div>
    <div style="margin-top:14px">
      <div class="mlabel">📅 Session Started</div>
      <div style="font-size:13px;color:var(--text2)">${new Date(S.sessionStart).toLocaleString()}</div>
    </div>
    <div style="margin-top:12px">
      <div class="mlabel">📊 Message Distribution</div>
      <canvas id="msgChart" height="120"></canvas>
    </div>
    <div style="margin-top:12px">
      <div class="mlabel">💬 Recent Chats</div>
      ${Object.values(S.chats).slice(-5).reverse().map(c =>
        `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);font-size:12.5px">
          <span style="color:var(--text2)">${esc(c.title.slice(0,40))}</span>
          <span style="color:var(--text3)">${c.msgs.length} msgs</span>
        </div>`).join('')}
    </div>`;

  // Chart
  setTimeout(() => {
    const canvas = el('msgChart');
    if (!canvas || !window.Chart) return;
    // Destroy existing if any
    Chart.getChart(canvas) && Chart.getChart(canvas).destroy();
    new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Your Messages', 'AI Responses'],
        datasets: [{ data:[userMsgs, aiMsgs], backgroundColor:['#7c6af7','#06b6d4'], borderColor:'#13131f', borderWidth:2 }]
      },
      options: {
        responsive:true, maintainAspectRatio:false,
        plugins: { legend:{ labels:{ color:'#8888aa', font:{size:12} } } }
      }
    });
  }, 100);
}

// ════════════════════════════════════════════════════════════════
// EXPORT / IMPORT / PRINT
// ════════════════════════════════════════════════════════════════
function showExportMenu() {
  const m = el('exportMenu') || createExportMenu();
  m.classList.toggle('open');
}

function createExportMenu() {
  const m = document.createElement('div');
  m.className = 'export-menu'; m.id = 'exportMenu';
  m.style.cssText = 'bottom:60px;left:10px;position:fixed;z-index:2000';
  m.innerHTML = `
    <button class="export-item" onclick="exportChats();closeExportMenu()">💾 Export JSON</button>
    <button class="export-item" onclick="exportMD();closeExportMenu()">📝 Export Markdown</button>
    <button class="export-item" onclick="printChat();closeExportMenu()">🖨️ Print Chat</button>
    <button class="export-item" onclick="importChats();closeExportMenu()">📂 Import JSON</button>`;
  document.body.appendChild(m);
  return m;
}

function closeExportMenu() { el('exportMenu')?.classList.remove('open'); }

function exportChats() {
  const blob = new Blob([JSON.stringify({ chats:S.chats, memory:S.memory, v:4, date:new Date().toISOString() }, null,2)], { type:'application/json' });
  dlBlob(blob, `waheedgpt4_${Date.now()}.json`);
  toast('✅ Exported!', 'ok');
}

function exportMD() {
  const ch = S.chats[S.curChat];
  if (!ch) return;
  let md = `# ${ch.title}\n\n*Exported from WaheedGPT Ultra v4 — ${new Date().toLocaleString()}*\n\n---\n\n`;
  ch.msgs.forEach(m => {
    const role = m.role === 'user' ? '**You**' : '**WaheedGPT**';
    md += `### ${role}\n${m.content}\n\n---\n\n`;
  });
  dlBlob(new Blob([md],{type:'text/markdown'}), `chat_${Date.now()}.md`);
  toast('📝 Markdown exported!', 'ok');
}

function printChat() {
  const ch = S.chats[S.curChat];
  if (!ch) return;
  const w = window.open('','_blank');
  let html = `<!DOCTYPE html><html><head><title>${esc(ch.title)}</title>
    <style>body{font-family:system-ui,sans-serif;max-width:800px;margin:0 auto;padding:20px;color:#111}
    .msg{margin:16px 0;padding:12px 16px;border-radius:10px}
    .user{background:#e8e8ff;text-align:right}.ai{background:#f5f5f5}
    .role{font-size:11px;font-weight:700;text-transform:uppercase;margin-bottom:6px;color:#666}
    pre{background:#1a1a2e;color:#eee;padding:12px;border-radius:8px;overflow-x:auto}
    h1{font-size:14px;color:#888;border-bottom:1px solid #ddd;padding-bottom:8px}</style>
    </head><body><h1>${esc(ch.title)} — WaheedGPT Ultra v4</h1>`;
  ch.msgs.forEach(m => {
    html += `<div class="msg ${m.role==='user'?'user':'ai'}">
      <div class="role">${m.role==='user'?'You':'WaheedGPT'}</div>
      <div>${esc(m.content).replace(/\n/g,'<br>')}</div></div>`;
  });
  html += '</body></html>';
  w.document.write(html); w.document.close(); w.print();
}

function importChats() {
  const inp = document.createElement('input');
  inp.type='file'; inp.accept='.json';
  inp.onchange = e => {
    const f = e.target.files[0]; if(!f) return;
    const r = new FileReader();
    r.onload = ev => {
      try {
        const d = JSON.parse(ev.target.result);
        if (d.chats) { Object.assign(S.chats,d.chats); saveChats(); renderSbList(); }
        if (d.memory) { S.memory = [...new Set([...S.memory,...d.memory])]; saveMem(); }
        toast('✅ Imported!','ok'); updStats();
      } catch { toast('Invalid file','err'); }
    };
    r.readAsText(f);
  };
  inp.click();
}

function nukeClear() {
  if (!confirm('Delete ALL chats and memory? This cannot be undone.')) return;
  S.chats={}; S.memory=[];
  saveChats(); saveMem();
  newChat(); renderMem(); updStats();
  toast('All data cleared','inf');
}

function dlBlob(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href), 3000);
}

// ════════════════════════════════════════════════════════════════
// PWA INSTALL
// ════════════════════════════════════════════════════════════════
function installPWA() {
  if (S.deferredPrompt) {
    S.deferredPrompt.prompt();
    S.deferredPrompt.userChoice.then(r => {
      if (r.outcome==='accepted') toast('📲 App installed!','ok');
      S.deferredPrompt = null;
      el('pwaBtn') && (el('pwaBtn').style.display='none');
    });
  } else {
    toast('📲 Open in browser → Add to Home Screen to install','inf');
  }
}

// ════════════════════════════════════════════════════════════════
// API KEY TEST
// ════════════════════════════════════════════════════════════════
async function testKey() {
  const key = gV('cfgKey').trim();
  if (!key) { toast('Enter API key first','err'); return; }
  toast('Testing key…','inf');
  try {
    const res = await fetch('https://openrouter.ai/api/v1/auth/key', {
      headers:{ 'Authorization':'Bearer '+key }
    });
    const d = await res.json();
    if (d.data) {
      toast(`✅ Valid! Credits: $${(d.data.limit_remaining||0).toFixed(4)}`,'ok');
    } else {
      toast('❌ Invalid key','err');
    }
  } catch(e) {
    toast('❌ Test failed: '+e.message,'err');
  }
}

// ════════════════════════════════════════════════════════════════
// AUTO-CATEGORIZE CHAT
// ════════════════════════════════════════════════════════════════
function autoCategorizechat(txt, ch) {
  const lw = txt.toLowerCase();
  if (/\b(code|python|javascript|function|bug|error|debug|api|class|react|html|css)\b/.test(lw)) ch.category='code';
  else if (/\b(write|story|poem|essay|creative|fiction|narrative)\b/.test(lw))  ch.category='creative';
  else if (/\b(research|analyze|study|data|statistics|science|medical)\b/.test(lw)) ch.category='research';
  else if (/\b(translate|urdu|hindi|arabic|french|spanish)\b/.test(lw)) ch.category='translate';
  else ch.category='general';
  saveChats();
}

// ════════════════════════════════════════════════════════════════
// SUGGESTIONS
// ════════════════════════════════════════════════════════════════
function buildSuggs(lastMsg) {
  const opts = [
    'Explain in more detail','Give a code example',
    'Summarize briefly','Translate to Urdu',
    'What are the pros and cons?','Give me 3 alternatives',
    'More examples please','What could go wrong?'
  ];
  const suggs = el('suggs');
  if (!suggs) return;
  suggs.innerHTML = opts.slice(0,4).map(s =>
    `<button class="sug" onclick="qSug('${esc(s)}')">${s}</button>`
  ).join('');
}

function qSug(t) {
  setV('userInput', t);
  el('suggs').innerHTML = '';
  send();
}

// ════════════════════════════════════════════════════════════════
// STATS & CLOCK
// ════════════════════════════════════════════════════════════════
function updStats() {
  const ch = S.chats[S.curChat];
  el('sMsgs')    && (el('sMsgs').textContent    = ch?.msgs?.length || 0);
  el('sMem')     && (el('sMem').textContent      = S.memory.length);
  el('sModel')   && (el('sModel').textContent    = S.model.split('/').pop());
  el('sTemp')    && (el('sTemp').textContent     = parseFloat(S.temp).toFixed(2));
  el('sTokens')  && (el('sTokens').textContent   = '~'+Math.round(S.totalTok));
}

function startClock() {
  setInterval(() => {
    const now = new Date();
    el('sClock')   && (el('sClock').textContent   = now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'}));
    const sec = Math.floor((Date.now()-S.sessionStart)/1000);
    el('sSession') && (el('sSession').textContent = Math.floor(sec/60)+'m '+sec%60+'s');
  }, 1000);
}

// ════════════════════════════════════════════════════════════════
// WELCOME CHIPS
// ════════════════════════════════════════════════════════════════
function buildChips() {
  const cont = el('wChips');
  if (!cont) return;
  cont.innerHTML = CHIPS.map(c =>
    `<button class="w-chip" onclick="qPrompt(${JSON.stringify(c)})">${c}</button>`
  ).join('');
}

function qPrompt(t) { setV('userInput',t); send(); }

// ════════════════════════════════════════════════════════════════
// INPUT HANDLERS
// ════════════════════════════════════════════════════════════════
function onKey(e) {
  // Tab = accept autocomplete
  if (e.key === 'Tab' && el('autocompleteBar').style.display !== 'none') {
    e.preventDefault();
    acceptAutocomplete();
    return;
  }
  // Slash menu navigation
  const slashOpen = el('slashMenu').style.display !== 'none';
  if (slashOpen) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const items = el('slashMenu').querySelectorAll('.slash-item');
      const foc   = el('slashMenu').querySelector('.slash-item.focused');
      let idx = -1; items.forEach((it,i) => { if(it===foc) idx=i; });
      items.forEach(it => it.classList.remove('focused'));
      if (e.key==='ArrowDown') items[Math.min(idx+1,items.length-1)]?.classList.add('focused');
      else items[Math.max(idx-1,0)]?.classList.add('focused');
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const foc = el('slashMenu').querySelector('.slash-item.focused');
      if (foc) foc.click(); return;
    }
    if (e.key === 'Escape') { el('slashMenu').style.display='none'; return; }
  }
  // Send on Enter
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
}

function onInput(inputEl) {
  autoSz(inputEl);
  updTok();
  const val = inputEl.value;

  // Slash commands
  if (val.startsWith('/')) {
    showSlashMenu(val);
    el('autocompleteBar').style.display='none';
    return;
  } else {
    el('slashMenu').style.display='none';
  }

  // Autocomplete (debounced)
  clearTimeout(S.acTimeout);
  S.acTimeout = setTimeout(() => tryAutocomplete(val), 400);
}

// ════════════════════════════════════════════════════════════════
// SETTINGS TABS
// ════════════════════════════════════════════════════════════════
function switchStab(btn, id) {
  document.querySelectorAll('.stab').forEach(b => b.classList.remove('on'));
  document.querySelectorAll('.stab-content').forEach(c => c.classList.remove('on'));
  btn.classList.add('on');
  el('stab-'+id)?.classList.add('on');
}

// ════════════════════════════════════════════════════════════════
// SIDEBAR / MOBILE
// ════════════════════════════════════════════════════════════════
function toggleSb() {
  const sb = el('sb');
  if (window.innerWidth <= 768) {
    sb.classList.toggle('mob-open');
    el('sbOv').classList.toggle('open', sb.classList.contains('mob-open'));
  } else {
    sb.classList.toggle('closed');
  }
}

function closeMobSb() {
  el('sb').classList.remove('mob-open');
  el('sbOv').classList.remove('open');
}

function bnSwitch(btn) {
  document.querySelectorAll('.bnav-item').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
}

// ════════════════════════════════════════════════════════════════
// MODAL HELPERS
// ════════════════════════════════════════════════════════════════
function openM(id) {
  document.querySelectorAll('.overlay').forEach(o => o.classList.remove('open'));
  el(id)?.classList.add('open');
  if (id==='memModal')       renderMem();
  if (id==='analyticsModal') showAnalytics();
  if (id==='imgModal')       renderImgHistory();
  if (id==='personaModal')   buildPersonaGrid();
  if (id==='modelModal')     buildModelList();
}

function closeM(id) { el(id)?.classList.remove('open'); }

// ════════════════════════════════════════════════════════════════
// GLOBAL KEYBOARD SHORTCUTS
// ════════════════════════════════════════════════════════════════
function onGlobalKey(e) {
  if (e.key === 'Escape') {
    closeCmd();
    el('clarifyOverlay')?.classList.remove('open');
    el('ctxMenu')?.classList.remove('open');
    el('artifactFs')?.classList.remove('open');
    document.querySelectorAll('.overlay.open').forEach(o => o.classList.remove('open'));
    return;
  }
  if (e.ctrlKey || e.metaKey) {
    switch(e.key) {
      case 'k': e.preventDefault(); newChat();               break;
      case 'p': e.preventDefault(); openCmd();               break;
      case ',': e.preventDefault(); openM('settingsModal');  break;
      case 'i': e.preventDefault(); openM('imgModal');       break;
      case 'm': e.preventDefault(); openM('memModal');       break;
      case '/': e.preventDefault(); setV('userInput','/'); el('userInput')?.focus(); showSlashMenu('/'); break;
    }
  }
}

function onGlobalClick(e) {
  // Close context menu
  if (!e.target.closest('.ctx-menu')) {
    el('ctxMenu')?.classList.remove('open');
  }
  // Close export menu
  if (!e.target.closest('#exportMenu') && !e.target.closest('.sb-btn')) {
    el('exportMenu')?.classList.remove('open');
  }
}

// ════════════════════════════════════════════════════════════════
// DOM HELPERS
// ════════════════════════════════════════════════════════════════
function el(id)       { return document.getElementById(id); }
function gV(id)       { return el(id)?.value ?? ''; }
function setV(id,v)   { const e=el(id); if(e) e.value=v; }
function gChk(id)     { return el(id)?.checked ?? false; }
function setChk(id,v) { const e=el(id); if(e) e.checked=v; }
function show(id)     { const e=el(id); if(e) e.style.display=''; }
function hide(id)     { const e=el(id); if(e) e.style.display='none'; }
function esc(s)       { return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function sleep(ms)    { return new Promise(r => setTimeout(r,ms)); }
function scrollBot()  { const a=el('chatArea'); if(a) a.scrollTop=a.scrollHeight; }
function autoSz(e)    { e.style.height='auto'; e.style.height=Math.min(e.scrollHeight,180)+'px'; }
function updTok()     { const e=el('tokCount'); if(e) e.textContent=Math.round((gV('userInput').length)/4); }

// ════════════════════════════════════════════════════════════════
// TOAST
// ════════════════════════════════════════════════════════════════
function toast(msg, type='inf') {
  const cont = el('toasts');
  if (!cont) return;
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.textContent = msg;
  cont.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; t.style.transition='opacity .3s'; setTimeout(()=>t.remove(),300); }, 3000);
}

// ════════════════════════════════════════════════════════════════
// BOOT
// ════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', boot);


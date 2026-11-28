const el = id => document.getElementById(id);
const panel = el('grove-chat');
const status = el('chat-status');
const draft = el('chat-input');
const voiceMode = el('voice-mode');
const installed = el('installed-voice');
const speech = window.speechSynthesis;
const messages = [];
const prompt = 'You are Grove, an AI reflection companion. In plain English, acknowledge the specific experience, offer a short reflection or one gentle question. Be concise and avoid diagnoses, treatment instructions, or claiming to be a human or therapist. If someone may be in immediate danger, encourage contacting local emergency services and a trusted person nearby. Never suggest that this chat can monitor someone or contact help.';
let engine;
let busy = false;
let voices = [];
let revision = 0;
const choices = { male: '', female: '' };

function availableVoices() {
  voices = (speech?.getVoices() || []).filter(v => v.localService);
  const male = /\b(male|david|mark|george|james|daniel|ravi|alex|aaron|guy)\b/i;
  const female = /\b(female|zira|hazel|susan|samantha|karen|heera|veena|aria|jenny)\b/i;
  const english = voices.filter(v => /^en/i.test(v.lang));
  const mode = voiceMode.value;
  const match = english.find(v => (mode === 'male' ? male : female).test(v.name));
  const preferred = voices.find(v => choices[mode] === v.voiceURI) || match || english[0] || voices[0];
  installed.replaceChildren(...voices.map(v => new Option(v.name + ' (' + v.lang + ')', v.voiceURI)));
  if (preferred) installed.value = preferred.voiceURI;
  const enabled = !!preferred && mode !== 'off';
  installed.disabled = el('preview-voice').disabled = !enabled;
  el('voice-info').textContent = mode === 'off' ? 'Choose a voice to enable spoken replies.' :
    !preferred ? 'No local voice is available yet. Enable a device speech voice, or use text chat.' :
    match || choices[mode] ? 'Preview or choose another installed voice.' : 'Using an available device voice with an adjusted pitch. You can choose another voice above.';
}

function speak(text) {
  if (!speech || voiceMode.value === 'off' || !panel.open) return;
  const voice = voices.find(v => v.voiceURI === installed.value);
  if (!voice) return;
  speech.cancel();
  const line = new SpeechSynthesisUtterance(text);
  line.voice = voice;
  line.lang = voice.lang;
  line.rate = 0.96;
  line.pitch = voiceMode.value === 'male' ? 0.9 : 1.08;
  line.onerror = e => {
    if (!['interrupted', 'canceled'].includes(e.error)) el('voice-info').textContent = 'Audio playback failed. Try another installed voice.';
  };
  speech.speak(line);
}

function display(role, text) {
  const row = document.createElement('div');
  row.className = 'chat-line ' + role;
  const label = document.createElement('strong');
  label.textContent = role === 'user' ? 'You' : 'Grove · AI';
  row.append(label, document.createTextNode(text));
  el('chat-log').append(row);
  el('chat-log').scrollTop = el('chat-log').scrollHeight;
}

async function loadEngine(turn) {
  if (engine) return engine;
  if (!navigator.gpu || !(await navigator.gpu.requestAdapter())) {
    throw new Error('gpu');
  }
  const { CreateMLCEngine } = await import('https://esm.run/@mlc-ai/web-llm@0.2.79');
  engine = await CreateMLCEngine('Llama-3.2-1B-Instruct-q4f32_1-MLC', {
    initProgressCallback: progress => {
      if (turn === revision) status.textContent = progress.text;
    }
  });
  return engine;
}

el('chat-form').addEventListener('submit', async event => {
  event.preventDefault();
  const input = draft.value.trim();
  if (!input || busy) return;
  const turn = revision;
  busy = true;
  el('chat-send').disabled = true;
  draft.value = '';
  draft.focus();
  display('user', input);
  status.textContent = 'Preparing the on-device model…';
  try {
    const model = await loadEngine(turn);
    if (turn !== revision) return;
    status.textContent = 'Grove is writing…';
    const user = { role: 'user', content: input };
    const response = await model.chat.completions.create({
      messages: [{ role: 'system', content: prompt }, ...messages.slice(-4), user],
      temperature: 0.6, max_tokens: 160
    });
    if (turn !== revision) return;
    const reply = response.choices[0]?.message.content?.trim();
    if (!reply) throw new Error('empty');
    messages.push(user, { role: 'assistant', content: reply });
    display('assistant', reply);
    status.textContent = '';
    speak(reply);
  } catch (error) {
    if (turn !== revision) return;
    if (!draft.value) {
      draft.value = input;
      el('chat-log').lastElementChild?.remove();
    }
    status.textContent = error.message === 'gpu' ?
      'AI chat needs WebGPU. Try desktop Edge or Chrome with graphics acceleration enabled.' :
      'The model could not finish. Check your connection and available device memory, then retry.';
  } finally {
    busy = false;
    el('chat-send').disabled = false;
  }
});

el('chat-launch').onclick = () => {panel.showModal(); draft.focus(); availableVoices();};
el('chat-close').onclick = () => panel.close();
panel.addEventListener('close', () => speech?.cancel());
el('clear-chat').onclick = () => {
  revision++;
  engine?.interruptGenerate();
  messages.length = 0;
  draft.value = '';
  el('chat-log').replaceChildren();
  speech?.cancel();
  status.textContent = 'Chat cleared.';
};
voiceMode.onchange = () => {speech?.cancel(); availableVoices();};
installed.onchange = () => {choices[voiceMode.value] = installed.value;};
el('preview-voice').onclick = () => speak('Hello. This is your Grove voice.');
el('stop-voice').onclick = () => speech?.cancel();
speech?.addEventListener('voiceschanged', availableVoices);
availableVoices();

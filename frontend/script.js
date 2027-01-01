// ===== 1. API KEY =====
let API_KEY = localStorage.getItem('jarvis_key');
if(!API_KEY){
  API_KEY = prompt("Enter your Gemini API Key:");
  if(API_KEY) localStorage.setItem('jarvis_key', API_KEY);
}

// ===== 2. MODELS =====
const MODELS = ["gemini-2.5-flash", "gemini-flash-latest"];

const chat = document.getElementById('chat');
const input = document.getElementById('msg');
const micBtn = document.getElementById('mic-btn');

// ===== 3. GEMINI BRAIN =====
async function callGemini(p){
  let lastErr;
  for(const m of MODELS){
    try{
      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/" + m + ":generateContent?key=" + API_KEY,
        {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({contents: [{parts: [{text: p}]}]})
        }
      );
      const data = await res.json();
      if(data.error){
        lastErr = new Error(data.error.message);
        if(/high demand|temporar|quota|rate|unavailable|no longer available|deprecated/i.test(data.error.message)) continue;
        throw lastErr;
      }
      return data.candidates[0].content.parts[0].text;
    }catch(e){ lastErr = e; }
  }
  throw lastErr;
}

async function askGemini(p){
  add('J.A.R.V.I.S: Thinking...', 'ai');
  try{
    const reply = await callGemini(p);
    chat.lastChild.innerText = 'J.A.R.V.I.S: ' + reply;
    speak(reply);
  }catch(e){
    chat.lastChild.innerText = 'J.A.R.V.I.S: ERROR - ' + e.message;
  }
}

// ===== 4. SPEECH RECOGNITION (Vinadam) =====
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec;
if(SR){
  rec = new SR();
  rec.lang = 'en-US'; // Telugu ki 'te-IN' chey
  rec.onresult = (e) => {
    const t = e.results[0][0].transcript;
    add('YOU: ' + t, 'user');
    askGemini(t);
  };
  rec.onend = () => { micBtn.innerText = '🎤'; };
  micBtn.onclick = () => {
    rec.start();
    micBtn.innerText = '...';
  };
} else {
  micBtn.onclick = () => alert("Mic support ledu. Chrome browser lo open chey.");
}

// ===== 5. TEXT-TO-SPEECH (Matladadam) =====
let voices = [];
function loadVoices(){ voices = speechSynthesis.getVoices(); }
loadVoices();
speechSynthesis.onvoiceschanged = loadVoices;

function speak(t){
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.rate = 1.05;
  u.pitch = 0.85;
  const v = voices.find(v => v.lang.startsWith('en'));
  if(v) u.voice = v;
  speechSynthesis.speak(u);
}

// ===== 6. SEND BUTTON + ENTER KEY =====
function sendMsg(){
  const t = input.value.trim();
  if(!t) return;
  add('YOU: ' + t, 'user');
  input.value = '';
  askGemini(t);
}

document.getElementById('send').onclick = sendMsg;
input.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') sendMsg();
});

// ===== 7. CHAT LO MESSAGE ADD CHEYADAM =====
function add(t, w){
  const d = document.createElement('div');
  d.className = 'msg ' + w;
  d.innerText = t;
  chat.appendChild(d);
  chat.scrollTop = chat.scrollHeight;
}

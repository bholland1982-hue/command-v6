const app = {
  home: [
    ["BECOME THE PERSON YOUR FUTURE REQUIRES.", "The next decision matters more than the last mistake."],
    ["MASTER YOURSELF.", "Lead yourself first. Everything else follows."],
    ["BUILD YOUR FUTURE.", "Your future is built by the standards you keep today."],
    ["STAY ON THE PATH.", "Progress is practiced, not perfected."],
    ["PROTECT YOUR ENERGY.", "Not every battle deserves your attention."],
    ["FOCUS ON WHAT MATTERS.", "Attention is your most valuable asset."],
    ["THE PAUSE IS POWER.", "Response protects what reaction can damage."],
    ["DISCIPLINE CREATES FREEDOM.", "Small promises kept become identity."],
    ["THE NEXT DECISION MATTERS.", "One clear choice can change the direction of the day."],
    ["OPERATE IN FLOW.", "Align effort with purpose and move with intention."]
  ],
  reflections: {
    "Self-Mastery": [
      {t:"The Pause", b:"The pause is not weakness. It is self-command. In the space between emotion and action, you decide whether ego or wisdom leads.", p:["Name the emotion", "Breathe before speaking", "Choose the future over the moment"], q:"Where do I need more pause today?", c:"I choose response over reaction."},
      {t:"Standards Over Moods", b:"Discipline is the decision to honor your future even when your current mood wants comfort.", p:["Keep one promise", "Reduce one distraction", "Finish one priority"], q:"Where did my mood try to negotiate with my standards?", c:"My standards lead my mood."}
    ],
    "Purpose": [
      {t:"Mission Leads Mood", b:"Purpose gives energy direction. When emotion gets loud, values become the compass.", p:["Name today's mission", "Remove one distraction", "Take one aligned step"], q:"What matters most today?", c:"The mission is larger than the mood."},
      {t:"Build Your Future", b:"The future is not built in fantasy. It is built in the small private decisions nobody else sees.", p:["Choose one future-focused action", "Complete it fully", "Let that action prove trust"], q:"What action would my future self respect?", c:"I build my future through today's choices."}
    ],
    "Recovery": [
      {t:"Rebuilding Without Shame", b:"Recovery is proof that you are willing to become honest. The rebuilt version of you does not need to hate the old version. It needs to learn from it.", p:["Tell the truth to yourself", "Release one shame story", "Take one grounded action"], q:"What am I learning to forgive?", c:"I am rebuilding with honesty."},
      {t:"One Day at a Time", b:"The mind can make the future feel impossible when it tries to solve everything at once. Return to the next honest day and the next right action.", p:["Stay in today", "Do the next right thing", "Recognize progress"], q:"What is the next right thing?", c:"Today is enough to work with."}
    ],
    "Leadership": [
      {t:"Lead Yourself First", b:"Strong leaders create stability, not fear. Leadership begins with the ability to regulate yourself before expecting others to trust your direction.", p:["Lower your tone", "Listen fully", "Choose clarity over control"], q:"How did my emotional state affect others today?", c:"I lead with calm stability."},
      {t:"Authority Without Ego", b:"Real authority does not need to dominate. Ego demands attention. Leadership earns respect.", p:["Speak clearly", "Avoid unnecessary force", "Lead by example"], q:"Where can I lead without needing to prove?", c:"I lead without ego."}
    ]
  },
  meditations: {
    "Reset": [
      {t:"The Pressure Reset", o:"Pressure does not require panic. Let the body slow down before the mind decides what the moment means.", p:["Inhale slowly through the nose", "Relax the jaw and shoulders", "Choose one calm next action"], a:"I can pause before I respond."},
      {t:"Ground Before You Move", o:"Grounding gives you enough space to choose your response instead of becoming your reaction.", p:["Feel your feet", "Slow your breathing", "Soften your hands"], a:"I am grounded before I move."}
    ],
    "Focus": [
      {t:"Return to Focus", o:"Attention is your most valuable asset. Bring it back to the one thing that matters now.", p:["Close one distraction", "Name the priority", "Work for one clean block"], a:"I focus on what matters."}
    ],
    "Recovery": [
      {t:"Rebuilding Confidence", o:"You are not behind. You are rebuilding. Confidence returns when your actions begin matching your values again.", p:["Release yesterday for one minute", "Name one thing you can do today", "Let that be enough"], a:"Small steps rebuild trust."}
    ],
    "Night": [
      {t:"End the Day Clean", o:"The day is complete. Review it without attacking yourself. Growth comes from honest reflection, not self-punishment.", p:["What did I handle well?", "What can I improve tomorrow?", "What can I release tonight?"], a:"I close the day with peace."}
    ]
  },
  wisdom: {
    "Motivation": ["Become the person your future requires.", "The next decision matters.", "Build your future through today's standards.", "Keep going. One honest step counts.", "You are capable of more than your current mood."],
    "Perspective": ["Not every battle deserves your attention.", "Your first feeling is information. Your first reaction is optional.", "The ego reacts quickly. Wisdom pauses first.", "A reaction can satisfy the moment and damage the future.", "Peace is protected one pause at a time."],
    "Action": ["Do the next right thing.", "Start before you're ready.", "Keep one private standard today.", "Close one distraction and move.", "Choose one clear decision."],
    "Path": ["Master yourself first.", "Protect your energy.", "Serve the mission, not the ego.", "Operate in flow.", "Stay on the path."]
  },
  levels: [
    ["1", "Awareness", "Notice your patterns before trying to change them.", ["Track one emotional pattern", "Name your most common trigger", "Observe without judging"]],
    ["2", "Discipline", "Build standards that protect your future.", ["Keep one promise", "Remove one distraction", "Finish one priority"]],
    ["3", "Control", "Master the pause between trigger and reaction.", ["Pause before responding", "Use breath before speech", "Choose clarity"]],
    ["4", "Leadership", "Create stability through calm authority.", ["Lead by example", "Listen before directing", "Lower emotional chaos"]],
    ["5", "Purpose", "Let your values direct your decisions.", ["Name your values", "Choose long-term peace", "Serve something greater"]],
    ["6", "Wisdom", "Protect peace over pride.", ["Release the need to prove", "Act with humility", "Choose the higher path"]],
    ["17", "Flow", "Align effort with purpose and return to the path daily.", ["Focus on what matters", "Move with intention", "Stay on the path"]]
  ],
  shadows: ["Where did ego try to take the wheel today?", "Where did I confuse control with strength?", "What emotion did I avoid by becoming reactive?", "Where can I practice humility without shrinking?", "What outcome do I need to release?", "Where does ambition need more wisdom?"],
  journalPrompts: ["Morning Intention: What energy will I lead with today?", "Discipline Check: Where did I break alignment with my standards?", "Gratitude: What went right today?", "Evening Reflection: What did I handle well today?", "Purpose: What value needs to guide my next decision?", "Flow: What deserves my full attention now?"]
};

let state = JSON.parse(localStorage.getItem('commandV6Lean')) || {
  entries: [], favorites: [], ritual: {reflection:false, meditation:false, journal:false},
  reflectionCategory:'Self-Mastery', reflectionIndex:0, meditationCategory:'Reset', meditationIndex:0,
  wisdomCategory:'Motivation', level:0, used:{home:[], wisdom:{}, shadows:[]}
};
let timer=null, timerRemaining=60, currentWallpaperQuote="MASTER YOURSELF.";

function save(){localStorage.setItem('commandV6Lean', JSON.stringify(state));}
function setText(id,v){const e=document.getElementById(id); if(e)e.textContent=v;}
function showScreen(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));document.getElementById(id)?.classList.add('active');document.querySelectorAll('.nav').forEach(n=>n.classList.remove('active'));[...document.querySelectorAll('.nav')].find(n=>n.getAttribute('onclick')?.includes(`'${id}'`))?.classList.add('active');updateProgress(); if(id==='widgets') drawWallpaper();}
function openModal(t,b){setText('modalTitle',t);setText('modalBody',b);document.getElementById('modal').classList.add('show');}
function closeModal(){document.getElementById('modal').classList.remove('show');}
function pickNoRepeat(key, list){state.used[key]=state.used[key]||[]; if(state.used[key].length>=list.length)state.used[key]=[]; const available=list.map((_,i)=>i).filter(i=>!state.used[key].includes(i)); const chosen=available[Math.floor(Math.random()*available.length)]; state.used[key].push(chosen); save(); return {item:list[chosen], index:chosen};}
function pickNested(group, category, list){state.used[group]=state.used[group]||{}; state.used[group][category]=state.used[group][category]||[]; if(state.used[group][category].length>=list.length)state.used[group][category]=[]; const available=list.map((_,i)=>i).filter(i=>!state.used[group][category].includes(i)); const chosen=available[Math.floor(Math.random()*available.length)]; state.used[group][category].push(chosen); save(); return {item:list[chosen], index:chosen};}

function newHomeCommand(){const x=pickNoRepeat('home', app.home).item; setText('homeCommand', x[0]); setText('homeThought', x[1]); currentWallpaperQuote=x[0]; setText('widgetQuoteLarge', x[0]);}
function favoriteCurrentCommand(){state.favorites.unshift({type:'Command', title:'Today', text:document.getElementById('homeCommand').textContent}); save(); renderFavorites(); openModal('Saved','Command saved to favorites.');}
function shareCurrentCommand(){const text=`${document.getElementById('homeCommand').textContent}\n\nCOMMAND — Master Yourself. Build Your Future.`; if(navigator.share){navigator.share({text}).catch(()=>{});} else {navigator.clipboard?.writeText(text); openModal('Copied','Command copied to clipboard.');}}

function renderTabs(id,cats,current,fn){document.getElementById(id).innerHTML=cats.map(c=>`<button class="${c===current?'active':''}" onclick="${fn}('${c}')">${c}</button>`).join('');}
function setReflectionCategory(c){state.reflectionCategory=c; state.reflectionIndex=0; renderReflection(); save();}
function getCurrentReflection(){return app.reflections[state.reflectionCategory][state.reflectionIndex];}
function renderReflection(){const item=getCurrentReflection(); setText('reflectionCategory',state.reflectionCategory.toUpperCase()); setText('reflectionTitle',item.t); setText('reflectionBody',item.b); document.getElementById('reflectionPractice').innerHTML=item.p.map(x=>`<li>${x}</li>`).join(''); setText('reflectionPrompt',item.q); setText('reflectionCommand',item.c); renderTabs('reflectionTabs',Object.keys(app.reflections),state.reflectionCategory,'setReflectionCategory');}
function nextReflection(){const picked=pickNested('reflections',state.reflectionCategory,app.reflections[state.reflectionCategory]); state.reflectionIndex=picked.index; renderReflection(); save();}
function completeReflection(){state.ritual.reflection=true; save(); updateProgress(); openModal('Reflection Complete','Good. You created space between reaction and response.');}
function favoriteCurrentReflection(){const i=getCurrentReflection(); state.favorites.unshift({type:'Reflection',title:i.t,text:i.c}); save(); renderFavorites(); openModal('Saved','Reflection saved.');}

function setMeditationCategory(c){state.meditationCategory=c; state.meditationIndex=0; renderMeditation(); save();}
function getCurrentMeditation(){return app.meditations[state.meditationCategory][state.meditationIndex];}
function renderMeditation(){const item=getCurrentMeditation(); setText('meditationCategory',state.meditationCategory.toUpperCase()); setText('meditationTitle',item.t); setText('meditationOpening',item.o); document.getElementById('meditationPrompts').innerHTML=item.p.map(x=>`<li>${x}</li>`).join(''); setText('meditationAffirmation',item.a); renderTabs('meditationTabs',Object.keys(app.meditations),state.meditationCategory,'setMeditationCategory');}
function nextMeditation(){const picked=pickNested('meditations',state.meditationCategory,app.meditations[state.meditationCategory]); state.meditationIndex=picked.index; renderMeditation(); save();}
function startMeditationTimer(){if(timer)clearInterval(timer); timerRemaining=60; document.getElementById('breathOrb').classList.add('active'); setText('timerText','60 seconds'); timer=setInterval(()=>{timerRemaining--; setText('timerText',timerRemaining+' seconds'); if(timerRemaining<=0){clearInterval(timer); timer=null; document.getElementById('breathOrb').classList.remove('active'); setText('timerText','Complete'); completeMeditation();}},1000);}
function completeMeditation(){state.ritual.meditation=true; save(); updateProgress(); openModal('Flow Complete','Your nervous system learns through repetition.');}
function favoriteCurrentMeditation(){const i=getCurrentMeditation(); state.favorites.unshift({type:'Flow',title:i.t,text:i.a}); save(); renderFavorites(); openModal('Saved','Flow reset saved.');}

function setWisdomCategory(c){state.wisdomCategory=c; renderWisdom(); save();}
function renderWisdom(){renderTabs('wisdomTabs',Object.keys(app.wisdom),state.wisdomCategory,'setWisdomCategory'); setText('wisdomMain', app.wisdom[state.wisdomCategory][0]); renderFavorites();}
function shuffleWisdom(){const picked=pickNested('wisdom',state.wisdomCategory,app.wisdom[state.wisdomCategory]); setText('wisdomMain', picked.item);}
function favoriteCurrentWisdom(){state.favorites.unshift({type:'Wisdom',title:state.wisdomCategory,text:document.getElementById('wisdomMain').textContent}); save(); renderFavorites(); openModal('Saved','Wisdom saved.');}
function renderFavorites(){const el=document.getElementById('favoritesArchive'); if(!el)return; el.innerHTML=state.favorites.length?state.favorites.slice(0,20).map(f=>`<div class="entry"><b>${f.type}: ${f.title}</b><br>${f.text}</div>`).join(''):'<p>No favorites saved yet.</p>';}

function renderLevel(){const l=app.levels[state.level]; setText('levelNumber',l[0]); setText('levelTitle',l[1]); setText('levelText',l[2]); document.getElementById('levelPractice').innerHTML=l[3].map(x=>`<li>${x}</li>`).join('');}
function nextLevel(){state.level=(state.level+1)%app.levels.length; renderLevel(); save();}
function completeLevel(){openModal('Path Practice Complete','You practiced '+app.levels[state.level][1]+'.');}
function newShadow(){const picked=pickNoRepeat('shadows', app.shadows); setText('shadowPrompt',picked.item);}

function renderJournalButtons(){document.getElementById('journalPromptButtons').innerHTML=app.journalPrompts.map((p,i)=>`<button onclick="setJournalPrompt(${i})">${p.split(':')[0]}</button>`).join('');}
function setJournalPrompt(i){document.getElementById('journalText').placeholder=app.journalPrompts[i];}
function saveJournal(){const input=document.getElementById('journalText'); const text=input.value.trim(); if(!text)return; state.entries.unshift({text,date:new Date().toLocaleString()}); state.ritual.journal=true; input.value=''; save(); renderEntries(); updateProgress(); openModal('Journal Saved','Reflection saved.');}
function renderEntries(){document.getElementById('entries').innerHTML=state.entries.slice(0,20).map(e=>`<div class="entry"><small>${e.date}</small><br>${e.text}</div>`).join('') || '<p>No entries yet.</p>';}
function clearJournalConfirm(){if(confirm('Clear journal entries?')){state.entries=[]; save(); renderEntries();}}
function resetToday(){state.ritual={reflection:false,meditation:false,journal:false}; save(); updateProgress(); openModal('Reset','Daily practice reset.');}
function updateProgress(){const done=Object.values(state.ritual).filter(Boolean).length; const pct=Math.round(done/3*100); setText('ritualPercent',pct+'%'); setText('reflectStatus',state.ritual.reflection?'Complete':'Today\'s reflection'); setText('flowStatus',state.ritual.meditation?'Complete':'60-second reset'); setText('journalStatus',state.ritual.journal?'Complete':'Write one truth'); const ring=document.getElementById('ritualRing'); if(ring) ring.style.background=`conic-gradient(var(--gold2) ${pct}%, #262626 0)`;}

const COMMAND_PRODUCTS={command_flow_monthly:{title:'Flow Path',price:'$4.99/month',entitlement:'flow'},command_mastery_yearly:{title:'Mastery Path',price:'$39/year',entitlement:'mastery'},command_founder_lifetime:{title:'Founder Path',price:'$79 lifetime',entitlement:'founder'}};
function getEntitlement(){return localStorage.getItem('commandEntitlement')||'foundation';}
function setEntitlement(level){localStorage.setItem('commandEntitlement',level||'foundation'); updatePurchaseStatus();}
function updatePurchaseStatus(){const el=document.getElementById('purchaseStatus'); if(!el)return; const labels={foundation:'Foundation Path active.',flow:'Flow Path active.',mastery:'Mastery Path active.',founder:'Founder Path active.'}; el.textContent=labels[getEntitlement()]||labels.foundation;}
function activateFoundationPath(){setEntitlement('foundation'); openModal('Foundation Path Active','Your free COMMAND Foundation Path is active.');}
async function purchasePath(productId){const product=COMMAND_PRODUCTS[productId]; if(!product){openModal('Purchase Unavailable','This COMMAND Path is not configured yet.'); return;} try{if(window.CommandIAP?.purchase){const r=await window.CommandIAP.purchase(productId); if(r?.success){setEntitlement(product.entitlement); openModal(product.title+' Active','Purchase complete.');} return;} if(window.Capacitor?.Plugins?.CommandIAP){const r=await window.Capacitor.Plugins.CommandIAP.purchase({productId}); if(r?.success){setEntitlement(product.entitlement); openModal(product.title+' Active','Purchase complete.');} return;} openModal('Apple Purchase Required', product.title+' must be connected to Apple In‑App Purchase in Xcode. Product ID: '+productId);}catch(err){openModal('Purchase Error',err?.message||'Unable to complete purchase.');}}
async function restorePurchases(){try{if(window.CommandIAP?.restore){const r=await window.CommandIAP.restore(); if(r?.entitlement){setEntitlement(r.entitlement); openModal('Purchases Restored','Your COMMAND Path access has been restored.');} return;} if(window.Capacitor?.Plugins?.CommandIAP){const r=await window.Capacitor.Plugins.CommandIAP.restore(); if(r?.entitlement){setEntitlement(r.entitlement); openModal('Purchases Restored','Your COMMAND Path access has been restored.');} return;} openModal('Restore Purchases','Restore Purchases becomes fully active after the iOS StoreKit bridge is connected in Xcode.');}catch(err){openModal('Restore Error',err?.message||'Unable to restore purchases.');}}
function openSupportEmail(){window.location.href='mailto:commandappofficial@gmail.com?subject=COMMAND%20Support';}

function newWallpaperQuote(){const x=pickNoRepeat('home', app.home).item; currentWallpaperQuote=x[0]; setText('widgetQuoteLarge',x[0]); drawWallpaper();}
function drawWallpaper(){const canvas=document.getElementById('wallpaperCanvas'); if(!canvas)return; const ctx=canvas.getContext('2d'); const w=canvas.width,h=canvas.height; const grad=ctx.createRadialGradient(w*.5,h*.15,20,w*.5,h*.5,h*.8); grad.addColorStop(0,'#3b1c10'); grad.addColorStop(.35,'#080808'); grad.addColorStop(1,'#000000'); ctx.fillStyle=grad; ctx.fillRect(0,0,w,h); ctx.fillStyle='rgba(213,173,92,.18)'; ctx.beginPath(); ctx.arc(w*.5,h*.2,420,0,Math.PI*2); ctx.fill(); const img=new Image(); img.onload=()=>{ctx.globalAlpha=.95; ctx.drawImage(img,w/2-180,330,360,360); drawText(ctx,w,h);}; img.src='command_logo.png'; drawText(ctx,w,h);}
function drawText(ctx,w,h){ctx.globalAlpha=1; ctx.textAlign='center'; ctx.fillStyle='#f3d79a'; ctx.font='bold 52px Arial'; ctx.fillText('COMMAND',w/2,820); ctx.fillStyle='#ffffff'; ctx.font='bold 84px Arial'; wrapText(ctx,currentWallpaperQuote,w/2,1040,w-160,100); ctx.fillStyle='#b8b1a6'; ctx.font='38px Arial'; ctx.fillText('Master Yourself. Build Your Future.',w/2,h-300);}
function wrapText(ctx,text,x,y,maxWidth,lineHeight){const words=text.split(' '); let line=''; for(let n=0;n<words.length;n++){const test=line+words[n]+' '; if(ctx.measureText(test).width>maxWidth&&n>0){ctx.fillText(line,x,y); line=words[n]+' '; y+=lineHeight;} else line=test;} ctx.fillText(line,x,y);}
function downloadWallpaper(){drawWallpaper(); const canvas=document.getElementById('wallpaperCanvas'); const a=document.createElement('a'); a.download='COMMAND-lock-screen.png'; a.href=canvas.toDataURL('image/png'); a.click();}

function initializeCommandApp(){newHomeCommand(); renderReflection(); renderMeditation(); renderWisdom(); renderLevel(); newShadow(); renderJournalButtons(); renderEntries(); renderFavorites(); updateProgress(); updatePurchaseStatus();}
initializeCommandApp();

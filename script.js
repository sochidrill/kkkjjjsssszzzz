'use strict';

/* ================= ДАННЫЕ ТЕСТА ================= */

const DIMS = {
  close:    { name: 'Близость',            hint: 'эмоциональная связь' },
  hear:     { name: 'Слышать друг друга',  hint: 'открытое общение' },
  conflict: { name: 'Ссоры',               hint: 'как вы ругаетесь и миритесь' },
  care:     { name: 'Внимание и забота',   hint: 'язык любви' },
  trust:    { name: 'Доверие',             hint: 'безопасность быть собой' },
  space:    { name: 'Личное пространство', hint: 'свобода внутри пары' },
  future:   { name: 'Будущее',             hint: 'уверенность в завтрашнем дне' },
  state:    { name: 'Её состояние',        hint: 'стресс вне отношений' },
  voice:    { name: 'Твой голос',          hint: '' },
};

const ADVICE = {
  close:  'Спроси её: «Когда ты в последний раз чувствовала себя по-настоящему близко ко мне?» — и просто выслушай, не оправдываясь.',
  hear:   'Правило одного разговора: сначала пересказать её словами то, что она сказала, и только потом отвечать. Большинство ссор гаснет уже на этом шаге.',
  conflict:'Договоритесь о правилах ссоры: без «всегда/никогда», без припоминания старого, без ухода в молчание дольше, чем на вечер.',
  care:   'Спроси прямо: «Что мне сделать на этой неделе, чтобы ты почувствовала мою любовь?» — и обязательно сделай.',
  trust:  'Безопасность — это когда любое чувство можно назвать вслух без страха. Начни с себя: не обесценивай, не перебивай, не давай советов, когда просят просто выслушать.',
  space:  'Свобода внутри пары — не угроза, а воздух. Обсудите, сколько «своего» времени нужно каждому, и уважайте это.',
  future: 'Тревога о будущем уменьшается, когда о будущем говорят. Один честный разговор «куда мы идём» снимает больше напряжения, чем месяцы молчания.',
  state:  'Похоже, она сильно устаёт вне отношений. Внешний стресс делает ссоры острее: сейчас ей нужна поддержка, а не разборки.',
};

const WEATHERS = [
  { max: 1.7, tone: 'clear',   name: 'Ясное небо',
    text: 'Фон ваших отношений тёплый: вы чувствуете друг друга и в целом умеете разговаривать. Если ссоры и случаются, они больше про усталость, чем про отсутствие любви. Берегите то, что есть.' },
  { max: 2.3, tone: 'haze',    name: 'Лёгкая дымка',
    text: 'В основе тепло, но местами копится невысказанное. Дымка уходит одним спокойным разговором — главное, не ждать, пока она превратится в облака.' },
  { max: 2.9, tone: 'clouds',  name: 'Переменная облачность',
    text: 'Вы близки, но разговоры всё чаще заходят в тупик, а обиды не проговариваются вовремя. Хорошая новость: это лечится вниманием друг к другу, а не «ремонтом» отношений.' },
  { max: 3.4, tone: 'storm',   name: 'Грозовой фронт',
    text: 'Напряжение высокое: вы оба устали держать оборону. Ссоры сейчас — это крик о том, что кого-то из вас не слышат. Ситуацию можно развернуть, но только через очень бережный разговор.' },
  { max: 9,   tone: 'warning', name: 'Штормовое предупреждение',
    text: 'Тебе сейчас тяжело, и отношения переживают серьёзный кризис. Это не приговор, но менять что-то нужно срочно — первый шаг это честный разговор без обвинений, вдвоём или с психологом.' },
];

const TAGS = {
  lang:  { words:'слова поддержки', time:'время вдвоём', acts:'поступки и забота', touch:'прикосновения' },
  need:  { interest:'интерес к её жизни и чувствам', time:'совместное время', touch:'нежность и близость', support:'надёжное плечо' },
  hurt:  { none:'ссоры проходят уважительно', tone:'резкий тон и раздражение', devalue:'обесценивание чувств', stonewall:'уход в молчание' },
  bound: { ok:'баланс своего и общего', moreSpace:'хочется больше своего времени', control:'ощущение контроля', fusion:'вы растворились друг в друге' },
  part:  { 1:'нет', 2:'мелькала в ссоре и ушла', 3:'приходит всё чаще', 4:'думает об этом всерьёз' },
};

/* 25 вопросов. По умолчанию вес варианта = его номер (1 — хорошо, 4 — тревожно).
   Особые вопросы помечены тегами (теги попадают в отчёт). */
const QUESTIONS = [
  { id:1, cat:'close', text:'Когда ты думаешь о ваших отношениях в последнее время, что ты чувствуешь в первую секунду?', opts:[
    {id:1,t:'Тепло и спокойствие'},{id:2,t:'Что-то хорошее, но с усталостью'},
    {id:3,t:'Напряжение, будто перед сложным разговором'},{id:4,t:'Опустошение или раздражение'}]},
  { id:2, cat:'close', text:'Как часто ты чувствуешь, что вы — одна команда?', opts:[
    {id:1,t:'Почти всегда'},{id:2,t:'Часто, но не всегда'},
    {id:3,t:'Редко: каждый будто сам за себя'},{id:4,t:'Почти никогда'}]},
  { id:3, cat:'close', text:'Когда тебе плохо, хочется поделиться этим с ним?', opts:[
    {id:1,t:'Да, он первый, кому хочу рассказать'},{id:2,t:'Хочется, но не всегда получаю нужную реакцию'},
    {id:3,t:'Скорее промолчу, чтобы не нарваться'},{id:4,t:'Нет, проще пережить самой'}]},
  { id:4, cat:'hear', text:'Чувствуешь ли ты, что тебя слышат, когда ты говоришь о важном?', opts:[
    {id:1,t:'Да, почти всегда'},{id:2,t:'Через раз'},
    {id:3,t:'Часто как будто в пустоту'},{id:4,t:'Нет, почти никогда'}]},
  { id:5, cat:'hear', text:'Можешь ли ты прямо сказать, что тебя задело?', opts:[
    {id:1,t:'Да, говорю сразу и спокойно'},{id:2,t:'Чаще намекаю, боюсь резкой реакции'},
    {id:3,t:'Коплю и молчу'},{id:4,t:'Говорю, когда уже взорвалась',w:3}]},
  { id:6, cat:'hear', text:'Что чаще всего происходит, когда ты пытаешься обсудить то, что тебе не нравится?', opts:[
    {id:1,t:'Спокойно обсуждаем и находим решение'},{id:2,t:'Разговор тяжёлый, но в итоге договариваемся'},
    {id:3,t:'Всё съезжает на взаимные упрёки'},{id:4,t:'Я уже стараюсь не начинать такие разговоры'}]},
  { id:7, cat:'conflict', text:'Из-за чего чаще всего начинаются ваши ссоры?', opts:[
    {id:1,t:'Ссор почти не бывает'},{id:2,t:'Из-за мелочей, когда оба устали'},
    {id:3,t:'Из-за слов, которые ранят'},{id:4,t:'Не понимаю: напряжение как будто само ищет повод'}]},
  { id:8, cat:'conflict', text:'Что обычно происходит после ссоры?', opts:[
    {id:1,t:'Быстро миримся и обсуждаем, что было'},{id:2,t:'Миримся, но причина остаётся нерешённой'},
    {id:3,t:'Долго молчим, ждём первого шага'},{id:4,t:'Каждая ссора что-то забирает у нас'}]},
  { id:9, cat:'conflict', text:'Что ты чаще всего чувствуешь во время ссоры?', opts:[
    {id:1,t:'Мы оба пытаемся понять друг друга'},{id:2,t:'Азарт доказать свою правоту'},
    {id:3,t:'Обиду: меня не слышат — и я закрываюсь'},{id:4,t:'Отчаяние: «опять всё то же самое»'}]},
  { id:10, cat:'conflict', text:'Что в его поведении во время ссор ранит тебя сильнее всего?', opts:[
    {id:1,t:'Такого почти нет: спорим, но с уважением',tag:'none'},
    {id:2,t:'Резкий тон, раздражение',tag:'tone'},
    {id:3,t:'Обесценивание: «ты раздуваешь из мухи»',tag:'devalue'},
    {id:4,t:'Уход в молчание, когда всё повисло в воздухе',w:3,tag:'stonewall'}]},
  { id:11, cat:'care', noScore:true, text:'На каком «языке» ты сильнее всего чувствуешь любовь?', opts:[
    {id:1,t:'Слова: поддержка, нежность, «я тебя люблю»',tag:'words'},
    {id:2,t:'Время: когда мы вместе, без телефонов и дел',tag:'time'},
    {id:3,t:'Поступки: забота, помощь, мелочи',tag:'acts'},
    {id:4,t:'Прикосновения: объятия, нежность',tag:'touch'}]},
  { id:12, cat:'care', text:'Хватает ли тебе его внимания в последнее время?', opts:[
    {id:1,t:'Да, чувствую себя важной'},{id:2,t:'В целом да, но хочется больше качества'},
    {id:3,t:'Заметно не хватает'},{id:4,t:'Чувствую себя одиноко рядом с ним'}]},
  { id:13, cat:'care', noScore:true, text:'Чего тебе больше всего не хватает в последнее время?', opts:[
    {id:1,t:'Его интереса к моим делам и чувствам',tag:'interest'},
    {id:2,t:'Совместного времени и впечатлений',tag:'time'},
    {id:3,t:'Нежности и физической близости',tag:'touch'},
    {id:4,t:'Ощущения, что на него можно положиться',tag:'support'}]},
  { id:14, cat:'trust', text:'Можешь ли ты быть собой рядом с ним — на все 100%?', opts:[
    {id:1,t:'Да, полностью'},{id:2,t:'В основном да'},
    {id:3,t:'Иногда приходится фильтровать слова'},{id:4,t:'Часто прячу то, что чувствую на самом деле'}]},
  { id:15, cat:'trust', text:'Уверена ли ты, что в трудный момент он будет на твоей стороне?', opts:[
    {id:1,t:'Да, уверена'},{id:2,t:'Скорее да'},
    {id:3,t:'В последнее время появились сомнения'},{id:4,t:'Нет, рассчитываю только на себя'}]},
  { id:16, cat:'trust', text:'Есть ли что-то, о чём ты боишься ему сказать?', opts:[
    {id:1,t:'Нет, могу сказать всё'},{id:2,t:'Мелочи, из-за которых не хочу спорить'},
    {id:3,t:'Да, есть «небезопасные» темы'},{id:4,t:'Я много о чём молчу'}]},
  { id:17, cat:'space', text:'Как в ваших отношениях обстоят дела с личным пространством?', opts:[
    {id:1,t:'Баланс: есть и своё, и общее',tag:'ok'},
    {id:2,t:'Хочется чуть больше своего времени',tag:'moreSpace'},
    {id:3,t:'Чувствую контроль или отчётность',tag:'control'},
    {id:4,t:'Мы растворились друг в друге, не хватает воздуха',w:3,tag:'fusion'}]},
  { id:18, cat:'space', text:'Как он относится к твоему времени с друзьями и увлечениями?', opts:[
    {id:1,t:'Спокойно, поддерживает'},{id:2,t:'Нормально, изредка ворчит'},
    {id:3,t:'Обижается или упрекает'},{id:4,t:'Я почти от них отказалась, чтобы не было ссор'}]},
  { id:19, cat:'future', text:'Когда ты думаешь о вашем общем будущем…', opts:[
    {id:1,t:'Мне тепло и спокойно'},{id:2,t:'Смотрю с надеждой, но есть вопросы'},
    {id:3,t:'Тревога сильнее радости'},{id:4,t:'Стараюсь об этом не думать'}]},
  { id:20, cat:'future', text:'Посещала ли тебя мысль «может, нам не по пути»?', opts:[
    {id:1,t:'Нет'},{id:2,t:'Мелькала в ссоре и быстро ушла'},
    {id:3,t:'Приходит всё чаще'},{id:4,t:'Да, и я думаю об этом всерьёз'}]},
  { id:21, cat:'future', text:'Чувствуешь ли ты, что вы хотите от отношений одного и того же?', opts:[
    {id:1,t:'Да, смотрим в одну сторону'},{id:2,t:'В основном да'},
    {id:3,t:'Кажется, хотим разного, но не обсуждаем'},{id:4,t:'Уверена, что хотим разного'}]},
  { id:22, cat:'state', text:'Как ты опишешь своё состояние в последнее время — в целом, не только в отношениях?', opts:[
    {id:1,t:'Сил хватает, жизнь радует'},{id:2,t:'Устаю, но справляюсь'},
    {id:3,t:'На взводе, легко срываюсь'},{id:4,t:'Выжата, почти ничего не радует'}]},
  { id:23, cat:'state', text:'Влияет ли на тебя стресс вне отношений (учёба, работа, семья)?', opts:[
    {id:1,t:'Почти нет'},{id:2,t:'Немного'},
    {id:3,t:'Сильно: прихожу домой без сил'},{id:4,t:'Я перегружена, это влияет на всё'}]},
  { id:24, cat:'voice', text:'Если бы прямо сейчас можно было поменять одну вещь в ваших отношениях, что бы это было?', opts:[
    {id:1,t:'Ничего глобального — просто беречь друг друга'},
    {id:2,t:'Больше разговаривать и слышать друг друга'},
    {id:3,t:'Перестать ранить друг друга в ссорах'},
    {id:4,t:'Честно: не знаю, можно ли что-то изменить'}]},
  { id:25, cat:'voice', text:'Что тебе сейчас важнее всего, чтобы он понял?', opts:[
    {id:1,t:'Что я люблю его и верю в нас'},
    {id:2,t:'Что мне нужно больше тепла и внимания'},
    {id:3,t:'Что я устала от ссор и хочу покоя'},
    {id:4,t:'Что я на пределе и мне нужна перемена'}]},
];

/* ================= УТИЛИТЫ ================= */

const $ = id => document.getElementById(id);
const STORE_KEY = 'nm1-answers';

function mulberry32(seed){ return function(){ seed|=0; seed=seed+0x6D2B79F5|0;
  let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t;
  return ((t^t>>>14)>>>0)/4294967296; }; }

function shuffled(arr, seed){
  const a=arr.slice(), r=mulberry32(seed);
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}

function b64encode(str){
  const bytes=new TextEncoder().encode(str); let bin='';
  bytes.forEach(b=>bin+=String.fromCharCode(b)); return btoa(bin);
}
function b64decode(b64){
  const bin=atob(b64);
  return new TextDecoder().decode(Uint8Array.from(bin,c=>c.charCodeAt(0)));
}

async function copyText(t){
  try{ await navigator.clipboard.writeText(t); return true; }
  catch(e){
    const ta=document.createElement('textarea');
    ta.value=t; ta.style.cssText='position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select();
    let ok=false; try{ ok=document.execCommand('copy'); }catch(_){}
    ta.remove(); return ok;
  }
}

let toastTimer=null;
function toast(msg){
  const el=$('toast'); el.textContent=msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2200);
}

/* ================= КОДИРОВАНИЕ ОТВЕТОВ ================= */
/* Формат: NM1. + base64url(JSON {v, a:[25 чисел 1–4], t, s — контрольная сумма}) */

function buildCode(answers){
  const sum=answers.reduce((s,x)=>s+x,0);
  const json=JSON.stringify({v:1,a:answers,t:Date.now(),s:sum});
  return 'NM1.'+b64encode(json).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}

function parseCode(code){
  try{
    const m=String(code).trim().match(/^NM1\.([A-Za-z0-9_-]+)$/);
    if(!m) return null;
    let b64=m[1].replace(/-/g,'+').replace(/_/g,'/');
    while(b64.length%4) b64+='=';
    const obj=JSON.parse(b64decode(b64));
    if(obj.v!==1 || !Array.isArray(obj.a) || obj.a.length!==QUESTIONS.length) return null;
    if(!obj.a.every(x=>Number.isInteger(x)&&x>=1&&x<=4)) return null;
    if(obj.a.reduce((s,x)=>s+x,0)!==obj.s) return null;
    return obj;
  }catch(e){ return null; }
}

/* ================= АЛГОРИТМ АНАЛИЗА ================= */

function computeResults(answers){
  const dims={};
  Object.keys(DIMS).forEach(k=>dims[k]={sum:0,n:0,avg:0});
  let os=0,on=0;
  QUESTIONS.forEach((q,i)=>{
    if(q.noScore) return;
    const opt=q.opts.find(o=>o.id===answers[i]);
    if(!opt) return;
    const w=(opt.w!=null)?opt.w:opt.id;
    os+=w; on++;
    if(dims[q.cat]){ dims[q.cat].sum+=w; dims[q.cat].n++; }
  });
  Object.values(dims).forEach(d=>d.avg=d.n?+(d.sum/d.n).toFixed(2):0);
  const overall=on?+(os/on).toFixed(2):0;
  const weather=WEATHERS.find(w=>overall<=w.max)||WEATHERS[WEATHERS.length-1];

  const tagOf=qId=>{ const q=QUESTIONS[qId-1];
    const o=q.opts.find(x=>x.id===answers[qId-1]); return o?o.tag:null; };

  const beacons={ lang:tagOf(11), need:tagOf(13), hurt:tagOf(10), bound:tagOf(17),
                  part:answers[19], message:answers[24] };
  const critical=answers[19]>=3 || answers[24]===4 || overall>=3.3;

  const top=Object.entries(dims)
    .filter(([k,d])=>k!=='voice'&&d.n>0&&d.avg>=2.15)
    .sort((a,b)=>b[1].avg-a[1].avg).slice(0,3);

  return { dims, overall, weather, beacons, critical, top, answers };
}

function buildReport(res, code, ts){
  const L=[];
  L.push('МЕЖДУ НАМИ · результаты теста');
  L.push('Дата прохождения: '+new Date(ts).toLocaleString('ru-RU'));
  L.push('Код: '+code);
  L.push('');
  L.push('ОБЩИЙ ФОН: '+res.overall+' / 4 — «'+res.weather.name+'»');
  L.push('');
  L.push('ШКАЛЫ (1 — всё хорошо, 4 — тревожно):');
  Object.keys(DIMS).forEach(k=>{
    if(k==='voice'||res.dims[k].n===0) return;
    L.push('• '+DIMS[k].name+' — '+res.dims[k].avg);
  });
  L.push('');
  L.push('МАЯЧКИ:');
  L.push('• Язык любви: '+(TAGS.lang[res.beacons.lang]||'—'));
  L.push('• Чего не хватает: '+(TAGS.need[res.beacons.need]||'—'));
  L.push('• Что ранит в ссорах: '+(TAGS.hurt[res.beacons.hurt]||'—'));
  L.push('• Личное пространство: '+(TAGS.bound[res.beacons.bound]||'—'));
  L.push('• Мысли о расставании: '+(TAGS.part[res.beacons.part]||'—'));
  const q25=QUESTIONS[24].opts.find(o=>o.id===res.beacons.message);
  L.push('• Что хочет донести: '+(q25?q25.t:'—'));
  if(res.critical){
    L.push('');
    L.push('ВНИМАНИЕ: в ответах есть тревожные сигналы (мысли о расставании / ощущение предела / высокий общий фон). Действовать бережно, разговор не откладывать.');
  }
  L.push('');
  L.push('ПОЛНЫЕ ОТВЕТЫ:');
  QUESTIONS.forEach((q,i)=>{
    const o=q.opts.find(x=>x.id===res.answers[i]);
    L.push((i+1)+'. '+q.text+' → '+(o?o.t:'—'));
  });
  return L.join('\n');
}

/* ================= СОСТОЯНИЕ И ЭКРАНЫ ================= */

const state={ i:0, answers:Array(QUESTIONS.length).fill(0) };
let lastCode=null, advTimer=null;

function save(){ try{ sessionStorage.setItem(STORE_KEY,JSON.stringify(state.answers)); }catch(e){} }
function loadSaved(){
  try{ const s=JSON.parse(sessionStorage.getItem(STORE_KEY));
    if(Array.isArray(s)&&s.length===QUESTIONS.length) state.answers=s; }catch(e){}
}

function show(id){
  document.querySelectorAll('.screen').forEach(s=>s.hidden=(s.id!==id));
  const el=$(id); el.classList.remove('anim'); void el.offsetWidth; el.classList.add('anim');
  window.scrollTo({top:0});
}

/* ================= ПРОХОЖДЕНИЕ ================= */

function renderQuestion(){
  const qi=state.i, q=QUESTIONS[qi];
  $('q-num').textContent=qi+1;
  $('q-cat').textContent=DIMS[q.cat].name;
  $('q-text').textContent=q.text;
  $('btn-back').style.visibility=qi===0?'hidden':'visible';
  $('progress-fill').style.width=(state.answers.filter(Boolean).length/QUESTIONS.length*100)+'%';

  const box=$('options'); box.innerHTML='';
  shuffled(q.opts, q.id*31+7).forEach(o=>{
    const b=document.createElement('button');
    b.type='button'; b.className='option';
    b.innerHTML='<span class="dot"></span><span class="txt"></span>';
    b.querySelector('.txt').textContent=o.t;
    if(state.answers[qi]===o.id) b.classList.add('selected');
    b.addEventListener('click',()=>select(qi,o.id));
    box.appendChild(b);
  });
  const qt=$('q-text'); qt.style.animation='none'; void qt.offsetWidth; qt.style.animation='rise .4s ease both';
}

function select(qi,optId){
  state.answers[qi]=optId; save();
  document.querySelectorAll('#options .option').forEach(b=>{
    b.classList.toggle('selected', b.querySelector('.txt').textContent===QUESTIONS[qi].opts.find(o=>o.id===optId).t);
  });
  $('progress-fill').style.width=(state.answers.filter(Boolean).length/QUESTIONS.length*100)+'%';
  clearTimeout(advTimer);
  advTimer=setTimeout(()=>{
    if(qi<QUESTIONS.length-1){ state.i=qi+1; renderQuestion(); window.scrollTo({top:0,behavior:'smooth'}); }
    else finish();
  },420);
}

function finish(){
  clearTimeout(advTimer);
  const res=computeResults(state.answers);
  lastCode=buildCode(state.answers);
  renderResult(res);
  show('screen-result');
}

/* ================= ЭКРАН РЕЗУЛЬТАТА (для неё) ================= */

function chip(html,cls){ const s=document.createElement('span'); s.className='chip '+(cls||''); s.innerHTML=html; return s; }

function renderResult(res){
  $('res-sky').className='sky-strip tone-'+res.weather.tone;
  $('res-weather').textContent=res.weather.name;
  $('res-weather-text').textContent=res.weather.text;

  const alert=$('res-alert');
  if(res.critical){
    alert.hidden=false;
    alert.textContent='Похоже, тебе сейчас действительно непросто, и мысли о расставании или ощущение предела — не каприз, а сигнал. Не держи это в себе: такой разговор лучше начать раньше, чем позже.';
  } else alert.hidden=true;

  const bc=$('res-beacons'); bc.innerHTML='';
  bc.appendChild(chip('<b>Язык любви:</b> '+(TAGS.lang[res.beacons.lang]||'—')));
  bc.appendChild(chip('<b>Не хватает:</b> '+(TAGS.need[res.beacons.need]||'—'),'c2'));
  bc.appendChild(chip('<b>В ссорах ранит:</b> '+(TAGS.hurt[res.beacons.hurt]||'—'),'c3'));

  const tp=$('res-topics'); tp.innerHTML='';
  if(res.top.length===0){
    const d=document.createElement('div'); d.className='topic';
    d.innerHTML='<div class="t-text">Явных болевых точек нет. Ваша главная задача сейчас — просто беречь то, что есть.</div>';
    tp.appendChild(d);
  } else res.top.forEach(([k,d])=>{
    const el=document.createElement('div'); el.className='topic';
    el.innerHTML='<div class="t-name"></div><div class="t-text"></div>';
    el.querySelector('.t-name').textContent=DIMS[k].name+' · '+d.avg+' / 4';
    el.querySelector('.t-text').textContent=ADVICE[k];
    tp.appendChild(el);
  });

  $('res-code').textContent=lastCode;
  const url=location.origin+location.pathname+'#d='+lastCode;
  $('btn-share-link').onclick=async()=>{ toast(await copyText(url)?'Ссылка скопирована ✓':'Не получилось скопировать'); };
  $('btn-tg').href='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent('Мой результат теста «Между нами»');
  $('btn-wa').href='https://api.whatsapp.com/send?text='+encodeURIComponent('Мой результат теста «Между нами» '+url);
  $('btn-share-native').hidden=!navigator.share;
  $('btn-share-native').onclick=async()=>{
    try{ await navigator.share({title:'Между нами',text:'Мой результат теста',url}); }catch(e){}
  };
  $('btn-copy-code').onclick=async()=>{ toast(await copyText(lastCode)?'Код скопирован ✓':'Не получилось скопировать'); };
}

/* ================= ЭКРАН РАСШИФРОВКИ (для тебя, по ссылке) ================= */

function initDecode(code){
  const obj=parseCode(code);
  if(!obj){ $('dec-body').hidden=true; $('dec-error').hidden=false; show('screen-decode'); return; }
  const res=computeResults(obj.a);

  $('dec-weather').textContent='«'+res.weather.name+'»';
  $('dec-meta').textContent='Общий фон '+res.overall+' / 4 · пройдено '+new Date(obj.t).toLocaleString('ru-RU');
  $('dec-sky').className='sky-strip tone-'+res.weather.tone;

  const bars=$('dec-bars'); bars.innerHTML='';
  Object.keys(DIMS).forEach(k=>{
    const d=res.dims[k]; if(k==='voice'||d.n===0) return;
    const row=document.createElement('div'); row.className='bar-row';
    row.innerHTML='<div class="bar-label"><span></span><b>'+d.avg+' / 4</b></div><div class="bar"><i></i></div>';
    row.querySelector('.bar-label span').textContent=DIMS[k].name;
    bars.appendChild(row);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ row.querySelector('.bar i').style.width=(d.avg/4*100)+'%'; }));
  });

  const bc=$('dec-beacons'); bc.innerHTML='';
  bc.appendChild(chip('<b>Язык любви:</b> '+(TAGS.lang[res.beacons.lang]||'—')));
  bc.appendChild(chip('<b>Не хватает:</b> '+(TAGS.need[res.beacons.need]||'—'),'c2'));
  bc.appendChild(chip('<b>Ранит в ссорах:</b> '+(TAGS.hurt[res.beacons.hurt]||'—'),'c3'));
  bc.appendChild(chip('<b>Пространство:</b> '+(TAGS.bound[res.beacons.bound]||'—')));
  bc.appendChild(chip('<b>Мысли о расставании:</b> '+(TAGS.part[res.beacons.part]||'—'),'c3'));

  const list=$('dec-answers'); list.innerHTML='';
  QUESTIONS.forEach((q,i)=>{
    const o=q.opts.find(x=>x.id===res.answers[i]);
    const li=document.createElement('li');
    li.innerHTML='<span class="q"></span><span class="a"></span>';
    li.querySelector('.q').textContent=q.text;
    li.querySelector('.a').textContent=o?o.t:'—';
    list.appendChild(li);
  });

  const report=buildReport(res, code, obj.t);
  $('btn-copy-report').onclick=async()=>{ toast(await copyText(report)?'Отчёт скопирован ✓':'Не получилось скопировать'); };
  $('btn-copy-code2').onclick=async()=>{ toast(await copyText(code)?'Код скопирован ✓':'Не получилось скопировать'); };

  $('dec-body').hidden=false; $('dec-error').hidden=true;
  show('screen-decode');
}

/* ================= ФОН И ИНИЦИАЛИЗАЦИЯ ================= */

function makeFireflies(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box=$('fireflies');
  for(let i=0;i<16;i++){
    const s=document.createElement('span'); s.className='ffly';
    const size=3+Math.random()*4;
    s.style.cssText='left:'+(Math.random()*100)+'%;top:'+(Math.random()*100)+'%;width:'+size+'px;height:'+size+'px;'
      +'animation-duration:'+(7+Math.random()*9)+'s,'+(2+Math.random()*3)+'s;animation-delay:'+(Math.random()*6)+'s,0s';
    box.appendChild(s);
  }
}

function initIntro(){
  loadSaved();
  $('q-total').textContent=QUESTIONS.length;
  $('meta-count').textContent=QUESTIONS.length+' вопросов';
  const firstUn=state.answers.findIndex(a=>!a);
  if(firstUn===-1){ finish(); return; } // уже прошла тест — сразу результат
  if(firstUn>0){
    const bc=$('btn-continue'); bc.hidden=false;
    bc.textContent='Продолжить (вопрос '+(firstUn+1)+')';
    bc.onclick=()=>{ state.i=firstUn; show('screen-quiz'); renderQuestion(); };
  }
  $('btn-start').onclick=()=>{
    state.answers=Array(QUESTIONS.length).fill(0); save(); state.i=0;
    show('screen-quiz'); renderQuestion();
  };
  show('screen-intro');
}

document.addEventListener('DOMContentLoaded',()=>{
  makeFireflies();

  $('btn-back').onclick=()=>{ clearTimeout(advTimer); if(state.i>0){ state.i--; renderQuestion(); } };
  $('btn-restart').onclick=()=>{
    try{ sessionStorage.removeItem(STORE_KEY); }catch(e){}
    state.answers=Array(QUESTIONS.length).fill(0); state.i=0;
    $('btn-continue').hidden=true; show('screen-intro');
  };
  const goHome=()=>{ history.replaceState(null,'',location.pathname); location.reload(); };
  $('btn-home').onclick=goHome; $('btn-home2').onclick=goHome;
  $('brand').addEventListener('click',goHome);
  $('brand').addEventListener('keydown',e=>{ if(e.key==='Enter') goHome(); });

  const m=location.hash.match(/#d=([A-Za-z0-9._-]+)/);
  if(m) initDecode(m[1]); else initIntro();
});
/* =====================================================================
   Englisch Klasse 3 (Grundschule Bayern, britisches Englisch)
   Schulsachen, Farben, Zahlen bis 20, sich vorstellen, Orte + „Kleiner Test“
   Aussprache: Vorlesen per Browser-Stimme (en-GB), dazu „Sprich:“-Hilfen.
   ===================================================================== */
(function(){
const V=globalThis.ENVIS;
const cap=w=>w[0].toUpperCase()+w.slice(1);
const spk=en=>`<button class="saybtn" data-en="${esc(en)}">${ICON.speaker} Anhören</button>`;
const W=en=>`<span class="enword">${esc(en)}</span>`;
/* Anhören-Knöpfe überall (Lernkarten, Rückmeldungen) */
CLICK_HOOKS.push(b=>{if(b.dataset.en!==undefined){sayEn(b.dataset.en);return true}});

/* ---------- Wortschatz ---------- */
const SCHOOL=[
 {en:'pen',de:'der Füller',say:'pen'},
 {en:'pencil',de:'der Bleistift',say:'pen-ssl',tip:'Im <b>pen</b>cil steckt das Wort <b>pen</b>. Hinten nur <b>cil</b>.'},
 {en:'rubber',de:'der Radiergummi',say:'rabber',tip:'Gummi heißt auf Englisch <b>rubber</b>. Mit doppeltem <b>bb</b>.'},
 {en:'ruler',de:'das Lineal',say:'ruhler',tip:'Mit dem <b>ruler</b> ziehst du gerade Linien. Am Ende <b>er</b>.'},
 {en:'pencil case',de:'das Mäppchen',say:'pen-ssl kejs',tip:'Ein <b>case</b> (Kasten) für die <b>pencils</b>. Zwei Wörter!'},
 {en:'schoolbag',de:'die Schultasche',say:'skuhl-bäg',tip:'<b>school</b> + <b>bag</b> (Tasche) – zusammen geschrieben.'},
 {en:'book',de:'das Buch',say:'buck',tip:'Klingt fast wie „Buch“: <b>book</b> mit doppeltem <b>oo</b>.'},
 {en:'exercise book',de:'das Heft',say:'ekser-sais buck',hard:true,tip:'Im Heft machst du <b>exercises</b> (Übungen).'},
 {en:'glue stick',de:'der Klebestift',say:'gluh stick',tip:'<b>glue</b> = Kleber, <b>stick</b> = Stift. Zwei Wörter!'},
 {en:'scissors',de:'die Schere',say:'sisers',hard:true,tip:'Die Schere macht „sss“: <b>sc</b>i<b>ss</b>ors.'},
 {en:'sharpener',de:'der Spitzer',say:'schahp-ner',hard:true,tip:'<b>sharp</b> heißt spitz. Der Spitzer macht den Stift <b>sharp</b>.'}
].map(x=>Object.assign(x,{pic:c=>V.thing(x.en,c,x.en)}));

const COLOURS=[
 {en:'red',de:'rot',hex:'#D9342B'},{en:'blue',de:'blau',hex:'#2F6FD0',say:'bluh'},{en:'yellow',de:'gelb',hex:'#F5CC1E',say:'jello',tip:'<b>ye</b> am Anfang und doppeltes <b>ll</b>: ye-ll-ow.'},
 {en:'green',de:'grün',hex:'#3CA04A',say:'grien',tip:'Doppeltes <b>ee</b>: gr<b>ee</b>n.'},{en:'orange',de:'orange',hex:'#F28A1E',say:'orindsch'},
 {en:'purple',de:'lila',hex:'#8A4FC2',say:'pörpl',tip:'<b>pur</b> + <b>ple</b>. Zweimal ein <b>p</b>.'},{en:'pink',de:'rosa',hex:'#F28BB8'},
 {en:'brown',de:'braun',hex:'#8B5A2B',say:'braun',tip:'Fast wie im Deutschen – aber mit <b>ow</b>: br<b>ow</b>n.'},{en:'black',de:'schwarz',hex:'#222222',say:'bläck',tip:'Am Ende <b>ck</b>: bla<b>ck</b>.'},
 {en:'white',de:'weiß',hex:'#FFFFFF',say:'wait',tip:'Das <b>h</b> hört man nicht: w<b>h</b>ite.'},{en:'grey',de:'grau',hex:'#9AA0A6',say:'grei',tip:'Britisch mit <b>ey</b>: gr<b>ey</b>.'}
].map(x=>Object.assign(x,{pic:()=>V.blob(x.hex,x.en)}));
const CMAP=Object.fromEntries(COLOURS.map(c=>[c.en,c]));
const MIX=[['red','yellow','orange'],['blue','yellow','green'],['red','blue','purple'],['black','white','grey'],['red','white','pink']];

const NUM=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const NTIP={3:'<b>th</b> am Anfang: Zungenspitze zwischen die Zähne.',8:'<b>eigh</b>t – das <b>gh</b> hört man nicht.',11:'<b>e</b>leven: vorne ein <b>e</b>.',12:'twel<b>ve</b> – am Ende <b>ve</b>.',
 13:'<b>thir</b>teen, nicht „threeteen“.',14:'four + teen: four<b>teen</b>.',15:'<b>fif</b>teen, nicht „fiveteen“!',18:'eigh<b>teen</b> – nur <b>ein</b> t in der Mitte.',20:'t<b>w</b>enty – mit <b>y</b> am Ende.'};
const NWRONG={3:['tree','thre'],8:['eigth','eiht'],11:['elefen','elevan'],12:['twelf','twelfe'],13:['threeteen','thirtteen'],14:['fourtheen','forteen'],15:['fiveteen','fifeteen'],18:['eightteen','eighten'],20:['twenti','tweny'],7:['sefen','seben'],4:['for','fore'],9:['nein','nien']};

const PLACES=[
 {en:'house',de:'das Haus',say:'haus',q:'Wo wohnst du mit deiner Familie?'},
 {en:'school',de:'die Schule',say:'skuhl',q:'Wo lernst du lesen und schreiben?',tip:'<b>sch</b>ool – mit <b>oo</b> in der Mitte.'},
 {en:'classroom',de:'das Klassenzimmer',say:'klahs-ruhm',hard:true,q:'Wo hängt die Tafel und wo stehen die Tische?'},
 {en:'playground',de:'der Spielplatz',say:'plei-graund',hard:true,q:'Wo kannst du rutschen und schaukeln?'},
 {en:'park',de:'der Park',q:'Wo gibt es Bäume, Wiesen und Bänke?'},
 {en:'shop',de:'der Laden',say:'schopp',q:'Wo kannst du Äpfel und Brot kaufen?'},
 {en:'zoo',de:'der Zoo',say:'suh',q:'Wo kannst du Elefanten und Löwen sehen?',tip:'Doppeltes <b>oo</b>: z<b>oo</b>.'},
 {en:'farm',de:'der Bauernhof',say:'fahm',q:'Wo leben Pferde, Kühe und Hühner?'}
].map(x=>Object.assign(x,{pic:()=>V.place(x.en,x.en)}));

/* ---------- Hilfen ---------- */
function three(list,right,key){const others=shuffle(list.filter(x=>x[key]!==right[key])).slice(0,2);return shuffle([right,...others])}
function sprich(x){return x.say&&x.say!==x.en?`<span class="muted small">Sprich: „${esc(x.say)}“</span>`:''}
function after(x){return`${W(x.en)} = ${esc(x.de)} ${sprich(x)}<br>${spk(x.en)}`}
function enDiag(v,w,tip,tag){v=String(v).trim().toLowerCase();
 let p=0;while(p<v.length&&p<w.length&&v[p]===w[p])p++;
 const parts=[];
 if(p>=2)parts.push(`Die ersten <b>${p}</b> Buchstaben stimmen: <b>${esc(w.slice(0,p))}</b>…`);
 else parts.push(`Das Wort fängt mit <b>${esc(w[0])}</b> an.`);
 if(v.length<w.length)parts.push(w.length-v.length===1?'Es fehlt <b>ein</b> Buchstabe.':`Es fehlen <b>${w.length-v.length}</b> Buchstaben.`);
 else if(v.length>w.length)parts.push('Es sind Buchstaben <b>zu viel</b>.');
 if(tip)parts.push(`<div class="tipbox">Tipp: ${tip}</div>`);
 return{tag:tag||'en-spell',msg:parts.join(' ')}}
function makeTiles(w){const L=[...w].map(c=>c===' '?'␣':c),ex=pick('aeiourstln'.split('').filter(c=>!w.includes(c)));let s,n=0;do{s=shuffle([...L,ex]);n++}while(s.join('')===L.join('')&&n<20);return s}
const acc=w=>[cap(w),w.replace(/ /g,'␣'),cap(w).replace(/ /g,'␣')];
/* Schreib-Aufgabe mit Bild: Hilfe = erst erkennen, dann Buchstaben legen */
function writeTask(x,key,prompt,vis,tag,list){
 const tiles=makeTiles(x.en),opts=three(list,x,'en').map(o=>o.en);
 return{kind:x.hard?'tiles':'word',tiles:x.hard?tiles:undefined,key,prompt,vis,answer:x.en,accept:acc(x.en),say:x.de,
  diagnose:v=>enDiag(String(v).replace(/␣/g,' '),x.en,x.tip,'en-spell'),
  steps:[{kind:'choice',q:'Welches englische Wort passt?',options:opts,a:x.en,diagnose:()=>({tag,msg:`Gesucht ist ${esc(x.de)}.`})},
   {kind:'tiles',tiles,q:`Jetzt leg das Wort:<br>${W(x.en)}<br>{?}`,a:x.en,accept:acc(x.en)}],
  after:after(x)}}

/* Allgemeiner Bild-Wortschatz (Schulsachen, Orte) */
function vocabTask(list,tag,setKey,mode,x){
 x=x||pick(list);mode=mode||pick(['pic','pic','de','read','write','write']);
 const key=setKey+':'+x.en,pic=x.pic(),opts=three(list,x,'en');
 if(mode==='pic')return{kind:'choice',key,prompt:`<b>What's this?</b><br><span class="muted small">Was ist das? Wähle das englische Wort.</span>`,vis:pic,answer:x.en,options:opts.map(o=>o.en),
  say:"What's this?",lang:'en-GB',diagnose:v=>({tag,msg:`${W(v)} heißt ${esc(list.find(o=>o.en===v).de)}. Schau nochmal genau auf das Bild.`}),explain:after(x),after:after(x)};
 if(mode==='de')return{kind:'choice',key,prompt:`Wie heißt <b>${esc(x.de)}</b> auf Englisch?`,answer:x.en,options:opts.map(o=>o.en),
  diagnose:v=>({tag,msg:`${W(v)} heißt ${esc(list.find(o=>o.en===v).de)}.`}),explain:after(x),after:after(x)};
 if(mode==='read')return{kind:'choice',key,prompt:`Tippe auf das richtige Bild:<br>${W(x.en)}<br>${spk(x.en)}`,answer:x.en,options:opts.map(o=>o.en),optHtml:Object.fromEntries(opts.map(o=>[o.en,o.pic()])),
  say:x.en,lang:'en-GB',diagnose:v=>({tag,msg:`Das Bild zeigt ${W(v)} (${esc(list.find(o=>o.en===v).de)}). Gesucht ist ${W(x.en)}.`}),explain:after(x),after:after(x)};
 return writeTask(x,key,`<b>Schreib auf Englisch:</b><br><span class="muted small">${esc(x.de)}</span>`,pic,tag,list)}

/* ---------- Generatoren je Übungsplatz ---------- */
const genSchool=(m,x)=>vocabTask(SCHOOL,'en-school','s',m,x);
function genPlace(m,x){
 x=x||pick(PLACES);m=m||pick(['pic','de','read','where','where','write']);
 if(m!=='where')return vocabTask(PLACES,'en-place','p',m,x);
 const opts=three(PLACES,x,'en');
 return{kind:'choice',key:'p:'+x.en,prompt:`<b>${esc(x.q)}</b><br><span class="muted small">Antworte auf Englisch.</span>`,answer:x.en,options:opts.map(o=>o.en),
  optHtml:Object.fromEntries(opts.map(o=>[o.en,`<span style="display:flex;flex-direction:column;align-items:center;gap:2px">${o.pic()}<span>${esc(o.en)}</span></span>`])),
  diagnose:v=>({tag:'en-place',msg:`${W(v)} ist ${esc(PLACES.find(o=>o.en===v).de)}. Passt das zur Frage?`}),explain:after(x),after:after(x)}}

function genColour(m,x){
 x=x||pick(COLOURS);m=m||pick(['blob','blob','de','read','obj','obj','mix','write']);
 const key='c:'+x.en,opts=three(COLOURS,x,'en'),cd=v=>({tag:'en-colour',msg:`${W(v)} heißt ${esc(CMAP[v].de)}.`});
 if(m==='blob')return{kind:'choice',key,prompt:`<b>What colour is it?</b><br><span class="muted small">Welche Farbe ist das?</span>`,vis:x.pic(),answer:x.en,options:opts.map(o=>o.en),say:'What colour is it?',lang:'en-GB',diagnose:cd,explain:after(x),after:after(x)};
 if(m==='de')return{kind:'choice',key,prompt:`Wie heißt <b>${esc(x.de)}</b> auf Englisch?`,answer:x.en,options:opts.map(o=>o.en),diagnose:cd,explain:after(x),after:after(x)};
 if(m==='read')return{kind:'choice',key,prompt:`Tippe auf die richtige Farbe:<br>${W(x.en)}<br>${spk(x.en)}`,answer:x.en,options:opts.map(o=>o.en),optHtml:Object.fromEntries(opts.map(o=>[o.en,o.pic()])),say:x.en,lang:'en-GB',
  diagnose:v=>({tag:'en-colour',msg:`Das ist ${W(v)} (${esc(CMAP[v].de)}). Gesucht ist ${W(x.en)}.`}),explain:after(x),after:after(x)};
 if(m==='obj'){const o=pick(SCHOOL.filter(s=>['pen','pencil','rubber','pencil case','schoolbag','book','glue stick','sharpener'].includes(s.en)));
  return{kind:'choice',key,prompt:`<b>What colour is the ${esc(o.en)}?</b><br><span class="muted small">Welche Farbe hat ${esc(o.de)}?</span>`,vis:o.pic(x.hex),answer:x.en,options:opts.map(c=>c.en),
   say:`What colour is the ${o.en}?`,lang:'en-GB',diagnose:cd,explain:`The ${o.en} is ${x.en}. ${spk(`The ${o.en} is ${x.en}.`)}`,after:`${W(`The ${o.en} is ${x.en}.`)}<br><span class="muted small">${esc(cap(o.de))} ist ${esc(x.de)}.</span><br>${spk(`The ${o.en} is ${x.en}.`)}`}}
 if(m==='mix'){const[a,b,c]=pick(MIX),z=CMAP[c],o3=three(COLOURS,z,'en');
  return{kind:'choice',key:'c:'+c,prompt:`<b>Farben mischen!</b><br>${W(a)} + ${W(b)} = ?`,vis:`<div style="display:flex;align-items:center;justify-content:center;gap:6px;font-size:2rem;font-weight:700"><span style="width:84px">${CMAP[a].pic()}</span>+<span style="width:84px">${CMAP[b].pic()}</span>=<b style="font-family:var(--display)">?</b></div>`,
   answer:c,options:o3.map(o=>o.en),say:`${a} and ${b}`,lang:'en-GB',diagnose:cd,explain:after(z),after:`${W(a)} + ${W(b)} = ${W(c)} (${esc(z.de)})<br>${spk(`${a} and ${b} make ${c}`)}`}}
 return writeTask(x,key,`<b>Schreib die Farbe auf Englisch:</b>`,x.pic(),'en-colour',COLOURS)}

function genNumber(m,n){
 n=n||R(1,20);m=m||pick(['d2w','d2w','w2d','count','next','spell','write']);
 const w=NUM[n],key='n:'+n,x={en:w,de:String(n),tip:NTIP[n],hard:n>=13&&n!==20};
 const near=[...new Set([n-1,n+1,n+10,n-10,n+2].filter(k=>k>=1&&k<=20&&k!==n))],o=shuffle([n,...shuffle(near).slice(0,2)]);
 const nd=v=>{const k=NUM.indexOf(v);return{tag:'en-number',msg:k>0?`${W(v)} ist die <b>${k}</b>.${NTIP[n]?`<div class="tipbox">Tipp: ${NTIP[n]}</div>`:''}`:'Schau nochmal genau.'}};
 const aft=`${W(w)} = ${n}<br>${spk(w)}`;
 if(m==='d2w')return{kind:'choice',key,prompt:`<span class="eq" style="font-size:3rem">${n}</span><br>Wie heißt die Zahl auf Englisch?`,answer:w,options:o.map(k=>NUM[k]),diagnose:nd,explain:aft,after:aft};
 if(m==='w2d')return{kind:'num',key,prompt:`${W(w)} = {?}`,answer:n,say:w,lang:'en-GB',
  diagnose:v=>v>=1&&v<=20?{tag:'en-number',msg:`${v} heißt ${W(NUM[v])}. ${NTIP[n]?'Tipp: '+NTIP[n]:''}`}:null,
  steps:[{kind:'choice',q:`Hör genau hin: ${spk(w)}<br>Welche Zahl ist ${W(w)}?`,options:o.map(String),a:String(n)}],after:aft};
 if(m==='count')return{kind:'choice',key,prompt:`<b>How many?</b><br><span class="muted small">Wie viele Punkte sind es?</span>`,vis:V.field20(n),answer:w,options:o.map(k=>NUM[k]),say:'How many?',lang:'en-GB',diagnose:nd,explain:aft,after:aft};
 if(m==='next'&&n<20){const p=n,q=n+1,cand=[...new Set([p,q+1,q+10,q-10,q+2].filter(k=>k>=1&&k<=20&&k!==q))],oo=[q,...shuffle(cand).slice(0,2)];
  return{kind:'choice',key:'n:'+q,prompt:`What comes after ${W(NUM[p])}?<br><span class="muted small">Welche Zahl kommt danach?</span>`,answer:NUM[q],options:shuffle(oo).map(k=>NUM[k]),say:`What comes after ${NUM[p]}?`,lang:'en-GB',diagnose:nd,explain:`${NUM[p]}, ${W(NUM[q])}`,after:`${NUM[p]} → ${W(NUM[q])} (${q})<br>${spk(`${NUM[p]}, ${NUM[q]}`)}`}}
 if(m==='spell'&&NWRONG[n])return{kind:'choice',key,prompt:`<span class="eq" style="font-size:3rem">${n}</span><br>Welches Wort ist <b>richtig geschrieben</b>?`,answer:w,options:shuffle([w,...NWRONG[n]]),
  diagnose:()=>({tag:'en-spell',msg:NTIP[n]?'Tipp: '+NTIP[n]:'Schau dir jeden Buchstaben an.'}),explain:aft,after:aft};
 if(m==='spell'||m==='next')return genNumber('d2w',n);
 return writeTask(x,key,`<span class="eq" style="font-size:3rem">${n}</span><br><b>Schreib die Zahl auf Englisch.</b>`,'','en-number',NUM.slice(1).map((e,i)=>({en:e,de:String(i+1)})))}

/* Sich vorstellen: Fragen und Antworten */
function me(){return esc(S.name||'Lena')}
const DLG=[
 {q:"What's your name?",a:()=>`My name is ${me()}.`,de:'Wie heißt du?',ad:'Ich heiße …'},
 {q:'How old are you?',a:()=>"I'm eight.",de:'Wie alt bist du?',ad:'Ich bin acht.'},
 {q:'How are you?',a:()=>"I'm fine, thank you.",de:'Wie geht es dir?',ad:'Mir geht es gut, danke.'},
 {q:'Where are you from?',a:()=>"I'm from Germany.",de:'Woher kommst du?',ad:'Ich komme aus Deutschland.'},
 {q:'Do you like horses?',a:()=>'Yes, I do!',de:'Magst du Pferde?',ad:'Ja!'}];
const SIT=[
 {s:'Du kommst <b>morgens</b> in die Klasse. Was sagst du zur Lehrerin?',a:'Good morning!',w:['Goodbye!','Good night!']},
 {s:'Du triffst deine Freundin auf dem Spielplatz.',a:'Hello!',w:['Goodbye!','Thank you!']},
 {s:'Die Schule ist aus. Du gehst nach Hause.',a:'Goodbye!',w:['Hello!','Good morning!']},
 {s:'Jemand schenkt dir eine Karotte für dein Pony.',a:'Thank you!',w:['Please!','Goodbye!']},
 {s:'Du gehst abends ins Bett.',a:'Good night!',w:['Good morning!','Hello!']}];
const GAP=[
 {t:()=>`My ___ is ${me()}.`,a:'name',w:['old','fine'],de:'Ich heiße …'},
 {t:()=>"I'm eight years ___.",a:'old',w:['name','fine'],de:'Ich bin acht Jahre alt.'},
 {t:()=>'How ___ you?',a:'are',w:['is','old'],de:'Wie geht es dir?'},
 {t:()=>"What's your ___?",a:'name',w:['old','fine'],de:'Wie heißt du?'},
 {t:()=>'Good ___!',a:'morning',w:['name','old'],de:'Guten Morgen!'}];
const bub=(q,a)=>`<div class="dlg"><div>${q}</div>${a?`<div class="r">${a}</div>`:''}</div>`;
function genHello(m,i){
 m=m||pick(['answer','answer','question','sit','sit','meaning','gap']);
 if(m==='answer'){const d=i!=null?DLG[i]:pick(DLG),o=three(DLG,d,'q');
  return{kind:'choice',key:'h:'+d.q,prompt:`<b>Was antwortest du?</b>${bub(esc(d.q),'…')}`,answer:d.a(),options:o.map(x=>x.a()),say:d.q,lang:'en-GB',
   diagnose:()=>({tag:'en-hello',msg:`${W(d.q)} heißt: „${d.de}“. Welche Antwort passt dazu?`}),explain:`${d.q} – ${d.a()}`,after:`${bub(esc(d.q),d.a())}<span class="muted small">${d.de} – ${d.ad}</span><br>${spk(d.q+' '+d.a())}`}}
 if(m==='question'){const d=i!=null?DLG[i]:pick(DLG),o=three(DLG,d,'q');
  return{kind:'choice',key:'h:'+d.q,prompt:`<b>Welche Frage passt zur Antwort?</b>${bub('…',d.a())}`,answer:d.q,options:o.map(x=>x.q),say:d.a(),lang:'en-GB',
   diagnose:v=>({tag:'en-hello',msg:`${W(v)} heißt: „${DLG.find(x=>x.q===v).de}“.`}),explain:d.q,after:`${bub(esc(d.q),d.a())}<span class="muted small">${d.de}</span><br>${spk(d.q+' '+d.a())}`}}
 if(m==='sit'){const s=pick(SIT);
  return{kind:'choice',key:'h:'+s.a,prompt:s.s,answer:s.a,options:shuffle([s.a,...s.w]),diagnose:v=>({tag:'en-hello',msg:`${W(v)} passt hier nicht. ${HELLOS[v]?'Es heißt: '+HELLOS[v]+'.':''}`}),explain:s.a,after:`${W(s.a)} ${HELLOS[s.a]?'= '+HELLOS[s.a]:''}<br>${spk(s.a)}`}}
 if(m==='meaning'){const d=pick(DLG),o=three(DLG,d,'q');
  return{kind:'choice',key:'h:'+d.q,prompt:`Was bedeutet<br>${W(d.q)}<br>${spk(d.q)}`,answer:d.de,options:o.map(x=>x.de),say:d.q,lang:'en-GB',diagnose:()=>({tag:'en-hello',msg:'Hör nochmal genau hin und schau auf die Wörter.'}),explain:d.de,after:`${W(d.q)} = ${d.de}`}}
 const g=pick(GAP);
 return{kind:'choice',key:'h:'+g.de,prompt:`<b>Welches Wort fehlt?</b><br>${W(g.t())}<br><span class="muted small">${g.de}</span>`,answer:g.a,options:shuffle([g.a,...g.w]),diagnose:()=>({tag:'en-hello',msg:`Denk an die Bedeutung: „${g.de}“`}),explain:g.t().replace('___',g.a),after:`${W(g.t().replace('___',g.a))}<br>${spk(g.t().replace('___',g.a))}`}}
const HELLOS={'Hello!':'Hallo!','Goodbye!':'Auf Wiedersehen!','Good morning!':'Guten Morgen!','Good night!':'Gute Nacht!','Thank you!':'Danke!','Please!':'Bitte!'};

/* Kleiner Test: wie in der Schule – Bild anschauen, auf Englisch schreiben oder auswählen */
function genTest(){return pick([
 ()=>genSchool('write'),()=>genSchool('write'),()=>genSchool('pic'),
 ()=>genColour('write'),()=>genColour('obj'),
 ()=>genNumber('write'),()=>genNumber('d2w'),
 ()=>genHello('answer'),()=>genHello('sit'),
 ()=>genPlace('pic'),()=>genPlace('write')])()}

/* ---------- Lernkarten ---------- */
const card=(x,pic)=>`<button class="encard" data-en="${esc(x.en)}">${pic}<b>${esc(x.en)}</b><small>${esc(x.de)}</small><span class="spk">${ICON.speaker}${x.say&&x.say!==x.en?esc(x.say):'hören'}</span></button>`;
const gallery=(list,f)=>`<p class="small muted">Tippe auf ein Bild – Sternchen spricht das Wort vor.</p><div class="engrid">${list.map(x=>card(x,f(x))).join('')}</div>`;
const tips=list=>`<ul class="rules">${list.filter(x=>x.tip).map(x=>`<li>${W(x.en)}: ${x.tip}</li>`).join('')}</ul>`;
const HOWTO={h:'So übst du',b:`<ol class="rules"><li><b>Anhören:</b> Tippe auf ${ICON.speaker} und sprich laut nach.</li><li><b>Anschauen:</b> Bild und Wort zusammen merken.</li><li><b>Schreiben:</b> Englisch schreibt man oft anders, als man es spricht. Die Tipps helfen!</li></ol><div class="merk"><small>Merk dir</small>Englische Wörter schreibt man <b>klein</b> – auch Dinge wie <b>pencil</b> oder <b>book</b>.</div>`};

const ST=[
 {id:'en-school',title:'School things',sub:'Schulsachen: pen, pencil, ruler …',gen:()=>genSchool(),n:6,learn:[
  {h:'School things',b:gallery(SCHOOL.slice(0,6),x=>x.pic())},
  {h:'More school things',b:gallery(SCHOOL.slice(6),x=>x.pic())},
  {h:'Merk-Tricks',b:tips(SCHOOL)},HOWTO]},
 {id:'en-colours',title:'Colours',sub:'Farben: red, blue, yellow …',gen:()=>genColour(),n:6,learn:[
  {h:'Colours',b:gallery(COLOURS,x=>x.pic())},
  {h:'Merk-Tricks',b:tips(COLOURS)+`<p>Frage und Antwort:</p>${bub('What colour is the pencil?','The pencil is yellow.')}`}]},
 {id:'en-numbers',title:'Numbers 1–20',sub:'Zahlen: one, two, three …',gen:()=>genNumber(),n:6,learn:[
  {h:'Numbers 1–10',b:`<div class="engrid">${NUM.slice(1,11).map((w,i)=>card({en:w,de:String(i+1)},`<span style="font-family:var(--display);font-size:2.4rem;font-weight:700;display:block">${i+1}</span>`)).join('')}</div>`},
  {h:'Numbers 11–20',b:`<div class="engrid">${NUM.slice(11).map((w,i)=>card({en:w,de:String(i+11)},`<span style="font-family:var(--display);font-size:2.4rem;font-weight:700;display:block">${i+11}</span>`)).join('')}</div><div class="merk"><small>Merk dir</small>Ab 13 hört man am Ende <b>-teen</b>: thir<b>teen</b>, four<b>teen</b> … nine<b>teen</b>.</div>`},
  {h:'Achtung, Stolperwörter!',b:`<ul class="rules">${Object.entries(NTIP).map(([k,t])=>`<li><b>${k}</b> ${W(NUM[k])}: ${t}</li>`).join('')}</ul>`}]},
 {id:'en-hello',title:'Hello!',sub:'Sich vorstellen: My name is …',gen:()=>genHello(),n:6,learn:[
  {h:'Hello and goodbye',b:`<div class="engrid">${Object.entries(HELLOS).map(([e,d])=>card({en:e,de:d},'')).join('')}</div>`},
  {h:'Ich stelle mich vor',get b(){return DLG.map(d=>bub(`${esc(d.q)} <span class="muted small">(${d.de})</span>`,`${d.a()} <span class="muted small">(${d.ad})</span>`)).join('')+`<p>${spk(DLG.map(d=>d.q+' '+d.a()).join(' '))}</p>`}},
  {h:'Merk-Trick',b:`<div class="merk"><small>Merk dir</small><b>What's your name?</b> – <b>My name is …</b><br><b>How old are you?</b> – <b>I'm …</b><br>„How old“ heißt: Wie <b>alt</b>?</div>`}]},
 {id:'en-places',title:'Places',sub:'Orte: school, park, zoo …',gen:()=>genPlace(),n:6,learn:[
  {h:'Places',b:gallery(PLACES,x=>x.pic())},
  {h:'Merk-Tricks',b:`<ul class="rules"><li>${W('playground')}: <b>play</b> (spielen) + <b>ground</b> (Boden) = Spielplatz</li><li>${W('classroom')}: <b>class</b> (Klasse) + <b>room</b> (Zimmer)</li><li>${W('farm')}: Auf der Farm wohnen die Pferde!</li>${PLACES.filter(x=>x.tip).map(x=>`<li>${W(x.en)}: ${x.tip}</li>`).join('')}</ul>`}]}
];

registerTopic({
 id:'en3',subject:'englisch',
 title:'Englisch Klasse 3',
 sub:'School, colours, numbers, places',
 stations:ST,
 turnier:{title:'Kleiner Test',sub:'Wie in der Schule',n:10,gen:genTest},
 errNames:{
  'en-school':'Schulsachen verwechselt',
  'en-colour':'Farben verwechselt',
  'en-number':'Zahlen bis 20',
  'en-hello':'Sich vorstellen / Begrüßung',
  'en-place':'Orte verwechselt',
  'en-spell':'Englische Wörter richtig schreiben'},
 parentNote:'Wortschatz Englisch Klasse 3 (britisches Englisch wie in der Grundschule): Schulsachen, Farben, Zahlen bis 20, sich vorstellen und Orte. Der „Kleine Test“ ist aufgebaut wie eine Probe: Bild anschauen, englisches Wort schreiben oder auswählen. Vorlesen nutzt die englische Stimme des Geräts – fehlt sie, helfen die „Sprich:“-Hinweise.'
});
})();

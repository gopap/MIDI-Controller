const $=s=>document.querySelector(s),KEY="ctscmd.v1";
const NN=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const tl=t=>!t?"none":t.t==="note"?"Note "+NN[t.n%12]+(Math.floor(t.n/12)-1):t.t==="cc"?"CC "+t.n:"Prog "+t.n;
const GMN="Acoustic Grand Piano,Bright Acoustic Piano,Electric Grand Piano,Honky-tonk Piano,Electric Piano 1,Electric Piano 2,Harpsichord,Clavinet,Celesta,Glockenspiel,Music Box,Vibraphone,Marimba,Xylophone,Tubular Bells,Dulcimer,Drawbar Organ,Percussive Organ,Rock Organ,Church Organ,Reed Organ,Accordion,Harmonica,Tango Accordion,Nylon Guitar,Steel Guitar,Jazz Guitar,Clean Guitar,Muted Guitar,Overdriven Guitar,Distortion Guitar,Guitar Harmonics,Acoustic Bass,Finger Bass,Pick Bass,Fretless Bass,Slap Bass 1,Slap Bass 2,Synth Bass 1,Synth Bass 2,Violin,Viola,Cello,Contrabass,Tremolo Strings,Pizzicato Strings,Orchestral Harp,Timpani,String Ensemble 1,String Ensemble 2,Synth Strings 1,Synth Strings 2,Choir Aahs,Voice Oohs,Synth Voice,Orchestra Hit,Trumpet,Trombone,Tuba,Muted Trumpet,French Horn,Brass Section,Synth Brass 1,Synth Brass 2,Soprano Sax,Alto Sax,Tenor Sax,Baritone Sax,Oboe,English Horn,Bassoon,Clarinet,Piccolo,Flute,Recorder,Pan Flute,Blown Bottle,Shakuhachi,Whistle,Ocarina,Square Lead,Saw Lead,Calliope Lead,Chiff Lead,Charang Lead,Voice Lead,Fifths Lead,Bass + Lead,New Age Pad,Warm Pad,Polysynth Pad,Choir Pad,Bowed Pad,Metallic Pad,Halo Pad,Sweep Pad,Rain FX,Soundtrack FX,Crystal FX,Atmosphere FX,Brightness FX,Goblins FX,Echoes FX,Sci-Fi FX,Sitar,Banjo,Shamisen,Koto,Kalimba,Bagpipe,Fiddle,Shanai,Tinkle Bell,Agogo,Steel Drums,Woodblock,Taiko Drum,Melodic Tom,Synth Drum,Reverse Cymbal,Guitar Fret Noise,Breath Noise,Seashore,Bird Tweet,Telephone Ring,Helicopter,Applause,Gunshot".split(",");
const TD=[
["PIANO","STEREO GRAND PIANO 0 2|GRAND PIANO 0 1|BRIGHT PIANO 1 2|MODERN PIANO 1 3|DANCE PIANO 1 1|MELLOW PIANO 0 3|STRINGS PIANO 0 8|HONKY-TONK 3 2|OCTAVE PIANO 3 9|BASS/PIANO 0 9|ELEC.GRAND PIANO 2 2|MODERN E.G.PIANO 2 3|HARPSICHORD 6 2|HARPSICHORD & STRINGS 6 1"],
["ELECTRIC PIANO","ELEC.PIANO 4 2|FM E.PIANO 5 5|60’S E.PIANO 4 5|CHORUS E.PIANO 1 4 9|CHORUS E.PIANO 2 4 6|MODERN E.PIANO 5 2|SOFT E.PIANO 4 8|SYNTH-STR.E.PIANO 4 3|CLEAN E.PIANO 4 4|CLAVI 1 7 2|CLAVI 2 7 3|SOFT CLAVI 7 1|DETUNE CLAVI 7 8|SEQUENCE CLAVI 7 9"],
["CHROMATIC PERC.","VIBRAPHONE 1 11 2|VIBRAPHONE 2 11 1|SOFT VIBRAPHONE 1 11 3|SOFT VIBRAPHONE 2 11 4|MARIMBA 12 2|SOFT MARIMBA 12 1|CELESTA 1 8 2|CELESTA 2 8 1|GLOCKENSPIEL 9 2|MUSIC BOX 1 10 2|MUSIC BOX 2 10 1|XYLOPHONE 13 2|TUBULAR BELL 14 2|DULCIMER 15 2"],
["ORGAN","DRAWBAR ORGAN 1 16 2|DRAWBAR ORGAN 2 16 1|PERC.ORGAN 1 17 2|PERC.ORGAN 2 17 3|ELEC.ORGAN 1 16 8|ELEC.ORGAN 2 16 4|JAZZ ORGAN 1 17 4|JAZZ ORGAN 2 17 6|ROCK ORGAN 1 18 2|ROCK ORGAN 2 18 1|FULL DRAWBAR 16 9|CLICK ORGAN 18 7|8’ORGAN 17 5|CHURCH ORGAN 1 19 2|CHURCH ORGAN 2 19 3|CHAPEL ORGAN 19 8|THEATER ORGAN 19 6|REED ORGAN 20 2|ACCORDION 21 2|BANDONEON 23 2|HARMONICA 1 22 2|HARMONICA 2 22 8"],
["GUITAR","NYLON STR.GUITAR 24 2|STEEL STR.GUITAR 25 2|12 STR.GUITAR 25 8|CHORUS STEEL GT 25 9|JAZZ GUITAR 26 2|OCT.JAZZ GUITAR 26 8|CLEAN GUITAR 1 27 2|CLEAN GUITAR 2 27 1|MUTE GUITAR 28 2|OVERDRIVE GUITAR 29 2|DISTORTION GUITAR 30 2|POWER DIST.GUITAR 30 5|FEEDBACK GUITAR 31 8|DIST.GUITAR & BASS 30 6"],
["BASS","ACOUSTIC BASS 32 2|FINGERED BASS 33 2|PICKED BASS 34 2|FRETLESS BASS 35 2|SLAP BASS 37 2|SAW SYNTH-BASS 38 2|SQUARE SYNTH-BASS 39 2|DIGI ROCK BASS 39 1|TRANCE BASS 38 4|SINE BASS 39 6"],
["STR/ORCHESTRA","VIOLIN 40 2|SLOW VIOLIN 40 8|VIOLA 41 2|CELLO 42 2|SLOW CELLO 42 1|CONTRABASS 43 2|VIOLIN & CELLO 40 3|CELLO SECTION 42 4|PIZZICATO STRINGS 45 2|HARP 1 46 2|HARP 2 46 1|CHORUS HARP 46 8"],
["ENSEMBLE","STRINGS 48 2|SLOW STRINGS 49 2|WIDE STRINGS 48 16|CHAMBER 48 3|OCTAVE STRINGS 48 32|STRINGS SFZ 48 8|TREMOLO STRINGS 49 1|FLUTE & STRINGS 49 3|CHOIR STRINGS 52 3|SYNTH-STRINGS 1 50 2|SYNTH-STRINGS 2 51 2|SYNTH-STRINGS 3 51 3|FAST SYNTH-STRINGS 50 3|CHOIR AAHS 52 2|VOICE DOO 53 2|SYNTH-VOICE 54 2|SYNTH-VOICE PAD 54 8|CHORUS SYNTH-VOICE 54 9|ORCHESTRA HIT 1 55 2|ORCHESTRA HIT 2 55 1"],
["BRASS","TRUMPET 56 2|MELLOW TRUMPET 56 8|TRUMPET SFZ 56 1|TROMBONE 57 2|TUBA 58 2|MUTE TRUMPET 59 2|FRENCH HORN 60 2|FRENCH HORN SECTION 60 1|BRASS 61 2|BRASS SECTION 1 61 3|BRASS SECTION 2 61 6|BRASS SECTION 3 61 7|MELLOW BRASS 61 1|HARD BRASS 61 5|BRASS SFZ 61 8|BRASS & STRINGS 61 4|SYNTH-BRASS 1 62 2|SYNTH-BRASS 2 63 2|ANALOG SYNTH-BRASS 1 62 8|ANALOG SYNTH-BRASS 2 62 9"],
["REED/PIPE","ALTO SAX 1 65 1|ALTO SAX 2 65 2|HARD A.SAX 65 3|BREATHY A.SAX 65 8|TENOR SAX 66 1|SOPRANO SAX 1 64 2|SOPRANO SAX 2 64 1|BARITONE SAX 1 67 2|BARITONE SAX 2 67 1|SAX SECTION 65 9|CLARINET 71 2|OBOE 68 2|SOLO OBOE 68 4|BASSOON 70 5|FLUTE 1 73 2|FLUTE 2 73 1|PURE FLUTE 73 8|PICCOLO 72 2|RECORDER 74 2|PAN FLUTE 75 2|BOTTLE BLOW 1 76 2|BOTTLE BLOW 2 76 1|WHISTLE 78 2|OCARINA 79 2|FLUTE & OBOE 73 3"],
["SYNTH-LEAD","SQUARE LEAD 1 80 2|SQUARE LEAD 2 80 3|SQUARE LEAD 3 80 1|SAW LEAD 1 81 2|SAW LEAD 2 81 1|SAW LEAD 3 81 5|MELLOW SAW LEAD 81 8|SQUARE PULSE LEAD 80 5|SEQUENCE SAW 81 9|SEQUENCE SINE 80 9|SINE LEAD 80 8|SS LEAD 81 3|SEQUENCE SQUARE 80 7|SEQUENCE PULSE 80 16|SLOW SAW LEAD 81 4|CALLIOPE 82 2|VENT LEAD 82 5|VENT SYNTH 82 1|CHIFF LEAD 83 2|SEQUENCE LEAD 1 83 5|SEQUENCE LEAD 2 83 3|VOICE LEAD 85 2|DISTORTION LEAD 84 8|CHARANG 84 2|CHURCH LEAD 85 4|SYNTH-VOICE LEAD 85 7|FIFTH LEAD 86 4|FIFTH SAW LEAD 86 2|FIFTH SQUARE LEAD 86 3|FIFTH SEQUENCE 86 1|BASS+LEAD 87 2|DANCE SQUARE LEAD 80 48|DANCE SYNC SQUARE LEAD 80 49|DANCE SAW LEAD 81 48|DANCE SYNC SAW LEAD 81 49|DANCE POLY SAW LEAD 81 50|DANCE SAW BASS 87 48"],
["SYNTH-PAD","FANTASY 1 88 2|FANTASY 2 88 3|WARM VOX 89 8|WARM PAD 89 2|SINE PAD 89 3|SOFT PAD 89 4|OLD TAPE PAD 89 6|POLYSYNTH 1 90 2|POLYSYNTH 2 90 1|POLY SAW 90 8|SPACE CHOIR 91 1|HEAVEN 91 2|SQUARE PAD 92 1|BOWED PAD 92 2|GLASS PAD 92 3|ETHNIC PAD 93 2|HARD METAL PAD 93 4|CHORUS PAD 94 1|HALO PAD 94 2|SWEEP PAD 95 2|RAIN DROP 96 2|SPACE VOICE 97 1|SOUND TRACK 1 97 2|SOUND TRACK 2 97 3|RAVE 97 8|CRYSTAL 98 2|CHORAL BELL 98 16|CELESTA PAD 99 1|ATMOSPHERE 99 2|BRIGHT BELL PAD 100 1|BRIGHTNESS 100 2|GOBLIN 101 2|ECHO PAD 102 2|ECHO DROP 102 3|POLY DROP 102 4|STAR THEME 103 2|SPACE PAD 103 8|DANCE SAW PAD 90 48|DANCE SQUARE PAD 1 90 49|DANCE SQUARE PAD 2 90 50"],
["INDIAN","SITAR 1 104 2|SITAR 2 104 3|TANPURA 1 104 32|TANPURA 2 104 33|HARMONIUM 1 20 32|HARMONIUM 2 20 33|SHANAI 1 111 2|SHANAI 2 111 3|SANTUR 1 15 3|SANTUR 2 15 4|TABLA 116 16"],
["ETHNIC","YANG QIN 1 15 8|YANG QIN 2 15 9|DI ZI 72 16|ZHENG 107 1|SHENG 109 8|SUO NA 111 32|XIAO 77 32|PI PA 105 32|BANJO 105 2|THUMB PIANO 108 2|STEEL DRUMS 114 2|RABAB 105 8|KOTO 107 2"]
];
const TONES=[];
TD.forEach(([g,s])=>s.split("|").forEach(e=>{const m=e.match(/^(.*) (\d+) (\d+)$/);TONES.push({g,n:m[1],p:+m[2],m:+m[3]})}));
GMN.forEach((n,i)=>TONES.push({g:"GM TONES",n:"GM "+n,p:i,m:0}));
[["STANDARD SET 1",0],["STANDARD SET 2",1],["DANCE SET",29],["BRUSH SET",40],["ORCHESTRA SET",48],["INDIAN SET",49]].forEach(([n,p])=>TONES.push({g:"DRUM SET",n,p,m:120}));
function toneOpts(q,c){
  q=(q||"").trim().toLowerCase();const cur=TONES.findIndex(t=>t.p===c.prog&&t.m===c.msb);
  let h='<option value="">'+(cur<0?"Custom numbers (pick a preset)":"Pick a tone…")+'</option>',g="";
  TONES.forEach((t,i)=>{
    if(q&&!(t.n.toLowerCase().includes(q)||String(i+1)===q||t.g.toLowerCase().includes(q)))return;
    if(t.g!==g){if(g)h+="</optgroup>";h+='<optgroup label="'+t.g+'">';g=t.g}
    h+='<option value="'+i+'"'+(i===cur?" selected":"")+">"+String(i+1).padStart(3,"0")+" · "+t.n+"</option>"});
  return h+(g?"</optgroup>":"");
}
const SW=["#0ea5e9","#22c55e","#eab308","#f97316","#ef4444","#ec4899","#a855f7","#14b8a6","#94a3b8"];
const txt=h=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return(r*299+g*587+b*114)/1000>150?"#0b0c0f":"#ffffff"};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const mk=(t,l,o={})=>Object.assign({id:Math.random().toString(36).slice(2,9),t,l,pg:0,prog:0,msb:0,lsb:0,cc:7,on:127,off:0,mom:false,note:60,vel:100,rt:"start",min:0,max:127,val:100},o);
function defaults(){
  const T=[["Stereo Grand Piano",0,2],["Elec. Piano",4,2],["Drawbar Organ",16,2],["Nylon Guitar",24,2],["Strings",48,2],["Brass",61,2],["Flute",73,2],["Saw Lead",81,2]].map(([l,p,m])=>mk("tone",l,{prog:p,msb:m}));
  const F=[["Volume",7,100],["Expression",11,127],["Pan",10,64],["Reverb",91,40],["Chorus",93,0],["Modulation",1,0]].map(([l,c,v])=>mk("fader",l,{cc:c,val:v,pg:1}));
  return {v:2,ch:1,bank:true,thru:false,inSel:"all",outSel:"",pg:0,sel:null,oct:4,keys:true,pages:["Tones","Mixer","Transport"],
    ctl:[...T,...F,mk("cc","Sustain",{cc:64,mom:true,pg:1}),mk("cc","All notes off",{cc:123,on:0,off:0,mom:true,pg:1}),mk("rt","Start",{rt:"start",pg:2}),mk("rt","Stop",{rt:"stop",pg:2}),mk("rt","Continue",{rt:"cont",pg:2})]};
}
let st=defaults();
let old=false;
try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s&&s.ctl&&s.pages){st=Object.assign(st,s);old=!s.v}}catch(e){}
if(old){const O={"Piano":0,"E. Piano":4,"Organ":16,"Guitar":24,"Strings":48,"Brass":61,"Flute":73,"Synth":81},N=defaults().ctl.filter(c=>c.t==="tone");st.ctl.forEach(c=>{if(c.t==="tone"&&c.msb===0&&O[c.l]===c.prog){const n=N.find(x=>x.prog===c.prog);if(n){c.msb=n.msb;c.l=n.l}}});st.v=2;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
let access=null,out=null,edit=false,cap=false,learn=null,cur=null,bk={msb:0,lsb:0},logs=[];
const sel=()=>st.ctl.find(x=>x.id===st.sel);
const ch0=()=>st.ch-1;
function log(m){logs.unshift(m);logs=logs.slice(0,6);$("#log").textContent=logs.join("\n")}
function warn(m){const w=$("#warn");w.textContent=m;w.style.display=m?"block":"none"}

/* ---------- output ---------- */
function send(b){
  if(out){try{out.send(b)}catch(e){log("Send error: "+e.message)}}
}
function press(c,down){
  const ch=ch0();
  if(!out)log("No output connected yet");
  if(c.t==="tone"){if(!down)return;if(st.bank){send([0xb0|ch,0,c.msb]);send([0xb0|ch,32,c.lsb])}send([0xc0|ch,c.prog]);cur=c.id;log(c.l+": program "+c.prog+", MSB "+c.msb+", LSB "+c.lsb)}
  else if(c.t==="cc"){if(c.mom)send([0xb0|ch,c.cc,down?c.on:c.off]);else if(down){c.state=!c.state;send([0xb0|ch,c.cc,c.state?c.on:c.off]);log(c.l+": CC "+c.cc+" = "+(c.state?c.on:c.off))}}
  else if(c.t==="note")send([(down?0x90:0x80)|ch,c.note,down?c.vel:0]);
  else if(c.t==="rt"){if(down){send([{start:0xfa,stop:0xfc,cont:0xfb}[c.rt]]);log("Sent "+c.rt)}}
  paint();
}

/* ---------- input ---------- */
function handle(d){
  const s=d[0];if(s>=0xf8||d.length<2)return;
  const ty=s&0xf0,v=d[2]||0;
  if(cap&&sel()){const c=sel();
    if(ty===0xb0&&d[1]===0){bk.msb=v;log("Keyboard sent Bank MSB "+v);return}
    if(ty===0xb0&&d[1]===32){bk.lsb=v;log("Keyboard sent Bank LSB "+v);return}
    if(ty===0xc0){c.prog=d[1];c.msb=bk.msb;c.lsb=bk.lsb;bk={msb:0,lsb:0};cap=false;log("Captured: program "+c.prog+", MSB "+c.msb+", LSB "+c.lsb);save();render();return}}
  const t0=ty===0x90&&v>0?{t:"note",n:d[1]}:ty===0xb0?{t:"cc",n:d[1]}:ty===0xc0?{t:"pc",n:d[1]}:null;
  if(learn&&t0&&!(t0.t==="cc"&&!v)){const c=st.ctl.find(x=>x.id===learn);if(c){c.trig=t0;log(c.l+" trigger: "+tl(t0))}learn=null;save();panel();return}
  if(t0){const c=st.ctl.find(x=>x.trig&&x.trig.t===t0.t&&x.trig.n===t0.n);
    if(c){
      if(c.t==="fader"){if(t0.t==="cc"){c.val=Math.round(c.min+(c.max-c.min)*v/127);send([0xb0|ch0(),c.cc,c.val]);render()}}
      else if(!(t0.t==="cc"&&!v)){press(c,true);if(c.t==="note"||(c.t==="cc"&&c.mom))setTimeout(()=>press(c,false),150)}
      return}}
  if(st.thru&&out)send(Array.from(d));
}

/* ---------- Web MIDI ---------- */
async function connect(){
  if(!navigator.requestMIDIAccess){warn("This browser doesn’t support Web MIDI. Use Chrome or Edge on a laptop or Android phone (iPhone and Safari don’t support it).");return}
  try{access=await navigator.requestMIDIAccess({sysex:false})}
  catch(e){warn("MIDI access was blocked ("+e.message+"). If this page is inside a preview frame, open it in its own browser tab and allow the MIDI prompt.");return}
  warn("");access.onstatechange=refresh;refresh();
}
function refresh(){
  const si=$("#sIn"),so=$("#sOut"),ins=[...access.inputs.values()],outs=[...access.outputs.values()];
  si.innerHTML='<option value="all">All inputs</option>'+ins.map(i=>'<option value="'+i.id+'">'+esc(i.name)+'</option>').join("");
  so.innerHTML='<option value="">None</option>'+outs.map(o=>'<option value="'+o.id+'">'+esc(o.name)+'</option>').join("");
  if(![...si.options].some(o=>o.value===st.inSel))st.inSel="all";si.value=st.inSel;
  if(![...so.options].some(o=>o.value&&o.value===st.outSel)){const c=outs.find(o=>/ct-s|casio/i.test(o.name));st.outSel=c?c.id:""}
  so.value=st.outSel;pickOut();
  ins.forEach(i=>{i.onmidimessage=e=>{if(st.inSel==="all"||st.inSel===i.id)handle(e.data)}});
  $("#cU").textContent="USB: "+ins.length+" in / "+outs.length+" out";$("#cU").classList.toggle("on",ins.length+outs.length>0);
  log("Outputs: "+(outs.map(o=>o.name).join(", ")||"none"));
}
function pickOut(){out=access?([...access.outputs.values()].find(o=>o.id===st.outSel)||null):null;save()}

/* ---------- UI ---------- */
const sub=c=>c.t==="tone"?"Prog "+c.prog+(c.msb?" · MSB "+c.msb:""):c.t==="cc"?"CC "+c.cc+(c.mom?" · hold":" · toggle"):c.t==="note"?NN[c.note%12]+(Math.floor(c.note/12)-1):c.t==="rt"?"MIDI "+c.rt:"CC "+c.cc;
function render(){
  document.body.classList.toggle("edit",edit);
  $("#tabs").innerHTML=st.pages.map((p,i)=>'<button data-p="'+i+'" class="'+(i===st.pg?"act":"")+'">'+esc(p)+'</button>').join("");
  $("#tabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{st.pg=+b.dataset.p;st.sel=null;save();render()});
  $("#pgbar").style.display=edit?"flex":"none";$("#pgName").value=st.pages[st.pg];
  const g=$("#grid");g.innerHTML="";
  st.ctl.filter(c=>c.pg===st.pg).forEach(c=>{
    const d=document.createElement("div");d.className="ctl "+c.t+(edit&&c.id===st.sel?" sel":"");d.dataset.id=c.id;if(c.col){d.style.setProperty("--c",c.col);d.style.setProperty("--ct",txt(c.col))}
    if(c.t==="fader"){
      d.innerHTML='<span class="l">'+esc(c.l)+'</span><input type="range" min="'+c.min+'" max="'+c.max+'" value="'+c.val+'"><span class="v">'+c.val+' · CC '+c.cc+'</span>';
      const r=d.querySelector("input");r.oninput=()=>{c.val=+r.value;d.querySelector(".v").textContent=c.val+" · CC "+c.cc;send([0xb0|ch0(),c.cc,c.val]);save()};
    }else{
      d.innerHTML='<span class="l">'+esc(c.l)+'</span><small>'+sub(c)+'</small>';
      d.onpointerdown=e=>{if(edit)return;try{d.setPointerCapture(e.pointerId)}catch(x){}d.classList.add("hit");press(c,true)};
      d.onpointerup=d.onpointercancel=()=>{if(edit)return;d.classList.remove("hit");if(c.t==="note"||(c.t==="cc"&&c.mom))press(c,false)};
    }
    d.onclick=()=>{if(edit){st.sel=c.id;cap=false;learn=null;render()}};
    g.appendChild(d);
  });
  paint();panel();
}
function paint(){document.querySelectorAll(".ctl").forEach(el=>{const c=st.ctl.find(x=>x.id===el.dataset.id);if(c)el.classList.toggle("on",c.t==="tone"?c.id===cur:(c.t==="cc"&&!c.mom&&!!c.state))})}
function panel(){
  const p=$("#panel"),c=sel();
  if(!edit||!c||c.pg!==st.pg){p.style.display="none";return}
  p.style.display="block";
  const f=(l,k,ty,a)=>'<label>'+l+'<input data-k="'+k+'" type="'+(ty||"number")+'" '+(a===undefined?'min="0" max="127"':a)+'></label>';
  const F={tone:'<label style="flex-basis:100%">CT-S300 tone preset<input type="text" id="tq" placeholder="Search by name or number (e.g. piano, strings, 114)"><select id="tsel"></select></label>'+f("Program","prog")+f("Bank MSB","msb")+f("Bank LSB","lsb"),
    cc:f("CC number","cc")+f("On value","on")+f("Off value","off")+'<label class="ck"><input data-k="mom" type="checkbox"> Hold (momentary)</label>',
    note:f("Note number","note")+f("Velocity","vel"),fader:f("CC number","cc")+f("Min","min")+f("Max","max"),
    rt:'<label>Action<select data-k="rt"><option value="start">Start</option><option value="stop">Stop</option><option value="cont">Continue</option></select></label>'}[c.t];
  const T=[["tone","Tone (program change)"],["cc","CC button"],["note","Note button"],["fader","Fader (CC)"],["rt","Start / Stop / Continue"]];
  p.innerHTML='<div class="row" style="margin-top:0">'+f("Label","l","text","")+'<label>Type<select data-k="t">'+T.map(x=>'<option value="'+x[0]+'">'+x[1]+'</option>').join("")+'</select></label></div><div class="row">'+F+'</div>'+
    '<div class="row"><label>Colour<div class="sw">'+SW.map(x=>'<button data-c="'+x+'" style="background:'+x+'" title="'+x+'"></button>').join("")+'<input type="color" id="cPick" value="'+(c.col||"#0ea5e9")+'"><button id="cRst">Default</button><button id="cAll">Apply to whole page</button></div></label></div>'+
    '<div class="row">'+(c.t==="tone"?'<button id="bCap" class="'+(cap?"act":"")+'">'+(cap?"Pick a tone on the keyboard…":"Capture tone from CT-S300")+'</button>':"")+
    '<button id="bLrn" class="'+(learn?"act":"")+'">'+(learn?"Press a controller button…":"Learn external trigger")+'</button><button id="bL">◀</button><button id="bR">▶</button><button id="bDel">Delete</button></div><div class="hint">External trigger: '+tl(c.trig)+'</div>';
  p.querySelectorAll("[data-k]").forEach(el=>{const k=el.dataset.k;
    if(el.type==="checkbox")el.checked=!!c[k];else el.value=c[k];
    el.onchange=()=>{c[k]=el.type==="checkbox"?el.checked:el.type==="number"?Math.max(0,Math.min(127,+el.value||0)):el.value;save();render()}});
  const bc=$("#bCap");if(bc)bc.onclick=()=>{cap=!cap;learn=null;panel()};
  $("#bLrn").onclick=()=>{learn=learn?null:c.id;cap=false;panel()};
  const mv=d=>{const a=st.ctl,i=a.indexOf(c);let j=i+d;while(a[j]&&a[j].pg!==c.pg)j+=d;if(a[j]){[a[i],a[j]]=[a[j],a[i]];save();render()}};
  $("#bL").onclick=()=>mv(-1);$("#bR").onclick=()=>mv(1);
  p.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{c.col=b.dataset.c;save();render()});
  $("#cPick").onchange=e=>{c.col=e.target.value;save();render()};
  $("#cRst").onclick=()=>{delete c.col;save();render()};
  $("#cAll").onclick=()=>{st.ctl.forEach(x=>{if(x.pg===c.pg){if(c.col)x.col=c.col;else delete x.col}});save();render()};
  $("#bDel").onclick=()=>{st.ctl=st.ctl.filter(x=>x!==c);st.sel=null;save();render()};
  if(c.t==="tone"){const q=$("#tq"),sl=$("#tsel"),fill=()=>{sl.innerHTML=toneOpts(q.value,c)};fill();q.oninput=fill;sl.onchange=()=>{if(sl.value==="")return;const t=TONES[+sl.value];c.prog=t.p;c.msb=t.m;c.lsb=0;c.l=t.n;save();render()}}
}
function keys(){
  const k=$("#keys");k.innerHTML="";$("#oLb").textContent="C"+st.oct+" – B"+(st.oct+1);
  $("#keysWrap").style.display=st.keys?"block":"none";
  let w=0;const base=12*(st.oct+1);
  for(let i=0;i<24;i++){
    const n=i%12,white=[0,2,4,5,7,9,11].includes(n),note=base+i,e=document.createElement("div");
    e.className="key "+(white?"w":"b");
    if(white)w++;else e.style.left="calc("+(w*100/14)+"% - 2.2%)";
    e.onpointerdown=ev=>{try{e.setPointerCapture(ev.pointerId)}catch(x){}e.classList.add("dn");send([0x90|ch0(),note,100])};
    e.onpointerup=e.onpointercancel=()=>{e.classList.remove("dn");send([0x80|ch0(),note,0])};
    k.appendChild(e);
  }
}

/* ---------- wiring ---------- */
$("#sCh").innerHTML=Array.from({length:16},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+"</option>").join("");
$("#sCh").value=st.ch;$("#kBank").checked=st.bank;$("#kThru").checked=st.thru;
$("#sCh").onchange=e=>{st.ch=+e.target.value;save()};
$("#kBank").onchange=e=>{st.bank=e.target.checked;save()};
$("#kThru").onchange=e=>{st.thru=e.target.checked;save()};
$("#sIn").onchange=e=>{st.inSel=e.target.value;save()};
$("#sOut").onchange=e=>{st.outSel=e.target.value;pickOut()};
$("#bUsb").onclick=connect;
$("#bEdit").onclick=()=>{edit=!edit;cap=false;learn=null;$("#bEdit").classList.toggle("act",edit);$("#bEdit").textContent=edit?"Done editing":"Edit layout";render()};
$("#bPanic").onclick=()=>{send([0xb0|ch0(),123,0]);send([0xb0|ch0(),120,0]);log("All notes off")};
$("#pgName").onchange=e=>{st.pages[st.pg]=e.target.value||"Page";save();render()};
$("#bAddPg").onclick=()=>{st.pages.push("Page "+(st.pages.length+1));st.pg=st.pages.length-1;save();render()};
$("#bDelPg").onclick=()=>{if(st.pages.length<2)return;st.ctl=st.ctl.filter(c=>c.pg!==st.pg).map(c=>(c.pg>st.pg?(c.pg--,c):c));st.pages.splice(st.pg,1);st.pg=Math.max(0,st.pg-1);st.sel=null;save();render()};
$("#bAddCtl").onclick=()=>{const c=mk("tone","New",{pg:st.pg});st.ctl.push(c);st.sel=c.id;save();render()};
$("#bKeys").onclick=()=>{st.keys=!st.keys;save();keys()};
$("#oDn").onclick=()=>{st.oct=Math.max(0,st.oct-1);save();keys()};
$("#oUp").onclick=()=>{st.oct=Math.min(8,st.oct+1);save();keys()};
$("#bExp").onclick=()=>{$("#io").value=JSON.stringify({pages:st.pages,ctl:st.ctl})};
$("#bImp").onclick=()=>{try{const s=JSON.parse($("#io").value);if(!s.ctl||!s.pages)throw 0;st.ctl=s.ctl;st.pages=s.pages;st.pg=0;st.sel=null;save();render();log("Layout loaded")}catch(e){log("That JSON isn’t a valid layout")}};
$("#bRst").onclick=()=>{const d=defaults();st.ctl=d.ctl;st.pages=d.pages;st.pg=0;st.sel=null;save();render();log("Layout reset")};
render();keys();
if(navigator.requestMIDIAccess)connect();else warn("This browser doesn’t support Web MIDI. Use Chrome or Edge.");

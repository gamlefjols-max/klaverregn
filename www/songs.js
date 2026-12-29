// Songs as text. "E4:1" = note:beats (length sticks until changed), "+" = chord, "-" = rest,
// "~:2" = hold the previous note longer, "|" = bar line. from = lowest white key of the 2-octave keyboard.
const J1='E4:.5 C5:1 E4:.5 C5:1 E4:.5 C5:.5', EL='E5:.5 D#5 E5 B4 D5 C5 | A4:1 -:.5 C4 E4 A4 | B4:1 -:.5 E4';
const DG='A4:.5 B4 C5 D5 E5 C5 E5:1 | D#5:.5 B4 D#5:1 D5:.5 A#4 D5:1 | A4:.5 B4 C5 D5 E5 C5 E5 A5 | G5 E5 C5 E5 G5:2';
const DL='A3:1 E4 A3 E4 | A3 D#4 A3 D4 | A3 E4 A3 E4 | C4 G4 C4 G4';
const SONGS=[
{id:'skala',t:'Skalaen op og ned',by:'Øvelse i C-dur',lv:1,bpm:80,bar:4,from:'C3',
 R:'C4:1 D4 E4 F4 | G4 A4 B4 C5 | C5 B4 A4 G4 | F4 E4 D4 C4 | -:4 | -:4 | -:4 | -:4 | C4:1 D4 E4 F4 | G4 A4 B4 C5 | C5 B4 A4 G4 | F4 E4 D4 C4',
 L:'-:4 | -:4 | -:4 | -:4 | C3:1 D3 E3 F3 | G3 A3 B3 C4 | C4 B3 A3 G3 | F3 E3 D3 C3 | C3 D3 E3 F3 | G3 A3 B3 C4 | C4 B3 A3 G3 | F3 E3 D3 C3'},
{id:'jakob',t:'Mester Jakob',by:'Fransk børnesang',lv:1,bpm:100,bar:4,from:'C3',
 R:'C4:1 D4 E4 C4 | C4 D4 E4 C4 | E4 F4 G4:2 | E4:1 F4 G4:2 | G4:.5 A4 G4 F4 E4:1 C4 | G4:.5 A4 G4 F4 E4:1 C4 | C4 G3 C4:2 | C4:1 G3 C4:2',
 L:'C3:2 G3 | C3 G3 | C3 E3 | C3 E3 | C3 E3 | C3 E3 | C3:1 - C3:2 | C3:1 - C3:2'},
{id:'stjerne',t:'Blinke, blinke lille stjerne',by:'Fransk folkemelodi',lv:1,bpm:96,bar:4,from:'C3',
 R:'C4:1 C4 G4 G4 | A4 A4 G4:2 | F4:1 F4 E4 E4 | D4 D4 C4:2 | G4:1 G4 F4 F4 | E4 E4 D4:2 | G4:1 G4 F4 F4 | E4 E4 D4:2 | C4:1 C4 G4 G4 | A4 A4 G4:2 | F4:1 F4 E4 E4 | D4 D4 C4:2',
 L:'C3:2 E3 | F3 E3 | D3 C3 | G3 C3 | E3 D3 | C3 G3 | E3 D3 | C3 G3 | C3 E3 | F3 E3 | D3 C3 | G3 C3'},
{id:'saints',t:'When the Saints',by:'Amerikansk spiritual',lv:1,bpm:132,bar:4,from:'C3',
 R:'-:1 C4 E4 F4 | G4:4 | -:1 C4 E4 F4 | G4:4 | -:1 C4 E4 F4 | G4:2 E4 | C4 E4 | D4:4 | -:1 E4 E4 D4 | C4:3 C4:1 | E4:2 G4:1 G4 | F4:2 E4:1 F4 | G4:2 E4 | C4 D4 | C4:4',
 L:'-:4 | C3:2 G3 | C3 G3 | C3 G3 | C3 G3 | C3 G3 | C3 E3 | G3 D3 | G3:4 | C3:2 E3 | C3 E3 | F3 A3 | C3 G3 | E3 G3 | C3:4'},
{id:'ode',t:'Til glæden',by:'Ludwig van Beethoven',lv:2,bpm:112,bar:4,from:'C3',
 R:'E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:.5 D4:2 | E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2 | D4:1 D4 E4 C4 | D4 E4:.5 F4 E4:1 C4 | D4 E4:.5 F4 E4:1 D4 | C4 D4 G3:2 | E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2',
 L:'C3:4 | G3 | C3:2 E3 | G3:4 | C3 | G3 | C3:2 E3 | G3 C3 | G3 C3 | G3 C3 | G3 E3 | D3:2 -:2 | C3:4 | G3 | C3:2 E3 | G3 C3'},
{id:'jingle',t:'Jingle Bells',by:'James Pierpont',lv:2,bpm:144,bar:4,from:'C3',
 R:'E4:1 E4 E4:2 | E4:1 E4 E4:2 | E4:1 G4 C4:1.5 D4:.5 | E4:4 | F4:1 F4 F4:1.5 F4:.5 | F4:1 E4 E4 E4:.5 E4 | E4:1 D4 D4 E4 | D4:2 G4 | E4:1 E4 E4:2 | E4:1 E4 E4:2 | E4:1 G4 C4:1.5 D4:.5 | E4:4 | F4:1 F4 F4:1.5 F4:.5 | F4:1 E4 E4 E4:.5 E4 | G4:1 G4 F4 D4 | C4:4',
 L:'C3:2 G3 | C3 G3 | C3 G3 | C3 G3 | F3 A3 | C3 G3 | D3 F#3 | G3 B3 | C3 G3 | C3 G3 | C3 G3 | C3 G3 | F3 A3 | C3 G3 | G3 B3 | C3:4'},
{id:'fodselsdag',t:'Tillykke med fødselsdagen',by:'Patty og Mildred Hill',lv:2,bpm:104,bar:3,from:'C3',
 R:'-:2 C4:.75 C4:.25 | D4:1 C4 F4 | E4:2 C4:.75 C4:.25 | D4:1 C4 G4 | F4:2 C4:.75 C4:.25 | C5:1 A4 F4 | E4 D4 Bb4:.75 Bb4:.25 | A4:1 F4 G4 | F4:3',
 L:'-:3 | F3:1 A3 A3 | C3 Bb3 Bb3 | C3 Bb3 Bb3 | F3 A3 A3 | F3 A3 A3 | D3 Bb3 Bb3 | C3 A3 C3 | F3:3'},
{id:'vugge',t:'Vuggevise',by:'Johannes Brahms',lv:3,bpm:84,bar:3,from:'C3',
 R:'-:2 E4:.5 E4 | G4:1.5 E4:.5 E4:1 | G4:2 E4:.5 G4 | C5:1 B4:1.5 A4:.5 | A4:1 G4 D4:.5 E4 | F4:1 D4 D4:.5 E4 | F4:2 D4:.5 F4 | B4 A4 G4:1 B4 | C5:2 C4:.5 C4 | C5:2 A4:.5 F4 | G4:2 E4:.5 C4 | F4:1 G4 A4 | G4:2 C4:.5 C4 | C5:2 A4:.5 F4 | G4:2 E4:.5 C4 | F4:1 E4 D4 | C4:3',
 L:'-:3 | C3:1 G3 G3 | C3 G3 G3 | C3 G3 G3 | C3 G3 G3 | D3 G3 G3 | D3 G3 G3 | D3 G3 G3 | C3 G3 G3 | F3 A3 A3 | C3 G3 G3 | D3 B3 B3 | C3 G3 G3 | F3 A3 A3 | C3 G3 G3 | D3 G3 G3 | C3:3'},
{id:'greensleeves',t:'Greensleeves',by:'Engelsk folkemelodi',lv:3,bpm:168,bar:6,from:'D3',
 R:'-:5 E4:1 | G4:2 A4:1 B4:1.5 C5:.5 B4:1 | A4:2 F#4:1 D4:1.5 E4:.5 F#4:1 | G4:2 E4:1 E4:1.5 D#4:.5 E4:1 | F#4:2 D#4:1 B3:2 E4:1 | G4:2 A4:1 B4:1.5 C5:.5 B4:1 | A4:2 F#4:1 D4:1.5 E4:.5 F#4:1 | G4:1.5 F#4:.5 E4:1 D#4:1.5 C#4:.5 D#4:1 | E4:3 E4 | D5 D5:1.5 C#5:.5 B4:1 | A4:2 F#4:1 D4:1.5 E4:.5 F#4:1 | G4:2 E4:1 E4:1.5 D#4:.5 E4:1 | F#4:2 D#4:1 B3:3 | D5:3 D5:1.5 C#5:.5 B4:1 | A4:2 F#4:1 D4:1.5 E4:.5 F#4:1 | G4:1.5 F#4:.5 E4:1 D#4:1.5 C#4:.5 D#4:1 | E4:6',
 L:'-:6 | E3:3 G3 | D3 A3 | E3 G3 | D#3 F#3 | E3 G3 | D3 A3 | E3 F#3 | E3 G3 | G3 B3 | D3 A3 | E3 G3 | D#3 F#3 | G3 B3 | D3 A3 | E3 F#3 | E3:6'},
{id:'menuet',t:'Menuet',by:'Christian Petzold',lv:3,bpm:112,bar:3,from:'C3',
 R:'G4:1 C4:.5 D4 E4 F4 | G4:1 C4 C4 | A4 F4:.5 G4 A4 B4 | C5:1 C4 C4 | F4 G4:.5 F4 E4 D4 | E4:1 F4:.5 E4 D4 C4 | B3:1 C4:.5 D4 E4 C4 | D4:3 | G4:1 C4:.5 D4 E4 F4 | G4:1 C4 C4 | A4 F4:.5 G4 A4 B4 | C5:1 C4 C4 | F4 G4:.5 F4 E4 D4 | E4:1 F4:.5 E4 D4 C4 | D4:1 E4:.5 D4 C4 B3 | C4:3',
 L:'C3:2 D3:1 | E3:3 | F3 | E3 | D3 | C3 | G3:1 E3 C3 | G3:2 D3:1 | C3:2 D3:1 | E3:3 | F3 | E3 | D3 | C3 | F3:1 G3 G3 | C3:3'},
{id:'canon',t:'Kanon',by:'Johann Pachelbel',lv:3,bpm:76,bar:4,from:'C3',
 R:'C5:2 B4 | A4 G4 | F4 E4 | F4 G4 | E4+C5 D4+B4 | C4+A4 B3+G4 | A3+F4 G3+E4 | A3+F4 B3+G4 | C4:.5 E4 G4 C5 B3 D4 G4 B4 | C4 E4 A4 C5 B3 E4 G4 B4 | C4 F4 A4 C5 C4 E4 G4 C5 | C4 F4 A4 C5 B3 D4 G4 B4 | E4+G4+C5:4',
 L:'C3:2 G3 | A3 E3 | F3 C3 | F3 G3 | C3 G3 | A3 E3 | F3 C3 | F3 G3 | C3 G3 | A3 E3 | F3 C3 | F3 G3 | C3:4'},
{id:'elise',t:'Für Elise',by:'Ludwig van Beethoven',lv:4,bpm:132,bar:3,from:'E3',
 R:'-:2 E5:.5 D#5 | '+EL+' G#4 B4 | C5:1 -:.5 E4 E5 D#5 | '+EL+' C5 B4 | A4:2 E5:.5 D#5 | '+EL+' G#4 B4 | C5:1 -:.5 E4 E5 D#5 | '+EL+' C5 B4 | A4:3',
 L:'-:3'+(' | -:3 | A3:.5 E3 A3 -:1.5 | E3:.5 G#3 B3 -:1.5 | A3:.5 E3 A3 -:1.5').repeat(4)},
{id:'dovre',t:'I Dovregubbens hal',by:'Edvard Grieg',lv:4,bpm:126,bar:4,from:'A3',
 R:DG+' | '+DG+' | A4:1 - A5:2',L:DL+' | '+DL+' | A3:1 - A3+E4:2'},
{id:'entertainer',t:'The Entertainer',by:'Scott Joplin',lv:5,bpm:150,bar:4,from:'E3',
 R:'-:3 D4:.5 D#4 | '+J1+' | ~:2 -:.5 C5 D5 D#5 | E5 C5 D5 E5:1 B4:.5 D5:1 | C5:2 -:1 D4:.5 D#4 | '+J1+' | ~:2 -:1 A4:.5 G4 | F#4 A4 C5 E5:1 D5:.5 C5 A4 | D5:2 -:1 D4:.5 D#4 | '+J1+' | ~:2 -:.5 C5 D5 D#5 | E5 C5 D5 E5:1 B4:.5 D5:1 | C5:4',
 L:'-:4 | C4:2 G3 | F3 A3 | G3 F3 | C4 G3 | C4 G3 | F3 A3 | F#3 A3 | G3 B3 | C4 G3 | F3 A3 | G3 F3 | E3+C4:4'}];
const midi=s=>{const m=/^([A-G])([#b]?)(\d)$/.exec(s);return 12*(+m[3]+1)+{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]=='#'?1:m[2]=='b'?-1:0)};
function parse(str,h){let t=0,d=1,last=[];const out=[],bars=[];
 for(const k of str.trim().split(/\s+/)){
  if(k=='|'){bars.push(t);continue}
  const[a,b]=k.split(':');if(b)d=+b;
  if(a=='~')last.forEach(n=>n.d+=d);
  else if(a!='-'){last=a.split('+').map(x=>({m:midi(x),h,s:t,d}));out.push(...last)}
  t+=d}
 bars.push(t);return{out,bars,len:t}}
for(const s of SONGS){const r=parse(s.R,'R'),l=parse(s.L,'L');s.notes=[...r.out,...l.out].sort((a,b)=>a.s-b.s||a.m-b.m);s.len=r.len;s.chk=[r,l];s.lo=midi(s.from)}
if(typeof module!='undefined')module.exports={SONGS,midi};

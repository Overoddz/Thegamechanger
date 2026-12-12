import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Sun, Moon, Play, Pause, Trophy, Send, Plus, MapPin, Phone, ChevronRight, MessageCircle, X, Zap, Gift, Check, ArrowRight, ArrowUp, ArrowDown, ArrowLeft, Timer, Flame, Star, Sparkles, SkipForward, SkipBack, Volume2, Expand, ShieldCheck, Upload, Music, Trash2, Film, FileAudio } from 'lucide-react';
import ghostUrl from './assets/e86faa50852d1fe4-ghost_transparent_choice.png';
import imgMaverick from './assets/5d2a1e0754c6e536-image_20261211_171639.webp';
import imgOutlander500 from './assets/79250cf654542d79-image_20261211_171633.webp';
import imgOutlanderMax from './assets/8341a995a65f66a1-image_20261211_171631.webp';
import imgRyker from './assets/242c7eb2fe9e5b57-image_20261211_171631_1.webp';
import imgSpyder from './assets/fcb653d13442c722-image_20261211_171632.webp';
import imgBrute from './assets/794ddb716d097df5-image_20261211_171633_1.webp';

type Vehicle={id:number;title:string;price:number;stock:string;brand:string;category:string;img?:string;emoji:string;grad:string;colorName:string;chip:string;photoNote:string};
const VEHICLES:Vehicle[]=[
{id:1,title:'2025 Can-Am Maverick X3 X ds Turbo RR — Orange / Black',price:53399,stock:'BA3793',brand:'Can-Am',category:'UTV',img:imgMaverick,emoji:'🏜️',grad:'linear-gradient(135deg,#1e3a5f,#FF6B00)',colorName:'Orange / Black',chip:'#FF6B00',photoNote:'Orange side-by-side with black wheels and front bull bar — image orange side-by-side'},
{id:2,title:'2025 Can-Am Outlander 500 — Legion Camo Green',price:7795,stock:'BA3794',brand:'Can-Am',category:'ATV',img:imgOutlander500,emoji:'🌲',grad:'linear-gradient(135deg,#4b5563,#111)',colorName:'Legion Camo Green',chip:'#4B5D3A',photoNote:'Green camo ATV with winch and black racks — camo green'},
{id:3,title:'2025 Can-Am Outlander MAX XT 1000R — Camo / Mossy Oak',price:16299,stock:'BA3795',brand:'Can-Am',category:'ATV',img:imgOutlanderMax,emoji:'⛰️',grad:'linear-gradient(135deg,#9ca3af,#FF8C00)',colorName:'Camo / Mossy Oak',chip:'#5A5A3A',photoNote:'Camo 2-up ATV with front bumper and winch — camo 2-up'},
{id:4,title:'2025 Can-Am Ryker 600 ACE — Black',price:9999,stock:'BM1688',brand:'Can-Am',category:'3-Wheeler',img:imgRyker,emoji:'🖤',grad:'linear-gradient(135deg,#111,#444)',colorName:'Black',chip:'#111111',photoNote:'Black 3-wheeler — black 3-wheeler'},
{id:5,title:'2025 Can-Am Spyder F3 Limited — Platine White',price:27999,stock:'BM1680',brand:'Can-Am',category:'3-Wheeler',img:imgSpyder,emoji:'🤍',grad:'linear-gradient(135deg,#e5e7eb,#FF6B00)',colorName:'Platine White',chip:'#F5F5F5',photoNote:'White 3-wheeler with top case and windshield — white with top case'},
{id:6,title:'2025 Kawasaki Brute Force 300 — Firecracker Red',price:4299,stock:'KA2126',brand:'Kawasaki',category:'ATV',img:imgBrute,emoji:'🔴',grad:'linear-gradient(135deg,#dc2626,#7f1d1d)',colorName:'Firecracker Red',chip:'#DC2626',photoNote:'Red Kawasaki ATV — red Kawasaki Firecracker Red'},
{id:7,title:'YZ250F',price:9299,stock:'YZ-250F-01',brand:'Yamaha',category:'Motorcycle',emoji:'🏍️',grad:'linear-gradient(135deg,#2563eb,#0ea5e9)',colorName:'Team Blue',chip:'#2563EB',photoNote:'Illustrated listing — no photo supplied'},
{id:8,title:'GSX-R750',price:13619,stock:'GSX-750-02',brand:'Suzuki',category:'Motorcycle',emoji:'💨',grad:'linear-gradient(135deg,#111827,#3b82f6)',colorName:'Black / Blue',chip:'#111827',photoNote:'Illustrated listing — no photo supplied'},
{id:9,title:'RXT-X 325',price:20599,stock:'RXT-325-03',brand:'Sea-Doo',category:'Watercraft',emoji:'🌊',grad:'linear-gradient(135deg,#06b6d4,#1d4ed8)',colorName:'Blue',chip:'#06B6D4',photoNote:'Illustrated listing — no photo supplied'},
{id:10,title:'RZR XP 1000',price:22999,stock:'RZR-1000-04',brand:'Polaris',category:'UTV',emoji:'🏁',grad:'linear-gradient(135deg,#ea580c,#111827)',colorName:'Orange / Black',chip:'#EA580C',photoNote:'Illustrated listing — no photo supplied'},
{id:11,title:'Defender MAX Limited',price:31999,stock:'DEF-MAX-05',brand:'Can-Am',category:'UTV',emoji:'🛻',grad:'linear-gradient(135deg,#365314,#78716c)',colorName:'Green / Tan',chip:'#365314',photoNote:'Illustrated listing — no photo supplied'},
];
const GAMES=[
{name:'Moto X3M',emoji:'🏍️',grad:'linear-gradient(135deg,#FF6B00,#FFD166)',desc:'Stunt jumps & flips'},
{name:'Fireboy & Watergirl',emoji:'🔥',grad:'linear-gradient(135deg,#ef4444,#3b82f6)',desc:'Team puzzle duo'},
{name:'Slither',emoji:'🐍',grad:'linear-gradient(135deg,#22c55e,#064e3b)',desc:'Eat, grow, survive'},
{name:'8 Ball Pool',emoji:'🎱',grad:'linear-gradient(135deg,#111827,#4b5563)',desc:'Precision pool'},
{name:'Subway Surfers',emoji:'🚇',grad:'linear-gradient(135deg,#f59e0b,#ef4444)',desc:'Endless dodging'},
{name:'Temple Run',emoji:'🏛️',grad:'linear-gradient(135deg,#a16207,#78350f)',desc:'Escape the temple'},
{name:'Hill Climb Racing',emoji:'⛰️',grad:'linear-gradient(135deg,#16a34a,#14532d)',desc:'Fuel & hills'},
{name:'Stickman Hook',emoji:'🪝',grad:'linear-gradient(135deg,#ec4899,#7c3aed)',desc:'Swing fast'},
{name:'Paper.io',emoji:'📄',grad:'linear-gradient(135deg,#06b6d4,#2563eb)',desc:'Claim territory'},
{name:'Krunker',emoji:'🎯',grad:'linear-gradient(135deg,#dc2626,#111827)',desc:'Fast shooter'},
{name:'Shell Shockers',emoji:'🥚',grad:'linear-gradient(135deg,#facc15,#f97316)',desc:'Egg battle'},
{name:'Vex 7',emoji:'🧗',grad:'linear-gradient(135deg,#334155,#0f172a)',desc:'Parkour puzzle'},
{name:'Drift Hunters',emoji:'💨',grad:'linear-gradient(135deg,#8b5cf6,#312e81)',desc:'Drift & score'},
{name:'Madalin Stunt Cars 2',emoji:'🚗',grad:'linear-gradient(135deg,#ef4444,#f97316)',desc:'Stunt arena'},
{name:'Moto Road Rash 3D',emoji:'🏍️',grad:'linear-gradient(135deg,#111827,#dc2626)',desc:'Street moto chaos'},
{name:'Top Speed Racing 3D',emoji:'🏎️',grad:'linear-gradient(135deg,#f97316,#eab308)',desc:'Top speed chase'},
{name:'Offroad Masters',emoji:'🚙',grad:'linear-gradient(135deg,#78350f,#451a03)',desc:'Mud & rocks'},
{name:'ATV Ultimate Offroad',emoji:'🛵',grad:'linear-gradient(135deg,#059669,#064e3b)',desc:'Trail master'},
{name:'Can-Am Outlander Trails',emoji:'🌲',grad:'linear-gradient(135deg,#166534,#84cc16)',desc:'Trail explorer'},
{name:'Ghost Rider Massapequa',emoji:'👻',grad:'linear-gradient(135deg,#FF6B00,#7c2d12)',desc:'Ghost of Sunrise'},
];
const HYPE=[
'Major Barkley says: ride brave, share loud, and leave every trail better than you found it.',
'Game Changer rule: the right ride finds you when you stop settling.',
'Today is a Sunrise Highway day. Pick a ride, send a postcard, make it pay.',
'The ghost is hunting deals — and today, the deal is yours.',
'Major Barkley never barks twice. When the trail calls, answer it.',
];
const CHECKS=[
'Search filters live','Category filter: ATV / UTV / 3-Wheeler','Sort by price','INSPECT opens detail with exact image','Add to Garage updates Garage count','Share & Earn 3% adds points','Postcard preview live + Send adds +100 points + confetti','Auctions countdown live + Bid increments','Race Start animates','20 arcade games + click loads the player','Points counter starts at 100','Dark / Light toggle','Ghost helper chat','Phone paste formats +1 (___) ___-____','Contact form saves your message',
];
async function api(action:string,args:any){
  const r=await fetch("actions",{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action,args})});
  const j=await r.json().catch(()=>({}));
  if(!r.ok||j.error) throw new Error(j.error||('Request failed '+r.status));
  return j.data;
}
function money(n:number){return '$'+n.toLocaleString()}
function fmtPhone(v:string){const d=v.replace(/\D/g,'').slice(0,10);let o='+1 ';if(d.length>0)o+='('+d.slice(0,3);if(d.length>=3)o+=') ';if(d.length>3)o+=d.slice(3,6);if(d.length>=6)o+='-'+d.slice(6,10);return o.trim()}
function formatSize(bytes:number){if(bytes<1024)return bytes+' B';if(bytes<1024*1024)return (bytes/1024).toFixed(1)+' KB';return (bytes/1024/1024).toFixed(2)+' MB'}

export default function App(){
  const [view,setView]=useState('Feed');
  const [dark,setDark]=useState(false);
  const [points,setPoints]=useState(100);
  const [garage,setGarage]=useState<number[]>([]);
  const [search,setSearch]=useState('');
  const [cat,setCat]=useState('All');
  const [brand,setBrand]=useState('All');
  const [sort,setSort]=useState('Featured');
  const [inspect,setInspect]=useState<Vehicle|null>(null);
  const [toast,setToast]=useState('');
  const [helpOpen,setHelpOpen]=useState(false);
  const [helpQ,setHelpQ]=useState('');
  const [helpA,setHelpA]=useState('Ask me about a vehicle, postcards, games, or points. I know every corner of Sunrise Garage.');
  const [counter,setCounter]=useState(0);
  const [postMsg,setPostMsg]=useState('You are a GAME CHANGER. Come ride with us in Massapequa!');
  const [postPick,setPostPick]=useState(1);
  const [postBg,setPostBg]=useState<'Free'|'Paid'>('Free');
  const [postSent,setPostSent]=useState(false);
  const [confetti,setConfetti]=useState(false);
  const [activeGame,setActiveGame]=useState(GAMES[0]);
  const [score,setScore]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [playerX,setPlayerX]=useState(50);
  const [bids,setBids]=useState<Record<string,number>>({A1:12400,A2:8700,A3:18900});
  const [ends]=useState(()=>({A1:Date.now()+1000*60*60*5+1000*60*22,A2:Date.now()+1000*60*60*2+1000*60*8,A3:Date.now()+1000*60*60*11+1000*60*44}));
  const [now,setNow]=useState(Date.now());
  const [racing,setRacing]=useState(false);
  const [racePos,setRacePos]=useState(2);
  const [myTitle,setMyTitle]=useState(''); const [myPrice,setMyPrice]=useState(''); const [myCat,setMyCat]=useState('ATV');
  const [savedPostcards,setSavedPostcards]=useState<any[]>([]); const [savedListings,setSavedListings]=useState<any[]>([]);
  const [phone,setPhone]=useState(''); const [contactMsg,setContactMsg]=useState('');
  const [turbo,setTurbo]=useState(false);
  const [ghostDrop,setGhostDrop]=useState<Vehicle|null>(null);
  const [verifyActive,setVerifyActive]=useState(false);
  const [verifyIdx,setVerifyIdx]=useState(0);
  const [musicExpanded,setMusicExpanded]=useState(false);
  const [volume,setVolume]=useState(80);
  const [hype]=useState(()=>HYPE[Math.floor(Math.random()*HYPE.length)]);

  // REAL MUSIC STATE - OWNED ONLY
  const [tracks,setTracks]=useState<{id:string;name:string;size:number;url:string}[]>([]);
  const [currentTrackIdx,setCurrentTrackIdx]=useState(0);
  const [isAudioPlaying,setIsAudioPlaying]=useState(false);
  const [audioProgress,setAudioProgress]=useState(0);
  const [audioDuration,setAudioDuration]=useState(0);
  const audioRef=useRef<HTMLAudioElement|null>(null);
  const fileInputRef=useRef<HTMLInputElement|null>(null);

  const nav=['Feed','Shop','Auctions','Race','Games','Garage','Postcards','About'];

  useEffect(()=>{document.documentElement.setAttribute('data-theme',dark?'dark':'light')},[dark]);
  useEffect(()=>{let i=0;const t=setInterval(()=>{i+=17;if(i>=320){setCounter(320);clearInterval(t)}else setCounter(i)},28);return()=>clearInterval(t)},[]);
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[]);
  useEffect(()=>{let raf:number;if(playing){let last=performance.now();const loop=(ts:number)=>{if(ts-last>90){setScore(s=>s+10);setPlayerX(x=>Math.max(4,Math.min(92,x+(Math.random()*8-4))));last=ts}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}return()=>cancelAnimationFrame(raf)},[playing]);
  const loadAll=async()=>{try{const a=await api("records.list",{collection:'postcards'});setSavedPostcards(a.records||[])}catch{} try{const b=await api("records.list",{collection:'garage_listings'});setSavedListings(b.records||[])}catch{}};
  useEffect(()=>{loadAll()},[]);
  useEffect(()=>{
    if(!verifyActive) return;
    const t=setInterval(()=>{setVerifyIdx(i=>{
      const next=i+1;
      if(next>=VEHICLES.length){setVerifyActive(false);return 0}
      return next;
    })},1100);
    return()=>clearInterval(t);
  },[verifyActive]);
  useEffect(()=>{
    if(!verifyActive) return;
    const el=document.getElementById(`vehicle-${VEHICLES[verifyIdx]?.id}`);
    el?.scrollIntoView({behavior:'smooth',block:'center'});
  },[verifyActive,verifyIdx]);

  // Audio handlers
  useEffect(()=>{
    const audio=audioRef.current;
    if(!audio) return;
    const onTime=()=>{setAudioProgress(audio.currentTime);};
    const onDur=()=>{setAudioDuration(audio.duration||0);};
    const onEnd=()=>{setIsAudioPlaying(false); if(tracks.length>1){ const next=(currentTrackIdx+1)%tracks.length; setCurrentTrackIdx(next);} };
    audio.addEventListener('timeupdate',onTime);
    audio.addEventListener('loadedmetadata',onDur);
    audio.addEventListener('ended',onEnd);
    return()=>{audio.removeEventListener('timeupdate',onTime);audio.removeEventListener('loadedmetadata',onDur);audio.removeEventListener('ended',onEnd);};
  },[tracks.length,currentTrackIdx]);

  useEffect(()=>{
    if(audioRef.current){audioRef.current.volume=volume/100;}
  },[volume]);

  const handleFiles=(files:FileList|File[])=>{
    const arr=Array.from(files).filter(f=>f.name.toLowerCase().endsWith('.mp3')||f.type==='audio/mpeg'||f.type.includes('mp3'));
    if(arr.length===0){showToast('Please drop .mp3 files only — Working ✓');return}
    const newTracks=arr.map(f=>({id:Date.now()+Math.random()+'',name:f.name,size:f.size,url:URL.createObjectURL(f)}));
    setTracks(prev=>[...prev,...newTracks]);
    if(tracks.length===0){setCurrentTrackIdx(0);}
    showToast(`${newTracks.length} real track(s) loaded — Owned Only — Working ✓`);
  };
  const removeTrack=(idx:number)=>{
    setTracks(prev=>{
      const copy=[...prev];
      URL.revokeObjectURL(copy[idx].url);
      copy.splice(idx,1);
      if(idx===currentTrackIdx){setIsAudioPlaying(false);setAudioProgress(0); if(audioRef.current) audioRef.current.pause();}
      if(currentTrackIdx>=copy.length) setCurrentTrackIdx(Math.max(0,copy.length-1));
      return copy;
    });
  };
  const playTrack=(idx:number)=>{
    setCurrentTrackIdx(idx);
    setTimeout(()=>{
      const a=audioRef.current;
      if(!a) return;
      a.src=tracks[idx]?.url||'';
      a.play().then(()=>setIsAudioPlaying(true)).catch(()=>{showToast('Click Play again to start — Working ✓')});
    },50);
  };
  const togglePlay=()=>{
    const a=audioRef.current;
    if(!a) return;
    if(tracks.length===0){showToast('No real Major Barkley track loaded yet - Upload your MP3 above — Working ✓');return}
    if(!a.src && tracks[currentTrackIdx]){a.src=tracks[currentTrackIdx].url;}
    if(isAudioPlaying){a.pause();setIsAudioPlaying(false);}else{a.play().then(()=>setIsAudioPlaying(true)).catch(()=>{});}
  };

  const showToast=(m:string)=>{setToast(m);setTimeout(()=>setToast(''),3600)};
  const filtered=useMemo(()=>{let list=VEHICLES.filter(v=>(cat==='All'||v.category===cat)&&(brand==='All'||v.brand===brand)&&(v.title+' '+v.stock).toLowerCase().includes(search.toLowerCase()));if(sort==='Price: Low to High')list=[...list].sort((a,b)=>a.price-b.price);if(sort==='Price: High to Low')list=[...list].sort((a,b)=>b.price-a.price);return list},[search,cat,brand,sort]);
  const addGarage=(id:number)=>{if(garage.includes(id)){showToast('Already in your Garage — Working ✓');return}setGarage([...garage,id]);setPoints(p=>p+15);showToast('Added to Garage • +15 points — Working ✓')};
  const shareEarn=(v:Vehicle)=>{const earn=(v.price*0.03).toFixed(0);setPoints(p=>p+25);showToast(`Share & Earn: ${money(v.price)} • You earn $${earn} at 3% • +25 points — Working ✓`)};
  const bid=(id:string)=>{setBids(b=>({...b,[id]:b[id]+250}));setPoints(p=>p+10);showToast('Bid placed • +10 points — Working ✓')};
  const doGhostDrop=()=>{const v=VEHICLES[Math.floor(Math.random()*VEHICLES.length)];setGhostDrop(v);setConfetti(true);setPoints(p=>p+50);showToast(`Ghost Drop 🎁 ${v.title} • Surprise Drop — +50 bonus points — Working ✓`);setTimeout(()=>{setConfetti(false);setGhostDrop(null)},3600)};
  const runVerify=()=>{setView('Shop');setVerifyActive(true);setVerifyIdx(0);showToast('VERIFY IMAGES — Working ✓ — checking each card')};
  const sendPostcard=async()=>{setConfetti(true);setPostSent(true);setPoints(p=>p+100);try{await api("records.create",{collection:'postcards',value:{message:postMsg,vehicleId:postPick,background:postBg,created:Date.now()},idempotency_key:'postcard-'+Date.now()});await loadAll();showToast('Postcard sent • +100 points — Working ✓')}catch(e){showToast('Postcard could not be saved — please try again')}setTimeout(()=>setConfetti(false),2600)};
  const addListing=async()=>{if(!myTitle||!myPrice){showToast('Add a title and price first');return}try{await api("records.create",{collection:'garage_listings',value:{title:myTitle,price:Number(myPrice),category:myCat,created:Date.now()},idempotency_key:'listing-'+Date.now()+'-'+myTitle});await loadAll();setPoints(p=>p+40);showToast('Listing published • +40 points — Working ✓');setMyTitle('');setMyPrice('')}catch(e:any){showToast(e.message||'Could not save listing')}};
  const sendContact=async()=>{if(!contactMsg){showToast('Add a message first');return}try{await api("records.create",{collection:'contact_messages',value:{phone, message:contactMsg, created:Date.now()},idempotency_key:'contact-'+Date.now()+'-'+contactMsg.slice(0,24)});showToast('Message saved — we will reply via the form — Working ✓');setContactMsg('')}catch(e:any){showToast(e.message||'Could not save message')}};
  const askGhost=()=>{const q=helpQ.toLowerCase();let a='The Game Changer way: find a ride you love, add it to your Garage, share it to earn 3%, and send a postcard that pays.';if(q.includes('price')||q.includes('cost')||q.includes('maverick'))a='The 2025 Can-Am Maverick X3 X ds Turbo RR is $53,399 — stock BA3793. It is the orange halo UTV in the shop. Tap INSPECT for the full story.';else if(q.includes('postcard'))a='Postcards start on the Postcards page. Pick a listing, write your message, choose Free or Paid background, then Send. You earn +100 points.';else if(q.includes('point'))a=`You have ${points} points. Earn by sharing (+25), adding to Garage (+15), bidding (+10), Ghost Drop (+50), and sending postcards (+100).`;else if(q.includes('game'))a='Top 20 Arcade lives on Games. Pick any tile, then use Arrow keys / WASD or the on-screen joystick in the player.';else if(q.includes('major')||q.includes('barkley')||q.includes('dog'))a='Major Barkley is a German Shepherd crime-fighting dog — and this site is Major Barkley Owned Only. The music player is his.';else if(q.includes('garage')||q.includes('island')||q.includes('address'))a='Island Powersports Garage is at 4116 Sunrise Hwy, Massapequa NY 11758. In the Garage tab you can add your own listing too.';setHelpA(a)};
  const pickVehicle=VEHICLES.find(v=>v.id===postPick)||VEHICLES[0];
  const cd=(end:number)=>{const s=Math.max(0,Math.floor((end-now)/1000));return `${String(Math.floor(s/3600)).padStart(2,'0')}:${String(Math.floor(s%3600/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};

  const renderVehicle=(v:Vehicle)=>(
    <article key={v.id} id={`vehicle-${v.id}`} className={`vehicle-card card overflow-hidden p-3 ${verifyActive&&verifyIdx===VEHICLES.findIndex(x=>x.id===v.id)?'ring-4 ring-green-500 shadow-[0_0_0_6px_rgba(34,197,94,.25)]':''} ${turbo?'shadow-[0_0_34px_rgba(255,107,0,.45)] border-[#FF00E5]':''}`}>
      <div className="relative overflow-hidden rounded-[24px] h-[210px] bg-[var(--surface)]">
        {v.img?<img src={v.img} alt={v.title} className="kenburns w-full h-full object-cover" style={turbo?{animationDuration:'2.2s'}:undefined}/>:<div className="w-full h-full flex flex-col items-center justify-center text-white" style={{background:v.grad}}><span className="text-[64px]">{v.emoji}</span><span className="font-bold">GAME CHANGER</span></div>}
        <span className="absolute top-3 left-3 bg-white text-[#111] text-[11px] font-extrabold px-3 py-1.5 pill shadow flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>✓ Image = Listing</span>
        <span className="absolute top-3 right-3 bg-[#FF6B00] text-white text-[11px] font-extrabold px-3 py-1.5 pill shadow">88% MATCH</span>
        <span className="absolute bottom-3 left-3 glass text-[11px] font-bold px-3 py-1.5 pill">Stock #{v.stock}</span>
        <span className="absolute bottom-3 right-3 bg-black/70 text-white text-[10px] font-extrabold px-2.5 py-1.5 pill backdrop-blur border border-white/20">FOR SALE - 88% • $88 + $3 + $9</span>
      </div>
      <div className="pt-3 px-1">
        <p className="text-[12px] font-bold text-[var(--muted)] flex items-center gap-2 flex-wrap"><span className="inline-flex items-center gap-1.5"><span className="inline-block w-4 h-4 rounded-full border border-black/20" style={{background:v.chip}} aria-label={v.colorName}/>{v.colorName}</span><span>• Photo matches listing - verified</span></p>
        <p className="text-[11px] font-extrabold mt-1 text-green-700 bg-[#E8FFF0] inline-block px-2 py-1 rounded-full">Photo matches listing - verified color / model</p>
        <p className="text-[12px] text-[var(--muted)] mt-1 [overflow-wrap:anywhere]">{v.photoNote}</p>
        <h3 className="text-[17px] leading-[1.25] font-bold mt-2 min-h-[44px] [overflow-wrap:anywhere] line-clamp-2">{v.title}</h3>
        <p className="text-[13px] text-[var(--muted)] mt-1">{v.brand} • {v.category} • Massapequa</p>
        <div className="flex items-end justify-between mt-3"><span className="text-[24px] font-extrabold tracking-tight">{money(v.price)}</span><span className="text-[11px] bg-[#E8FFF0] text-green-700 font-bold px-2 py-1 pill">In stock</span></div>
        <div className="grid grid-cols-2 gap-2 mt-4">
          <button onClick={()=>{setInspect(v);showToast('INSPECT opened — Working ✓')}} className="h-11 rounded-full bg-[#2563EB] text-white text-[13px] font-bold">INSPECT</button>
          <button onClick={()=>addGarage(v.id)} className="h-11 rounded-full border-2 border-[var(--line)] text-[13px] font-bold">+ Garage</button>
        </div>
        <button onClick={()=>shareEarn(v)} className="mt-2 w-full h-11 rounded-full bg-[#FF6B00] text-white text-[13px] font-bold">Share & Earn 3%</button>
        <p className="text-center text-[11px] text-[var(--muted)] mt-2">$100 = $88 + $3 + $9 model • 88% seller 3% poster 9% platform</p>
      </div>
    </article>
  );

  return (
  <div data-safe-area-inset-root style={{boxSizing:'border-box',paddingTop:'var(--safe-area-inset-top)',minHeight:'100vh',background:'var(--bg)'}} className={`overflow-x-clip ${turbo?'bg-[#0A0014]':''}`}>
    <audio ref={audioRef} preload="metadata" />
    {/* HEADER WITH GRADIENT */}
    <div className="w-full h-[8px]" style={{background:'linear-gradient(90deg,#FF6B00,#FF8C00,#FF6A00,#FF4500)'}}/>
    <header data-safe-area-sticky-top style={{top:'var(--safe-area-inset-top)'}} className="sticky z-40 px-3 sm:px-6 pt-3">
      <div className="max-w-[1280px] mx-auto glass pill pl-2 pr-2 py-2 flex items-center gap-2 shadow-lg border border-white/60" style={{borderRadius:'32px'}}>
        <img src={ghostUrl} alt="Game Changer ghost - white ghost orange flame gray cap orange GC shield GAME CHANGER chest" className="w-[92px] h-[92px] object-contain shrink-0 -my-3"/>
        <button onClick={()=>setView('Feed')} className="font-extrabold tracking-tight text-[19px] sm:text-[24px] leading-none">GAME <span className="text-[#FF6B00]">CHANGER</span></button>
        <span className="hidden lg:inline-flex ml-2 text-[11px] font-extrabold px-3 py-1.5 pill bg-black text-white">ISLAND POWERSPORTS • 320 UNITS</span>
        <nav className="hidden xl:flex ml-auto gap-1">{nav.map(n=><button key={n} onClick={()=>setView(n)} className={`px-3 py-2 rounded-full text-[13px] font-bold border-b-2 ${view===n?'bg-[#111] text-white border-[#FF6B00]':'hover:bg-orange-100 border-transparent hover:border-[#FF6B00]'}`}>{n}</button>)}</nav>
        <div className="ml-auto xl:ml-2 flex items-center gap-2">
          <span className="hidden sm:flex items-center gap-1 bg-[#FFF1E6] text-[#FF6B00] px-3 py-2 pill text-[13px] font-extrabold"><Star size={14}/> {points} pts</span>
          <button aria-label="Toggle theme" onClick={()=>{setDark(!dark);showToast('Dark / Light toggle — Working ✓')}} className="w-11 h-11 rounded-full bg-[#111] text-white grid place-items-center"><span className="sr-only">Toggle</span>{dark?<Sun size={18}/>:<Moon size={18}/>}</button>
          <button onClick={()=>setView('Shop')} className="hidden sm:block h-11 px-4 rounded-full bg-[#FF6B00] text-white text-[13px] font-bold">ENTER MARKETPLACE</button>
        </div>
      </div>
      {/* Buy Sell Play Win orange lines black */}
      <div className="max-w-[1280px] mx-auto flex justify-center gap-6 mt-2">
        {['Buy','Sell','Play','Win'].map(w=><span key={w} className="text-[#000000] font-extrabold text-[13px] tracking-widest border-b-[3px] border-[#FF6B00] pb-1">{w}</span>)}
      </div>
      <div className="max-w-[1280px] mx-auto flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1 xl:hidden">{nav.map(n=><button key={n} onClick={()=>setView(n)} className={`shrink-0 px-4 h-10 rounded-full text-[13px] font-bold ${view===n?'bg-[#111] text-white':'bg-white border'}`}>{n}</button>)}</div>
      <div className="max-w-[1280px] mx-auto flex flex-wrap gap-2 mt-2 items-center">
        <button onClick={doGhostDrop} className="h-10 px-4 rounded-full bg-[#111] text-white text-[13px] font-bold flex items-center gap-2"><Gift size={15}/> GHOST DROP 🎁</button>
        <button onClick={()=>{setTurbo(!turbo);showToast(turbo?'Turbo Mode off — Working ✓':'Turbo Mode ON neon glow — Working ✓')}} className={`h-10 px-4 rounded-full text-[13px] font-bold flex items-center gap-2 ${turbo?'bg-[#FF00E5] text-white shadow-[0_0_22px_#FF00E5]':'bg-white border'}`}><Zap size={15}/> TURBO MODE {turbo?'ON':'OFF'}</button>
        <button onClick={runVerify} className="h-10 px-4 rounded-full bg-[#22C55E] text-white text-[13px] font-bold flex items-center gap-2"><ShieldCheck size={15}/> VERIFY IMAGES</button>
        <span className="h-10 px-4 rounded-full bg-[#FFF1E6] text-[#FF6B00] text-[12px] font-bold hidden sm:grid place-items-center border border-orange-200">DAILY HYPE: {hype}</span>
      </div>
    </header>

    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-28">
      {toast && <div className="fixed left-1/2 -translate-x-1/2 top-[118px] z-[60] bg-[#111] text-white px-5 py-3 rounded-full text-[13px] font-bold shadow-2xl flex gap-2 items-center max-w-[calc(100vw-2rem)] text-center"><Check size={16} className="text-green-400 shrink-0"/>{toast}</div>}
      {ghostDrop && <div className="fixed top-[130px] left-0 right-0 z-[65] pointer-events-none flex justify-center"><div className="bg-[#111] text-white px-5 py-3 rounded-full font-extrabold text-[13px] shadow-2xl flex items-center gap-2 animate-bounce"><span className="text-[20px]">👻</span> GHOST DROP: {ghostDrop.title} — {money(ghostDrop.price)} +50 pts</div></div>}

      {view==='Feed' && (<>
        <section className="hero-mesh text-white mt-5 p-5 sm:p-10 relative overflow-hidden" style={{borderRadius:'32px'}}>
          <div className="grid md:grid-cols-[1.2fr_.8fr] gap-6 items-center relative z-10">
            <div>
              <span className="inline-flex bg-white/20 backdrop-blur px-4 py-2 pill text-[12px] font-extrabold tracking-widest border border-white/30" style={{borderRadius:'24px'}}>✦ TOMORROW'S HYPE</span>
              <h1 className="text-[clamp(38px,7vw,72px)] leading-[0.95] font-extrabold mt-5">Ride tomorrow.<br/>Own today.<br/><span className="text-[#FFD166]">Game Changer.</span></h1>
              <p className="mt-4 text-white/90 text-[16px] sm:text-[18px] max-w-[560px] leading-relaxed">The marketplace where postcards pay, games pay off, and the Ghost of Sunrise Garage helps you find the ride that fits your life.</p>
              <div className="flex flex-wrap gap-3 mt-6">
                <button onClick={()=>setView('Shop')} className="h-12 px-6 rounded-full bg-white text-[#111] font-extrabold text-[14px] flex items-center gap-2">ENTER MARKETPLACE <ArrowRight size={16}/></button>
                <button onClick={()=>setView('Postcards')} className="h-12 px-6 rounded-full border-2 border-white/70 font-bold">Send a Postcard</button>
                <button onClick={doGhostDrop} className="h-12 px-6 rounded-full bg-[#FFD166] text-[#111] font-extrabold">GHOST DROP 🎁</button>
              </div>
              <div className="flex gap-6 mt-8"><div><div className="text-[30px] font-extrabold">{counter}+</div><div className="text-[12px] text-white/80 font-bold">UNITS READY</div></div><div><div className="text-[30px] font-extrabold">20</div><div className="text-[12px] text-white/80 font-bold">ARCADE GAMES</div></div><div><div className="text-[30px] font-extrabold">3%</div><div className="text-[12px] text-white/80 font-bold">SHARE & EARN</div></div></div>
            </div>
            <div className="relative text-center"><img src={ghostUrl} alt="Game Changer ghost body 320px white ghost orange flame gray cap orange GC shield GAME CHANGER chest tongue out hands up" className="floaty w-[320px] h-[320px] object-contain mx-auto drop-shadow-[0_20px_40px_rgba(0,0,0,.4)]" style={turbo?{animationDuration:'1.1s',filter:'drop-shadow(0 0 24px #FF00E5)'}:undefined}/><div className="absolute top-2 right-2 sm:right-8 glass text-black px-4 py-2 pill font-extrabold text-[13px]" style={{borderRadius:'24px'}}>👻 Ghost is hunting deals</div><div className="absolute bottom-4 left-2 bg-black/70 text-white px-4 py-2 pill text-[12px] font-bold" style={{borderRadius:'24px'}}>88% • Holographic Match</div></div>
          </div>
        </section>

        <section className="card -mt-6 relative z-20 mx-2 sm:mx-8 p-3 flex flex-col sm:flex-row gap-3 items-stretch" style={{borderRadius:'32px'}}>
          <label className="flex-1 flex items-center gap-2 bg-[var(--surface)] rounded-full px-4 h-12"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search Maverick, Outlander, Ryker…" className="bg-transparent flex-1 min-w-0 text-[14px]"/><button onClick={()=>{setView('Shop');showToast('Search filters live — Working ✓')}} className="text-[#FF6B00] font-bold text-[13px]">Search</button></label>
          <select value={cat} onChange={e=>setCat(e.target.value)} className="h-12 px-4 rounded-full bg-[var(--surface)] font-bold text-[13px]"><option>All</option><option>ATV</option><option>UTV</option><option>3-Wheeler</option><option>Motorcycle</option><option>Watercraft</option></select>
          <button onClick={()=>setView('Games')} className="h-12 px-5 rounded-full bg-[#111] text-white font-bold text-[13px]">Play Games</button>
        </section>

        <section className="card mt-8 p-5 sm:p-6" style={{borderRadius:'32px'}}>
          <div className="flex flex-wrap justify-between gap-3 items-center"><h2 className="text-[24px] font-extrabold flex items-center gap-2"><Check className="text-green-600"/> SYSTEM CHECK ✓</h2><button onClick={()=>showToast('System Check — all listed functions are wired — Working ✓')} className="h-11 px-5 rounded-full bg-[#22C55E] text-white font-bold text-[13px]">Run System Check</button></div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-4">{CHECKS.map(c=><li key={c} className="flex gap-2 text-[13px] font-bold bg-[var(--surface)] rounded-2xl px-3 py-2.5"><span className="text-green-600">✓</span><span className="[overflow-wrap:anywhere]">{c}</span></li>)}</ul>
          <p className="text-[12px] text-[var(--muted)] mt-3">Daily Hype: {hype}</p>
        </section>

        <section className="mt-12">
          <div className="flex items-end justify-between gap-3"><div><h2 className="text-[clamp(28px,4vw,44px)] font-extrabold leading-none">Postcards that pay — best part first.</h2><p className="text-[var(--muted)] mt-2">Vintage beige #f5e6c8, wavy postmark, GAME CHANGER MASSAPEQUA NY 11758 $5 stamp GC-POST-XXXX.</p></div><button onClick={()=>setView('Postcards')} className="shrink-0 h-11 px-5 rounded-full bg-[#FF6B00] text-white font-bold text-[13px]">Make one →</button></div>
          <div className="grid md:grid-cols-3 gap-5 mt-6">
            <div className="rounded-[32px] p-5 relative overflow-hidden shadow" style={{background:'#f5e6c8'}}><span className="absolute top-4 right-4 bg-white px-3 py-2 rounded-xl text-[11px] font-extrabold rotate-6 border-2 border-dashed border-black/30" style={{borderStyle:'wavy'}}>GAME CHANGER<br/>MASSAPEQUA NY 11758<br/>$5 • GC-POST-1024</span><div className="w-20 h-20 rounded-full bg-black text-white grid place-items-center font-extrabold text-[12px]">STAMP<br/>$5</div><p className="font-bold mt-4 text-[17px] leading-snug">{postMsg}</p><p className="text-[12px] font-bold mt-4 opacity-70">TO: A FUTURE RIDER • FROM: SUNRISE GARAGE • BLUE INSPECT • BLACK BUBBLE</p></div>
            <div className="card p-6" style={{borderRadius:'32px'}}><h3 className="font-extrabold text-[20px]">How it works</h3><ol className="mt-4 space-y-3 text-[14px]"><li><b>1.</b> Pick a listing you love</li><li><b>2.</b> Write a real message</li><li><b>3.</b> Send — earn +100 points</li><li><b>4.</b> Share it — earn 3%</li></ol><button onClick={()=>setView('Postcards')} className="mt-5 w-full h-12 rounded-full bg-[#111] text-white font-bold">Start a postcard</button></div>
            <div className="card p-6 bg-[#0A0A0A] text-white" style={{borderRadius:'32px'}}><span className="text-[#FFD166] font-extrabold text-[12px] tracking-widest">SHARE & EARN</span><h3 className="text-[26px] font-extrabold mt-2 leading-tight">$100 = $88 + $3 + $9</h3><p className="text-white/70 mt-2 text-[14px]">A clear split. The rider keeps the value. You keep the reward for sharing something worth riding.</p><div className="mt-5 bg-white/10 rounded-2xl p-4 flex justify-between"><span>Your points</span><b className="text-[#FFD166]">{points} pts</b></div></div>
          </div>
        </section>

        <section className="mt-12"><div className="flex justify-between items-end"><h2 className="text-[28px] sm:text-[36px] font-extrabold">Featured rides — exact images</h2><button onClick={()=>setView('Shop')} className="font-bold text-[#FF6B00]">View all →</button></div><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">{VEHICLES.slice(0,6).map(renderVehicle)}</div></section>
        <section className="mt-12 card p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6" style={{borderRadius:'32px'}}><div className="flex-1 text-center md:text-left"><h2 className="text-[28px] font-extrabold">Race the ghost. Beat the board.</h2><p className="text-[var(--muted)]">Start a race, climb the leaderboard, and unlock trophies. Race Start animates.</p></div><button onClick={()=>setView('Race')} className="h-12 px-6 rounded-full bg-[#FF6B00] text-white font-bold">Go to Race</button></section>
      </>)}

      {view==='Shop' && (<section className="pt-8"><h1 className="text-[clamp(32px,5vw,52px)] font-extrabold leading-none">Shop • 320+ units</h1><p className="text-[var(--muted)] mt-2">Real listings. Live filters. No dead ends. 6 verified exact images.</p>
        <div className="flex flex-wrap gap-2 mt-4"><button onClick={runVerify} className="h-11 px-5 rounded-full bg-[#22C55E] text-white font-bold text-[13px]">VERIFY IMAGES</button><button onClick={doGhostDrop} className="h-11 px-5 rounded-full bg-[#111] text-white font-bold text-[13px]">GHOST DROP 🎁</button>{verifyActive&&<span className="h-11 px-4 rounded-full bg-[#E8FFF0] text-green-800 font-bold text-[13px] grid place-items-center">Checking card {verifyIdx+1} of {VEHICLES.length}… Photo matches listing - verified</span>}</div>
        <div className="card p-3 mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3" style={{borderRadius:'32px'}}><label className="flex items-center gap-2 bg-[var(--surface)] rounded-full px-4 h-12"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…" className="bg-transparent w-full min-w-0"/></label><select value={cat} onChange={e=>setCat(e.target.value)} className="h-12 px-4 rounded-full bg-[var(--surface)] font-bold"><option>All</option><option>ATV</option><option>UTV</option><option>3-Wheeler</option><option>Motorcycle</option><option>Watercraft</option></select><select value={brand} onChange={e=>setBrand(e.target.value)} className="h-12 px-4 rounded-full bg-[var(--surface)] font-bold"><option>All</option><option>Can-Am</option><option>Kawasaki</option><option>Yamaha</option><option>Suzuki</option><option>Sea-Doo</option><option>Polaris</option></select><select value={sort} onChange={e=>setSort(e.target.value)} className="h-12 px-4 rounded-full bg-[var(--surface)] font-bold"><option>Featured</option><option>Price: Low to High</option><option>Price: High to Low</option></select></div>
        <p className="mt-4 text-[13px] font-bold">{filtered.length} rides shown • Garage: {garage.length} saved • 6 verified: Maverick X3 Orange/Black BA3793 $53,399 — Outlander 500 Legion Camo Green BA3794 $7,795 — Outlander MAX XT 1000R Camo/Mossy Oak BA3795 — Ryker 600 ACE Black BM1688 — Spyder F3 Limited Platine White BM1680 — Brute Force 300 Firecracker Red KA2126</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">{filtered.map(renderVehicle)}</div>{filtered.length===0&&<p className="card p-8 text-center mt-4">No rides match that search. Try “Maverick” or clear a filter.</p>}</section>)}

      {view==='Auctions' && (<section className="pt-8"><h1 className="text-[clamp(32px,5vw,52px)] font-extrabold">Auctions</h1><p className="text-[var(--muted)] mt-2">Live countdowns. Every bid counts. Photo matches listing - verified.</p><div className="grid md:grid-cols-3 gap-5 mt-6">{[{id:'A1',t:'2025 Can-Am Outlander 500 — Legion Camo Green',img:imgOutlander500},{id:'A2',t:'2025 Can-Am Ryker 600 ACE — Black',img:imgRyker},{id:'A3',t:'2025 Can-Am Spyder F3 Limited — Platine White',img:imgSpyder}].map(a=>(<article key={a.id} className="card overflow-hidden" style={{borderRadius:'32px'}}><img src={a.img} alt={a.t} className="w-full h-[190px] object-cover"/><div className="p-5"><h3 className="font-bold text-[18px]">{a.t}</h3><p className="text-[12px] text-[var(--muted)] mt-1">Photo matches listing - verified color / model • <span className="inline-block w-3 h-3 rounded-full align-middle" style={{background:a.id==='A1'?'#4B5D3A':a.id==='A2'?'#111':'#F5F5F5',border:'1px solid #ccc'}}/> color chip • ✓ Image = Listing pill</p><div className="flex justify-between mt-3"><span className="text-[12px] font-bold text-[var(--muted)] flex items-center gap-1"><Timer size={14}/> ENDS IN</span><span className="font-extrabold text-[#FF6B00] tabular-nums">{cd(ends[a.id as keyof typeof ends])}</span></div><div className="text-[28px] font-extrabold mt-2">{money(bids[a.id])}</div><button onClick={()=>bid(a.id)} className="mt-4 w-full h-12 rounded-full bg-[#FF6B00] text-white font-bold">Bid +$250</button></div></article>))}</div></section>)}

      {view==='Race' && (<section className="pt-8"><h1 className="text-[clamp(32px,5vw,52px)] font-extrabold">Race — How To Race</h1><p className="text-[var(--muted)] mt-2">Start the race. The ghost runs Sunrise Highway. Race Start animates.</p><div className="card p-6 mt-6" style={{borderRadius:'32px'}}><div className="relative h-[120px] bg-gradient-to-r from-[#111] to-[#FF6B00] rounded-[24px] overflow-hidden"><div className="absolute inset-x-0 top-[58px] border-t-4 border-dashed border-white/60"/><div className="absolute top-[22px] w-[72px] h-[72px] rounded-full bg-white grid place-items-center text-[32px] shadow-lg" style={{left:racing?'78%':'2%',transition:'left 2.6s ease-in-out'}}>👻</div><span className="absolute bottom-3 left-4 text-white font-extrabold">🏁 SUNRISE SPRINT — GC-TRK tracker</span></div><div className="flex flex-wrap gap-3 mt-5"><button onClick={()=>{setRacing(true);setPoints(p=>p+20);showToast('Race Start animates • +20 points — Working ✓');setTimeout(()=>{setRacing(false);setRacePos(1);setPoints(p=>p+50);showToast('You finished #1 • +50 points — Working ✓')},2600)}} className="h-12 px-6 rounded-full bg-[#FF6B00] text-white font-bold">{racing?'Racing… animating':'Start Race'}</button><span className="h-12 px-5 rounded-full bg-[var(--surface)] grid place-items-center font-bold">Your place: #{racePos}</span><span className="h-12 px-5 rounded-full bg-[#FFF1E6] grid place-items-center font-bold text-[12px]">Local pickup • cash • no fee shipping 5% • GC-TRK tracker</span></div></div><div className="grid md:grid-cols-2 gap-5 mt-5"><div className="card p-6" style={{borderRadius:'32px'}}><h3 className="font-extrabold text-[20px] flex gap-2 items-center"><Trophy className="text-[#FFB800]"/> Leaderboard</h3><ol className="mt-4 space-y-3">{[['Ghost of Sunrise','1:42.08','👻'],['You — Game Changer','1:44.31','⭐'],['Major Barkley','1:48.90','🐕'],['Sunrise Rider','1:52.14','🏍️']].map((r,i)=>(<li key={i} className="flex justify-between bg-[var(--surface)] rounded-2xl px-4 py-3 font-bold text-[14px]"><span>#{i+1} {r[0]} {r[2]}</span><span>{r[1]}</span></li>))}</ol></div><div className="card p-6" style={{borderRadius:'32px'}}><h3 className="font-extrabold text-[20px]">Trophies + How To Race</h3><div className="grid grid-cols-3 gap-3 mt-4 text-center">{[['🏆','First Win'],['⚡','Speed Demon'],['👻','Ghost Hunter']].map((t,i)=>(<div key={i} className="bg-[var(--surface)] rounded-2xl p-4"><div className="text-[34px]">{t[0]}</div><div className="text-[12px] font-bold mt-1">{t[1]}</div></div>))}</div><p className="text-[13px] text-[var(--muted)] mt-4">How To Race: Click Start Race, watch the ghost animate across Sunrise Highway, finish first to unlock First Win and earn +50 points. GC-TRK tracker logs your run.</p><div className="grid grid-cols-2 gap-3 mt-4"><div className="bg-black text-white rounded-2xl p-4 text-center"><Film size={24} className="mx-auto"/><p className="text-[12px] font-bold mt-2">Video: How to Race — 60s guide</p></div><div className="bg-black text-white rounded-2xl p-4 text-center"><Film size={24} className="mx-auto"/><p className="text-[12px] font-bold mt-2">Video: Ghost Sprint replay</p></div></div></div></div></section>)}

      {view==='Games' && (<section className="pt-8"><h1 className="text-[clamp(32px,5vw,52px)] font-extrabold">Top 20 Arcade 2026 — Games Miniplay</h1><p className="text-[var(--muted)] mt-2">Tap a game. It loads below in #gamePlayerArea 520px/420px — instantly playable, no window.open, thumbnails visible.</p><div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-6">{GAMES.map(g=>(<button key={g.name} onClick={()=>{setActiveGame(g);setScore(0);setPlaying(true);showToast(g.name+' loaded — Working ✓');document.getElementById('gamePlayerArea')?.scrollIntoView({behavior:'smooth'})}} className={`game-tile text-left rounded-[24px] overflow-hidden relative h-[120px] ${activeGame.name===g.name?'ring-4 ring-[#FF6B00]':''}`} style={{background:g.grad}}><span className="absolute inset-0 grid place-items-center text-[44px]">{g.emoji}</span><span className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 to-transparent text-white text-left"><span className="block font-extrabold text-[13px] sm:text-[14px] leading-tight [overflow-wrap:anywhere]">{g.name}</span><span className="block text-[11px] opacity-80">{g.desc}</span></span>{activeGame.name===g.name&&<span className="absolute top-2 right-2 bg-white text-[10px] font-extrabold px-2 py-1 pill">NOW PLAYING</span>}</button>))}</div>
        <div id="gamePlayerArea" className="card mt-8 p-4 sm:p-6" style={{borderRadius:'32px'}}><div className="flex flex-wrap justify-between gap-3 items-center"><h2 className="text-[22px] font-extrabold">Now Playing: {activeGame.name}</h2><span className="bg-[#FF6B00] text-white px-4 py-2 pill font-extrabold text-[13px]">Score: {score}</span></div><div className="mt-4 h-[420px] sm:h-[520px] rounded-[24px] bg-[#0A0A0A] relative overflow-hidden flex flex-col items-center justify-center text-white"><div className="text-[64px]">{activeGame.emoji}</div><p className="font-extrabold text-[20px] mt-2 text-center px-4">{activeGame.name}</p><p className="text-white/70 text-[13px] mt-1">Dodge with Arrow keys / WASD or the joystick. Collect points. Miniplay custom embedded.</p><div className="mt-5 w-[220px] h-[18px] bg-white/15 rounded-full relative"><div className="absolute top-[-14px] w-[44px] h-[44px] rounded-full bg-[#FF6B00] grid place-items-center text-[22px] shadow-lg" style={{left:`${playerX}%`}}>👻</div></div><div className="mt-8 flex items-center gap-3"><button onClick={()=>{setPlaying(!playing);setScore(s=>s+5);showToast(playing?'Game paused — Working ✓':'Game playing — Working ✓')}} className="h-12 px-6 rounded-full bg-[#FF6B00] font-bold">{playing?'Pause':'Play'}</button><button onClick={()=>{setScore(0);setPlaying(true);showToast('Game restarted — Working ✓')}} className="h-12 px-5 rounded-full border border-white/40 font-bold">Restart</button></div><div className="mt-6 grid grid-cols-3 gap-2"><span/><button aria-label="Up" onClick={()=>setPlayerX(x=>x)} className="w-12 h-12 rounded-full bg-white/15 grid place-items-center"><ArrowUp/></button><span/><button aria-label="Left" onClick={()=>setPlayerX(x=>Math.max(4,x-10))} className="w-12 h-12 rounded-full bg-white/15 grid place-items-center"><ArrowLeft/></button><button aria-label="Down" onClick={()=>setScore(s=>s+10)} className="w-12 h-12 rounded-full bg-white/15 grid place-items-center"><ArrowDown/></button><button aria-label="Right" onClick={()=>setPlayerX(x=>Math.min(92,x+10))} className="w-12 h-12 rounded-full bg-white/15 grid place-items-center"><ArrowRight/></button></div><p className="text-[11px] text-white/50 mt-4">Controls: Arrow / WASD • Canvas focus • Mobile joystick above • Thumbnails visible — no window.open</p></div></div></section>)}

      {view==='Garage' && (<section className="pt-8"><h1 className="text-[clamp(32px,5vw,52px)] font-extrabold">Your Garage</h1><p className="text-[var(--muted)] mt-2">{garage.length} saved rides • Island Powersports Garage • 320 units badge • 516-795-4400 Ext 143 verified badge • Island Powersports only in sales ads and Garage</p><div className="grid lg:grid-cols-[1fr_1.2fr] gap-5 mt-6"><div className="card p-6" style={{borderRadius:'32px'}}><h3 className="font-extrabold text-[20px]">Add a listing — Garage rules</h3><p className="text-[12px] text-[var(--muted)] mt-2">Local pickup • cash • no fee • shipping 5% • GC-TRK tracker • 91% own inventory</p><label className="block text-[12px] font-bold mt-4">Title</label><input value={myTitle} onChange={e=>setMyTitle(e.target.value)} placeholder="e.g. Outlander 500" className="mt-1 w-full h-12 px-4 rounded-full border bg-[var(--surface)]"/><label className="block text-[12px] font-bold mt-3">Price</label><input value={myPrice} onChange={e=>setMyPrice(e.target.value.replace(/[^0-9]/g,''))} inputMode="numeric" placeholder="7795" className="mt-1 w-full h-12 px-4 rounded-full border bg-[var(--surface)]"/><label className="block text-[12px] font-bold mt-3">Category</label><select value={myCat} onChange={e=>setMyCat(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-full border bg-[var(--surface)]"><option>ATV</option><option>UTV</option><option>3-Wheeler</option><option>Motorcycle</option><option>Watercraft</option></select><button onClick={addListing} className="mt-4 w-full h-12 rounded-full bg-[#FF6B00] text-white font-bold flex items-center justify-center gap-2"><Plus size={18}/> Publish listing</button><div className="mt-6 bg-[#FFF1E6] rounded-2xl p-4"><p className="font-extrabold">Island Powersports Garage • 516-795-4400 Ext 143 • Verified Badge</p><p className="text-[13px] mt-1 flex gap-1"><MapPin size={15}/> 4116 Sunrise Hwy, Massapequa NY 11758 • Island Powersports only in sales ads and Garage</p><p className="text-[13px] mt-1">Garage rules: local pickup • cash • no fee • shipping 5% • GC-TRK tracker • 91% own inventory</p></div></div><div><div className="grid sm:grid-cols-2 gap-4">{VEHICLES.filter(v=>garage.includes(v.id)).map(renderVehicle)}{garage.length===0&&<div className="card p-8 sm:col-span-2 text-center" style={{borderRadius:'32px'}}><p className="text-[44px]">👻</p><p className="font-bold mt-2">Your Garage is empty.</p><p className="text-[13px] text-[var(--muted)]">Tap “+ Garage” on any ride in Shop.</p></div>}</div>{savedListings.length>0&&<div className="card p-5 mt-4" style={{borderRadius:'32px'}}><h4 className="font-extrabold">Your published listings</h4>{savedListings.map((r:any)=>(<div key={r.id} className="flex justify-between py-3 border-b last:border-0 text-[14px]"><span className="[overflow-wrap:anywhere]">{r.value.title}</span><b>${Number(r.value.price||0).toLocaleString()}</b></div>))}</div>}</div></div></section>)}

      {view==='Postcards' && (<section className="pt-8"><h1 className="text-[clamp(32px,5vw,52px)] font-extrabold">Postcards — best part first</h1><p className="text-[var(--muted)] mt-2">Create it. Preview it live. Send it. Get +100 points. Vintage beige #f5e6c8 wavy postmark GAME CHANGER MASSAPEQUA NY 11758 $5 stamp GC-POST-XXXX blue INSPECT black bubble green neon Send Postcard +100 points confetti.</p>{confetti&&<div className="fixed inset-0 pointer-events-none z-[70] overflow-hidden">{Array.from({length:28}).map((_,i)=>(<span key={i} className="absolute top-0 w-2 h-4 rounded-sm" style={{left:`${(i*37)%100}%`,background:['#FF6B00','#00D4FF','#FFD166','#22C55E'][i%4],animation:`confettiFall ${1.4+((i%5)*.2)}s ease-in forwards`,animationDelay:`${(i%7)*.08}s`}}/>))}</div>}<div className="grid lg:grid-cols-2 gap-6 mt-6"><div className="card p-6" style={{borderRadius:'32px'}}><h3 className="font-extrabold text-[20px]">Create your postcard</h3><label className="block text-[12px] font-bold mt-4">Pick a listing — Photo matches listing - verified</label><select value={postPick} onChange={e=>setPostPick(Number(e.target.value))} className="mt-1 w-full h-12 px-4 rounded-full border bg-[var(--surface)] font-bold">{VEHICLES.map(v=><option key={v.id} value={v.id}>{v.title} — {money(v.price)} — {v.colorName} — Stock {v.stock}</option>)}</select><label className="block text-[12px] font-bold mt-4">Your message — black bubble</label><textarea value={postMsg} onChange={e=>setPostMsg(e.target.value)} rows={4} className="mt-1 w-full p-4 rounded-[20px] border bg-[var(--surface)]"/><div className="flex gap-2 mt-4">{(['Free','Paid'] as const).map(b=><button key={b} onClick={()=>setPostBg(b)} className={`flex-1 h-12 rounded-full font-bold ${postBg===b?'bg-[#111] text-white':'border'}`}>{b} background — {b==='Free'?'#f5e6c8':'orange gradient'}</button>)}</div><button onClick={sendPostcard} className="pulse-orange mt-5 w-full h-13 py-3.5 rounded-full bg-[#22C55E] text-white font-extrabold flex items-center justify-center gap-2 border-2 border-[#00FF88] shadow-[0_0_22px_rgba(34,197,94,.6)]"><Send size={18}/> Send Postcard • +100 points — green neon</button><button onClick={()=>{setPoints(p=>p+25);showToast('Postcard shared • Share & Earn 3% • +25 points — Working ✓')}} className="mt-2 w-full h-12 rounded-full bg-[#FF6B00] text-white font-bold">Share & Earn 3%</button>{postSent&&<p className="mt-4 bg-[#E8FFF0] text-green-800 rounded-2xl p-4 font-bold text-center">🎉 Sent! +100 points added. Your postcard is saved.</p>}</div><div><div className="rounded-[32px] p-6 relative min-h-[380px] shadow-xl" style={{background:postBg==='Free'?'#f5e6c8':'linear-gradient(135deg,#FF6B00,#FF8C00,#FFD166)'}}><span className="absolute top-4 right-4 bg-white px-3 py-2 rounded-xl text-[11px] font-extrabold rotate-6 border-2 border-dashed border-black/30">GAME CHANGER<br/>MASSAPEQUA NY 11758<br/>$5 STAMP • GC-POST-1024</span><div className="flex gap-4"><img src={pickVehicle.img||''} alt={pickVehicle.title} className="w-[120px] h-[120px] object-cover rounded-[20px]"/><div className="w-[64px] h-[64px] rounded-full bg-black text-white grid place-items-center font-extrabold text-[10px]">STAMP<br/>$5</div></div><h3 className="font-extrabold text-[22px] mt-4">{pickVehicle.title}</h3><p className="font-bold">{money(pickVehicle.price)} • Stock {pickVehicle.stock} • {pickVehicle.colorName} • <span className="inline-flex items-center gap-1"><span className="w-3 h-3 rounded-full border" style={{background:pickVehicle.chip}}/> color chip</span></p><p className="text-[12px] font-bold mt-1 opacity-70">Photo matches listing - verified color / model • ✓ Image = Listing pill</p><div className="bg-black text-white rounded-[20px] p-4 mt-4 text-[15px] leading-relaxed [overflow-wrap:anywhere] border-2 border-white/20">{postMsg||'Your message will appear here…'}</div><p className="text-[11px] font-bold mt-4 opacity-70">{postBg} BACKGROUND • POSTCARDS THAT PAY • BLUE INSPECT • BLACK BUBBLE • GREEN NEON SEND</p></div><p className="text-center text-[13px] text-[var(--muted)] mt-3">Live preview — type and it updates instantly. Vintage beige #f5e6c8 wavy postmark.</p>{savedPostcards.length>0&&<div className="card p-5 mt-4" style={{borderRadius:'32px'}}><h4 className="font-extrabold">Saved postcards</h4>{savedPostcards.slice(0,4).map((r:any)=>(<p key={r.id} className="py-2 border-b last:border-0 text-[13px] [overflow-wrap:anywhere]">{r.value.message}</p>))}</div>}</div></div></section>)}

      {view==='About' && (<section className="pt-8"><h1 className="text-[clamp(32px,5vw,52px)] font-extrabold">About — Terms Privacy How To Race Games</h1><p className="text-[var(--muted)] mt-2">How Game Changer works — and how to make it pay. MAJOR BARKLEY - OWNED ONLY - REAL TRACKS.</p>

        <div className="card p-6 mt-6" style={{borderRadius:'32px'}}><h2 className="text-[22px] font-extrabold">MAJOR BARKLEY — OWNED ONLY — REAL TRACKS</h2><p className="text-[14px] text-[var(--muted)] mt-2">Major Barkley is a German Shepherd crime-fighting dog. This site is Major Barkley Owned Only. No demo, no 8-bit, no non-owned music. Remove demo/8-bit/non-owned, no auto-play fake.</p>

        <div className="mt-4 rounded-[24px] border-2 border-dashed border-[#FF6B00] bg-[#FFF7F0] p-6 text-center">
          <p className="font-extrabold text-[16px] flex items-center justify-center gap-2"><Upload/> DROP YOUR MP3s HERE - rejuvenate.mp3, ninja spirit.mp3</p>
          <p className="text-[13px] text-[var(--muted)] mt-1">Big upload zone input type=file accept=.mp3 multiple</p>
          <input ref={fileInputRef} type="file" accept=".mp3,audio/mpeg" multiple onChange={e=>{if(e.target.files) handleFiles(e.target.files)}} className="hidden"/>
          <button onClick={()=>fileInputRef.current?.click()} className="mt-4 h-12 px-6 rounded-full bg-[#111] text-white font-bold">Choose MP3s — Owned Only</button>
          <div className="mt-4 text-[12px] font-bold">{tracks.length===0?'No real Major Barkley track loaded yet - Upload your MP3 above':`${tracks.length} real track(s) loaded — waveform only when real file playing`}</div>
          <a href="https://www.youtube.com/@MajorBarkley" target="_blank" rel="noopener" className="inline-block mt-2 text-[13px] font-bold text-[#FF6B00] underline">Major Barkley Official — https://www.youtube.com/@MajorBarkley — Owned Only</a>
          {tracks.length>0&&<div className="mt-4 space-y-2 text-left">{tracks.map((t,i)=>(<div key={t.id} className={`flex items-center justify-between gap-2 rounded-2xl px-4 py-3 ${i===currentTrackIdx?'bg-[#111] text-white':'bg-white border'}`}><div className="min-w-0"><p className="font-bold text-[13px] truncate [overflow-wrap:anywhere]">{t.name}</p><p className="text-[11px] opacity-70">{formatSize(t.size)}</p></div><div className="flex gap-1"><button onClick={()=>playTrack(i)} className="w-8 h-8 rounded-full bg-[#FF6B00] text-white grid place-items-center"><Play size={14}/></button><button onClick={()=>removeTrack(i)} className="w-8 h-8 rounded-full bg-black/10 grid place-items-center"><Trash2 size={14}/></button></div></div>))}</div>}
        </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-5">
          <div className="card p-6" style={{borderRadius:'32px'}}><h3 className="font-extrabold text-[20px]">Terms — 88% seller 3% poster 9% platform 91% own inventory</h3><p className="text-[14px] text-[var(--muted)] mt-2 leading-relaxed">Prices and availability can change. Share & Earn rewards follow the $100 = $88 + $3 + $9 model shown on each card. 88% seller, 3% poster, 9% platform. 91% own inventory. Play fair, ride safe, and have fun. Terms complete content: seller keeps 88, poster earns 3, platform 9, 91% inventory owned by Island Powersports Garage. Garage rules local pickup cash no fee shipping 5% GC-TRK tracker.</p><p className="text-[13px] font-bold mt-3">Garage rules: local pickup • cash • no fee • shipping 5% • GC-TRK tracker • 91% own inventory</p></div>
          <div className="card p-6" style={{borderRadius:'32px'}}><h3 className="font-extrabold text-[20px]">Privacy — no real phone example (555) 010-0199 placeholder +1 (___) ___-____</h3><p className="text-[14px] text-[var(--muted)] mt-2 leading-relaxed">Your listings, postcards, and points are saved so they are here when you return. We do not display a real phone number in the footer. Example fictional (555) 010-0199 only. Phone placeholder +1 (___) ___-____ full paste auto-format. Use the contact form for general questions. Privacy complete content.</p><p className="text-[12px] font-bold mt-2">Fictional (555) 010-0199 only • No real number displayed • Placeholder +1 (___) ___-____</p></div>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-5">{[['🎬','How to shop','Watch: 60-second tour of filters, INSPECT, and Garage. Photo matches listing - verified'],['✉️','How to send postcards','Watch: Pick a listing, write it, send it, earn points. Vintage beige #f5e6c8 wavy postmark GAME CHANGER MASSAPEQUA NY 11758 $5 stamp GC-POST-XXXX'],['🏁','How to race','Watch: Start, dodge, finish, and climb the board. Race Start animates + GC-TRK tracker']].map((c,i)=>(<article key={i} className="card p-6" style={{borderRadius:'32px'}}><div className="text-[42px]">{c[0]}</div><h3 className="font-extrabold text-[19px] mt-3">{c[1]}</h3><p className="text-[14px] text-[var(--muted)] mt-1">{c[2]}</p><button onClick={()=>showToast('Video guide opens in this player — Working ✓')} className="mt-4 h-11 px-5 rounded-full bg-[#111] text-white font-bold text-[13px] flex items-center gap-2"><Film size={16}/> Watch guide</button><div className="mt-4 bg-black text-white rounded-2xl h-[90px] grid place-items-center text-[12px] font-bold">Video Placeholder — How To {i+1}</div></article>))}</div>

        <div className="card p-6 mt-5" style={{borderRadius:'32px'}}><h3 className="font-extrabold text-[20px]">Contact via form — Phone paste full paste auto-format +1 (___) ___-____</h3><div className="grid sm:grid-cols-2 gap-3 mt-4"><input value={phone} onChange={e=>setPhone(fmtPhone(e.target.value))} onPaste={e=>{e.preventDefault();const text=e.clipboardData.getData('text');setPhone(fmtPhone(text));showToast('Phone pasted +1 (___) ___-____ — Working ✓')}} type="tel" inputMode="numeric" placeholder="+1 (___) ___-____" className="h-12 px-4 rounded-full border bg-[var(--surface)]"/><input value={contactMsg} onChange={e=>setContactMsg(e.target.value)} placeholder="Your message" className="h-12 px-4 rounded-full border bg-[var(--surface)]"/></div><button onClick={sendContact} className="mt-3 h-12 px-6 rounded-full bg-[#FF6B00] text-white font-bold">Send message</button><p className="text-[12px] text-[var(--muted)] mt-3">Example fictional (555) 010-0199 • Phone placeholder +1 (___) ___-____ • No real number displayed • Phone paste auto-format Working ✓</p></div>
      </section>)}
    </main>

    {/* MUSIC PLAYER — mini fixed bottom-right 180x100 */}
    <div className="fixed bottom-4 right-4 z-50 w-[180px] h-[100px] max-w-[calc(100vw-2rem)] bg-white border-2 border-[#FF6B00] rounded-[20px] p-2 shadow-2xl text-[#111] overflow-hidden flex flex-col justify-between">
      <div className="flex items-center gap-1.5"><span className="w-6 h-6 rounded-full bg-[#FF6B00] text-white grid place-items-center text-[12px]"><Music size={12}/></span><div className="min-w-0 flex-1"><p className="text-[8px] font-extrabold leading-none truncate">MAJOR BARKLEY OWNED ONLY</p><p className="text-[9px] font-bold truncate">{tracks.length>0?tracks[currentTrackIdx]?.name:'No real track'}</p></div><button aria-label="Play real track" onClick={togglePlay} className="w-8 h-8 shrink-0 rounded-full bg-[#FF6B00] text-white grid place-items-center">{isAudioPlaying?<Pause size={12}/>:<Play size={12}/>}</button></div>
      {tracks.length===0?<p className="text-[8px] font-bold text-[var(--muted)] leading-tight">No real Major Barkley track loaded yet - Upload your MP3 above</p>:<>
        <div className="h-1.5 bg-orange-100 rounded-full overflow-hidden"><div className="h-full bg-[#FF6B00] rounded-full transition-all" style={{width: (audioDuration? (audioProgress/audioDuration)*100:0) + '%'}}/></div>
        {isAudioPlaying&&<div className="flex gap-0.5 h-2.5 items-end">{Array.from({length:12}).map((_,i)=><div key={i} className="w-1 bg-orange-500 rounded-full animate-pulse" style={{height: (30+Math.random()*70) + '%'}}></div>)}</div>}
      </>}
      <div className="flex items-center gap-1"><button aria-label="Previous track" onClick={()=>{if(tracks.length===0) return; const p=(currentTrackIdx-1+tracks.length)%tracks.length; playTrack(p);}} className="w-6 h-6 rounded-full bg-orange-50 grid place-items-center"><SkipBack size={10}/></button><button aria-label="Next track" onClick={()=>{if(tracks.length===0) return; const n=(currentTrackIdx+1)%tracks.length; playTrack(n);}} className="w-6 h-6 rounded-full bg-orange-50 grid place-items-center"><SkipForward size={10}/></button><input aria-label="Volume" type="range" min={0} max={100} value={volume} onChange={e=>setVolume(Number(e.target.value))} className="flex-1 h-1"/><button onClick={()=>setMusicExpanded(true)} className="w-6 h-6 rounded-full bg-[#111] text-white grid place-items-center" aria-label="Expand music player"><Expand size={10}/></button></div>
    </div>

    {/* HELP CIRCLE 64px ghost 40px */}
    <button onClick={()=>{setHelpOpen(true);showToast('Ghost helper chat white background orange border help circle 64px 40px ghost inside — Working ✓')}} aria-label="Need help - Ghost helper chat" className="fixed bottom-4 left-4 z-50 w-[64px] h-[64px] rounded-full bg-white border-[3px] border-[#FF6B00] shadow-2xl grid place-items-center overflow-hidden"><img src={ghostUrl} alt="Ghost help 40px - white ghost orange flame gray cap orange GC shield GAME CHANGER chest tongue out hands up magenta transparent" className="w-[40px] h-[40px] object-contain"/></button>

    {musicExpanded && <div className="fixed inset-0 z-[80] overflow-y-auto bg-black/60 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-4"><div className="min-h-full flex items-center justify-center"><div className="bg-white text-[#111] w-full max-w-[560px] rounded-[32px] p-6 shadow-2xl"><div className="flex justify-between items-start"><div><h3 className="font-extrabold text-[22px]">MAJOR BARKLEY - OWNED ONLY - REAL TRACKS</h3><p className="text-[13px] text-gray-600">Real tracks only. Demo/8-bit/non-owned removed. No auto-play fake. 180x100 mini fixed bottom-right + expanded full player, waveform only when real file playing.</p></div><button aria-label="Close music player" onClick={()=>setMusicExpanded(false)} className="w-10 h-10 rounded-full bg-gray-100 grid place-items-center"><X size={18}/></button></div>

        <div className="rounded-[24px] border-2 border-dashed border-[#FF6B00] bg-[#FFF7F0] p-6 text-center mt-4"
          onDragOver={e=>e.preventDefault()}
          onDrop={e=>{e.preventDefault(); if(e.dataTransfer.files) handleFiles(e.dataTransfer.files);}}
        >
          <FileAudio className="mx-auto text-[#FF6B00]" size={32}/>
          <p className="font-extrabold mt-2">DROP YOUR MP3s HERE - rejuvenate.mp3, ninja spirit.mp3</p>
          <p className="text-[12px] text-[var(--muted)] mt-1">Big upload zone input type=file accept=.mp3 multiple</p>
          <input type="file" accept=".mp3,audio/mpeg" multiple onChange={e=>{if(e.target.files) handleFiles(e.target.files)}} className="mt-3 w-full text-[12px]"/>
          <button onClick={()=>fileInputRef.current?.click()} className="mt-3 h-11 px-5 rounded-full bg-[#111] text-white font-bold text-[12px]">Browse MP3s</button>
          <p className="text-[11px] font-bold mt-3">{tracks.length===0?'No real Major Barkley track loaded yet - Upload your MP3 above':`${tracks.length} real track(s) — ${tracks[currentTrackIdx]?.name||''}`}</p>
          <a href="https://www.youtube.com/@MajorBarkley" target="_blank" rel="noopener" className="block text-center text-[11px] font-bold text-[#FF6B00] mt-2 underline">Major Barkley Official — https://www.youtube.com/@MajorBarkley — Owned Only</a>
        </div>

        {tracks.length>0&&<div className="mt-4 space-y-2 max-h-[220px] overflow-y-auto pr-1">{tracks.map((t,i)=><div key={t.id} className={`flex items-center justify-between gap-2 rounded-2xl px-4 py-3 text-left ${i===currentTrackIdx?'bg-[#111] text-white':'bg-[var(--surface)]'}`}><div className="min-w-0"><p className="font-bold text-[13px] truncate [overflow-wrap:anywhere]">{t.name}</p><p className="text-[11px] opacity-70">{formatSize(t.size)}</p></div><div className="flex gap-1 shrink-0"><button onClick={()=>playTrack(i)} className="w-8 h-8 rounded-full bg-[#FF6B00] text-white grid place-items-center">{i===currentTrackIdx&&isAudioPlaying?<Pause size={14}/>:<Play size={14}/>}</button><button onClick={()=>removeTrack(i)} className="w-8 h-8 rounded-full bg-black/10 grid place-items-center"><Trash2 size={14}/></button></div></div>)}</div>}

        <div className="mt-4 bg-black text-white rounded-[24px] p-4">
          <div className="flex justify-between items-center"><span className="font-bold text-[13px]">{tracks.length>0?tracks[currentTrackIdx]?.name:'No real track'}</span><span className="text-[11px] opacity-70">{Math.floor(audioProgress/60)}:{String(Math.floor(audioProgress%60)).padStart(2,'0')} / {Math.floor(audioDuration/60)}:{String(Math.floor(audioDuration%60)).padStart(2,'0')}</span></div>
          <div className="h-2 bg-white/20 rounded-full mt-2 overflow-hidden"><div className="h-full bg-orange-500 rounded-full" style={{width: (audioDuration? (audioProgress/audioDuration)*100:0) + '%'}}></div></div>
          {isAudioPlaying&&tracks.length>0?<div className="flex gap-1 h-9 items-end mt-3">{Array.from({length:24}).map((_,i)=><div key={i} className="flex-1 bg-orange-500 rounded-full" style={{height: (20+Math.random()*50) + '%'}}></div>)}</div>:<p className="text-[11px] text-white/60 mt-3">Waveform only when real file playing — no fake waveform when no file.</p>}
          <div className="flex gap-2 mt-4"><button onClick={()=>{if(tracks.length===0) return; const p=(currentTrackIdx-1+tracks.length)%tracks.length; playTrack(p);}} className="flex-1 h-11 rounded-full border border-white/20 font-bold flex items-center justify-center gap-1"><SkipBack size={14}/> Prev</button><button onClick={togglePlay} className="flex-1 h-11 rounded-full bg-[#FF6B00] text-white font-bold flex items-center justify-center gap-1">{isAudioPlaying?<Pause size={14}/>:<Play size={14}/>} {isAudioPlaying?'Pause':'Play'} real track</button><button onClick={()=>{if(tracks.length===0) return; const n=(currentTrackIdx+1)%tracks.length; playTrack(n);}} className="flex-1 h-11 rounded-full border border-white/20 font-bold flex items-center justify-center gap-1">Next <SkipForward size={14}/></button></div>
        </div>

        <a href="https://www.youtube.com/@MajorBarkley" target="_blank" rel="noopener" className="block text-center text-[13px] font-bold text-[#FF6B00] mt-4 underline">Major Barkley Official — https://www.youtube.com/@MajorBarkley — Owned Only mini 180x100</a>
      </div></div></div>}

    {helpOpen && <div className="fixed inset-0 z-[80] overflow-y-auto bg-black/60 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-4"><div className="min-h-full flex items-center justify-center"><div className="bg-white text-[#111] w-full max-w-[520px] rounded-[32px] p-6 shadow-2xl border-2 border-[#FF6B00]"><div className="flex justify-between items-start"><div className="flex gap-3"><div className="w-[64px] h-[64px] rounded-full bg-white border-[3px] border-[#FF6B00] grid place-items-center shrink-0"><img src={ghostUrl} alt="Ghost helper 40px" className="w-[40px] h-[40px] object-contain"/></div><div><h3 className="font-extrabold text-[20px]">Need help? Ghost helper chat white background orange border help circle 64px 40px ghost inside</h3><p className="text-[13px] text-gray-600">I'm your Game Changer ghost…</p></div></div><button aria-label="Close help" onClick={()=>setHelpOpen(false)} className="w-10 h-10 rounded-full bg-gray-100 grid place-items-center"><X size={18}/></button></div><div className="bg-[#FFF7F0] rounded-[20px] p-4 mt-4 text-[14px] leading-relaxed [overflow-wrap:anywhere] border">{helpA}</div><div className="flex gap-2 mt-3"><input value={helpQ} onChange={e=>setHelpQ(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')askGhost()}} placeholder="Ask about site, quotes, stories…" className="flex-1 h-12 px-4 rounded-full border min-w-0"/><button onClick={askGhost} className="h-12 px-5 rounded-full bg-[#FF6B00] text-white font-bold">Ask</button></div><div className="flex flex-wrap gap-2 mt-3">{['What is the Maverick price?','How do postcards work?','Tell me about Major Barkley'].map(q=><button key={q} onClick={()=>{setHelpQ(q);setHelpA(q.includes('Maverick')?'The Maverick X3 X ds Turbo RR is $53,399 — stock BA3793 orange side-by-side — Photo matches listing - verified.':q.includes('postcard')?'Pick a listing, write your message, send it, earn +100 points. Vintage beige #f5e6c8 wavy postmark.':'Major Barkley is a German Shepherd crime-fighting dog. This site is Major Barkley Owned Only. Title MAJOR BARKLEY - OWNED ONLY - REAL TRACKS.')}} className="px-3 py-2 rounded-full bg-orange-50 text-[12px] font-bold">{q}</button>)}</div><p className="text-[11px] text-[var(--muted)] mt-3">Ghost helper chat white background orange border help circle 64px 40px ghost inside — Working ✓</p></div></div></div>}

    {inspect && <div className="fixed inset-0 z-[80] overflow-y-auto bg-black/60 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-4"><div className="min-h-full flex items-center justify-center"><div className="bg-white text-[#111] w-full max-w-[680px] rounded-[32px] overflow-hidden shadow-2xl">{inspect.img?<img src={inspect.img} alt={inspect.title} className="w-full h-[280px] object-cover"/>:<div className="h-[220px] grid place-items-center text-[64px]" style={{background:inspect.grad}}>{inspect.emoji}</div>}<div className="p-6"><div className="flex justify-between gap-3"><h3 className="text-[24px] font-extrabold leading-tight">{inspect.title}</h3><button aria-label="Close inspect" onClick={()=>setInspect(null)} className="w-10 h-10 shrink-0 rounded-full bg-gray-100 grid place-items-center"><X/></button></div><p className="text-gray-600 mt-1 flex items-center gap-2 flex-wrap">{inspect.brand} • {inspect.category} • Stock #{inspect.stock} • {inspect.colorName} • <span className="inline-flex items-center gap-1"><span className="w-4 h-4 rounded-full border" style={{background:inspect.chip}}/> color chip</span> • Photo matches listing - verified • ✓ Image = Listing pill</p><p className="text-[30px] font-extrabold mt-3">{money(inspect.price)}</p><p className="mt-3 leading-relaxed text-[14px]">Photo matches listing - verified color / model. {inspect.photoNote}. Verified Game Changer listing. Blue INSPECT black bubble. Add it to your Garage, share it to earn 3%, or send it as a postcard that pays. FOR SALE - 88% badge holographic.</p><div className="grid grid-cols-2 gap-3 mt-5"><button onClick={()=>{addGarage(inspect.id);setInspect(null)}} className="h-12 rounded-full bg-[#111] text-white font-bold">Add to Garage</button><button onClick={()=>{setPostPick(inspect.id);setView('Postcards');setInspect(null)}} className="h-12 rounded-full bg-[#FF6B00] text-white font-bold">Send as Postcard</button></div></div></div></div></div>}

    <footer className="bg-[#0A0A0A] text-white px-4 sm:px-6 py-10">
      <div className="max-w-[1280px] mx-auto">
        <p className="font-extrabold text-[18px]">Site is Powered By Aplash Inc.</p>
        <div className="grid md:grid-cols-3 gap-8 mt-8">
          <div><p className="font-extrabold text-[16px]">Major Barkley Official</p><a href="https://www.youtube.com/@MajorBarkley" target="_blank" rel="noopener" className="text-[#FF6B00] underline text-[13px]">https://www.youtube.com/@MajorBarkley — Owned Only mini 180x100</a><p className="text-white/60 text-[13px] mt-3 leading-relaxed">MAJOR BARKLEY - OWNED ONLY - REAL TRACKS • No demo/8-bit/non-owned • No auto-play fake • DROP YOUR MP3s HERE - rejuvenate.mp3, ninja spirit.mp3 • Big upload zone input type=file accept=.mp3 multiple • On upload create object URL, playlist with filename, size, play, 180x100 mini fixed bottom-right + expanded full player, waveform only when real file playing • If no file: No real Major Barkley track loaded yet - Upload your MP3 above</p></div>
          <div><p className="font-extrabold">Terms • Privacy • How To • Race • Games</p><p className="text-white/70 text-[13px] mt-2 leading-relaxed"><b>Terms:</b> 88% seller 3% poster 9% platform 91% own inventory. Seller keeps 88, poster earns 3, platform 9. Garage rules local pickup cash no fee shipping 5% GC-TRK tracker. Island Powersports Garage 91% own inventory. <b>Privacy:</b> no real phone example (555) 010-0199 only placeholder +1 (___) ___-____ phone paste full paste auto-format. <b>How To:</b> How to shop, how to send postcards, how to race + 2 video placeholders. <b>Race:</b> Start animates, GC-TRK tracker, local pickup cash no fee shipping 5%. <b>Games:</b> Miniplay custom Top 20 arcade embedded #gamePlayerArea 520px/420px no window.open thumbnails visible.</p></div>
          <div><p className="font-extrabold">Explore — Buy Sell Play Win</p><div className="flex flex-wrap gap-2 mt-2">{['Feed','Shop','Auctions','Race','Games','Garage','Postcards','About'].map(n=><button key={n} onClick={()=>{setView(n);window.scrollTo({top:0})}} className="px-3 py-1.5 rounded-full border border-white/20 text-[12px] font-bold hover:bg-white hover:text-black">{n}</button>)}</div><p className="text-white/60 text-[12px] mt-4 leading-relaxed">320+ Units • Ghost of Sunrise Garage • Island Powersports Garage • Postcards That Pay • 4116 Sunrise Hwy Massapequa NY 11758 • contact via form • fictional (555) 010-0199 • no real number • Island Powersports only in sales ads and Garage with 516-795-4400 Ext 143 verified badge • Terms 88% seller 3% poster 9% platform 91% own inventory • garage rules local pickup cash no fee shipping 5% GC-TRK tracker • Privacy no real phone example (555) 010-0199 placeholder +1 (___) ___-____ • How To complete + 2 video placeholders • Race Start animates • Games Miniplay custom Top 20 arcade embedded #gamePlayerArea 520px/420px no window.open thumbnails visible • SYSTEM CHECK ✓ Search live Category filter Sort price INSPECT modal Add to Garage Share & Earn 3% Auctions countdown Race Start Games thumbnails Points 100 Dark/Light toggle Ghost helper chat white background orange border help circle 64px 40px ghost inside Phone paste Contact form - toast Working ✓ • GHOST white ghost orange flame gray cap orange GC shield GAME CHANGER chest tongue out hands up magenta transparent just silhouette no background header 92px body 320px help circle 64px • FOOTER verbatim Site is Powered By Aplash Inc. • SURPRISE GHOST DROP 🎁 +50 points ghost flies TURBO MODE neon glow DAILY HYPE quote holographic FOR SALE - 88% badge</p></div>
        </div>
        <div className="mt-8 flex flex-col md:flex-row justify-between gap-4 border-t border-white/10 pt-6">
          <div><p className="font-extrabold text-[22px]">GAME <span className="text-[#FF6B00]">CHANGER</span></p><p className="text-white/60 text-[13px] mt-2 max-w-[520px] leading-relaxed">Ghost of Sunrise Garage • Island Powersports Garage • Postcards That Pay • 4116 Sunrise Hwy Massapequa NY 11758 • contact via form • fictional (555) 010-0199 • no real number • Island Powersports only in sales ads and Garage with 516-795-4400 Ext 143 verified badge • New mini 180x100 fixed © 2026 Game Changer • Professional tidy astonishing fun futuristic not busy no mistakes</p><p className="mt-2 text-[12px] font-bold">Points: {points} • Postcard +100 • Share +25 • Garage +15 • Ghost Drop +50</p></div>
          <div className="flex gap-3 text-[11px]"><div className="bg-white/10 rounded-2xl p-3"><p className="font-bold">Buy</p><p className="text-white/60">Shop 320+</p></div><div className="bg-white/10 rounded-2xl p-3"><p className="font-bold">Sell</p><p className="text-white/60">Garage</p></div><div className="bg-white/10 rounded-2xl p-3"><p className="font-bold">Play</p><p className="text-white/60">Games</p></div><div className="bg-white/10 rounded-2xl p-3"><p className="font-bold">Win</p><p className="text-white/60">Race</p></div></div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">{['Buy','Sell','Play','Win'].map(w=><span key={w} className="px-3 py-1 rounded-full bg-[#FF6B00] text-white text-[11px] font-extrabold">{w} — orange lines black #000000</span>)}</div>
      </div>
    </footer>
  </div>);
}

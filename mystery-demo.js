/* A short sample of the Club 24 party game. The story, guests, PIN and passwords here are made up for the demo. */
{
const root=document.getElementById('g');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const svg=d=>`<svg class="ic" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${d}</svg>`;
const IC={
 Alex:svg('<rect x="18" y="5" width="12" height="22" rx="6"/><path d="M12 21c0 8 5 13 12 13s12-5 12-13M24 34v9M17 43h14"/>'),
 Bea:svg('<circle cx="15" cy="17" r="8"/><circle cx="15" cy="17" r="2.5"/><path d="M21 23l18 18M33 35l4-4M37 39l4-4"/>'),
 Carlo:svg('<path d="M10 9h28c0 10-6 15-14 15S10 19 10 9zM24 24v15M15 40h18M13 14h22"/>'),
 Dot:svg('<rect x="5" y="14" width="38" height="25" rx="3"/><circle cx="24" cy="26" r="8"/><circle cx="24" cy="26" r="3"/><path d="M16 14l3-5h10l3 5"/>')};
const P={
 Alex:{r:'The singer',o:'You’ve heard my song. If you haven’t, you will by midnight.',s:'You slipped out to the terrace at 9:52 to make a phone call. You came back wet, and you’d rather no one asked who you were calling.',d:['Get someone to hum your song.','Compliment three people’s shoes.']},
 Bea:{r:'The manager',o:'If something goes wrong tonight, it’s my name on the door.',s:'You were on stage from 9:45 to 10:05. But you lent out your spare key tonight, and now you’re worried about who had it.',d:['Welcome a stranger as if you’ve known them for years.','Start a toast.']},
 Carlo:{r:'The bartender',o:'People tell me everything. I only repeat the good parts.',s:'You never left the bar. You did see two people come in from the rain, and you haven’t told anyone yet.',d:['Invent a drink and name it after someone here.','Find out one guest’s secret talent.']},
 Dot:{r:'The photographer',o:'Hold still. No, not like that. Like you mean it.',s:'You did it. You borrowed the spare key, carried the gold record out to the terrace for one perfect photo, and dropped it in the pool. Don’t get caught.',d:['Take a dramatic photo of two suspects.','Blame someone else, politely.']}};
const NAMES=Object.keys(P);
const deskSvg='<svg viewBox="0 0 400 270" role="img" aria-label="An open, empty display case under a spotlight, with a trail of wet footprints on the floor beside it"><rect width="400" height="270" fill="#2b1a26"/><path d="M200 0L70 270h260z" fill="#5a3a44"/><ellipse cx="200" cy="238" rx="130" ry="20" fill="#7b5450"/><path d="M140 118h120v92H140z" fill="#8c6a52"/><path d="M150 52h100v66H150z" fill="#c8d8d6" opacity=".45"/><path d="M250 52l38 18v62l-38-14z" fill="#dce8e6" opacity=".55"/><circle cx="200" cy="90" r="22" fill="none" stroke="#e9c46a" stroke-width="2" stroke-dasharray="4 5"/><path d="M186 140h28v16h-28z" fill="#e9c46a"/><g fill="#9fc3cf"><ellipse cx="292" cy="216" rx="7" ry="13" transform="rotate(24 292 216)"/><ellipse cx="312" cy="228" rx="7" ry="13" transform="rotate(24 312 228)"/><ellipse cx="334" cy="224" rx="7" ry="13" transform="rotate(30 334 224)"/><ellipse cx="354" cy="240" rx="7" ry="13" transform="rotate(30 354 240)"/></g></svg>';
const E=[
 {k:'photo',t:'Instant photo',n:'Taken at 10:04',h:`<div class="pola obj">${deskSvg}<p>10:04. It’s gone!</p></div>`,s:'The case is open but not broken. Somebody with wet shoes stood right beside it.'},
 {k:'keys',t:'The key book',n:'From the office',h:'<div class="pap green obj"><table><caption>Display case keys, New Year’s Eve</caption><tr><th scope="col">Key</th><th scope="col">Out</th><th scope="col">Note</th></tr><tr><td>Main</td><td>–</td><td class="ink">On Bea’s belt</td></tr><tr><td>Spare</td><td>9:30</td><td class="ink">“for photos”</td></tr></table></div>',s:'Only two keys fit the case. One of them was signed out for photos.'},
 {k:'door',t:'Doorman’s report',n:'Typed statement',h:'<div class="pap type obj"><p>I had the terrace door all evening. Rain started at 9:50.</p><p>Two people went out after that and came back in soaked. The singer went out at 9:52 with nothing in hand. The other one kept a coat over something flat and round.</p><p>I didn’t see a face.</p></div>',s:'Two people were out in the rain. Only one was carrying something.'},
 {k:'tape',t:'Cassette tape',n:'Recorded on stage',h:'<div class="tape obj"><svg viewBox="0 0 190 116" aria-hidden="true"><rect x="3" y="3" width="184" height="110" rx="10" fill="#e6dfd2"/><rect x="18" y="14" width="154" height="66" rx="5" fill="#a92565"/><rect x="42" y="36" width="106" height="32" rx="16" fill="#33081f"/><g class="reel"><circle cx="62" cy="52" r="12" fill="#fff1da"/><path d="M62 41v22M51 52h22" stroke="#33081f" stroke-width="3"/></g><g class="reel"><circle cx="128" cy="52" r="12" fill="#fff1da"/><path d="M128 41v22M117 52h22" stroke="#33081f" stroke-width="3"/></g><path d="M46 113l8-20h82l8 20" fill="#cfc5b4"/></svg><div class="bar"><i></i></div><p class="cap" aria-live="polite">Press play to read along. There’s no sound in this demo.</p><button type="button" data-a="play">Play the tape</button></div>',s:'Bea was on stage in front of everyone the whole time.'},
 {k:'tab',t:'Bar receipt',n:'Torn in half',h:'<div class="pap type rc obj"><p>THE MARIGOLD<br>Server: Carlo</p><table><tr><td>9:49</td><td>2 martinis</td></tr><tr><td>9:53</td><td>1 cola</td></tr><tr><td>9:57</td><td>4 champagne</td></tr><tr><td>10:01</td><td>1 martini</td></tr><tr><td>10:03</td><td>2 colas</td></tr></table></div>',s:'Carlo rang up a drink every few minutes. He never had time to leave the bar.'}];
const TAPE=['[9:45] “Good evening, everybody! I’m Bea, and this is my club.”','[9:52] “…and that gold record in the lobby? We earned every inch of it.”','[10:05] “Thank you! Now, please, go and dance. Wait. What do you mean, it’s gone?”'];
const fresh=()=>({step:'pick',me:'',open:false,dares:{},seen:{},board:{},vote:''});
let S=fresh(),timer=0;
root.innerHTML=`<div class="hd"><svg class="rays" viewBox="-400 -100 800 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="#c23a78" opacity=".6">${[...Array(14)].map((_,i)=>{const a=i*Math.PI/7,b=a+.13;return `<path d="M0 -30L${900*Math.cos(a)|0} ${900*Math.sin(a)|0}L${900*Math.cos(b)|0} ${900*Math.sin(b)|0}z"/>`}).join('')}</g></svg><canvas width="256" height="256" aria-hidden="true"></canvas><button type="button" id="spin" aria-label="Spin the mirror ball"></button><div class="mast">Marigold</div></div><ol class="step" aria-label="Progress"></ol><div class="st0"></div><dialog aria-labelledby="mg-dh"></dialog>`;
const stage=root.querySelector('.st0'),dlg=root.querySelector('dialog'),steps=root.querySelector('.step');
steps.style.listStyle='none';steps.style.margin=0;

/* mirror ball: tiles on a sphere, shaded by angle; tap to spin */
{const c=root.querySelector('canvas'),x=c.getContext('2d');let rot=.4,v=0,raf=0;
 const draw=()=>{x.clearRect(0,0,256,256);x.fillStyle='#fff1da';x.fillRect(126,0,4,22);
  for(let la=-80;la<80;la+=16)for(let lo=0;lo<360;lo+=18){
   const pt=(a,o)=>{a*=Math.PI/180;o=o*Math.PI/180+rot;return[Math.cos(a)*Math.sin(o),Math.sin(a),Math.cos(a)*Math.cos(o)]};
   const m=pt(la+8,lo+9);if(m[2]<0)continue;
   const q=[pt(la+1,lo+1),pt(la+1,lo+17),pt(la+15,lo+17),pt(la+15,lo+1)],l=Math.max(0,m[0]*-.45+m[1]*-.6+m[2]*.65),tw=((lo/18*7+la/16*5)%5+5)%5/5;
   x.fillStyle=`hsl(${330+tw*70} ${50+tw*25}% ${Math.min(94,28+l*50+tw*16)}%)`;
   x.beginPath();q.forEach((p,i)=>x[i?'lineTo':'moveTo'](128+p[0]*104,130+p[1]*104));x.fill()}};
 const go=()=>{rot+=v;v*=.985;draw();raf=v>.002?requestAnimationFrame(go):0};
 root.querySelector('#spin').onclick=()=>{if(calm){rot+=.5;draw();return}v=Math.min(.16,v+.07);if(!raf)raf=requestAnimationFrame(go)};draw()}

const form=(l,h)=>`<form novalidate><label for="mg-q">${l}</label><p class="hint" id="mg-h">${h}</p><div class="row"><input id="mg-q" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="mg-h mg-e"><button>Open</button></div><p class="er" id="mg-e" role="alert"></p></form>`;
const left=()=>E.length-Object.keys(S.seen).length;
const LAB=['Not sure','Suspicious','Cleared'];
const sealSvg='<svg viewBox="0 0 420 200" aria-hidden="true"><path fill="#d9b98c" d="M0 0h420v200H0z"/><path d="M0 200L170 90h80l170 110z" fill="#cfab7a"/><path d="M0 0l210 128L420 0z" fill="#e6cba2"/><path d="M0 0l210 128L420 0" fill="none" stroke="#b08a58" stroke-width="2"/><circle cx="210" cy="116" r="33" fill="#8e1f3f"/><circle cx="210" cy="116" r="24" fill="none" stroke="#c4557a" stroke-width="2"/><path d="M198 127v-22l12 13 12-13v22" fill="none" stroke="#f3c9d6" stroke-width="4" stroke-linejoin="round"/></svg>';
const V={
 pick:()=>`<h4 tabindex="-1">Who are you tonight?</h4><p>The Marigold’s gold record vanished at 10:00. Everyone here has a part to play. Choose yours.</p><div class="names">${NAMES.map(n=>`<button type="button" data-a="me:${n}">${IC[n]}<span>${n}</span><small>${P[n].r}</small></button>`).join('')}</div>`,
 pass:()=>`<div class="pass">${IC[S.me]}<h4 tabindex="-1">${S.me}</h4><p>${P[S.me].r}</p><p class="adm">Guest pass, The Marigold Club</p></div><h5>Your opening line</h5><p class="big">${P[S.me].o}</p>${form('Your PIN','The host gives every guest a PIN. For this sample, type 1979.')}<div class="nav"><button type="button" class="alt" data-a="again">Choose someone else</button></div>`,
 secret:()=>`<h4 tabindex="-1">A letter for you, ${S.me}</h4><p>Make sure nobody is looking over your shoulder.</p>${S.open?`<div class="pap type un" style="margin-top:18px" tabindex="-1" id="mg-l"><p>${P[S.me].s}</p></div><h5>Two secret dares</h5><p>Just for fun. Tap one when you’ve done it.</p>${P[S.me].d.map((d,i)=>`<button type="button" class="dare" data-a="dare:${i}" aria-pressed="${!!S.dares[i]}">${d}</button>`).join('')}${form('Password','Listen for the host. Tonight the host says: “Encore!”')}`:`<button type="button" class="env" data-a="open">${sealSvg}Break the seal</button>`}`,
 clues:()=>`<h4 tabindex="-1">The evidence</h4><p>Pick up each piece and look closely. <b id="mg-left">${left()?`${left()} left to examine.`:'You’ve seen it all.'}</b></p><div class="tiles">${E.map((e,i)=>`<button type="button" class="tile${S.seen[i]?' done':''}" data-a="ex:${i}"><span>${e.t}</span><small>${S.seen[i]?'✓ Examined':e.n}</small></button>`).join('')}</div><h5>Your suspect board</h5><p>Tap a name to change your mind about them.</p><div class="sus">${NAMES.map(n=>`<button type="button" data-a="bd:${n}" data-s="${S.board[n]||0}">${IC[n]}<span class="nm">${n}</span><b>${LAB[S.board[n]||0]}</b></button>`).join('')}</div>${left()?'<p style="margin-top:24px">Examine all the evidence, and the host will call for the vote.</p>':form('Password','The host dims the lights and says: “Last call!”')}`,
 vote:()=>`<h4 tabindex="-1">Who took the record?</h4><p>At the party, everyone holds up their phone at the same time.</p><div class="names">${NAMES.map(n=>`<button type="button" data-a="vote:${n}">${IC[n]}<span>${n}</span><small>${P[n].r}</small></button>`).join('')}</div>`,
 count:()=>`<h4 tabindex="-1">You said ${S.vote}. The truth in…</h4><p class="cnt" aria-hidden="true">3</p>`,
 end:()=>{const ok=S.vote=='Dot',me=S.me=='Dot';
  const hl=me?(ok?'Photographer Confesses':'Thief Slips Away'):ok?'Gold Record Case Solved':'Wrong Suspect Named';
  const sb=me?(ok?'Dot points the finger at herself.':`Dot lets ${S.vote} take the blame.`):ok?`${S.me} names Dot, and the room gasps.`:`${S.me} accused ${S.vote}. It was Dot all along.`;
  return `<div class="fx" aria-hidden="true"></div><div class="pap news un"><p class="m">The Morning Marigold</p><p class="dl"><span>Late edition</span><span>Five cents</span></p><h4 tabindex="-1">${hl}</h4><p class="sb">${sb}</p>${deskSvg}<p>Dot signed out the spare key at 9:30 “for photos.” She hid the record under her coat, carried it into the rain, and lost it in the pool.</p><p>Alex was out there too, but with empty hands. Bea was on stage, and Carlo never left the bar.</p></div><div class="nav"><button type="button" data-a="again">Play again as someone else</button></div>`}};
const ORDER=[['Guest',['pick','pass']],['Secret',['secret']],['Evidence',['clues']],['Vote',['vote','count']],['Reveal',['end']]];
function render(focus){
 clearInterval(timer);stage.innerHTML=V[S.step]();
 steps.innerHTML=ORDER.map(([n,l])=>`<li${l.includes(S.step)?' aria-current="step"':''}>${n}</li>`).join('');
 if(focus){stage.classList.remove('in');void stage.offsetWidth;stage.classList.add('in');const h=stage.querySelector('h4');h.focus({preventScroll:true});
  const y=root.getBoundingClientRect().top;if(y<0||y>innerHeight*.6)scrollTo({top:scrollY+y-90,behavior:calm?'auto':'smooth'})}
 if(S.step=='count'){let n=3;const c=stage.querySelector('.cnt');timer=setInterval(()=>{if(--n)c.textContent=n;else{S.step='end';render(1)}},calm?500:900)}
 if(S.step=='end'&&!calm&&(S.vote=='Dot'||S.me=='Dot'))stage.querySelector('.fx').innerHTML=[...Array(46)].map((_,i)=>`<i style="left:${i*37%100}%;background:${['#f3c469','#ffc9da','#c23a78','#7fc4c0'][i%4]};animation-delay:${i%12*.12}s"></i>`).join('');
}
function examine(i){const e=E[i];S.seen[i]=1;
 dlg.innerHTML=`<div class="top"><h4 id="mg-dh">${e.t}</h4><button type="button" class="alt" data-a="close">Put it back</button></div>${e.h}<p class="say">${e.s}</p>`;dlg.dataset.i=i;dlg.showModal()}
dlg.addEventListener('close',()=>{clearInterval(timer);const i=dlg.dataset.i;render();const b=stage.querySelector(`[data-a="ex:${i}"]`);if(b)b.focus()});
dlg.addEventListener('click',e=>{if(e.target==dlg)dlg.close()});
function play(b){const t=dlg.querySelector('.tape'),cap=t.querySelector('.cap'),bar=t.querySelector('i');let n=0;clearInterval(timer);t.classList.add('on');b.disabled=true;
 const tick=()=>{if(n>=TAPE.length){clearInterval(timer);t.classList.remove('on');b.disabled=false;b.textContent='Play it again';return}cap.textContent=TAPE[n++];bar.style.width=n/TAPE.length*100+'%'};tick();timer=setInterval(tick,3200)}
root.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const [a,v]=b.dataset.a.split(':');
 if(a=='me'){S=fresh();S.me=v;S.step='pass';render(1)}
 else if(a=='again'){S=fresh();render(1)}
 else if(a=='open'){S.open=true;render();stage.querySelector('#mg-l').focus({preventScroll:true})}
 else if(a=='dare'){S.dares[v]=!S.dares[v];b.setAttribute('aria-pressed',S.dares[v])}
 else if(a=='ex')examine(+v);
 else if(a=='close')dlg.close();
 else if(a=='play')play(b);
 else if(a=='bd'){const n=S.board[v]=((S.board[v]||0)+1)%3;b.dataset.s=n;b.querySelector('b').textContent=LAB[n]}
 else if(a=='vote'){S.vote=v;S.step='count';render(1)}});
root.addEventListener('submit',ev=>{ev.preventDefault();const val=root.querySelector('#mg-q').value.toLowerCase().replace(/[^a-z0-9]/g,'');
 const next={pass:['1979','secret'],secret:['encore','clues'],clues:['lastcall','vote']}[S.step];
 if(val==next[0]){S.step=next[1];render(1)}else root.querySelector('#mg-e').textContent='That doesn’t match. Check the hint and try again.'});
render();
}

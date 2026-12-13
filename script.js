
const TO="innovate360fmp@gmail.com";
const API=""; // set to "/api/register" when app.py is hosting the site
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
$('nav').innerHTML='home:Home,about:About Innovate 360,games:The Games,season:Season 1,rules:Rules & Regulations,participate:How to Participate,awards:Awards,faq:FAQ,register:Register,contact:Contact'.split(',').map(x=>{let[a,b]=x.split(':');return`<a href="#${a}">${b}</a>`}).join('');
$('#menu').onclick=()=>$('nav').classList.toggle('open');$('nav').onclick=()=>$('nav').classList.remove('open');
$('#tape').innerHTML='ROBOT SUMO ● ROBO SOCCER ● FUTURE MAKERS ● SEASON 1 ● '.repeat(6);
$('#steps').innerHTML=['Register','Get verified','Onboard your team','Attend the seminar','Watch demonstrations','Orientation','Get your fixtures','Qualifiers','Semi-finals, if needed','Finals','Awards'].map((s,i)=>`<div class="card"><div class="num">${i+1}</div><h3>${s}</h3></div>`).join('');
$('#qa').innerHTML=[['Do students need robots or experience?','No. We provide robots, demonstrations and training.'],['Will students build or program robots?','Not in Season 1. Robots are remote-controlled. Building and autonomous categories are future plans.'],['Can we enter both games?','Yes, subject to final team and allocation arrangements.'],['When is the competition?','Date to be announced.'],['Is it annual?','Yes, we intend it to be an annual competition.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
// field syntax: label|type or options ; ? = optional
const G='Robot Sumo/Robo Soccer/Both',YN='Yes/No';
const F={school:['School',50000,5,{School:['Full school name','School type|Public/Private/Government/Other','School address','State','Local Government Area','School email|email','School phone|tel','Website?','Social media account?'],Representative:['Principal or head teacher','Coordinating teacher','Coordinator position','Coordinator phone|tel','Coordinator email|email','Alternative number|tel'],Team:['Team name','Team captain','Team supervisor'],Competition:['Competition|'+G],Engagement:['Robotics or STEM club?|'+YN,'Competed before?|'+YN,'Want an introductory seminar?|'+YN,'Interested in hosting?|'+YN,'Preferred engagement period?'],Authorization:['Authorised representative']},['The school approves this entry','We will supervise the students']],
team:['Independent team',55000,3,{Team:['Team name','Captain full name','Team phone|tel','Team email|email','State','Local Government Area'],Competition:['Competition|'+G],Background:['Done robotics before?|'+YN,'Competition experience?|'+YN,'Why do you want to take part?|area','Interested in future robot building?|'+YN]},['All participant information is correct']],
volunteer:['Volunteer',0,0,{Volunteer:['Full name','Phone|tel','Email|email','State and location','Education or profession','Skills and experience|area','Preferred role|Technical support/Robotics demonstration/School outreach/Event coordination/Media and photography/Student engagement/Logistics/Public relations','Previous volunteering?|area','Why volunteer?|area','Availability']},[]],
sponsor:['Sponsorship',0,0,{Enquiry:['Organisation or name','Contact person','Phone|tel','Email|email','Support type|Funding/Equipment/Technical support/Logistics/Training resources/Other','Message|area']},[]]};
let type='school',count=1;
function field(d,p=''){let[l,t='text']=d.split('|'),opt=l.endsWith('?')&&!t.includes('/');if(d.startsWith('Website')||d.startsWith('Social')||d.startsWith('Preferred engagement'))l=l.slice(0,-1);else opt=false;
const a=`name="${p+l}" ${opt?'':'required'}`;return`<label>${l}${opt?' (optional)':''}${t=='area'?`<textarea ${a}></textarea>`:t.includes('/')?`<select ${a}><option value="">Choose</option>${t.split('/').map(o=>`<option>${o}</option>`).join('')}</select>`:`<input type="${t}" ${a}>`}</label>`}
const set=(t,h)=>`<fieldset><legend>${t}</legend>${h}</fieldset>`;
function member(){const p=`Student ${count} `,x=type=='school'?['Full name','Age|number','Class or grade']:['Full name','Age|number','Parent or guardian name','Parent or guardian phone|tel'];
let h=x.map(d=>field(d,p)).join('').replace('type="number"','type="number" min="10" max="15"');if(type=='team')h+=`<label>Phone (optional)<input type="tel" name="${p}phone"></label><label>Email (optional)<input type="email" name="${p}email"></label>`;return set('Student '+count,h)}
function show(t){type=t;count=1;const[n,fee,max,s,ag]=F[t];$('#done').hidden=true;const f=$('#form');f.hidden=false;
f.innerHTML=Object.entries(s).map(([k,v])=>set(k,v.map(d=>field(d)).join(''))).join('')+(max?`<div id="members">${member()}</div><div class="row"><button type="button" class="btn s" id="add">Add student</button><button type="button" class="btn w" id="del">Remove last</button></div>`:'')+set('Consent',[...ag,...(max?['I agree to the competition and safety rules','Parents or guardians consent to participation and media use']:[]),'I agree to the privacy terms'].map(a=>`<label class="chk"><input type="checkbox" required>${a}</label>`).join(''))+(fee?`<h3>Registration fee: ₦${fee.toLocaleString()}</h3>`:'')+`<button class="btn">${fee?'Submit registration':'Prepare my message'}</button><p id="err" role="alert"></p>`;
if(max){$('#add').onclick=()=>{if(count<max){count++;$('#members').insertAdjacentHTML('beforeend',member());sync()}};$('#del').onclick=()=>{if(count>1){$('#members').lastChild.remove();count--;sync()}};const sync=()=>{$('#add').disabled=count==max;$('#add').textContent=count==max?`Team full (${max})`:`Add student (${count} of ${max})`};sync()}
$$('.tabs button[data-k]').forEach(b=>b.setAttribute('aria-selected',b.dataset.k==t))}
$('#register .tabs').innerHTML=Object.entries(F).map(([k,v])=>`<button class="btn w" role="tab" data-k="${k}">${v[0]}</button>`).join('');
$$('.tabs button[data-k]').forEach(b=>b.onclick=()=>{show(b.dataset.k);history.replaceState(null,'','#register-'+b.dataset.k)});$$('[data-t]').forEach(a=>a.href='#register-'+a.dataset.t);
$('#form').onsubmit=async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target)),[n,fee]=F[type];
let ref=`I360-${type.slice(0,3).toUpperCase()}-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random()*90+10)}`;
if(!fee){compose(data,ref);return}
const full=`Innovate 360 ${n}\nReference: ${ref}\n`+Object.entries(data).map(([k,v])=>`${k}: ${v}`).join('\n');
const btn=e.target.querySelector('button.btn:not([type])'),label=btn.textContent;btn.disabled=true;btn.textContent='Sending…';let sent=false,why='';
try{const r=await fetch(API||'https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(API?{type,data}:{_subject:`Innovate 360 ${n}: ${ref}`,_template:'table',Reference:ref,...data})}),j=await r.json();
if(API&&!r.ok){$('#err').textContent=j.error;btn.disabled=false;btn.textContent=label;return}
if(API){ref=j.reference;sent=j.emailed}else{sent=r.ok&&String(j.success)=='true';why=j.message||''}}catch(x){}
btn.disabled=false;btn.textContent=label;
const msg=sent?`Innovate 360 ${n}\nReference: ${ref}\n`+Object.entries(data).slice(0,4).map(([k,v])=>`${k}: ${v}`).join('\n'):full.replace(/Reference: .*/,'Reference: '+ref);
e.target.hidden=true;const d=$('#done');d.hidden=false;d.innerHTML=`<h3>${sent?'Details sent':'One more step: send your details'}</h3><p>Reference: <b>${ref}</b></p><p>${sent?'Continue on WhatsApp for questions or payment evidence.':'Automatic email did not go through'+(why?' ('+why.replace(/</g,'')+')':'')+'. Send your details by WhatsApp or email below.'}${fee?` Fee: ₦${fee.toLocaleString()}. Payment is not yet confirmed.`:''}</p><br><div class="row"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/2349044827247?text=${encodeURIComponent(msg)}">Continue to WhatsApp</a>${sent?'':`<a class="btn s" href="mailto:${TO}?subject=${ref}&body=${encodeURIComponent(msg)}">Email my details</a>`}</div>`;d.scrollIntoView()};
function compose(x,ref){const v=type=='volunteer',who=v?x['Full name']:x['Contact person'];
const text=v?`Dear Innovate 360 Team,

My name is ${who}, and I would like to volunteer for the Innovate 360 Robotics Games, Season 1, in the role of ${x['Preferred role']}.

Location: ${x['State and location']}
Background: ${x['Education or profession']}
Skills and experience: ${x['Skills and experience']}
Previous volunteering: ${x['Previous volunteering?']}
Why I want to volunteer: ${x['Why volunteer?']}
Availability: ${x['Availability']}

Phone: ${x['Phone']}
Email: ${x['Email']}

Kind regards,
${who}`:`Dear Innovate 360 Team,

On behalf of ${x['Organisation or name']}, I am writing to express our interest in supporting the Innovate 360 Robotics Games, Season 1.

Type of support: ${x['Support type']}
Message: ${x['Message']}

Please share the sponsorship details and next steps.

Phone: ${x['Phone']}
Email: ${x['Email']}

Kind regards,
${who}`;
$('#form').hidden=true;const d=$('#done');d.hidden=false;d.innerHTML=`<h3>Your message</h3><textarea id="msg" aria-label="Your message"></textarea><div class="row"><button class="btn" id="mail">Send to organisers</button><button class="btn s" id="wa">Send on WhatsApp</button></div><p id="st" role="status"></p>`;
$('#msg').value=text;d.scrollIntoView();
$('#wa').onclick=()=>open('https://wa.me/2349044827247?text='+encodeURIComponent($('#msg').value),'_blank');
$('#mail').onclick=async()=>{const b=$('#mail');b.disabled=true;$('#st').textContent='Sending…';try{const r=await fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:`Innovate 360 ${F[type][0]}: ${ref}`,message:$('#msg').value})}),j=await r.json();if(String(j.success)!='true')throw 0;$('#st').textContent='Sent. Thank you!'}catch(e){b.disabled=false;$('#st').innerHTML=`Not sent. <a href="mailto:${TO}?subject=${ref}&body=${encodeURIComponent($('#msg').value)}">Open your email app instead</a>`}}}
show('school');

// sound: recorded welcome over music; the music rises when the voice ends
const voice=new Audio('welcome.mp3'),music=new Audio('music.wav');music.loop=true;
let muted=false,done=false,ac,gain;
function level(v,t){if(gain){const g=gain.gain,n=ac.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(v,n+t)}else music.volume=v}
function start(){if(done||muted)return;
if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();try{gain=ac.createGain();ac.createMediaElementSource(music).connect(gain).connect(ac.destination);gain.gain.value=.16}catch(e){gain=null}}
ac.resume();if(!gain)music.volume=.16;Promise.all([voice.play(),music.play()]).then(()=>done=true).catch(()=>{voice.pause();music.pause()})}
voice.onended=()=>level(.65,2.5);
start();addEventListener('click',e=>{if(!e.target.closest('#snd'))start()});
$('#snd').onclick=()=>{if(!done&&!muted){start();return}muted=!muted;$('#snd').classList.toggle('off',muted);$('#snd').setAttribute('aria-label',muted?'Turn sound on':'Mute sound');if(muted){voice.pause();music.pause()}else if(!done)start();else{ac.resume();music.play();if(!voice.ended)voice.play()}};
document.addEventListener('visibilitychange',()=>{if(!done||muted)return;if(document.hidden){voice.pause();music.pause()}else{music.play();if(!voice.ended)voice.play()}});
function beep(f,t=.12){if(muted||!done)return;ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+t)}

// arena
const cv=$('#arena canvas'),c=cv.getContext('2d'),img=u=>Object.assign(new Image(),{src:u}),A=img('bot_play.png'),B=img('bot2_play.png'),O=img('ball.png');
let mode='soccer',a,b,o,score=[0,0],note='',fav=1,out=null,fall=0,over=false,wait=0,spin=0,clock=0,seen=false,held=false;
function reset(){const g=mode=='sumo'?110:220;a={x:400-g,y:270,vx:0,vy:0,i:A};b={x:400+g,y:270,vx:0,vy:0,i:B};out=null;fall=0;clock=0;fav=Math.random()<.5?-1:1;o={x:400,y:270,vx:Math.random()*4-2,vy:Math.random()*4-2};note=''}
function setMode(m){mode=m;score=[0,0];wait=0;over=false;reset();$$('[data-g]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.g==m))}
$$('[data-g]').forEach(x=>x.onclick=()=>{held=true;setMode(x.dataset.g)});
function drive(p,x,y,sp){const d=Math.hypot(x-p.x,y-p.y)||1;p.vx+=((x-p.x)/d*sp-p.vx)*.08;p.vy+=((y-p.y)/d*sp-p.vy)*.08;p.x+=p.vx;p.y+=p.vy}
function end(k){const n=['LEFT','RIGHT'][k];over=++score[k]>=2;note=over?n+' ROBOT WINS THE MATCH!':mode=='soccer'?'GOAL!':n+' ROBOT WINS THE ROUND';wait=over?200:110;beep(880,.5);if(over)setTimeout(()=>beep(1175,.6),250)}
function step(){clock++;if(wait){if(out&&fall<1){fall=Math.min(1,fall+.025);const d=Math.hypot(out.x-400,out.y-270)||1;out.x+=(out.x-400)/d*3*(1-fall);out.y+=(out.y-270)/d*3*(1-fall)}
if(!--wait){if(over)setMode(held?mode:mode=='soccer'?'sumo':'soccer');else reset()}return}
if(mode=='soccer'){[[a,760],[b,40]].forEach(([p,g],k)=>{const dx=o.x-g,dy=o.y-270,d=Math.hypot(dx,dy),behind=(p.x-o.x)*(g-o.x)<0;drive(p,behind?o.x:o.x+dx/d*70,behind?o.y:o.y+dy/d*70+(behind?0:k?50:-50),2.6+Math.sin(clock/70+k*3));
const ex=o.x-p.x,ey=o.y-p.y,e=Math.hypot(ex,ey)||1;if(e<62){o.x=p.x+ex/e*62;o.y=p.y+ey/e*62;o.vx=ex/e*6+Math.random()*2-1;o.vy=ey/e*6+Math.random()*2-1;beep(150)}});
o.x+=o.vx;o.y+=o.vy;o.vx*=.985;o.vy*=.985;spin+=o.vx/24;if(o.y<80||o.y>460){o.vy*=-1;o.y=Math.min(460,Math.max(80,o.y))}
if(o.x<55||o.x>745){if(Math.abs(o.y-270)<90){end(o.x<400?1:0)}else{o.vx*=-1;o.x=o.x<400?55:745}}
if(clock%240==0){o.vx+=Math.random()*10-5;o.vy+=Math.random()*10-5}}
else{drive(a,b.x,b.y,2.4);drive(b,a.x,a.y,2.4);const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;if(d<115){const push=fav*Math.min(2.6,clock/170)+Math.sin(clock/23)*2.2,q=(115-d)/2,nx=dx/d,ny=dy/d,side=Math.sin(clock/41)*1.6;a.x+=nx*(push-q)-ny*side;a.y+=ny*(push-q)+nx*side;b.x+=nx*(push+q)-ny*side;b.y+=ny*(push+q)+nx*side;if(clock%9==0)beep(90,.08)}
const loser=[a,b].findIndex(p=>Math.hypot(p.x-400,p.y-270)>215);if(loser>=0){out=loser?b:a;end(1-loser)}}}
function draw(){const s=mode=='soccer';c.fillStyle=s?'#11935a':'#06155c';c.fillRect(0,0,800,500);c.strokeStyle='#fff';c.lineWidth=4;
if(s){c.strokeRect(40,60,720,420);c.beginPath();c.moveTo(400,60);c.lineTo(400,480);c.stroke();c.beginPath();c.arc(400,270,70,0,7);c.stroke();c.strokeRect(10,180,30,180);c.strokeRect(760,180,30,180)}else{c.fillStyle='#15171f';c.lineWidth=14;c.beginPath();c.arc(400,270,215,0,7);c.fill();c.stroke()}
[a,b].sort((p,q)=>p.y-q.y).forEach(p=>{c.fillStyle='#0005';c.beginPath();c.ellipse(p.x,p.y+48,52,14,0,0,7);c.fill();c.save();c.translate(p.x,p.y+Math.sin(clock/5+p.x/50)*2);c.rotate(p.vx*.035);if(p==out){c.translate(0,fall*55);c.rotate((p.x<400?-1:1)*fall*1.7);c.scale(1-fall*.4,1-fall*.4);c.globalAlpha=1-fall*.25}const h=140,w=h*(p.i.width/p.i.height||1);if(p.i.width)c.drawImage(p.i,-w/2,-h*.65,w,h);c.restore()});
if(s&&O.width){c.save();c.translate(o.x,o.y+20);c.rotate(spin);c.drawImage(O,-22,-22,44,44);c.restore()}
c.fillStyle='#fff';c.textAlign='center';c.font='800 34px Sora,sans-serif';c.fillText(score.join('  :  '),400,40);if(note){c.fillStyle='#ffb800';c.font='800 56px Sora,sans-serif';c.strokeStyle='#06155c';c.lineWidth=8;c.strokeText(note,400,270,740);c.fillText(note,400,270,740)}}
reset();const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(cv);
(function loop(){if(seen){if(!calm)step();draw()}requestAnimationFrame(loop)})();

const Q=[[/fee|cost|price|much|pay/,'School teams pay ₦50,000 and independent teams ₦55,000. Your place is confirmed only after payment is verified.'],[/age|old/,'Participants must be 10 to 15 years old.'],[/date|when/,'The date is to be announced.'],[/size|how many|member/,'A school team has up to 5 students. An independent team has up to 3.'],[/robot|own|build|experience/,'No. We provide remote-controlled robots and training.'],[/sumo/,'Robot Sumo: push your opponent out of the 4 ft ring.'],[/soccer|football/,'Robo Soccer: score more goals on a 12 ft by 8 ft field.'],[/regist|join|sign/,'Tap Register and choose School or Independent team.'],[/sponsor|volunteer|partner/,'Open Register and choose Volunteer or Sponsorship.']];
function say(q,aloud){const found=Q.find(x=>x[0].test(q.toLowerCase())),ans=found?found[1]:'I am not sure. Please ask us on WhatsApp: 09044827247.';
[[q,'me'],[ans,'']].forEach(([t,c])=>{const p=document.createElement('p');p.textContent=t;p.className=c;$('#log').append(p)});$('#log').scrollTop=1e6;
if(aloud&&!muted&&window.speechSynthesis){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(ans))}}
$$('.chips button').forEach(b=>b.onclick=()=>say(b.textContent));
$('#ask').onsubmit=e=>{e.preventDefault();const i=e.target.querySelector('input');if(i.value.trim())say(i.value.trim());i.value=''};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR)$('#mic').hidden=true;else $('#mic').onclick=()=>{const rec=new SR();rec.lang='en-NG';$('#mic').classList.add('on');voice.pause();level(.05,.2);rec.onresult=e=>say(e.results[0][0].transcript,true);rec.onerror=()=>$('#ask input').placeholder='Mic unavailable. Type your question';rec.onend=()=>{$('#mic').classList.remove('on');level(.65,1)};rec.start()};
function route(){const h=location.hash,m=h.match(/^#register(?:-(\w+))?$/);document.body.classList.toggle('reg',!!m);
if(m){const t=F[m[1]]?m[1]:type;if(t!=type||!$('#done').hidden)show(t);scrollTo({top:0,behavior:'instant'})}else{const el=h&&document.getElementById(h.slice(1));el&&el.scrollIntoView()}}
addEventListener('hashchange',route);route();

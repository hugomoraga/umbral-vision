var Eo=Object.defineProperty;var wo=(e,t,n)=>t in e?Eo(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var ke=(e,t,n)=>wo(e,typeof t!="symbol"?t+"":t,n);function nn(e,t,n=parseFloat){let a=document.getElementById(e);if(!a)return t;let i=n(a.value);return isNaN(i)?t:i}function ht(e,t=.1){return Math.random()<t?(Math.random()-.5)*2:0}function la(e,t,n,a=.1,i=10){return Math.sin((e+t)*.1+n*a)*i}function ca(e,t,n=1){return Math.sin(e*.05+t*.1)*n*20}function Sn(e,t,n,a=.01){let i=Math.sin(e*a+n)*.5,r=Math.cos(t*a+n*.7)*.5;return(i+r)*50}var ua={sync:{mode:"grid",bpm:"auto",fallbackBpm:128,minBpm:80,maxBpm:180,visualLatencyMs:28},kick:{rangeHz:[35,120],refractoryMs:180,threshold:1.55,minFlux:.006,sensitivity:1,depth:.7,decaySec:1.5,spring:18,damping:4.5,cameraDolly:.03,bloomPulse:.18},bassBody:{attackMs:80,releaseMs:800,scale:.05},midFlow:{attackMs:120,releaseMs:600,twist:.22,waveSpeed:.8,waveAmp:.12},highShimmer:{attackMs:15,releaseMs:180,porosity:.5,microDisplace:.012},volume:{exposure:.2,bloom:.15},dynamics:{autoGain:.6,floor:.04},agc:{autoGain:.6,floor:.03,decay:.996,onsetThreshold:1.6,onsetMinFlux:.0015,refractoryMs:140},feedback:{amount:.25,decay:.92,zoom:.5,rotation:.3,warp:.5,bassZoom:.35,midRotation:.4,kickDecay:.035,highWarp:.25},effects:{fluidFields:{kick:1,body:.7,mid:.9,high:1},organicStructures:{kick:1,body:.8,mid:1,high:1},mathematicalForms:{kick:1,body:.5,mid:.8,high:.8},temporalVeil:{kick:1,body:.6,mid:.9,high:.8}}},mi="umbral-vision:audio-map",st=ma(ua),qt=di();function ma(e){return JSON.parse(JSON.stringify(e))}function Pt(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function an(e,t){if(!Pt(t))return e;for(let[n,a]of Object.entries(t))Pt(a)&&Pt(e[n])?an(e[n],a):a!==void 0&&(e[n]=Array.isArray(a)?a.slice():a);return e}function di(){try{if(typeof localStorage>"u")return{};let e=localStorage.getItem(mi),t=e?JSON.parse(e):{};return Pt(t)?t:{}}catch{return{}}}function fi(){try{if(typeof localStorage>"u")return;localStorage.setItem(mi,JSON.stringify(qt))}catch{}}function da(){return st=ma(ua),an(st,qt),st}da();async function Mo(e=null){let t=null;if(typeof window<"u"&&typeof window.fetch=="function")try{let a=e||new URL("./audio-map.json",import.meta.url).href,i=await window.fetch(a,{cache:"no-cache"});i.ok&&(t=await i.json())}catch{}let n=typeof window<"u"?window.UV_AUDIO_MAP:null;return qt=di(),st=ma(ua),Pt(t)&&an(st,t),Pt(n)&&an(st,n),an(st,qt),st}function ee(){return st}function $t(e,t){let n=String(e).split("."),a=qt;for(let i=0;i<n.length-1;i++){let r=n[i];Pt(a[r])||(a[r]={}),a=a[r]}return a[n[n.length-1]]=t,fi(),da()}function hi(){return qt={},fi(),da()}typeof window<"u"&&typeof window.fetch=="function"&&Mo();var $e=null,ye=null,rn=null,Tn=null,je=null,We=null,nt=null,ln=0,cn=!1,kn=2048,Ao=.35,So=.045,To=.22,fa=.012,ha=.09,Fo=.035,Ro=.16,Fn=30,ya=32,_e={bass:[20,160],mid:[160,2e3],high:[2e3,12e3]},C={enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,flux:0,bassBody:0,midFlow:0,highShimmer:0,bassFast:0,midFast:0,highFast:0,bassSlow:0,midSlow:0,highSlow:0,waveRms:0,transient:0,bassOnset:!1,midOnset:!1,highOnset:!1,kick:0,kickFlash:0,kickTrigger:!1,kickStrength:0,kickOnset:!1,kickInterval:0,kickFlux:0,kickEnergy:0,bpm:0,beatPhase:0,tempoConfidence:0,syncMode:"grid"},Rn=.12,Xt={bass:.12,mid:.12,high:.12},on={bass:.001,mid:.001,high:.001},fe=0,xa=new Float32Array(Fn),Cn=0,kt=0,Wt=0,Ea=-10,wa=new Float32Array(ya),Pn=0,Lt=0,pt=-10,sn={bass:-10,mid:-10,high:-10},Ma=0,Aa=0,Ln=-10,Kt=0,Yt=0,_t=[],It=0,Ta=0,gt=0,vt=[],Sa=null;function pa(e,t,n){let a=Math.max(0,Math.floor(t)),i=Math.min(e.length,Math.max(a+1,Math.ceil(n))),r=0;for(let o=a;o<i;o++)r+=e[o];return r/(i-a)/255}function Co(e,t=44100,n=kn){if(!e||e.length===0)return{bass:0,mid:0,high:0,rms:0};let a=e.length,i=t/n,r=l=>l/i,o=0;for(let l=0;l<a;l++){let u=e[l]/255;o+=u*u}let s=Math.min(1,Math.sqrt(o/a)*1.6),c={bass:[r(_e.bass[0]),r(_e.bass[1])],mid:[r(_e.mid[0]),r(_e.mid[1])],high:[r(_e.high[0]),r(_e.high[1])]};return{bass:pa(e,c.bass[0],c.bass[1]),mid:pa(e,c.mid[0],c.mid[1]),high:pa(e,c.high[0],c.high[1]),rms:s}}function Po(e){if(!e.length)return 0;let t=e.slice().sort((a,i)=>a-i),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2}function ko(e,t){return e.length?e.reduce((n,a)=>n+Math.abs(a-t),0)/e.length:0}function Le(e,t,n,a=So,i=To){let r=t>e?a:i,o=1-Math.exp(-Math.max(0,n)/Math.max(.001,r));return e+(t-e)*o}function jt(e,t){let n=Number(e);return Number.isFinite(n)&&n>0?n/1e3/3:t}function lt(e,t,n){return Math.min(n,Math.max(t,e))}function Lo(e,t,n){let a=Math.pow(.996,Math.max(0,t)*60);Rn=Math.max(e,Rn*a);let i=lt(Number(n.dynamics?.autoGain??.6),0,1),r=Math.max(.01,Number(n.dynamics?.floor??.04));return Math.max(Rn*(1-i*.35),r)}function ga(e,t,n,a){let i=Number(a.agc?.decay??.996),r=Math.pow(i,Math.max(0,n)*60);Xt[e]=Math.max(t,Xt[e]*r);let o=lt(Number(a.agc?.autoGain??a.dynamics?.autoGain??.6),0,1),s=Math.max(.008,Number(a.agc?.floor??a.dynamics?.floor??.03));return Math.max(Xt[e]*(1-o*.35),s)}function _n(){C.enabled=!1;for(let e of Object.keys(C))e==="syncMode"?C[e]="grid":e==="kickTrigger"||e==="kickOnset"||e==="enabled"||e.endsWith("Onset")?C[e]=!1:C[e]=0;Rn=.12,Xt.bass=.12,Xt.mid=.12,Xt.high=.12,on.bass=.001,on.mid=.001,on.high=.001,ln=0,We&&We.fill(128),fe=0,Cn=0,kt=0,xa.fill(0),Wt=0,Ea=-10,Pn=0,Lt=0,wa.fill(0),pt=-10,sn.bass=-10,sn.mid=-10,sn.high=-10,Ma=0,Aa=0,Ln=-10,Kt=0,Yt=0,_t.length=0,It=0,Ta=0,gt=0,vt=[],Sa=null,nt&&nt.fill(0)}function _o(e,t){let n=ee(),a=Number(n.sync?.minBpm??80),i=Number(n.sync?.maxBpm??180),r=60/i,o=60/a;if(t<r||t>o)return;_t.push(t),_t.length>8&&_t.shift();let s=Po(_t);It=s>0?lt(60/s,a,i):0;let c=s>0?ko(_t,s)/s:1,l=lt(_t.length/4,0,1);Ta=lt((1-c*7)*l,0,1)}function va(e){let t=e.sync?.bpm;return typeof t=="number"&&Number.isFinite(t)?lt(t,Number(e.sync?.minBpm??80),Number(e.sync?.maxBpm??180)):It||Number(e.sync?.fallbackBpm??128)}function ba(e,t,n){let a=Math.max(0,Number(n.sync?.visualLatencyMs??28))/1e3;vt.push({at:t+a,strength:lt(e,0,1)}),vt.length>8&&vt.shift()}function Io(e,t){Ln=t,Kt=e,Yt=1,C.kick=e,C.kickFlash=1,C.kickTrigger=!0,C.kickStrength=e}function Bo(e){if(!vt.length)return;let t=[];if(vt=vt.filter(n=>n.at<=e?(t.push(n),!1):!0),t.length){let n=t.reduce((a,i)=>i.strength>a.strength?i:a);Io(n.strength,e)}}function No(e){let t=ee(),n=ye.context?.sampleRate||44100,a=ye.fftSize||kn,i=Co(je,n,a);C.syncMode=t.sync?.mode||"grid",C.kickTrigger=!1,C.kickOnset=!1,C.syncMode!==Sa&&(vt=[],gt=0,Sa=C.syncMode);let r=je.length,o=n/a,s=(_,K)=>[Math.max(1,Math.floor(_/o)),Math.min(r-1,Math.ceil(K/o))],c=s(_e.bass[0],_e.bass[1]),l=s(_e.mid[0],_e.mid[1]),u=s(_e.high[0],_e.high[1]),f=ga("bass",i.bass,e,t),m=ga("mid",i.mid,e,t),h=ga("high",i.high,e,t),d=Lo(Math.max(i.bass,i.mid,i.high),e,t),g=(_,K)=>Math.min(1.5,_/K*.7+_/d*.3),x=g(i.bass,f),v=g(i.mid,m),E=g(i.high,h);C.rms=Le(C.rms,Math.min(1.5,i.rms*2.6),e,Fo,Ro),C.bass=Le(C.bass,x,e),C.mid=Le(C.mid,v,e),C.high=Le(C.high,E,e),C.bassFast=Le(C.bassFast,x,e,fa,ha),C.midFast=Le(C.midFast,v,e,fa,ha),C.highFast=Le(C.highFast,E,e,fa,ha),C.bassBody=Le(C.bassBody,x,e,jt(t.bassBody?.attackMs,.06),jt(t.bassBody?.releaseMs,.6)),C.midFlow=Le(C.midFlow,v,e,jt(t.midFlow?.attackMs,.08),jt(t.midFlow?.releaseMs,.5)),C.highShimmer=Le(C.highShimmer,E,e,jt(t.highShimmer?.attackMs,.02),jt(t.highShimmer?.releaseMs,.18)),C.bassSlow=C.bassBody,C.midSlow=C.midFlow,C.highSlow=C.highShimmer;let p=0,y=0;if(We&&We.length){let _=0;for(let K=0;K<We.length;K++){let pe=(We[K]-128)/128;_+=pe*pe;let P=Math.abs(pe);P>y&&(y=P)}p=Math.sqrt(_/We.length)}let A=Math.max(0,p-ln);ln=p,C.waveRms=Le(C.waveRms,Math.min(1,p*3.5),e,.02,.12),C.transient=Le(C.transient,Math.min(1,A*18+y*.08),e,.01,.1),C.energy=C.bass*.55+C.mid*.3+C.high*.15,C.level=Math.min(1,C.rms*1.15+C.energy*.22);let w=0,M=0,S=0,R=0,L=0,O=0,V=Number(t.kick?.rangeHz?.[0]??35),W=Number(t.kick?.rangeHz?.[1]??120),q=Math.max(1,Math.floor(V/o)),N=Math.min(r-1,Math.ceil(W/o));if(nt&&nt.length===r)for(let _=0;_<r;_++){let K=je[_]-nt[_];K>0&&(w+=K,_>=q&&_<=N&&(M+=K),_>=c[0]&&_<=c[1]?R+=K:_>=l[0]&&_<=l[1]?L+=K:_>=u[0]&&_<=u[1]&&(O+=K)),nt[_]=je[_]}else{nt=new Float32Array(r);for(let _=0;_<r;_++)nt[_]=je[_]}let I=Math.max(1.25,Number(t.agc?.onsetThreshold??1.6)),k=Math.max(5e-4,Number(t.agc?.onsetMinFlux??.0015)),U=Math.max(.06,Number(t.agc?.refractoryMs??140)/1e3),Y={bass:R/Math.max(1,c[1]-c[0]+1)/255*5.5,mid:L/Math.max(1,l[1]-l[0]+1)/255*4.2,high:O/Math.max(1,u[1]-u[0]+1)/255*4.8};for(let _ of["bass","mid","high"]){let K=Y[_],pe=on[_],P=K>pe*I&&K>k&&fe-sn[_]>U;C[`${_}Onset`]=P,P&&(sn[_]=fe),on[_]=pe*.92+K*.08}for(let _=q;_<=N;_++)S+=je[_];S=S/Math.max(1,N-q+1)/255;let ae=S-Aa;Aa=S,w=w/r/255*3.2,M=M/Math.max(1,N-q+1)/255*6.5,xa[Cn]=w,Cn=(Cn+1)%Fn,kt<Fn&&kt++;let ie=0;for(let _=0;_<kt;_++)ie+=xa[_];ie=kt>0?ie/kt:0,Wt*=Math.exp(-e/.14),Wt<.001&&(Wt=0),kt===Fn&&w>ie*1.55&&w>.012&&fe-Ea>.12&&(Wt=1,Ea=fe),C.beat=Wt,wa[Pn]=M,Pn=(Pn+1)%ya,Lt<ya&&Lt++;let te=0;for(let _=0;_<Lt;_++)te+=wa[_];te=Lt>0?te/Lt:0;let Z=Math.max(1.05,Number(t.kick?.threshold??1.55)),ue=Math.max(.001,Number(t.kick?.minFlux??.006)),me=It>0?60/va(t):0,de=Math.max(Math.max(.05,Number(t.kick?.refractoryMs??180)/1e3),me*.85),it=lt(Number(t.kick?.sensitivity??1),.2,4);if(Lt>=6&&M>te*Z/it&&M>ue&&S>.04&&ae>.025&&fe-pt>de){let _=lt(.35+M/Math.max(.001,te*Z)*.45+S*.5,.35,1),K=fe-pt;if(pt>=0){let pe=60/Number(t.sync?.maxBpm??180),P=60/Number(t.sync?.minBpm??80),T=K;for(;T>0&&T<pe;)T*=2;for(;T>P;)T/=2;K=T,C.kickInterval=K,_o(fe,K)}C.kickOnset=!0,pt=fe,Ma=_,(t.sync?.mode==="kick"||t.sync?.mode==="grid"&&!It)&&ba(_,fe,t)}if(t.sync?.mode==="grid"&&(It>0||typeof t.sync?.bpm=="number")){let _=60/va(t);(!gt||gt<fe-_*2)&&(gt=(pt>=0?pt:fe)+_);let K=0;for(;fe>=gt&&K<2;){let pe=fe-pt,P=pe<_*1.45?Math.max(.4,Ma*(1-pe/(_*2))):.35;ba(P,gt,t),gt+=_,K++}}let xe=Math.max(.15,Number(t.kick?.decaySec??1.5));Kt*=Math.exp(-e/xe),Kt<.001&&(Kt=0),Yt*=Math.exp(-e/.18),Yt<.001&&(Yt=0),Bo(fe),C.kick=Kt,C.kickFlash=Yt,C.kickFlux=M,C.kickEnergy=S;let Rt=va(t);C.bpm=It>0||typeof t.sync?.bpm=="number"?Math.round(Rt*10)/10:0,C.tempoConfidence=typeof t.sync?.bpm=="number"?1:Ta,C.beatPhase=C.bpm>0&&Ln>=0?(fe-Ln)/(60/C.bpm)%1:0,C.flux=w,C.enabled=!0,fe+=e}async function pi(){if(cn)return!0;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("getUserMedia no est\xE1 disponible en este navegador");let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(Tn=e,!$e||$e.state==="closed"){let t=window.AudioContext||window.webkitAudioContext;$e=new t}return $e.state==="suspended"&&await $e.resume(),ye=$e.createAnalyser(),ye.fftSize=kn,ye.smoothingTimeConstant=Ao,je=new Uint8Array(ye.frequencyBinCount),We=new Uint8Array(ye.fftSize||kn),nt=null,ln=0,rn=$e.createMediaStreamSource(e),rn.connect(ye),cn=!0,_n(),!0}function In(e=1/60){if(!cn||!ye||!je){C.enabled&&_n();return}try{ye.getByteFrequencyData(je),We&&typeof ye.getByteTimeDomainData=="function"&&ye.getByteTimeDomainData(We),No(Math.min(.1,Math.max(.001,e)))}catch{_n()}}async function gi(){if(cn=!1,rn){try{rn.disconnect()}catch{}rn=null}if(ye){try{ye.disconnect()}catch{}ye=null}if(Tn){try{Tn.getTracks().forEach(e=>e.stop())}catch{}Tn=null}if($e&&$e.state!=="closed")try{await $e.close()}catch{}$e=null,je=null,We=null,nt=null,ln=0,_n()}function ne(){return{enabled:cn,level:C.level,kick:C.kick,bpm:C.bpm,mode:C.syncMode}}function Ie(){return C}function vi(){return je}var ct={tunnel:e=>{let t=0;return{draw:()=>{let{enabled:n,level:a}=ne(),i=nn("ellipseCount",100,parseInt),r=nn("ellipseSpacing",10),o=nn("angleIncrement",.05),s=nn("ellipseSizeFactor",1),c=o,l=s,u=1;n&&a>.01&&(c=o*(1+a*3),l=s*(1+a*2),u=1+a*4),e.strokeWeight(u),e.colorMode(e.HSB,360,100,100);let f=200,m=a*30,h=40+a*30,d=30+a*40;e.stroke((f+m)%360,h,d),e.background(0,8),e.translate(e.width/2,e.height/2);for(let g=0;g<i;g++){let x=g*r,v=t+g*.1,E=x*l;if(n&&a>.01){let p=Math.sin(v+t*2)*a*30;E+=p}e.ellipse(x*Math.cos(v),x*Math.sin(v),E,E)}t+=c}}},spiral:e=>{let t=0;return{draw:()=>{let{enabled:n,level:a}=ne();e.background(0,5),e.translate(e.width/2,e.height/2);let i=300,r=Math.min(e.width,e.height)*.45,o=n&&a>.01?1+a*1.5:1;for(let s=0;s<i;s++){let c=s/i*Math.PI*12+t*o,l=s/i*r,u=2+Math.sin(c*3+t)*1.5,f=(220+c*20+t*15)%360,m=25+a*25,h=20+a*35;e.stroke(f,m,h),e.strokeWeight(1+a*2),e.noFill(),e.ellipse(l*Math.cos(c),l*Math.sin(c),u,u)}t+=.02*o}}},mandala:e=>{let t=0,n=12,a=6,i=6,r=Math.PI*2,o=r/i,s=new Float32Array(i),c=new Float32Array(i);for(let l=0;l<i;l++)s[l]=Math.cos(o*l),c[l]=Math.sin(o*l);return{draw:l=>{let u=!!(l&&l.isLite),f=l?.variant==="flower",m=f?u?5:9:u?a:n,{enabled:h,level:d}=ne();e.background(0,8),e.push(),e.translate(e.width/2,e.height/2);let g=h&&d>.01?1+d*1.2:1;t+=(f?.01:.008)*g;let x=new Array(m);for(let v=0;v<m;v++)x[v]=f?6+v*2:8+v*3;for(let v=0;v<m;v++){let E=t*(1+v*(f?.12:.08)),p=f?26+v*30:40+v*35,y=x[v],A=r/y;e.push(),e.rotate(E);for(let w=0;w<y;w++){let M=A*w,S=Math.cos(M),R=Math.sin(M),L=p*S,O=p*R,V=(f?15:20)+Math.sin(E*2+w)*(f?7:10),W=d*15,q=(V+W)/2,N=f?(300+v*16+w*12+t*40)%360:(180+v*15+w*10+t*30)%360,I=(f?42:30)+d*20,k=(f?30:25)+d*30;e.fill(N,I,k),e.stroke(N,I+10,k+10),e.strokeWeight(.5),e.push(),e.translate(L,O),e.rotate(M),e.beginShape();for(let U=0;U<i;U++)e.vertex(q*s[U],q*c[U]);e.endShape(e.CLOSE),e.pop()}e.pop()}e.pop()}}},particles:e=>{let t=[],n=!1;return{draw:()=>{let{enabled:a,level:i}=ne();if(!n){for(let s=0;s<150;s++)t.push({x:Math.random()*e.width,y:Math.random()*e.height,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,size:Math.random()*5+2,hue:Math.random()*360});n=!0}e.background(0,12);let r=a&&i>.01?1+i*2:1;for(let o=0;o<t.length;o++){let s=t[o];s.x+=s.vx*r,s.y+=s.vy*r,(s.x<0||s.x>e.width)&&(s.vx*=-1),(s.y<0||s.y>e.height)&&(s.vy*=-1),s.x=e.constrain(s.x,0,e.width),s.y=e.constrain(s.y,0,e.height);let c=s.size*(1+i*1.5);s.hue=(s.hue+1.5*r)%360;let l=(200+s.hue*.3)%360,u=20+i*15,f=15+i*25;e.fill(l,u,f),e.noStroke(),e.ellipse(s.x,s.y,c,c);for(let m=o+1;m<t.length;m++){let h=t[m],d=e.dist(s.x,s.y,h.x,h.y);if(d<80){let g=e.map(d,0,80,60,0);e.stroke(l,u,f,g),e.strokeWeight(.5),e.line(s.x,s.y,h.x,h.y)}}}}}},waves:e=>{let t=0;return{draw:n=>{let a=n?.variant==="interference",{enabled:i,level:r}=ne();e.background(0,6);let o=i&&r>.01?r:.1;t+=.04*(1+o);let s=a?10:6,c=e.height/2;for(let l=0;l<s;l++){let u=(a?22:40)+l*(a?18:25),f=(a?.028:.015)+l*.008,m=.04+l*.015;e.beginShape(),e.noFill();let h=a?(190+l*11+t*7)%360:(35+l*8+t*5)%360,d=(a?38:25)+r*20,g=(a?30:20)+r*35;e.stroke(h,d,g),e.strokeWeight((a?1:1.5)+r*2);for(let x=0;x<e.width;x+=4){let v=c+Math.sin(x*f+t+l)*u*(1+o)+Math.cos(x*f*.7+t*1.3)*u*.4*o;a&&(v+=Math.sin(x*f*1.7-t*.8+l*1.7)*u*.45,v+=Math.sin(x*.09+t*.6)*10*r),e.vertex(x,v)}e.endShape()}}}},fractal:e=>{let t=0,n=6,a=4,i=4,r=3,o=Math.PI*2;return{draw:s=>{let{enabled:c,level:l}=ne();e.background(0,5),e.push(),e.translate(e.width/2,e.height/2);let u=!!(s&&s.isLite),f=c&&l>.01?1+l*1.5:1;t+=.008*f;let m=u?a:n,h=u?r:i,d=o/m,g=90;function x(v,E,p){if(E===0)return;let y=(190+E*12+t*20)%360,A=30+l*15,w=20+l*25;e.stroke(y,A,w),e.strokeWeight(E*1.5+l*2),e.push(),e.rotate(p),e.line(0,0,0,-v),e.translate(0,-v);for(let M=0;M<m;M++){let S=d*M+t*.4,R=v*.72*(1+l*.25);x(R,E-1,S)}e.pop()}for(let v=0;v<m;v++){let E=d*v;x(g*(1+l*.5),h,E+t)}e.pop()}}},matrix:e=>{let t="01\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F2\u30F3",n=[],a=!1,i=20;return{draw:()=>{let{enabled:r,level:o}=ne();if(!a){for(let c=0;c<50;c++)n.push({x:Math.random()*e.width,y:Math.random()*e.height,speed:Math.random()*5+2,length:Math.floor(Math.random()*20)+5});a=!0}e.background(0,20),e.colorMode(e.HSB,360,100,100);let s=r&&o>.01?1+o*1.5:1;e.textSize(i),e.textAlign(e.CENTER);for(let c of n){c.y+=c.speed*s,c.y>e.height+c.length*i&&(c.y=-c.length*i,c.x=Math.random()*e.width);for(let l=0;l<c.length;l++){let u=c.y-l*i;if(u>0&&u<e.height){let f=e.map(l,0,c.length,80,5),m=140,h=30+o*20,d=15+o*25;e.fill(m,h,d,f);let g=t[Math.floor(Math.random()*t.length)];e.text(g,c.x,u)}}}}}},glitch:e=>{let t=0,n=0;return{draw:()=>{let{enabled:a,level:i}=ne();e.background(0,5),t+=.05;let r=a&&i>.01?i:.1;n=i*30;for(let o=0;o<e.height;o+=3){let s=ht(t+o*.01,.03+i*.08),c=s*n,l=(200+s*20)%360,u=15+i*15,f=10+i*20;e.stroke(l,u,f),e.strokeWeight(.5),e.line(0+c,o,e.width+c,o)}for(let o=0;o<4;o++){let s=t+o*.6,c=e.height/2+Math.sin(s)*80,l=la(0,c,s,.15,n*.8),u=(210+o*15)%360,f=20+i*15,m=15+i*25;e.stroke(u,f,m),e.strokeWeight(1.5+i*2),e.noFill(),e.beginShape();for(let h=0;h<e.width;h+=4){let d=c+l+Math.sin(h*.015+s)*25;e.vertex(h,d)}e.endShape()}}}},melt:e=>{let t=0,n=[],a=!1;return{draw:()=>{let{enabled:i,level:r}=ne();if(!a){for(let s=0;s<200;s++)n.push({x:Math.random()*e.width,y:Math.random()*e.height*.3,vx:(Math.random()-.5)*2,vy:Math.random()*2+1,size:Math.random()*8+3,hue:Math.random()*360,melt:0});a=!0}e.background(0,20),t+=.02;let o=i&&r>.01?1+r*2:1;for(let s of n){let c=ca(s.y,t,r+.3);s.x+=s.vx*o+c*.1,s.y+=s.vy*o,s.y>e.height&&(s.y=-10,s.x=Math.random()*e.width,s.melt=0),s.melt+=.05*o;let l=s.size*(1-s.melt*.1)*(1+r);s.hue=(s.hue+2*o)%360;let u=r*20,f=ht(t+s.x*.01,.08)*u,m=ht(t+s.y*.01,.08)*u*.5,h=(220+s.hue*.2)%360,d=20+r*12,g=15+r*20;e.fill(h,d,g),e.stroke(h,d+5,g+5),e.strokeWeight(.3),e.push(),e.translate(s.x+f,s.y+m),e.rotate(s.melt*.4);let x=Math.sin(s.melt*2)*.2;e.ellipse(0,0,l*(1+x),l*(1+s.melt*.25)),e.pop()}}}},fractalGlitch:e=>{let t=0,n=0;return{draw:()=>{let{enabled:a,level:i}=ne();e.background(0,8),e.translate(e.width/2,e.height/2);let r=a&&i>.01?1+i*1.3:1;t+=.008*r,n+=.04*(1+i);let o=5,s=4,c=130,l=i*15;function u(m,h,d,g=0,x=0){if(h===0||m<8)return;let v=Math.sin(n+h*.3)>.8,E=v?ht(n+h,.15)*l:0,p=Sn(g,x,n,.012)*(v?.4:.1),y=(190+h*12+t*10)%360,A=22+i*10,w=16+i*18;e.stroke(y,A,w),e.strokeWeight(h*.7+i*1),e.push(),e.translate(g,x),e.rotate(d+E*.03);let M=p*.03,S=-m+p*.05;e.line(0,0,M,S),e.translate(M,S);let R=Math.PI*2/o;for(let L=0;L<o;L++){let O=R*L+t*.25+E*.01,V=m*.78,W=h-1;W>0&&V>8&&u(V,W,O,0,0)}e.pop()}let f=ht(n,.1)*l*.2;u(c*(1+i*.3),s,t+f*.02)}}},waveGlitch:e=>{let t=0,n=8,a=4,i=3,r=6,o=Math.PI*2,s=[],c=[],l=!1;return{draw:u=>{let f=!!(u&&u.isLite),m=f?a:n,h=f?r:i,{enabled:d,level:g}=ne();if(e.background(0,15),t+=.08,!l){for(let p=0;p<n;p++)s[p]=Math.random()*o,c[p]=Math.random()*o;l=!0}let x=d&&g>.01?g:.1,v=g*40,E=e.height/2;for(let p=0;p<m;p++){let y=(.15+p*.05)*(p%2===0?1:-1),A=40+p*25,w=.015+p*.008,M=.02+p*.01;c[p]+=M*(1+g*.3);let S=(Math.sin(c[p])+1)/2,R=A*.3,L=A*1.5,O=R+S*(L-R);s[p]+=y*(1+g*.5),e.beginShape(),e.noFill();let V=(30+p*6+t*8)%360,W=20+g*15,q=18+g*28;e.stroke(V,W,q),e.strokeWeight(1.2+g*1.5);for(let N=0;N<e.width;N+=h){let I=N*w+s[p]+p*.5,k=E+Math.sin(I)*O*(1+x);k+=Math.sin(t*.3+p*.4)*10*x;let U=ht(t+N*.01+p,.06+g*.04)*v*.7,Y=ht(t+N*.015+p*.5,.08)*v*.4,ae=la(N,k,t+p,.12,v*.25),ie=ca(k,t+p*.25,g*.4)*.2;k+=Y+ae+ie;let te=N+U;e.vertex(te,k)}e.endShape()}}}},sacredGeometry:e=>{let t=0;return{draw:()=>{let{enabled:n,level:a}=ne();e.background(0,4),e.translate(e.width/2,e.height/2);let i=n&&a>.01?1+a*1.2:1;t+=.006*i;let r=10,o=60;for(let s=0;s<r;s++){let c=t*(1+s*.05),l=o+s*30,u=6+s*2;e.push(),e.rotate(c);let f=(180+s*8+t*10)%360,m=25+a*12,h=18+a*22;e.stroke(f,m,h),e.strokeWeight(1+s*.1+a*1.5),e.noFill(),e.beginShape();for(let d=0;d<u;d++){let g=Math.PI*2/u*d,x=l*(1+Math.sin(c*2+d)*.1*a);e.vertex(x*Math.cos(g),x*Math.sin(g))}e.endShape(e.CLOSE),e.pop()}}}},biomech:e=>{let t=0,n=[],a=!1,i=null;return{draw:r=>{let o=r?.variant==="coral"||r?.variant==="tendril"?r.variant:"biomech",s=o==="coral",c=o==="tendril",{enabled:l,level:u}=ne();if(!a||i!==o){n.length=0,i=o;let m=s?12:c?6:8;for(let h=0;h<m;h++)n.push({x:e.width/(m+1)*(h+1),y:e.height/2,size:s?28+Math.random()*18:c?62+Math.random()*28:40+Math.random()*30,rotation:Math.random()*Math.PI*2,segments:s?10+Math.floor(Math.random()*7):c?5+Math.floor(Math.random()*3):8+Math.floor(Math.random()*6)});a=!0}e.background(0,6),t+=.02;let f=l&&u>.01?1+u*1.3:1;for(let m of n){m.rotation+=(s?.006:c?.012:.003)*f,e.push(),e.translate(m.x,m.y),e.rotate(m.rotation),c&&e.scale(.55,1.55),s&&e.scale(1.08,1);let h=s?(12+m.x*.05+t*3)%360:c?(285+m.x*.08+t*4)%360:(200+m.x*.1+t*5)%360,d=(s?48:c?35:18)+u*12,g=(s?28:c?24:12)+u*20;e.stroke(h,d,g),e.strokeWeight(1.5+u*2),e.noFill();let x=s?.45:c?.14:.3;e.beginShape();for(let E=0;E<m.segments;E++){let p=Math.PI*2/m.segments*E,y=Sn(m.x,m.y,t+E,.05)*x,A=m.size*(1+y)*(1+u*.3);e.vertex(A*Math.cos(p),A*Math.sin(p))}e.endShape(e.CLOSE);let v=s?4:c?2:3;for(let E=0;E<v;E++){let p=m.size*(c?.2+E*.28:.3+E*.2);e.beginShape();for(let y=0;y<m.segments;y++){let A=Math.PI*2/m.segments*y+t*.1,w=Sn(m.x,m.y,t+y,.08)*(s?.3:.2),M=p*(1+w);e.vertex(M*Math.cos(A),M*Math.sin(A))}e.endShape(e.CLOSE)}e.pop()}}}},dune:e=>{let t=0,n=4,a=2,i=6,r=Math.PI*2/i,o=new Float32Array(i),s=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i);for(let u=0;u<i;u++)o[u]=Math.cos(r*u),s[u]=Math.sin(r*u),c[u]=Math.cos(r*u+Math.PI/6),l[u]=Math.sin(r*u+Math.PI/6);return{draw:u=>{let f=!!(u&&u.isLite),m=f?a:n,{enabled:h,level:d}=ne();e.background(0,5),t+=.03;let g=h&&d>.01?d:.1,x=e.height*.6,v=f?4:2;for(let M=0;M<m;M++){let S=30+M*20,R=.01+M*.005,L=.03+M*.01;e.beginShape(),e.noFill();let O=(25+M*3+t*2)%360,V=20+d*15,W=15+d*25;e.stroke(O,V,W),e.strokeWeight(2+d*2);for(let q=0;q<e.width;q+=v){let N=x+Math.sin(q*R+t*L+M)*S*(1+g)+Math.cos(q*R*.6+t*1.2)*S*.3*g;e.vertex(q,N)}e.endShape()}e.push(),e.translate(e.width/2,e.height*.3);let E=80+d*40,p=t*.02;e.push(),e.rotate(p);let y=(30+t*3)%360,A=15+d*10,w=20+d*20;e.stroke(y,A,w),e.strokeWeight(1.5+d*1.5),e.noFill();for(let M=0;M<i;M++){let S=E*o[M],R=E*s[M],L=E*.6*c[M],O=E*.6*l[M];e.line(S,R,L,O)}e.pop(),e.pop()}}},yinYang:e=>{let t=0,n=.03;return{draw:()=>{let{enabled:a,level:i}=ne(),r=a&&i>.01?1+i*.6:1;e.colorMode(e.RGB),e.background(150,150,150),e.colorMode(e.HSB,360,100,100),e.translate(e.width/2,e.height/2),e.rotate(t);let o=Math.min(e.width,e.height)*.62,s=o/2;e.noStroke(),e.fill(0,0,100),e.circle(0,0,o),e.fill(0,0,0),e.arc(0,0,o,o,e.HALF_PI,e.PI+e.HALF_PI,e.PIE),e.fill(0,0,100),e.circle(0,-s/2,s),e.fill(0,0,0),e.circle(0,s/2,s),e.fill(0,0,0),e.circle(0,-s/2,s/4),e.fill(0,0,100),e.circle(0,s/2,s/4);let c=33e-5*r;n+=c;let l=.84*r;n>l&&(n=l),t+=n*r}}}};console.log("Umbral Vision - Efectos cargados:",Object.keys(ct));var Te=class{constructor(t={}){this.params={},this.time=0,this.elapsed=0,this._resetParams(),t&&this.setParameters(t)}_resetParams(){for(let[t,n]of Object.entries(this.constructor.schema))this.params[t]=n.default}setParameters(t){if(!t)return[];let n=this.constructor.schema,a=[];for(let[i,r]of Object.entries(t)){let o=n[i];if(!o)continue;let s;if(o.type==="boolean")s=!!r;else{if(s=Number(r),!Number.isFinite(s))continue;o.type==="int"&&(s=Math.round(s)),typeof o.min=="number"&&(s=Math.max(o.min,s)),typeof o.max=="number"&&(s=Math.min(o.max,s))}s!==this.params[i]&&(this.params[i]=s,a.push(i))}return a}getParameters(){return{...this.params}}getSchema(){return this.constructor.schema}update(t,n){this.time+=t,this.elapsed+=t}render(t){throw new Error("Effect.render() must be implemented")}onResize(t,n){}initialize(){}dispose(){}};ke(Te,"schema",{});function bi(e,t,n,a){let i=e.createShader(t);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let r=e.getShaderInfoLog(i);throw e.deleteShader(i),new Error(`[${a}] shader compile error:
${r}
${n}`)}return i}var re=class{constructor(t,n,a,i="program"){this.gl=t,this.name=i,this.disposed=!1;let r=bi(t,t.VERTEX_SHADER,n,`${i}:vs`),o=bi(t,t.FRAGMENT_SHADER,a,`${i}:fs`),s=t.createProgram();if(t.attachShader(s,r),t.attachShader(s,o),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){let c=t.getProgramInfoLog(s);throw t.deleteProgram(s),t.deleteShader(r),t.deleteShader(o),new Error(`[${i}] program link error:
${c}`)}t.deleteShader(r),t.deleteShader(o),this.program=s,this.uniforms=new Map,this._introspect()}_introspect(){let t=this.gl,n=t.getProgramParameter(this.program,t.ACTIVE_UNIFORMS);for(let a=0;a<n;a++){let i=t.getActiveUniform(this.program,a);if(!i)continue;let r=i.name.replace(/\[0\]$/,"");this.uniforms.set(r,{location:t.getUniformLocation(this.program,i.name),type:i.type,size:i.size})}}use(){return this.gl.useProgram(this.program),this}has(t){return this.uniforms.has(t)}location(t){let n=this.uniforms.get(t);return n?n.location:null}set(t,n){let a=this.uniforms.get(t);if(!a||a.location===null)return this;let i=this.gl;switch(a.type){case i.FLOAT:i.uniform1f(a.location,n);break;case i.FLOAT_VEC2:i.uniform2fv(a.location,n);break;case i.FLOAT_VEC3:i.uniform3fv(a.location,n);break;case i.FLOAT_VEC4:i.uniform4fv(a.location,n);break;case i.INT:case i.BOOL:case i.SAMPLER_2D:case i.SAMPLER_CUBE:i.uniform1i(a.location,n);break;case i.INT_VEC2:i.uniform2iv(a.location,n);break;case i.INT_VEC3:i.uniform3iv(a.location,n);break;case i.INT_VEC4:i.uniform4iv(a.location,n);break;case i.FLOAT_MAT3:i.uniformMatrix3fv(a.location,!1,n);break;case i.FLOAT_MAT4:i.uniformMatrix4fv(a.location,!1,n);break;default:break}return this}dispose(){this.disposed||(this.disposed=!0,this.uniforms.clear(),this.program&&(this.gl.deleteProgram(this.program),this.program=null))}};var yi={rgba8:{internal:"RGBA8",type:"UNSIGNED_BYTE"},rgba16f:{internal:"RGBA16F",type:"HALF_FLOAT"},rgba32f:{internal:"RGBA32F",type:"FLOAT"}};function Me(e,t){let n=yi[t];if(!n)return!1;let a=e[n.internal],i=e[n.type];if(a==null||i==null)return!1;let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,a,1,1,0,e.RGBA,i,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);let o=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0);let s=e.checkFramebufferStatus(e.FRAMEBUFFER);return e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(o),e.deleteTexture(r),s===e.FRAMEBUFFER_COMPLETE}var le=class{constructor(t,n){this.gl=t,this.format=n.format||"rgba16f",this.filterMode=n.filter||"linear",this.needsDepth=!!n.depth,this.width=0,this.height=0,this.texture=null,this.fbo=null,this.depthBuffer=null,this.disposed=!1,this.resize(Math.max(1,n.width|0),Math.max(1,n.height|0))}resize(t,n){if(this.disposed||(t=Math.max(1,t|0),n=Math.max(1,n|0),t===this.width&&n===this.height))return;this.width=t,this.height=n;let a=this.gl;this.texture||(this.texture=a.createTexture()),this.fbo||(this.fbo=a.createFramebuffer());let i=yi[this.format],r=a[i.internal],o=a[i.type],c=!(this.format==="rgba16f"||this.format==="rgba32f")||!!(a.getExtension("OES_texture_float_linear")||a.getExtension("OES_texture_half_float_linear")),l=this.filterMode==="nearest"||!c?a.NEAREST:a.LINEAR;a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,r,t,n,0,a.RGBA,o,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,l),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,l),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,this.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,this.texture,0),this.needsDepth&&(this.depthBuffer||(this.depthBuffer=a.createRenderbuffer()),a.bindRenderbuffer(a.RENDERBUFFER,this.depthBuffer),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT24,t,n),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,this.depthBuffer),a.bindRenderbuffer(a.RENDERBUFFER,null)),a.bindFramebuffer(a.FRAMEBUFFER,null)}bind(){let t=this.gl;return t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.viewport(0,0,this.width,this.height),this}dispose(){if(this.disposed)return;this.disposed=!0;let t=this.gl;this.texture&&t.deleteTexture(this.texture),this.fbo&&t.deleteFramebuffer(this.fbo),this.depthBuffer&&t.deleteRenderbuffer(this.depthBuffer),this.texture=null,this.fbo=null,this.depthBuffer=null}};function bt(e){let t=e.createVertexArray(),n=e.createBuffer();return e.bindVertexArray(t),e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),{vao:t,draw(){e.bindVertexArray(t),e.drawArrays(e.TRIANGLE_STRIP,0,4)},dispose(){e.deleteBuffer(n),e.deleteVertexArray(t)}}}function xi(e){let t=e.createVertexArray(),n=e.createBuffer();return e.bindVertexArray(t),e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),{vao:t,drawInstanced(a){e.bindVertexArray(t),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,a)},dispose(){e.deleteBuffer(n),e.deleteVertexArray(t)}}}var Ei=`#version 300 es
precision highp float;
precision highp int;
`,he=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Qt=`
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}
`,yt=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float fbm3(vec3 p, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    value += amplitude * snoise(p);
    p = p * 2.02 + vec3(13.7, 7.1, 3.3);
    amplitude *= 0.5;
  }
  return value;
}
`,wi=`
vec3 snoiseVec3(vec3 x) {
  return vec3(
    snoise(x),
    snoise(vec3(x.y - 19.1, x.z + 33.4, x.x + 47.2)),
    snoise(vec3(x.z + 74.2, x.x - 124.5, x.y + 99.4))
  );
}

// Divergence-free field from a 3D noise potential (finite differences).
vec3 curlNoise(vec3 p) {
  const float e = 0.08;
  vec3 dx = vec3(e, 0.0, 0.0);
  vec3 dy = vec3(0.0, e, 0.0);
  vec3 dz = vec3(0.0, 0.0, e);

  vec3 px0 = snoiseVec3(p - dx);
  vec3 px1 = snoiseVec3(p + dx);
  vec3 py0 = snoiseVec3(p - dy);
  vec3 py1 = snoiseVec3(p + dy);
  vec3 pz0 = snoiseVec3(p - dz);
  vec3 pz1 = snoiseVec3(p + dz);

  vec3 curl = vec3(
    (py1.z - py0.z) - (pz1.y - pz0.y),
    (pz1.x - pz0.x) - (px1.z - px0.z),
    (px1.y - px0.y) - (py1.x - py0.x)
  );
  return curl / (2.0 * e);
}

// Cheaper layered flow used at lower quality: one curl + analytic swirl.
vec3 organicFlow(vec3 p, float time, float complexity) {
  vec3 flow = curlNoise(p + vec3(0.0, time * 0.10, time * 0.06));
  flow += 0.45 * curlNoise(p * 2.1 + vec3(time * 0.13, -time * 0.07, time * 0.05));
  // Global vortex around Y keeps the tissue coherent.
  flow += cross(normalize(p + vec3(0.001)), vec3(0.0, 1.0, 0.0)) * (0.25 + complexity * 0.4);
  return flow;
}
`,Ke=`
// IQ cosine palette.
vec3 palette(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
  return a + b * cos(6.28318530718 * (c * t + d));
}

vec3 hsv2rgb(vec3 c) {
  vec3 rgb = clamp(abs(mod(c.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  rgb = rgb * rgb * (3.0 - 2.0 * rgb);
  return c.z * mix(vec3(1.0), rgb, c.y);
}

vec3 umbralPalette(float t, float hue, float saturation) {
  vec3 a = vec3(0.30, 0.28, 0.32);
  vec3 b = vec3(0.65, 0.58, 0.55) * saturation;
  vec3 c = vec3(1.0, 0.92, 0.80);
  vec3 d = vec3(hue, hue + 0.18, hue + 0.44);
  vec3 col = palette(t, a, b, c, d);
  return mix(vec3(dot(col, vec3(0.299, 0.587, 0.114))), col, 0.75 + saturation * 0.25);
}

// Paleta cohesiva para tejidos: un tono base + acento arm\xF3nico.
vec3 fluidColor(float hue, float saturation) {
  float h = fract(hue);
  vec3 base = hsv2rgb(vec3(h, saturation * 0.92, 0.62));
  vec3 accent = hsv2rgb(vec3(fract(h + 0.085), saturation, 1.0));
  vec3 deep = hsv2rgb(vec3(fract(h + 0.90), saturation * 0.75, 0.38));
  return mix(mix(deep, base, 0.55), accent, 0.42);
}
`;var Mi=`
vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
`;var Ai=`${he}
${Qt}
${yt}
${wi}
${Ke}

uniform sampler2D uPos;
uniform sampler2D uVel;
uniform sampler2D uHome;

uniform float uTime;
uniform float uDt;
uniform float uSpeed;
uniform float uAmplitude;
uniform float uComplexity;
uniform float uTurbulence;
uniform float uVortex;

uniform float uAudioBass;
uniform float uAudioMid;
uniform float uAudioHigh;
uniform float uAudioRms;
uniform float uKick;
uniform float uKickImpulse;
uniform float uAudioAmount;

layout(location = 0) out vec4 outPos;
layout(location = 1) out vec4 outVel;

void main() {
  ivec2 texel = ivec2(gl_FragCoord.xy);
  vec4 posData = texelFetch(uPos, texel, 0);
  vec4 velData = texelFetch(uVel, texel, 0);
  vec4 homeData = texelFetch(uHome, texel, 0);

  vec3 pos = posData.xyz;
  vec3 vel = velData.xyz;
  float life = posData.w;
  float seed = velData.w;

  float bass = uAudioBass * uAudioAmount;
  float mid = uAudioMid * uAudioAmount;
  float high = uAudioHigh * uAudioAmount;

  float t = uTime;

  // La superficie respira / se deforma: mantiene el tejido coherente.
  vec3 home = homeData.xyz;
  vec3 breathe = vec3(
    snoise(home * 1.15 + vec3(t * 0.14, 0.0, 0.0)),
    snoise(home * 1.30 + vec3(0.0, t * 0.11, 0.0)),
    snoise(home * 1.05 + vec3(0.0, 0.0, t * 0.12))
  );
  home += breathe * (0.10 + uAmplitude * 0.22 + bass * 0.22) * (1.0 - uVortex * 0.75);
  float pulse = 1.0 + 0.035 * sin(t * 0.35 + homeData.w * 6.2831) + bass * 0.09;
  home.xz *= pulse;

  // V\xF3rtice: mantenemos las part\xEDculas sobre los brazos espirales y dejamos
  // que el audio module rotaci\xF3n/radio. Evita que el flujo disuelva la espiral.
  if (uVortex > 0.5) {
    float swirl = t * (0.06 + mid * 0.12) + uKick * 0.04;
    float cs = cos(swirl);
    float sn = sin(swirl);
    vec2 xz = mat2(cs, -sn, sn, cs) * home.xz;
    xz *= 1.0 + bass * 0.05 + uKick * 0.02;
    vec3 rnd = hash33(home * 37.1 + seed * 19.7 + t * 0.001) - 0.5;
    pos = vec3(xz.x, home.y, xz.y) + rnd * (0.006 + high * 0.006);
    vel = vec3(0.0);
    life = fract(life + uDt * (0.02 + high * 0.04));
    outPos = vec4(pos, life);
    outVel = vec4(vel, seed);
    return;
  }

  // Dominio deformado: el flujo se calcula sobre un espacio que respira.
  vec3 warp = vec3(
    snoise(home * 1.7 + t * 0.08),
    snoise(home * 1.9 - t * 0.06),
    snoise(home * 1.5 + t * 0.07)
  ) * (0.18 + mid * 0.25);
  vec3 flowPos = (pos + warp) * (0.55 + uComplexity * 0.75);

  vec3 flow = organicFlow(flowPos + vec3(0.0, t * 0.05, 0.0), t, uComplexity);
  flow *= uAmplitude * (0.85 + uTurbulence * 0.9) * (1.0 + mid * 1.4) * (1.0 - uVortex * 0.85);
  flow += curlNoise(pos * 4.2 + t * 0.21) * high * 0.35 * (1.0 - uVortex * 0.8);

  vec3 delta = home - pos;
  float dist = length(delta);
  float spring = (2.4 + uComplexity * 1.8) * (1.0 + uVortex * 1.8);

  vec3 accel = flow * 3.2 + delta * spring;
  // Beat: impulso radial que atraviesa la membrana.
  accel += normalize(pos + vec3(0.0001)) * (uKickImpulse * 4.5 * (1.0 - uVortex * 0.6) + uKick * 0.65);

  vel = vel * 0.94 + accel * uDt;

  float vlen = length(vel);
  if (vlen > 6.0) vel *= 6.0 / vlen;

  float speedMul = uSpeed * (1.0 + bass * 0.45);
  pos += vel * uDt * speedMul;

  life += uDt * (0.05 + seed * 0.025 + high * 0.03);

  // Respawn en la superficie: vida c\xEDclica sin saltos visibles (fade in/out).
  if (life >= 1.0 || dist > 3.5 || any(greaterThan(abs(pos), vec3(9.0)))) {
    vec3 rnd = hash33(home * 37.1 + seed * 19.7 + t * 0.001);
    pos = home + (rnd - 0.5) * (0.04 + 0.05 * hash11(seed + t));
    vel = (rnd - 0.5) * 0.22;
    life = 0.0;
  }

  outPos = vec4(pos, life);
  outVel = vec4(vel, seed);
}
`,Si=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout(location = 0) in vec2 aCorner;

uniform sampler2D uPos;
uniform sampler2D uVel;
uniform sampler2D uHome;
uniform mat4 uViewProj;
uniform vec2 uResolution;

uniform float uTime;
uniform float uPointSize;
uniform float uOpacity;
uniform float uGlow;
uniform float uHue;
uniform float uSaturation;
uniform float uStretch;
uniform vec3 uLightPos;
uniform float uLightPower;

uniform float uAudioHigh;
uniform float uAudioRms;
uniform float uKick;
uniform float uKickImpulse;
uniform float uAudioAmount;
uniform float uVortex;

out vec2 vLocal;
out vec3 vColor;
out float vAlpha;

${Qt}
${yt}
${Ke}

void main() {
  int id = gl_InstanceID;
  int width = textureSize(uPos, 0).x;
  ivec2 texel = ivec2(id % width, id / width);

  vec4 posData = texelFetch(uPos, texel, 0);
  vec4 velData = texelFetch(uVel, texel, 0);
  vec4 homeData = texelFetch(uHome, texel, 0);

  vec3 pos = posData.xyz;
  vec3 vel = velData.xyz;
  float life = posData.w;
  float param = homeData.w;

  if (uVortex > 0.5) {
    // El v\xF3rtice se dibuja directo desde su geometr\xEDa espiral. As\xED el flujo
    // no disuelve los brazos y el audio s\xF3lo rota/pulsa la estructura.
    float swirl = uTime * (0.06 + uAudioRms * 0.05) + uKick * 0.04;
    float cs = cos(swirl);
    float sn = sin(swirl);
    vec2 xz = mat2(cs, -sn, sn, cs) * homeData.xz;
    xz *= 1.0 + uAudioHigh * 0.015 + uKick * 0.01;
    vec3 rnd = hash33(homeData.xyz * 37.1 + param * 19.7 + uTime * 0.001) - 0.5;
    xz += rnd.xz * (0.02 + uAudioHigh * 0.01);
    pos = vec3(xz.x, homeData.y, xz.y);
    vel = vec3(0.0);
    life = 0.8;
  }

  vec4 clipPos = uViewProj * vec4(pos, 1.0);
  if (clipPos.w <= 0.05) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vLocal = vec2(0.0);
    vColor = vec3(0.0);
    vAlpha = 0.0;
    return;
  }

  float high = uAudioHigh * uAudioAmount;
  float rms = uAudioRms * uAudioAmount;
  float kick = uKick * uAudioAmount;

  vec4 prevClip = uViewProj * vec4(pos - vel * 0.055, 1.0);
  vec2 ndc = clipPos.xy / clipPos.w;
  vec2 prevNdc = prevClip.w > 0.0 ? prevClip.xy / prevClip.w : ndc;
  vec2 motion = ndc - prevNdc;
  float motionLen = length(motion);

  // Tangente de la membrana (alrededor de Y): da direcci\xF3n de fibra incluso
  // cuando la velocidad instant\xE1nea es baja.
  vec3 tangent = normalize(vec3(-homeData.z, 0.0, homeData.x) + vec3(0.0001));
  vec4 tangentClip = uViewProj * vec4(pos + tangent * 0.12, 1.0);
  vec2 tangentNdc = tangentClip.w > 0.0 ? tangentClip.xy / tangentClip.w : ndc;
  vec2 tangentDir = normalize(tangentNdc - ndc + vec2(0.00001));

  vec2 motionDir = motionLen > 1e-5 ? motion / motionLen : tangentDir;
  vec2 dir = normalize(mix(tangentDir, motionDir, 0.7) + vec2(0.00001));
  vec2 perp = vec2(-dir.y, dir.x);

  // M\xE1scara de tejido: bandas coherentes en la superficie, no ruido uniforme.
  float band = snoise(homeData.xyz * 1.15 + vec3(0.0, uTime * 0.04, 0.0));
  float fine = snoise(homeData.xyz * 3.1 - vec3(uTime * 0.05, 0.0, 0.0));
  float tissue = smoothstep(-0.25, 0.55, band) * (0.62 + 0.38 * smoothstep(-0.45, 0.5, fine));
  if (uVortex > 0.5) tissue = 1.0;

  float depth = max(clipPos.w, 0.25);
  float speed = length(vel);

  float sizePx = uPointSize * (5.0 / depth) * (0.60 + param * 0.75);
  sizePx *= (0.75 + 0.55 * tissue) * (1.0 + high * 0.45 + rms * 0.3 + kick * 0.2);
  sizePx = max(sizePx, 0.9);

  float stretch = 1.0 + uStretch * (0.12 + 0.30 * tissue) + min(motionLen, 0.30) * uStretch * 12.0;
  vec2 offsetPx = (perp * aCorner.x + dir * aCorner.y * stretch) * sizePx;
  vec2 offsetNdc = offsetPx / uResolution * 2.0;

  clipPos.xy += offsetNdc * clipPos.w;
  gl_Position = clipPos;

  vLocal = aCorner * vec2(1.0, 1.0 / max(stretch, 0.001));

  float hueT = fract(uHue + param * 0.055 + depth * 0.012 + speed * 0.012 + uTime * 0.003);
  vColor = fluidColor(hueT, uSaturation);
  vColor = mix(vColor, vec3(0.85, 0.92, 1.0), 0.06 + high * 0.12);
  float depthLight = 1.0 - smoothstep(2.8, 7.6, depth);
  vColor *= 0.36 + 0.64 * depthLight;

  // Luz viajera: ilumina la membrana seg\xFAn posici\xF3n, no solo profundidad.
  float lightDist = length(pos - uLightPos);
  float light = uLightPower / (0.55 + lightDist * lightDist * 0.75);
  vColor *= 0.62 + clamp(light, 0.0, 1.8) * 0.9;
  vColor *= 1.0 + kick * 0.55 + rms * 0.15;

  float fadeIn = smoothstep(0.0, 0.06, life);
  float fadeOut = 1.0 - smoothstep(0.74, 1.0, life);
  float depthFade = smoothstep(0.0, 0.9, depth) * (1.0 - smoothstep(8.0, 13.0, depth));
  vAlpha = fadeIn * fadeOut * depthFade * uOpacity * (0.32 + 0.68 * tissue) * (0.7 + rms * 0.5);
}
`,Ti=`${he}

in vec2 vLocal;
in vec3 vColor;
in float vAlpha;

uniform float uGlow;

out vec4 outColor;

void main() {
  float r2 = dot(vLocal, vLocal);
  // Sprite el\xEDptico con n\xFAcleo brillante y halo suave.
  float core = exp(-r2 * 5.2);
  float halo = exp(-r2 * 1.15) * 0.55;
  float alpha = (core * 1.15 + halo) * vAlpha;
  if (alpha < 0.002) discard;
  outColor = vec4(vColor * alpha * uGlow, 1.0);
}
`;function Do(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Bn(e,t,n=new Float32Array(16)){for(let a=0;a<4;a++){let i=t[a*4],r=t[a*4+1],o=t[a*4+2],s=t[a*4+3];n[a*4]=e[0]*i+e[4]*r+e[8]*o+e[12]*s,n[a*4+1]=e[1]*i+e[5]*r+e[9]*o+e[13]*s,n[a*4+2]=e[2]*i+e[6]*r+e[10]*o+e[14]*s,n[a*4+3]=e[3]*i+e[7]*r+e[11]*o+e[15]*s}return n}function Nn(e,t,n,a,i=new Float32Array(16)){let r=1/Math.tan(e/2),o=1/(n-a);return i.fill(0),i[0]=r/t,i[5]=r,i[10]=(a+n)*o,i[11]=-1,i[14]=2*a*n*o,i}function Dn(e,t,n,a=new Float32Array(16)){let i=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],s=Math.hypot(i,r,o)||1;i/=s,r/=s,o/=s;let c=n[1]*o-n[2]*r,l=n[2]*i-n[0]*o,u=n[0]*r-n[1]*i;s=Math.hypot(c,l,u)||1,c/=s,l/=s,u/=s;let f=r*u-o*l,m=o*c-i*u,h=i*l-r*c;return a[0]=c,a[1]=f,a[2]=i,a[3]=0,a[4]=l,a[5]=m,a[6]=r,a[7]=0,a[8]=u,a[9]=h,a[10]=o,a[11]=0,a[12]=-(c*e[0]+l*e[1]+u*e[2]),a[13]=-(f*e[0]+m*e[1]+h*e[2]),a[14]=-(i*e[0]+r*e[1]+o*e[2]),a[15]=1,a}function Fi(e,t=new Float32Array(16)){let n=Math.cos(e),a=Math.sin(e);return t.set(Do()),t[0]=n,t[2]=-a,t[8]=a,t[10]=n,t}function Be(e){let t=e>>>0;return function(){t=t+1831565813>>>0;let a=t;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function xt(e,t){return Number.isFinite(Number(e))?Number(e):t}var Ne=class{constructor(){this.kickPos=0,this.kickVel=0,this.flowPhase=0}update(t,n,a,i,r=1){let o=a.effects?.[i]||{},s=xt(o.kick,1),c=xt(o.mid,1),l=a.kick||{};r>0&&n?.kickTrigger&&(this.kickVel+=xt(n.kickStrength,1)*xt(l.depth,.7)*s*6*r);let u=xt(l.spring,18),f=xt(l.damping,4.5);this.kickVel+=(-u*this.kickPos-f*this.kickVel)*t,this.kickPos+=this.kickVel*t,this.kickPos=Math.max(-1.2,Math.min(1.2,this.kickPos));let m=xt(n?.midFlow,0)*c*r;return this.flowPhase+=t*(.18+m*xt(a.midFlow?.waveSpeed,.8)*1.6),this}};var Fa=Math.PI*2,Ra={density:{type:"number",default:.9,min:.1,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.62,min:0,max:2,label:"Amplitud",group:"Movimiento"},complexity:{type:"number",default:.62,min:0,max:1,label:"Complejidad",group:"Forma"},turbulence:{type:"number",default:.55,min:0,max:1.5,label:"Turbulencia",group:"Movimiento"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.68,min:.2,max:4,label:"Glow",group:"Apariencia"},particleSize:{type:"number",default:1,min:.4,max:3,label:"Tama\xF1o",group:"Forma"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.98,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Rl=Object.freeze(["membrane","torus","ribbon","smoke","swarm","vortex"]),Oo=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function zo(e,t,n=1){let a=t*t,i=new Float32Array(a*4),r=new Float32Array(a*4),o=new Float32Array(a*4),s=Be(n|0||1),c=e|0;for(let l=0;l<t;l++)for(let u=0;u<t;u++){let f=(l*t+u)*4,m=(u+.5+l*.61803398875)%t/t,h=(l+.5)/t*2-1,d=m*Fa,g=s(),x=s(),v=s(),E,p,y;if(c===1){let w=h*Math.PI,M=1.05+.1*Math.sin(d*3),S=.42,R=M+S*Math.cos(w+Math.sin(d*2)*.18);E=Math.cos(d)*R,p=S*Math.sin(w)+.08*Math.sin(d*4),y=Math.sin(d)*R}else if(c===2){let w=h*1.25,M=d+w,S=1.22+.16*Math.cos(h*Math.PI*2.2);E=Math.cos(M)*S,p=h*1.65+.16*Math.sin(d*2+h*2.4),y=Math.sin(M)*S}else if(c===3){let M=1.08+(Math.sin(d*3+h*5)*.24+Math.sin(d*7-h*2.2)*.12)+.2*Math.cos(h*Math.PI*1.4);E=Math.cos(d)*M+.16*Math.sin(h*8+d*2),p=h*1.75+.22*Math.sin(d*4+h*3),y=Math.sin(d)*M+.12*Math.cos(h*7-d*1.6)}else if(c===4){let w=Math.floor(m*3),M=d*3+h*.9+w*2.1,S=.92+.34*Math.cos(h*Math.PI*2)+w*.1;E=Math.cos(M)*S+.24*Math.sin(w*2.1+h*3),p=h*1.35+.34*Math.sin(m*Fa*5+w)+(w-1)*.35,y=Math.sin(M)*S+.24*Math.cos(w*1.7-h*2.4)}else if(c===5){let M=Math.floor(m*9),S=m*9-M,R=h*.5+.5,L=M*(Fa/9)+R*6.4+(S-.5)*.26,O=.22+R*1.32+(S-.5)*.08+Math.sin(R*12+M)*.025;E=Math.cos(L)*O,p=h*.045+Math.sin(L*2)*.018,y=Math.sin(L)*O}else{let w=Math.sin(d*3+h*2.2)*.2+Math.sin(d*5-h*1.7)*.07,M=1.28+.3*Math.cos(h*Math.PI*.92)+w;E=Math.cos(d)*M+.1*Math.sin(d*4+h*3),p=h*1.95+.2*Math.sin(d*2+h*3.4),y=Math.sin(d)*M}i[f]=E,i[f+1]=p,i[f+2]=y,i[f+3]=(m+h*.08+1)%1;let A=.035;o[f]=E+(s()-.5)*A,o[f+1]=p+(s()-.5)*A,o[f+2]=y+(s()-.5)*A,o[f+3]=s()*.7,r[f]=(g-.5)*.08,r[f+1]=(x-.5)*.08,r[f+2]=(v-.5)*.08,r[f+3]=g}return{home:i,pos:o,vel:r}}var un=class extends Te{constructor(t,n={}){if(super(n),this.renderer=t,this.particleSize=t.quality.particleSize,this.particleCount=this.particleSize*this.particleSize,this.gl=t.gl,this.sceneFormat=Me(this.gl,"rgba16f")?"rgba16f":"rgba8",this.simFormat=Me(this.gl,"rgba32f")?"rgba32f":Me(this.gl,"rgba16f")?"rgba16f":null,this.programs=[],this.state=null,this.homeTexture=null,this.sceneTarget=null,this.sprite=null,this.fullscreen=null,this.viewProj=new Float32Array(16),this.eye=[0,0,4.8],this.lightPos=[2.2,1.8,2.4],this.lastAudio=null,this.motion=new Ne,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickImpulse:0},!this.simFormat)throw new Error("WebGL 2 sin soporte de render a texturas float (se requiere EXT_color_buffer_float)");this._initialize()}_initialize(){let t=this.gl;this.updateProgram=new re(t,`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,Ai,"fluid:update"),this.renderProgram=new re(t,Si,Ti,"fluid:render"),this.programs.push(this.updateProgram,this.renderProgram),this.sprite=xi(t),this.fullscreen=bt(t),this.sceneTarget=new le(t,{width:this.renderer.width,height:this.renderer.height,format:this.sceneFormat,filter:"linear"}),this._createHomeAndState()}_createHomeAndState(){let t=this.gl,n=this.particleSize,a=zo(this.params.variant|0,n,this.params.seed|0||1);this.homeTexture=this._createTexture(n,a.home);let i=this._createTexture(n,a.pos),r=this._createTexture(n,a.vel),o=this._createTexture(n,null),s=this._createTexture(n,null),c=t.createFramebuffer();this.state={fbo:c,posA:i,velA:r,posB:o,velB:s,read:"a"},t.bindFramebuffer(t.FRAMEBUFFER,c),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),t.bindFramebuffer(t.FRAMEBUFFER,null)}_createTexture(t,n){let a=this.gl,i=a.createTexture(),r=a.FLOAT;return a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(a.TEXTURE_2D,0,this.simFormat==="rgba32f"?a.RGBA32F:a.RGBA16F,t,t,0,a.RGBA,r,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),i}initialize(){}setParameters(t){let n=super.setParameters(t);return(n.includes("seed")||n.includes("variant"))&&this.state&&this._rebuildState(),n}_rebuildState(){this._destroyState(),this._createHomeAndState()}_destroyState(){let t=this.gl;this.state&&(t.deleteTexture(this.state.posA),t.deleteTexture(this.state.posB),t.deleteTexture(this.state.velA),t.deleteTexture(this.state.velB),t.deleteFramebuffer(this.state.fbo),this.state=null),this.homeTexture&&(t.deleteTexture(this.homeTexture),this.homeTexture=null)}update(t,n=Oo){super.update(t,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,r=ee(),o=r.effects?.fluidFields||{},s=this.motion.update(t,n,r,"fluidFields",i),c=(n.bassBody||0)*i*Number(o.body??1),l=(n.midFlow||0)*i*Number(o.mid??1),u=(n.highShimmer||0)*i*Number(o.high??1),f=(n.rms||0)*i,m=s.kickPos*Number(o.kick??1),h=n.kickTrigger?(n.kickStrength||1)*Number(o.kick??1):0;this.signals={body:c,mid:l,high:u,rms:f,kickPos:m,kickImpulse:h},this._stepSimulation(Math.min(.033,Math.max(0,t)),n);let d=this.time,g=this.renderer.pointer||{x:0,y:0},x=m*Number(r.kick?.cameraDolly??.03)*8,v=c*Number(r.bassBody?.scale??.05)*2;if((a.variant|0)===5){let A=3.2-x*.6-v*.3,w=d*.22+g.x*.3;this.eye=[Math.sin(w)*A*.2,3.4+Math.sin(d*.07)*.18+g.y*.4,Math.cos(w)*A*.2]}else{let A=4.9-x-v+Math.sin(d*.09)*.35,w=d*.11+s.flowPhase*.12+g.x*.22;this.eye=[Math.sin(w)*A,Math.sin(d*.07)*1.15+g.y*.9+m*.3,Math.cos(w)*A]}let E=(a.variant|0)===5?[0,0,-1]:[0,1,0],p=Dn(this.eye,[0,0,0],E),y=Nn(55*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,40);Bn(y,p,this.viewProj),this.lightPos=[Math.sin(d*.23)*2.6,1.7+Math.cos(d*.17)*.9,Math.cos(d*.23)*2.8]}_stepSimulation(t,n){let a=this.gl,i=this.state,r=this.params,o=this.signals,s=i.read==="a"?i.posA:i.posB,c=i.read==="a"?i.velA:i.velB,l=i.read==="a"?i.posB:i.posA,u=i.read==="a"?i.velB:i.velA;a.bindFramebuffer(a.FRAMEBUFFER,i.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,l,0),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT1,a.TEXTURE_2D,u,0),a.viewport(0,0,this.particleSize,this.particleSize),a.disable(a.BLEND),a.disable(a.DEPTH_TEST);let f=(r.variant|0)===5;this.updateProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uTime",this.time).set("uDt",t).set("uSpeed",r.speed*(f?.55:1)).set("uAmplitude",r.amplitude*(f?.22:1)).set("uComplexity",r.complexity).set("uTurbulence",r.turbulence*(f?.18:1)).set("uVortex",f?1:0).set("uAudioBass",o.body).set("uAudioMid",o.mid).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uKickImpulse",o.kickImpulse).set("uAudioAmount",1),this._bindTexture(s,0),this._bindTexture(c,1),this._bindTexture(this.homeTexture,2),this.fullscreen.draw(),a.bindFramebuffer(a.FRAMEBUFFER,null),i.read=i.read==="a"?"b":"a"}_bindTexture(t,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,t)}render(t){let n=this.gl,a=this.params,i=this.state,r=this.signals,o=i.read==="a"?i.posA:i.posB,s=i.read==="a"?i.velA:i.velB;this.sceneTarget.bind(),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ONE),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE);let c=Math.max(1,Math.floor(this.particleCount*a.density)),l=[this.sceneTarget.width,this.sceneTarget.height];this.renderProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uViewProj",this.viewProj).set("uResolution",l).set("uTime",this.time).set("uPointSize",a.particleSize*((a.variant|0)===5?.5:1.95)).set("uOpacity",(a.variant|0)===5?.6:.62).set("uGlow",a.glow*((a.variant|0)===5?1.4:1)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uStretch",t.quality.trailLength*((a.variant|0)===5?.25:1)).set("uLightPos",this.lightPos).set("uLightPower",1.35+r.rms*.8).set("uAudioHigh",r.high).set("uAudioRms",r.rms).set("uKick",r.kickPos).set("uVortex",(a.variant|0)===5?1:0).set("uAudioAmount",1),this._bindTexture(o,0),this._bindTexture(s,1),this._bindTexture(this.homeTexture,2),this.sprite.drawInstanced(c),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null)}setAudioFeatures(t){this.lastAudio=t}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.3,bloomKnee:.26,exposure:t.exposure,vignette:.55,grain:.028,aberration:.014,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(t,n){this.sceneTarget&&this.sceneTarget.resize(t,n)}dispose(){for(let t of this.programs)t.dispose();this.programs=[],this.sprite&&this.sprite.dispose(),this.fullscreen&&this.fullscreen.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this._destroyState(),this.sprite=null,this.fullscreen=null,this.sceneTarget=null}};ke(un,"schema",Ra);var On=class{constructor(t,n){this.gl=t,this.vao=t.createVertexArray(),this.buffers=[],this.vertexCount=n.positions.length/3,this.indexCount=n.indices.length,t.bindVertexArray(this.vao),this.positionBuffer=this._buffer(t.ARRAY_BUFFER,n.positions,3),this.normalBuffer=this._buffer(t.ARRAY_BUFFER,n.normals,3,1),this.uvBuffer=this._buffer(t.ARRAY_BUFFER,n.uvs,2,2),this.indexBuffer=t.createBuffer(),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer),t.bufferData(t.ELEMENT_ARRAY_BUFFER,n.indices,t.STATIC_DRAW),this.buffers.push(this.indexBuffer),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)}_buffer(t,n,a,i=0){let r=this.gl,o=r.createBuffer();return r.bindBuffer(t,o),r.bufferData(t,n,r.STATIC_DRAW),r.enableVertexAttribArray(i),r.vertexAttribPointer(i,a,r.FLOAT,!1,0,0),this.buffers.push(o),o}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawElements(t.TRIANGLES,this.indexCount,t.UNSIGNED_INT,0),t.bindVertexArray(null)}dispose(){let t=this.gl;for(let n of this.buffers)t.deleteBuffer(n);this.buffers=[],t.deleteVertexArray(this.vao),this.vao=null}};var Ri=`#version 300 es
precision highp float;
precision highp int;

layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aUv;

uniform mat4 uViewProj;
uniform mat4 uModel;
uniform float uTime;
uniform float uAmplitude;
uniform float uFrequency;
uniform float uSeed;
uniform float uScale;

uniform float uKick;
uniform float uBody;
uniform float uMidFlow;
uniform float uHighShimmer;
uniform float uFlowPhase;
uniform float uWaveAmp;
uniform float uTwist;
uniform float uMicroDisplace;

out vec3 vWorld;
out vec3 vNormal;
out vec2 vUv;
out float vDisp;

${yt}

void main() {
  vec3 p = aPosition;

  // Base org\xE1nica + respiraci\xF3n de graves + empuje del kick.
  float n = fbm3(p * uFrequency + vec3(0.0, uTime * 0.18, uSeed), 3);
  float n2 = snoise(p * 3.1 - vec3(uTime * 0.24, 0.0, uSeed * 0.5));
  float body = uBody * 0.11;
  float kickDisp = uKick * 0.22;
  p += aNormal * (n * uAmplitude + n2 * uAmplitude * 0.38 + body + kickDisp);

  // Onda de kick que recorre la estructura.
  float kickWave = sin(aUv.x * 9.4248 - uFlowPhase * 1.4 + uSeed) * uKick * 0.10;
  p += aNormal * kickWave;

  // Medios: ondulaci\xF3n lateral + torsi\xF3n viajera.
  vec3 lateral = normalize(cross(aNormal, normalize(vec3(0.0, 1.0, 0.0))) + vec3(0.0001));
  float flowWave = sin(aUv.x * 18.0 - uFlowPhase + uSeed + uTwist) * uWaveAmp * (0.35 + uMidFlow * 0.9);
  p += lateral * flowWave;
  p += lateral * sin(aUv.y * 6.2831 + uFlowPhase * 0.7) * uMidFlow * 0.045;

  // Agudos: micro-desplazamiento coherente, sin jitter.
  float shimmer = sin(aUv.x * 150.0 + aUv.y * 62.0 - uTime * 6.0) * uHighShimmer * uMicroDisplace;
  p += aNormal * shimmer;

  vec4 world = uModel * vec4(p * uScale, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(mat3(uModel) * aNormal);
  vUv = aUv;
  vDisp = n * uAmplitude + body + kickDisp;
  gl_Position = uViewProj * world;
}
`,Ci=`${he}
in vec3 vWorld;
in vec3 vNormal;
in vec2 vUv;
in float vDisp;

uniform float uTime;
uniform float uHue;
uniform float uSaturation;
uniform float uGlow;
uniform float uOpacity;
uniform vec3 uCamPos;

uniform float uKick;
uniform float uBody;
uniform float uMidFlow;
uniform float uHighShimmer;

${yt}
${Ke}

out vec4 outColor;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorld);
  float fresnel = pow(1.0 - clamp(abs(dot(N, V)), 0.0, 1.0), 2.4);

  // Tejido base.
  float vein = 0.5 + 0.5 * sin(vUv.x * 150.0 + vUv.y * 18.8495
              + snoise(vWorld * 2.2 + uTime * 0.22) * 4.5);
  float micro = 0.5 + 0.5 * snoise(vWorld * 5.5 - vec3(uTime * 0.30));
  float bands = smoothstep(0.62, 0.96, vein) * 0.9 + micro * 0.28;

  // Porosidad y shimmer de agudos.
  float grain = snoise(vWorld * 8.5 + vec3(0.0, uTime * 0.18, 0.0));
  float pores = smoothstep(0.42, 0.95, grain) * uHighShimmer;
  float sparkle = pow(max(0.0, snoise(vWorld * 24.0 - uTime * 1.4)), 5.0) * uHighShimmer;

  vec3 lightDir = normalize(vec3(sin(uTime * 0.21) * 1.3, 0.9, cos(uTime * 0.19) * 1.2));
  float diffuse = clamp(dot(N, lightDir), 0.0, 1.0);
  float backLight = clamp(dot(-N, lightDir), 0.0, 1.0) * 0.6;

  float hueT = fract(uHue + vUv.x * 0.045 + vDisp * 0.09 + vUv.y * 0.03 + uTime * 0.002);
  vec3 color = fluidColor(hueT, uSaturation);
  color = mix(color, vec3(0.78, 0.89, 1.0), fresnel * 0.22 + sparkle * 0.35);

  float bright = 0.12 + diffuse * 0.62 + backLight * 0.30 + fresnel * 1.25
               + bands * 0.62
               + uKick * 0.55 + uBody * 0.35
               + pores * 0.55 + sparkle * 0.65;
  color *= bright * uGlow;

  float alpha = uOpacity * (0.08 + fresnel * 0.46 + bands * 0.30 + pores * 0.20);
  outColor = vec4(color, clamp(alpha, 0.0, 0.95));
}
`;var Ye=Math.PI*2;function Ca(e,t,n){let a=Math.max(24,e.segmentsU??240),i=Math.max(8,e.segmentsV??56),r=e.twist??0,o=e.seed??1,c=Be(o)()*Ye,l=a*i,u=new Float32Array(l*3),f=new Float32Array(l*3),m=new Float32Array(l*2),h=new Uint32Array(a*i*6),d=.001,g=[0,1,0];for(let v=0;v<i;v++){let E=v/i,p=E*Ye;for(let y=0;y<a;y++){let A=y/a,w=(v*a+y)*3,M=(v*a+y)*2,S=t(A),R=t(A+d),L=R[0]-S[0],O=R[1]-S[1],V=R[2]-S[2],W=Math.hypot(L,O,V)||1;L/=W,O/=W,V/=W;let q=O*g[2]-V*g[1],N=V*g[0]-L*g[2],I=L*g[1]-O*g[0],k=Math.hypot(q,N,I);k<1e-4&&(q=O*0-V*1,N=V*1-L*0,I=L*0-O*1,k=Math.hypot(q,N,I)||1),q/=k,N/=k,I/=k;let U=O*I-V*N,Y=V*q-L*I,ae=L*N-O*q,ie=p+r*A*Ye,te=Math.cos(ie),Z=Math.sin(ie),ue=n(A,p,c),me=q*te+U*Z,de=N*te+Y*Z,it=I*te+ae*Z;u[w]=S[0]+me*ue,u[w+1]=S[1]+de*ue,u[w+2]=S[2]+it*ue,f[w]=me,f[w+1]=de,f[w+2]=it,m[M]=A,m[M+1]=E}}let x=0;for(let v=0;v<i;v++){let E=(v+1)%i;for(let p=0;p<a;p++){let y=(p+1)%a,A=v*a+p,w=v*a+y,M=E*a+p,S=E*a+y;h[x++]=A,h[x++]=M,h[x++]=w,h[x++]=w,h[x++]=M,h[x++]=S}}return{positions:u,normals:f,uvs:m,indices:h}}function Uo(e){let t=Math.max(24,e.segmentsU??240),n=Math.max(12,e.segmentsV??56),a=e.scale??.95,i=e.seed??1,r=Be(i)()*Ye,o=t*n,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o*2),u=new Uint32Array(t*(n-1)*6);for(let m=0;m<n;m++){let h=m/(n-1),d=h*Math.PI,g=Math.sin(d),x=Math.cos(d);for(let v=0;v<t;v++){let E=v/t,p=E*Ye,y=1+.16*Math.sin(p*3+r)*Math.sin(d*2)+.1*Math.sin(p*5-d*3+r*.7)+.06*Math.sin(p*8+d*4),A=a*.9*y,w=(m*t+v)*3,M=(m*t+v)*2,S=g*Math.cos(p),R=x,L=g*Math.sin(p);s[w]=S*A,s[w+1]=R*A,s[w+2]=L*A,c[w]=S,c[w+1]=R,c[w+2]=L,l[M]=E,l[M+1]=h}}let f=0;for(let m=0;m<n-1;m++)for(let h=0;h<t;h++){let d=(h+1)%t,g=m*t+h,x=m*t+d,v=(m+1)*t+h,E=(m+1)*t+d;u[f++]=g,u[f++]=v,u[f++]=x,u[f++]=x,u[f++]=v,u[f++]=E}return{positions:s,normals:c,uvs:l,indices:u}}function Pi(e={}){let t=e.variant|0,n=e.scale??.95,a=e.tube??.24;return t===1?Uo(e):t===2?Ca(e,i=>{let r=i*Ye;return[(Math.sin(2*r)+.8*Math.sin(5*r))*n*.72,(Math.cos(3*r)+.5*Math.cos(7*r))*n*.72,Math.sin(4*r)*n*.9]},(i,r,o)=>{let s=i*Ye;return a*1.15*(1+.3*Math.sin(s*9+o)+.18*Math.sin(s*17-r*3))}):t===3?Ca(e,i=>{let r=i*Ye;return[Math.sin(r)*n*1.1,(Math.cos(r)*.45+.25*Math.sin(4*r))*n,Math.cos(2*r)*n*.9]},(i,r,o)=>{let s=i*Ye,c=.5+.5*Math.sin(s*24+o);return a*(.72+.42*c+.12*Math.sin(r*4+o))}):Ca(e,i=>{let r=i*Ye;return[(Math.sin(r)+2*Math.sin(2*r))*n,(Math.cos(r)-2*Math.cos(2*r))*n,-Math.sin(3*r)*n]},(i,r,o)=>{let s=i*Ye;return a*(1+.22*Math.sin(s*3+r*2+o)+.1*Math.sin(s*5-r*3+o*.7))})}var Pa={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.26,min:0,max:.9,label:"Deformaci\xF3n",group:"Forma"},frequency:{type:"number",default:1.35,min:.3,max:4,label:"Frecuencia",group:"Forma"},twist:{type:"number",default:0,min:0,max:1,label:"Torsi\xF3n",group:"Forma"},hue:{type:"number",default:.53,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.95,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},opacity:{type:"number",default:.85,min:.05,max:1,label:"Opacidad",group:"Apariencia"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:3,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},zn=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,bassBody:0,midFlow:0,highShimmer:0,kick:0,kickTrigger:!1,kickStrength:0}),ki={lite:{u:170,v:42},high:{u:260,v:60},ultra:{u:360,v:84}},mn=class extends Te{constructor(t,n={}){super(n),this.renderer=t,this.gl=t.gl,this.sceneFormat=Me(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new le(this.gl,{width:t.width,height:t.height,format:this.sceneFormat}),this.program=new re(this.gl,Ri,Ci,"organic:render"),this.mesh=null,this.model=new Float32Array(16),this.viewProj=new Float32Array(16),this.eye=[0,1.5,7],this.lastAudio=zn,this.motion=new Ne,this._buildMesh()}_buildMesh(){let t=ki[this.renderer.quality.name]||ki.high,n=Pi({segmentsU:t.u,segmentsV:t.v,tube:.26,scale:.95,twist:this.params.twist,seed:this.params.seed|0,variant:this.params.variant|0});this.mesh&&this.mesh.dispose(),this.mesh=new On(this.gl,n),this.vertexCount=this.mesh.vertexCount,this.triangleCount=this.mesh.indexCount/3}setParameters(t){let n=super.setParameters(t);return this.mesh&&(n.includes("seed")||n.includes("twist")||n.includes("variant"))&&this._buildMesh(),n}setAudioFeatures(t){this.lastAudio=t||zn}update(t,n=zn){super.update(t,n),this.lastAudio=n;let a=this.params,i=this.time,r=ee(),o=a.audio>0&&n.enabled?a.audio:0,s=r.effects?.organicStructures||{},c=(n.bassBody||0)*o*Number(s.body??1),l=this.motion.update(t,n,r,"organicStructures",o),u=l.kickPos*Number(s.kick??1),f=this.renderer.pointer||{x:0,y:0},m=u*Number(r.kick?.cameraDolly??.03)*8,h=c*Number(r.bassBody?.scale??.05)*2,d=7.1+Math.sin(i*.085)*.45-m-h,g=i*.09*a.speed+l.flowPhase*.12+f.x*.2;this.eye=[Math.sin(g)*d,1.35+Math.sin(i*.07)*1.1-f.y*.8,Math.cos(g)*d];let x=Dn(this.eye,[0,0,0],[0,1,0]),v=Nn(52*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,60);Bn(v,x,this.viewProj);let E=i*.055*a.speed+l.flowPhase*.1+(a.seed|0)*.01;Fi(E,this.model)}render(){let t=this.gl,n=this.params,a=this.lastAudio||zn,i=n.audio>0&&a.enabled?n.audio:0,r=ee(),o=r.effects?.organicStructures||{},s=this.motion,c=(a.bassBody||0)*i*Number(o.body??1),l=(a.midFlow||0)*i*Number(o.mid??1),u=s.kickPos*Number(o.kick??1);this.sceneTarget.bind(),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.enable(t.BLEND),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.SRC_ALPHA,t.ONE),this.program.use().set("uViewProj",this.viewProj).set("uModel",this.model).set("uTime",this.time).set("uAmplitude",n.amplitude).set("uFrequency",n.frequency).set("uSeed",(n.seed|0)%997).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uOpacity",n.opacity).set("uCamPos",this.eye).set("uKick",u*i).set("uBody",c).set("uMidFlow",l).set("uHighShimmer",(a.highShimmer||0)*i*Number(o.high??1)*Number(r.highShimmer?.porosity??1)).set("uFlowPhase",s.flowPhase).set("uWaveAmp",Number(r.midFlow?.waveAmp??.12)).set("uTwist",Number(r.midFlow?.twist??.22)*Math.sin(s.flowPhase*.35)).set("uMicroDisplace",Number(r.highShimmer?.microDisplace??.012)).set("uScale",1+u*i*.12+c*Number(r.bassBody?.scale??.05)),this.mesh.draw(),t.disable(t.BLEND),t.bindFramebuffer(t.FRAMEBUFFER,null)}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.3,bloomKnee:.24,exposure:t.exposure,vignette:.5,grain:.022,aberration:.012,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(t,n){this.sceneTarget&&this.sceneTarget.resize(t,n)}dispose(){this.program&&this.program.dispose(),this.mesh&&this.mesh.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.mesh=null,this.sceneTarget=null}};ke(mn,"schema",Pa);var Xe=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Li=`${he}
in vec2 vUv;
uniform sampler2D uScene;
uniform float uThreshold;
uniform float uKnee;
uniform float uIntensity;
out vec4 outColor;

void main() {
  vec3 c = texture(uScene, vUv).rgb;
  float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float soft = clamp(luma - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 0.0001);
  float contrib = max(soft, luma - uThreshold) / max(luma, 0.0001);
  outColor = vec4(c * contrib * uIntensity, 1.0);
}
`,_i=`${he}
in vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uDirection;
uniform int uQuality;
out vec4 outColor;

void main() {
  // 9-tap gaussian separado, con pesos sim\xE9tricos.
  float weights[5] = float[5](0.2270270270, 0.1945945946, 0.1216216216, 0.0540540541, 0.0162162162);
  vec3 sum = texture(uSource, vUv).rgb * weights[0];
  for (int i = 1; i < 5; i++) {
    if (i > uQuality) break;
    vec2 off = uDirection * float(i);
    sum += texture(uSource, vUv + off).rgb * weights[i];
    sum += texture(uSource, vUv - off).rgb * weights[i];
  }
  outColor = vec4(sum, 1.0);
}
`,Ii=`${he}
${Qt}
in vec2 vUv;
uniform sampler2D uSceneA;
uniform sampler2D uSceneB;
uniform float uMix;
uniform int uMode;
uniform vec2 uDirection;
uniform float uSeed;
out vec4 outColor;

float lumaOf(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

void main() {
  vec2 uvA = vUv;
  vec2 uvB = vUv;
  vec3 a;
  vec3 b;
  float m = clamp(uMix, 0.0, 1.0);

  if (uMode == 2) {
    // Zoom-through: A se acerca mientras B aterriza desde un zoom mayor.
    vec2 c = vUv - 0.5;
    float za = 1.0 + 0.22 * m;
    float zb = 1.22 - 0.22 * m;
    uvA = clamp(0.5 + c / za, vec2(0.0), vec2(1.0));
    uvB = clamp(0.5 + c / zb, vec2(0.0), vec2(1.0));
    a = texture(uSceneA, uvA).rgb;
    b = texture(uSceneB, uvB).rgb;
    m = smoothstep(0.0, 1.0, m);
  } else {
    a = texture(uSceneA, uvA).rgb;
    b = texture(uSceneB, uvB).rgb;
  }

  if (uMode == 1) {
    // Mezcla ponderada por luminancia: evita el doble expuesto plano.
    float la = lumaOf(a);
    float lb = lumaOf(b);
    m = clamp(m + (lb - la) * 0.12, 0.0, 1.0);
    m = smoothstep(0.0, 1.0, m);
  } else if (uMode == 3) {
    // Barrido direccional con borde suave y ruido para que no parezca un corte.
    vec2 dir = normalize(uDirection + vec2(0.0001));
    float edge = dot(vUv - 0.5, dir) + 0.5;
    float noise = (hash12(vUv * vec2(17.0, 13.0) + uSeed) - 0.5) * 0.06;
    float p = mix(-0.15, 1.15, m);
    m = 1.0 - smoothstep(p - 0.12, p + 0.12, edge + noise);
  } else if (uMode == 0) {
    m = smoothstep(0.0, 1.0, m);
  }

  outColor = vec4(mix(a, b, clamp(m, 0.0, 1.0)), 1.0);
}
`,Bi=`${he}
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uPrev;
uniform vec2 uResolution;
uniform float uTime;
uniform float uFeedback;
uniform float uDecay;
uniform float uZoom;
uniform float uRotation;
uniform float uWarp;
out vec4 outColor;

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec2 c = vUv - 0.5;
  float angle = uRotation * 0.006 + sin(uTime * 0.07) * 0.0015;
  float zoom = 1.0 - uZoom * 0.0045;
  vec2 warped = 0.5 + rot2(angle) * (c * zoom);
  // Warp barato (sin simplex): el feedback corre en media resoluci\xF3n y no
  // necesita ruido de alta frecuencia para dar la sensaci\xF3n de arrastre.
  warped += uWarp * 0.0012 * vec2(
    sin(vUv.y * 8.0 + uTime * 0.7),
    cos(vUv.x * 7.0 - uTime * 0.6)
  );

  vec3 prev = texture(uPrev, warped).rgb * uDecay;
  vec3 scene = texture(uScene, vUv).rgb;
  vec3 color = prev + scene * uFeedback;

  // Techo suave para evitar acumulaci\xF3n infinita y lavado.
  color = color / (1.0 + color * 0.55);
  color = min(color, vec3(2.2));
  outColor = vec4(color, 1.0);
}
`,Ni=`${he}
in vec2 vUv;
uniform sampler2D uSource;
out vec4 outColor;
void main() {
  outColor = texture(uSource, vUv);
}
`,Di=`${he}
${Qt}
${Mi}

in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloom0;
uniform sampler2D uBloom1;
uniform sampler2D uBloom2;
uniform vec3 uBloomWeights;
uniform float uBloomStrength;
uniform float uExposure;
uniform float uVignette;
uniform float uGrain;
uniform float uAberration;
uniform float uDuotone;
uniform vec3 uDuotoneShadow;
uniform vec3 uDuotoneMid;
uniform vec3 uDuotoneHighlight;
uniform float uTime;
uniform vec2 uResolution;
out vec4 outColor;

void main() {
  vec2 dir = vUv - 0.5;
  float ab = uAberration * dot(dir, dir);

  vec3 col;
  col.r = texture(uScene, vUv + dir * ab).r;
  col.g = texture(uScene, vUv).g;
  col.b = texture(uScene, vUv - dir * ab).b;

  vec3 bloom =
    texture(uBloom0, vUv).rgb * uBloomWeights.x +
    texture(uBloom1, vUv).rgb * uBloomWeights.y +
    texture(uBloom2, vUv).rgb * uBloomWeights.z;

  // Atm\xF3sfera: gradiente profundo detr\xE1s del tejido.
  float radial = length(dir);
  vec3 atmosphere = mix(vec3(0.016, 0.026, 0.055), vec3(0.002, 0.004, 0.010), smoothstep(0.0, 0.75, radial));
  col += atmosphere;
  col += bloom * uBloomStrength;
  col *= uExposure;
  col = acesFilm(col);
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

  // Nocturne: ramp duotono de tres paradas sobre la luminancia final.
  if (uDuotone > 0.0001) {
    float lum = clamp(dot(col, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
    lum = pow(lum, 1.22);
    lum = smoothstep(0.03, 0.97, lum);
    vec3 ramp = mix(uDuotoneShadow, uDuotoneMid, smoothstep(0.0, 0.5, lum));
    ramp = mix(ramp, uDuotoneHighlight, smoothstep(0.5, 1.0, lum));
    col = mix(col, ramp, uDuotone);
  }

  float vig = smoothstep(1.05, 0.25, length(dir) * 1.35);
  col *= mix(1.0, vig, uVignette);

  float grain = hash12(vUv * uResolution + vec2(uTime * 37.0, uTime * 53.0)) - 0.5;
  col += grain * uGrain;

  outColor = vec4(col, 1.0);
}
`;var Oi=Xe,zi=`${he}

in vec2 vUv;
uniform vec2 uResolution;
uniform float uTime;
uniform float uSpeed;
uniform float uPower;
uniform float uWarp;
uniform float uHue;
uniform float uSaturation;
uniform float uGlow;
uniform float uKick;
uniform float uSeed;
uniform int uVariant;
uniform int uSteps;
uniform int uIterations;

uniform vec3 uCamPos;
uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform vec3 uCamForward;
uniform float uTanHalfFov;

uniform float uAudioBass;
uniform float uAudioMid;
uniform float uAudioHigh;
uniform float uAudioRms;
uniform float uAudioAmount;

out vec4 outColor;

${Ke}

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

float sdTorus(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float mandelbulb(vec3 p) {
  vec3 z = p;
  float dr = 1.0;
  float r = 0.0;
  float power = uPower + uAudioBass * uAudioAmount * 1.8 + uKick * 0.7;

  for (int i = 0; i < 8; i++) {
    if (i >= uIterations) break;
    r = length(z);
    if (r > 2.0) break;

    float theta = acos(clamp(z.z / r, -1.0, 1.0));
    float phi = atan(z.y, z.x);

    dr = pow(r, power - 1.0) * power * dr + 1.0;
    float zr = pow(r, power);
    theta *= power;
    phi *= power;

    z = zr * vec3(
      sin(theta) * cos(phi),
      sin(theta) * sin(phi),
      cos(theta)
    ) + p;
  }

  return 0.5 * log(max(r, 0.0001)) * r / max(dr, 0.0001);
}

float map(vec3 p) {
  vec3 q = p;

  // Simetr\xEDa rotacional + domain warp temporal.
  q.xz = rot2(uTime * 0.05 * uSpeed + uSeed) * q.xz;
  q.xy = rot2(sin(uTime * 0.07) * 0.18) * q.xy;
  q += (uWarp + uAudioMid * uAudioAmount * 0.9 + uAudioHigh * uAudioAmount * 0.45 + uKick * 0.04) * 0.10 * vec3(
    sin(q.y * 2.1 + uTime * 0.31),
    sin(q.z * 2.3 - uTime * 0.27),
    sin(q.x * 2.5 + uTime * 0.23)
  );

  if (uVariant == 1) {
    // Nudo: toro deformado con ondas angulares.
    float a = atan(q.z, q.x);
    float radius = 0.78 + 0.09 * sin(a * 3.0 + uTime * 0.35) + uWarp * 0.05;
    q.y += 0.10 * sin(a * 5.0 - uTime * 0.4);
    return sdTorus(q.xzy, vec2(radius, 0.20));
  }

  if (uVariant == 2) {
    // Ret\xEDcula: celdas repetidas con tama\xF1o modulado.
    vec3 cell = mod(q + 0.5, 1.0) - 0.5;
    float size = 0.20 + 0.035 * sin(uTime * 0.5 + q.x * 2.0);
    return sdBox(cell, vec3(size));
  }

  if (uVariant == 3) {
    // Orbe: esfera con desplazamiento de baja frecuencia.
    float r = 0.95
      + 0.075 * sin(q.x * 4.0 + uTime * 0.3)
      + 0.055 * sin(q.y * 5.0 - uTime * 0.2)
      + 0.045 * sin(q.z * 6.0 + uTime * 0.25);
    return length(q) - r;
  }

  return mandelbulb(q * 1.05) * 0.9;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0016, 0.0);
  return normalize(vec3(
    map(p + e.xyy) - map(p - e.xyy),
    map(p + e.yxy) - map(p - e.yxy),
    map(p + e.yyx) - map(p - e.yyx)
  ));
}

void main() {
  vec2 uv = vUv * 2.0 - 1.0;
  uv.x *= uResolution.x / max(1.0, uResolution.y);

  vec3 ro = uCamPos;
  vec3 rd = normalize(
    uCamForward +
    uCamRight * uv.x * uTanHalfFov +
    uCamUp * uv.y * uTanHalfFov
  );

  float travel = 0.0;
  float dist = 1.0;
  int marched = 0;
  vec3 glow = vec3(0.0);
  vec3 glowColor = fluidColor(fract(uHue + 0.11), uSaturation);

  for (int i = 0; i < 128; i++) {
    if (i >= uSteps) break;
    vec3 p = ro + rd * travel;
    marched = i;
    dist = map(p);
    if (dist < 0.0015) break;

    // Aura volum\xE9trica: acumula luz alrededor de la superficie.
    float halo = exp(-dist * 5.5);
    glow += halo * 0.0022 * glowColor * (1.0 + uAudioHigh * uAudioAmount * 0.9);

    travel += dist * 0.92;
    if (travel > 12.0) break;
  }

  vec3 color;
  if (dist < 0.002 && travel < 12.0) {
    vec3 p = ro + rd * travel;
    vec3 n = calcNormal(p);

    vec3 lightDir = normalize(vec3(0.55, 0.9, 0.45));
    float diffuse = clamp(dot(n, lightDir), 0.0, 1.0);
    float rim = pow(1.0 - clamp(abs(dot(n, -rd)), 0.0, 1.0), 2.3);
    float pulse = 0.5 + 0.5 * sin(travel * 18.0 - uTime * 2.0 + uKick * 4.0);
    float spec = pow(clamp(dot(normalize(lightDir - rd), n), 0.0, 1.0), 42.0);

    // Oclusi\xF3n aproximada: cavidades profundas tardan m\xE1s en marchar.
    float ao = clamp(1.0 - float(marched) / float(uSteps), 0.0, 1.0);
    ao = 0.30 + 0.70 * ao;

    float hueT = fract(uHue + travel * 0.030 + n.y * 0.07 + uTime * 0.002);
    vec3 base = fluidColor(hueT, uSaturation);
    vec3 accent = fluidColor(fract(uHue + 0.10), min(1.0, uSaturation + 0.05));
    base = mix(base, accent, pow(rim, 1.4) * 0.55);

    color = base * (0.055 + diffuse * diffuse * 1.25 + rim * 1.7 + pulse * 0.12) * ao;
    color += vec3(0.72, 0.86, 1.0) * spec * 0.55;
    color += glow * 1.25;
    color *= 1.0 + uKick * 0.7 + uAudioRms * uAudioAmount * 0.4;
  } else {
    // Fondo: casi negro, con el aura volum\xE9trica del fractal.
    color = vec3(0.0015, 0.003, 0.008) + glow * 1.05;
  }

  color *= uGlow;
  outColor = vec4(color, 1.0);
}
`;var _a={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},power:{type:"number",default:7.6,min:3,max:12,label:"Potencia",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.5,label:"Warp",group:"Forma"},detail:{type:"number",default:.55,min:0,max:1,label:"Detalle",group:"Forma"},hue:{type:"number",default:.58,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.85,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.58,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.88,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:5,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},ka=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function La(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}function Ui(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}var dn=class extends Te{constructor(t,n={}){super(n),this.renderer=t,this.gl=t.gl,this.sceneFormat=Me(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new le(this.gl,{width:t.width,height:t.height,format:this.sceneFormat}),this.quad=bt(this.gl),this.program=new re(this.gl,Oi,zi,"math:raymarch"),this.lastAudio=ka,this.motion=new Ne,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this.camera={pos:[0,0,3.4],right:[1,0,0],up:[0,1,0],forward:[0,0,-1]}}setAudioFeatures(t){this.lastAudio=t||ka}update(t,n=ka){super.update(t,n),this.lastAudio=n;let a=this.params,i=this.time,r=this.renderer.pointer||{x:0,y:0},o=a.audio>0&&n.enabled?a.audio:0,s=ee(),c=s.effects?.mathematicalForms||{},l=this.motion.update(t,n,s,"mathematicalForms",o),u=(n.bassBody||0)*o*Number(c.body??1),f=(n.midFlow||0)*o*Number(c.mid??1),m=(n.highShimmer||0)*o*Number(c.high??1),h=(n.rms||0)*o,d=l.kickPos*Number(c.kick??1);this.signals={body:u,mid:f,high:m,rms:h,kickPos:d,kickFlash:n.kickFlash||0};let x=3.35-d*Number(s.kick?.cameraDolly??.03)*8-u*.5+Math.sin(i*.1)*.16,v=i*.12*a.speed+l.flowPhase*.16+r.x*.25+(a.seed|0)*.013,E=Math.sin(i*.09)*1.6+r.y*.9+f*.4,p=[Math.cos(v)*x,E,Math.sin(v)*x],y=La([-p[0],-p[1]*.55,-p[2]]),A=La(Ui(y,[0,1,0])),w=La(Ui(A,y)),M=f*.42+(n.kickFlash||0)*.12,S=Math.cos(M),R=Math.sin(M),L=[A[0]*S+w[0]*R,A[1]*S+w[1]*R,A[2]*S+w[2]*R],O=[w[0]*S-A[0]*R,w[1]*S-A[1]*R,w[2]*S-A[2]*R];this.camera={pos:p,right:L,up:O,forward:y}}getDetail(){let n=this.renderer.quality.name==="lite"?-16:0,a=Math.round(56+this.params.detail*64)+n,i=4+Math.round(this.params.detail*2);return{steps:Math.max(32,Math.min(120,a)),iterations:Math.max(3,Math.min(6,i))}}render(){let t=this.gl,n=this.params,a=this.signals,i=this.getDetail();this.sceneTarget.bind(),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE);let r=this.camera;this.program.use().set("uResolution",[this.sceneTarget.width,this.sceneTarget.height]).set("uTime",this.time).set("uSpeed",n.speed).set("uPower",n.power).set("uWarp",n.warp).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3*.01).set("uVariant",n.variant|0).set("uSteps",i.steps).set("uIterations",i.iterations).set("uCamPos",r.pos).set("uCamRight",r.right).set("uCamUp",r.up).set("uCamForward",r.forward).set("uTanHalfFov",Math.tan(48*Math.PI/360)).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),this.quad.draw(),t.bindFramebuffer(t.FRAMEBUFFER,null)}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.42,bloomKnee:.25,exposure:t.exposure,vignette:.55,grain:.02,aberration:.016,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(t,n){this.sceneTarget&&this.sceneTarget.resize(t,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};ke(dn,"schema",_a);var Vi=Xe,Gi=`${he}
in vec2 vUv;

uniform sampler2D uPrev;
uniform vec2 uResolution;
uniform float uTime;
uniform float uDt;
uniform float uDecay;
uniform float uZoom;
uniform float uRotation;
uniform float uWarp;
uniform float uDensity;
uniform float uHue;
uniform float uSaturation;
uniform float uGlow;
uniform float uSeed;
uniform int uVariant;

uniform float uAudioBass;
uniform float uAudioMid;
uniform float uAudioHigh;
uniform float uAudioRms;
uniform float uKick;
uniform float uAudioAmount;

out vec4 outColor;

${yt}
${Ke}

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec2 c = vUv - 0.5;
  float t = uTime;
  float a = uAudioAmount;

  vec3 previous = texture(uPrev, vUv).rgb;

  // Campo procedural: filamentos radiales deformados por ruido.
  vec2 q = c * (2.0 + uZoom * 0.6);
  q = rot2(t * 0.035 + uRotation * 0.4 + uSeed) * q;
  float f = fbm3(vec3(q * 1.7, t * 0.06), 4) + snoise(vec3(q * 4.0, t * 0.11)) * 0.35;
  q += uWarp * 0.09 * vec2(sin(q.y * 4.0 + t * 0.5), cos(q.x * 4.0 - t * 0.4));
  float r = length(q);

  float ring = 0.0;
  float filaments = 0.0;
  float glowMask = 0.0;

  if (uVariant == 1) {
    // Eco: anillos conc\xE9ntricos amplios.
    ring = 0.5 + 0.5 * sin(r * 30.0 - t * 0.72 + f * 2.0 + uAudioMid * a * 3.0);
    filaments = pow(ring, 14.0) * smoothstep(1.5, 0.05, r);
    filaments *= 0.6 + 0.4 * smoothstep(-0.2, 0.8, f);
    glowMask = exp(-r * 1.8) * (0.10 + uAudioRms * a * 0.22);
  } else if (uVariant == 2) {
    // Smear: estelas direccionales.
    float streak = 0.5 + 0.5 * sin(q.x * 14.0 + f * 4.0 + t * 0.6);
    filaments = pow(streak, 7.0) * smoothstep(1.4, 0.0, r);
    filaments *= 0.45 + 0.55 * (0.5 + 0.5 * sin(q.y * 6.0 - t * 0.4));
    glowMask = exp(-r * 3.4) * (0.06 + uAudioRms * a * 0.18);
  } else if (uVariant == 3) {
    // T\xFAnel: profundidad radial con anillos que se acercan.
    float depth = 0.35 / (r + 0.18);
    ring = 0.5 + 0.5 * sin(depth * 8.0 - t * 1.8 + f * 3.0 + uAudioMid * a * 4.0);
    filaments = pow(ring, 8.0) * smoothstep(1.3, 0.05, r);
    filaments *= 0.5 + 0.5 * smoothstep(-0.4, 0.7, f);
    glowMask = exp(-r * 5.0) * (0.16 + uAudioRms * a * 0.28);
  } else {
    ring = 0.5 + 0.5 * sin(r * 19.0 - t * 1.25 + f * 5.0 + uAudioMid * a * 4.0);
    filaments = pow(ring, 9.0);
    filaments *= 1.0 + uAudioBass * a * 0.9;
    filaments *= smoothstep(1.25, 0.1, r);
    filaments *= 0.4 + 0.6 * smoothstep(-0.4, 0.7, f);
    glowMask = exp(-r * 2.8) * (0.08 + uAudioRms * a * 0.25);
  }

  vec3 hueColor = fluidColor(fract(uHue + r * 0.22 + f * 0.08 + t * 0.004), uSaturation);
  vec3 emission = hueColor * (filaments * uDensity + glowMask * 0.04) * uGlow;
  emission *= 0.7 + uKick * 1.25 + uAudioHigh * a * 0.35;

  // El frame anterior se zoom-ea, rota y distorsiona suavemente.
  float variantZoom = uVariant == 3 ? 1.9 : (uVariant == 2 ? 0.35 : (uVariant == 1 ? 0.7 : 1.0));
  float variantRot = uVariant == 3 ? 1.7 : (uVariant == 2 ? 0.5 : 1.0);
  float zoom = 1.0 - uZoom * 0.0045 * variantZoom - uAudioBass * a * 0.006 - uKick * a * 0.008;
  float angle = uRotation * 0.006 * variantRot + sin(t * 0.07) * 0.0015;
  vec2 warped = 0.5 + rot2(angle) * (c * zoom);
  warped += uWarp * 0.0012 * vec2(
    snoise(vec3(vUv * 3.0, t * 0.13)),
    snoise(vec3(vUv * 3.0 + 11.3, t * 0.11))
  );
  float aberration = 0.0009 + uAudioHigh * a * 0.0016;
  vec3 prev;
  prev.r = texture(uPrev, warped + c * aberration).r;
  prev.g = texture(uPrev, warped).g;
  prev.b = texture(uPrev, warped - c * aberration).b;

  vec3 color = prev * uDecay + emission;
  // Techo suave para evitar acumulaci\xF3n infinita.
  color = color / (1.0 + color * 0.55);
  color = min(color, vec3(2.2));

  outColor = vec4(color, 1.0);
}
`;var Ba={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},decay:{type:"number",default:.93,min:.7,max:.998,label:"Persistencia",group:"Forma"},zoom:{type:"number",default:.55,min:0,max:1,label:"Zoom",group:"Forma"},rotation:{type:"number",default:.45,min:-1,max:1,label:"Rotaci\xF3n",group:"Forma"},warp:{type:"number",default:.55,min:0,max:1.5,label:"Distorsi\xF3n",group:"Forma"},density:{type:"number",default:.3,min:.05,max:1.5,label:"Densidad",group:"Forma"},hue:{type:"number",default:.62,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.85,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.7,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:9,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Ia=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),fn=class extends Te{constructor(t,n={}){super(n),this.renderer=t,this.gl=t.gl;let a=Me(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.targets=[new le(this.gl,{width:t.width,height:t.height,format:a}),new le(this.gl,{width:t.width,height:t.height,format:a})],this.index=0,this.quad=bt(this.gl),this.program=new re(this.gl,Vi,Gi,"temporal:feedback"),this.lastAudio=Ia,this.motion=new Ne,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this._clearTargets()}_clearTargets(){let t=this.gl;for(let n of this.targets)n.bind(),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT);t.bindFramebuffer(t.FRAMEBUFFER,null)}setAudioFeatures(t){this.lastAudio=t||Ia}update(t,n=Ia){super.update(t,n),this.lastAudio=n,this.dt=t;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,r=ee(),o=r.effects?.temporalVeil||{},s=this.motion.update(t,n,r,"temporalVeil",i);this.signals={body:(n.bassBody||0)*i*Number(o.body??1),mid:(n.midFlow||0)*i*Number(o.mid??1),high:(n.highShimmer||0)*i*Number(o.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(o.kick??1),kickFlash:(n.kickFlash||0)*Number(o.kick??1)}}render(){let t=this.gl,n=this.params,a=this.signals,i=this.targets[this.index],r=this.targets[1-this.index];r.bind(),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),this.program.use().set("uPrev",0).set("uResolution",[r.width,r.height]).set("uTime",this.time).set("uDt",Math.min(.05,this.dt||1/60)).set("uDecay",n.decay).set("uZoom",n.zoom*n.speed*(1+a.body*.7+a.kickPos*.5)).set("uRotation",n.rotation*n.speed*(1+a.mid*.7+a.kickFlash*.2)).set("uWarp",n.warp).set("uDensity",n.density*(1+a.body*.4+a.kickPos*.3)).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3).set("uVariant",n.variant|0).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,i.texture),this.quad.draw(),t.bindFramebuffer(t.FRAMEBUFFER,null),this.index=1-this.index}getSceneTarget(){return this.targets[this.index]}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.34,bloomKnee:.24,exposure:t.exposure,vignette:.62,grain:.018,aberration:.008,time:this.time}}onResize(t,n){for(let a of this.targets)a.resize(t,n);this._clearTargets()}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose();for(let t of this.targets)t.dispose();this.program=null,this.quad=null,this.targets=[]}};ke(fn,"schema",Ba);var Hi=`${Ei}
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec2 aStart;
layout(location = 2) in vec2 aEnd;
layout(location = 3) in float aParam;
layout(location = 4) in float aOrder;

uniform vec2 uResolution;
uniform float uAspect;
uniform float uRotation;
uniform float uScale;
uniform float uLineWidth;
uniform float uLayerTwist;

out float vDist;
out float vHalfWidth;
out float vParam;
out float vOrder;
out float vRand;

void main() {
  float angle = uRotation + uLayerTwist * (aParam - 0.5);
  float cs = cos(angle);
  float sn = sin(angle);
  mat2 rot = mat2(cs, -sn, sn, cs);

  // Correcci\xF3n de aspecto: el mandala queda circular en cualquier viewport.
  vec2 worldA = rot * aStart * uScale;
  vec2 worldB = rot * aEnd * uScale;
  worldA.x /= uAspect;
  worldB.x /= uAspect;

  vec2 p0 = worldA * uResolution * 0.5;
  vec2 p1 = worldB * uResolution * 0.5;

  vec2 delta = p1 - p0;
  float len = length(delta);
  vec2 dir = len > 0.0001 ? delta / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);

  // El quad se ensancha ~2px de m\xE1s para antialias anal\xEDtico, y se extiende
  // un poco en los extremos para que los segmentos se toquen en los nudos.
  float halfWidth = max(0.5, uLineWidth * 0.5);
  float pad = halfWidth + 2.0;
  vec2 px = mix(p0, p1, aCorner.y)
    + dir * (aCorner.y * 2.0 - 1.0) * 0.9
    + nrm * (aCorner.x * pad);
  vec2 clip = px / max(vec2(1.0), uResolution * 0.5);

  gl_Position = vec4(clip, 0.0, 1.0);
  vDist = aCorner.x * pad;
  vHalfWidth = halfWidth;
  vParam = aParam;
  vOrder = aOrder;
  vRand = fract(sin(aOrder * 127.1 + aParam * 311.7) * 43758.5453);
}
`,qi=`${he}
in float vDist;
in float vHalfWidth;
in float vParam;
in float vOrder;
in float vRand;

uniform float uTime;
uniform float uDensity;
uniform float uReveal;
uniform float uIntensity;
uniform float uHue;
uniform float uSaturation;
uniform float uAudioHigh;
uniform float uAudioRms;
uniform float uKick;
uniform float uAudioAmount;

out vec4 outColor;

${Ke}

void main() {
  // Densidad: descarta s\xF3lo conexiones y radios decorativos; la silueta
  // (c\xEDrculo exterior y anillos) se mantiene completa.
  if (vParam > 0.45 && vRand > uDensity) discard;

  float dist = abs(vDist);

  // N\xFAcleo con antialias anal\xEDtico + halo suave; el bloom cierra el glow.
  float core = 1.0 - smoothstep(vHalfWidth - 0.9, vHalfWidth + 0.9, dist);
  float outside = max(0.0, dist - vHalfWidth);
  float halo = exp(-outside * 0.85) * 0.22;

  // Trazo progresivo al entrar la escena. El orden se comprime para que
  // uReveal=1 deje visible hasta la \xFAltima l\xEDnea.
  float drawOn = vOrder * 0.82;
  float reveal = smoothstep(drawOn - 0.04, drawOn + 0.03, uReveal);

  float tremor = 0.86 + 0.14 * sin(uTime * 1.7 + vOrder * 31.0 + vParam * 9.0);
  float audioGlow = 1.0 + (uAudioRms * 0.55 + uKick * 0.25) * uAudioAmount;

  vec3 base = hsv2rgb(vec3(fract(uHue + vParam * 0.05), uSaturation * 0.72, 1.0));
  vec3 color = mix(vec3(1.0), base, 0.58);
  color += vec3(0.06, 0.03, 0.10) * halo * (0.6 + uAudioHigh * uAudioAmount);

  float intensity = (core * 1.08 + halo) * reveal * tremor * uIntensity * audioGlow;
  outColor = vec4(color * intensity, 1.0);
}
`;var $i=Object.freeze(["flower","geometry","mandala"]),at=Math.PI*2;function ji(e){return Math.max(36,Math.min(220,Math.round(e*240)))}function Vo(){let e=[],t=[];return{line(n,a,i,r,o=.5){e.push(n,a,i,r),t.push(o)},circle(n,a,i,r=.5,o=ji(i)){let s=Math.max(3,o|0);for(let c=0;c<s;c++){let l=c/s*at,u=(c+1)/s*at;this.line(n+Math.cos(l)*i,a+Math.sin(l)*i,n+Math.cos(u)*i,a+Math.sin(u)*i,r)}},polygon(n,a,i,r,o,s=.5){let c=Math.max(3,r|0),l=[];for(let u=0;u<c;u++){let f=u/c*at+o;l.push([n+Math.cos(f)*i,a+Math.sin(f)*i])}for(let u=0;u<l.length;u++){let f=l[u],m=l[(u+1)%l.length];this.line(f[0],f[1],m[0],m[1],s)}return l},result(){let n=t.length,a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=n<=1?0:i/(n-1);return{positions:new Float32Array(e),params:new Float32Array(t),orders:a,count:e.length/2,lineCount:n}}}}function Go(e,{layers:t,points:n,radius:a,phase:i}){e.circle(0,0,a,.12,192);for(let r=0;r<t;r++){let o=a*(.3+r*.16),s=i*.12+r*.11;for(let c=0;c<n;c++){let l=s+c/n*at;e.circle(Math.cos(l)*o,Math.sin(l)*o,o,.24+r*.035,ji(o))}}for(let r=0;r<n;r++){let o=i+r/n*at;e.line(0,0,Math.cos(o)*a,Math.sin(o)*a,.72)}for(let r=0;r<n;r++){let o=i+r/n*at;e.circle(Math.cos(o)*a,Math.sin(o)*a,a*.075,.82,36)}}function Ho(e,{layers:t,points:n,radius:a,phase:i}){let r=Math.max(3,n),o=Math.max(3,Math.min(6,t+1)),s=[];for(let u=0;u<o;u++){let f=a*(.16+u/(o-1)*.84),m=i+u*(at/r)*.18;s.push(e.polygon(0,0,f,r,m,.15+u*.03))}s.forEach((u,f)=>{for(let m=0;m<u.length;m++)for(let h=m+1;h<u.length;h++)(f===s.length-1||(h-m)%2===1)&&e.line(u[m][0],u[m][1],u[h][0],u[h][1],.48+f*.045)});for(let u=1;u<s.length;u++){let f=s[u-1],m=s[u];for(let h=0;h<f.length;h++){let d=f[h];for(let g of[-1,0,1]){let x=m[(h+g+m.length)%m.length];e.line(d[0],d[1],x[0],x[1],.58+u*.04)}}}let c=s[s.length-1]||[],l=Math.max(2,Math.floor(r/2));for(let u=0;u<c.length;u++){let f=c[u],m=c[(u+l)%c.length];e.line(0,0,f[0],f[1],.7),e.line(f[0],f[1],m[0],m[1],.62)}e.circle(0,0,a*1.015,.1,192)}function qo(e,{layers:t,points:n,radius:a,phase:i}){let r=Math.max(4,n),o=[];for(let c=0;c<t;c++){let l=a*(.24+c*.17),u=i+c*(at/r)*.34;o.push(e.polygon(0,0,l,r,u,.14+c*.03))}for(let c=1;c<o.length;c++){let l=o[c-1],u=o[c],f=Math.min(l.length,u.length);for(let m=0;m<f;m++)e.line(l[m][0],l[m][1],u[m][0],u[m][1],.52+c*.04)}let s=o[o.length-1]||[];for(let c=0;c<s.length;c++)e.line(0,0,s[c][0],s[c][1],.68);for(let c=0;c<s.length;c++){let l=i+c/r*at+(r%2?0:Math.PI/r);e.circle(Math.cos(l)*a,Math.sin(l)*a,a*.09,.82,40)}e.circle(0,0,a,.1,160)}function Wi(e={}){let t=Math.max(0,Math.min($i.length-1,e.pattern|0)),n=Math.max(1,Math.min(6,e.layers|0||3)),a=Math.max(4,Math.min(32,e.points|0||12)),i=Math.max(.2,Number(e.radius)||1),o=((e.seed|0||1)>>>0)%1e3/1e3*at,s=Vo();return t===0?Go(s,{layers:n,points:a,radius:i,phase:o}):t===1?Ho(s,{layers:n,points:a,radius:i,phase:o}):qo(s,{layers:n,points:a,radius:i,phase:o}),s.result()}var Na={pattern:{type:"int",default:1,min:0,max:2,label:"Patr\xF3n (flor \xB7 ret\xEDcula \xB7 m\xE1ndala)",group:"Forma"},layers:{type:"int",default:4,min:1,max:6,label:"Capas",group:"Forma"},points:{type:"int",default:6,min:4,max:32,label:"Puntos",group:"Forma"},density:{type:"number",default:.92,min:.2,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},complexity:{type:"number",default:.55,min:0,max:1,label:"Complejidad",group:"Movimiento"},lineWidth:{type:"number",default:1.45,min:.4,max:3,label:"Grosor",group:"Apariencia"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.55,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.25,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.92,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:5,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}};var $o=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),hn=class extends Te{constructor(t,n={}){super(n),this.renderer=t,this.gl=t.gl;let a=Me(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new le(this.gl,{width:t.width,height:t.height,format:a}),this.program=new re(this.gl,Hi,qi,"lineLattice:render"),this.motion=new Ne,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0},this.rotation=0,this.layerTwist=0,this.reveal=0,this.lineCount=0,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this._buildGeometry(),this.ready=!0}_buildGeometry(){let t=this.gl,n=this.params,a=Wi({pattern:n.pattern,layers:n.layers,points:n.points,seed:n.seed});this.lineCount=a.lineCount;let i=new Float32Array(a.lineCount*6);for(let o=0;o<a.lineCount;o++){let s=o*6;i[s]=a.positions[o*4],i[s+1]=a.positions[o*4+1],i[s+2]=a.positions[o*4+2],i[s+3]=a.positions[o*4+3],i[s+4]=a.params[o],i[s+5]=a.orders[o]}this.vao||(this.vao=t.createVertexArray()),t.bindVertexArray(this.vao),this.cornerBuffer||(this.cornerBuffer=t.createBuffer()),t.bindBuffer(t.ARRAY_BUFFER,this.cornerBuffer),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.vertexAttribDivisor(0,0),this.instanceBuffer||(this.instanceBuffer=t.createBuffer()),t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuffer),t.bufferData(t.ARRAY_BUFFER,i,t.DYNAMIC_DRAW);let r=24;t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,r,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,r,8),t.vertexAttribDivisor(2,1),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,1,t.FLOAT,!1,r,16),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,1,t.FLOAT,!1,r,20),t.vertexAttribDivisor(4,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null)}setParameters(t){let n=super.setParameters(t);return this.ready&&(n.includes("pattern")||n.includes("layers")||n.includes("points")||n.includes("seed"))&&this._buildGeometry(),n}setAudioFeatures(t){this.lastAudio=t}update(t,n=$o){super.update(t,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,r=ee(),o=r.effects?.lineLattice||{},s=this.motion.update(t,n,r,"lineLattice",i);this.signals={body:(n.bassBody||0)*i*Number(o.body??1),mid:(n.midFlow||0)*i*Number(o.mid??1),high:(n.highShimmer||0)*i*Number(o.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(o.kick??1)};let c=this.signals;this.rotation=this.time*.045*a.speed+c.mid*.28+c.kickPos*.035,this.layerTwist=Math.sin(this.time*.11)*.035*(.35+a.complexity)+c.mid*.09*(.4+a.complexity),this.reveal=Math.min(1,this.time/1.4)}render(){let t=this.gl,n=this.sceneTarget,a=this.params,i=this.signals,r=[n.width,n.height];n.bind(),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ONE),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE);let o=Math.max(1,this.lineCount),s=.96+i.body*.06+i.kickPos*.035,c=a.lineWidth*(1+i.high*.18);this.program.use().set("uResolution",r).set("uAspect",n.width/Math.max(1,n.height)).set("uTime",this.time).set("uRotation",this.rotation).set("uScale",s).set("uLineWidth",c).set("uLayerTwist",this.layerTwist).set("uReveal",this.reveal).set("uDensity",a.density).set("uIntensity",a.glow*(.9+i.rms*.55+i.kickPos*.25)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uAudioAmount",1),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,o),t.bindVertexArray(null),t.disable(t.BLEND),t.bindFramebuffer(t.FRAMEBUFFER,null)}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.52,bloomKnee:.24,exposure:t.exposure,vignette:.6,grain:.02,aberration:.008,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(t,n){this.sceneTarget&&this.sceneTarget.resize(t,n)}dispose(){let t=this.gl;this.program&&this.program.dispose(),this.vao&&t.deleteVertexArray(this.vao),this.cornerBuffer&&t.deleteBuffer(this.cornerBuffer),this.instanceBuffer&&t.deleteBuffer(this.instanceBuffer),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this.sceneTarget=null}};ke(hn,"schema",Na);function jo(e,t,n,a){e.fillStyle="#04060a",e.fillRect(0,0,t,n);let i=t/2,r=n/2,o=Math.min(t,n)*.33,s=e.createRadialGradient(i,r,o*.1,i,r,o*1.7);s.addColorStop(0,"rgba(90, 190, 255, 0.30)"),s.addColorStop(1,"rgba(10, 20, 40, 0)"),e.fillStyle=s,e.fillRect(0,0,t,n),e.globalCompositeOperation="lighter";let c=56;for(let l=0;l<c;l++){let f=l/c*Math.PI*2,m=Math.sin(f*3+a*1.4)*.18+Math.sin(f*5-a)*.06,h=o*(.85+m),d=i+Math.cos(f)*h,g=r+Math.sin(f)*h*.8+Math.sin(f*2+a*1.1)*o*.18,x=190+Math.sin(f+a)*26,v=1.4+(Math.sin(f*4+a*2)*.5+.5)*2.2;e.fillStyle=`hsla(${x}, 90%, 68%, 0.55)`,e.beginPath(),e.arc(d,g,v,0,Math.PI*2),e.fill()}e.globalCompositeOperation="source-over"}function Wo(e,t,n,a){e.fillStyle="#04060a",e.fillRect(0,0,t,n);let i=t/2,r=n/2,o=Math.min(t,n)*.115;e.globalCompositeOperation="lighter";for(let s=0;s<3;s++){e.beginPath();for(let c=0;c<=180;c++){let l=c/180*Math.PI*2,u=1+Math.sin(l*6+a*1.3+s)*.08,f=i+(Math.sin(l)+2*Math.sin(2*l))*o*.62*u,m=r+(Math.cos(l)-2*Math.cos(2*l))*o*.62*u;c===0?e.moveTo(f,m):e.lineTo(f,m)}e.strokeStyle=`hsla(${205+s*18}, 85%, ${60+s*8}%, ${.5-s*.12})`,e.lineWidth=1.2+s*.8,e.stroke()}e.globalCompositeOperation="source-over"}function Ko(e,t,n,a){e.fillStyle="#05040a",e.fillRect(0,0,t,n);let i=t/2,r=n/2,o=Math.min(t,n)*.42;e.globalCompositeOperation="lighter";for(let c=0;c<64;c++){let l=c/64*Math.PI*2+a*.15,u=.55+.45*Math.abs(Math.sin(l*4+a)),f=o*u*(.75+.25*Math.sin(l*7-a)),m=i+Math.cos(l)*f,h=r+Math.sin(l)*f*.9;e.fillStyle=`hsla(${250+Math.cos(l*3)*30}, 85%, 62%, 0.45)`,e.beginPath(),e.arc(m,h,1.6+u*2,0,Math.PI*2),e.fill()}let s=e.createRadialGradient(i,r,0,i,r,o);s.addColorStop(0,"rgba(140,120,255,0.28)"),s.addColorStop(1,"rgba(20,10,40,0)"),e.fillStyle=s,e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function Yo(e,t,n,a){e.fillStyle="#030408",e.fillRect(0,0,t,n);let i=t/2,r=n/2;e.globalCompositeOperation="lighter";for(let o=0;o<12;o++){let s=o/12*Math.min(t,n)*.46;e.beginPath(),e.arc(i,r,s,a*.5+o*.5,a*.5+o*.5+2.2),e.strokeStyle=`hsla(${190+o*9}, 85%, 60%, ${.55-o*.03})`,e.lineWidth=1+o%3*.7,e.stroke()}e.globalCompositeOperation="source-over"}function Xo(e,t,n,a){e.fillStyle="#04040a",e.fillRect(0,0,t,n);let i=t/2,r=n/2,o=Math.min(t,n)*.38;e.globalCompositeOperation="lighter",e.lineWidth=.8,e.strokeStyle="rgba(214, 206, 255, 0.72)",e.beginPath(),e.arc(i,r,o,0,Math.PI*2),e.stroke();for(let s=0;s<3;s++){let c=o*(.32+s*.16);for(let l=0;l<12;l++){let u=l/12*Math.PI*2+s*.11+a*.05;e.beginPath(),e.arc(i+Math.cos(u)*c,r+Math.sin(u)*c,c,0,Math.PI*2),e.strokeStyle=`rgba(190, 176, 255, ${.28+s*.1})`,e.stroke()}}e.strokeStyle="rgba(238, 232, 255, 0.82)";for(let s=0;s<12;s++){let c=s/12*Math.PI*2+a*.05;e.beginPath(),e.moveTo(i,r),e.lineTo(i+Math.cos(c)*o,r+Math.sin(c)*o),e.stroke()}e.globalCompositeOperation="source-over"}var Zt={fluidFields:{label:"Fluid Fields",family:"fluid",schema:Ra,create:(e,t)=>new un(e,t),preview:jo},organicStructures:{label:"Organic Structures",family:"organic",schema:Pa,create:(e,t)=>new mn(e,t),preview:Wo},mathematicalForms:{label:"Mathematical Forms",family:"mathematical",schema:_a,create:(e,t)=>new dn(e,t),preview:Ko},temporalVeil:{label:"Temporal Veil",family:"temporal",schema:Ba,create:(e,t)=>new fn(e,t),preview:Yo},lineLattice:{label:"Line Lattice",family:"kinetic",schema:Na,create:(e,t)=>new hn(e,t),preview:Xo}};function X(e){return Object.prototype.hasOwnProperty.call(Zt,e)}function Ki(e,t,n){let a=Zt[e];if(!a)throw new Error(`Efecto GPU desconocido: ${e}`);return a.create(t,n)}function Yi({targetFps:e=60,fpsCounter:t,onFrame:n}){let a=0,i=0,r=1e3/e,o=!1;function s(c){if(!o)return;let l=document.visibilityState==="visible",u=l?r:200,f=0;if(i>0&&(f=c-i,t&&t.tick(f)),i=c,l){In(f>0?f/1e3:1/60);try{n({now:c,fpsCounter:t,audio:ne()})}catch(m){console.error("renderLoop frame error:",m)}}a=requestAnimationFrame(s)}return{start(){o||(o=!0,i=0,a=requestAnimationFrame(s))},stop(){o=!1,a&&cancelAnimationFrame(a),a=0},isRunning(){return o}}}function Un(){let e=new Float32Array(60),t=0,n=0,a=0,i=0;return{tick(r){i=r,a=r>0?1e3/r:0,e[t]=r,t=(t+1)%60,n<60&&n++},getInstant(){return a},getFrameMs(){return i},getAvg(){if(n===0)return 0;let r=0;for(let s=0;s<n;s++)r+=e[s];let o=r/n;return o>0?1e3/o:0},getLow1Percent(){if(n===0)return 0;let r=Array.from(e.subarray(0,n)).sort((c,l)=>l-c),o=Math.max(0,Math.floor(r.length*.01)-1),s=r[o];return s>0?1e3/s:0},reset(){t=0,n=0,a=0,i=0}}}var Qo=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i,Vn=null;function Da(){if(Vn)return Vn;let e=navigator.userAgent||"",t=Qo.test(e),n="ontouchstart"in window&&window.innerWidth<=1024,a=navigator.hardwareConcurrency||4,i=navigator.deviceMemory||null,r=navigator.connection?.saveData||!1,o=t||n,s;return r?s=!0:typeof i=="number"?s=i<4||a<4:s=a<4||o,Vn={hardwareConcurrency:a,deviceMemory:i,isMobile:o,isLiteRecommended:s,saveData:r,dpr:Math.min(window.devicePixelRatio||1,o?1:1.5)},Vn}function Qe(){try{let e=localStorage.getItem("umbral-vision:lite-mode");if(e==="on")return!0;if(e==="off")return!1}catch{}return Da().isLiteRecommended}function Xi(e){try{localStorage.setItem("umbral-vision:lite-mode",e?"on":"off")}catch{}try{window.dispatchEvent(new CustomEvent("uv:lite-mode",{detail:{lite:!!e}}))}catch{}}var Qi={lite:{name:"lite",particleSize:128,maxDpr:1,renderScale:.7,minRenderScale:.5,bloomMips:1,bloomQuality:5,simSteps:1,trailLength:1,targetFrameMs:22,minFrameMs:12},high:{name:"high",particleSize:256,maxDpr:1.5,renderScale:.9,minRenderScale:.55,bloomMips:2,bloomQuality:9,simSteps:1,trailLength:1.35,targetFrameMs:19,minFrameMs:11},ultra:{name:"ultra",particleSize:512,maxDpr:2,renderScale:1,minRenderScale:.6,bloomMips:3,bloomQuality:11,simSteps:1,trailLength:1.6,targetFrameMs:15,minFrameMs:8}};function Oa(e){return Qi[e]||Qi.high}function za(e){let t=e.renderScale,n=0,a=0;return{get scale(){return t},reset(){t=e.renderScale,n=0,a=0},sample(i){if(!Number.isFinite(i)||i<=0)return!1;i>e.targetFrameMs?(n++,a=0):i<e.minFrameMs?(a++,n=0):(n=0,a=0);let r=t;return n>=45&&t>e.minRenderScale?(r=Math.max(e.minRenderScale,t-.1),n=0):a>=180&&t<1&&(r=Math.min(1,t+.05),a=0),r!==t?(t=r,!0):!1}}}var Gn=class{constructor(t={}){this.container=t.container||null,this.quality=Oa(t.quality||"high"),this.adaptive=za(this.quality),this.onScaleChange=t.onScaleChange||null,this.pointer={x:0,y:0},this.frameMs=0,this.fps=0,this.cpuMs=0,this.contextLost=!1,this.disposed=!1,this.canvas=t.canvas||document.createElement("canvas"),this.canvas.className="uv-engine-canvas",this.canvas.style.position="absolute",this.canvas.style.inset="0",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.pointerEvents="none",this.canvas.style.zIndex="0",this.canvas.setAttribute("aria-hidden","true"),this.container&&this.canvas.parentNode!==this.container&&this.container.appendChild(this.canvas);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0,desynchronized:!0});if(!n)throw this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),new Error("WebGL 2 no est\xE1 disponible en este navegador");this.gl=n,this.refreshExtensions(),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.clearColor(0,0,0,1),this._onResize=()=>this.resize(),this._onPointer=a=>{this.pointer.x=a.clientX/Math.max(1,window.innerWidth)*2-1,this.pointer.y=-(a.clientY/Math.max(1,window.innerHeight)*2-1)},window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointer,{passive:!0}),this._lastFrameTime=0,this.resize()}refreshExtensions(){let t=this.gl;t&&(this.extFloat=t.getExtension("EXT_color_buffer_float"),this.extHalfFloat=t.getExtension("EXT_color_buffer_half_float"),this.extFloatLinear=t.getExtension("OES_texture_float_linear"),t.getExtension("OES_texture_half_float_linear"))}get width(){return this.canvas.width}get height(){return this.canvas.height}get output(){return{width:this.canvas.width,height:this.canvas.height}}get aspect(){return this.canvas.width/Math.max(1,this.canvas.height)}_cssSize(){if(this.container){let t=this.container.getBoundingClientRect();if(t.width>0&&t.height>0)return{width:t.width,height:t.height};if(this.container.clientWidth>0&&this.container.clientHeight>0)return{width:this.container.clientWidth,height:this.container.clientHeight}}return{width:window.innerWidth||1,height:window.innerHeight||1}}resize(){if(this.disposed)return!1;let{width:t,height:n}=this._cssSize(),i=Math.min(window.devicePixelRatio||1,this.quality.maxDpr)*this.adaptive.scale,r=Math.max(2,Math.round(t*i)),o=Math.max(2,Math.round(n*i));return this.cssWidth=t,this.cssHeight=n,r===this.canvas.width&&o===this.canvas.height?!1:(this.canvas.width=r,this.canvas.height=o,this.gl.viewport(0,0,r,o),this.onScaleChange&&this.onScaleChange(r,o),!0)}setQuality(t){let n=Oa(t);return n.name===this.quality.name?!1:(this.quality=n,this.adaptive=za(n),this.resize(),!0)}sampleFrame(t){return!Number.isFinite(t)||t<=0?!1:(this.frameMs=this.frameMs===0?t:this.frameMs*.9+t*.1,this.fps=1e3/Math.max(1,this.frameMs),this.adaptive.sample(t)?this.resize():!1)}beginFrame(){let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clear(t.COLOR_BUFFER_BIT)}getStats(){return{fps:Math.round(this.fps*10)/10,frameMs:Math.round(this.frameMs*100)/100,cpuMs:Math.round(this.cpuMs*100)/100,width:this.canvas.width,height:this.canvas.height,cssWidth:this.cssWidth,cssHeight:this.cssHeight,scale:Math.round(this.adaptive.scale*100)/100,quality:this.quality.name}}dispose(){if(this.disposed)return;this.disposed=!0,window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointer),this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas);let t=this.gl.getExtension("WEBGL_lose_context");t&&t.loseContext(),this.gl=null}};var qc=Object.freeze(["keep","merge","refactor","retire"]),Hn=Object.freeze({fluidFields:{decision:"keep",family:"fluidFields",variant:"membrane",classic:!1,reason:"T\xE9cnica GPU propia y buena base de variantes."},lineLattice:{decision:"keep",family:"kineticGeometry",variant:"lineLattice",classic:!1,reason:"L\xEDneas finas aditivas para mandalas y ret\xEDculas Nocturne."},organicStructures:{decision:"keep",family:"organicStructures",variant:"knot",classic:!1,reason:"Mesh 3D con Fresnel y silueta propia."},mathematicalForms:{decision:"keep",family:"mathematicalForms",variant:"mandelbulb",classic:!1,reason:"Raymarch + SDF con alto techo visual."},temporalVeil:{decision:"refactor",family:"temporalSystems",variant:"veil",classic:!1,reason:"Base del feedback global y de la familia temporal."},tunnel:{decision:"refactor",family:"kineticGeometry",variant:"tunnel",classic:!0,reason:"Concepto de t\xFAnel reutilizable como variante geom\xE9trica."},spiral:{decision:"refactor",family:"kineticGeometry",variant:"spiral",classic:!0,reason:"Espiral cl\xE1sica; variante de geometr\xEDa cin\xE9tica."},mandala:{decision:"refactor",family:"kineticGeometry",variant:"mandala",classic:!0,reason:"Simetr\xEDa radial; variante de geometr\xEDa cin\xE9tica."},particles:{decision:"merge",family:"fluidFields",variant:"swarm",classic:!0,reason:"Se solapa con Fluid Fields; queda como variante y cl\xE1sico."},waves:{decision:"refactor",family:"wavesAndFields",variant:"waves",classic:!0,reason:"Base de la familia de ondas y campos."},fractal:{decision:"refactor",family:"fractalGrowth",variant:"tree",classic:!0,reason:"Recursi\xF3n ramificada; base de crecimiento fractal."},matrix:{decision:"retire",family:"classics",variant:"matrix",classic:!0,reason:"Referencia literal; no es una familia visual."},glitch:{decision:"retire",family:"classics",variant:"glitch",classic:!0,reason:"Su valor es post-proceso/transici\xF3n, no una familia."},melt:{decision:"retire",family:"classics",variant:"melt",classic:!0,reason:"Efecto puntual fuera de la taxonom\xEDa principal."},fractalGlitch:{decision:"merge",family:"fractalGrowth",variant:"glitch",classic:!0,reason:"Duplicaba el fractal con interferencias."},waveGlitch:{decision:"merge",family:"wavesAndFields",variant:"glitch",classic:!0,reason:"Duplicaba las ondas con interferencias."},sacredGeometry:{decision:"merge",family:"kineticGeometry",variant:"sacred",classic:!0,reason:"Casi id\xE9ntico a mandala; variante sagrada."},biomech:{decision:"refactor",family:"organicStructures",variant:"biomech",classic:!0,reason:"Estructura org\xE1nica; variante de Organic Structures."},dune:{decision:"merge",family:"wavesAndFields",variant:"dunes",classic:!0,reason:"Ondas + geometr\xEDa; variante de dunas."},yinYang:{decision:"retire",family:"classics",variant:"yinYang",classic:!0,reason:"S\xEDmbolo \xFAnico, no una familia."}});function j(e,t,n,a=!1){return{label:e,effect:t,structural:n,implemented:a}}var Ae=Object.freeze({fluidFields:{id:"fluidFields",label:"Fluid Fields",description:"Tejido de part\xEDculas y membranas vivas.",renderer:"webgl",effect:"fluidFields",defaultVariant:"membrane",variants:{membrane:j("Membrana","fluidFields",{topology:"open-cylinder",folds:3},!0),torus:j("Toro","fluidFields",{topology:"torus",folds:0},!0),ribbon:j("Cinta","fluidFields",{topology:"twisted-ribbon",folds:2},!0),smoke:j("Humo","fluidFields",{topology:"volume",folds:5},!0),swarm:j("Enjambre","fluidFields",{topology:"free-swarm",folds:0},!0),vortex:j("V\xF3rtice","fluidFields",{topology:"spiral-disk",folds:2},!0)}},organicStructures:{id:"organicStructures",label:"Organic Structures",description:"Membranas topol\xF3gicas transl\xFAcidas y volumen real.",renderer:"webgl",effect:"organicStructures",defaultVariant:"knot",variants:{knot:j("Nudo","organicStructures",{topology:"torus-knot",shell:"translucent"},!0),cell:j("C\xE9lula","organicStructures",{topology:"cell",shell:"membrane"},!0),coral:j("Coral","organicStructures",{topology:"coral",shell:"branched"},!0),biomech:j("Biomech","organicStructures",{topology:"biomech",shell:"segmented"},!0),bioweb:j("Bioweb","organicStructures",{topology:"cellular-web",shell:"filaments"})}},mathematicalForms:{id:"mathematicalForms",label:"Mathematical Forms",description:"Formas matem\xE1ticas volum\xE9tricas por ray marching.",renderer:"webgl",effect:"mathematicalForms",defaultVariant:"mandelbulb",variants:{mandelbulb:j("Mandelbulb","mathematicalForms",{surface:"mandelbulb",symmetry:"radial"},!0),knot:j("Nudo SDF","mathematicalForms",{surface:"torus-knot",symmetry:"none"},!0),lattice:j("Ret\xEDcula","mathematicalForms",{surface:"lattice",symmetry:"cubic"},!0),orb:j("Orbe","mathematicalForms",{surface:"sphere",symmetry:"radial"},!0)}},temporalSystems:{id:"temporalSystems",label:"Temporal Systems",description:"Estelas, acumulaci\xF3n y memoria visual.",renderer:"webgl",effect:"temporalVeil",defaultVariant:"veil",variants:{veil:j("Velo","temporalVeil",{feedback:"warp",emitters:"filaments"},!0),echo:j("Eco","temporalVeil",{feedback:"echo",emitters:"rings"},!0),smear:j("Smear","temporalVeil",{feedback:"directional",emitters:"streaks"},!0),tunnel:j("T\xFAnel temporal","temporalVeil",{feedback:"zoom",emitters:"tunnel"},!0),datamosh:j("Datamosh","temporalVeil",{feedback:"blocks",emitters:"glitch"})}},kineticGeometry:{id:"kineticGeometry",label:"Kinetic Geometry",description:"Geometr\xEDa cin\xE9tica: t\xFAneles, espirales y simetr\xEDas radiales.",renderer:"p5",effect:"tunnel",defaultVariant:"tunnel",variants:{tunnel:j("T\xFAnel","tunnel",{symmetry:"radial",motif:"ellipses"},!0),spiral:j("Espiral","spiral",{symmetry:"spiral",motif:"dots"},!0),mandala:j("M\xE1ndala","mandala",{symmetry:"radial",motif:"petals"},!0),sacred:j("Sagrada","sacredGeometry",{symmetry:"radial",motif:"polygons"},!0),flower:j("Flor","mandala",{symmetry:"radial",motif:"flower"},!0),lineLattice:j("Ret\xEDcula de l\xEDneas","lineLattice",{symmetry:"radial",motif:"line-lattice",topology:"line-segments"},!0)}},wavesAndFields:{id:"wavesAndFields",label:"Waves & Fields",description:"Ondas, dunas e interferencias sobre el plano.",renderer:"p5",effect:"waves",defaultVariant:"waves",variants:{waves:j("Olas","waves",{field:"sine-lines",motif:"layered"},!0),glitch:j("Olas Glitch","waveGlitch",{field:"sine-distorted",motif:"glitch"},!0),dunes:j("Dunas","dune",{field:"dunes",motif:"sand"},!0),interference:j("Interferencia","waves",{field:"interference",motif:"ripples"},!0)}},fractalGrowth:{id:"fractalGrowth",label:"Fractal Growth",description:"Crecimiento recursivo y estructuras ramificadas.",renderer:"p5",effect:"fractal",defaultVariant:"tree",variants:{tree:j("\xC1rbol","fractal",{growth:"recursive-tree",motif:"branches"},!0),glitch:j("\xC1rbol Glitch","fractalGlitch",{growth:"recursive-tree",motif:"glitch"},!0),coral:j("Coral","biomech",{growth:"radial",motif:"coral"},!0),tendril:j("Tendril","biomech",{growth:"radial",motif:"tendrils"},!0),lightning:j("Rel\xE1mpago","fractal",{growth:"recursive-lightning",motif:"branches"})}},classics:{id:"classics",label:"Cl\xE1sicos",description:"Efectos hist\xF3ricos conservados fuera de la taxonom\xEDa principal.",renderer:"p5",effect:"matrix",defaultVariant:"matrix",variants:{matrix:j("Matrix","matrix",{motif:"code-rain"},!0),glitch:j("Glitch","glitch",{motif:"scanlines"},!0),melt:j("Melt","melt",{motif:"dripping"},!0),yinYang:j("Yin Yang","yinYang",{motif:"symbol"},!0)}}}),Zo=Object.freeze(Object.keys(Ae));function Jt(e){return Object.prototype.hasOwnProperty.call(Ae,e)?Ae[e]:null}function Ua(e){let t=Hn[e];if(t)return t.family;for(let n of Object.values(Ae)){if(n.effect===e)return n.id;for(let a of Object.values(n.variants))if(a.effect===e)return n.id}return null}function Et(e){if(!e)return null;for(let t of Object.values(Ae))if(t.variants?.[e.variant]?.effect===e.effect)return t.id;return Ua(e.effect)}function Fe(e){let t=Hn[e];return t?t.variant:"default"}function Bt(e,t){let n=Jt(e);if(!n)return null;let a=t&&n.variants[t]?t:n.defaultVariant,i=n.variants[a];return{family:n,variantId:a,entry:i,effect:i.effect||n.effect}}function pn({includeClassics:e=!0}={}){return Zo.filter(t=>e||t!=="classics").map(t=>Ae[t])}function Zi(){return Object.keys(Hn).filter(e=>Hn[e].decision==="retire")}function Jo(e,t){let n=Jt(e);if(!n)return 0;let i=Object.keys(n.variants).indexOf(t);return i<0?0:i}function es(e,t){let n=Jt(e);if(!n)return null;let a=Object.keys(n.variants);return a[Math.max(0,Math.min(a.length-1,Number(t)|0))]||n.defaultVariant}function Ji(e,t){let n=Ua(e);return n?Jo(n,t||Fe(e)):0}function er(e,t){let n=Ua(e);return n?es(n,t):Fe(e)}var nr=Object.freeze(["dissolve","luma","zoom","wipe","feedback"]),Kc=Object.freeze(["smooth","cubic","expo","linear"]),ar=Object.freeze({dissolve:"Disolver",luma:"Luz",zoom:"Zoom",wipe:"Barrido",feedback:"Feedback"});function Va(e,t,n){return Math.min(n,Math.max(t,e))}function ir(e,t){let n=Va(Number(t)||0,0,1);switch(e){case"linear":return n;case"cubic":return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;case"expo":return n===0?0:n===1?1:n<.5?Math.pow(2,20*n-10)/2:(2-Math.pow(2,-20*n+10))/2;case"smooth":default:return n*n*(3-2*n)}}function rr(e){switch(e){case"luma":return 1;case"zoom":return 2;case"wipe":return 3;case"feedback":return 1;default:return 0}}function or(e){switch(e){case"cubic":return"cubic-bezier(0.22, 0.8, 0.25, 1)";case"expo":return"cubic-bezier(0.16, 1, 0.3, 1)";case"linear":return"linear";case"smooth":default:return"ease-in-out"}}function tr(e){return e?.effect?Et(e):null}function sr(e={}){let t=Number.isFinite(e.seed)?e.seed>>>0:null,n=e.random||(t!=null?Be(t):Math.random),a=tr(e.from),i=tr(e.to),r=!!(a&&i&&a===i),o=e.sameBackend!==!1,s=e.audio||{},c=Va((Number(s.level)||0)*.45+(Number(s.kickFlash)||0)*.35+(Number(s.bassFast)||0)*.2,0,1),l;o?r?l=["dissolve","zoom","luma"]:l=["zoom","wipe","luma","feedback","dissolve"]:l=["luma","dissolve","wipe"];let u=l.filter(E=>E!==e.lastType),f=u.length?u:l,m=f[Math.min(f.length-1,Math.floor(n()*f.length))],h=r?1500:o?2100:1400,d=r?700:o?1400:600,g=h+n()*d;g*=1-c*.24,g=Math.round(Va(g,900,3800));let x=m==="zoom"||m==="feedback"?"cubic":m==="wipe"?"expo":"smooth",v=n()*Math.PI*2;return{type:m,durationMs:g,easing:x,direction:[Math.cos(v),Math.sin(v)],seed:Math.floor(n()*2147483647),sameFamily:r,sameBackend:o,energy:Math.round(c*100)/100}}function lr(e){return e==="feedback"||e==="feedback-smear"?{amount:.2,decay:.025,zoom:.4}:e==="zoom"?{amount:.08,decay:.01,zoom:.2}:null}var cr={1:[1,0,0],2:[.62,.38,0],3:[.5,.3,.2]},qn=class{constructor(t,n,a={}){this.gl=t,this.quad=n,this.mips=Math.max(1,Math.min(3,a.mips||2)),this.format=a.hdr?"rgba16f":"rgba8",this.bloomQuality=a.bloomQuality||9,this.bright=new re(t,Xe,Li,"post:bright"),this.blur=new re(t,Xe,_i,"post:blur"),this.copy=new re(t,Xe,Ni,"post:copy"),this.mix=new re(t,Xe,Ii,"post:mix"),this.feedback=new re(t,Xe,Bi,"post:feedback"),this.composite=new re(t,Xe,Di,"post:composite"),this.levels=[],this.mixTarget=null,this.feedbackTargets=[],this.feedbackIndex=0,this.width=0,this.height=0,this.disposed=!1}resize(t,n){if(t=Math.max(1,t|0),n=Math.max(1,n|0),t===this.width&&n===this.height)return;this.width=t,this.height=n;for(let c of this.levels)c.a.dispose(),c.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=new le(this.gl,{width:t,height:n,format:this.format});for(let c of this.feedbackTargets)c.dispose();let a=Math.max(1,t>>1),i=Math.max(1,n>>1);this.feedbackTargets=[new le(this.gl,{width:a,height:i,format:this.format}),new le(this.gl,{width:a,height:i,format:this.format})],this.feedbackIndex=0;let r=this.gl;for(let c of this.feedbackTargets)c.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT);r.bindFramebuffer(r.FRAMEBUFFER,null);let o=Math.max(1,t>>1),s=Math.max(1,n>>1);for(let c=0;c<this.mips;c++)this.levels.push({a:new le(this.gl,{width:o,height:s,format:this.format}),b:new le(this.gl,{width:o,height:s,format:this.format}),width:o,height:s}),o=Math.max(1,o>>1),s=Math.max(1,s>>1)}render(t,n,a={},i=null,r=1){let o=this.gl;if(this.levels.length===0)return;i&&this.mixTarget&&(this.mixTarget.bind(),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.mix.use().set("uSceneA",0).set("uSceneB",1).set("uMix",Math.max(0,Math.min(1,r))).set("uMode",rr(a.transitionType||"dissolve")).set("uDirection",a.transitionDirection||[1,0]).set("uSeed",Number(a.transitionSeed)||0),this._bindTexture(t.texture,0),this._bindTexture(i.texture,1),this.quad.draw(),t=this.mixTarget);let s=Math.max(0,Math.min(1,Number(a.feedback??0)));if(s>0&&this.feedbackTargets.length===2){let h=this.feedbackTargets[this.feedbackIndex],d=this.feedbackTargets[1-this.feedbackIndex];d.bind(),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),this.feedback.use().set("uScene",0).set("uPrev",1).set("uResolution",[d.width,d.height]).set("uTime",a.time??0).set("uFeedback",s).set("uDecay",Math.max(.5,Math.min(.999,Number(a.feedbackDecay??.92)))).set("uZoom",Number(a.feedbackZoom??.5)).set("uRotation",Number(a.feedbackRotation??.3)).set("uWarp",Number(a.feedbackWarp??.5)),this._bindTexture(t.texture,0),this._bindTexture(h.texture,1),this.quad.draw(),t=d,this.feedbackIndex=1-this.feedbackIndex}o.disable(o.DEPTH_TEST),o.disable(o.BLEND),o.disable(o.CULL_FACE),this.levels[0].a.bind(),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.bright.use().set("uScene",0).set("uThreshold",a.bloomThreshold??.55).set("uKnee",a.bloomKnee??.25).set("uIntensity",1),this._bindTexture(t.texture,0),this.quad.draw();for(let h=0;h<this.levels.length;h++){let d=this.levels[h];if(h>0){let v=this.levels[h-1];d.a.bind(),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.copy.use().set("uSource",0),this._bindTexture(v.a.texture,0),this.quad.draw()}let g=1/d.width,x=1/d.height;d.b.bind(),o.clear(o.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[g*1.4,0]).set("uQuality",this.bloomQuality),this._bindTexture(d.a.texture,0),this.quad.draw(),d.a.bind(),o.clear(o.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[0,x*1.4]).set("uQuality",this.bloomQuality),this._bindTexture(d.b.texture,0),this.quad.draw()}o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width,n.height),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT);let l=cr[this.levels.length]||cr[1],u=this.levels[0]?.a,f=this.levels[1]?.a||u,m=this.levels[2]?.a||f;this.composite.use().set("uScene",0).set("uBloom0",1).set("uBloom1",2).set("uBloom2",3).set("uBloomWeights",l).set("uBloomStrength",a.bloomStrength??.9).set("uExposure",a.exposure??1).set("uVignette",a.vignette??.55).set("uGrain",a.grain??.035).set("uAberration",a.aberration??.012).set("uDuotone",Math.max(0,Math.min(1,Number(a.duotone??0)))).set("uDuotoneShadow",a.duotoneShadow||[.012,.01,.028]).set("uDuotoneMid",a.duotoneMid||[.32,.2,.62]).set("uDuotoneHighlight",a.duotoneHighlight||[.95,.93,1]).set("uTime",a.time??0).set("uResolution",[n.width,n.height]),this._bindTexture(t.texture,0),this._bindTexture(u?.texture??null,1),this._bindTexture(f?.texture??null,2),this._bindTexture(m?.texture??null,3),this.quad.draw()}_bindTexture(t,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,t)}dispose(){if(!this.disposed){this.disposed=!0;for(let t of this.levels)t.a.dispose(),t.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=null;for(let t of this.feedbackTargets)t.dispose();this.feedbackTargets=[],this.bright.dispose(),this.blur.dispose(),this.copy.dispose(),this.mix.dispose(),this.feedback.dispose(),this.composite.dispose()}}};function ur(e={},t=null){let n={...e,...t||{}};return t&&Number.isFinite(Number(t.bloom))&&(n.bloomStrength=Number(t.bloom)),n}var $a=2,ts=Object.freeze(["manual","generated","mutated"]),Ga=Object.freeze({mode:"procedural",hue:.56,saturation:.9}),oe=Object.freeze({bloom:.85,exposure:.98,vignette:.55,grain:.028,aberration:.014,feedback:.25,feedbackDecay:.92,duotone:0,duotoneShadow:[.012,.01,.028],duotoneMid:[.32,.2,.62],duotoneHighlight:[.95,.93,1]}),ns=Object.freeze({enabled:!0,rates:{hue:.01,warp:.015}}),Ha=0;function Se(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function as(e){return e==null?e:JSON.parse(JSON.stringify(e))}function Ze(e,t,n){return Math.min(n,Math.max(t,e))}function Re(e,t){let n=Number(e);return Number.isFinite(n)?n:t}function wt(){try{let e=globalThis.crypto;if(e&&typeof e.getRandomValues=="function"){let t=new Uint32Array(1);return e.getRandomValues(t),t[0]>>>0}}catch{}return Math.random()*4294967295>>>0}function Mt(e="sc"){Ha=(Ha+1)%16777215;let t=Math.random().toString(36).slice(2,7);return`${e}_${Date.now().toString(36)}_${Ha.toString(36)}_${t}`}function is(e){let t=Se(e)?e:{};return{...Ga,...t,hue:Ze(Re(t.hue,Ga.hue),0,1),saturation:Ze(Re(t.saturation,Ga.saturation),0,1)}}function qa(e,t){return!Array.isArray(e)||e.length!==3?t.slice():e.map((n,a)=>Ze(Re(n,t[a]),0,1))}function rs(e){let t=Se(e)?e:{},n={...oe,...t};return n.bloom=Ze(Re(n.bloom,oe.bloom),0,3),n.exposure=Ze(Re(n.exposure,oe.exposure),.1,3),n.vignette=Ze(Re(n.vignette,oe.vignette),0,1),n.grain=Ze(Re(n.grain,oe.grain),0,.2),n.aberration=Ze(Re(n.aberration,oe.aberration),0,.1),n.feedback=Ze(Re(n.feedback,oe.feedback),0,1),n.feedbackDecay=Ze(Re(n.feedbackDecay,oe.feedbackDecay),.5,.999),n.duotone=Ze(Re(n.duotone,oe.duotone),0,1),n.duotoneShadow=qa(n.duotoneShadow,oe.duotoneShadow),n.duotoneMid=qa(n.duotoneMid,oe.duotoneMid),n.duotoneHighlight=qa(n.duotoneHighlight,oe.duotoneHighlight),n}function os(e){let t=Se(e)?e:{},n=Se(t.rates)?t.rates:{};return{enabled:t.enabled!==!1,rates:{...ns.rates,...n}}}function ss(e){if(!e||!Se(e))return null;let t=Re(e.timeOffset,0);return{timeOffset:Math.max(0,t)}}function B(e={}){let t=String(e.effect||"fluidFields"),n=String(e.variant||Fe(t)),a=Math.max(0,Math.floor(Re(e.seed??e.params?.seed,1)))>>>0,i=new Date().toISOString(),r=ts.includes(e.origin)?e.origin:"manual";return{schemaVersion:$a,id:String(e.id||Mt()),name:String(e.name||""),createdAt:e.createdAt||i,updatedAt:e.updatedAt||i,origin:r,parentId:e.parentId?String(e.parentId):null,effect:t,variant:n,seed:a,params:Se(e.params)?as(e.params):{},palette:is(e.palette),post:rs(e.post),drift:os(e.drift),moment:ss(e.moment),tags:Array.isArray(e.tags)?e.tags.map(String):[],favorite:!!e.favorite}}function At(e){if(!Se(e))throw new Error("Escena inv\xE1lida: se esperaba un objeto");if(e.scene&&Se(e.scene))return At(e.scene);if(!e.state&&!e.effect)throw new Error("Escena inv\xE1lida: falta effect");if(e.state&&Se(e.state))return gn(e.state,{id:e.id,name:e.name,createdAt:e.createdAt});let t=Number(e.schemaVersion??1);if(t>$a)throw new Error(`schemaVersion ${t} no soportada (m\xE1xima ${$a})`);return B(e)}function gn(e={},t={}){let n=e.effect||"fluidFields",a=Se(e.params)?e.params:{},i=e.variant||Se(e.scene)&&e.scene.variant||Fe(n),r=e.seed??a.seed??(Se(e.scene)?e.scene.seed:void 0),o=Se(e.scene)?e.scene:{};return B({...o,effect:n,variant:i,seed:r,params:a,id:t.id||o.id,name:t.name||o.name,createdAt:t.createdAt||o.createdAt,origin:o.origin||"manual",parentId:o.parentId||null,palette:o.palette,post:o.post,drift:o.drift,moment:o.moment,tags:o.tags,favorite:o.favorite})}function $n(e){let t=B(e);return{...t.params,seed:t.seed}}function ls(e){let t=globalThis.TextEncoder,n=new t().encode(e),a="",i=32768;for(let c=0;c<n.length;c+=i)a+=String.fromCharCode(...n.subarray(c,c+i));let r=globalThis.btoa,o=globalThis.Buffer;return(typeof r=="function"?r(a):o.from(a,"binary").toString("base64")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function cs(e){let t=String(e).replace(/-/g,"+").replace(/_/g,"/"),n=t+"=".repeat((4-t.length%4)%4),a=globalThis.atob,i=globalThis.Buffer,r=typeof a=="function"?a(n):i.from(n,"base64").toString("binary"),o=Uint8Array.from(r,c=>c.charCodeAt(0)),s=globalThis.TextDecoder;return new s().decode(o)}function mr(e){let t=B(e),n={e:t.effect,r:t.variant,s:t.seed,p:t.params,l:t.palette,o:t.post,d:t.drift,m:t.moment,n:t.name||void 0};return ls(JSON.stringify(n))}function dr(e){if(!e)return null;try{let t=JSON.parse(cs(e));return!Se(t)||!t.e?null:B({effect:t.e,variant:t.r,seed:t.s,params:t.p,palette:t.l,post:t.o,drift:t.d,moment:t.m,name:t.n})}catch{return null}}var ja="fluidFields";function us(e){return!Number.isFinite(e)||e<=0?1/60:Math.min(e,.05)}function ms(e){return e&&e!=="auto"?e:Qe()?"lite":"high"}function ds(e,t=Math.random){return e==="auto"?1500+t()*2500:Math.max(0,Number(e)||0)}function fr(e={}){let{container:t=null,canvas:n=null,autoStart:a=!0,effectName:i=ja,params:r={},onStats:o=null}=e,s=ms(e.quality),c=Un(),l=null,u=null,f=null,m=null,h=null,d=null,g=null,x=null,v=!1,E=0,p=0,y=!1,A=0,w={},M={};function S(){f&&(f.dispose(),f=null),u||(u=bt(l.gl));let P=Me(l.gl,"rgba16f");f=new qn(l.gl,u,{mips:l.quality.bloomMips,hdr:P,bloomQuality:l.quality.bloomQuality}),f.resize(l.width,l.height)}function R(P,T){let z=Ki(P,l,T||r);return z.initialize(),z.onResize(l.width,l.height),z}function L(P,T){m&&(m.dispose(),m=null),h&&(h.dispose(),h=null),d=null,S(),g=P,m=R(P,T)}function O(P){if(!v)return;if(E=requestAnimationFrame(O),document.visibilityState==="hidden"){p=P;return}let T=p===0?16.67:P-p;p=P,c.tick(T);let z=us(T/1e3);In(z);let se=Ie(),be=typeof performance<"u"?performance.now():Date.now();try{V(z,se)}catch(Ce){console.error("UmbralEngine frame error:",Ce),q();return}let ve=typeof performance<"u"?performance.now():Date.now();l.cpuMs=ve-be,l.sampleFrame(T)&&(m.onResize(l.width,l.height),h&&h.onResize(l.width,l.height)),o&&P-A>500&&(A=P,o(de()))}function V(P,T=Ie()){let z=1;if(h&&d){d.elapsed+=P;let qe=Math.min(1,d.elapsed/Math.max(.001,d.duration));z=ir(d.easing||"smooth",qe),h.setAudioFeatures?.(T),h.update(P,T),h.render(l)}m.setAudioFeatures?.(T),m.update(P,T),m.render(l);let se=h?h.getSceneTarget():null,be=m.getSceneTarget(),ve=x?.palette?.mode,ze=ve&&ve!=="procedural"?x.post:null,Ce=m.getPostParams(),Ue=ur(Ce,ze),Pe=T.enabled?m.params?.audio??1:0,Ve=ee(),rt=Number(Ve.volume?.exposure??.2),Ut=Number(Ve.volume?.bloom??.15),tn=Number(Ve.kick?.bloomPulse??.18),Ge=Ve.feedback||{},et=qe=>Math.min(1,Math.max(0,Number(qe)||0)),He={exposure:(Ue.exposure??1)*(1+(T.rms*rt+T.kickFlash*rt*.6)*Pe),bloomStrength:(Ue.bloomStrength??1)*(1+(T.high*.3+T.rms*Ut+T.kickFlash*tn)*Pe),feedback:et((Ue.feedback??Ge.amount??.25)+((T.bassFast||0)*Number(Ge.bassZoom??.35)*.22+(T.kickFlash||0)*.12)*Pe),feedbackDecay:Math.min(.999,Math.max(.5,(Ue.feedbackDecay??Ge.decay??.92)-(T.kick||0)*Number(Ge.kickDecay??.035)*Pe)),feedbackZoom:Math.max(0,(Ue.feedbackZoom??Ge.zoom??.5)+(T.bassFast||0)*Number(Ge.bassZoom??.35)*Pe),feedbackRotation:(Ue.feedbackRotation??Ge.rotation??.3)+(T.midFast||0)*Number(Ge.midRotation??.4)*Pe,feedbackWarp:Math.max(0,(Ue.feedbackWarp??Ge.warp??.5)+(T.highFast||0)*Number(Ge.highWarp??.25)*Pe)},Ct=lr(d?.type);Ct&&(He.feedback=et(He.feedback+Ct.amount),He.feedbackDecay=Math.min(.985,He.feedbackDecay+Ct.decay),He.feedbackZoom=Math.max(0,He.feedbackZoom+Ct.zoom));let dt={...Ue,...He,...w};Number.isFinite(Ce.feedbackCap)&&(dt.feedback=Math.min(dt.feedback??Ce.feedbackCap,Ce.feedbackCap)),f.render(se||be,l.output,{...dt,transitionType:d?.type||"dissolve",transitionDirection:d?.direction||[1,0],transitionSeed:d?.seed||0,transitionProgress:z},se?be:null,z),h&&d&&d.elapsed>=d.duration&&(h.dispose(),h=null,d=null)}function W(){y||v||(v=!0,p=0,O(typeof performance<"u"?performance.now():Date.now()))}function q(){v=!1,E&&cancelAnimationFrame(E),E=0}function N(P){return ds(P)}function I(P){let T={...P||{}};return delete T.variant,delete T.seed,T}function k(P=null){let T=m?m.getParameters():{},z=er(g,T.variant??0);return B({...P||x||{},effect:g,variant:z,seed:T.seed??1,params:I(T)})}function U(P,T,z={}){if(!X(P))throw new Error(`Efecto GPU desconocido: ${P}`);if(P===g)return T&&m.setParameters(T),x=z.scene?B({...z.scene,effect:P}):k(),m;g&&m&&(M[g]=m.getParameters());let se=N(z.transitionMs??0),be=m,ve=g,ze=R(P,{...r,...M[P]||{},...T||{}});return be&&se>0?(h&&h.dispose(),h=be,d={from:ve,to:P,elapsed:0,duration:se/1e3,type:z.transitionType||"dissolve",easing:z.transitionEasing||"smooth",direction:z.transitionDirection||[1,0],seed:z.transitionSeed||0}):be&&(be.dispose(),d=null,h=null),m=ze,g=P,x=z.scene?B({...z.scene,effect:P}):k(),m}function Y(P,T={}){let z=B(P);if(!X(z.effect))throw new Error(`La escena usa un efecto no-GPU: ${z.effect}`);let se=Ji(z.effect,z.variant),be={...$n(z),variant:se},ve=N(T.transitionMs??0);if(z.effect===g&&m&&ve>0){M[g]=m.getParameters();let ze=m,Ce=R(z.effect,{...r,...M[z.effect]||{},...be});return h&&h.dispose(),h=ze,d={from:g,to:z.effect,elapsed:0,duration:ve/1e3,type:T.transitionType||"dissolve",easing:T.transitionEasing||"smooth",direction:T.transitionDirection||[1,0],seed:T.transitionSeed||0},m=Ce,x=B({...z,effect:z.effect,variant:z.variant,seed:z.seed}),x}return U(z.effect,be,{...T,scene:z}),x=B({...z,effect:z.effect,variant:z.variant,seed:z.seed}),x}function ae(){return m?k():null}function ie(P){if(!m)return[];let T=m.setParameters(P);return h&&h.setParameters(P),T.length&&(x=k()),T}function te(){return m?m.getParameters():{}}function Z(){return m?m.getSchema():{}}function ue(P){if(!l.setQuality(P))return;let T=m?m.getParameters():r;L(g,T)}function me(P){Object.assign(w,P||{})}function de(){return{...l.getStats(),effect:g,particleSize:m?.particleSize||0,particleCount:m?.particleCount||0,activeParticles:m?.particleCount?Math.floor(m.particleCount*(m.params.density??1)):0,transitioning:!!d,transitionFrom:d?.from||null,transitionType:d?.type||null,transitionProgress:d?Math.round(d.elapsed/d.duration*100)/100:1,renderer:"webgl2"}}function it(){l&&(l.canvas.style.display="block",W())}function mt(){l&&(q(),h&&(h.dispose(),h=null),d=null,l.canvas.style.display="none")}function xe(P){P.preventDefault(),q(),l.contextLost=!0,l.canvas.dispatchEvent(new CustomEvent("uv:engine-context-lost"))}function Rt(){l.contextLost=!1;let P=g||ja,T=(z=0)=>{if(!y){l.refreshExtensions?.();try{let se=m?m.getParameters():r;L(P,se),l.resize(),m.onResize(l.width,l.height),W()}catch(se){if(z<3){setTimeout(()=>T(z+1),120);return}console.error("No se pudo restaurar el contexto WebGL:",se),window.dispatchEvent(new CustomEvent("uv:engine-restore-failed",{detail:{error:se}}))}}};typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>T(0)):T(0)}function _(){y||(y=!0,q(),pe(),m&&m.dispose(),m=null,x=null,h&&h.dispose(),h=null,f&&f.dispose(),f=null,u&&u.dispose(),u=null,l&&(l.canvas.removeEventListener("webglcontextlost",xe),l.canvas.removeEventListener("webglcontextrestored",Rt),l.dispose()),l=null)}l=new Gn({container:t,canvas:n,quality:s,onScaleChange:(P,T)=>{f&&f.resize(P,T),m&&m.onResize(P,T),h&&h.onResize(P,T)}}),l.canvas.addEventListener("webglcontextlost",xe,!1),l.canvas.addEventListener("webglcontextrestored",Rt,!1);function K(P){let T=P?.detail?.lite??Qe();ue(T?"lite":"high")}window.addEventListener("uv:lite-mode",K);let pe=()=>window.removeEventListener("uv:lite-mode",K);try{L(i||ja,r)}catch(P){throw f&&f.dispose(),f=null,u&&u.dispose(),u=null,window.removeEventListener("uv:lite-mode",K),l.dispose(),l=null,P}return a&&W(),{get canvas(){return l?.canvas||null},get gl(){return l?.gl||null},get renderer(){return l},get effect(){return m},get currentEffect(){return g},get currentScene(){return x?B(x):null},get transitioning(){return!!d},get running(){return v},get fpsCounter(){return c},start:W,stop:q,show:it,hide:mt,renderFrame:V,setEffect:U,setScene:Y,getScene:ae,setParameters:ie,getParameters:te,getSchema:Z,setQuality:ue,setPostParams:me,getStats:de,dispose:_}}function Ka(e,t){return!(e&&t)}function Wa(e){e&&(e.parentNode?e.parentNode.removeChild(e):e.remove?.())}function hr(e={}){let t=e.source;if(!t||!t.width||!t.height)return null;let n=e.container||document.body,a=n.ownerDocument||document,i=Math.max(0,Number(e.durationMs)||0),r=e.easing||"ease-in-out",o=e.type||"dissolve",s;try{s=a.createElement("canvas")}catch{return null}s.width=t.width,s.height=t.height,s.className="uv-backend-crossfade",s.setAttribute("aria-hidden","true"),s.style.position="fixed",s.style.inset="0",s.style.width="100%",s.style.height="100%",s.style.zIndex="5",s.style.pointerEvents="none",s.style.opacity="1",s.style.transformOrigin="center",s.style.willChange="opacity, transform, clip-path",s.style.transition=`opacity ${i}ms ${r}, transform ${i}ms ${r}, clip-path ${i}ms ${r}`,o==="wipe"&&(s.style.clipPath="inset(0 0 0 0)");let c;try{c=e.contextFactory?e.contextFactory(s):s.getContext("2d")}catch{c=null}if(!c)return null;try{c.drawImage(t,0,0)}catch{return Wa(s),null}n.appendChild(s);let l=e.requestFrame||(typeof requestAnimationFrame=="function"?requestAnimationFrame:d=>setTimeout(d,16)),u=e.setTimeoutFn||(typeof setTimeout=="function"?setTimeout:d=>d()),f=!1,m=!1;function h(){m||(m=!0,o==="zoom"?(s.style.transform="scale(1.08)",s.style.opacity="0"):o==="wipe"?s.style.clipPath="inset(0 0 0 100%)":s.style.opacity="0")}return{canvas:s,finish(){f||(f=!0,l(()=>l(h)),u(h,80),u(()=>Wa(s),i+160))},cancel(){f||(f=!0,Wa(s))}}}var vn=null,gr=null,Nt=null,ge=null,De=null,bn=null,G=null,jn=null,ut=null,Je=null,Kn={isLite:!1},St=!1,pr=null,Dt=null,fs=Da();function Ya(){Kn={...Kn,isLite:Qe()}}function hs(){ut&&(ut.style.display="none"),De&&De.stop()}function vr(){ut&&(ut.style.display="block")}function br(){return document.querySelector("#generator main")||document.body}function ps(){return G?.canvas&&G.canvas.style.display!=="none"?G.canvas:ut&&ut.style.display!=="none"?ut:G?.canvas||ut}function yr(e){Dt&&(Dt.cancel(),Dt=null);let t=ps();t&&(Dt=hr({source:t,durationMs:e.transitionMs,easing:or(e.transitionEasing),type:e.transitionType,container:document.body}))}function Wn(){Dt&&(Dt.finish(),Dt=null)}function xr(e,t={}){if(!ge)return{transitionMs:0};if(t.transitionMs===0)return{...t,transitionMs:0};if(t.transitionType&&Number.isFinite(Number(t.transitionMs)))return{...t};let n=X(ge),a=X(e),i=Xn(),r=B({effect:e,variant:Fe(e)}),o=sr({from:i,to:r,audio:Ie(),lastType:pr,sameBackend:n===a});return pr=o.type,{...o,transitionMs:t.transitionMs==="auto"||t.transitionMs==null?o.durationMs:t.transitionMs,transitionType:t.transitionType||o.type,transitionEasing:t.transitionEasing||o.easing,transitionDirection:t.transitionDirection||o.direction,transitionSeed:t.transitionSeed??o.seed}}function Xa(e,t=null,n={}){if(!Zt[e]){console.warn("Efecto GPU no encontrado:",e);return}if(vn&&hs(),jn=t||jn||br(),G){let a=G.currentEffect===e,i=G.running;G.setEffect(e,void 0,{transitionMs:a||!i?0:n.transitionMs??1e3,transitionType:n.transitionType,transitionEasing:n.transitionEasing,transitionDirection:n.transitionDirection,transitionSeed:n.transitionSeed}),G.show(),bn=G.fpsCounter}else{try{G=fr({container:jn,effectName:e,quality:Qe()?"lite":"auto"})}catch(a){console.error("No se pudo iniciar el motor GPU:",a),G=null,typeof window<"u"&&typeof window.dispatchEvent=="function"&&window.dispatchEvent(new CustomEvent("uv:engine-unavailable",{detail:{effectName:e,error:a}}));return}bn=G.fpsCounter}Nt=null,ge=e,Je=G?.getScene?.()||B({effect:e,variant:Fe(e)}),St&&G&&G.stop()}function gs(e,t=null){if(typeof p5>"u"){console.warn("p5.js no est\xE1 cargado \u2014 el visualizador requiere p5");return}if(ct[e]||(console.warn("Efecto no encontrado:",e),e="tunnel"),G&&G.hide(),vr(),Ya(),!vn){vn=new p5(n=>{n.setup=function(){let a=n.createCanvas(window.innerWidth,window.innerHeight),i=br();a&&a.elt&&i&&a.elt.parentNode!==i&&i.appendChild(a.elt),ut=a&&a.elt?a.elt:null;let r=fs.isMobile?1:1.5;n.pixelDensity(Math.min(window.devicePixelRatio||1,r)),n.colorMode(n.HSB,360,100,100),n.stroke(255),n.noFill()},n.windowResized=function(){n.resizeCanvas(window.innerWidth,window.innerHeight)},Ya(),ge=e,Je=B({effect:e,variant:Fe(e)}),gr=n,Nt=ct[e](n),bn=Un(),De=Yi({targetFps:60,fpsCounter:bn,onFrame:()=>{Nt&&Nt.draw&&(Kn.variant=Je?.variant,Nt.draw(Kn))}}),De.start(),St&&De.stop(),n.draw=function(){}},t||jn||null);return}Er(e)}function Yn(e="tunnel",t=null){if(X(e)){Xa(e,t);return}gs(e,t)}function Er(e,t={}){let n=X(e);if(!n&&!ct[e]){console.warn("Efecto no encontrado:",e);return}let a=xr(e,t),i=X(ge);if(!!ge&&Ka(i,n)&&a.transitionMs>0&&yr(a),n){Xa(e,null,a),Wn();return}if(!vn){Yn(e),Wn();return}G&&G.hide(),vr(),Ya();let o=gr||vn;ge=e,Nt=ct[e](o),Je=B({effect:e,variant:Fe(e)}),De&&!De.isRunning()&&!St&&De.start(),St&&G&&G.stop(),Wn()}function Qa(e,t={}){let n=B(e);if(!X(n.effect)&&!ct[n.effect])return console.warn("Efecto no encontrado:",n.effect),null;let a=xr(n.effect,t),i=X(ge),r=X(n.effect);return r?(!!ge&&Ka(i,r)&&a.transitionMs>0&&yr(a),Xa(n.effect,null,a),G&&G.setScene(n,a),ge=n.effect,Nt=null,Je=n,Wn(),n):(Er(n.effect,a),ge=n.effect,Je=n,n)}function Xn(){return ge?X(ge)&&G?(Je=G.getScene(),Je):Je&&Je.effect===ge?B(Je):B({effect:ge,variant:Fe(ge)}):null}function wr(e){return St=!!e,St?(G&&G.stop(),De&&De.stop()):X(ge)&&G?G.show():De&&De.start(),St}function Mr(){return St}function Tt(e){return G?G.setParameters(e):[]}function en(){return G?G.getParameters():{}}function Ar(){return G?G.getSchema():{}}function Qn(){return G?G.getStats():null}function Za(){return G}function Sr(){return G?G.fpsCounter:bn}var Zn=null,Tr=!1,Jn=null;function Fr(e,t,n){if(Ja(),!t||t.length===0){console.warn("No hay efectos disponibles para transici\xF3n");return}Jn=n,Tr=!0;let a=0;Zn=setInterval(()=>{Jn&&(a=(a+1)%t.length,Jn(t[a]))},e)}function Ja(){Zn&&(clearInterval(Zn),Zn=null),Tr=!1,Jn=null}var ei=["1","2","3","4","5","6","7","8","9","0","-","="],vs={tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",particles:"Part\xEDculas",waves:"Olas",fractal:"Fractal",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"Fractal Glitch",waveGlitch:"Wave Glitch",sacredGeometry:"Geometr\xEDa Sagrada",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang",fluidFields:"Fluid Fields",organicStructures:"Organic Structures",mathematicalForms:"Mathematical Forms",temporalVeil:"Temporal Veil"};function Pr(e,t,n,a={}){if(!e||!t)return null;let i={...vs,...a.labels||{}},r=Object.keys(t),o=Array.isArray(a.order)&&a.order.length>0?a.order.filter(g=>r.includes(g)).concat(r.filter(g=>!a.order.includes(g))):r.sort(),s=ys(),c=new Map,l=new Set(a.classicNames||[]);for(let g of o){let x=document.createElement("button");if(x.className=`thumb${l.has(g)?" is-classic":""}`,x.type="button",x.setAttribute("aria-label",i[g]||g),x.setAttribute("aria-pressed","false"),x.dataset.effectName=g,l.has(g)){let y=document.createElement("span");y.className="thumb-classic-badge",y.textContent="Cl\xE1sico",x.appendChild(y)}let v=ei[c.size];if(v){let y=document.createElement("span");y.className="thumb-key",y.textContent=v,x.appendChild(y)}let E=document.createElement("span");if(E.className="thumb-label",E.textContent=i[g]||g,x.appendChild(E),!s){let y=document.createElement("canvas");y.width=80,y.height=80,x.appendChild(y)}x.addEventListener("click",()=>n?.(g)),e.appendChild(x);let p=x.querySelector("canvas");if(c.set(g,{btn:x,preview:p}),p){let y=t[g],A=p.getContext("2d");if(A&&y)try{if(typeof y.preview=="function")y.preview(A,p.width,p.height,.6);else{let w=Rr(p),M=y(w);for(let S=0;S<4;S++)M.draw()}}catch{}}}let u=null,f=null,m=g=>{h(),f=g;let{preview:x}=c.get(g)||{},v=t[g];if(!x||!v)return;if(typeof v.preview=="function"){let S=x.getContext("2d"),R=0,L=O=>{if(f===g){try{v.preview(S,x.width,x.height,O/1e3)}catch{return}R=requestAnimationFrame(L)}};R=requestAnimationFrame(L),u=()=>{f=null,cancelAnimationFrame(R)};return}let E=Rr(x),p=v(E),y=0,A=1e3/5,w=0,M=S=>{if(f===g){if(S-y>=A){y=S;try{p.draw()}catch{return}}w=requestAnimationFrame(M)}};w=requestAnimationFrame(M),u=()=>{f=null,cancelAnimationFrame(w)}},h=()=>{u&&u(),u=null};return{highlight:g=>{if(c.has(g)){for(let[x,{btn:v}]of c)v.setAttribute("aria-pressed",x===g?"true":"false");m(g)}},stopPreview:h,getNames:()=>o,getKey:g=>{let x=o.indexOf(g);return x>=0&&x<ei.length?ei[x]:null},destroy:()=>{h(),e.innerHTML=""}}}function Rr(e){let t=e.getContext("2d"),n=e.width,a=e.height,i=()=>{},r={mode:"RGB",maxR:255,maxG:255,maxB:255},o={on:!1,r:0,g:0,b:0,a:255};return{width:n,height:a,background:(s,c)=>{let l=typeof c=="number"?c:255;t.fillStyle=`rgba(0, 0, 0, ${l/255})`,t.fillRect(0,0,n,a)},noFill:()=>{o.on=!1,t.fillStyle="transparent"},fill:(s,c,l,u)=>{o.on=!0,o.r=s,o.g=c,o.b=l,o.a=u??255,t.fillStyle=Cr(r,s,c,l,o.a)},stroke:(s,c,l,u)=>{t.strokeStyle=Cr(r,s,c,l,u??255)},strokeWeight:s=>{t.lineWidth=s},colorMode:(s,c,l,u)=>{r.mode=s,r.maxR=c??255,r.maxG=l??c??255,r.maxB=u??c??255},translate:(s,c)=>{t.translate(s,c)},push:()=>{t.save()},pop:()=>{t.restore()},rotate:s=>{t.rotate(s)},ellipse:(s,c,l,u)=>{t.beginPath(),t.ellipse(s,c,l/2,u/2,0,0,Math.PI*2),o.on&&t.fill(),t.stroke()},line:(s,c,l,u)=>{t.beginPath(),t.moveTo(s,c),t.lineTo(l,u),t.stroke()},point:(s,c)=>{t.fillRect(s,c,1,1)},rect:(s,c,l,u)=>{t.strokeRect(s,c,l,u),o.on&&t.fillRect(s,c,l,u)},beginShape:i,endShape:i,vertex:(s,c)=>{t.lineTo(s,c)},PI:Math.PI,TWO_PI:Math.PI*2,HALF_PI:Math.PI/2,HSB:"HSB",RGB:"RGB",DEGREES:"degrees",RADIANS:"radians",createCanvas:i}}function Cr(e,t,n,a,i){let r=(o,s)=>s===255?o:o/s*255;return e.mode==="HSB"?bs(t,n,a,i):`rgba(${r(t,e.maxR)}, ${r(n,e.maxG)}, ${r(a,e.maxB)}, ${i/255})`}function bs(e,t,n,a){e=(e%360+360)%360/360,t=Math.min(1,Math.max(0,t/100));let i=Math.min(1,Math.max(0,n/100)),r=Math.floor(e*6),o=e*6-r,s=i*(1-t),c=i*(1-o*t),l=i*(1-(1-o)*t),u,f,m;switch(r%6){case 0:u=i,f=l,m=s;break;case 1:u=c,f=i,m=s;break;case 2:u=s,f=i,m=l;break;case 3:u=s,f=c,m=i;break;case 4:u=l,f=s,m=i;break;case 5:u=i,f=s,m=c;break}return`rgba(${Math.round(u*255)}, ${Math.round(f*255)}, ${Math.round(m*255)}, ${a/255})`}function ys(){try{let e=navigator.deviceMemory;if(typeof e=="number"&&e<4)return!0;let t=navigator.hardwareConcurrency;if(typeof t=="number"&&t<4)return!0;let n=navigator.connection;if(n&&n.saveData)return!0}catch{}return!1}var kr={play:["M8 5.5v13l11-6.5z"],pause:["M8 5v14","M16 5v14"],prev:["M18 6l-9 6 9 6z","M6 6v12"],next:["M6 6l9 6-9 6z","M18 6v12"],mic:["M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3z","M6 11a6 6 0 0 0 12 0","M12 17v4","M9 21h6"],camera:["M4 8h3l2-2h6l2 2h3v11H4z","M12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"],share:["M12 16V4","M7 9l5-5 5 5","M5 14v5h14v-5"],bookmark:["M6 4h12v17l-6-4-6 4z"],expand:["M4 9V4h5","M20 9V4h-5","M4 15v5h5","M20 15v5h-5"],collapse:["M9 4v5H4","M15 4v5h5","M9 20v-5H4","M15 20v-5h5"],chevron:["M8 10l4 4 4-4"],sliders:["M4 7h10","M18 7h2","M4 12h4","M12 12h8","M4 17h12","M20 17h0","M16 5v4","M10 10v4","M16 15v4"],cube:["M12 3l8 4.5v9L12 21l-8-4.5v-9z","M12 12l8-4.5","M12 12L4 7.5","M12 12v9"],wave:["M3 14c3 0 3-6 6-6s3 8 6 8 3-6 6-6"],circle:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],dice:["M5 5h14v14H5z","M9 9h.01","M15 9h.01","M12 12h.01","M9 15h.01","M15 15h.01"],reset:["M4 10a8 8 0 1 1 2 7","M4 4v6h6"],close:["M6 6l12 12","M18 6L6 18"],menu:["M4 7h16","M4 12h16","M4 17h16"],grid:["M4 4h6v6H4z","M14 4h6v6h-6z","M4 14h6v6H4z","M14 14h6v6h-6z"],info:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 11v5","M12 8h.01"],moon:["M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"],trash:["M5 7h14","M9 7V5h6v2","M7 7l1 13h8l1-13"],sparkle:["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"],external:["M14 4h6v6","M20 4l-9 9","M11 5H5v14h14v-6"]};function ce(e,t=16){let n="http://www.w3.org/2000/svg",a=document.createElementNS(n,"svg");a.setAttribute("viewBox","0 0 24 24"),a.setAttribute("width",String(t)),a.setAttribute("height",String(t)),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),a.setAttribute("aria-hidden","true"),a.classList.add("uv-icon");let i=kr[e]||kr.circle;for(let r of i){let o=document.createElementNS(n,"path");o.setAttribute("d",r),a.appendChild(o)}return a}var xs=new Set(["seed"]),Lr=["Forma","Movimiento","Apariencia","Comportamiento"],Es={Forma:"cube",Movimiento:"wave",Apariencia:"circle",Comportamiento:"sliders"};function _r(e,{onChange:t=null,emptyText:n=null}={}){if(!e)return{refresh(){},destroy(){}};let a=document.createElement("div");a.className="uv-params-list",a.id="effect-params-list";let i=document.createElement("div");i.className="uv-params-actions";let r=document.createElement("button");r.type="button",r.className="uv-btn uv-btn-quiet",r.append(ce("reset",14),document.createTextNode("Reiniciar")),i.appendChild(r),e.append(a,i),e.hidden=!0;let o=null,s={};function c(){t&&t(en())}function l(d,g,x){let v=document.createElement("div");v.className="uv-param-row";let E=document.createElement("label");E.textContent=g.label||d,E.htmlFor=`uv-param-${d}`;let p=document.createElement("input");p.type="range",p.id=`uv-param-${d}`,p.min=String(g.min??0),p.max=String(g.max??1),p.step=g.type==="int"?"1":"0.01",p.value=String(x),d==="hue"&&(p.dataset.kind="hue");let y=()=>{let w=Number(p.min)||0,M=Number(p.max)||1,S=M===w?0:(Number(p.value)-w)/(M-w)*100;p.style.setProperty("--fill",`${S}%`)};y();let A=document.createElement("span");return A.className="uv-param-value",A.textContent=g.type==="int"?String(x):Number(x).toFixed(2),p.addEventListener("input",()=>{let w=Number(p.value);Tt({[d]:w}),A.textContent=g.type==="int"?String(w):w.toFixed(2),y(),c()}),v.append(E,p,A),v}function u(d,g,x){let v=document.createElement("div");v.className="uv-param-row uv-param-toggle";let E=document.createElement("label");E.textContent=g.label||d,E.htmlFor=`uv-param-${d}`;let p=document.createElement("span");p.className="uv-switch";let y=document.createElement("input");y.type="checkbox",y.id=`uv-param-${d}`,y.checked=!!x;let A=document.createElement("span");return A.className="uv-switch-track",p.append(y,A),y.addEventListener("change",()=>{Tt({[d]:y.checked}),c()}),v.append(E,p),v}function f(d,g){let x=document.createElement("div");x.className="uv-param-row uv-param-seed";let v=document.createElement("label");v.textContent=d.label||"Seed";let E=document.createElement("span");E.className="uv-seed-value",E.textContent=String(g);let p=document.createElement("button");return p.type="button",p.className="uv-btn uv-btn-icon",p.title="Nueva seed",p.setAttribute("aria-label","Nueva seed"),p.appendChild(ce("dice",15)),p.addEventListener("click",()=>{let y=Math.floor(Math.random()*1e5);Tt({seed:y}),E.textContent=String(y),c()}),x.append(v,E,p),x}function m(d,g,x){let v=document.createElement("section");v.className="uv-param-group";let E=document.createElement("button");E.type="button",E.className="uv-param-group-head",E.setAttribute("aria-expanded","true"),E.append(ce(Es[d]||"sliders",14));let p=document.createElement("span");p.textContent=d,E.appendChild(p),E.appendChild(ce("chevron",14));let y=document.createElement("div");y.className="uv-param-group-body";for(let[A,w]of g)w.type==="boolean"?y.appendChild(u(A,w,x[A]??w.default)):xs.has(A)?y.appendChild(f(w,x[A]??w.default)):y.appendChild(l(A,w,x[A]??w.default));return E.addEventListener("click",()=>{let A=E.getAttribute("aria-expanded")!=="false";E.setAttribute("aria-expanded",String(!A)),y.hidden=A}),v.append(E,y),v}function h(){a.innerHTML="",s=Ar();let d=en(),g=Object.entries(s);if(i.hidden=g.length===0,g.length===0){let E=document.createElement("p");E.className="uv-params-empty",E.textContent=n||"Este efecto no expone par\xE1metros en vivo.",a.appendChild(E);return}let x=new Map;for(let[E,p]of g){let y=p.group||"Par\xE1metros";x.has(y)||x.set(y,[]),x.get(y).push([E,p])}let v=[...x.keys()].sort((E,p)=>{let y=Lr.indexOf(E),A=Lr.indexOf(p);return(y<0?99:y)-(A<0?99:A)});for(let E of v)a.appendChild(m(E,x.get(E),d))}return r.addEventListener("click",()=>{if(!o)return;let d={};for(let[g,x]of Object.entries(s))d[g]=x.default;Tt(d),h(),c()}),{refresh(d){if(o=d,!d||!X(d)){e.hidden=!0,a.innerHTML="",s={};return}e.hidden=!1,h()},getEffectName(){return o},destroy(){e.hidden=!0,a.innerHTML=""}}}var ws=[{label:"Kick",path:"kick.depth",min:0,max:1.5,step:.01,digits:2},{label:"Retumbe",path:"kick.decaySec",min:.4,max:2.5,step:.05,digits:2},{label:"Sensibilidad",path:"kick.sensitivity",min:.2,max:3,step:.05,digits:2},{label:"Torsi\xF3n",path:"midFlow.twist",min:0,max:.6,step:.01,digits:2},{label:"Shimmer",path:"highShimmer.porosity",min:0,max:1.5,step:.01,digits:2},{label:"Volumen",path:"volume.exposure",min:0,max:.8,step:.01,digits:2},{label:"Din\xE1mica",path:"dynamics.autoGain",min:0,max:1,step:.01,digits:2}];function Ms(e,t){return t.split(".").reduce((n,a)=>n==null?n:n[a],e)}function Ir(e){if(!e)return{refresh(){}};let t=document.createElement("section");t.className="uv-audio-panel";let n=document.createElement("div");n.className="uv-audio-head",n.append(ce("wave",14));let a=document.createElement("span");a.textContent="Audio reactivo",n.appendChild(a);let i=document.createElement("button");i.type="button",i.className="uv-btn uv-btn-icon",i.title="Reiniciar audio",i.setAttribute("aria-label","Reiniciar audio"),i.appendChild(ce("reset",14)),i.addEventListener("click",()=>{hi(),p()}),n.appendChild(i),t.appendChild(n);let r=document.createElement("div");r.className="uv-audio-body",t.appendChild(r);function o(w,M,S,R){let L=document.createElement("div");L.className="uv-param-row uv-audio-row";let O=document.createElement("label");O.textContent=w;let V=document.createElement("select");V.className="uv-select";for(let[W,q]of M){let N=document.createElement("option");N.value=W,N.textContent=q,W===S&&(N.selected=!0),V.appendChild(N)}return V.addEventListener("change",()=>R(V.value)),L.append(O,V),r.appendChild(L),V}function s(w,M){let S=document.createElement("div");S.className="uv-param-row";let R=document.createElement("label");R.textContent=w.label;let L=document.createElement("input");L.type="range",L.min=String(w.min),L.max=String(w.max),L.step=String(w.step),L.value=String(M);let O=document.createElement("span");O.className="uv-param-value",O.textContent=Number(M).toFixed(w.digits);let V=()=>{let W=(Number(L.value)-w.min)/(w.max-w.min)*100;L.style.setProperty("--fill",`${W}%`)};V(),L.addEventListener("input",()=>{let W=Number(L.value);$t(w.path,W),O.textContent=W.toFixed(w.digits),V()}),S.append(R,L,O),r.appendChild(S)}let c=document.createElement("div");c.className="uv-param-row uv-audio-row";let l=document.createElement("label");l.textContent="BPM";let u=document.createElement("span");u.className="uv-bpm-wrap";let f=document.createElement("input");f.type="number",f.min="60",f.max="200",f.step="1",f.className="uv-number";let m=document.createElement("button");m.type="button",m.className="uv-btn uv-btn-quiet",m.textContent="Auto",u.append(f,m),c.append(l,u),r.appendChild(c);function h(){let w=ee().sync?.bpm,M=typeof w!="number";f.value=String(M?ee().sync?.fallbackBpm??128:w),f.disabled=M,m.textContent=M?"Auto":"Manual",m.classList.toggle("is-on",M),m.setAttribute("aria-pressed",String(M)),m.title=M?"BPM autom\xE1tico \xB7 click para fijar manual":"BPM manual \xB7 click para volver a autom\xE1tico"}f.addEventListener("change",()=>{let w=Math.max(60,Math.min(200,Number(f.value)||128));$t("sync.bpm",w),h()}),m.addEventListener("click",()=>{if(typeof ee().sync?.bpm=="number")$t("sync.bpm","auto");else{let M=Ie().bpm||ee().sync?.fallbackBpm||128;$t("sync.bpm",Math.round(M))}h()});let d=document.createElement("div");d.className="uv-audio-status";let g=document.createElement("span");g.className="uv-audio-status-text";let x=document.createElement("span");x.className="uv-phase-track";let v=document.createElement("span");v.className="uv-phase-fill",x.appendChild(v);let E=document.createElement("span");E.className="uv-kick-dot",d.append(E,g,x),t.appendChild(d);function p(){r.replaceChildren(),h();let w=ee().sync?.mode||"grid";o("Sincron\xEDa",[["grid","Grilla 4/4"],["kick","Kick real"],["off","Off"]],w,M=>$t("sync.mode",M)),r.appendChild(c);for(let M of ws)s(M,Number(Ms(ee(),M.path)??M.min));h()}e.appendChild(t),p();let y=0;function A(){let w=performance.now();if(w-y<120)return;y=w;let M=Ie(),S=M.syncMode==="grid"?"4/4":M.syncMode==="kick"?"kick":"off",R=M.bpm?Math.round(M.bpm):"\u2014",L=Math.round((M.tempoConfidence||0)*100);g.textContent=`${S} \xB7 ${R} BPM \xB7 ${L}%`,v.style.width=`${Math.max(0,Math.min(1,M.beatPhase||0))*100}%`,E.style.transform=`scale(${1+Math.min(1.4,M.kick||0)*.9})`,E.classList.toggle("is-hit",(M.kick||0)>.35)}return{refresh:A,rebuild:p}}var yn=42;function Br(e){if(!e)return{start(){},stop(){}};let t=156,n=34,a=Math.min(window.devicePixelRatio||1,2);e.width=Math.round(t*a),e.height=Math.round(n*a),e.style.width=`${t}px`,e.style.height=`${n}px`;let i=e.getContext("2d");if(!i)return{start(){},stop(){}};i.scale(a,a);let r=new Float32Array(yn),o=0,s=!1,c=0;function l(f){return f<.3?"187, 140, 255":f<.68?"137, 176, 255":"226, 221, 242"}function u(f){if(!s||(o=requestAnimationFrame(u),f-c<24))return;c=f;let m=vi(),h=Ie(),d=!!m&&h.enabled,g=t,x=n;i.clearRect(0,0,g,x);let v=1.4,E=(g-v*(yn-1))/yn,p=x-1;for(let S=0;S<yn;S++){let R=S/(yn-1),L=Math.pow(R,1.9),O=m?Math.min(m.length-1,Math.floor(L*m.length*.58)+1):0,V=m?m[O]/255:0;d&&(V=Math.pow(V,.78)),r[S]=Math.max(V,r[S]*.9);let W=Math.max(d?1.2:.8,V*(x-4)),q=S*(E+v),N=l(R);if(i.fillStyle=`rgba(${N}, ${d?.78:.22})`,i.fillRect(q,p-W,E,W),d&&r[S]>.04){let I=p-r[S]*(x-4);i.fillStyle=`rgba(${N}, 0.95)`,i.fillRect(q,Math.max(0,I-1),E,1)}}let y=x-4,A=["187, 140, 255","137, 176, 255","226, 221, 242"],w=[h.bass,h.mid,h.high],M=g/3;for(let S=0;S<3;S++){i.fillStyle="rgba(255, 255, 255, 0.08)",i.fillRect(S*M,y,M-2,2);let R=d?Math.min(1,w[S]/1.2):0;i.fillStyle=`rgba(${A[S]}, ${d?.95:.2})`,i.fillRect(S*M,y,Math.max(0,(M-2)*R),2)}}return{start(){s||(s=!0,c=0,o=requestAnimationFrame(u))},stop(){s=!1,o&&cancelAnimationFrame(o),o=0},destroy(){this.stop(),i.clearRect(0,0,t,n)}}}var Nr="umbral-vision:presets",Ot={data:[],warned:!1};function As(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function Ss(e){if(!e||typeof e!="object")return null;let t=e.state&&typeof e.state=="object"?e.state:{},n;try{n=t.scene?At(t.scene):gn(t,{id:e.id,name:e.name,createdAt:e.createdAt})}catch{return null}let a=e.id||n.id,i=B({...n,id:a,name:e.name||n.name,createdAt:e.createdAt||n.createdAt,updatedAt:n.updatedAt||e.createdAt||new Date().toISOString()});return{...e,id:a,name:e.name||i.name,createdAt:e.createdAt||i.createdAt,state:{...t,effect:t.effect||i.effect,interval:t.interval??null,audioEnabled:!!t.audioEnabled,params:t.params===void 0?null:t.params,scene:i}}}function Dr(){return[...ta()].sort((t,n)=>String(n.createdAt).localeCompare(String(t.createdAt)))}function ti(e,t){if(!e||!t)return null;let n=String(e).trim();if(!n)return null;let a=ta(),i=t.presetId||As(),r=t.scene?At(t.scene):gn(t,{id:i,name:n}),o=B({...r,id:i,name:n,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}),s={id:i,name:n,state:{effect:t.effect||o.effect,interval:t.interval??null,audioEnabled:!!t.audioEnabled,params:t.params===void 0?null:t.params,scene:o},createdAt:o.createdAt},c=a.findIndex(l=>l.id===i);return c>=0?a[c]=s:a.push(s),ni(a),s}function ea(e,t,n={}){return t?ti(e,{effect:t.effect,interval:n.interval??null,audioEnabled:!!n.audioEnabled,params:$n(t),scene:t,presetId:t.id}):null}function Or(e){let t=ta(),n=t.findIndex(a=>a.id===e);return n<0?!1:(t.splice(n,1),ni(t),!0)}function xn(){return ta().map(e=>e.state?.scene).filter(Boolean)}function ta(){let e=[];try{let n=localStorage.getItem(Nr);if(n){let a=JSON.parse(n);Array.isArray(a)&&(e=a)}}catch{return Ot.data.slice()}let t=e.map(Ss).filter(Boolean);try{let n=JSON.stringify(e),a=JSON.stringify(t);e.length&&n!==a&&ni(t)}catch{}return Ot.data=t.slice(),t}function ni(e){try{localStorage.setItem(Nr,JSON.stringify(e)),Ot.data=e.slice(),Ot.warned=!1}catch{Ot.data=e.slice(),Ot.warned||(Ot.warned=!0,typeof window<"u"&&window.dispatchEvent(new CustomEvent("uv:toast",{detail:{text:"Los presets no persistir\xE1n al cerrar esta ventana",duration:3500}})))}}var zr="umbral-vision-pack",Ur=1;function Vr(e,{name:t="Umbral Vision",includeThumbnails:n=!1}={}){let a=(e||[]).map(i=>{let r=B(i),o={id:r.id,scene:r};return n&&i.thumbnail&&(o.thumbnail=i.thumbnail),o});return{format:zr,version:Ur,name:String(t||"Umbral Vision"),createdAt:new Date().toISOString(),count:a.length,scenes:a}}function Gr(e){return JSON.stringify(e,null,2)}function Ts(e){let t=typeof e=="string"?JSON.parse(e):e;if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Pack inv\xE1lido: se esperaba un objeto");if(t.format!==zr)throw new Error(`Pack inv\xE1lido: formato "${t.format||"desconocido"}"`);if(Number(t.version)>Ur)throw new Error(`Pack con versi\xF3n ${t.version} no soportada`);if(!Array.isArray(t.scenes))throw new Error("Pack inv\xE1lido: falta la lista de escenas");return t}function Hr(e,t=[]){let n=Ts(e),a=new Set(t.map(String)),i=[],r=[],o=[];for(let s of n.scenes)try{let c=s&&s.scene?s.scene:s,l=At(c),u=l.id||Mt("imp");if(a.has(String(u))){r.push(u);continue}let f=B({...l,id:u,thumbnail:void 0});i.push(f),a.add(String(u))}catch(c){o.push({item:s,error:c.message})}return{pack:{name:n.name,version:n.version},added:i.length,skipped:r.length,failed:o.length,scenes:i,skippedIds:r,errors:o}}var ai=[{name:"abyss",hue:.56,saturation:.9},{name:"ember",hue:.05,saturation:.95},{name:"acid",hue:.22,saturation:.85},{name:"ultraviolet",hue:.78,saturation:.95},{name:"ice",hue:.48,saturation:.7},{name:"blood",hue:.98,saturation:.9},{name:"sand",hue:.11,saturation:.65}],ii=Object.freeze({fluidFields:{variants:["membrane","torus","ribbon","smoke","swarm","vortex"],params:{density:{min:.55,max:1,default:.9,sigma:.09},speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.35,max:1.1,default:.62,sigma:.14},complexity:{min:.3,max:1,default:.62,sigma:.13},turbulence:{min:.2,max:1.2,default:.55,sigma:.16},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.45,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.68,sigma:.22},particleSize:{min:.7,max:1.8,default:1,sigma:.18},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.98,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},organicStructures:{variants:["knot"],params:{speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.08,max:.6,default:.26,sigma:.09},frequency:{min:.6,max:3,default:1.35,sigma:.35},twist:{min:0,max:1,default:.2,sigma:.2},hue:{min:0,max:1,default:.53,sigma:.16},saturation:{min:.45,max:1,default:.95,sigma:.08},glow:{min:.4,max:2,default:.95,sigma:.24},opacity:{min:.35,max:1,default:.85,sigma:.12},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.95,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},mathematicalForms:{variants:["mandelbulb"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},power:{min:4,max:11,default:7.6,sigma:1.1},warp:{min:0,max:1.2,default:.35,sigma:.2},detail:{min:.25,max:.9,default:.55,sigma:.14},hue:{min:0,max:1,default:.58,sigma:.16},saturation:{min:.4,max:1,default:.85,sigma:.1},glow:{min:.4,max:2,default:.95,sigma:.24},bloom:{min:.2,max:1.6,default:.58,sigma:.2},exposure:{min:.55,max:1.4,default:.88,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},temporalSystems:{variants:["veil"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},decay:{min:.82,max:.985,default:.93,sigma:.025},zoom:{min:.2,max:.9,default:.55,sigma:.14},rotation:{min:-.8,max:.8,default:.45,sigma:.2},warp:{min:.1,max:1.2,default:.55,sigma:.18},density:{min:.1,max:.9,default:.3,sigma:.12},hue:{min:0,max:1,default:.62,sigma:.16},saturation:{min:.4,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.85,sigma:.22},bloom:{min:.25,max:1.8,default:.7,sigma:.2},exposure:{min:.6,max:1.5,default:.95,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},kineticGeometry:{variants:["tunnel","spiral","mandala","sacred","flower","lineLattice"],params:{pattern:{min:0,max:2,default:1,sigma:.7},layers:{min:1,max:6,default:4,sigma:1.1},points:{min:4,max:32,default:6,sigma:3.5},density:{min:.35,max:1,default:.92,sigma:.12},speed:{min:.3,max:2,default:1,sigma:.22},complexity:{min:0,max:1,default:.55,sigma:.18},lineWidth:{min:.4,max:2.4,default:1.45,sigma:.3},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.2,max:1,default:.55,sigma:.16},glow:{min:.4,max:2.4,default:1.25,sigma:.3},bloom:{min:.3,max:1.8,default:.92,sigma:.24},exposure:{min:.6,max:1.5,default:1,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}}}),Fs={bloom:{min:.25,max:1.8,default:.8,sigma:.2},exposure:{min:.65,max:1.4,default:.98,sigma:.14},vignette:{min:.25,max:.8,default:.55,sigma:.1},grain:{min:.008,max:.06,default:.028,sigma:.01},aberration:{min:.002,max:.035,default:.014,sigma:.006},feedback:{min:.08,max:.55,default:.25,sigma:.08},feedbackDecay:{min:.86,max:.975,default:.92,sigma:.02}};function zt(e,t,n){return Math.min(n,Math.max(t,e))}function qr(e){let t=0,n=0;for(;t===0;)t=e();for(;n===0;)n=e();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n)}function $r(e,t,n=null){let a=Number.isFinite(n)?n:t.default;return e()<.3?t.min+e()*(t.max-t.min):zt(a+qr(e)*t.sigma,t.min,t.max)}function Rs(e){let t=ai[Math.floor(e()*ai.length)]||ai[0];return{mode:"named",name:t.name,hue:zt(t.hue+(e()-.5)*.12,0,1),saturation:zt(t.saturation+(e()-.5)*.18,.25,1)}}function Cs(e){let t={};for(let[n,a]of Object.entries(Fs))t[n]=$r(e,a);return t}function ri(e){return e?Object.entries(e.variants).filter(([,t])=>t.implemented!==!1).map(([t])=>t):[]}function Ps(e,t){if(t)return Jt(t);let a=pn({includeClassics:!1}).filter(i=>ri(i).length>0);return a[Math.floor(e()*a.length)]||a[0]||null}function na(e={}){let t=Number.isFinite(e.seed)?e.seed>>>0:wt(),n=e.rng||Be(t),a=Ps(n,e.familyId);if(!a)throw new Error("No hay familias disponibles para samplear");let i=ri(a),r=e.variantId&&a.variants[e.variantId]?e.variantId:i[Math.floor(n()*i.length)]||a.defaultVariant,o=Bt(a.id,r),s=ii[a.id]||{params:{}},c={};for(let[u,f]of Object.entries(s.params||{}))c[u]=$r(n,f);let l=B({id:Mt("gen"),name:e.name||"",origin:"generated",effect:o.effect,variant:r,seed:t,params:c,palette:Rs(n),post:Cs(n),drift:{enabled:!0,rates:{hue:.004+n()*.02,warp:.004+n()*.025}},tags:[a.id,r]});return jr(l)}function jr(e){let t=B(e),n=Wr(t),a=ii[n]||{params:{}},i={...t.params};for(let[r,o]of Object.entries(a.params||{}))Number.isFinite(Number(i[r]))?i[r]=zt(Number(i[r]),o.min,o.max):i[r]=o.default;return Number.isFinite(i.saturation)&&i.saturation<.2&&(i.saturation=.35),Number.isFinite(i.exposure)&&Number.isFinite(i.bloom)&&i.exposure*(1+i.bloom)<.55&&(i.exposure=Math.max(.7,i.exposure),i.bloom=Math.max(.35,i.bloom)),B({...t,params:i})}function Wr(e){return Et(e)||e.tags?.[0]||null}function aa(e,t={}){let n=B(e),a=Number.isFinite(t.seed)?t.seed>>>0:wt(),i=t.rng||Be(a),r=Wr(n),o=Jt(r),s=ii[r]||{params:{}},c=Math.max(.05,Math.min(1,Number(t.strength??.35))),l=Object.keys(s.params||{}),u=Array.isArray(t.genes)&&t.genes.length?t.genes.filter(x=>l.includes(x)):[],f=u.length?u:l.filter(()=>i()<.35).slice(0,3),m={...n.params};for(let x of f){let v=s.params[x],E=Number.isFinite(Number(m[x]))?Number(m[x]):v.default;m[x]=zt(E+qr(i)*v.sigma*c,v.min,v.max)}let h=n.variant;if(t.allowVariantChange&&o){let x=ri(o).filter(v=>v!==n.variant);x.length&&i()<.25&&(h=x[Math.floor(i()*x.length)])}let d=o?Bt(o.id,h):null,g={...n.palette,hue:zt(n.palette.hue+(i()-.5)*.08,0,1),saturation:zt(n.palette.saturation+(i()-.5)*.1,.25,1)};return jr(B({...n,id:Mt("mut"),name:t.name||"",origin:"mutated",parentId:n.id,effect:d?d.effect:n.effect,variant:h,seed:a,params:m,palette:g,tags:[r,h].filter(Boolean)}))}var En=Object.freeze(["curated","generative","hybrid"]);function Kr(e){return En.includes(e)}function ks({bpm:e,beatPhase:t,beatsPerBar:n=4,phraseBars:a=1}={}){let i=Number(e);if(!Number.isFinite(i)||i<=0)return null;let r=Number.isFinite(Number(t))?Math.min(.999,Math.max(0,Number(t))):0,o=60/i,s=Math.max(1,Number(n)||4)*Math.max(1,Number(a)||1);return(1-r+(s-1))*o}function Yr(e,t=()=>1,n=Math.random){if(!e||e.length===0)return null;let a=0,i=e.map(o=>{let s=Math.max(0,Number(t(o))||0);return a+=s,s});if(a<=0)return e[Math.floor(n()*e.length)];let r=n()*a;for(let o=0;o<e.length;o++)if(r-=i[o],r<=0)return e[o];return e[e.length-1]}function oi(e){return e?.id||null}function Xr(e={}){let t=e.rng||Be(wt()),n={sampleScene:e.sampler?.sampleScene||na,mutateScene:e.sampler?.mutateScene||aa},a=Kr(e.mode)?e.mode:"hybrid",i=(e.scenes||[]).map(d=>B(d)),r=Math.max(0,Number(e.noRepeatWindow??10)),o={curated:Math.max(0,Number(e.weights?.curated??.3)),generated:Math.max(0,Number(e.weights?.generated??.7))},s=[],c=null;function l(d){let g=oi(d);for(s.push(g);s.length>r;)s.shift()}function u(){let d=new Set(s),g=i.filter(x=>!d.has(oi(x)));return g.length?g:i}function f(){let d=u();return Yr(d,g=>g.favorite?2.5:1,t)}function m(){let d=u(),g=d.length&&t()<.45?Yr(d,x=>x.favorite?2.5:1,t):c;return g&&t()<.65?n.mutateScene(g,{seed:wt()+Math.floor(t()*1e5)>>>0,allowVariantChange:!0}):n.sampleScene({seed:wt()+Math.floor(t()*1e5)>>>0})}function h(){let d=null;if(a==="curated"?d=f():a==="generative"?d=m():d=i.length>0&&t()<o.curated/Math.max(1e-4,o.curated+o.generated)?f():m(),!d){if(a==="curated")return null;d=n.sampleScene({seed:wt()+Math.floor(t()*1e5)>>>0})}return d=B(d),l(d),c=d,d}return{get mode(){return a},setMode(d){return Kr(d)&&(a=d),a},get scenes(){return i.slice()},setScenes(d){i=(d||[]).map(g=>B(g))},addScene(d){i.push(B(d))},get noRepeatWindow(){return r},setNoRepeatWindow(d){for(r=Math.max(0,Number(d)||0);s.length>r;)s.shift()},get weights(){return{...o}},setWeights(d){o={curated:Math.max(0,Number(d?.curated??o.curated)),generated:Math.max(0,Number(d?.generated??o.generated))}},get history(){return s.slice()},get last(){return c},next:h,nextDelay(d=null){return d?ks({bpm:d.bpm,beatPhase:d.beatPhase,beatsPerBar:4,phraseBars:1}):null},getState(){return{mode:a,scenes:i.length,noRepeatWindow:r,weights:{...o},history:s.slice(),lastId:oi(c)}}}}function Qr({playlist:e,onScene:t,intervalMs:n=1e4,getAudio:a=()=>null,setTimeoutFn:i=typeof setTimeout=="function"?setTimeout:null,clearTimeoutFn:r=typeof clearTimeout=="function"?clearTimeout:null}={}){if(!e||typeof t!="function")throw new Error("createSceneScheduler requiere playlist y onScene");let o=0,s=!1,c=Math.max(0,Number(n)||0);function l(f){!s||!i||(o=i(()=>{if(!s)return;let m=e.next();m&&t(m),u()},Math.max(0,f)))}function u(){if(!s)return;let f=a(),m=f?e.nextDelay(f):null,h=m!=null?m*1e3:c;l(h)}return{start(){s||(s=!0,u())},stop(){s=!1,o&&r&&r(o),o=0},setIntervalMs(f){c=Math.max(0,Number(f)||0),s&&(o&&r&&r(o),u())},get intervalMs(){return c},get running(){return s},tickNow(){let f=e.next();return f&&t(f),f}}}var li=Object.freeze(["natural","nocturne"]),Zr=Object.freeze({natural:"Natural",nocturne:"Nocturne"}),si=Object.freeze({natural:Object.freeze({id:"natural",palette:{mode:"procedural"},post:Object.freeze({duotone:0,bloom:oe.bloom,grain:oe.grain,vignette:oe.vignette,aberration:oe.aberration,feedback:oe.feedback,feedbackDecay:oe.feedbackDecay})}),nocturne:Object.freeze({id:"nocturne",palette:{mode:"nocturne"},post:Object.freeze({duotone:1,duotoneShadow:[.01,.008,.02],duotoneMid:[.4,.34,.58],duotoneHighlight:[.98,.97,1],bloom:.92,grain:.04,vignette:.66,aberration:.012,feedback:.2,feedbackDecay:.9})})});function Ls(e){return Object.prototype.hasOwnProperty.call(si,e)?si[e]:si.natural}function _s(e){return li.includes(e)}function Jr(e,t){let n=B(e),a=Ls(t);return a.id==="natural"?B({...n,palette:{...n.palette,mode:"procedural"},post:{...oe}}):B({...n,palette:{...n.palette,mode:a.id},post:{...n.post,...a.post}})}function ia(e){let t=e?.palette?.mode;return _s(t)?t:"natural"}var Is={curated:"Curado",generative:"Generativo",hybrid:"H\xEDbrido"};function H(e,t,n){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function eo(e,t={}){if(!e)return{refresh(){},destroy(){},setMode(){},get elements(){return{}}};let n=t.isFamilyAvailable||(()=>!0),a=()=>{let I=pn({includeClassics:!0}).find(k=>n(k));return I?I.id:"fluidFields"};e.classList.add("uv-scene-controls"),e.replaceChildren();let i=H("div","uv-scene-head");i.append(ce("grid",14)),i.append(H("span",null,"Escena"));let r=H("span","uv-badge uv-badge-classic","Cl\xE1sico");r.hidden=!0,i.append(r),e.append(i);let o=H("label","uv-scene-row");o.append(H("span",null,"Modo"));let s=H("select","uv-select");s.id="uv-playback-mode";for(let I of En){let k=H("option",null,Is[I]||I);k.value=I,s.append(k)}o.append(s),e.append(o);let c=H("label","uv-scene-row");c.append(H("span",null,"Familia"));let l=H("select","uv-select");l.id="uv-family-select";for(let I of pn({includeClassics:!0})){let k=n(I),U=H("option",null,k?I.label:`${I.label} (requiere WebGL 2)`);U.value=I.id,U.disabled=!k,l.append(U)}c.append(l),e.append(c);let u=H("label","uv-scene-row");u.append(H("span",null,"Variante"));let f=H("select","uv-select");f.id="uv-variant-select",u.append(f),e.append(u);let m=H("label","uv-scene-row");m.append(H("span",null,"Transici\xF3n"));let h=H("select","uv-select");h.id="uv-transition-type";let d=H("option",null,"Auto");d.value="auto",h.append(d);for(let I of nr){let k=H("option",null,ar[I]||I);k.value=I,h.append(k)}m.append(h),e.append(m);let g=H("label","uv-scene-row");g.append(H("span",null,"Estilo"));let x=H("select","uv-select");x.id="uv-style-select";for(let I of li){let k=H("option",null,Zr[I]||I);k.value=I,x.append(k)}g.append(x),e.append(g);let v=H("div","uv-scene-actions"),E=H("button","uv-btn","Generar");E.type="button",E.id="uv-generate";let p=H("button","uv-btn","Mutar");p.type="button",p.id="uv-mutate";let y=H("button","uv-btn uv-btn-quiet","Guardar escena");y.type="button",y.id="uv-save-scene",v.append(E,p,y),e.append(v);let A=H("p","uv-scene-status","");A.id="uv-scene-status",e.append(A);let w=H("div","uv-scene-history-head");w.append(H("span",null,"Historial"));let M=H("span","uv-scene-history-count","0");w.append(M),e.append(w);let S=H("div","uv-scene-history");S.id="uv-scene-history",e.append(S);let R={},L=-1;function O(I){let k=Ae[I];return k?Object.entries(k.variants).map(([U,Y])=>({id:U,...Y})):[]}function V(I,k){f.replaceChildren();for(let Y of O(I)){let ae=H("option",null,Y.implemented===!1?`${Y.label} (pr\xF3x.)`:Y.label);ae.value=Y.id,Y.implemented===!1&&(ae.disabled=!0),f.append(ae)}let U=Ae[I]?.defaultVariant;f.value=O(I).some(Y=>Y.id===k)?k:U}function W(){let I=l.value,k=f.value,U=Bt(I,k);return{familyId:I,variantId:k,effect:U?.effect||""}}function q(I){let k=Array.isArray(I)?I:[];if(k.length===L&&k.length>0,L=k.length,M.textContent=String(k.length),S.replaceChildren(),!k.length){S.append(H("p","uv-scene-empty","Todav\xEDa no hay escenas en el historial."));return}for(let U of k.slice(0,12)){let Y=H("div","uv-scene-history-row"),ae=H("button","uv-scene-history-open");ae.type="button",ae.dataset.sceneId=U.id;let ie=U.scene||{},te=H("span","uv-scene-history-thumb");if(U.thumbnail){let de=document.createElement("img");de.src=U.thumbnail,de.alt="",de.loading="lazy",te.append(de)}let Z=H("span","uv-scene-history-copy");Z.append(H("b",null,ie.name||`${ie.effect||"escena"} \xB7 ${ie.variant||"\u2014"}`));let ue=ie.origin==="generated"?"generada":ie.origin==="mutated"?"mutada":"guardada";Z.append(H("span",null,`${ue} \xB7 ${new Date(U.at||Date.now()).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})}`)),ae.append(te,Z),ae.addEventListener("click",()=>t.onHistorySelect?.(U.id));let me=H("button","uv-btn uv-btn-icon","");me.type="button",me.title="Promover a preset",me.setAttribute("aria-label","Promover a preset"),me.append(ce("bookmark",14)),me.addEventListener("click",()=>t.onHistorySave?.(U.id)),Y.append(ae,me),S.append(Y)}}function N(I={}){R=I||{};let k=R.scene||null;R.mode&&En.includes(R.mode)&&(s.value=R.mode),h.value=R.transitionType||"auto",x.value=R.styleId||"natural";let U=R.familyId||(k?Et(k):null)||l.value||"fluidFields";(!Ae[U]||!n(Ae[U]))&&(U=a()),Ae[U]&&(l.value=U),V(U,R.variantId||k?.variant||Ae[U]?.defaultVariant);let Y=U==="classics";r.hidden=!Y,A.textContent=k?`${k.effect} \xB7 ${k.variant} \xB7 seed ${k.seed}`:"Sin escena activa",R.history&&q(R.history)}return s.addEventListener("change",()=>t.onModeChange?.(s.value)),l.addEventListener("change",()=>{V(l.value,Ae[l.value]?.defaultVariant),r.hidden=l.value!=="classics",t.onSelect?.(W())}),f.addEventListener("change",()=>t.onSelect?.(W())),h.addEventListener("change",()=>t.onTransitionChange?.(h.value)),x.addEventListener("change",()=>t.onStyleChange?.(x.value)),E.addEventListener("click",()=>t.onGenerate?.()),p.addEventListener("click",()=>t.onMutate?.()),y.addEventListener("click",()=>t.onSave?.()),N(t.getState?.()||{}),{refresh:N,setMode(I){En.includes(I)&&(s.value=I)},renderHistory:q,getSelection:W,get elements(){return{root:e,modeSelect:s,familySelect:l,variantSelect:f,transitionSelect:h,styleSelect:x,generateBtn:E,mutateBtn:p,saveBtn:y,status:A,historyList:S,classicBadge:r}},destroy(){e.replaceChildren(),e.classList.remove("uv-scene-controls")}}}var Bs="umbral-vision:scene-history";function Ns(e){try{if(typeof localStorage>"u")return[];let t=localStorage.getItem(e);if(!t)return[];let n=JSON.parse(t);return Array.isArray(n)?n:[]}catch{return[]}}function Ds(e,t){try{return typeof localStorage>"u"?!1:(localStorage.setItem(e,JSON.stringify(t)),!0)}catch{return!1}}function to(e={}){let t=Math.max(1,Number(e.limit??30)),n=e.storageKey||Bs,a=e.persist!==!1,i=e.thumbnailStore||null,r=[];a&&(r=Ns(n).map(y=>{try{let A=At(y.scene||y);return{id:y.id||A.id,scene:A,at:y.at||Date.now(),hasThumbnail:!!y.hasThumbnail}}catch{return null}}).filter(Boolean).slice(0,t));function o(){a&&Ds(n,r.map(p=>({id:p.id,scene:p.scene,at:p.at,hasThumbnail:!!p.hasThumbnail})))}function s(){r.length>t&&(r=r.slice(0,t))}function c({withThumbnails:p=!1}={}){return r.map(y=>({id:y.id,scene:B(y.scene),at:y.at,hasThumbnail:!!y.hasThumbnail,thumbnail:p?y.thumbnail||null:void 0}))}function l(p){let y=r.find(A=>A.id===p);return y?{...y,scene:B(y.scene)}:null}function u(p,{thumbnail:y=null,at:A=Date.now()}={}){let w=B(p),M={id:w.id||Mt("hist"),scene:w,at:A,hasThumbnail:!!y,thumbnail:y};return r.unshift(M),s(),o(),y&&i&&Promise.resolve(i.put(M.id,y,{sceneId:M.id})).catch(()=>{}),{...M,scene:B(M.scene)}}let f=u;async function m(p){let y=r.find(A=>A.id===p);if(y?.thumbnail)return y.thumbnail;if(!i)return null;try{return await i.get(p)}catch{return null}}function h(p,y){let A=r.find(w=>w.id===p);return!A||!y?!1:(A.thumbnail=y,A.hasThumbnail=!0,o(),i&&Promise.resolve(i.put(A.id,y,{sceneId:A.id})).catch(()=>{}),!0)}async function d({limit:p=t}={}){if(!i)return 0;let y=r.slice(0,Math.max(0,Number(p)||0)).filter(w=>w.hasThumbnail&&!w.thumbnail),A=0;return await Promise.all(y.map(async w=>{try{let M=await i.get(w.id);M&&(w.thumbnail=M,A++)}catch{}})),A}function g(p){let y=r.findIndex(A=>A.id===p);return y<0?!1:(r.splice(y,1),o(),i&&Promise.resolve(i.delete(p)).catch(()=>{}),!0)}function x(){r=[],o(),i&&Promise.resolve(i.clear()).catch(()=>{})}function v(p,y){let A=r.find(M=>M.id===p);if(!A)return null;let w=String(y||"").trim();return B({...A.scene,name:w||A.scene.name,updatedAt:new Date().toISOString()})}function E(){return{limit:t,entries:r.length,withThumbnail:r.filter(p=>p.hasThumbnail).length}}return{push:u,capture:f,list:c,get:l,getThumbnail:m,attachThumbnail:h,hydrateThumbnails:d,remove:g,clear:x,promote:v,stats:E,get limit(){return t}}}var Os="umbral-vision";var Oe="thumbnails";function no(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error||new Error("IndexedDB request failed"))})}function wn(e){return new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=()=>n(e.error||new Error("IndexedDB transaction failed")),e.onabort=()=>n(e.error||new Error("IndexedDB transaction aborted"))})}function zs(e){return e==null?0:typeof e=="string"?e.length*2:e.size!=null?Number(e.size)||0:e.byteLength!=null&&Number(e.byteLength)||0}function ao(e={}){let t=e.indexedDB!==void 0?e.indexedDB:globalThis.indexedDB||null,n=Math.max(0,Number(e.maxBytes??20*1024*1024)),a=Math.max(1,Number(e.maxEntries??120)),i=new Map,r=null,o=!1,s=!!t;async function c(){if(o)return r;if(o=!0,!t)return null;try{return r=await new Promise((v,E)=>{let p=t.open(Os,1);p.onupgradeneeded=()=>{let y=p.result;y.objectStoreNames.contains(Oe)||y.createObjectStore(Oe,{keyPath:"key"}).createIndex("at","at")},p.onsuccess=()=>v(p.result),p.onerror=()=>E(p.error||new Error("IndexedDB open failed"))}),r}catch{return s=!1,r=null,null}}async function l(){if(!s)return[...i.values()];let v=await c();if(!v)return[...i.values()];try{let E=v.transaction(Oe,"readonly"),p=E.objectStore(Oe),y=await no(p.getAll());return await wn(E),Array.isArray(y)?y:[]}catch{return s=!1,[...i.values()]}}async function u(){let v=await l();v.sort((y,A)=>Number(A.at||0)-Number(y.at||0));let E=v.reduce((y,A)=>y+Number(A.size||0),0),p=[];for(let y of v)p.length>=a||E>n&&p.length>0?(E-=Number(y.size||0),await h(y.key)):E>n&&p.length===0?await h(y.key):p.push(y);return p.length}async function f(v,E,p={}){if(!v)return!1;let y=zs(E);if(y>n)return!1;let A={key:String(v),data:E,size:y,at:Date.now(),sceneId:p.sceneId||null};if(!s)return i.set(A.key,A),d(),!0;try{let w=await c();if(!w)return i.set(A.key,A),d(),!0;let M=w.transaction(Oe,"readwrite");return M.objectStore(Oe).put(A),await wn(M),await u(),!0}catch{return s=!1,i.set(A.key,A),d(),!0}}async function m(v){if(!v)return null;if(!s)return i.get(String(v))?.data??null;try{let E=await c();if(!E)return i.get(String(v))?.data??null;let p=E.transaction(Oe,"readonly"),y=await no(p.objectStore(Oe).get(String(v)));return await wn(p),y?.data??null}catch{return s=!1,i.get(String(v))?.data??null}}async function h(v){if(!v)return!1;if(i.delete(String(v)),!s)return!0;try{let E=await c();if(!E)return!0;let p=E.transaction(Oe,"readwrite");return p.objectStore(Oe).delete(String(v)),await wn(p),!0}catch{return!0}}function d(){let v=[...i.values()].sort((p,y)=>p.at-y.at),E=v.reduce((p,y)=>p+y.size,0);for(;v.length>a||E>n&&v.length>0;){let p=v.shift();E-=p.size,i.delete(p.key)}}async function g(){if(i.clear(),!!s)try{let v=await c();if(!v)return;let E=v.transaction(Oe,"readwrite");E.objectStore(Oe).clear(),await wn(E)}catch{}}async function x(){let v=await l();return{available:s,entries:v.length,bytes:v.reduce((E,p)=>E+Number(p.size||0),0),maxBytes:n,maxEntries:a}}return{put:f,get:m,delete:h,clear:g,prune:u,stats:x,open:c,get available(){return s}}}function Us(){let e=Array.from(document.querySelectorAll("#generator canvas, main canvas, body > canvas")),t=e.find(n=>n.style.display!=="none"&&!n.hidden)||e[0];return!t||typeof t.toBlob!="function"?null:new Promise(n=>{t.toBlob(a=>n(a),"image/png")})}function io(){return Us().then(e=>{if(!e)return!1;let t=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),n=URL.createObjectURL(e),a=document.createElement("a");return a.href=n,a.download=`umbral-vision-${t}.png`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3),!0})}function Vs({effect:e,interval:t,audio:n,params:a,scene:i}={}){let r=new URLSearchParams;if(e&&r.set("effect",String(e)),t!=null&&r.set("interval",String(t)),r.set("audio",n?"1":"0"),i){let s=B(i);r.set("s",mr(s)),r.set("effect",s.effect)}else a&&typeof a=="object"&&Object.keys(a).length>0&&r.set("p",JSON.stringify(a));let o=new URL(window.location.href);return o.search=r.toString(),o.hash="",o.toString()}async function ro(e){let t=Vs(e);try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(t),{ok:!0,url:t,method:"clipboard"}}catch{}return{ok:!1,url:t,method:"fallback"}}function oo(e){let t=new URLSearchParams(e),n=null;if(t.has("p"))try{let r=JSON.parse(t.get("p"));r&&typeof r=="object"&&!Array.isArray(r)&&(n=r)}catch{}let a=null;return t.has("s")&&(a=dr(t.get("s"))),{effect:a?.effect||t.get("effect")||null,interval:t.has("interval")&&Number(t.get("interval"))||null,audio:t.get("audio")==="1",params:a?{...a.params,seed:a.seed}:n,scene:a}}function Gs(e,t,n=160,a=100){let i=Math.max(0,Number(e)||0),r=Math.max(0,Number(t)||0);if(!i||!r)return{width:0,height:0};let o=Math.min(1,n/i,a/r);return{width:Math.max(1,Math.round(i*o)),height:Math.max(1,Math.round(r*o))}}function Hs(e=document){if(!e||typeof e.querySelectorAll!="function")return null;let t=e.querySelectorAll("#generator main canvas, main canvas, .uv-engine-canvas, .p5Canvas, body > canvas"),n=new Set,a=[];for(let i of t)!i||n.has(i)||(n.add(i),!i.hidden&&(i.style&&i.style.display==="none"||!i.width||!i.height||i.width<200||i.height<120||a.push(i)));return a.length===0?null:a.find(i=>i.classList?.contains("uv-engine-canvas"))||a.find(i=>i.classList?.contains("p5Canvas"))||a.sort((i,r)=>r.width*r.height-i.width*i.height)[0]}function qs(e={}){let t=e.canvas;if(!t||!t.width||!t.height)return null;let{width:n,height:a}=Gs(t.width,t.height,e.maxWidth??160,e.maxHeight??100);if(!n||!a)return null;let i;try{i=e.createCanvas?e.createCanvas():document.createElement("canvas")}catch{return null}i.width=n,i.height=a;let r;try{r=e.contextFactory?e.contextFactory(i):i.getContext("2d")}catch{r=null}if(!r)return null;try{r.drawImage(t,0,0,n,a);let o=e.type||"image/jpeg",s=Number.isFinite(e.quality)?e.quality:.6;return i.toDataURL(o,s)}catch{return null}}function so(e={}){let t=e.canvas||Hs(e.root);return qs({...e,canvas:t})}var Ft=null,ci=null;function $s(){return Ft||(Ft=document.createElement("div"),Ft.id="toast",Ft.setAttribute("role","status"),Ft.setAttribute("aria-live","polite"),document.body.appendChild(Ft),Ft)}function Q(e,t=2e3){let n=$s();n.textContent=e,n.classList.add("show"),ci&&clearTimeout(ci),ci=setTimeout(()=>{n.classList.remove("show")},t)}function lo(){window.addEventListener("uv:toast",e=>{Q(e.detail?.text||"",e.detail?.duration??2e3)})}var js=new Set(["INPUT","TEXTAREA","SELECT"]);function co(e){let t={" ":()=>e.toggleAuto?.(),f:()=>e.toggleFullscreen?.(),F:()=>e.toggleFullscreen?.(),h:()=>e.togglePanel?.(),H:()=>e.togglePanel?.(),m:()=>e.toggleMic?.(),M:()=>e.toggleMic?.(),p:()=>e.togglePause?.(),P:()=>e.togglePause?.(),"?":()=>e.toggleOnboarding?.(),ArrowLeft:()=>e.prevEffect?.(),ArrowRight:()=>e.nextEffect?.()};for(let a=1;a<=9;a++)t[String(a)]=()=>e.selectByIndex?.(a-1);t[0]=()=>e.selectByIndex?.(9),t["-"]=()=>e.selectByIndex?.(10),t["="]=()=>e.selectByIndex?.(11);let n=a=>{if(a.ctrlKey||a.metaKey||a.altKey)return;let i=a.target;if(i&&js.has(i.tagName)||i&&i.isContentEditable)return;let r=t[a.key];r&&(a.preventDefault(),r())};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)}var uo="umbral-vision:onboarded";var Ws=[{keys:["1","\u2013","9"],text:"Cambiar efecto (atajo num\xE9rico)"},{keys:["\u2190","\u2192"],text:"Efecto anterior / siguiente"},{keys:["Espacio"],text:"Auto-transici\xF3n on/off"},{keys:["F"],text:"Pantalla completa"},{keys:["H"],text:"Ocultar / mostrar interfaz"},{keys:["M"],text:"Activar / desactivar micr\xF3fono"}];function mo({onFirstFrame:e}){let t=document.getElementById("onboarding");t||(t=Ys(),document.body.appendChild(t));let n=null,a=Ks(),i=()=>{a||(t.hidden=!1,n=setTimeout(r,6e3))},r=()=>{if(n&&clearTimeout(n),n=null,t.hidden=!0,!a){a=!0;try{localStorage.setItem(uo,"1")}catch{}}};return t.addEventListener("click",o=>{o.target===t&&r()}),t.querySelector(".onboarding-dismiss")?.addEventListener("click",r),document.addEventListener("keydown",o=>{t.hidden||(o.key==="Escape"||o.key==="Enter")&&r()}),a||e(()=>setTimeout(i,800)),{show:()=>{a=!1,i()},dismiss:r}}function Ks(){try{return localStorage.getItem(uo)==="1"}catch{return!1}}function Ys(){let e=document.createElement("div");e.id="onboarding",e.hidden=!0;let t=document.createElement("div");t.className="onboarding-card";let n=document.createElement("h2");n.textContent="Umbral Vision",t.appendChild(n);let a=document.createElement("p");a.style.cssText="margin: 0; font-size: 0.9rem; opacity: 0.75;",a.textContent="Atajos principales:",t.appendChild(a);let i=document.createElement("ul");i.className="onboarding-tips";for(let o of Ws){let s=document.createElement("li");for(let l of o.keys){let u=document.createElement("kbd");u.textContent=l,s.appendChild(u)}let c=document.createElement("span");c.textContent=" "+o.text,s.appendChild(c),i.appendChild(s)}t.appendChild(i);let r=document.createElement("button");return r.className="uv-btn uv-btn-primary onboarding-dismiss",r.textContent="Entendido",t.appendChild(r),e.appendChild(t),e}var fo=["fluidFields","organicStructures","mathematicalForms","temporalVeil","tunnel","spiral","mandala","lineLattice","particles","waves","fractal","matrix","glitch","melt","fractalGlitch","waveGlitch","sacredGeometry","biomech","dune","yinYang"],Xs={fluidFields:"Fluid",organicStructures:"Organic",mathematicalForms:"Fractal",temporalVeil:"Temporal",tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",lineLattice:"L\xEDneas",particles:"Part\xEDculas",waves:"Olas",fractal:"\xC1rbol",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"\xC1rbol Glitch",waveGlitch:"Olas Glitch",sacredGeometry:"Geometr\xEDa",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang"},Mn={fluidFields:["Fluid Fields","Tejido de part\xEDculas sobre una membrana viva.","Fluid Fields"],organicStructures:["Organic Structures","Membranas topol\xF3gicas transl\xFAcidas.","Organic Structures"],mathematicalForms:["Mathematical Forms","Fractal volum\xE9trico raymarched.","Mathematical Forms"],temporalVeil:["Temporal Veil","Estelas que evolucionan desde su memoria.","Temporal Systems"],tunnel:["T\xFAnel","Elipses conc\xE9ntricas en c\xE1mara infinita.","Cl\xE1sico p5"],spiral:["Espiral","Crom\xE1tica en rotaci\xF3n continua.","Cl\xE1sico p5"],mandala:["M\xE1ndala","Simetr\xEDa radial en capas.","Cl\xE1sico p5"],lineLattice:["Ret\xEDcula de l\xEDneas","M\xE1ndala geom\xE9trica de l\xEDneas finas aditivas.","Kinetic Geometry"],particles:["Part\xEDculas","Campo de part\xEDculas reactivas.","Cl\xE1sico p5"],waves:["Olas","Ondas de frecuencia sobre el plano.","Cl\xE1sico p5"],fractal:["\xC1rbol fractal","Recursi\xF3n ramificada.","Cl\xE1sico p5"],matrix:["Matrix","Lluvia de caracteres.","Cl\xE1sico p5"],glitch:["Glitch","Ruido, bandas y desplazamiento digital.","Cl\xE1sico p5"],melt:["Melt","Deriva y goteo vertical.","Cl\xE1sico p5"],fractalGlitch:["\xC1rbol Glitch","Fractal con interferencias.","Cl\xE1sico p5"],waveGlitch:["Olas Glitch","Ondas atravesadas por ruido.","Cl\xE1sico p5"],sacredGeometry:["Geometr\xEDa Sagrada","Flor de la vida y patrones.","Cl\xE1sico p5"],biomech:["Biomech","Estructuras org\xE1nicas y mec\xE1nicas.","Cl\xE1sico p5"],dune:["Duna","Dunas suaves en capas.","Cl\xE1sico p5"],yinYang:["Yin Yang","Dualidad en equilibrio.","Cl\xE1sico p5"]},ho="umbral-vision:transition-interval",po="umbral-vision:playback-mode",go="umbral-vision:transition-type",ra="umbral-vision:visual-style";function Qs(){let e={};for(let[t,n]of Object.entries(Zt)){let a=()=>({draw:()=>{}});a.preview=n.preview,a.isEngine=!0,a.label=n.label,e[t]=a}return{...ct,...e}}function vo(e){return String(e).padStart(2,"0")}function Zs(e){try{return new Date(e).toLocaleDateString("es-AR",{day:"2-digit",month:"short"})}catch{return""}}function Js(){let e=document.getElementById("panel"),t=document.getElementById("uv-dock");if(!e||!t)return null;lo();let n=Qs(),a=fo.filter(b=>n[b]).concat(Object.keys(n).filter(b=>!fo.includes(b))),i=document.getElementById("thumbnails"),r=oo(window.location.search),o=n[r.effect]?r.effect:"fluidFields",s="auto";try{s=localStorage.getItem(go)||"auto"}catch{}let c="natural";try{c=localStorage.getItem(ra)||"natural"}catch{}let l={current:o,interval:r.interval||Number(localStorage.getItem(ho))||10,transitionType:s,styleId:c,auto:!1,paused:!1};Yn(o,document.querySelector("#generator main"));let u=!X(o)||!!Za();u||(l.current="tunnel",Yn("tunnel",document.querySelector("#generator main")),Q("WebGL 2 no disponible: usando efectos p5")),r.params&&X(o)&&u&&Tt(r.params);let f=(b,F,D)=>{let $=document.getElementById(b);return $?($.appendChild(ce(F,18)),$.setAttribute("aria-label",D),$):null};f("fullscreenBtn","expand","Pantalla completa"),f("uv-panel-btn","grid","Mostrar u ocultar panel"),f("uv-prev","prev","Efecto anterior"),f("uv-next","next","Efecto siguiente"),f("uv-play","pause","Pausar"),f("uv-strip-prev","chevron","Desplazar efectos"),f("uv-strip-next","chevron","Desplazar efectos"),document.getElementById("uv-strip-prev")?.classList.add("uv-flip"),f("lite-mode-btn","moon","Modo lite"),f("uv-save-preset","bookmark","Guardar preset"),f("capture-btn","camera","Descargar PNG"),f("share-btn","share","Compartir URL");let m=document.getElementById("uv-explore-btn");m&&!m.querySelector("svg")&&m.appendChild(ce("chevron",14));let h=e.querySelector(".panel-toggle");h&&h.appendChild(ce("chevron",14));let d=document.getElementById("micBtn");d&&!d.querySelector("svg")&&d.prepend(ce("mic",16));let g=document.getElementById("uv-play"),x=[e,t,document.querySelector(".uv-transport"),document.querySelector(".uv-topbar")].filter(Boolean),v=null,E=!1,p=!1,y=new URLSearchParams(window.location.search).has("uihold");function A(){let b=document.activeElement;return b?/^(INPUT|TEXTAREA|SELECT)$/.test(b.tagName)||b.isContentEditable:!1}function w(){return x.some(b=>b.matches(":hover"))}function M(){v&&clearTimeout(v),!(E||A()||y)&&(v=setTimeout(()=>{if(w()||A()){M();return}S(!0,!0)},4200))}function S(b,F=!1){E=!!b,document.body.classList.toggle("uv-immersive",E);for(let $ of x)if($!==e){try{$.inert=E}catch{}$.setAttribute("aria-hidden",String(E))}pe();let D=document.getElementById("uv-panel-btn");D&&D.setAttribute("aria-expanded",String(!E)),E?(v&&clearTimeout(v),T&&(T.hidden=!0),F&&!p&&(p=!0,Q("Interfaz oculta \xB7 mov\xE9 el mouse o toc\xE1 para volver",2600))):M()}function R(){E?S(!1):M()}for(let b of x)b.addEventListener("pointerenter",()=>{v&&clearTimeout(v)}),b.addEventListener("pointerleave",()=>M());for(let b of["pointermove","pointerdown","wheel","touchstart"])window.addEventListener(b,R,{passive:!0});window.addEventListener("keydown",b=>{b.key==="h"||b.key==="H"||R()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&M()});let L=document.getElementById("effect-params-host"),O=document.getElementById("uv-params-fallback"),V=_r(L,{emptyText:"Este efecto no expone par\xE1metros en vivo."}),W=Ir(document.getElementById("audio-controls")),q=ao(),N=to({limit:30,thumbnailStore:q}),I="hybrid";try{I=localStorage.getItem(po)||"hybrid"}catch{}let k=Xr({mode:I,scenes:xn(),noRepeatWindow:10,weights:{curated:.3,generated:.7}}),U=Qr({playlist:k,intervalMs:l.interval*1e3,getAudio:()=>Ie(),onScene:b=>{b&&xe(b,{record:!0,silent:!0})}}),Y=document.createElement("section");Y.id="uv-scene-controls-host",Y.className="uv-scene-controls-host",L?.parentNode?L.parentNode.insertBefore(Y,L):e.querySelector(".panel-body")?.appendChild(Y);let ae=eo(Y,{isFamilyAvailable:b=>b.renderer!=="webgl"||u,getState:()=>({scene:Z(),mode:k.mode,history:N.list({withThumbnails:!0}),transitionType:l.transitionType,styleId:l.styleId,familyId:ie(Z()),variantId:Z()?.variant}),onTransitionChange:b=>{l.transitionType=b;try{localStorage.setItem(go,b)}catch{}Q(b==="auto"?"Transiciones autom\xE1ticas":`Transici\xF3n: ${b}`)},onStyleChange:b=>{l.styleId=b;try{localStorage.setItem(ra,b)}catch{}te();let F=Z();F&&xe(F,{record:!1,styleId:b}),Q(b==="nocturne"?"Estilo Nocturne":"Estilo Natural")},onSelect:({familyId:b,variantId:F})=>{let D=Bt(b,F);if(!D)return;if(D.family.renderer==="webgl"&&!u){Q("WebGL 2 no disponible en este navegador");return}let $=Z();xe(B({...$||{},effect:D.effect,variant:F}),{transitionMs:"auto"})},onModeChange:b=>{k.setMode(b);try{localStorage.setItem(po,b)}catch{}l.auto&&Ut(),ue()},onGenerate:()=>{let b=ae.getSelection(),F=na({familyId:b.familyId,variantId:b.variantId});xe(F,{record:!0}),Q("Escena generada")},onMutate:()=>{let b=Z();if(!b)return;let F=aa(b,{allowVariantChange:!0});xe(F,{record:!0}),Q("Escena mutada")},onSave:()=>{let b=Z();if(!b)return;let F=b.name||`${Mn[b.effect]?.[0]||b.effect} ${new Date().toLocaleDateString("es-AR")}`,D=(prompt("Nombre de la escena:",F)||"").trim();if(!D)return;ea(D,b);let $=N.push({...b,name:D});it($.id),mt(),Ht(),ue(),Q(`Escena \u201C${D}\u201D guardada`)},onHistorySelect:b=>{let F=N.get(b);if(F){l.styleId=ia(F.scene);try{localStorage.setItem(ra,l.styleId)}catch{}te(),xe(F.scene,{silent:!0,applyStyle:!1})}},onHistorySave:b=>{let F=N.get(b);if(!F)return;let D=F.scene.name||`${Mn[F.scene.effect]?.[0]||F.scene.effect} ${new Date().toLocaleDateString("es-AR")}`,$=(prompt("Nombre del preset:",D)||"").trim();if(!$)return;let J=N.promote(b,$);J&&(ea($,J),mt(),Ht(),Q(`Preset \u201C${$}\u201D guardado`))}});function ie(b){return Et(b)}function te(){document.body.classList.toggle("uv-style-nocturne",l.styleId==="nocturne")}function Z(){try{return Xn()}catch{return null}}function ue(){let b=Z();ae.refresh({scene:b,mode:k.mode,history:N.list({withThumbnails:!0}),transitionType:l.transitionType,styleId:l.styleId,familyId:ie(b),variantId:b?.variant})}let me=0,de=0;function it(b){if(!b||typeof document>"u"||document.visibilityState==="hidden")return;let F=++me;de&&clearTimeout(de);let D=(J=0)=>{if(F!==me)return;let we=so({maxWidth:160,maxHeight:100,quality:.6});if(we){N.attachThumbnail(b,we)&&ue();return}J<1&&(de=setTimeout(()=>D(J+1),600))},$=(J=0)=>{if(F!==me)return;let we=X(l.current),ot=we?Qn():null;if(we&&ot?.transitioning&&J<30){de=setTimeout(()=>$(J+1),150);return}de=setTimeout(()=>{F===me&&(typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>requestAnimationFrame(()=>D(0))):D(0))},we?80:900)};$()}function mt(){k.setScenes(xn()),ue()}function xe(b,F={}){if(!b)return null;if(!u&&X(b.effect))return Q("WebGL 2 no disponible en este navegador"),null;let D=F.applyStyle===!1?null:F.styleId||l.styleId,$=D?Jr(b,D):b,J={};F.transitionMs!=null&&(J.transitionMs=F.transitionMs);let we=F.transitionType||(l.transitionType!=="auto"?l.transitionType:null);we&&(J.transitionType=we);let ot=Qa($,J);if(!ot)return null;if(l.current=ot.effect,se&&se.highlight(ot.effect),F.record){let ft=N.push(ot);it(ft.id)}return Ce(),ue(),ot}let Rt=[...e.querySelectorAll("[data-uv-tab]")],_=[...e.querySelectorAll("[data-uv-panel]")];function K(b){for(let F of Rt){let D=F.dataset.uvTab===b;F.setAttribute("aria-selected",String(D)),F.tabIndex=D?0:-1}for(let F of _)F.hidden=F.dataset.uvPanel!==b;b==="presets"&&Ht()}Rt.forEach(b=>b.addEventListener("click",()=>K(b.dataset.uvTab)));function pe(){let b=E||e.classList.contains("is-hidden");try{e.inert=b}catch{}e.setAttribute("aria-hidden",String(b)),document.body.classList.toggle("uv-panel-open",!b)}function P(b){e.classList.toggle("is-hidden",!b);let F=document.getElementById("uv-panel-btn");F&&F.setAttribute("aria-expanded",String(b)),pe()}document.getElementById("uv-panel-btn")?.addEventListener("click",()=>{P(e.classList.contains("is-hidden"))}),h?.addEventListener("click",()=>P(!1));let T=document.getElementById("uv-explore-menu"),z=()=>{if(!T)return;let b=T.hidden;T.hidden=!b,m?.setAttribute("aria-expanded",String(b))};m?.addEventListener("click",b=>{b.stopPropagation(),z()}),document.addEventListener("click",()=>{T&&!T.hidden&&(T.hidden=!0,m?.setAttribute("aria-expanded","false"))}),document.addEventListener("keydown",b=>{b.key==="Escape"&&T&&!T.hidden&&(T.hidden=!0,m?.setAttribute("aria-expanded","false"))}),T?.querySelectorAll("[data-uv-tab-target]").forEach(b=>{b.addEventListener("click",()=>{P(!0),K(b.dataset.uvTabTarget),T.hidden=!0})});let se=i?Pr(i,n,b=>ve(b),{labels:Xs,order:a,classicNames:Zi()}):null,be=document.getElementById("uv-effect-count");be&&(be.textContent=String(a.length)),se&&se.highlight(l.current),document.getElementById("uv-strip-prev")?.addEventListener("click",()=>{i?.scrollBy({left:-260,behavior:"smooth"})}),document.getElementById("uv-strip-next")?.addEventListener("click",()=>{i?.scrollBy({left:260,behavior:"smooth"})});function ve(b){if(n[b]){if(!u&&X(b)){Q("WebGL 2 no disponible en este navegador");return}xe(B({effect:b,variant:Fe(b)}),{record:!1}),l.auto&&Ut()}}function ze(b){let F=a.indexOf(l.current),D=a[(F+b+a.length)%a.length];ve(D)}function Ce(){let b=Mn[l.current]||[l.current,"","\u2014"],F=a.indexOf(l.current);Ee("uv-effect-index",`${vo(F+1)} / ${vo(a.length)}`),Ee("uv-effect-title",b[0]),Ee("uv-effect-desc",b[1]),Ee("uv-info-family",b[2]),Ee("uv-info-renderer",X(l.current)?"WebGL 2":"p5 \xB7 Canvas 2D"),V&&V.refresh(l.current),O&&(O.hidden=X(l.current)),sa()}document.getElementById("uv-prev")?.addEventListener("click",()=>ze(-1)),document.getElementById("uv-next")?.addEventListener("click",()=>ze(1));function Ue(){g&&(g.replaceChildren(ce(l.paused?"play":"pause",18)),g.setAttribute("aria-label",l.paused?"Reanudar":"Pausar"),g.classList.toggle("is-paused",l.paused),document.getElementById("uv-live")?.classList.toggle("is-paused",l.paused))}g?.addEventListener("click",()=>{l.paused=wr(!l.paused),Ue()});let Pe=document.getElementById("autoTransition"),Ve=document.getElementById("transitionInterval"),rt=document.getElementById("transitionIntervalValue");Ve&&(Ve.value=String(l.interval),rt&&(rt.textContent=`${l.interval}s`),Ve.addEventListener("input",()=>{l.interval=Number(Ve.value),rt&&(rt.textContent=`${l.interval}s`);try{localStorage.setItem(ho,String(l.interval))}catch{}U.setIntervalMs(l.interval*1e3),l.auto&&Ut()}));function Ut(){if(U.setIntervalMs(l.interval*1e3),U.stop(),k.mode==="curated"&&k.getState().scenes===0){Fr(l.interval*1e3,a,ve);return}U.start()}function tn(b){l.auto=b,Pe&&(Pe.checked=b),b?Ut():(U.stop(),Ja())}Pe?.addEventListener("change",()=>tn(Pe.checked)),Br(document.getElementById("audio-spectrum")).start();let et={on:!1};function He(){if(!d)return;d.classList.toggle("is-on",et.on),d.setAttribute("aria-pressed",String(et.on)),d.closest(".uv-audio")?.classList.toggle("is-on",et.on);let b=d.querySelector("[data-uv-mic-label]");b&&(b.textContent=et.on?"Mic ON":"Audio")}d?.addEventListener("click",async()=>{if(et.on)await gi(),et.on=!1,He();else try{await pi(),et.on=!0,He(),Q("Micr\xF3fono activo")}catch{d.classList.add("is-error"),setTimeout(()=>d.classList.remove("is-error"),1200),Q("No se pudo acceder al micr\xF3fono")}}),He();function Ct(){let b=document.getElementById("lite-mode-btn");if(!b)return;let F=Qe();b.classList.toggle("is-on",F),b.setAttribute("aria-pressed",String(F))}document.getElementById("lite-mode-btn")?.addEventListener("click",()=>{Xi(!Qe()),Ct(),Q(`Modo lite ${Qe()?"activo":"desactivado"}`),setTimeout(sa,700)}),Ct();let dt=document.getElementById("preset-name"),qe=document.getElementById("preset-list");function bo(){let b=Z();return{effect:l.current,interval:l.interval,audioEnabled:ne().enabled,params:X(l.current)?en():null,scene:b}}function yo(){let b=`${Mn[l.current]?.[0]||l.current} ${new Date().toLocaleDateString("es-AR")}`,F=(dt?.value||"").trim()||b,D=ti(F,bo());if(!D){Q("No se pudo guardar el preset");return}dt&&(dt.value=""),mt(),Ht(),Q(`Preset \u201C${D.name}\u201D guardado`)}document.getElementById("preset-save")?.addEventListener("click",yo),document.getElementById("uv-save-preset")?.addEventListener("click",()=>{P(!0),K("presets"),dt?.focus()});let oa=document.createElement("div");oa.className="uv-preset-pack";let Vt=document.createElement("button");Vt.type="button",Vt.className="uv-btn uv-btn-quiet",Vt.id="uv-pack-export",Vt.textContent="Exportar pack";let Gt=document.createElement("button");Gt.type="button",Gt.className="uv-btn uv-btn-quiet",Gt.id="uv-pack-import",Gt.textContent="Importar pack";let tt=document.createElement("input");tt.type="file",tt.accept="application/json",tt.hidden=!0,tt.id="uv-pack-file",oa.append(Vt,Gt,tt),qe?.parentNode&&qe.parentNode.insertBefore(oa,qe),Vt.addEventListener("click",()=>{let b=xn();if(b.length===0){Q("Todav\xEDa no hay escenas para exportar");return}let F=Vr(b,{name:"Umbral Vision"}),D=new Blob([Gr(F)],{type:"application/json"}),$=URL.createObjectURL(D),J=document.createElement("a"),we=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);J.href=$,J.download=`umbral-vision-pack-${we}.json`,document.body.appendChild(J),J.click(),J.remove(),setTimeout(()=>URL.revokeObjectURL($),1e3),Q(`Pack exportado (${b.length} escenas)`)}),Gt.addEventListener("click",()=>tt.click()),tt.addEventListener("change",async()=>{let b=tt.files&&tt.files[0];if(b)try{let F=await b.text(),D=Hr(F,xn().map($=>$.id));D.scenes.forEach(($,J)=>{ea($.name||`Importada ${J+1}`,$)}),mt(),Ht(),Q(`Pack: ${D.added} agregadas \xB7 ${D.skipped} omitidas \xB7 ${D.failed} fallidas`)}catch(F){console.error("No se pudo importar el pack:",F),Q("No se pudo importar el pack")}finally{tt.value=""}});function Ht(){if(!qe)return;qe.replaceChildren();let b=Dr();if(b.length===0){let F=document.createElement("p");F.className="uv-preset-empty",F.textContent="Todav\xEDa no hay presets. Guard\xE1 la configuraci\xF3n actual.",qe.appendChild(F);return}for(let F of b){let D=document.createElement("div");D.className="uv-preset-item";let $=document.createElement("button");$.type="button",$.className="uv-preset-load";let J=document.createElement("b");J.textContent=F.name;let we=document.createElement("span"),ot=Mn[F.state?.effect]?.[0]||F.state?.effect||"\u2014";we.textContent=`${ot} \xB7 ${Zs(F.createdAt)}`,$.append(J,we),$.addEventListener("click",()=>xo(F));let ft=document.createElement("button");ft.type="button",ft.className="uv-btn uv-btn-icon uv-preset-delete",ft.setAttribute("aria-label",`Eliminar ${F.name}`),ft.appendChild(ce("trash",14)),ft.addEventListener("click",()=>{Or(F.id),mt(),Ht(),Q("Preset eliminado")}),D.append($,ft),qe.appendChild(D)}}function xo(b){if(!(!b||!b.state)){if(b.state.scene){l.styleId=ia(b.state.scene);try{localStorage.setItem(ra,l.styleId)}catch{}te(),xe(b.state.scene,{silent:!0,applyStyle:!1})}else n[b.state.effect]&&(ve(b.state.effect),X(b.state.effect)&&b.state.params&&(Tt(b.state.params),V?.refresh(b.state.effect)));b.state.interval&&(l.interval=b.state.interval,Ve&&(Ve.value=String(l.interval)),rt&&(rt.textContent=`${l.interval}s`)),Q(`Preset \u201C${b.name}\u201D cargado`)}}document.getElementById("capture-btn")?.addEventListener("click",async()=>{let b=await io();Q(b?"PNG descargado":"No se pudo capturar el frame")}),document.getElementById("share-btn")?.addEventListener("click",async()=>{(await ro({effect:l.current,interval:l.interval,audio:ne().enabled,params:X(l.current)?en():null,scene:Z()})).method==="clipboard"?Q("URL copiada"):Q("No se pudo copiar la URL")}),document.getElementById("fullscreenBtn")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}),document.addEventListener("fullscreenchange",()=>{let b=document.getElementById("fullscreenBtn");b&&(b.replaceChildren(ce(document.fullscreenElement?"collapse":"expand",18)),b.setAttribute("aria-label",document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa"))});function Ee(b,F){let D=document.getElementById(b);D&&(D.textContent=F)}function sa(){let b=Qn(),F=X(l.current),D=Sr(),$=D&&(D.getAvg?.()||D.getInstant?.())||0;Ee("uv-fps",`${Math.round($)} FPS`),Ee("uv-backend",F?"GPU":"P5"),Ee("uv-info-fps",b?`${b.fps.toFixed(1)}`:Math.round($).toString()),F&&b?(Ee("uv-info-res",`${b.width}\xD7${b.height}`),Ee("uv-info-quality",b.quality),Ee("uv-info-particles",b.activeParticles>0?b.activeParticles.toLocaleString("es-AR"):"\u2014")):(Ee("uv-info-res",`${window.innerWidth}\xD7${window.innerHeight}`),Ee("uv-info-quality",Qe()?"lite":"high"),Ee("uv-info-particles","\u2014"))}setInterval(sa,600),setInterval(()=>W.refresh(),120),co({selectByIndex:b=>{a[b]&&ve(a[b])},prevEffect:()=>ze(-1),nextEffect:()=>ze(1),toggleAuto:()=>tn(!l.auto),toggleFullscreen:()=>document.getElementById("fullscreenBtn")?.click(),toggleMic:()=>d?.click(),togglePanel:()=>S(!E),toggleOnboarding:()=>document.getElementById("onboarding")?.removeAttribute("hidden"),togglePause:()=>g?.click()}),window.matchMedia&&window.matchMedia("(max-width: 720px)").matches&&P(!1),tn(!1),l.paused=Mr(),Ue(),Ce();let An=Z(),ui=An?ia(An):"natural";return ui!=="natural"?l.styleId=ui:l.styleId!=="natural"&&An&&xe(An,{record:!1,transitionMs:0}),te(),ue(),N.hydrateThumbnails().then(b=>{b>0&&ue()}),K("params"),pe(),new URLSearchParams(window.location.search).has("nointro")||mo({onFirstFrame:b=>requestAnimationFrame(()=>requestAnimationFrame(b))}),M(),typeof window<"u"&&(window.UV_STUDIO={getEngine:Za,getScene:Xn,setScene:Qa,getEngineStats:Qn,getState:()=>({...l,immersive:E})}),{selectEffect:ve,openTab:K,setImmersive:S,getState:()=>({...l,immersive:E}),refresh:Ce}}if(typeof window<"u"&&document.getElementById("uv-dock")&&!window.__UV_NO_AUTO_INIT__){let e=()=>{window.__UV_STUDIO_MOUNTED__||(window.__UV_STUDIO_MOUNTED__=!0,Js())};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e):e()}export{Js as mountStudioUI};

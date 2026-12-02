var Ji=Object.defineProperty;var eo=(e,t,n)=>t in e?Ji(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var je=(e,t,n)=>eo(e,typeof t!="symbol"?t+"":t,n);function Xt(e,t,n=parseFloat){let a=document.getElementById(e);if(!a)return t;let r=n(a.value);return isNaN(r)?t:r}function it(e,t=.1){return Math.random()<t?(Math.random()-.5)*2:0}function ea(e,t,n,a=.1,r=10){return Math.sin((e+t)*.1+n*a)*r}function ta(e,t,n=1){return Math.sin(e*.05+t*.1)*n*20}function bn(e,t,n,a=.01){let r=Math.sin(e*a+n)*.5,i=Math.cos(t*a+n*.7)*.5;return(r+i)*50}var na={sync:{mode:"grid",bpm:"auto",fallbackBpm:128,minBpm:80,maxBpm:180,visualLatencyMs:28},kick:{rangeHz:[35,120],refractoryMs:180,threshold:1.55,minFlux:.006,sensitivity:1,depth:.7,decaySec:1.5,spring:18,damping:4.5,cameraDolly:.03,bloomPulse:.18},bassBody:{attackMs:80,releaseMs:800,scale:.05},midFlow:{attackMs:120,releaseMs:600,twist:.22,waveSpeed:.8,waveAmp:.12},highShimmer:{attackMs:15,releaseMs:180,porosity:.5,microDisplace:.012},volume:{exposure:.2,bloom:.15},dynamics:{autoGain:.6,floor:.04},agc:{autoGain:.6,floor:.03,decay:.996,onsetThreshold:1.6,onsetMinFlux:.0015,refractoryMs:140},feedback:{amount:.25,decay:.92,zoom:.5,rotation:.3,warp:.5,bassZoom:.35,midRotation:.4,kickDecay:.035,highWarp:.25},effects:{fluidFields:{kick:1,body:.7,mid:.9,high:1},organicStructures:{kick:1,body:.8,mid:1,high:1},mathematicalForms:{kick:1,body:.5,mid:.8,high:.8},temporalVeil:{kick:1,body:.6,mid:.9,high:.8}}},Qa="umbral-vision:audio-map",Qe=aa(na),Ot=Za();function aa(e){return JSON.parse(JSON.stringify(e))}function Et(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Qt(e,t){if(!Et(t))return e;for(let[n,a]of Object.entries(t))Et(a)&&Et(e[n])?Qt(e[n],a):a!==void 0&&(e[n]=Array.isArray(a)?a.slice():a);return e}function Za(){try{if(typeof localStorage>"u")return{};let e=localStorage.getItem(Qa),t=e?JSON.parse(e):{};return Et(t)?t:{}}catch{return{}}}function Ja(){try{if(typeof localStorage>"u")return;localStorage.setItem(Qa,JSON.stringify(Ot))}catch{}}function ra(){return Qe=aa(na),Qt(Qe,Ot),Qe}ra();async function to(e=null){let t=null;if(typeof window<"u"&&typeof window.fetch=="function")try{let a=e||new URL("./audio-map.json",import.meta.url).href,r=await window.fetch(a,{cache:"no-cache"});r.ok&&(t=await r.json())}catch{}let n=typeof window<"u"?window.UV_AUDIO_MAP:null;return Ot=Za(),Qe=aa(na),Et(t)&&Qt(Qe,t),Et(n)&&Qt(Qe,n),Qt(Qe,Ot),Qe}function ne(){return Qe}function zt(e,t){let n=String(e).split("."),a=Ot;for(let r=0;r<n.length-1;r++){let i=n[r];Et(a[i])||(a[i]={}),a=a[i]}return a[n[n.length-1]]=t,Ja(),ra()}function er(){return Ot={},Ja(),ra()}typeof window<"u"&&typeof window.fetch=="function"&&to();var Ie=null,ve=null,Zt=null,yn=null,Be=null,Ne=null,We=null,tn=0,nn=!1,Sn=2048,no=.35,ao=.045,ro=.22,ia=.012,oa=.09,io=.035,oo=.16,xn=30,ma=32,Re={bass:[20,160],mid:[160,2e3],high:[2e3,12e3]},C={enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,flux:0,bassBody:0,midFlow:0,highShimmer:0,bassFast:0,midFast:0,highFast:0,bassSlow:0,midSlow:0,highSlow:0,waveRms:0,transient:0,bassOnset:!1,midOnset:!1,highOnset:!1,kick:0,kickFlash:0,kickTrigger:!1,kickStrength:0,kickOnset:!1,kickInterval:0,kickFlux:0,kickEnergy:0,bpm:0,beatPhase:0,tempoConfidence:0,syncMode:"grid"},En=.12,qt={bass:.12,mid:.12,high:.12},Jt={bass:.001,mid:.001,high:.001},le=0,da=new Float32Array(xn),wn=0,wt=0,Vt=0,fa=-10,ha=new Float32Array(ma),Mn=0,Mt=0,ot=-10,en={bass:-10,mid:-10,high:-10},pa=0,ga=0,An=-10,Gt=0,Ht=0,St=[],At=0,ba=0,st=0,lt=[],va=null;function sa(e,t,n){let a=Math.max(0,Math.floor(t)),r=Math.min(e.length,Math.max(a+1,Math.ceil(n))),i=0;for(let s=a;s<r;s++)i+=e[s];return i/(r-a)/255}function so(e,t=44100,n=Sn){if(!e||e.length===0)return{bass:0,mid:0,high:0,rms:0};let a=e.length,r=t/n,i=c=>c/r,s=0;for(let c=0;c<a;c++){let d=e[c]/255;s+=d*d}let o=Math.min(1,Math.sqrt(s/a)*1.6),l={bass:[i(Re.bass[0]),i(Re.bass[1])],mid:[i(Re.mid[0]),i(Re.mid[1])],high:[i(Re.high[0]),i(Re.high[1])]};return{bass:sa(e,l.bass[0],l.bass[1]),mid:sa(e,l.mid[0],l.mid[1]),high:sa(e,l.high[0],l.high[1]),rms:o}}function lo(e){if(!e.length)return 0;let t=e.slice().sort((a,r)=>a-r),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2}function co(e,t){return e.length?e.reduce((n,a)=>n+Math.abs(a-t),0)/e.length:0}function Fe(e,t,n,a=ao,r=ro){let i=t>e?a:r,s=1-Math.exp(-Math.max(0,n)/Math.max(.001,i));return e+(t-e)*s}function Ut(e,t){let n=Number(e);return Number.isFinite(n)&&n>0?n/1e3/3:t}function Ze(e,t,n){return Math.min(n,Math.max(t,e))}function uo(e,t,n){let a=Math.pow(.996,Math.max(0,t)*60);En=Math.max(e,En*a);let r=Ze(Number(n.dynamics?.autoGain??.6),0,1),i=Math.max(.01,Number(n.dynamics?.floor??.04));return Math.max(En*(1-r*.35),i)}function la(e,t,n,a){let r=Number(a.agc?.decay??.996),i=Math.pow(r,Math.max(0,n)*60);qt[e]=Math.max(t,qt[e]*i);let s=Ze(Number(a.agc?.autoGain??a.dynamics?.autoGain??.6),0,1),o=Math.max(.008,Number(a.agc?.floor??a.dynamics?.floor??.03));return Math.max(qt[e]*(1-s*.35),o)}function Tn(){C.enabled=!1;for(let e of Object.keys(C))e==="syncMode"?C[e]="grid":e==="kickTrigger"||e==="kickOnset"||e==="enabled"||e.endsWith("Onset")?C[e]=!1:C[e]=0;En=.12,qt.bass=.12,qt.mid=.12,qt.high=.12,Jt.bass=.001,Jt.mid=.001,Jt.high=.001,tn=0,Ne&&Ne.fill(128),le=0,wn=0,wt=0,da.fill(0),Vt=0,fa=-10,Mn=0,Mt=0,ha.fill(0),ot=-10,en.bass=-10,en.mid=-10,en.high=-10,pa=0,ga=0,An=-10,Gt=0,Ht=0,St.length=0,At=0,ba=0,st=0,lt=[],va=null,We&&We.fill(0)}function mo(e,t){let n=ne(),a=Number(n.sync?.minBpm??80),r=Number(n.sync?.maxBpm??180),i=60/r,s=60/a;if(t<i||t>s)return;St.push(t),St.length>8&&St.shift();let o=lo(St);At=o>0?Ze(60/o,a,r):0;let l=o>0?co(St,o)/o:1,c=Ze(St.length/4,0,1);ba=Ze((1-l*7)*c,0,1)}function ca(e){let t=e.sync?.bpm;return typeof t=="number"&&Number.isFinite(t)?Ze(t,Number(e.sync?.minBpm??80),Number(e.sync?.maxBpm??180)):At||Number(e.sync?.fallbackBpm??128)}function ua(e,t,n){let a=Math.max(0,Number(n.sync?.visualLatencyMs??28))/1e3;lt.push({at:t+a,strength:Ze(e,0,1)}),lt.length>8&&lt.shift()}function fo(e,t){An=t,Gt=e,Ht=1,C.kick=e,C.kickFlash=1,C.kickTrigger=!0,C.kickStrength=e}function ho(e){if(!lt.length)return;let t=[];if(lt=lt.filter(n=>n.at<=e?(t.push(n),!1):!0),t.length){let n=t.reduce((a,r)=>r.strength>a.strength?r:a);fo(n.strength,e)}}function po(e){let t=ne(),n=ve.context?.sampleRate||44100,a=ve.fftSize||Sn,r=so(Be,n,a);C.syncMode=t.sync?.mode||"grid",C.kickTrigger=!1,C.kickOnset=!1,C.syncMode!==va&&(lt=[],st=0,va=C.syncMode);let i=Be.length,s=n/a,o=(L,$)=>[Math.max(1,Math.floor(L/s)),Math.min(i-1,Math.ceil($/s))],l=o(Re.bass[0],Re.bass[1]),c=o(Re.mid[0],Re.mid[1]),d=o(Re.high[0],Re.high[1]),f=la("bass",r.bass,e,t),m=la("mid",r.mid,e,t),h=la("high",r.high,e,t),u=uo(Math.max(r.bass,r.mid,r.high),e,t),v=(L,$)=>Math.min(1.5,L/$*.7+L/u*.3),x=v(r.bass,f),g=v(r.mid,m),E=v(r.high,h);C.rms=Fe(C.rms,Math.min(1.5,r.rms*2.6),e,io,oo),C.bass=Fe(C.bass,x,e),C.mid=Fe(C.mid,g,e),C.high=Fe(C.high,E,e),C.bassFast=Fe(C.bassFast,x,e,ia,oa),C.midFast=Fe(C.midFast,g,e,ia,oa),C.highFast=Fe(C.highFast,E,e,ia,oa),C.bassBody=Fe(C.bassBody,x,e,Ut(t.bassBody?.attackMs,.06),Ut(t.bassBody?.releaseMs,.6)),C.midFlow=Fe(C.midFlow,g,e,Ut(t.midFlow?.attackMs,.08),Ut(t.midFlow?.releaseMs,.5)),C.highShimmer=Fe(C.highShimmer,E,e,Ut(t.highShimmer?.attackMs,.02),Ut(t.highShimmer?.releaseMs,.18)),C.bassSlow=C.bassBody,C.midSlow=C.midFlow,C.highSlow=C.highShimmer;let p=0,b=0;if(Ne&&Ne.length){let L=0;for(let $=0;$<Ne.length;$++){let X=(Ne[$]-128)/128;L+=X*X;let P=Math.abs(X);P>b&&(b=P)}p=Math.sqrt(L/Ne.length)}let S=Math.max(0,p-tn);tn=p,C.waveRms=Fe(C.waveRms,Math.min(1,p*3.5),e,.02,.12),C.transient=Fe(C.transient,Math.min(1,S*18+b*.08),e,.01,.1),C.energy=C.bass*.55+C.mid*.3+C.high*.15,C.level=Math.min(1,C.rms*1.15+C.energy*.22);let w=0,M=0,A=0,_=0,I=0,z=0,U=Number(t.kick?.rangeHz?.[0]??35),j=Number(t.kick?.rangeHz?.[1]??120),T=Math.max(1,Math.floor(U/s)),F=Math.min(i-1,Math.ceil(j/s));if(We&&We.length===i)for(let L=0;L<i;L++){let $=Be[L]-We[L];$>0&&(w+=$,L>=T&&L<=F&&(M+=$),L>=l[0]&&L<=l[1]?_+=$:L>=c[0]&&L<=c[1]?I+=$:L>=d[0]&&L<=d[1]&&(z+=$)),We[L]=Be[L]}else{We=new Float32Array(i);for(let L=0;L<i;L++)We[L]=Be[L]}let B=Math.max(1.25,Number(t.agc?.onsetThreshold??1.6)),V=Math.max(5e-4,Number(t.agc?.onsetMinFlux??.0015)),K=Math.max(.06,Number(t.agc?.refractoryMs??140)/1e3),fe={bass:_/Math.max(1,l[1]-l[0]+1)/255*5.5,mid:I/Math.max(1,c[1]-c[0]+1)/255*4.2,high:z/Math.max(1,d[1]-d[0]+1)/255*4.8};for(let L of["bass","mid","high"]){let $=fe[L],X=Jt[L],P=$>X*B&&$>V&&le-en[L]>K;C[`${L}Onset`]=P,P&&(en[L]=le),Jt[L]=X*.92+$*.08}for(let L=T;L<=F;L++)A+=Be[L];A=A/Math.max(1,F-T+1)/255;let we=A-ga;ga=A,w=w/i/255*3.2,M=M/Math.max(1,F-T+1)/255*6.5,da[wn]=w,wn=(wn+1)%xn,wt<xn&&wt++;let Z=0;for(let L=0;L<wt;L++)Z+=da[L];Z=wt>0?Z/wt:0,Vt*=Math.exp(-e/.14),Vt<.001&&(Vt=0),wt===xn&&w>Z*1.55&&w>.012&&le-fa>.12&&(Vt=1,fa=le),C.beat=Vt,ha[Mn]=M,Mn=(Mn+1)%ma,Mt<ma&&Mt++;let ee=0;for(let L=0;L<Mt;L++)ee+=ha[L];ee=Mt>0?ee/Mt:0;let re=Math.max(1.05,Number(t.kick?.threshold??1.55)),oe=Math.max(.001,Number(t.kick?.minFlux??.006)),Ye=At>0?60/ca(t):0,Me=Math.max(Math.max(.05,Number(t.kick?.refractoryMs??180)/1e3),Ye*.85),Se=Ze(Number(t.kick?.sensitivity??1),.2,4);if(Mt>=6&&M>ee*re/Se&&M>oe&&A>.04&&we>.025&&le-ot>Me){let L=Ze(.35+M/Math.max(.001,ee*re)*.45+A*.5,.35,1),$=le-ot;if(ot>=0){let X=60/Number(t.sync?.maxBpm??180),P=60/Number(t.sync?.minBpm??80),R=$;for(;R>0&&R<X;)R*=2;for(;R>P;)R/=2;$=R,C.kickInterval=$,mo(le,$)}C.kickOnset=!0,ot=le,pa=L,(t.sync?.mode==="kick"||t.sync?.mode==="grid"&&!At)&&ua(L,le,t)}if(t.sync?.mode==="grid"&&(At>0||typeof t.sync?.bpm=="number")){let L=60/ca(t);(!st||st<le-L*2)&&(st=(ot>=0?ot:le)+L);let $=0;for(;le>=st&&$<2;){let X=le-ot,P=X<L*1.45?Math.max(.4,pa*(1-X/(L*2))):.35;ua(P,st,t),st+=L,$++}}let Pt=Math.max(.15,Number(t.kick?.decaySec??1.5));Gt*=Math.exp(-e/Pt),Gt<.001&&(Gt=0),Ht*=Math.exp(-e/.18),Ht<.001&&(Ht=0),ho(le),C.kick=Gt,C.kickFlash=Ht,C.kickFlux=M,C.kickEnergy=A;let qe=ca(t);C.bpm=At>0||typeof t.sync?.bpm=="number"?Math.round(qe*10)/10:0,C.tempoConfidence=typeof t.sync?.bpm=="number"?1:ba,C.beatPhase=C.bpm>0&&An>=0?(le-An)/(60/C.bpm)%1:0,C.flux=w,C.enabled=!0,le+=e}async function tr(){if(nn)return!0;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("getUserMedia no est\xE1 disponible en este navegador");let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(yn=e,!Ie||Ie.state==="closed"){let t=window.AudioContext||window.webkitAudioContext;Ie=new t}return Ie.state==="suspended"&&await Ie.resume(),ve=Ie.createAnalyser(),ve.fftSize=Sn,ve.smoothingTimeConstant=no,Be=new Uint8Array(ve.frequencyBinCount),Ne=new Uint8Array(ve.fftSize||Sn),We=null,tn=0,Zt=Ie.createMediaStreamSource(e),Zt.connect(ve),nn=!0,Tn(),!0}function Fn(e=1/60){if(!nn||!ve||!Be){C.enabled&&Tn();return}try{ve.getByteFrequencyData(Be),Ne&&typeof ve.getByteTimeDomainData=="function"&&ve.getByteTimeDomainData(Ne),po(Math.min(.1,Math.max(.001,e)))}catch{Tn()}}async function nr(){if(nn=!1,Zt){try{Zt.disconnect()}catch{}Zt=null}if(ve){try{ve.disconnect()}catch{}ve=null}if(yn){try{yn.getTracks().forEach(e=>e.stop())}catch{}yn=null}if(Ie&&Ie.state!=="closed")try{await Ie.close()}catch{}Ie=null,Be=null,Ne=null,We=null,tn=0,Tn()}function ae(){return{enabled:nn,level:C.level,kick:C.kick,bpm:C.bpm,mode:C.syncMode}}function Ce(){return C}function ar(){return Be}var Je={tunnel:e=>{let t=0;return{draw:()=>{let{enabled:n,level:a}=ae(),r=Xt("ellipseCount",100,parseInt),i=Xt("ellipseSpacing",10),s=Xt("angleIncrement",.05),o=Xt("ellipseSizeFactor",1),l=s,c=o,d=1;n&&a>.01&&(l=s*(1+a*3),c=o*(1+a*2),d=1+a*4),e.strokeWeight(d),e.colorMode(e.HSB,360,100,100);let f=200,m=a*30,h=40+a*30,u=30+a*40;e.stroke((f+m)%360,h,u),e.background(0,8),e.translate(e.width/2,e.height/2);for(let v=0;v<r;v++){let x=v*i,g=t+v*.1,E=x*c;if(n&&a>.01){let p=Math.sin(g+t*2)*a*30;E+=p}e.ellipse(x*Math.cos(g),x*Math.sin(g),E,E)}t+=l}}},spiral:e=>{let t=0;return{draw:()=>{let{enabled:n,level:a}=ae();e.background(0,5),e.translate(e.width/2,e.height/2);let r=300,i=Math.min(e.width,e.height)*.45,s=n&&a>.01?1+a*1.5:1;for(let o=0;o<r;o++){let l=o/r*Math.PI*12+t*s,c=o/r*i,d=2+Math.sin(l*3+t)*1.5,f=(220+l*20+t*15)%360,m=25+a*25,h=20+a*35;e.stroke(f,m,h),e.strokeWeight(1+a*2),e.noFill(),e.ellipse(c*Math.cos(l),c*Math.sin(l),d,d)}t+=.02*s}}},mandala:e=>{let t=0,n=12,a=6,r=6,i=Math.PI*2,s=i/r,o=new Float32Array(r),l=new Float32Array(r);for(let c=0;c<r;c++)o[c]=Math.cos(s*c),l[c]=Math.sin(s*c);return{draw:c=>{let d=!!(c&&c.isLite),f=c?.variant==="flower",m=f?d?5:9:d?a:n,{enabled:h,level:u}=ae();e.background(0,8),e.push(),e.translate(e.width/2,e.height/2);let v=h&&u>.01?1+u*1.2:1;t+=(f?.01:.008)*v;let x=new Array(m);for(let g=0;g<m;g++)x[g]=f?6+g*2:8+g*3;for(let g=0;g<m;g++){let E=t*(1+g*(f?.12:.08)),p=f?26+g*30:40+g*35,b=x[g],S=i/b;e.push(),e.rotate(E);for(let w=0;w<b;w++){let M=S*w,A=Math.cos(M),_=Math.sin(M),I=p*A,z=p*_,U=(f?15:20)+Math.sin(E*2+w)*(f?7:10),j=u*15,T=(U+j)/2,F=f?(300+g*16+w*12+t*40)%360:(180+g*15+w*10+t*30)%360,B=(f?42:30)+u*20,V=(f?30:25)+u*30;e.fill(F,B,V),e.stroke(F,B+10,V+10),e.strokeWeight(.5),e.push(),e.translate(I,z),e.rotate(M),e.beginShape();for(let K=0;K<r;K++)e.vertex(T*o[K],T*l[K]);e.endShape(e.CLOSE),e.pop()}e.pop()}e.pop()}}},particles:e=>{let t=[],n=!1;return{draw:()=>{let{enabled:a,level:r}=ae();if(!n){for(let o=0;o<150;o++)t.push({x:Math.random()*e.width,y:Math.random()*e.height,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,size:Math.random()*5+2,hue:Math.random()*360});n=!0}e.background(0,12);let i=a&&r>.01?1+r*2:1;for(let s=0;s<t.length;s++){let o=t[s];o.x+=o.vx*i,o.y+=o.vy*i,(o.x<0||o.x>e.width)&&(o.vx*=-1),(o.y<0||o.y>e.height)&&(o.vy*=-1),o.x=e.constrain(o.x,0,e.width),o.y=e.constrain(o.y,0,e.height);let l=o.size*(1+r*1.5);o.hue=(o.hue+1.5*i)%360;let c=(200+o.hue*.3)%360,d=20+r*15,f=15+r*25;e.fill(c,d,f),e.noStroke(),e.ellipse(o.x,o.y,l,l);for(let m=s+1;m<t.length;m++){let h=t[m],u=e.dist(o.x,o.y,h.x,h.y);if(u<80){let v=e.map(u,0,80,60,0);e.stroke(c,d,f,v),e.strokeWeight(.5),e.line(o.x,o.y,h.x,h.y)}}}}}},waves:e=>{let t=0;return{draw:n=>{let a=n?.variant==="interference",{enabled:r,level:i}=ae();e.background(0,6);let s=r&&i>.01?i:.1;t+=.04*(1+s);let o=a?10:6,l=e.height/2;for(let c=0;c<o;c++){let d=(a?22:40)+c*(a?18:25),f=(a?.028:.015)+c*.008,m=.04+c*.015;e.beginShape(),e.noFill();let h=a?(190+c*11+t*7)%360:(35+c*8+t*5)%360,u=(a?38:25)+i*20,v=(a?30:20)+i*35;e.stroke(h,u,v),e.strokeWeight((a?1:1.5)+i*2);for(let x=0;x<e.width;x+=4){let g=l+Math.sin(x*f+t+c)*d*(1+s)+Math.cos(x*f*.7+t*1.3)*d*.4*s;a&&(g+=Math.sin(x*f*1.7-t*.8+c*1.7)*d*.45,g+=Math.sin(x*.09+t*.6)*10*i),e.vertex(x,g)}e.endShape()}}}},fractal:e=>{let t=0,n=6,a=4,r=4,i=3,s=Math.PI*2;return{draw:o=>{let{enabled:l,level:c}=ae();e.background(0,5),e.push(),e.translate(e.width/2,e.height/2);let d=!!(o&&o.isLite),f=l&&c>.01?1+c*1.5:1;t+=.008*f;let m=d?a:n,h=d?i:r,u=s/m,v=90;function x(g,E,p){if(E===0)return;let b=(190+E*12+t*20)%360,S=30+c*15,w=20+c*25;e.stroke(b,S,w),e.strokeWeight(E*1.5+c*2),e.push(),e.rotate(p),e.line(0,0,0,-g),e.translate(0,-g);for(let M=0;M<m;M++){let A=u*M+t*.4,_=g*.72*(1+c*.25);x(_,E-1,A)}e.pop()}for(let g=0;g<m;g++){let E=u*g;x(v*(1+c*.5),h,E+t)}e.pop()}}},matrix:e=>{let t="01\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F2\u30F3",n=[],a=!1,r=20;return{draw:()=>{let{enabled:i,level:s}=ae();if(!a){for(let l=0;l<50;l++)n.push({x:Math.random()*e.width,y:Math.random()*e.height,speed:Math.random()*5+2,length:Math.floor(Math.random()*20)+5});a=!0}e.background(0,20),e.colorMode(e.HSB,360,100,100);let o=i&&s>.01?1+s*1.5:1;e.textSize(r),e.textAlign(e.CENTER);for(let l of n){l.y+=l.speed*o,l.y>e.height+l.length*r&&(l.y=-l.length*r,l.x=Math.random()*e.width);for(let c=0;c<l.length;c++){let d=l.y-c*r;if(d>0&&d<e.height){let f=e.map(c,0,l.length,80,5),m=140,h=30+s*20,u=15+s*25;e.fill(m,h,u,f);let v=t[Math.floor(Math.random()*t.length)];e.text(v,l.x,d)}}}}}},glitch:e=>{let t=0,n=0;return{draw:()=>{let{enabled:a,level:r}=ae();e.background(0,5),t+=.05;let i=a&&r>.01?r:.1;n=r*30;for(let s=0;s<e.height;s+=3){let o=it(t+s*.01,.03+r*.08),l=o*n,c=(200+o*20)%360,d=15+r*15,f=10+r*20;e.stroke(c,d,f),e.strokeWeight(.5),e.line(0+l,s,e.width+l,s)}for(let s=0;s<4;s++){let o=t+s*.6,l=e.height/2+Math.sin(o)*80,c=ea(0,l,o,.15,n*.8),d=(210+s*15)%360,f=20+r*15,m=15+r*25;e.stroke(d,f,m),e.strokeWeight(1.5+r*2),e.noFill(),e.beginShape();for(let h=0;h<e.width;h+=4){let u=l+c+Math.sin(h*.015+o)*25;e.vertex(h,u)}e.endShape()}}}},melt:e=>{let t=0,n=[],a=!1;return{draw:()=>{let{enabled:r,level:i}=ae();if(!a){for(let o=0;o<200;o++)n.push({x:Math.random()*e.width,y:Math.random()*e.height*.3,vx:(Math.random()-.5)*2,vy:Math.random()*2+1,size:Math.random()*8+3,hue:Math.random()*360,melt:0});a=!0}e.background(0,20),t+=.02;let s=r&&i>.01?1+i*2:1;for(let o of n){let l=ta(o.y,t,i+.3);o.x+=o.vx*s+l*.1,o.y+=o.vy*s,o.y>e.height&&(o.y=-10,o.x=Math.random()*e.width,o.melt=0),o.melt+=.05*s;let c=o.size*(1-o.melt*.1)*(1+i);o.hue=(o.hue+2*s)%360;let d=i*20,f=it(t+o.x*.01,.08)*d,m=it(t+o.y*.01,.08)*d*.5,h=(220+o.hue*.2)%360,u=20+i*12,v=15+i*20;e.fill(h,u,v),e.stroke(h,u+5,v+5),e.strokeWeight(.3),e.push(),e.translate(o.x+f,o.y+m),e.rotate(o.melt*.4);let x=Math.sin(o.melt*2)*.2;e.ellipse(0,0,c*(1+x),c*(1+o.melt*.25)),e.pop()}}}},fractalGlitch:e=>{let t=0,n=0;return{draw:()=>{let{enabled:a,level:r}=ae();e.background(0,8),e.translate(e.width/2,e.height/2);let i=a&&r>.01?1+r*1.3:1;t+=.008*i,n+=.04*(1+r);let s=5,o=4,l=130,c=r*15;function d(m,h,u,v=0,x=0){if(h===0||m<8)return;let g=Math.sin(n+h*.3)>.8,E=g?it(n+h,.15)*c:0,p=bn(v,x,n,.012)*(g?.4:.1),b=(190+h*12+t*10)%360,S=22+r*10,w=16+r*18;e.stroke(b,S,w),e.strokeWeight(h*.7+r*1),e.push(),e.translate(v,x),e.rotate(u+E*.03);let M=p*.03,A=-m+p*.05;e.line(0,0,M,A),e.translate(M,A);let _=Math.PI*2/s;for(let I=0;I<s;I++){let z=_*I+t*.25+E*.01,U=m*.78,j=h-1;j>0&&U>8&&d(U,j,z,0,0)}e.pop()}let f=it(n,.1)*c*.2;d(l*(1+r*.3),o,t+f*.02)}}},waveGlitch:e=>{let t=0,n=8,a=4,r=3,i=6,s=Math.PI*2,o=[],l=[],c=!1;return{draw:d=>{let f=!!(d&&d.isLite),m=f?a:n,h=f?i:r,{enabled:u,level:v}=ae();if(e.background(0,15),t+=.08,!c){for(let p=0;p<n;p++)o[p]=Math.random()*s,l[p]=Math.random()*s;c=!0}let x=u&&v>.01?v:.1,g=v*40,E=e.height/2;for(let p=0;p<m;p++){let b=(.15+p*.05)*(p%2===0?1:-1),S=40+p*25,w=.015+p*.008,M=.02+p*.01;l[p]+=M*(1+v*.3);let A=(Math.sin(l[p])+1)/2,_=S*.3,I=S*1.5,z=_+A*(I-_);o[p]+=b*(1+v*.5),e.beginShape(),e.noFill();let U=(30+p*6+t*8)%360,j=20+v*15,T=18+v*28;e.stroke(U,j,T),e.strokeWeight(1.2+v*1.5);for(let F=0;F<e.width;F+=h){let B=F*w+o[p]+p*.5,V=E+Math.sin(B)*z*(1+x);V+=Math.sin(t*.3+p*.4)*10*x;let K=it(t+F*.01+p,.06+v*.04)*g*.7,fe=it(t+F*.015+p*.5,.08)*g*.4,we=ea(F,V,t+p,.12,g*.25),Z=ta(V,t+p*.25,v*.4)*.2;V+=fe+we+Z;let ee=F+K;e.vertex(ee,V)}e.endShape()}}}},sacredGeometry:e=>{let t=0;return{draw:()=>{let{enabled:n,level:a}=ae();e.background(0,4),e.translate(e.width/2,e.height/2);let r=n&&a>.01?1+a*1.2:1;t+=.006*r;let i=10,s=60;for(let o=0;o<i;o++){let l=t*(1+o*.05),c=s+o*30,d=6+o*2;e.push(),e.rotate(l);let f=(180+o*8+t*10)%360,m=25+a*12,h=18+a*22;e.stroke(f,m,h),e.strokeWeight(1+o*.1+a*1.5),e.noFill(),e.beginShape();for(let u=0;u<d;u++){let v=Math.PI*2/d*u,x=c*(1+Math.sin(l*2+u)*.1*a);e.vertex(x*Math.cos(v),x*Math.sin(v))}e.endShape(e.CLOSE),e.pop()}}}},biomech:e=>{let t=0,n=[],a=!1,r=null;return{draw:i=>{let s=i?.variant==="coral"||i?.variant==="tendril"?i.variant:"biomech",o=s==="coral",l=s==="tendril",{enabled:c,level:d}=ae();if(!a||r!==s){n.length=0,r=s;let m=o?12:l?6:8;for(let h=0;h<m;h++)n.push({x:e.width/(m+1)*(h+1),y:e.height/2,size:o?28+Math.random()*18:l?62+Math.random()*28:40+Math.random()*30,rotation:Math.random()*Math.PI*2,segments:o?10+Math.floor(Math.random()*7):l?5+Math.floor(Math.random()*3):8+Math.floor(Math.random()*6)});a=!0}e.background(0,6),t+=.02;let f=c&&d>.01?1+d*1.3:1;for(let m of n){m.rotation+=(o?.006:l?.012:.003)*f,e.push(),e.translate(m.x,m.y),e.rotate(m.rotation),l&&e.scale(.55,1.55),o&&e.scale(1.08,1);let h=o?(12+m.x*.05+t*3)%360:l?(285+m.x*.08+t*4)%360:(200+m.x*.1+t*5)%360,u=(o?48:l?35:18)+d*12,v=(o?28:l?24:12)+d*20;e.stroke(h,u,v),e.strokeWeight(1.5+d*2),e.noFill();let x=o?.45:l?.14:.3;e.beginShape();for(let E=0;E<m.segments;E++){let p=Math.PI*2/m.segments*E,b=bn(m.x,m.y,t+E,.05)*x,S=m.size*(1+b)*(1+d*.3);e.vertex(S*Math.cos(p),S*Math.sin(p))}e.endShape(e.CLOSE);let g=o?4:l?2:3;for(let E=0;E<g;E++){let p=m.size*(l?.2+E*.28:.3+E*.2);e.beginShape();for(let b=0;b<m.segments;b++){let S=Math.PI*2/m.segments*b+t*.1,w=bn(m.x,m.y,t+b,.08)*(o?.3:.2),M=p*(1+w);e.vertex(M*Math.cos(S),M*Math.sin(S))}e.endShape(e.CLOSE)}e.pop()}}}},dune:e=>{let t=0,n=4,a=2,r=6,i=Math.PI*2/r,s=new Float32Array(r),o=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r);for(let d=0;d<r;d++)s[d]=Math.cos(i*d),o[d]=Math.sin(i*d),l[d]=Math.cos(i*d+Math.PI/6),c[d]=Math.sin(i*d+Math.PI/6);return{draw:d=>{let f=!!(d&&d.isLite),m=f?a:n,{enabled:h,level:u}=ae();e.background(0,5),t+=.03;let v=h&&u>.01?u:.1,x=e.height*.6,g=f?4:2;for(let M=0;M<m;M++){let A=30+M*20,_=.01+M*.005,I=.03+M*.01;e.beginShape(),e.noFill();let z=(25+M*3+t*2)%360,U=20+u*15,j=15+u*25;e.stroke(z,U,j),e.strokeWeight(2+u*2);for(let T=0;T<e.width;T+=g){let F=x+Math.sin(T*_+t*I+M)*A*(1+v)+Math.cos(T*_*.6+t*1.2)*A*.3*v;e.vertex(T,F)}e.endShape()}e.push(),e.translate(e.width/2,e.height*.3);let E=80+u*40,p=t*.02;e.push(),e.rotate(p);let b=(30+t*3)%360,S=15+u*10,w=20+u*20;e.stroke(b,S,w),e.strokeWeight(1.5+u*1.5),e.noFill();for(let M=0;M<r;M++){let A=E*s[M],_=E*o[M],I=E*.6*l[M],z=E*.6*c[M];e.line(A,_,I,z)}e.pop(),e.pop()}}},yinYang:e=>{let t=0,n=.03;return{draw:()=>{let{enabled:a,level:r}=ae(),i=a&&r>.01?1+r*.6:1;e.colorMode(e.RGB),e.background(150,150,150),e.colorMode(e.HSB,360,100,100),e.translate(e.width/2,e.height/2),e.rotate(t);let s=Math.min(e.width,e.height)*.62,o=s/2;e.noStroke(),e.fill(0,0,100),e.circle(0,0,s),e.fill(0,0,0),e.arc(0,0,s,s,e.HALF_PI,e.PI+e.HALF_PI,e.PIE),e.fill(0,0,100),e.circle(0,-o/2,o),e.fill(0,0,0),e.circle(0,o/2,o),e.fill(0,0,0),e.circle(0,-o/2,o/4),e.fill(0,0,100),e.circle(0,o/2,o/4);let l=33e-5*i;n+=l;let c=.84*i;n>c&&(n=c),t+=n*i}}}};console.log("Umbral Vision - Efectos cargados:",Object.keys(Je));var De=class{constructor(t={}){this.params={},this.time=0,this.elapsed=0,this._resetParams(),t&&this.setParameters(t)}_resetParams(){for(let[t,n]of Object.entries(this.constructor.schema))this.params[t]=n.default}setParameters(t){if(!t)return[];let n=this.constructor.schema,a=[];for(let[r,i]of Object.entries(t)){let s=n[r];if(!s)continue;let o;if(s.type==="boolean")o=!!i;else{if(o=Number(i),!Number.isFinite(o))continue;s.type==="int"&&(o=Math.round(o)),typeof s.min=="number"&&(o=Math.max(s.min,o)),typeof s.max=="number"&&(o=Math.min(s.max,o))}o!==this.params[r]&&(this.params[r]=o,a.push(r))}return a}getParameters(){return{...this.params}}getSchema(){return this.constructor.schema}update(t,n){this.time+=t,this.elapsed+=t}render(t){throw new Error("Effect.render() must be implemented")}onResize(t,n){}initialize(){}dispose(){}};je(De,"schema",{});function rr(e,t,n,a){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let i=e.getShaderInfoLog(r);throw e.deleteShader(r),new Error(`[${a}] shader compile error:
${i}
${n}`)}return r}var ce=class{constructor(t,n,a,r="program"){this.gl=t,this.name=r,this.disposed=!1;let i=rr(t,t.VERTEX_SHADER,n,`${r}:vs`),s=rr(t,t.FRAGMENT_SHADER,a,`${r}:fs`),o=t.createProgram();if(t.attachShader(o,i),t.attachShader(o,s),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){let l=t.getProgramInfoLog(o);throw t.deleteProgram(o),t.deleteShader(i),t.deleteShader(s),new Error(`[${r}] program link error:
${l}`)}t.deleteShader(i),t.deleteShader(s),this.program=o,this.uniforms=new Map,this._introspect()}_introspect(){let t=this.gl,n=t.getProgramParameter(this.program,t.ACTIVE_UNIFORMS);for(let a=0;a<n;a++){let r=t.getActiveUniform(this.program,a);if(!r)continue;let i=r.name.replace(/\[0\]$/,"");this.uniforms.set(i,{location:t.getUniformLocation(this.program,r.name),type:r.type,size:r.size})}}use(){return this.gl.useProgram(this.program),this}has(t){return this.uniforms.has(t)}location(t){let n=this.uniforms.get(t);return n?n.location:null}set(t,n){let a=this.uniforms.get(t);if(!a||a.location===null)return this;let r=this.gl;switch(a.type){case r.FLOAT:r.uniform1f(a.location,n);break;case r.FLOAT_VEC2:r.uniform2fv(a.location,n);break;case r.FLOAT_VEC3:r.uniform3fv(a.location,n);break;case r.FLOAT_VEC4:r.uniform4fv(a.location,n);break;case r.INT:case r.BOOL:case r.SAMPLER_2D:case r.SAMPLER_CUBE:r.uniform1i(a.location,n);break;case r.INT_VEC2:r.uniform2iv(a.location,n);break;case r.INT_VEC3:r.uniform3iv(a.location,n);break;case r.INT_VEC4:r.uniform4iv(a.location,n);break;case r.FLOAT_MAT3:r.uniformMatrix3fv(a.location,!1,n);break;case r.FLOAT_MAT4:r.uniformMatrix4fv(a.location,!1,n);break;default:break}return this}dispose(){this.disposed||(this.disposed=!0,this.uniforms.clear(),this.program&&(this.gl.deleteProgram(this.program),this.program=null))}};var ir={rgba8:{internal:"RGBA8",type:"UNSIGNED_BYTE"},rgba16f:{internal:"RGBA16F",type:"HALF_FLOAT"},rgba32f:{internal:"RGBA32F",type:"FLOAT"}};function ke(e,t){let n=ir[t];if(!n)return!1;let a=e[n.internal],r=e[n.type];if(a==null||r==null)return!1;let i=e.createTexture();e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,a,1,1,0,e.RGBA,r,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);let s=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0);let o=e.checkFramebufferStatus(e.FRAMEBUFFER);return e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(s),e.deleteTexture(i),o===e.FRAMEBUFFER_COMPLETE}var me=class{constructor(t,n){this.gl=t,this.format=n.format||"rgba16f",this.filterMode=n.filter||"linear",this.needsDepth=!!n.depth,this.width=0,this.height=0,this.texture=null,this.fbo=null,this.depthBuffer=null,this.disposed=!1,this.resize(Math.max(1,n.width|0),Math.max(1,n.height|0))}resize(t,n){if(this.disposed||(t=Math.max(1,t|0),n=Math.max(1,n|0),t===this.width&&n===this.height))return;this.width=t,this.height=n;let a=this.gl;this.texture||(this.texture=a.createTexture()),this.fbo||(this.fbo=a.createFramebuffer());let r=ir[this.format],i=a[r.internal],s=a[r.type],l=!(this.format==="rgba16f"||this.format==="rgba32f")||!!(a.getExtension("OES_texture_float_linear")||a.getExtension("OES_texture_half_float_linear")),c=this.filterMode==="nearest"||!l?a.NEAREST:a.LINEAR;a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,i,t,n,0,a.RGBA,s,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,this.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,this.texture,0),this.needsDepth&&(this.depthBuffer||(this.depthBuffer=a.createRenderbuffer()),a.bindRenderbuffer(a.RENDERBUFFER,this.depthBuffer),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT24,t,n),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,this.depthBuffer),a.bindRenderbuffer(a.RENDERBUFFER,null)),a.bindFramebuffer(a.FRAMEBUFFER,null)}bind(){let t=this.gl;return t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.viewport(0,0,this.width,this.height),this}dispose(){if(this.disposed)return;this.disposed=!0;let t=this.gl;this.texture&&t.deleteTexture(this.texture),this.fbo&&t.deleteFramebuffer(this.fbo),this.depthBuffer&&t.deleteRenderbuffer(this.depthBuffer),this.texture=null,this.fbo=null,this.depthBuffer=null}};function ct(e){let t=e.createVertexArray(),n=e.createBuffer();return e.bindVertexArray(t),e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),{vao:t,draw(){e.bindVertexArray(t),e.drawArrays(e.TRIANGLE_STRIP,0,4)},dispose(){e.deleteBuffer(n),e.deleteVertexArray(t)}}}function or(e){let t=e.createVertexArray(),n=e.createBuffer();return e.bindVertexArray(t),e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),{vao:t,drawInstanced(a){e.bindVertexArray(t),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,a)},dispose(){e.deleteBuffer(n),e.deleteVertexArray(t)}}}var he=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,$t=`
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
`,ut=`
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
`,sr=`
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
`,et=`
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
`;var lr=`
vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
`;var cr=`${he}
${$t}
${ut}
${sr}
${et}

uniform sampler2D uPos;
uniform sampler2D uVel;
uniform sampler2D uHome;

uniform float uTime;
uniform float uDt;
uniform float uSpeed;
uniform float uAmplitude;
uniform float uComplexity;
uniform float uTurbulence;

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
  home += breathe * (0.10 + uAmplitude * 0.22 + bass * 0.22);
  float pulse = 1.0 + 0.035 * sin(t * 0.35 + homeData.w * 6.2831) + bass * 0.09;
  home.xz *= pulse;

  // Dominio deformado: el flujo se calcula sobre un espacio que respira.
  vec3 warp = vec3(
    snoise(home * 1.7 + t * 0.08),
    snoise(home * 1.9 - t * 0.06),
    snoise(home * 1.5 + t * 0.07)
  ) * (0.18 + mid * 0.25);
  vec3 flowPos = (pos + warp) * (0.55 + uComplexity * 0.75);

  vec3 flow = organicFlow(flowPos + vec3(0.0, t * 0.05, 0.0), t, uComplexity);
  flow *= uAmplitude * (0.85 + uTurbulence * 0.9) * (1.0 + mid * 1.4);
  flow += curlNoise(pos * 4.2 + t * 0.21) * high * 0.35;

  vec3 delta = home - pos;
  float dist = length(delta);
  float spring = 2.4 + uComplexity * 1.8;

  vec3 accel = flow * 3.2 + delta * spring;
  // Beat: impulso radial que atraviesa la membrana.
  accel += normalize(pos + vec3(0.0001)) * (uKickImpulse * 4.5 + uKick * 0.65);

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
`,ur=`#version 300 es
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

out vec2 vLocal;
out vec3 vColor;
out float vAlpha;

${$t}
${ut}
${et}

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
`,mr=`${he}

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
`;function go(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Rn(e,t,n=new Float32Array(16)){for(let a=0;a<4;a++){let r=t[a*4],i=t[a*4+1],s=t[a*4+2],o=t[a*4+3];n[a*4]=e[0]*r+e[4]*i+e[8]*s+e[12]*o,n[a*4+1]=e[1]*r+e[5]*i+e[9]*s+e[13]*o,n[a*4+2]=e[2]*r+e[6]*i+e[10]*s+e[14]*o,n[a*4+3]=e[3]*r+e[7]*i+e[11]*s+e[15]*o}return n}function Cn(e,t,n,a,r=new Float32Array(16)){let i=1/Math.tan(e/2),s=1/(n-a);return r.fill(0),r[0]=i/t,r[5]=i,r[10]=(a+n)*s,r[11]=-1,r[14]=2*a*n*s,r}function kn(e,t,n,a=new Float32Array(16)){let r=e[0]-t[0],i=e[1]-t[1],s=e[2]-t[2],o=Math.hypot(r,i,s)||1;r/=o,i/=o,s/=o;let l=n[1]*s-n[2]*i,c=n[2]*r-n[0]*s,d=n[0]*i-n[1]*r;o=Math.hypot(l,c,d)||1,l/=o,c/=o,d/=o;let f=i*d-s*c,m=s*l-r*d,h=r*c-i*l;return a[0]=l,a[1]=f,a[2]=r,a[3]=0,a[4]=c,a[5]=m,a[6]=i,a[7]=0,a[8]=d,a[9]=h,a[10]=s,a[11]=0,a[12]=-(l*e[0]+c*e[1]+d*e[2]),a[13]=-(f*e[0]+m*e[1]+h*e[2]),a[14]=-(r*e[0]+i*e[1]+s*e[2]),a[15]=1,a}function dr(e,t=new Float32Array(16)){let n=Math.cos(e),a=Math.sin(e);return t.set(go()),t[0]=n,t[2]=-a,t[8]=a,t[10]=n,t}function Pe(e){let t=e>>>0;return function(){t=t+1831565813>>>0;let a=t;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function mt(e,t){return Number.isFinite(Number(e))?Number(e):t}var Ke=class{constructor(){this.kickPos=0,this.kickVel=0,this.flowPhase=0}update(t,n,a,r,i=1){let s=a.effects?.[r]||{},o=mt(s.kick,1),l=mt(s.mid,1),c=a.kick||{};i>0&&n?.kickTrigger&&(this.kickVel+=mt(n.kickStrength,1)*mt(c.depth,.7)*o*6*i);let d=mt(c.spring,18),f=mt(c.damping,4.5);this.kickVel+=(-d*this.kickPos-f*this.kickVel)*t,this.kickPos+=this.kickVel*t,this.kickPos=Math.max(-1.2,Math.min(1.2,this.kickPos));let m=mt(n?.midFlow,0)*l*i;return this.flowPhase+=t*(.18+m*mt(a.midFlow?.waveSpeed,.8)*1.6),this}};var fr=Math.PI*2,ya={density:{type:"number",default:.9,min:.1,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.62,min:0,max:2,label:"Amplitud",group:"Movimiento"},complexity:{type:"number",default:.62,min:0,max:1,label:"Complejidad",group:"Forma"},turbulence:{type:"number",default:.55,min:0,max:1.5,label:"Turbulencia",group:"Movimiento"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.68,min:.2,max:4,label:"Glow",group:"Apariencia"},particleSize:{type:"number",default:1,min:.4,max:3,label:"Tama\xF1o",group:"Forma"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.98,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Js=Object.freeze(["membrane","torus","ribbon","smoke","swarm"]),vo=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function bo(e,t,n=1){let a=t*t,r=new Float32Array(a*4),i=new Float32Array(a*4),s=new Float32Array(a*4),o=Pe(n|0||1),l=e|0;for(let c=0;c<t;c++)for(let d=0;d<t;d++){let f=(c*t+d)*4,m=(d+.5+c*.61803398875)%t/t,h=(c+.5)/t*2-1,u=m*fr,v=o(),x=o(),g=o(),E,p,b;if(l===1){let w=h*Math.PI,M=1.05+.1*Math.sin(u*3),A=.42,_=M+A*Math.cos(w+Math.sin(u*2)*.18);E=Math.cos(u)*_,p=A*Math.sin(w)+.08*Math.sin(u*4),b=Math.sin(u)*_}else if(l===2){let w=h*1.25,M=u+w,A=1.22+.16*Math.cos(h*Math.PI*2.2);E=Math.cos(M)*A,p=h*1.65+.16*Math.sin(u*2+h*2.4),b=Math.sin(M)*A}else if(l===3){let M=1.08+(Math.sin(u*3+h*5)*.24+Math.sin(u*7-h*2.2)*.12)+.2*Math.cos(h*Math.PI*1.4);E=Math.cos(u)*M+.16*Math.sin(h*8+u*2),p=h*1.75+.22*Math.sin(u*4+h*3),b=Math.sin(u)*M+.12*Math.cos(h*7-u*1.6)}else if(l===4){let w=Math.floor(m*3),M=u*3+h*.9+w*2.1,A=.92+.34*Math.cos(h*Math.PI*2)+w*.1;E=Math.cos(M)*A+.24*Math.sin(w*2.1+h*3),p=h*1.35+.34*Math.sin(m*fr*5+w)+(w-1)*.35,b=Math.sin(M)*A+.24*Math.cos(w*1.7-h*2.4)}else{let w=Math.sin(u*3+h*2.2)*.2+Math.sin(u*5-h*1.7)*.07,M=1.28+.3*Math.cos(h*Math.PI*.92)+w;E=Math.cos(u)*M+.1*Math.sin(u*4+h*3),p=h*1.95+.2*Math.sin(u*2+h*3.4),b=Math.sin(u)*M}r[f]=E,r[f+1]=p,r[f+2]=b,r[f+3]=(m+h*.08+1)%1;let S=.035;s[f]=E+(o()-.5)*S,s[f+1]=p+(o()-.5)*S,s[f+2]=b+(o()-.5)*S,s[f+3]=o()*.7,i[f]=(v-.5)*.08,i[f+1]=(x-.5)*.08,i[f+2]=(g-.5)*.08,i[f+3]=v}return{home:r,pos:s,vel:i}}var an=class extends De{constructor(t,n={}){if(super(n),this.renderer=t,this.particleSize=t.quality.particleSize,this.particleCount=this.particleSize*this.particleSize,this.gl=t.gl,this.sceneFormat=ke(this.gl,"rgba16f")?"rgba16f":"rgba8",this.simFormat=ke(this.gl,"rgba32f")?"rgba32f":ke(this.gl,"rgba16f")?"rgba16f":null,this.programs=[],this.state=null,this.homeTexture=null,this.sceneTarget=null,this.sprite=null,this.fullscreen=null,this.viewProj=new Float32Array(16),this.eye=[0,0,4.8],this.lightPos=[2.2,1.8,2.4],this.lastAudio=null,this.motion=new Ke,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickImpulse:0},!this.simFormat)throw new Error("WebGL 2 sin soporte de render a texturas float (se requiere EXT_color_buffer_float)");this._initialize()}_initialize(){let t=this.gl;this.updateProgram=new ce(t,`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,cr,"fluid:update"),this.renderProgram=new ce(t,ur,mr,"fluid:render"),this.programs.push(this.updateProgram,this.renderProgram),this.sprite=or(t),this.fullscreen=ct(t),this.sceneTarget=new me(t,{width:this.renderer.width,height:this.renderer.height,format:this.sceneFormat,filter:"linear"}),this._createHomeAndState()}_createHomeAndState(){let t=this.gl,n=this.particleSize,a=bo(this.params.variant|0,n,this.params.seed|0||1);this.homeTexture=this._createTexture(n,a.home);let r=this._createTexture(n,a.pos),i=this._createTexture(n,a.vel),s=this._createTexture(n,null),o=this._createTexture(n,null),l=t.createFramebuffer();this.state={fbo:l,posA:r,velA:i,posB:s,velB:o,read:"a"},t.bindFramebuffer(t.FRAMEBUFFER,l),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),t.bindFramebuffer(t.FRAMEBUFFER,null)}_createTexture(t,n){let a=this.gl,r=a.createTexture(),i=a.FLOAT;return a.bindTexture(a.TEXTURE_2D,r),a.texImage2D(a.TEXTURE_2D,0,this.simFormat==="rgba32f"?a.RGBA32F:a.RGBA16F,t,t,0,a.RGBA,i,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),r}initialize(){}setParameters(t){let n=super.setParameters(t);return(n.includes("seed")||n.includes("variant"))&&this.state&&this._rebuildState(),n}_rebuildState(){this._destroyState(),this._createHomeAndState()}_destroyState(){let t=this.gl;this.state&&(t.deleteTexture(this.state.posA),t.deleteTexture(this.state.posB),t.deleteTexture(this.state.velA),t.deleteTexture(this.state.velB),t.deleteFramebuffer(this.state.fbo),this.state=null),this.homeTexture&&(t.deleteTexture(this.homeTexture),this.homeTexture=null)}update(t,n=vo){super.update(t,n),this.lastAudio=n;let a=this.params,r=a.audio>0&&n.enabled?a.audio:0,i=ne(),s=i.effects?.fluidFields||{},o=this.motion.update(t,n,i,"fluidFields",r),l=(n.bassBody||0)*r*Number(s.body??1),c=(n.midFlow||0)*r*Number(s.mid??1),d=(n.highShimmer||0)*r*Number(s.high??1),f=(n.rms||0)*r,m=o.kickPos*Number(s.kick??1),h=n.kickTrigger?(n.kickStrength||1)*Number(s.kick??1):0;this.signals={body:l,mid:c,high:d,rms:f,kickPos:m,kickImpulse:h},this._stepSimulation(Math.min(.033,Math.max(0,t)),n);let u=this.time,v=this.renderer.pointer||{x:0,y:0},x=m*Number(i.kick?.cameraDolly??.03)*8,g=l*Number(i.bassBody?.scale??.05)*2,E=4.9-x-g+Math.sin(u*.09)*.35,p=u*.11+o.flowPhase*.12+v.x*.22;this.eye=[Math.sin(p)*E,Math.sin(u*.07)*1.15+v.y*.9+m*.3,Math.cos(p)*E];let b=kn(this.eye,[0,0,0],[0,1,0]),S=Cn(55*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,40);Rn(S,b,this.viewProj),this.lightPos=[Math.sin(u*.23)*2.6,1.7+Math.cos(u*.17)*.9,Math.cos(u*.23)*2.8]}_stepSimulation(t,n){let a=this.gl,r=this.state,i=this.params,s=this.signals,o=r.read==="a"?r.posA:r.posB,l=r.read==="a"?r.velA:r.velB,c=r.read==="a"?r.posB:r.posA,d=r.read==="a"?r.velB:r.velA;a.bindFramebuffer(a.FRAMEBUFFER,r.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,c,0),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT1,a.TEXTURE_2D,d,0),a.viewport(0,0,this.particleSize,this.particleSize),a.disable(a.BLEND),a.disable(a.DEPTH_TEST),this.updateProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uTime",this.time).set("uDt",t).set("uSpeed",i.speed).set("uAmplitude",i.amplitude).set("uComplexity",i.complexity).set("uTurbulence",i.turbulence).set("uAudioBass",s.body).set("uAudioMid",s.mid).set("uAudioHigh",s.high).set("uAudioRms",s.rms).set("uKick",s.kickPos).set("uKickImpulse",s.kickImpulse).set("uAudioAmount",1),this._bindTexture(o,0),this._bindTexture(l,1),this._bindTexture(this.homeTexture,2),this.fullscreen.draw(),a.bindFramebuffer(a.FRAMEBUFFER,null),r.read=r.read==="a"?"b":"a"}_bindTexture(t,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,t)}render(t){let n=this.gl,a=this.params,r=this.state,i=this.signals,s=r.read==="a"?r.posA:r.posB,o=r.read==="a"?r.velA:r.velB;this.sceneTarget.bind(),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ONE),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE);let l=Math.max(1,Math.floor(this.particleCount*a.density)),c=[this.sceneTarget.width,this.sceneTarget.height];this.renderProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uViewProj",this.viewProj).set("uResolution",c).set("uTime",this.time).set("uPointSize",a.particleSize*1.95).set("uOpacity",.62).set("uGlow",a.glow).set("uHue",a.hue).set("uSaturation",a.saturation).set("uStretch",t.quality.trailLength).set("uLightPos",this.lightPos).set("uLightPower",1.35+i.rms*.8).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uAudioAmount",1),this._bindTexture(s,0),this._bindTexture(o,1),this._bindTexture(this.homeTexture,2),this.sprite.drawInstanced(l),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null)}setAudioFeatures(t){this.lastAudio=t}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.3,bloomKnee:.26,exposure:t.exposure,vignette:.55,grain:.028,aberration:.014,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(t,n){this.sceneTarget&&this.sceneTarget.resize(t,n)}dispose(){for(let t of this.programs)t.dispose();this.programs=[],this.sprite&&this.sprite.dispose(),this.fullscreen&&this.fullscreen.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this._destroyState(),this.sprite=null,this.fullscreen=null,this.sceneTarget=null}};je(an,"schema",ya);var Pn=class{constructor(t,n){this.gl=t,this.vao=t.createVertexArray(),this.buffers=[],this.vertexCount=n.positions.length/3,this.indexCount=n.indices.length,t.bindVertexArray(this.vao),this.positionBuffer=this._buffer(t.ARRAY_BUFFER,n.positions,3),this.normalBuffer=this._buffer(t.ARRAY_BUFFER,n.normals,3,1),this.uvBuffer=this._buffer(t.ARRAY_BUFFER,n.uvs,2,2),this.indexBuffer=t.createBuffer(),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer),t.bufferData(t.ELEMENT_ARRAY_BUFFER,n.indices,t.STATIC_DRAW),this.buffers.push(this.indexBuffer),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)}_buffer(t,n,a,r=0){let i=this.gl,s=i.createBuffer();return i.bindBuffer(t,s),i.bufferData(t,n,i.STATIC_DRAW),i.enableVertexAttribArray(r),i.vertexAttribPointer(r,a,i.FLOAT,!1,0,0),this.buffers.push(s),s}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawElements(t.TRIANGLES,this.indexCount,t.UNSIGNED_INT,0),t.bindVertexArray(null)}dispose(){let t=this.gl;for(let n of this.buffers)t.deleteBuffer(n);this.buffers=[],t.deleteVertexArray(this.vao),this.vao=null}};var hr=`#version 300 es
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

${ut}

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
`,pr=`${he}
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

${ut}
${et}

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
`;var Oe=Math.PI*2;function xa(e,t,n){let a=Math.max(24,e.segmentsU??240),r=Math.max(8,e.segmentsV??56),i=e.twist??0,s=e.seed??1,l=Pe(s)()*Oe,c=a*r,d=new Float32Array(c*3),f=new Float32Array(c*3),m=new Float32Array(c*2),h=new Uint32Array(a*r*6),u=.001,v=[0,1,0];for(let g=0;g<r;g++){let E=g/r,p=E*Oe;for(let b=0;b<a;b++){let S=b/a,w=(g*a+b)*3,M=(g*a+b)*2,A=t(S),_=t(S+u),I=_[0]-A[0],z=_[1]-A[1],U=_[2]-A[2],j=Math.hypot(I,z,U)||1;I/=j,z/=j,U/=j;let T=z*v[2]-U*v[1],F=U*v[0]-I*v[2],B=I*v[1]-z*v[0],V=Math.hypot(T,F,B);V<1e-4&&(T=z*0-U*1,F=U*1-I*0,B=I*0-z*1,V=Math.hypot(T,F,B)||1),T/=V,F/=V,B/=V;let K=z*B-U*F,fe=U*T-I*B,we=I*F-z*T,Z=p+i*S*Oe,ee=Math.cos(Z),re=Math.sin(Z),oe=n(S,p,l),Ye=T*ee+K*re,Me=F*ee+fe*re,Se=B*ee+we*re;d[w]=A[0]+Ye*oe,d[w+1]=A[1]+Me*oe,d[w+2]=A[2]+Se*oe,f[w]=Ye,f[w+1]=Me,f[w+2]=Se,m[M]=S,m[M+1]=E}}let x=0;for(let g=0;g<r;g++){let E=(g+1)%r;for(let p=0;p<a;p++){let b=(p+1)%a,S=g*a+p,w=g*a+b,M=E*a+p,A=E*a+b;h[x++]=S,h[x++]=M,h[x++]=w,h[x++]=w,h[x++]=M,h[x++]=A}}return{positions:d,normals:f,uvs:m,indices:h}}function yo(e){let t=Math.max(24,e.segmentsU??240),n=Math.max(12,e.segmentsV??56),a=e.scale??.95,r=e.seed??1,i=Pe(r)()*Oe,s=t*n,o=new Float32Array(s*3),l=new Float32Array(s*3),c=new Float32Array(s*2),d=new Uint32Array(t*(n-1)*6);for(let m=0;m<n;m++){let h=m/(n-1),u=h*Math.PI,v=Math.sin(u),x=Math.cos(u);for(let g=0;g<t;g++){let E=g/t,p=E*Oe,b=1+.16*Math.sin(p*3+i)*Math.sin(u*2)+.1*Math.sin(p*5-u*3+i*.7)+.06*Math.sin(p*8+u*4),S=a*.9*b,w=(m*t+g)*3,M=(m*t+g)*2,A=v*Math.cos(p),_=x,I=v*Math.sin(p);o[w]=A*S,o[w+1]=_*S,o[w+2]=I*S,l[w]=A,l[w+1]=_,l[w+2]=I,c[M]=E,c[M+1]=h}}let f=0;for(let m=0;m<n-1;m++)for(let h=0;h<t;h++){let u=(h+1)%t,v=m*t+h,x=m*t+u,g=(m+1)*t+h,E=(m+1)*t+u;d[f++]=v,d[f++]=g,d[f++]=x,d[f++]=x,d[f++]=g,d[f++]=E}return{positions:o,normals:l,uvs:c,indices:d}}function gr(e={}){let t=e.variant|0,n=e.scale??.95,a=e.tube??.24;return t===1?yo(e):t===2?xa(e,r=>{let i=r*Oe;return[(Math.sin(2*i)+.8*Math.sin(5*i))*n*.72,(Math.cos(3*i)+.5*Math.cos(7*i))*n*.72,Math.sin(4*i)*n*.9]},(r,i,s)=>{let o=r*Oe;return a*1.15*(1+.3*Math.sin(o*9+s)+.18*Math.sin(o*17-i*3))}):t===3?xa(e,r=>{let i=r*Oe;return[Math.sin(i)*n*1.1,(Math.cos(i)*.45+.25*Math.sin(4*i))*n,Math.cos(2*i)*n*.9]},(r,i,s)=>{let o=r*Oe,l=.5+.5*Math.sin(o*24+s);return a*(.72+.42*l+.12*Math.sin(i*4+s))}):xa(e,r=>{let i=r*Oe;return[(Math.sin(i)+2*Math.sin(2*i))*n,(Math.cos(i)-2*Math.cos(2*i))*n,-Math.sin(3*i)*n]},(r,i,s)=>{let o=r*Oe;return a*(1+.22*Math.sin(o*3+i*2+s)+.1*Math.sin(o*5-i*3+s*.7))})}var Ea={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.26,min:0,max:.9,label:"Deformaci\xF3n",group:"Forma"},frequency:{type:"number",default:1.35,min:.3,max:4,label:"Frecuencia",group:"Forma"},twist:{type:"number",default:0,min:0,max:1,label:"Torsi\xF3n",group:"Forma"},hue:{type:"number",default:.53,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.95,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},opacity:{type:"number",default:.85,min:.05,max:1,label:"Opacidad",group:"Apariencia"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:3,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Ln=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,bassBody:0,midFlow:0,highShimmer:0,kick:0,kickTrigger:!1,kickStrength:0}),vr={lite:{u:170,v:42},high:{u:260,v:60},ultra:{u:360,v:84}},rn=class extends De{constructor(t,n={}){super(n),this.renderer=t,this.gl=t.gl,this.sceneFormat=ke(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new me(this.gl,{width:t.width,height:t.height,format:this.sceneFormat}),this.program=new ce(this.gl,hr,pr,"organic:render"),this.mesh=null,this.model=new Float32Array(16),this.viewProj=new Float32Array(16),this.eye=[0,1.5,7],this.lastAudio=Ln,this.motion=new Ke,this._buildMesh()}_buildMesh(){let t=vr[this.renderer.quality.name]||vr.high,n=gr({segmentsU:t.u,segmentsV:t.v,tube:.26,scale:.95,twist:this.params.twist,seed:this.params.seed|0,variant:this.params.variant|0});this.mesh&&this.mesh.dispose(),this.mesh=new Pn(this.gl,n),this.vertexCount=this.mesh.vertexCount,this.triangleCount=this.mesh.indexCount/3}setParameters(t){let n=super.setParameters(t);return this.mesh&&(n.includes("seed")||n.includes("twist")||n.includes("variant"))&&this._buildMesh(),n}setAudioFeatures(t){this.lastAudio=t||Ln}update(t,n=Ln){super.update(t,n),this.lastAudio=n;let a=this.params,r=this.time,i=ne(),s=a.audio>0&&n.enabled?a.audio:0,o=i.effects?.organicStructures||{},l=(n.bassBody||0)*s*Number(o.body??1),c=this.motion.update(t,n,i,"organicStructures",s),d=c.kickPos*Number(o.kick??1),f=this.renderer.pointer||{x:0,y:0},m=d*Number(i.kick?.cameraDolly??.03)*8,h=l*Number(i.bassBody?.scale??.05)*2,u=7.1+Math.sin(r*.085)*.45-m-h,v=r*.09*a.speed+c.flowPhase*.12+f.x*.2;this.eye=[Math.sin(v)*u,1.35+Math.sin(r*.07)*1.1-f.y*.8,Math.cos(v)*u];let x=kn(this.eye,[0,0,0],[0,1,0]),g=Cn(52*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,60);Rn(g,x,this.viewProj);let E=r*.055*a.speed+c.flowPhase*.1+(a.seed|0)*.01;dr(E,this.model)}render(){let t=this.gl,n=this.params,a=this.lastAudio||Ln,r=n.audio>0&&a.enabled?n.audio:0,i=ne(),s=i.effects?.organicStructures||{},o=this.motion,l=(a.bassBody||0)*r*Number(s.body??1),c=(a.midFlow||0)*r*Number(s.mid??1),d=o.kickPos*Number(s.kick??1);this.sceneTarget.bind(),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.enable(t.BLEND),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.SRC_ALPHA,t.ONE),this.program.use().set("uViewProj",this.viewProj).set("uModel",this.model).set("uTime",this.time).set("uAmplitude",n.amplitude).set("uFrequency",n.frequency).set("uSeed",(n.seed|0)%997).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uOpacity",n.opacity).set("uCamPos",this.eye).set("uKick",d*r).set("uBody",l).set("uMidFlow",c).set("uHighShimmer",(a.highShimmer||0)*r*Number(s.high??1)*Number(i.highShimmer?.porosity??1)).set("uFlowPhase",o.flowPhase).set("uWaveAmp",Number(i.midFlow?.waveAmp??.12)).set("uTwist",Number(i.midFlow?.twist??.22)*Math.sin(o.flowPhase*.35)).set("uMicroDisplace",Number(i.highShimmer?.microDisplace??.012)).set("uScale",1+d*r*.12+l*Number(i.bassBody?.scale??.05)),this.mesh.draw(),t.disable(t.BLEND),t.bindFramebuffer(t.FRAMEBUFFER,null)}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.3,bloomKnee:.24,exposure:t.exposure,vignette:.5,grain:.022,aberration:.012,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(t,n){this.sceneTarget&&this.sceneTarget.resize(t,n)}dispose(){this.program&&this.program.dispose(),this.mesh&&this.mesh.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.mesh=null,this.sceneTarget=null}};je(rn,"schema",Ea);var ze=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,br=`${he}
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
`,yr=`${he}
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
`,xr=`${he}
${$t}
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
`,Er=`${he}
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
`,wr=`${he}
in vec2 vUv;
uniform sampler2D uSource;
out vec4 outColor;
void main() {
  outColor = texture(uSource, vUv);
}
`,Mr=`${he}
${$t}
${lr}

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

  float vig = smoothstep(1.05, 0.25, length(dir) * 1.35);
  col *= mix(1.0, vig, uVignette);

  float grain = hash12(vUv * uResolution + vec2(uTime * 37.0, uTime * 53.0)) - 0.5;
  col += grain * uGrain;

  outColor = vec4(col, 1.0);
}
`;var Sr=ze,Ar=`${he}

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

${et}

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
`;var Sa={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},power:{type:"number",default:7.6,min:3,max:12,label:"Potencia",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.5,label:"Warp",group:"Forma"},detail:{type:"number",default:.55,min:0,max:1,label:"Detalle",group:"Forma"},hue:{type:"number",default:.58,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.85,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.58,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.88,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:5,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},wa=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function Ma(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}function Tr(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}var on=class extends De{constructor(t,n={}){super(n),this.renderer=t,this.gl=t.gl,this.sceneFormat=ke(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new me(this.gl,{width:t.width,height:t.height,format:this.sceneFormat}),this.quad=ct(this.gl),this.program=new ce(this.gl,Sr,Ar,"math:raymarch"),this.lastAudio=wa,this.motion=new Ke,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this.camera={pos:[0,0,3.4],right:[1,0,0],up:[0,1,0],forward:[0,0,-1]}}setAudioFeatures(t){this.lastAudio=t||wa}update(t,n=wa){super.update(t,n),this.lastAudio=n;let a=this.params,r=this.time,i=this.renderer.pointer||{x:0,y:0},s=a.audio>0&&n.enabled?a.audio:0,o=ne(),l=o.effects?.mathematicalForms||{},c=this.motion.update(t,n,o,"mathematicalForms",s),d=(n.bassBody||0)*s*Number(l.body??1),f=(n.midFlow||0)*s*Number(l.mid??1),m=(n.highShimmer||0)*s*Number(l.high??1),h=(n.rms||0)*s,u=c.kickPos*Number(l.kick??1);this.signals={body:d,mid:f,high:m,rms:h,kickPos:u,kickFlash:n.kickFlash||0};let x=3.35-u*Number(o.kick?.cameraDolly??.03)*8-d*.5+Math.sin(r*.1)*.16,g=r*.12*a.speed+c.flowPhase*.16+i.x*.25+(a.seed|0)*.013,E=Math.sin(r*.09)*1.6+i.y*.9+f*.4,p=[Math.cos(g)*x,E,Math.sin(g)*x],b=Ma([-p[0],-p[1]*.55,-p[2]]),S=Ma(Tr(b,[0,1,0])),w=Ma(Tr(S,b)),M=f*.42+(n.kickFlash||0)*.12,A=Math.cos(M),_=Math.sin(M),I=[S[0]*A+w[0]*_,S[1]*A+w[1]*_,S[2]*A+w[2]*_],z=[w[0]*A-S[0]*_,w[1]*A-S[1]*_,w[2]*A-S[2]*_];this.camera={pos:p,right:I,up:z,forward:b}}getDetail(){let n=this.renderer.quality.name==="lite"?-16:0,a=Math.round(56+this.params.detail*64)+n,r=4+Math.round(this.params.detail*2);return{steps:Math.max(32,Math.min(120,a)),iterations:Math.max(3,Math.min(6,r))}}render(){let t=this.gl,n=this.params,a=this.signals,r=this.getDetail();this.sceneTarget.bind(),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE);let i=this.camera;this.program.use().set("uResolution",[this.sceneTarget.width,this.sceneTarget.height]).set("uTime",this.time).set("uSpeed",n.speed).set("uPower",n.power).set("uWarp",n.warp).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3*.01).set("uVariant",n.variant|0).set("uSteps",r.steps).set("uIterations",r.iterations).set("uCamPos",i.pos).set("uCamRight",i.right).set("uCamUp",i.up).set("uCamForward",i.forward).set("uTanHalfFov",Math.tan(48*Math.PI/360)).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),this.quad.draw(),t.bindFramebuffer(t.FRAMEBUFFER,null)}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.42,bloomKnee:.25,exposure:t.exposure,vignette:.55,grain:.02,aberration:.016,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(t,n){this.sceneTarget&&this.sceneTarget.resize(t,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};je(on,"schema",Sa);var Fr=ze,Rr=`${he}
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

${ut}
${et}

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
`;var Ta={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},decay:{type:"number",default:.93,min:.7,max:.998,label:"Persistencia",group:"Forma"},zoom:{type:"number",default:.55,min:0,max:1,label:"Zoom",group:"Forma"},rotation:{type:"number",default:.45,min:-1,max:1,label:"Rotaci\xF3n",group:"Forma"},warp:{type:"number",default:.55,min:0,max:1.5,label:"Distorsi\xF3n",group:"Forma"},density:{type:"number",default:.3,min:.05,max:1.5,label:"Densidad",group:"Forma"},hue:{type:"number",default:.62,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.85,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.7,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:9,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Aa=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),sn=class extends De{constructor(t,n={}){super(n),this.renderer=t,this.gl=t.gl;let a=ke(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.targets=[new me(this.gl,{width:t.width,height:t.height,format:a}),new me(this.gl,{width:t.width,height:t.height,format:a})],this.index=0,this.quad=ct(this.gl),this.program=new ce(this.gl,Fr,Rr,"temporal:feedback"),this.lastAudio=Aa,this.motion=new Ke,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this._clearTargets()}_clearTargets(){let t=this.gl;for(let n of this.targets)n.bind(),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT);t.bindFramebuffer(t.FRAMEBUFFER,null)}setAudioFeatures(t){this.lastAudio=t||Aa}update(t,n=Aa){super.update(t,n),this.lastAudio=n,this.dt=t;let a=this.params,r=a.audio>0&&n.enabled?a.audio:0,i=ne(),s=i.effects?.temporalVeil||{},o=this.motion.update(t,n,i,"temporalVeil",r);this.signals={body:(n.bassBody||0)*r*Number(s.body??1),mid:(n.midFlow||0)*r*Number(s.mid??1),high:(n.highShimmer||0)*r*Number(s.high??1),rms:(n.rms||0)*r,kickPos:o.kickPos*Number(s.kick??1),kickFlash:(n.kickFlash||0)*Number(s.kick??1)}}render(){let t=this.gl,n=this.params,a=this.signals,r=this.targets[this.index],i=this.targets[1-this.index];i.bind(),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),this.program.use().set("uPrev",0).set("uResolution",[i.width,i.height]).set("uTime",this.time).set("uDt",Math.min(.05,this.dt||1/60)).set("uDecay",n.decay).set("uZoom",n.zoom*n.speed*(1+a.body*.7+a.kickPos*.5)).set("uRotation",n.rotation*n.speed*(1+a.mid*.7+a.kickFlash*.2)).set("uWarp",n.warp).set("uDensity",n.density*(1+a.body*.4+a.kickPos*.3)).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3).set("uVariant",n.variant|0).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,r.texture),this.quad.draw(),t.bindFramebuffer(t.FRAMEBUFFER,null),this.index=1-this.index}getSceneTarget(){return this.targets[this.index]}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.34,bloomKnee:.24,exposure:t.exposure,vignette:.62,grain:.018,aberration:.008,time:this.time}}onResize(t,n){for(let a of this.targets)a.resize(t,n);this._clearTargets()}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose();for(let t of this.targets)t.dispose();this.program=null,this.quad=null,this.targets=[]}};je(sn,"schema",Ta);function xo(e,t,n,a){e.fillStyle="#04060a",e.fillRect(0,0,t,n);let r=t/2,i=n/2,s=Math.min(t,n)*.33,o=e.createRadialGradient(r,i,s*.1,r,i,s*1.7);o.addColorStop(0,"rgba(90, 190, 255, 0.30)"),o.addColorStop(1,"rgba(10, 20, 40, 0)"),e.fillStyle=o,e.fillRect(0,0,t,n),e.globalCompositeOperation="lighter";let l=56;for(let c=0;c<l;c++){let f=c/l*Math.PI*2,m=Math.sin(f*3+a*1.4)*.18+Math.sin(f*5-a)*.06,h=s*(.85+m),u=r+Math.cos(f)*h,v=i+Math.sin(f)*h*.8+Math.sin(f*2+a*1.1)*s*.18,x=190+Math.sin(f+a)*26,g=1.4+(Math.sin(f*4+a*2)*.5+.5)*2.2;e.fillStyle=`hsla(${x}, 90%, 68%, 0.55)`,e.beginPath(),e.arc(u,v,g,0,Math.PI*2),e.fill()}e.globalCompositeOperation="source-over"}function Eo(e,t,n,a){e.fillStyle="#04060a",e.fillRect(0,0,t,n);let r=t/2,i=n/2,s=Math.min(t,n)*.115;e.globalCompositeOperation="lighter";for(let o=0;o<3;o++){e.beginPath();for(let l=0;l<=180;l++){let c=l/180*Math.PI*2,d=1+Math.sin(c*6+a*1.3+o)*.08,f=r+(Math.sin(c)+2*Math.sin(2*c))*s*.62*d,m=i+(Math.cos(c)-2*Math.cos(2*c))*s*.62*d;l===0?e.moveTo(f,m):e.lineTo(f,m)}e.strokeStyle=`hsla(${205+o*18}, 85%, ${60+o*8}%, ${.5-o*.12})`,e.lineWidth=1.2+o*.8,e.stroke()}e.globalCompositeOperation="source-over"}function wo(e,t,n,a){e.fillStyle="#05040a",e.fillRect(0,0,t,n);let r=t/2,i=n/2,s=Math.min(t,n)*.42;e.globalCompositeOperation="lighter";for(let l=0;l<64;l++){let c=l/64*Math.PI*2+a*.15,d=.55+.45*Math.abs(Math.sin(c*4+a)),f=s*d*(.75+.25*Math.sin(c*7-a)),m=r+Math.cos(c)*f,h=i+Math.sin(c)*f*.9;e.fillStyle=`hsla(${250+Math.cos(c*3)*30}, 85%, 62%, 0.45)`,e.beginPath(),e.arc(m,h,1.6+d*2,0,Math.PI*2),e.fill()}let o=e.createRadialGradient(r,i,0,r,i,s);o.addColorStop(0,"rgba(140,120,255,0.28)"),o.addColorStop(1,"rgba(20,10,40,0)"),e.fillStyle=o,e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function Mo(e,t,n,a){e.fillStyle="#030408",e.fillRect(0,0,t,n);let r=t/2,i=n/2;e.globalCompositeOperation="lighter";for(let s=0;s<12;s++){let o=s/12*Math.min(t,n)*.46;e.beginPath(),e.arc(r,i,o,a*.5+s*.5,a*.5+s*.5+2.2),e.strokeStyle=`hsla(${190+s*9}, 85%, 60%, ${.55-s*.03})`,e.lineWidth=1+s%3*.7,e.stroke()}e.globalCompositeOperation="source-over"}var jt={fluidFields:{label:"Fluid Fields",family:"fluid",schema:ya,create:(e,t)=>new an(e,t),preview:xo},organicStructures:{label:"Organic Structures",family:"organic",schema:Ea,create:(e,t)=>new rn(e,t),preview:Eo},mathematicalForms:{label:"Mathematical Forms",family:"mathematical",schema:Sa,create:(e,t)=>new on(e,t),preview:wo},temporalVeil:{label:"Temporal Veil",family:"temporal",schema:Ta,create:(e,t)=>new sn(e,t),preview:Mo}};function Y(e){return Object.prototype.hasOwnProperty.call(jt,e)}function Cr(e,t,n){let a=jt[e];if(!a)throw new Error(`Efecto GPU desconocido: ${e}`);return a.create(t,n)}function kr({targetFps:e=60,fpsCounter:t,onFrame:n}){let a=0,r=0,i=1e3/e,s=!1;function o(l){if(!s)return;let c=document.visibilityState==="visible",d=c?i:200,f=0;if(r>0&&(f=l-r,t&&t.tick(f)),r=l,c){Fn(f>0?f/1e3:1/60);try{n({now:l,fpsCounter:t,audio:ae()})}catch(m){console.error("renderLoop frame error:",m)}}a=requestAnimationFrame(o)}return{start(){s||(s=!0,r=0,a=requestAnimationFrame(o))},stop(){s=!1,a&&cancelAnimationFrame(a),a=0},isRunning(){return s}}}function _n(){let e=new Float32Array(60),t=0,n=0,a=0,r=0;return{tick(i){r=i,a=i>0?1e3/i:0,e[t]=i,t=(t+1)%60,n<60&&n++},getInstant(){return a},getFrameMs(){return r},getAvg(){if(n===0)return 0;let i=0;for(let o=0;o<n;o++)i+=e[o];let s=i/n;return s>0?1e3/s:0},getLow1Percent(){if(n===0)return 0;let i=Array.from(e.subarray(0,n)).sort((l,c)=>c-l),s=Math.max(0,Math.floor(i.length*.01)-1),o=i[s];return o>0?1e3/o:0},reset(){t=0,n=0,a=0,r=0}}}var So=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i,In=null;function Fa(){if(In)return In;let e=navigator.userAgent||"",t=So.test(e),n="ontouchstart"in window&&window.innerWidth<=1024,a=navigator.hardwareConcurrency||4,r=navigator.deviceMemory||null,i=navigator.connection?.saveData||!1,s=t||n,o;return i?o=!0:typeof r=="number"?o=r<4||a<4:o=a<4||s,In={hardwareConcurrency:a,deviceMemory:r,isMobile:s,isLiteRecommended:o,saveData:i,dpr:Math.min(window.devicePixelRatio||1,s?1:1.5)},In}function Ue(){try{let e=localStorage.getItem("umbral-vision:lite-mode");if(e==="on")return!0;if(e==="off")return!1}catch{}return Fa().isLiteRecommended}function Pr(e){try{localStorage.setItem("umbral-vision:lite-mode",e?"on":"off")}catch{}try{window.dispatchEvent(new CustomEvent("uv:lite-mode",{detail:{lite:!!e}}))}catch{}}var Lr={lite:{name:"lite",particleSize:128,maxDpr:1,renderScale:.7,minRenderScale:.5,bloomMips:1,bloomQuality:5,simSteps:1,trailLength:1,targetFrameMs:22,minFrameMs:12},high:{name:"high",particleSize:256,maxDpr:1.5,renderScale:.9,minRenderScale:.55,bloomMips:2,bloomQuality:9,simSteps:1,trailLength:1.35,targetFrameMs:19,minFrameMs:11},ultra:{name:"ultra",particleSize:512,maxDpr:2,renderScale:1,minRenderScale:.6,bloomMips:3,bloomQuality:11,simSteps:1,trailLength:1.6,targetFrameMs:15,minFrameMs:8}};function Ra(e){return Lr[e]||Lr.high}function Ca(e){let t=e.renderScale,n=0,a=0;return{get scale(){return t},reset(){t=e.renderScale,n=0,a=0},sample(r){if(!Number.isFinite(r)||r<=0)return!1;r>e.targetFrameMs?(n++,a=0):r<e.minFrameMs?(a++,n=0):(n=0,a=0);let i=t;return n>=45&&t>e.minRenderScale?(i=Math.max(e.minRenderScale,t-.1),n=0):a>=180&&t<1&&(i=Math.min(1,t+.05),a=0),i!==t?(t=i,!0):!1}}}var Bn=class{constructor(t={}){this.container=t.container||null,this.quality=Ra(t.quality||"high"),this.adaptive=Ca(this.quality),this.onScaleChange=t.onScaleChange||null,this.pointer={x:0,y:0},this.frameMs=0,this.fps=0,this.cpuMs=0,this.contextLost=!1,this.disposed=!1,this.canvas=t.canvas||document.createElement("canvas"),this.canvas.className="uv-engine-canvas",this.canvas.style.position="absolute",this.canvas.style.inset="0",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.pointerEvents="none",this.canvas.style.zIndex="0",this.canvas.setAttribute("aria-hidden","true"),this.container&&this.canvas.parentNode!==this.container&&this.container.appendChild(this.canvas);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0,desynchronized:!0});if(!n)throw this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),new Error("WebGL 2 no est\xE1 disponible en este navegador");this.gl=n,this.refreshExtensions(),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.clearColor(0,0,0,1),this._onResize=()=>this.resize(),this._onPointer=a=>{this.pointer.x=a.clientX/Math.max(1,window.innerWidth)*2-1,this.pointer.y=-(a.clientY/Math.max(1,window.innerHeight)*2-1)},window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointer,{passive:!0}),this._lastFrameTime=0,this.resize()}refreshExtensions(){let t=this.gl;t&&(this.extFloat=t.getExtension("EXT_color_buffer_float"),this.extHalfFloat=t.getExtension("EXT_color_buffer_half_float"),this.extFloatLinear=t.getExtension("OES_texture_float_linear"),t.getExtension("OES_texture_half_float_linear"))}get width(){return this.canvas.width}get height(){return this.canvas.height}get output(){return{width:this.canvas.width,height:this.canvas.height}}get aspect(){return this.canvas.width/Math.max(1,this.canvas.height)}_cssSize(){if(this.container){let t=this.container.getBoundingClientRect();if(t.width>0&&t.height>0)return{width:t.width,height:t.height};if(this.container.clientWidth>0&&this.container.clientHeight>0)return{width:this.container.clientWidth,height:this.container.clientHeight}}return{width:window.innerWidth||1,height:window.innerHeight||1}}resize(){if(this.disposed)return!1;let{width:t,height:n}=this._cssSize(),r=Math.min(window.devicePixelRatio||1,this.quality.maxDpr)*this.adaptive.scale,i=Math.max(2,Math.round(t*r)),s=Math.max(2,Math.round(n*r));return this.cssWidth=t,this.cssHeight=n,i===this.canvas.width&&s===this.canvas.height?!1:(this.canvas.width=i,this.canvas.height=s,this.gl.viewport(0,0,i,s),this.onScaleChange&&this.onScaleChange(i,s),!0)}setQuality(t){let n=Ra(t);return n.name===this.quality.name?!1:(this.quality=n,this.adaptive=Ca(n),this.resize(),!0)}sampleFrame(t){return!Number.isFinite(t)||t<=0?!1:(this.frameMs=this.frameMs===0?t:this.frameMs*.9+t*.1,this.fps=1e3/Math.max(1,this.frameMs),this.adaptive.sample(t)?this.resize():!1)}beginFrame(){let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clear(t.COLOR_BUFFER_BIT)}getStats(){return{fps:Math.round(this.fps*10)/10,frameMs:Math.round(this.frameMs*100)/100,cpuMs:Math.round(this.cpuMs*100)/100,width:this.canvas.width,height:this.canvas.height,cssWidth:this.cssWidth,cssHeight:this.cssHeight,scale:Math.round(this.adaptive.scale*100)/100,quality:this.quality.name}}dispose(){if(this.disposed)return;this.disposed=!0,window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointer),this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas);let t=this.gl.getExtension("WEBGL_lose_context");t&&t.loseContext(),this.gl=null}};var nc=Object.freeze(["keep","merge","refactor","retire"]),Nn=Object.freeze({fluidFields:{decision:"keep",family:"fluidFields",variant:"membrane",classic:!1,reason:"T\xE9cnica GPU propia y buena base de variantes."},organicStructures:{decision:"keep",family:"organicStructures",variant:"knot",classic:!1,reason:"Mesh 3D con Fresnel y silueta propia."},mathematicalForms:{decision:"keep",family:"mathematicalForms",variant:"mandelbulb",classic:!1,reason:"Raymarch + SDF con alto techo visual."},temporalVeil:{decision:"refactor",family:"temporalSystems",variant:"veil",classic:!1,reason:"Base del feedback global y de la familia temporal."},tunnel:{decision:"refactor",family:"kineticGeometry",variant:"tunnel",classic:!0,reason:"Concepto de t\xFAnel reutilizable como variante geom\xE9trica."},spiral:{decision:"refactor",family:"kineticGeometry",variant:"spiral",classic:!0,reason:"Espiral cl\xE1sica; variante de geometr\xEDa cin\xE9tica."},mandala:{decision:"refactor",family:"kineticGeometry",variant:"mandala",classic:!0,reason:"Simetr\xEDa radial; variante de geometr\xEDa cin\xE9tica."},particles:{decision:"merge",family:"fluidFields",variant:"swarm",classic:!0,reason:"Se solapa con Fluid Fields; queda como variante y cl\xE1sico."},waves:{decision:"refactor",family:"wavesAndFields",variant:"waves",classic:!0,reason:"Base de la familia de ondas y campos."},fractal:{decision:"refactor",family:"fractalGrowth",variant:"tree",classic:!0,reason:"Recursi\xF3n ramificada; base de crecimiento fractal."},matrix:{decision:"retire",family:"classics",variant:"matrix",classic:!0,reason:"Referencia literal; no es una familia visual."},glitch:{decision:"retire",family:"classics",variant:"glitch",classic:!0,reason:"Su valor es post-proceso/transici\xF3n, no una familia."},melt:{decision:"retire",family:"classics",variant:"melt",classic:!0,reason:"Efecto puntual fuera de la taxonom\xEDa principal."},fractalGlitch:{decision:"merge",family:"fractalGrowth",variant:"glitch",classic:!0,reason:"Duplicaba el fractal con interferencias."},waveGlitch:{decision:"merge",family:"wavesAndFields",variant:"glitch",classic:!0,reason:"Duplicaba las ondas con interferencias."},sacredGeometry:{decision:"merge",family:"kineticGeometry",variant:"sacred",classic:!0,reason:"Casi id\xE9ntico a mandala; variante sagrada."},biomech:{decision:"refactor",family:"organicStructures",variant:"biomech",classic:!0,reason:"Estructura org\xE1nica; variante de Organic Structures."},dune:{decision:"merge",family:"wavesAndFields",variant:"dunes",classic:!0,reason:"Ondas + geometr\xEDa; variante de dunas."},yinYang:{decision:"retire",family:"classics",variant:"yinYang",classic:!0,reason:"S\xEDmbolo \xFAnico, no una familia."}});function W(e,t,n,a=!1){return{label:e,effect:t,structural:n,implemented:a}}var xe=Object.freeze({fluidFields:{id:"fluidFields",label:"Fluid Fields",description:"Tejido de part\xEDculas y membranas vivas.",renderer:"webgl",effect:"fluidFields",defaultVariant:"membrane",variants:{membrane:W("Membrana","fluidFields",{topology:"open-cylinder",folds:3},!0),torus:W("Toro","fluidFields",{topology:"torus",folds:0},!0),ribbon:W("Cinta","fluidFields",{topology:"twisted-ribbon",folds:2},!0),smoke:W("Humo","fluidFields",{topology:"volume",folds:5},!0),swarm:W("Enjambre","fluidFields",{topology:"free-swarm",folds:0},!0)}},organicStructures:{id:"organicStructures",label:"Organic Structures",description:"Membranas topol\xF3gicas transl\xFAcidas y volumen real.",renderer:"webgl",effect:"organicStructures",defaultVariant:"knot",variants:{knot:W("Nudo","organicStructures",{topology:"torus-knot",shell:"translucent"},!0),cell:W("C\xE9lula","organicStructures",{topology:"cell",shell:"membrane"},!0),coral:W("Coral","organicStructures",{topology:"coral",shell:"branched"},!0),biomech:W("Biomech","organicStructures",{topology:"biomech",shell:"segmented"},!0)}},mathematicalForms:{id:"mathematicalForms",label:"Mathematical Forms",description:"Formas matem\xE1ticas volum\xE9tricas por ray marching.",renderer:"webgl",effect:"mathematicalForms",defaultVariant:"mandelbulb",variants:{mandelbulb:W("Mandelbulb","mathematicalForms",{surface:"mandelbulb",symmetry:"radial"},!0),knot:W("Nudo SDF","mathematicalForms",{surface:"torus-knot",symmetry:"none"},!0),lattice:W("Ret\xEDcula","mathematicalForms",{surface:"lattice",symmetry:"cubic"},!0),orb:W("Orbe","mathematicalForms",{surface:"sphere",symmetry:"radial"},!0)}},temporalSystems:{id:"temporalSystems",label:"Temporal Systems",description:"Estelas, acumulaci\xF3n y memoria visual.",renderer:"webgl",effect:"temporalVeil",defaultVariant:"veil",variants:{veil:W("Velo","temporalVeil",{feedback:"warp",emitters:"filaments"},!0),echo:W("Eco","temporalVeil",{feedback:"echo",emitters:"rings"},!0),smear:W("Smear","temporalVeil",{feedback:"directional",emitters:"streaks"},!0),tunnel:W("T\xFAnel temporal","temporalVeil",{feedback:"zoom",emitters:"tunnel"},!0)}},kineticGeometry:{id:"kineticGeometry",label:"Kinetic Geometry",description:"Geometr\xEDa cin\xE9tica: t\xFAneles, espirales y simetr\xEDas radiales.",renderer:"p5",effect:"tunnel",defaultVariant:"tunnel",variants:{tunnel:W("T\xFAnel","tunnel",{symmetry:"radial",motif:"ellipses"},!0),spiral:W("Espiral","spiral",{symmetry:"spiral",motif:"dots"},!0),mandala:W("M\xE1ndala","mandala",{symmetry:"radial",motif:"petals"},!0),sacred:W("Sagrada","sacredGeometry",{symmetry:"radial",motif:"polygons"},!0),flower:W("Flor","mandala",{symmetry:"radial",motif:"flower"},!0)}},wavesAndFields:{id:"wavesAndFields",label:"Waves & Fields",description:"Ondas, dunas e interferencias sobre el plano.",renderer:"p5",effect:"waves",defaultVariant:"waves",variants:{waves:W("Olas","waves",{field:"sine-lines",motif:"layered"},!0),glitch:W("Olas Glitch","waveGlitch",{field:"sine-distorted",motif:"glitch"},!0),dunes:W("Dunas","dune",{field:"dunes",motif:"sand"},!0),interference:W("Interferencia","waves",{field:"interference",motif:"ripples"},!0)}},fractalGrowth:{id:"fractalGrowth",label:"Fractal Growth",description:"Crecimiento recursivo y estructuras ramificadas.",renderer:"p5",effect:"fractal",defaultVariant:"tree",variants:{tree:W("\xC1rbol","fractal",{growth:"recursive-tree",motif:"branches"},!0),glitch:W("\xC1rbol Glitch","fractalGlitch",{growth:"recursive-tree",motif:"glitch"},!0),coral:W("Coral","biomech",{growth:"radial",motif:"coral"},!0),tendril:W("Tendril","biomech",{growth:"radial",motif:"tendrils"},!0)}},classics:{id:"classics",label:"Cl\xE1sicos",description:"Efectos hist\xF3ricos conservados fuera de la taxonom\xEDa principal.",renderer:"p5",effect:"matrix",defaultVariant:"matrix",variants:{matrix:W("Matrix","matrix",{motif:"code-rain"},!0),glitch:W("Glitch","glitch",{motif:"scanlines"},!0),melt:W("Melt","melt",{motif:"dripping"},!0),yinYang:W("Yin Yang","yinYang",{motif:"symbol"},!0)}}}),Ao=Object.freeze(Object.keys(xe));function Wt(e){return Object.prototype.hasOwnProperty.call(xe,e)?xe[e]:null}function ka(e){let t=Nn[e];if(t)return t.family;for(let n of Object.values(xe)){if(n.effect===e)return n.id;for(let a of Object.values(n.variants))if(a.effect===e)return n.id}return null}function dt(e){if(!e)return null;for(let t of Object.values(xe))if(t.variants?.[e.variant]?.effect===e.effect)return t.id;return ka(e.effect)}function Ve(e){let t=Nn[e];return t?t.variant:"default"}function Tt(e,t){let n=Wt(e);if(!n)return null;let a=t&&n.variants[t]?t:n.defaultVariant,r=n.variants[a];return{family:n,variantId:a,entry:r,effect:r.effect||n.effect}}function ln({includeClassics:e=!0}={}){return Ao.filter(t=>e||t!=="classics").map(t=>xe[t])}function _r(){return Object.keys(Nn).filter(e=>Nn[e].decision==="retire")}function To(e,t){let n=Wt(e);if(!n)return 0;let r=Object.keys(n.variants).indexOf(t);return r<0?0:r}function Fo(e,t){let n=Wt(e);if(!n)return null;let a=Object.keys(n.variants);return a[Math.max(0,Math.min(a.length-1,Number(t)|0))]||n.defaultVariant}function Ir(e,t){let n=ka(e);return n?To(n,t||Ve(e)):0}function Br(e,t){let n=ka(e);return n?Fo(n,t):Ve(e)}var Dr=Object.freeze(["dissolve","luma","zoom","wipe","feedback"]),oc=Object.freeze(["smooth","cubic","expo","linear"]),Or=Object.freeze({dissolve:"Disolver",luma:"Luz",zoom:"Zoom",wipe:"Barrido",feedback:"Feedback"});function Pa(e,t,n){return Math.min(n,Math.max(t,e))}function zr(e,t){let n=Pa(Number(t)||0,0,1);switch(e){case"linear":return n;case"cubic":return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;case"expo":return n===0?0:n===1?1:n<.5?Math.pow(2,20*n-10)/2:(2-Math.pow(2,-20*n+10))/2;case"smooth":default:return n*n*(3-2*n)}}function Ur(e){switch(e){case"luma":return 1;case"zoom":return 2;case"wipe":return 3;case"feedback":return 1;default:return 0}}function Vr(e){switch(e){case"cubic":return"cubic-bezier(0.22, 0.8, 0.25, 1)";case"expo":return"cubic-bezier(0.16, 1, 0.3, 1)";case"linear":return"linear";case"smooth":default:return"ease-in-out"}}function Nr(e){return e?.effect?dt(e):null}function Gr(e={}){let t=Number.isFinite(e.seed)?e.seed>>>0:null,n=e.random||(t!=null?Pe(t):Math.random),a=Nr(e.from),r=Nr(e.to),i=!!(a&&r&&a===r),s=e.sameBackend!==!1,o=e.audio||{},l=Pa((Number(o.level)||0)*.45+(Number(o.kickFlash)||0)*.35+(Number(o.bassFast)||0)*.2,0,1),c;s?i?c=["dissolve","zoom","luma"]:c=["zoom","wipe","luma","feedback","dissolve"]:c=["luma","dissolve","wipe"];let d=c.filter(E=>E!==e.lastType),f=d.length?d:c,m=f[Math.min(f.length-1,Math.floor(n()*f.length))],h=i?1500:s?2100:1400,u=i?700:s?1400:600,v=h+n()*u;v*=1-l*.24,v=Math.round(Pa(v,900,3800));let x=m==="zoom"||m==="feedback"?"cubic":m==="wipe"?"expo":"smooth",g=n()*Math.PI*2;return{type:m,durationMs:v,easing:x,direction:[Math.cos(g),Math.sin(g)],seed:Math.floor(n()*2147483647),sameFamily:i,sameBackend:s,energy:Math.round(l*100)/100}}function Hr(e){return e==="feedback"||e==="feedback-smear"?{amount:.2,decay:.025,zoom:.4}:e==="zoom"?{amount:.08,decay:.01,zoom:.2}:null}var qr={1:[1,0,0],2:[.62,.38,0],3:[.5,.3,.2]},Dn=class{constructor(t,n,a={}){this.gl=t,this.quad=n,this.mips=Math.max(1,Math.min(3,a.mips||2)),this.format=a.hdr?"rgba16f":"rgba8",this.bloomQuality=a.bloomQuality||9,this.bright=new ce(t,ze,br,"post:bright"),this.blur=new ce(t,ze,yr,"post:blur"),this.copy=new ce(t,ze,wr,"post:copy"),this.mix=new ce(t,ze,xr,"post:mix"),this.feedback=new ce(t,ze,Er,"post:feedback"),this.composite=new ce(t,ze,Mr,"post:composite"),this.levels=[],this.mixTarget=null,this.feedbackTargets=[],this.feedbackIndex=0,this.width=0,this.height=0,this.disposed=!1}resize(t,n){if(t=Math.max(1,t|0),n=Math.max(1,n|0),t===this.width&&n===this.height)return;this.width=t,this.height=n;for(let l of this.levels)l.a.dispose(),l.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=new me(this.gl,{width:t,height:n,format:this.format});for(let l of this.feedbackTargets)l.dispose();let a=Math.max(1,t>>1),r=Math.max(1,n>>1);this.feedbackTargets=[new me(this.gl,{width:a,height:r,format:this.format}),new me(this.gl,{width:a,height:r,format:this.format})],this.feedbackIndex=0;let i=this.gl;for(let l of this.feedbackTargets)l.bind(),i.clearColor(0,0,0,1),i.clear(i.COLOR_BUFFER_BIT);i.bindFramebuffer(i.FRAMEBUFFER,null);let s=Math.max(1,t>>1),o=Math.max(1,n>>1);for(let l=0;l<this.mips;l++)this.levels.push({a:new me(this.gl,{width:s,height:o,format:this.format}),b:new me(this.gl,{width:s,height:o,format:this.format}),width:s,height:o}),s=Math.max(1,s>>1),o=Math.max(1,o>>1)}render(t,n,a={},r=null,i=1){let s=this.gl;if(this.levels.length===0)return;r&&this.mixTarget&&(this.mixTarget.bind(),s.clearColor(0,0,0,1),s.clear(s.COLOR_BUFFER_BIT),this.mix.use().set("uSceneA",0).set("uSceneB",1).set("uMix",Math.max(0,Math.min(1,i))).set("uMode",Ur(a.transitionType||"dissolve")).set("uDirection",a.transitionDirection||[1,0]).set("uSeed",Number(a.transitionSeed)||0),this._bindTexture(t.texture,0),this._bindTexture(r.texture,1),this.quad.draw(),t=this.mixTarget);let o=Math.max(0,Math.min(1,Number(a.feedback??0)));if(o>0&&this.feedbackTargets.length===2){let h=this.feedbackTargets[this.feedbackIndex],u=this.feedbackTargets[1-this.feedbackIndex];u.bind(),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),this.feedback.use().set("uScene",0).set("uPrev",1).set("uResolution",[u.width,u.height]).set("uTime",a.time??0).set("uFeedback",o).set("uDecay",Math.max(.5,Math.min(.999,Number(a.feedbackDecay??.92)))).set("uZoom",Number(a.feedbackZoom??.5)).set("uRotation",Number(a.feedbackRotation??.3)).set("uWarp",Number(a.feedbackWarp??.5)),this._bindTexture(t.texture,0),this._bindTexture(h.texture,1),this.quad.draw(),t=u,this.feedbackIndex=1-this.feedbackIndex}s.disable(s.DEPTH_TEST),s.disable(s.BLEND),s.disable(s.CULL_FACE),this.levels[0].a.bind(),s.clearColor(0,0,0,1),s.clear(s.COLOR_BUFFER_BIT),this.bright.use().set("uScene",0).set("uThreshold",a.bloomThreshold??.55).set("uKnee",a.bloomKnee??.25).set("uIntensity",1),this._bindTexture(t.texture,0),this.quad.draw();for(let h=0;h<this.levels.length;h++){let u=this.levels[h];if(h>0){let g=this.levels[h-1];u.a.bind(),s.clearColor(0,0,0,1),s.clear(s.COLOR_BUFFER_BIT),this.copy.use().set("uSource",0),this._bindTexture(g.a.texture,0),this.quad.draw()}let v=1/u.width,x=1/u.height;u.b.bind(),s.clear(s.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[v*1.4,0]).set("uQuality",this.bloomQuality),this._bindTexture(u.a.texture,0),this.quad.draw(),u.a.bind(),s.clear(s.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[0,x*1.4]).set("uQuality",this.bloomQuality),this._bindTexture(u.b.texture,0),this.quad.draw()}s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,n.width,n.height),s.clearColor(0,0,0,1),s.clear(s.COLOR_BUFFER_BIT);let c=qr[this.levels.length]||qr[1],d=this.levels[0]?.a,f=this.levels[1]?.a||d,m=this.levels[2]?.a||f;this.composite.use().set("uScene",0).set("uBloom0",1).set("uBloom1",2).set("uBloom2",3).set("uBloomWeights",c).set("uBloomStrength",a.bloomStrength??.9).set("uExposure",a.exposure??1).set("uVignette",a.vignette??.55).set("uGrain",a.grain??.035).set("uAberration",a.aberration??.012).set("uTime",a.time??0).set("uResolution",[n.width,n.height]),this._bindTexture(t.texture,0),this._bindTexture(d?.texture??null,1),this._bindTexture(f?.texture??null,2),this._bindTexture(m?.texture??null,3),this.quad.draw()}_bindTexture(t,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,t)}dispose(){if(!this.disposed){this.disposed=!0;for(let t of this.levels)t.a.dispose(),t.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=null;for(let t of this.feedbackTargets)t.dispose();this.feedbackTargets=[],this.bright.dispose(),this.blur.dispose(),this.copy.dispose(),this.mix.dispose(),this.feedback.dispose(),this.composite.dispose()}}};var Ia=2,Ro=Object.freeze(["manual","generated","mutated"]),La=Object.freeze({mode:"procedural",hue:.56,saturation:.9}),ft=Object.freeze({bloom:.85,exposure:.98,vignette:.55,grain:.028,aberration:.014,feedback:.25,feedbackDecay:.92}),Co=Object.freeze({enabled:!0,rates:{hue:.01,warp:.015}}),_a=0;function Ee(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function ko(e){return e==null?e:JSON.parse(JSON.stringify(e))}function tt(e,t,n){return Math.min(n,Math.max(t,e))}function Ge(e,t){let n=Number(e);return Number.isFinite(n)?n:t}function ht(){try{let e=globalThis.crypto;if(e&&typeof e.getRandomValues=="function"){let t=new Uint32Array(1);return e.getRandomValues(t),t[0]>>>0}}catch{}return Math.random()*4294967295>>>0}function pt(e="sc"){_a=(_a+1)%16777215;let t=Math.random().toString(36).slice(2,7);return`${e}_${Date.now().toString(36)}_${_a.toString(36)}_${t}`}function Po(e){let t=Ee(e)?e:{};return{...La,...t,hue:tt(Ge(t.hue,La.hue),0,1),saturation:tt(Ge(t.saturation,La.saturation),0,1)}}function Lo(e){let t=Ee(e)?e:{},n={...ft,...t};return n.bloom=tt(Ge(n.bloom,ft.bloom),0,3),n.exposure=tt(Ge(n.exposure,ft.exposure),.1,3),n.vignette=tt(Ge(n.vignette,ft.vignette),0,1),n.grain=tt(Ge(n.grain,ft.grain),0,.2),n.aberration=tt(Ge(n.aberration,ft.aberration),0,.1),n.feedback=tt(Ge(n.feedback,ft.feedback),0,1),n.feedbackDecay=tt(Ge(n.feedbackDecay,ft.feedbackDecay),.5,.999),n}function _o(e){let t=Ee(e)?e:{},n=Ee(t.rates)?t.rates:{};return{enabled:t.enabled!==!1,rates:{...Co.rates,...n}}}function Io(e){if(!e||!Ee(e))return null;let t=Ge(e.timeOffset,0);return{timeOffset:Math.max(0,t)}}function O(e={}){let t=String(e.effect||"fluidFields"),n=String(e.variant||Ve(t)),a=Math.max(0,Math.floor(Ge(e.seed??e.params?.seed,1)))>>>0,r=new Date().toISOString(),i=Ro.includes(e.origin)?e.origin:"manual";return{schemaVersion:Ia,id:String(e.id||pt()),name:String(e.name||""),createdAt:e.createdAt||r,updatedAt:e.updatedAt||r,origin:i,parentId:e.parentId?String(e.parentId):null,effect:t,variant:n,seed:a,params:Ee(e.params)?ko(e.params):{},palette:Po(e.palette),post:Lo(e.post),drift:_o(e.drift),moment:Io(e.moment),tags:Array.isArray(e.tags)?e.tags.map(String):[],favorite:!!e.favorite}}function gt(e){if(!Ee(e))throw new Error("Escena inv\xE1lida: se esperaba un objeto");if(e.scene&&Ee(e.scene))return gt(e.scene);if(!e.state&&!e.effect)throw new Error("Escena inv\xE1lida: falta effect");if(e.state&&Ee(e.state))return cn(e.state,{id:e.id,name:e.name,createdAt:e.createdAt});let t=Number(e.schemaVersion??1);if(t>Ia)throw new Error(`schemaVersion ${t} no soportada (m\xE1xima ${Ia})`);return O(e)}function cn(e={},t={}){let n=e.effect||"fluidFields",a=Ee(e.params)?e.params:{},r=e.variant||Ee(e.scene)&&e.scene.variant||Ve(n),i=e.seed??a.seed??(Ee(e.scene)?e.scene.seed:void 0),s=Ee(e.scene)?e.scene:{};return O({...s,effect:n,variant:r,seed:i,params:a,id:t.id||s.id,name:t.name||s.name,createdAt:t.createdAt||s.createdAt,origin:s.origin||"manual",parentId:s.parentId||null,palette:s.palette,post:s.post,drift:s.drift,moment:s.moment,tags:s.tags,favorite:s.favorite})}function On(e){let t=O(e);return{...t.params,seed:t.seed}}function Bo(e){let t=globalThis.TextEncoder,n=new t().encode(e),a="",r=32768;for(let l=0;l<n.length;l+=r)a+=String.fromCharCode(...n.subarray(l,l+r));let i=globalThis.btoa,s=globalThis.Buffer;return(typeof i=="function"?i(a):s.from(a,"binary").toString("base64")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function No(e){let t=String(e).replace(/-/g,"+").replace(/_/g,"/"),n=t+"=".repeat((4-t.length%4)%4),a=globalThis.atob,r=globalThis.Buffer,i=typeof a=="function"?a(n):r.from(n,"base64").toString("binary"),s=Uint8Array.from(i,l=>l.charCodeAt(0)),o=globalThis.TextDecoder;return new o().decode(s)}function $r(e){let t=O(e),n={e:t.effect,r:t.variant,s:t.seed,p:t.params,l:t.palette,o:t.post,d:t.drift,m:t.moment,n:t.name||void 0};return Bo(JSON.stringify(n))}function jr(e){if(!e)return null;try{let t=JSON.parse(No(e));return!Ee(t)||!t.e?null:O({effect:t.e,variant:t.r,seed:t.s,params:t.p,palette:t.l,post:t.o,drift:t.d,moment:t.m,name:t.n})}catch{return null}}var Ba="fluidFields";function Do(e){return!Number.isFinite(e)||e<=0?1/60:Math.min(e,.05)}function Oo(e){return e&&e!=="auto"?e:Ue()?"lite":"high"}function zo(e,t=Math.random){return e==="auto"?1500+t()*2500:Math.max(0,Number(e)||0)}function Wr(e={}){let{container:t=null,canvas:n=null,autoStart:a=!0,effectName:r=Ba,params:i={},onStats:s=null}=e,o=Oo(e.quality),l=_n(),c=null,d=null,f=null,m=null,h=null,u=null,v=null,x=null,g=!1,E=0,p=0,b=!1,S=0,w={},M={};function A(){f&&(f.dispose(),f=null),d||(d=ct(c.gl));let P=ke(c.gl,"rgba16f");f=new Dn(c.gl,d,{mips:c.quality.bloomMips,hdr:P,bloomQuality:c.quality.bloomQuality}),f.resize(c.width,c.height)}function _(P,R){let D=Cr(P,c,R||i);return D.initialize(),D.onResize(c.width,c.height),D}function I(P,R){m&&(m.dispose(),m=null),h&&(h.dispose(),h=null),u=null,A(),v=P,m=_(P,R)}function z(P){if(!g)return;if(E=requestAnimationFrame(z),document.visibilityState==="hidden"){p=P;return}let R=p===0?16.67:P-p;p=P,l.tick(R);let D=Do(R/1e3);Fn(D);let te=Ce(),ue=typeof performance<"u"?performance.now():Date.now();try{U(D,te)}catch(Ae){console.error("UmbralEngine frame error:",Ae),T();return}let ie=typeof performance<"u"?performance.now():Date.now();c.cpuMs=ie-ue,c.sampleFrame(R)&&(m.onResize(c.width,c.height),h&&h.onResize(c.width,c.height)),s&&P-S>500&&(S=P,s(Me()))}function U(P,R=Ce()){let D=1;if(h&&u){u.elapsed+=P;let _t=Math.min(1,u.elapsed/Math.max(.001,u.duration));D=zr(u.easing||"smooth",_t),h.setAudioFeatures?.(R),h.update(P,R),h.render(c)}m.setAudioFeatures?.(R),m.update(P,R),m.render(c);let te=h?h.getSceneTarget():null,ue=m.getSceneTarget(),ie=m.getPostParams(),pe=R.enabled?m.params?.audio??1:0,Ae=ne(),Xe=Number(Ae.volume?.exposure??.2),at=Number(Ae.volume?.bloom??.15),Lt=Number(Ae.kick?.bloomPulse??.18),be=Ae.feedback||{},Xn=_t=>Math.min(1,Math.max(0,Number(_t)||0)),ge={exposure:(ie.exposure??1)*(1+(R.rms*Xe+R.kickFlash*Xe*.6)*pe),bloomStrength:(ie.bloomStrength??1)*(1+(R.high*.3+R.rms*at+R.kickFlash*Lt)*pe),feedback:Xn((ie.feedback??be.amount??.25)+((R.bassFast||0)*Number(be.bassZoom??.35)*.22+(R.kickFlash||0)*.12)*pe),feedbackDecay:Math.min(.999,Math.max(.5,(ie.feedbackDecay??be.decay??.92)-(R.kick||0)*Number(be.kickDecay??.035)*pe)),feedbackZoom:Math.max(0,(ie.feedbackZoom??be.zoom??.5)+(R.bassFast||0)*Number(be.bassZoom??.35)*pe),feedbackRotation:(ie.feedbackRotation??be.rotation??.3)+(R.midFast||0)*Number(be.midRotation??.4)*pe,feedbackWarp:Math.max(0,(ie.feedbackWarp??be.warp??.5)+(R.highFast||0)*Number(be.highWarp??.25)*pe)},rt=Hr(u?.type);rt&&(ge.feedback=Xn(ge.feedback+rt.amount),ge.feedbackDecay=Math.min(.985,ge.feedbackDecay+rt.decay),ge.feedbackZoom=Math.max(0,ge.feedbackZoom+rt.zoom)),f.render(te||ue,c.output,{...ie,...ge,...w,transitionType:u?.type||"dissolve",transitionDirection:u?.direction||[1,0],transitionSeed:u?.seed||0,transitionProgress:D},te?ue:null,D),h&&u&&u.elapsed>=u.duration&&(h.dispose(),h=null,u=null)}function j(){b||g||(g=!0,p=0,z(typeof performance<"u"?performance.now():Date.now()))}function T(){g=!1,E&&cancelAnimationFrame(E),E=0}function F(P){return zo(P)}function B(P){let R={...P||{}};return delete R.variant,delete R.seed,R}function V(P=null){let R=m?m.getParameters():{},D=Br(v,R.variant??0);return O({...P||x||{},effect:v,variant:D,seed:R.seed??1,params:B(R)})}function K(P,R,D={}){if(!Y(P))throw new Error(`Efecto GPU desconocido: ${P}`);if(P===v)return R&&m.setParameters(R),x=D.scene?O({...D.scene,effect:P}):V(),m;v&&m&&(M[v]=m.getParameters());let te=F(D.transitionMs??0),ue=m,ie=v,pe=_(P,{...i,...M[P]||{},...R||{}});return ue&&te>0?(h&&h.dispose(),h=ue,u={from:ie,to:P,elapsed:0,duration:te/1e3,type:D.transitionType||"dissolve",easing:D.transitionEasing||"smooth",direction:D.transitionDirection||[1,0],seed:D.transitionSeed||0}):ue&&(ue.dispose(),u=null,h=null),m=pe,v=P,x=D.scene?O({...D.scene,effect:P}):V(),m}function fe(P,R={}){let D=O(P);if(!Y(D.effect))throw new Error(`La escena usa un efecto no-GPU: ${D.effect}`);let te=Ir(D.effect,D.variant),ue={...On(D),variant:te},ie=F(R.transitionMs??0);if(D.effect===v&&m&&ie>0){M[v]=m.getParameters();let pe=m,Ae=_(D.effect,{...i,...M[D.effect]||{},...ue});return h&&h.dispose(),h=pe,u={from:v,to:D.effect,elapsed:0,duration:ie/1e3,type:R.transitionType||"dissolve",easing:R.transitionEasing||"smooth",direction:R.transitionDirection||[1,0],seed:R.transitionSeed||0},m=Ae,x=O({...D,effect:D.effect,variant:D.variant,seed:D.seed}),x}return K(D.effect,ue,{...R,scene:D}),x=O({...D,effect:D.effect,variant:D.variant,seed:D.seed}),x}function we(){return m?V():null}function Z(P){if(!m)return[];let R=m.setParameters(P);return h&&h.setParameters(P),R.length&&(x=V()),R}function ee(){return m?m.getParameters():{}}function re(){return m?m.getSchema():{}}function oe(P){if(!c.setQuality(P))return;let R=m?m.getParameters():i;I(v,R)}function Ye(P){Object.assign(w,P||{})}function Me(){return{...c.getStats(),effect:v,particleSize:m?.particleSize||0,particleCount:m?.particleCount||0,activeParticles:m?.particleCount?Math.floor(m.particleCount*(m.params.density??1)):0,transitioning:!!u,transitionFrom:u?.from||null,transitionType:u?.type||null,transitionProgress:u?Math.round(u.elapsed/u.duration*100)/100:1,renderer:"webgl2"}}function Se(){c&&(c.canvas.style.display="block",j())}function Yt(){c&&(T(),h&&(h.dispose(),h=null),u=null,c.canvas.style.display="none")}function Pt(P){P.preventDefault(),T(),c.contextLost=!0,c.canvas.dispatchEvent(new CustomEvent("uv:engine-context-lost"))}function qe(){c.contextLost=!1;let P=v||Ba,R=(D=0)=>{if(!b){c.refreshExtensions?.();try{let te=m?m.getParameters():i;I(P,te),c.resize(),m.onResize(c.width,c.height),j()}catch(te){if(D<3){setTimeout(()=>R(D+1),120);return}console.error("No se pudo restaurar el contexto WebGL:",te),window.dispatchEvent(new CustomEvent("uv:engine-restore-failed",{detail:{error:te}}))}}};typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>R(0)):R(0)}function L(){b||(b=!0,T(),X(),m&&m.dispose(),m=null,x=null,h&&h.dispose(),h=null,f&&f.dispose(),f=null,d&&d.dispose(),d=null,c&&(c.canvas.removeEventListener("webglcontextlost",Pt),c.canvas.removeEventListener("webglcontextrestored",qe),c.dispose()),c=null)}c=new Bn({container:t,canvas:n,quality:o,onScaleChange:(P,R)=>{f&&f.resize(P,R),m&&m.onResize(P,R),h&&h.onResize(P,R)}}),c.canvas.addEventListener("webglcontextlost",Pt,!1),c.canvas.addEventListener("webglcontextrestored",qe,!1);function $(P){let R=P?.detail?.lite??Ue();oe(R?"lite":"high")}window.addEventListener("uv:lite-mode",$);let X=()=>window.removeEventListener("uv:lite-mode",$);try{I(r||Ba,i)}catch(P){throw f&&f.dispose(),f=null,d&&d.dispose(),d=null,window.removeEventListener("uv:lite-mode",$),c.dispose(),c=null,P}return a&&j(),{get canvas(){return c?.canvas||null},get gl(){return c?.gl||null},get renderer(){return c},get effect(){return m},get currentEffect(){return v},get currentScene(){return x?O(x):null},get transitioning(){return!!u},get running(){return g},get fpsCounter(){return l},start:j,stop:T,show:Se,hide:Yt,renderFrame:U,setEffect:K,setScene:fe,getScene:we,setParameters:Z,getParameters:ee,getSchema:re,setQuality:oe,setPostParams:Ye,getStats:Me,dispose:L}}function Da(e,t){return!(e&&t)}function Na(e){e&&(e.parentNode?e.parentNode.removeChild(e):e.remove?.())}function Kr(e={}){let t=e.source;if(!t||!t.width||!t.height)return null;let n=e.container||document.body,a=n.ownerDocument||document,r=Math.max(0,Number(e.durationMs)||0),i=e.easing||"ease-in-out",s=e.type||"dissolve",o;try{o=a.createElement("canvas")}catch{return null}o.width=t.width,o.height=t.height,o.className="uv-backend-crossfade",o.setAttribute("aria-hidden","true"),o.style.position="fixed",o.style.inset="0",o.style.width="100%",o.style.height="100%",o.style.zIndex="5",o.style.pointerEvents="none",o.style.opacity="1",o.style.transformOrigin="center",o.style.willChange="opacity, transform, clip-path",o.style.transition=`opacity ${r}ms ${i}, transform ${r}ms ${i}, clip-path ${r}ms ${i}`,s==="wipe"&&(o.style.clipPath="inset(0 0 0 0)");let l;try{l=e.contextFactory?e.contextFactory(o):o.getContext("2d")}catch{l=null}if(!l)return null;try{l.drawImage(t,0,0)}catch{return Na(o),null}n.appendChild(o);let c=e.requestFrame||(typeof requestAnimationFrame=="function"?requestAnimationFrame:u=>setTimeout(u,16)),d=e.setTimeoutFn||(typeof setTimeout=="function"?setTimeout:u=>u()),f=!1,m=!1;function h(){m||(m=!0,s==="zoom"?(o.style.transform="scale(1.08)",o.style.opacity="0"):s==="wipe"?o.style.clipPath="inset(0 0 0 100%)":o.style.opacity="0")}return{canvas:o,finish(){f||(f=!0,c(()=>c(h)),d(h,80),d(()=>Na(o),r+160))},cancel(){f||(f=!0,Na(o))}}}var un=null,Xr=null,Ft=null,de=null,Le=null,mn=null,G=null,zn=null,nt=null,He=null,Vn={isLite:!1},vt=!1,Yr=null,Rt=null,Uo=Fa();function Oa(){Vn={...Vn,isLite:Ue()}}function Vo(){nt&&(nt.style.display="none"),Le&&Le.stop()}function Qr(){nt&&(nt.style.display="block")}function Zr(){return document.querySelector("#generator main")||document.body}function Go(){return G?.canvas&&G.canvas.style.display!=="none"?G.canvas:nt&&nt.style.display!=="none"?nt:G?.canvas||nt}function Jr(e){Rt&&(Rt.cancel(),Rt=null);let t=Go();t&&(Rt=Kr({source:t,durationMs:e.transitionMs,easing:Vr(e.transitionEasing),type:e.transitionType,container:document.body}))}function Un(){Rt&&(Rt.finish(),Rt=null)}function ei(e,t={}){if(!de)return{transitionMs:0};if(t.transitionMs===0)return{...t,transitionMs:0};if(t.transitionType&&Number.isFinite(Number(t.transitionMs)))return{...t};let n=Y(de),a=Y(e),r=Ua(),i=O({effect:e,variant:Ve(e)}),s=Gr({from:r,to:i,audio:Ce(),lastType:Yr,sameBackend:n===a});return Yr=s.type,{...s,transitionMs:t.transitionMs==="auto"||t.transitionMs==null?s.durationMs:t.transitionMs,transitionType:t.transitionType||s.type,transitionEasing:t.transitionEasing||s.easing,transitionDirection:t.transitionDirection||s.direction,transitionSeed:t.transitionSeed??s.seed}}function za(e,t=null,n={}){if(!jt[e]){console.warn("Efecto GPU no encontrado:",e);return}if(un&&Vo(),zn=t||zn||Zr(),G){let a=G.currentEffect===e,r=G.running;G.setEffect(e,void 0,{transitionMs:a||!r?0:n.transitionMs??1e3,transitionType:n.transitionType,transitionEasing:n.transitionEasing,transitionDirection:n.transitionDirection,transitionSeed:n.transitionSeed}),G.show(),mn=G.fpsCounter}else{try{G=Wr({container:zn,effectName:e,quality:Ue()?"lite":"auto"})}catch(a){console.error("No se pudo iniciar el motor GPU:",a),G=null,typeof window<"u"&&typeof window.dispatchEvent=="function"&&window.dispatchEvent(new CustomEvent("uv:engine-unavailable",{detail:{effectName:e,error:a}}));return}mn=G.fpsCounter}Ft=null,de=e,He=G?.getScene?.()||O({effect:e,variant:Ve(e)}),vt&&G&&G.stop()}function Ho(e,t=null){if(typeof p5>"u"){console.warn("p5.js no est\xE1 cargado \u2014 el visualizador requiere p5");return}if(Je[e]||(console.warn("Efecto no encontrado:",e),e="tunnel"),G&&G.hide(),Qr(),Oa(),!un){un=new p5(n=>{n.setup=function(){let a=n.createCanvas(window.innerWidth,window.innerHeight),r=Zr();a&&a.elt&&r&&a.elt.parentNode!==r&&r.appendChild(a.elt),nt=a&&a.elt?a.elt:null;let i=Uo.isMobile?1:1.5;n.pixelDensity(Math.min(window.devicePixelRatio||1,i)),n.colorMode(n.HSB,360,100,100),n.stroke(255),n.noFill()},n.windowResized=function(){n.resizeCanvas(window.innerWidth,window.innerHeight)},Oa(),de=e,He=O({effect:e,variant:Ve(e)}),Xr=n,Ft=Je[e](n),mn=_n(),Le=kr({targetFps:60,fpsCounter:mn,onFrame:()=>{Ft&&Ft.draw&&(Vn.variant=He?.variant,Ft.draw(Vn))}}),Le.start(),vt&&Le.stop(),n.draw=function(){}},t||zn||null);return}Hn(e)}function Gn(e="tunnel",t=null){if(Y(e)){za(e,t);return}Ho(e,t)}function Hn(e,t={}){let n=Y(e);if(!n&&!Je[e]){console.warn("Efecto no encontrado:",e);return}let a=ei(e,t),r=Y(de);if(!!de&&Da(r,n)&&a.transitionMs>0&&Jr(a),n){za(e,null,a),Un();return}if(!un){Gn(e),Un();return}G&&G.hide(),Qr(),Oa();let s=Xr||un;de=e,Ft=Je[e](s),He=O({effect:e,variant:Ve(e)}),Le&&!Le.isRunning()&&!vt&&Le.start(),vt&&G&&G.stop(),Un()}function ti(e,t={}){let n=O(e);if(!Y(n.effect)&&!Je[n.effect])return console.warn("Efecto no encontrado:",n.effect),null;let a=ei(n.effect,t),r=Y(de),i=Y(n.effect);return i?(!!de&&Da(r,i)&&a.transitionMs>0&&Jr(a),za(n.effect,null,a),G&&G.setScene(n,a),de=n.effect,Ft=null,He=n,Un(),n):(Hn(n.effect,a),de=n.effect,He=n,n)}function Ua(){return de?Y(de)&&G?(He=G.getScene(),He):He&&He.effect===de?O(He):O({effect:de,variant:Ve(de)}):null}function ni(e){return vt=!!e,vt?(G&&G.stop(),Le&&Le.stop()):Y(de)&&G?G.show():Le&&Le.start(),vt}function ai(){return vt}function bt(e){return G?G.setParameters(e):[]}function Kt(){return G?G.getParameters():{}}function ri(){return G?G.getSchema():{}}function Va(){return G?G.getStats():null}function ii(){return G}function oi(){return G?G.fpsCounter:mn}var qn=null,si=!1,$n=null;function li(e,t,n){if(Ga(),!t||t.length===0){console.warn("No hay efectos disponibles para transici\xF3n");return}$n=n,si=!0;let a=0;qn=setInterval(()=>{$n&&(a=(a+1)%t.length,$n(t[a]))},e)}function Ga(){qn&&(clearInterval(qn),qn=null),si=!1,$n=null}var Ha=["1","2","3","4","5","6","7","8","9","0","-","="],qo={tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",particles:"Part\xEDculas",waves:"Olas",fractal:"Fractal",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"Fractal Glitch",waveGlitch:"Wave Glitch",sacredGeometry:"Geometr\xEDa Sagrada",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang",fluidFields:"Fluid Fields",organicStructures:"Organic Structures",mathematicalForms:"Mathematical Forms",temporalVeil:"Temporal Veil"};function mi(e,t,n,a={}){if(!e||!t)return null;let r={...qo,...a.labels||{}},i=Object.keys(t),s=Array.isArray(a.order)&&a.order.length>0?a.order.filter(v=>i.includes(v)).concat(i.filter(v=>!a.order.includes(v))):i.sort(),o=jo(),l=new Map,c=new Set(a.classicNames||[]);for(let v of s){let x=document.createElement("button");if(x.className=`thumb${c.has(v)?" is-classic":""}`,x.type="button",x.setAttribute("aria-label",r[v]||v),x.setAttribute("aria-pressed","false"),x.dataset.effectName=v,c.has(v)){let b=document.createElement("span");b.className="thumb-classic-badge",b.textContent="Cl\xE1sico",x.appendChild(b)}let g=Ha[l.size];if(g){let b=document.createElement("span");b.className="thumb-key",b.textContent=g,x.appendChild(b)}let E=document.createElement("span");if(E.className="thumb-label",E.textContent=r[v]||v,x.appendChild(E),!o){let b=document.createElement("canvas");b.width=80,b.height=80,x.appendChild(b)}x.addEventListener("click",()=>n?.(v)),e.appendChild(x);let p=x.querySelector("canvas");if(l.set(v,{btn:x,preview:p}),p){let b=t[v],S=p.getContext("2d");if(S&&b)try{if(typeof b.preview=="function")b.preview(S,p.width,p.height,.6);else{let w=ci(p),M=b(w);for(let A=0;A<4;A++)M.draw()}}catch{}}}let d=null,f=null,m=v=>{h(),f=v;let{preview:x}=l.get(v)||{},g=t[v];if(!x||!g)return;if(typeof g.preview=="function"){let A=x.getContext("2d"),_=0,I=z=>{if(f===v){try{g.preview(A,x.width,x.height,z/1e3)}catch{return}_=requestAnimationFrame(I)}};_=requestAnimationFrame(I),d=()=>{f=null,cancelAnimationFrame(_)};return}let E=ci(x),p=g(E),b=0,S=1e3/5,w=0,M=A=>{if(f===v){if(A-b>=S){b=A;try{p.draw()}catch{return}}w=requestAnimationFrame(M)}};w=requestAnimationFrame(M),d=()=>{f=null,cancelAnimationFrame(w)}},h=()=>{d&&d(),d=null};return{highlight:v=>{if(l.has(v)){for(let[x,{btn:g}]of l)g.setAttribute("aria-pressed",x===v?"true":"false");m(v)}},stopPreview:h,getNames:()=>s,getKey:v=>{let x=s.indexOf(v);return x>=0&&x<Ha.length?Ha[x]:null},destroy:()=>{h(),e.innerHTML=""}}}function ci(e){let t=e.getContext("2d"),n=e.width,a=e.height,r=()=>{},i={mode:"RGB",maxR:255,maxG:255,maxB:255},s={on:!1,r:0,g:0,b:0,a:255};return{width:n,height:a,background:(o,l)=>{let c=typeof l=="number"?l:255;t.fillStyle=`rgba(0, 0, 0, ${c/255})`,t.fillRect(0,0,n,a)},noFill:()=>{s.on=!1,t.fillStyle="transparent"},fill:(o,l,c,d)=>{s.on=!0,s.r=o,s.g=l,s.b=c,s.a=d??255,t.fillStyle=ui(i,o,l,c,s.a)},stroke:(o,l,c,d)=>{t.strokeStyle=ui(i,o,l,c,d??255)},strokeWeight:o=>{t.lineWidth=o},colorMode:(o,l,c,d)=>{i.mode=o,i.maxR=l??255,i.maxG=c??l??255,i.maxB=d??l??255},translate:(o,l)=>{t.translate(o,l)},push:()=>{t.save()},pop:()=>{t.restore()},rotate:o=>{t.rotate(o)},ellipse:(o,l,c,d)=>{t.beginPath(),t.ellipse(o,l,c/2,d/2,0,0,Math.PI*2),s.on&&t.fill(),t.stroke()},line:(o,l,c,d)=>{t.beginPath(),t.moveTo(o,l),t.lineTo(c,d),t.stroke()},point:(o,l)=>{t.fillRect(o,l,1,1)},rect:(o,l,c,d)=>{t.strokeRect(o,l,c,d),s.on&&t.fillRect(o,l,c,d)},beginShape:r,endShape:r,vertex:(o,l)=>{t.lineTo(o,l)},PI:Math.PI,TWO_PI:Math.PI*2,HALF_PI:Math.PI/2,HSB:"HSB",RGB:"RGB",DEGREES:"degrees",RADIANS:"radians",createCanvas:r}}function ui(e,t,n,a,r){let i=(s,o)=>o===255?s:s/o*255;return e.mode==="HSB"?$o(t,n,a,r):`rgba(${i(t,e.maxR)}, ${i(n,e.maxG)}, ${i(a,e.maxB)}, ${r/255})`}function $o(e,t,n,a){e=(e%360+360)%360/360,t=Math.min(1,Math.max(0,t/100));let r=Math.min(1,Math.max(0,n/100)),i=Math.floor(e*6),s=e*6-i,o=r*(1-t),l=r*(1-s*t),c=r*(1-(1-s)*t),d,f,m;switch(i%6){case 0:d=r,f=c,m=o;break;case 1:d=l,f=r,m=o;break;case 2:d=o,f=r,m=c;break;case 3:d=o,f=l,m=r;break;case 4:d=c,f=o,m=r;break;case 5:d=r,f=o,m=l;break}return`rgba(${Math.round(d*255)}, ${Math.round(f*255)}, ${Math.round(m*255)}, ${a/255})`}function jo(){try{let e=navigator.deviceMemory;if(typeof e=="number"&&e<4)return!0;let t=navigator.hardwareConcurrency;if(typeof t=="number"&&t<4)return!0;let n=navigator.connection;if(n&&n.saveData)return!0}catch{}return!1}var di={play:["M8 5.5v13l11-6.5z"],pause:["M8 5v14","M16 5v14"],prev:["M18 6l-9 6 9 6z","M6 6v12"],next:["M6 6l9 6-9 6z","M18 6v12"],mic:["M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3z","M6 11a6 6 0 0 0 12 0","M12 17v4","M9 21h6"],camera:["M4 8h3l2-2h6l2 2h3v11H4z","M12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"],share:["M12 16V4","M7 9l5-5 5 5","M5 14v5h14v-5"],bookmark:["M6 4h12v17l-6-4-6 4z"],expand:["M4 9V4h5","M20 9V4h-5","M4 15v5h5","M20 15v5h-5"],collapse:["M9 4v5H4","M15 4v5h5","M9 20v-5H4","M15 20v-5h5"],chevron:["M8 10l4 4 4-4"],sliders:["M4 7h10","M18 7h2","M4 12h4","M12 12h8","M4 17h12","M20 17h0","M16 5v4","M10 10v4","M16 15v4"],cube:["M12 3l8 4.5v9L12 21l-8-4.5v-9z","M12 12l8-4.5","M12 12L4 7.5","M12 12v9"],wave:["M3 14c3 0 3-6 6-6s3 8 6 8 3-6 6-6"],circle:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],dice:["M5 5h14v14H5z","M9 9h.01","M15 9h.01","M12 12h.01","M9 15h.01","M15 15h.01"],reset:["M4 10a8 8 0 1 1 2 7","M4 4v6h6"],close:["M6 6l12 12","M18 6L6 18"],menu:["M4 7h16","M4 12h16","M4 17h16"],grid:["M4 4h6v6H4z","M14 4h6v6h-6z","M4 14h6v6H4z","M14 14h6v6h-6z"],info:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 11v5","M12 8h.01"],moon:["M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"],trash:["M5 7h14","M9 7V5h6v2","M7 7l1 13h8l1-13"],sparkle:["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"],external:["M14 4h6v6","M20 4l-9 9","M11 5H5v14h14v-6"]};function se(e,t=16){let n="http://www.w3.org/2000/svg",a=document.createElementNS(n,"svg");a.setAttribute("viewBox","0 0 24 24"),a.setAttribute("width",String(t)),a.setAttribute("height",String(t)),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),a.setAttribute("aria-hidden","true"),a.classList.add("uv-icon");let r=di[e]||di.circle;for(let i of r){let s=document.createElementNS(n,"path");s.setAttribute("d",i),a.appendChild(s)}return a}var Wo=new Set(["seed"]),fi=["Forma","Movimiento","Apariencia","Comportamiento"],Ko={Forma:"cube",Movimiento:"wave",Apariencia:"circle",Comportamiento:"sliders"};function hi(e,{onChange:t=null,emptyText:n=null}={}){if(!e)return{refresh(){},destroy(){}};let a=document.createElement("div");a.className="uv-params-list",a.id="effect-params-list";let r=document.createElement("div");r.className="uv-params-actions";let i=document.createElement("button");i.type="button",i.className="uv-btn uv-btn-quiet",i.append(se("reset",14),document.createTextNode("Reiniciar")),r.appendChild(i),e.append(a,r),e.hidden=!0;let s=null,o={};function l(){t&&t(Kt())}function c(u,v,x){let g=document.createElement("div");g.className="uv-param-row";let E=document.createElement("label");E.textContent=v.label||u,E.htmlFor=`uv-param-${u}`;let p=document.createElement("input");p.type="range",p.id=`uv-param-${u}`,p.min=String(v.min??0),p.max=String(v.max??1),p.step=v.type==="int"?"1":"0.01",p.value=String(x),u==="hue"&&(p.dataset.kind="hue");let b=()=>{let w=Number(p.min)||0,M=Number(p.max)||1,A=M===w?0:(Number(p.value)-w)/(M-w)*100;p.style.setProperty("--fill",`${A}%`)};b();let S=document.createElement("span");return S.className="uv-param-value",S.textContent=v.type==="int"?String(x):Number(x).toFixed(2),p.addEventListener("input",()=>{let w=Number(p.value);bt({[u]:w}),S.textContent=v.type==="int"?String(w):w.toFixed(2),b(),l()}),g.append(E,p,S),g}function d(u,v,x){let g=document.createElement("div");g.className="uv-param-row uv-param-toggle";let E=document.createElement("label");E.textContent=v.label||u,E.htmlFor=`uv-param-${u}`;let p=document.createElement("span");p.className="uv-switch";let b=document.createElement("input");b.type="checkbox",b.id=`uv-param-${u}`,b.checked=!!x;let S=document.createElement("span");return S.className="uv-switch-track",p.append(b,S),b.addEventListener("change",()=>{bt({[u]:b.checked}),l()}),g.append(E,p),g}function f(u,v){let x=document.createElement("div");x.className="uv-param-row uv-param-seed";let g=document.createElement("label");g.textContent=u.label||"Seed";let E=document.createElement("span");E.className="uv-seed-value",E.textContent=String(v);let p=document.createElement("button");return p.type="button",p.className="uv-btn uv-btn-icon",p.title="Nueva seed",p.setAttribute("aria-label","Nueva seed"),p.appendChild(se("dice",15)),p.addEventListener("click",()=>{let b=Math.floor(Math.random()*1e5);bt({seed:b}),E.textContent=String(b),l()}),x.append(g,E,p),x}function m(u,v,x){let g=document.createElement("section");g.className="uv-param-group";let E=document.createElement("button");E.type="button",E.className="uv-param-group-head",E.setAttribute("aria-expanded","true"),E.append(se(Ko[u]||"sliders",14));let p=document.createElement("span");p.textContent=u,E.appendChild(p),E.appendChild(se("chevron",14));let b=document.createElement("div");b.className="uv-param-group-body";for(let[S,w]of v)w.type==="boolean"?b.appendChild(d(S,w,x[S]??w.default)):Wo.has(S)?b.appendChild(f(w,x[S]??w.default)):b.appendChild(c(S,w,x[S]??w.default));return E.addEventListener("click",()=>{let S=E.getAttribute("aria-expanded")!=="false";E.setAttribute("aria-expanded",String(!S)),b.hidden=S}),g.append(E,b),g}function h(){a.innerHTML="",o=ri();let u=Kt(),v=Object.entries(o);if(r.hidden=v.length===0,v.length===0){let E=document.createElement("p");E.className="uv-params-empty",E.textContent=n||"Este efecto no expone par\xE1metros en vivo.",a.appendChild(E);return}let x=new Map;for(let[E,p]of v){let b=p.group||"Par\xE1metros";x.has(b)||x.set(b,[]),x.get(b).push([E,p])}let g=[...x.keys()].sort((E,p)=>{let b=fi.indexOf(E),S=fi.indexOf(p);return(b<0?99:b)-(S<0?99:S)});for(let E of g)a.appendChild(m(E,x.get(E),u))}return i.addEventListener("click",()=>{if(!s)return;let u={};for(let[v,x]of Object.entries(o))u[v]=x.default;bt(u),h(),l()}),{refresh(u){if(s=u,!u||!Y(u)){e.hidden=!0,a.innerHTML="",o={};return}e.hidden=!1,h()},getEffectName(){return s},destroy(){e.hidden=!0,a.innerHTML=""}}}var Yo=[{label:"Kick",path:"kick.depth",min:0,max:1.5,step:.01,digits:2},{label:"Retumbe",path:"kick.decaySec",min:.4,max:2.5,step:.05,digits:2},{label:"Sensibilidad",path:"kick.sensitivity",min:.2,max:3,step:.05,digits:2},{label:"Torsi\xF3n",path:"midFlow.twist",min:0,max:.6,step:.01,digits:2},{label:"Shimmer",path:"highShimmer.porosity",min:0,max:1.5,step:.01,digits:2},{label:"Volumen",path:"volume.exposure",min:0,max:.8,step:.01,digits:2},{label:"Din\xE1mica",path:"dynamics.autoGain",min:0,max:1,step:.01,digits:2}];function Xo(e,t){return t.split(".").reduce((n,a)=>n==null?n:n[a],e)}function pi(e){if(!e)return{refresh(){}};let t=document.createElement("section");t.className="uv-audio-panel";let n=document.createElement("div");n.className="uv-audio-head",n.append(se("wave",14));let a=document.createElement("span");a.textContent="Audio reactivo",n.appendChild(a);let r=document.createElement("button");r.type="button",r.className="uv-btn uv-btn-icon",r.title="Reiniciar audio",r.setAttribute("aria-label","Reiniciar audio"),r.appendChild(se("reset",14)),r.addEventListener("click",()=>{er(),p()}),n.appendChild(r),t.appendChild(n);let i=document.createElement("div");i.className="uv-audio-body",t.appendChild(i);function s(w,M,A,_){let I=document.createElement("div");I.className="uv-param-row uv-audio-row";let z=document.createElement("label");z.textContent=w;let U=document.createElement("select");U.className="uv-select";for(let[j,T]of M){let F=document.createElement("option");F.value=j,F.textContent=T,j===A&&(F.selected=!0),U.appendChild(F)}return U.addEventListener("change",()=>_(U.value)),I.append(z,U),i.appendChild(I),U}function o(w,M){let A=document.createElement("div");A.className="uv-param-row";let _=document.createElement("label");_.textContent=w.label;let I=document.createElement("input");I.type="range",I.min=String(w.min),I.max=String(w.max),I.step=String(w.step),I.value=String(M);let z=document.createElement("span");z.className="uv-param-value",z.textContent=Number(M).toFixed(w.digits);let U=()=>{let j=(Number(I.value)-w.min)/(w.max-w.min)*100;I.style.setProperty("--fill",`${j}%`)};U(),I.addEventListener("input",()=>{let j=Number(I.value);zt(w.path,j),z.textContent=j.toFixed(w.digits),U()}),A.append(_,I,z),i.appendChild(A)}let l=document.createElement("div");l.className="uv-param-row uv-audio-row";let c=document.createElement("label");c.textContent="BPM";let d=document.createElement("span");d.className="uv-bpm-wrap";let f=document.createElement("input");f.type="number",f.min="60",f.max="200",f.step="1",f.className="uv-number";let m=document.createElement("button");m.type="button",m.className="uv-btn uv-btn-quiet",m.textContent="Auto",d.append(f,m),l.append(c,d),i.appendChild(l);function h(){let w=ne().sync?.bpm,M=typeof w!="number";f.value=String(M?ne().sync?.fallbackBpm??128:w),f.disabled=M,m.textContent=M?"Auto":"Manual",m.classList.toggle("is-on",M),m.setAttribute("aria-pressed",String(M)),m.title=M?"BPM autom\xE1tico \xB7 click para fijar manual":"BPM manual \xB7 click para volver a autom\xE1tico"}f.addEventListener("change",()=>{let w=Math.max(60,Math.min(200,Number(f.value)||128));zt("sync.bpm",w),h()}),m.addEventListener("click",()=>{if(typeof ne().sync?.bpm=="number")zt("sync.bpm","auto");else{let M=Ce().bpm||ne().sync?.fallbackBpm||128;zt("sync.bpm",Math.round(M))}h()});let u=document.createElement("div");u.className="uv-audio-status";let v=document.createElement("span");v.className="uv-audio-status-text";let x=document.createElement("span");x.className="uv-phase-track";let g=document.createElement("span");g.className="uv-phase-fill",x.appendChild(g);let E=document.createElement("span");E.className="uv-kick-dot",u.append(E,v,x),t.appendChild(u);function p(){i.replaceChildren(),h();let w=ne().sync?.mode||"grid";s("Sincron\xEDa",[["grid","Grilla 4/4"],["kick","Kick real"],["off","Off"]],w,M=>zt("sync.mode",M)),i.appendChild(l);for(let M of Yo)o(M,Number(Xo(ne(),M.path)??M.min));h()}e.appendChild(t),p();let b=0;function S(){let w=performance.now();if(w-b<120)return;b=w;let M=Ce(),A=M.syncMode==="grid"?"4/4":M.syncMode==="kick"?"kick":"off",_=M.bpm?Math.round(M.bpm):"\u2014",I=Math.round((M.tempoConfidence||0)*100);v.textContent=`${A} \xB7 ${_} BPM \xB7 ${I}%`,g.style.width=`${Math.max(0,Math.min(1,M.beatPhase||0))*100}%`,E.style.transform=`scale(${1+Math.min(1.4,M.kick||0)*.9})`,E.classList.toggle("is-hit",(M.kick||0)>.35)}return{refresh:S,rebuild:p}}var dn=42;function gi(e){if(!e)return{start(){},stop(){}};let t=156,n=34,a=Math.min(window.devicePixelRatio||1,2);e.width=Math.round(t*a),e.height=Math.round(n*a),e.style.width=`${t}px`,e.style.height=`${n}px`;let r=e.getContext("2d");if(!r)return{start(){},stop(){}};r.scale(a,a);let i=new Float32Array(dn),s=0,o=!1,l=0;function c(f){return f<.3?"187, 140, 255":f<.68?"137, 176, 255":"226, 221, 242"}function d(f){if(!o||(s=requestAnimationFrame(d),f-l<24))return;l=f;let m=ar(),h=Ce(),u=!!m&&h.enabled,v=t,x=n;r.clearRect(0,0,v,x);let g=1.4,E=(v-g*(dn-1))/dn,p=x-1;for(let A=0;A<dn;A++){let _=A/(dn-1),I=Math.pow(_,1.9),z=m?Math.min(m.length-1,Math.floor(I*m.length*.58)+1):0,U=m?m[z]/255:0;u&&(U=Math.pow(U,.78)),i[A]=Math.max(U,i[A]*.9);let j=Math.max(u?1.2:.8,U*(x-4)),T=A*(E+g),F=c(_);if(r.fillStyle=`rgba(${F}, ${u?.78:.22})`,r.fillRect(T,p-j,E,j),u&&i[A]>.04){let B=p-i[A]*(x-4);r.fillStyle=`rgba(${F}, 0.95)`,r.fillRect(T,Math.max(0,B-1),E,1)}}let b=x-4,S=["187, 140, 255","137, 176, 255","226, 221, 242"],w=[h.bass,h.mid,h.high],M=v/3;for(let A=0;A<3;A++){r.fillStyle="rgba(255, 255, 255, 0.08)",r.fillRect(A*M,b,M-2,2);let _=u?Math.min(1,w[A]/1.2):0;r.fillStyle=`rgba(${S[A]}, ${u?.95:.2})`,r.fillRect(A*M,b,Math.max(0,(M-2)*_),2)}}return{start(){o||(o=!0,l=0,s=requestAnimationFrame(d))},stop(){o=!1,s&&cancelAnimationFrame(s),s=0},destroy(){this.stop(),r.clearRect(0,0,t,n)}}}var vi="umbral-vision:presets",Ct={data:[],warned:!1};function Qo(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function Zo(e){if(!e||typeof e!="object")return null;let t=e.state&&typeof e.state=="object"?e.state:{},n;try{n=t.scene?gt(t.scene):cn(t,{id:e.id,name:e.name,createdAt:e.createdAt})}catch{return null}let a=e.id||n.id,r=O({...n,id:a,name:e.name||n.name,createdAt:e.createdAt||n.createdAt,updatedAt:n.updatedAt||e.createdAt||new Date().toISOString()});return{...e,id:a,name:e.name||r.name,createdAt:e.createdAt||r.createdAt,state:{...t,effect:t.effect||r.effect,interval:t.interval??null,audioEnabled:!!t.audioEnabled,params:t.params===void 0?null:t.params,scene:r}}}function bi(){return[...Wn()].sort((t,n)=>String(n.createdAt).localeCompare(String(t.createdAt)))}function qa(e,t){if(!e||!t)return null;let n=String(e).trim();if(!n)return null;let a=Wn(),r=t.presetId||Qo(),i=t.scene?gt(t.scene):cn(t,{id:r,name:n}),s=O({...i,id:r,name:n,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}),o={id:r,name:n,state:{effect:t.effect||s.effect,interval:t.interval??null,audioEnabled:!!t.audioEnabled,params:t.params===void 0?null:t.params,scene:s},createdAt:s.createdAt},l=a.findIndex(c=>c.id===r);return l>=0?a[l]=o:a.push(o),$a(a),o}function jn(e,t,n={}){return t?qa(e,{effect:t.effect,interval:n.interval??null,audioEnabled:!!n.audioEnabled,params:On(t),scene:t,presetId:t.id}):null}function yi(e){let t=Wn(),n=t.findIndex(a=>a.id===e);return n<0?!1:(t.splice(n,1),$a(t),!0)}function fn(){return Wn().map(e=>e.state?.scene).filter(Boolean)}function Wn(){let e=[];try{let n=localStorage.getItem(vi);if(n){let a=JSON.parse(n);Array.isArray(a)&&(e=a)}}catch{return Ct.data.slice()}let t=e.map(Zo).filter(Boolean);try{let n=JSON.stringify(e),a=JSON.stringify(t);e.length&&n!==a&&$a(t)}catch{}return Ct.data=t.slice(),t}function $a(e){try{localStorage.setItem(vi,JSON.stringify(e)),Ct.data=e.slice(),Ct.warned=!1}catch{Ct.data=e.slice(),Ct.warned||(Ct.warned=!0,typeof window<"u"&&window.dispatchEvent(new CustomEvent("uv:toast",{detail:{text:"Los presets no persistir\xE1n al cerrar esta ventana",duration:3500}})))}}var xi="umbral-vision-pack",Ei=1;function wi(e,{name:t="Umbral Vision",includeThumbnails:n=!1}={}){let a=(e||[]).map(r=>{let i=O(r),s={id:i.id,scene:i};return n&&r.thumbnail&&(s.thumbnail=r.thumbnail),s});return{format:xi,version:Ei,name:String(t||"Umbral Vision"),createdAt:new Date().toISOString(),count:a.length,scenes:a}}function Mi(e){return JSON.stringify(e,null,2)}function Jo(e){let t=typeof e=="string"?JSON.parse(e):e;if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Pack inv\xE1lido: se esperaba un objeto");if(t.format!==xi)throw new Error(`Pack inv\xE1lido: formato "${t.format||"desconocido"}"`);if(Number(t.version)>Ei)throw new Error(`Pack con versi\xF3n ${t.version} no soportada`);if(!Array.isArray(t.scenes))throw new Error("Pack inv\xE1lido: falta la lista de escenas");return t}function Si(e,t=[]){let n=Jo(e),a=new Set(t.map(String)),r=[],i=[],s=[];for(let o of n.scenes)try{let l=o&&o.scene?o.scene:o,c=gt(l),d=c.id||pt("imp");if(a.has(String(d))){i.push(d);continue}let f=O({...c,id:d,thumbnail:void 0});r.push(f),a.add(String(d))}catch(l){s.push({item:o,error:l.message})}return{pack:{name:n.name,version:n.version},added:r.length,skipped:i.length,failed:s.length,scenes:r,skippedIds:i,errors:s}}var ja=[{name:"abyss",hue:.56,saturation:.9},{name:"ember",hue:.05,saturation:.95},{name:"acid",hue:.22,saturation:.85},{name:"ultraviolet",hue:.78,saturation:.95},{name:"ice",hue:.48,saturation:.7},{name:"blood",hue:.98,saturation:.9},{name:"sand",hue:.11,saturation:.65}],Wa=Object.freeze({fluidFields:{variants:["membrane","torus","ribbon"],params:{density:{min:.55,max:1,default:.9,sigma:.09},speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.35,max:1.1,default:.62,sigma:.14},complexity:{min:.3,max:1,default:.62,sigma:.13},turbulence:{min:.2,max:1.2,default:.55,sigma:.16},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.45,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.68,sigma:.22},particleSize:{min:.7,max:1.8,default:1,sigma:.18},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.98,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},organicStructures:{variants:["knot"],params:{speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.08,max:.6,default:.26,sigma:.09},frequency:{min:.6,max:3,default:1.35,sigma:.35},twist:{min:0,max:1,default:.2,sigma:.2},hue:{min:0,max:1,default:.53,sigma:.16},saturation:{min:.45,max:1,default:.95,sigma:.08},glow:{min:.4,max:2,default:.95,sigma:.24},opacity:{min:.35,max:1,default:.85,sigma:.12},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.95,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},mathematicalForms:{variants:["mandelbulb"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},power:{min:4,max:11,default:7.6,sigma:1.1},warp:{min:0,max:1.2,default:.35,sigma:.2},detail:{min:.25,max:.9,default:.55,sigma:.14},hue:{min:0,max:1,default:.58,sigma:.16},saturation:{min:.4,max:1,default:.85,sigma:.1},glow:{min:.4,max:2,default:.95,sigma:.24},bloom:{min:.2,max:1.6,default:.58,sigma:.2},exposure:{min:.55,max:1.4,default:.88,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},temporalSystems:{variants:["veil"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},decay:{min:.82,max:.985,default:.93,sigma:.025},zoom:{min:.2,max:.9,default:.55,sigma:.14},rotation:{min:-.8,max:.8,default:.45,sigma:.2},warp:{min:.1,max:1.2,default:.55,sigma:.18},density:{min:.1,max:.9,default:.3,sigma:.12},hue:{min:0,max:1,default:.62,sigma:.16},saturation:{min:.4,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.85,sigma:.22},bloom:{min:.25,max:1.8,default:.7,sigma:.2},exposure:{min:.6,max:1.5,default:.95,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}}}),es={bloom:{min:.25,max:1.8,default:.8,sigma:.2},exposure:{min:.65,max:1.4,default:.98,sigma:.14},vignette:{min:.25,max:.8,default:.55,sigma:.1},grain:{min:.008,max:.06,default:.028,sigma:.01},aberration:{min:.002,max:.035,default:.014,sigma:.006},feedback:{min:.08,max:.55,default:.25,sigma:.08},feedbackDecay:{min:.86,max:.975,default:.92,sigma:.02}};function kt(e,t,n){return Math.min(n,Math.max(t,e))}function Ai(e){let t=0,n=0;for(;t===0;)t=e();for(;n===0;)n=e();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n)}function Ti(e,t,n=null){let a=Number.isFinite(n)?n:t.default;return e()<.3?t.min+e()*(t.max-t.min):kt(a+Ai(e)*t.sigma,t.min,t.max)}function ts(e){let t=ja[Math.floor(e()*ja.length)]||ja[0];return{mode:"named",name:t.name,hue:kt(t.hue+(e()-.5)*.12,0,1),saturation:kt(t.saturation+(e()-.5)*.18,.25,1)}}function ns(e){let t={};for(let[n,a]of Object.entries(es))t[n]=Ti(e,a);return t}function Ka(e){return e?Object.entries(e.variants).filter(([,t])=>t.implemented!==!1).map(([t])=>t):[]}function as(e,t){if(t)return Wt(t);let a=ln({includeClassics:!1}).filter(r=>Ka(r).length>0);return a[Math.floor(e()*a.length)]||a[0]||null}function Kn(e={}){let t=Number.isFinite(e.seed)?e.seed>>>0:ht(),n=e.rng||Pe(t),a=as(n,e.familyId);if(!a)throw new Error("No hay familias disponibles para samplear");let r=Ka(a),i=e.variantId&&a.variants[e.variantId]?e.variantId:r[Math.floor(n()*r.length)]||a.defaultVariant,s=Tt(a.id,i),o=Wa[a.id]||{params:{}},l={};for(let[d,f]of Object.entries(o.params||{}))l[d]=Ti(n,f);let c=O({id:pt("gen"),name:e.name||"",origin:"generated",effect:s.effect,variant:i,seed:t,params:l,palette:ts(n),post:ns(n),drift:{enabled:!0,rates:{hue:.004+n()*.02,warp:.004+n()*.025}},tags:[a.id,i]});return Fi(c)}function Fi(e){let t=O(e),n=Ri(t),a=Wa[n]||{params:{}},r={...t.params};for(let[i,s]of Object.entries(a.params||{}))Number.isFinite(Number(r[i]))?r[i]=kt(Number(r[i]),s.min,s.max):r[i]=s.default;return Number.isFinite(r.saturation)&&r.saturation<.2&&(r.saturation=.35),Number.isFinite(r.exposure)&&Number.isFinite(r.bloom)&&r.exposure*(1+r.bloom)<.55&&(r.exposure=Math.max(.7,r.exposure),r.bloom=Math.max(.35,r.bloom)),O({...t,params:r})}function Ri(e){return dt(e)||e.tags?.[0]||null}function Yn(e,t={}){let n=O(e),a=Number.isFinite(t.seed)?t.seed>>>0:ht(),r=t.rng||Pe(a),i=Ri(n),s=Wt(i),o=Wa[i]||{params:{}},l=Math.max(.05,Math.min(1,Number(t.strength??.35))),c=Object.keys(o.params||{}),d=Array.isArray(t.genes)&&t.genes.length?t.genes.filter(x=>c.includes(x)):[],f=d.length?d:c.filter(()=>r()<.35).slice(0,3),m={...n.params};for(let x of f){let g=o.params[x],E=Number.isFinite(Number(m[x]))?Number(m[x]):g.default;m[x]=kt(E+Ai(r)*g.sigma*l,g.min,g.max)}let h=n.variant;if(t.allowVariantChange&&s){let x=Ka(s).filter(g=>g!==n.variant);x.length&&r()<.25&&(h=x[Math.floor(r()*x.length)])}let u=s?Tt(s.id,h):null,v={...n.palette,hue:kt(n.palette.hue+(r()-.5)*.08,0,1),saturation:kt(n.palette.saturation+(r()-.5)*.1,.25,1)};return Fi(O({...n,id:pt("mut"),name:t.name||"",origin:"mutated",parentId:n.id,effect:u?u.effect:n.effect,variant:h,seed:a,params:m,palette:v,tags:[i,h].filter(Boolean)}))}var hn=Object.freeze(["curated","generative","hybrid"]);function Ci(e){return hn.includes(e)}function rs({bpm:e,beatPhase:t,beatsPerBar:n=4,phraseBars:a=1}={}){let r=Number(e);if(!Number.isFinite(r)||r<=0)return null;let i=Number.isFinite(Number(t))?Math.min(.999,Math.max(0,Number(t))):0,s=60/r,o=Math.max(1,Number(n)||4)*Math.max(1,Number(a)||1);return(1-i+(o-1))*s}function ki(e,t=()=>1,n=Math.random){if(!e||e.length===0)return null;let a=0,r=e.map(s=>{let o=Math.max(0,Number(t(s))||0);return a+=o,o});if(a<=0)return e[Math.floor(n()*e.length)];let i=n()*a;for(let s=0;s<e.length;s++)if(i-=r[s],i<=0)return e[s];return e[e.length-1]}function Ya(e){return e?.id||null}function Pi(e={}){let t=e.rng||Pe(ht()),n={sampleScene:e.sampler?.sampleScene||Kn,mutateScene:e.sampler?.mutateScene||Yn},a=Ci(e.mode)?e.mode:"hybrid",r=(e.scenes||[]).map(u=>O(u)),i=Math.max(0,Number(e.noRepeatWindow??10)),s={curated:Math.max(0,Number(e.weights?.curated??.3)),generated:Math.max(0,Number(e.weights?.generated??.7))},o=[],l=null;function c(u){let v=Ya(u);for(o.push(v);o.length>i;)o.shift()}function d(){let u=new Set(o),v=r.filter(x=>!u.has(Ya(x)));return v.length?v:r}function f(){let u=d();return ki(u,v=>v.favorite?2.5:1,t)}function m(){let u=d(),v=u.length&&t()<.45?ki(u,x=>x.favorite?2.5:1,t):l;return v&&t()<.65?n.mutateScene(v,{seed:ht()+Math.floor(t()*1e5)>>>0,allowVariantChange:!0}):n.sampleScene({seed:ht()+Math.floor(t()*1e5)>>>0})}function h(){let u=null;if(a==="curated"?u=f():a==="generative"?u=m():u=r.length>0&&t()<s.curated/Math.max(1e-4,s.curated+s.generated)?f():m(),!u){if(a==="curated")return null;u=n.sampleScene({seed:ht()+Math.floor(t()*1e5)>>>0})}return u=O(u),c(u),l=u,u}return{get mode(){return a},setMode(u){return Ci(u)&&(a=u),a},get scenes(){return r.slice()},setScenes(u){r=(u||[]).map(v=>O(v))},addScene(u){r.push(O(u))},get noRepeatWindow(){return i},setNoRepeatWindow(u){for(i=Math.max(0,Number(u)||0);o.length>i;)o.shift()},get weights(){return{...s}},setWeights(u){s={curated:Math.max(0,Number(u?.curated??s.curated)),generated:Math.max(0,Number(u?.generated??s.generated))}},get history(){return o.slice()},get last(){return l},next:h,nextDelay(u=null){return u?rs({bpm:u.bpm,beatPhase:u.beatPhase,beatsPerBar:4,phraseBars:1}):null},getState(){return{mode:a,scenes:r.length,noRepeatWindow:i,weights:{...s},history:o.slice(),lastId:Ya(l)}}}}function Li({playlist:e,onScene:t,intervalMs:n=1e4,getAudio:a=()=>null,setTimeoutFn:r=typeof setTimeout=="function"?setTimeout:null,clearTimeoutFn:i=typeof clearTimeout=="function"?clearTimeout:null}={}){if(!e||typeof t!="function")throw new Error("createSceneScheduler requiere playlist y onScene");let s=0,o=!1,l=Math.max(0,Number(n)||0);function c(f){!o||!r||(s=r(()=>{if(!o)return;let m=e.next();m&&t(m),d()},Math.max(0,f)))}function d(){if(!o)return;let f=a(),m=f?e.nextDelay(f):null,h=m!=null?m*1e3:l;c(h)}return{start(){o||(o=!0,d())},stop(){o=!1,s&&i&&i(s),s=0},setIntervalMs(f){l=Math.max(0,Number(f)||0),o&&(s&&i&&i(s),d())},get intervalMs(){return l},get running(){return o},tickNow(){let f=e.next();return f&&t(f),f}}}var is={curated:"Curado",generative:"Generativo",hybrid:"H\xEDbrido"};function q(e,t,n){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function _i(e,t={}){if(!e)return{refresh(){},destroy(){},setMode(){},get elements(){return{}}};let n=t.isFamilyAvailable||(()=>!0),a=()=>{let T=ln({includeClassics:!0}).find(F=>n(F));return T?T.id:"fluidFields"};e.classList.add("uv-scene-controls"),e.replaceChildren();let r=q("div","uv-scene-head");r.append(se("grid",14)),r.append(q("span",null,"Escena"));let i=q("span","uv-badge uv-badge-classic","Cl\xE1sico");i.hidden=!0,r.append(i),e.append(r);let s=q("label","uv-scene-row");s.append(q("span",null,"Modo"));let o=q("select","uv-select");o.id="uv-playback-mode";for(let T of hn){let F=q("option",null,is[T]||T);F.value=T,o.append(F)}s.append(o),e.append(s);let l=q("label","uv-scene-row");l.append(q("span",null,"Familia"));let c=q("select","uv-select");c.id="uv-family-select";for(let T of ln({includeClassics:!0})){let F=n(T),B=q("option",null,F?T.label:`${T.label} (requiere WebGL 2)`);B.value=T.id,B.disabled=!F,c.append(B)}l.append(c),e.append(l);let d=q("label","uv-scene-row");d.append(q("span",null,"Variante"));let f=q("select","uv-select");f.id="uv-variant-select",d.append(f),e.append(d);let m=q("label","uv-scene-row");m.append(q("span",null,"Transici\xF3n"));let h=q("select","uv-select");h.id="uv-transition-type";let u=q("option",null,"Auto");u.value="auto",h.append(u);for(let T of Dr){let F=q("option",null,Or[T]||T);F.value=T,h.append(F)}m.append(h),e.append(m);let v=q("div","uv-scene-actions"),x=q("button","uv-btn","Generar");x.type="button",x.id="uv-generate";let g=q("button","uv-btn","Mutar");g.type="button",g.id="uv-mutate";let E=q("button","uv-btn uv-btn-quiet","Guardar escena");E.type="button",E.id="uv-save-scene",v.append(x,g,E),e.append(v);let p=q("p","uv-scene-status","");p.id="uv-scene-status",e.append(p);let b=q("div","uv-scene-history-head");b.append(q("span",null,"Historial"));let S=q("span","uv-scene-history-count","0");b.append(S),e.append(b);let w=q("div","uv-scene-history");w.id="uv-scene-history",e.append(w);let M={},A=-1;function _(T){let F=xe[T];return F?Object.entries(F.variants).map(([B,V])=>({id:B,...V})):[]}function I(T,F){f.replaceChildren();for(let V of _(T)){let K=q("option",null,V.implemented===!1?`${V.label} (pr\xF3x.)`:V.label);K.value=V.id,V.implemented===!1&&(K.disabled=!0),f.append(K)}let B=xe[T]?.defaultVariant;f.value=_(T).some(V=>V.id===F)?F:B}function z(){let T=c.value,F=f.value,B=Tt(T,F);return{familyId:T,variantId:F,effect:B?.effect||""}}function U(T){let F=Array.isArray(T)?T:[];if(F.length===A&&F.length>0,A=F.length,S.textContent=String(F.length),w.replaceChildren(),!F.length){w.append(q("p","uv-scene-empty","Todav\xEDa no hay escenas en el historial."));return}for(let B of F.slice(0,12)){let V=q("div","uv-scene-history-row"),K=q("button","uv-scene-history-open");K.type="button",K.dataset.sceneId=B.id;let fe=B.scene||{},we=q("span","uv-scene-history-thumb");if(B.thumbnail){let oe=document.createElement("img");oe.src=B.thumbnail,oe.alt="",oe.loading="lazy",we.append(oe)}let Z=q("span","uv-scene-history-copy");Z.append(q("b",null,fe.name||`${fe.effect||"escena"} \xB7 ${fe.variant||"\u2014"}`));let ee=fe.origin==="generated"?"generada":fe.origin==="mutated"?"mutada":"guardada";Z.append(q("span",null,`${ee} \xB7 ${new Date(B.at||Date.now()).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})}`)),K.append(we,Z),K.addEventListener("click",()=>t.onHistorySelect?.(B.id));let re=q("button","uv-btn uv-btn-icon","");re.type="button",re.title="Promover a preset",re.setAttribute("aria-label","Promover a preset"),re.append(se("bookmark",14)),re.addEventListener("click",()=>t.onHistorySave?.(B.id)),V.append(K,re),w.append(V)}}function j(T={}){M=T||{};let F=M.scene||null;M.mode&&hn.includes(M.mode)&&(o.value=M.mode),h.value=M.transitionType||"auto";let B=M.familyId||(F?dt(F):null)||c.value||"fluidFields";(!xe[B]||!n(xe[B]))&&(B=a()),xe[B]&&(c.value=B),I(B,M.variantId||F?.variant||xe[B]?.defaultVariant);let V=B==="classics";i.hidden=!V,p.textContent=F?`${F.effect} \xB7 ${F.variant} \xB7 seed ${F.seed}`:"Sin escena activa",M.history&&U(M.history)}return o.addEventListener("change",()=>t.onModeChange?.(o.value)),c.addEventListener("change",()=>{I(c.value,xe[c.value]?.defaultVariant),i.hidden=c.value!=="classics",t.onSelect?.(z())}),f.addEventListener("change",()=>t.onSelect?.(z())),h.addEventListener("change",()=>t.onTransitionChange?.(h.value)),x.addEventListener("click",()=>t.onGenerate?.()),g.addEventListener("click",()=>t.onMutate?.()),E.addEventListener("click",()=>t.onSave?.()),j(t.getState?.()||{}),{refresh:j,setMode(T){hn.includes(T)&&(o.value=T)},renderHistory:U,getSelection:z,get elements(){return{root:e,modeSelect:o,familySelect:c,variantSelect:f,transitionSelect:h,generateBtn:x,mutateBtn:g,saveBtn:E,status:p,historyList:w,classicBadge:i}},destroy(){e.replaceChildren(),e.classList.remove("uv-scene-controls")}}}var os="umbral-vision:scene-history";function ss(e){try{if(typeof localStorage>"u")return[];let t=localStorage.getItem(e);if(!t)return[];let n=JSON.parse(t);return Array.isArray(n)?n:[]}catch{return[]}}function ls(e,t){try{return typeof localStorage>"u"?!1:(localStorage.setItem(e,JSON.stringify(t)),!0)}catch{return!1}}function Ii(e={}){let t=Math.max(1,Number(e.limit??30)),n=e.storageKey||os,a=e.persist!==!1,r=e.thumbnailStore||null,i=[];a&&(i=ss(n).map(b=>{try{let S=gt(b.scene||b);return{id:b.id||S.id,scene:S,at:b.at||Date.now(),hasThumbnail:!!b.hasThumbnail}}catch{return null}}).filter(Boolean).slice(0,t));function s(){a&&ls(n,i.map(p=>({id:p.id,scene:p.scene,at:p.at,hasThumbnail:!!p.hasThumbnail})))}function o(){i.length>t&&(i=i.slice(0,t))}function l({withThumbnails:p=!1}={}){return i.map(b=>({id:b.id,scene:O(b.scene),at:b.at,hasThumbnail:!!b.hasThumbnail,thumbnail:p?b.thumbnail||null:void 0}))}function c(p){let b=i.find(S=>S.id===p);return b?{...b,scene:O(b.scene)}:null}function d(p,{thumbnail:b=null,at:S=Date.now()}={}){let w=O(p),M={id:w.id||pt("hist"),scene:w,at:S,hasThumbnail:!!b,thumbnail:b};return i.unshift(M),o(),s(),b&&r&&Promise.resolve(r.put(M.id,b,{sceneId:M.id})).catch(()=>{}),{...M,scene:O(M.scene)}}let f=d;async function m(p){let b=i.find(S=>S.id===p);if(b?.thumbnail)return b.thumbnail;if(!r)return null;try{return await r.get(p)}catch{return null}}function h(p,b){let S=i.find(w=>w.id===p);return!S||!b?!1:(S.thumbnail=b,S.hasThumbnail=!0,s(),r&&Promise.resolve(r.put(S.id,b,{sceneId:S.id})).catch(()=>{}),!0)}async function u({limit:p=t}={}){if(!r)return 0;let b=i.slice(0,Math.max(0,Number(p)||0)).filter(w=>w.hasThumbnail&&!w.thumbnail),S=0;return await Promise.all(b.map(async w=>{try{let M=await r.get(w.id);M&&(w.thumbnail=M,S++)}catch{}})),S}function v(p){let b=i.findIndex(S=>S.id===p);return b<0?!1:(i.splice(b,1),s(),r&&Promise.resolve(r.delete(p)).catch(()=>{}),!0)}function x(){i=[],s(),r&&Promise.resolve(r.clear()).catch(()=>{})}function g(p,b){let S=i.find(M=>M.id===p);if(!S)return null;let w=String(b||"").trim();return O({...S.scene,name:w||S.scene.name,updatedAt:new Date().toISOString()})}function E(){return{limit:t,entries:i.length,withThumbnail:i.filter(p=>p.hasThumbnail).length}}return{push:d,capture:f,list:l,get:c,getThumbnail:m,attachThumbnail:h,hydrateThumbnails:u,remove:v,clear:x,promote:g,stats:E,get limit(){return t}}}var cs="umbral-vision";var _e="thumbnails";function Bi(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error||new Error("IndexedDB request failed"))})}function pn(e){return new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=()=>n(e.error||new Error("IndexedDB transaction failed")),e.onabort=()=>n(e.error||new Error("IndexedDB transaction aborted"))})}function us(e){return e==null?0:typeof e=="string"?e.length*2:e.size!=null?Number(e.size)||0:e.byteLength!=null&&Number(e.byteLength)||0}function Ni(e={}){let t=e.indexedDB!==void 0?e.indexedDB:globalThis.indexedDB||null,n=Math.max(0,Number(e.maxBytes??20*1024*1024)),a=Math.max(1,Number(e.maxEntries??120)),r=new Map,i=null,s=!1,o=!!t;async function l(){if(s)return i;if(s=!0,!t)return null;try{return i=await new Promise((g,E)=>{let p=t.open(cs,1);p.onupgradeneeded=()=>{let b=p.result;b.objectStoreNames.contains(_e)||b.createObjectStore(_e,{keyPath:"key"}).createIndex("at","at")},p.onsuccess=()=>g(p.result),p.onerror=()=>E(p.error||new Error("IndexedDB open failed"))}),i}catch{return o=!1,i=null,null}}async function c(){if(!o)return[...r.values()];let g=await l();if(!g)return[...r.values()];try{let E=g.transaction(_e,"readonly"),p=E.objectStore(_e),b=await Bi(p.getAll());return await pn(E),Array.isArray(b)?b:[]}catch{return o=!1,[...r.values()]}}async function d(){let g=await c();g.sort((b,S)=>Number(S.at||0)-Number(b.at||0));let E=g.reduce((b,S)=>b+Number(S.size||0),0),p=[];for(let b of g)p.length>=a||E>n&&p.length>0?(E-=Number(b.size||0),await h(b.key)):E>n&&p.length===0?await h(b.key):p.push(b);return p.length}async function f(g,E,p={}){if(!g)return!1;let b=us(E);if(b>n)return!1;let S={key:String(g),data:E,size:b,at:Date.now(),sceneId:p.sceneId||null};if(!o)return r.set(S.key,S),u(),!0;try{let w=await l();if(!w)return r.set(S.key,S),u(),!0;let M=w.transaction(_e,"readwrite");return M.objectStore(_e).put(S),await pn(M),await d(),!0}catch{return o=!1,r.set(S.key,S),u(),!0}}async function m(g){if(!g)return null;if(!o)return r.get(String(g))?.data??null;try{let E=await l();if(!E)return r.get(String(g))?.data??null;let p=E.transaction(_e,"readonly"),b=await Bi(p.objectStore(_e).get(String(g)));return await pn(p),b?.data??null}catch{return o=!1,r.get(String(g))?.data??null}}async function h(g){if(!g)return!1;if(r.delete(String(g)),!o)return!0;try{let E=await l();if(!E)return!0;let p=E.transaction(_e,"readwrite");return p.objectStore(_e).delete(String(g)),await pn(p),!0}catch{return!0}}function u(){let g=[...r.values()].sort((p,b)=>p.at-b.at),E=g.reduce((p,b)=>p+b.size,0);for(;g.length>a||E>n&&g.length>0;){let p=g.shift();E-=p.size,r.delete(p.key)}}async function v(){if(r.clear(),!!o)try{let g=await l();if(!g)return;let E=g.transaction(_e,"readwrite");E.objectStore(_e).clear(),await pn(E)}catch{}}async function x(){let g=await c();return{available:o,entries:g.length,bytes:g.reduce((E,p)=>E+Number(p.size||0),0),maxBytes:n,maxEntries:a}}return{put:f,get:m,delete:h,clear:v,prune:d,stats:x,open:l,get available(){return o}}}function ms(){let e=Array.from(document.querySelectorAll("#generator canvas, main canvas, body > canvas")),t=e.find(n=>n.style.display!=="none"&&!n.hidden)||e[0];return!t||typeof t.toBlob!="function"?null:new Promise(n=>{t.toBlob(a=>n(a),"image/png")})}function Di(){return ms().then(e=>{if(!e)return!1;let t=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),n=URL.createObjectURL(e),a=document.createElement("a");return a.href=n,a.download=`umbral-vision-${t}.png`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3),!0})}function ds({effect:e,interval:t,audio:n,params:a,scene:r}={}){let i=new URLSearchParams;if(e&&i.set("effect",String(e)),t!=null&&i.set("interval",String(t)),i.set("audio",n?"1":"0"),r){let o=O(r);i.set("s",$r(o)),i.set("effect",o.effect)}else a&&typeof a=="object"&&Object.keys(a).length>0&&i.set("p",JSON.stringify(a));let s=new URL(window.location.href);return s.search=i.toString(),s.hash="",s.toString()}async function Oi(e){let t=ds(e);try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(t),{ok:!0,url:t,method:"clipboard"}}catch{}return{ok:!1,url:t,method:"fallback"}}function zi(e){let t=new URLSearchParams(e),n=null;if(t.has("p"))try{let i=JSON.parse(t.get("p"));i&&typeof i=="object"&&!Array.isArray(i)&&(n=i)}catch{}let a=null;return t.has("s")&&(a=jr(t.get("s"))),{effect:a?.effect||t.get("effect")||null,interval:t.has("interval")&&Number(t.get("interval"))||null,audio:t.get("audio")==="1",params:a?{...a.params,seed:a.seed}:n,scene:a}}function fs(e,t,n=160,a=100){let r=Math.max(0,Number(e)||0),i=Math.max(0,Number(t)||0);if(!r||!i)return{width:0,height:0};let s=Math.min(1,n/r,a/i);return{width:Math.max(1,Math.round(r*s)),height:Math.max(1,Math.round(i*s))}}function hs(e=document){if(!e||typeof e.querySelectorAll!="function")return null;let t=e.querySelectorAll("#generator main canvas, main canvas, .uv-engine-canvas, .p5Canvas, body > canvas"),n=new Set,a=[];for(let r of t)!r||n.has(r)||(n.add(r),!r.hidden&&(r.style&&r.style.display==="none"||!r.width||!r.height||r.width<200||r.height<120||a.push(r)));return a.length===0?null:a.find(r=>r.classList?.contains("uv-engine-canvas"))||a.find(r=>r.classList?.contains("p5Canvas"))||a.sort((r,i)=>i.width*i.height-r.width*r.height)[0]}function ps(e={}){let t=e.canvas;if(!t||!t.width||!t.height)return null;let{width:n,height:a}=fs(t.width,t.height,e.maxWidth??160,e.maxHeight??100);if(!n||!a)return null;let r;try{r=e.createCanvas?e.createCanvas():document.createElement("canvas")}catch{return null}r.width=n,r.height=a;let i;try{i=e.contextFactory?e.contextFactory(r):r.getContext("2d")}catch{i=null}if(!i)return null;try{i.drawImage(t,0,0,n,a);let s=e.type||"image/jpeg",o=Number.isFinite(e.quality)?e.quality:.6;return r.toDataURL(s,o)}catch{return null}}function Ui(e={}){let t=e.canvas||hs(e.root);return ps({...e,canvas:t})}var yt=null,Xa=null;function gs(){return yt||(yt=document.createElement("div"),yt.id="toast",yt.setAttribute("role","status"),yt.setAttribute("aria-live","polite"),document.body.appendChild(yt),yt)}function Q(e,t=2e3){let n=gs();n.textContent=e,n.classList.add("show"),Xa&&clearTimeout(Xa),Xa=setTimeout(()=>{n.classList.remove("show")},t)}function Vi(){window.addEventListener("uv:toast",e=>{Q(e.detail?.text||"",e.detail?.duration??2e3)})}var vs=new Set(["INPUT","TEXTAREA","SELECT"]);function Gi(e){let t={" ":()=>e.toggleAuto?.(),f:()=>e.toggleFullscreen?.(),F:()=>e.toggleFullscreen?.(),h:()=>e.togglePanel?.(),H:()=>e.togglePanel?.(),m:()=>e.toggleMic?.(),M:()=>e.toggleMic?.(),p:()=>e.togglePause?.(),P:()=>e.togglePause?.(),"?":()=>e.toggleOnboarding?.(),ArrowLeft:()=>e.prevEffect?.(),ArrowRight:()=>e.nextEffect?.()};for(let a=1;a<=9;a++)t[String(a)]=()=>e.selectByIndex?.(a-1);t[0]=()=>e.selectByIndex?.(9),t["-"]=()=>e.selectByIndex?.(10),t["="]=()=>e.selectByIndex?.(11);let n=a=>{if(a.ctrlKey||a.metaKey||a.altKey)return;let r=a.target;if(r&&vs.has(r.tagName)||r&&r.isContentEditable)return;let i=t[a.key];i&&(a.preventDefault(),i())};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)}var Hi="umbral-vision:onboarded";var bs=[{keys:["1","\u2013","9"],text:"Cambiar efecto (atajo num\xE9rico)"},{keys:["\u2190","\u2192"],text:"Efecto anterior / siguiente"},{keys:["Espacio"],text:"Auto-transici\xF3n on/off"},{keys:["F"],text:"Pantalla completa"},{keys:["H"],text:"Ocultar / mostrar interfaz"},{keys:["M"],text:"Activar / desactivar micr\xF3fono"}];function qi({onFirstFrame:e}){let t=document.getElementById("onboarding");t||(t=xs(),document.body.appendChild(t));let n=null,a=ys(),r=()=>{a||(t.hidden=!1,n=setTimeout(i,6e3))},i=()=>{if(n&&clearTimeout(n),n=null,t.hidden=!0,!a){a=!0;try{localStorage.setItem(Hi,"1")}catch{}}};return t.addEventListener("click",s=>{s.target===t&&i()}),t.querySelector(".onboarding-dismiss")?.addEventListener("click",i),document.addEventListener("keydown",s=>{t.hidden||(s.key==="Escape"||s.key==="Enter")&&i()}),a||e(()=>setTimeout(r,800)),{show:()=>{a=!1,r()},dismiss:i}}function ys(){try{return localStorage.getItem(Hi)==="1"}catch{return!1}}function xs(){let e=document.createElement("div");e.id="onboarding",e.hidden=!0;let t=document.createElement("div");t.className="onboarding-card";let n=document.createElement("h2");n.textContent="Umbral Vision",t.appendChild(n);let a=document.createElement("p");a.style.cssText="margin: 0; font-size: 0.9rem; opacity: 0.75;",a.textContent="Atajos principales:",t.appendChild(a);let r=document.createElement("ul");r.className="onboarding-tips";for(let s of bs){let o=document.createElement("li");for(let c of s.keys){let d=document.createElement("kbd");d.textContent=c,o.appendChild(d)}let l=document.createElement("span");l.textContent=" "+s.text,o.appendChild(l),r.appendChild(o)}t.appendChild(r);let i=document.createElement("button");return i.className="uv-btn uv-btn-primary onboarding-dismiss",i.textContent="Entendido",t.appendChild(i),e.appendChild(t),e}var $i=["fluidFields","organicStructures","mathematicalForms","temporalVeil","tunnel","spiral","mandala","particles","waves","fractal","matrix","glitch","melt","fractalGlitch","waveGlitch","sacredGeometry","biomech","dune","yinYang"],Es={fluidFields:"Fluid",organicStructures:"Organic",mathematicalForms:"Fractal",temporalVeil:"Temporal",tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",particles:"Part\xEDculas",waves:"Olas",fractal:"\xC1rbol",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"\xC1rbol Glitch",waveGlitch:"Olas Glitch",sacredGeometry:"Geometr\xEDa",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang"},gn={fluidFields:["Fluid Fields","Tejido de part\xEDculas sobre una membrana viva.","Fluid Fields"],organicStructures:["Organic Structures","Membranas topol\xF3gicas transl\xFAcidas.","Organic Structures"],mathematicalForms:["Mathematical Forms","Fractal volum\xE9trico raymarched.","Mathematical Forms"],temporalVeil:["Temporal Veil","Estelas que evolucionan desde su memoria.","Temporal Systems"],tunnel:["T\xFAnel","Elipses conc\xE9ntricas en c\xE1mara infinita.","Cl\xE1sico p5"],spiral:["Espiral","Crom\xE1tica en rotaci\xF3n continua.","Cl\xE1sico p5"],mandala:["M\xE1ndala","Simetr\xEDa radial en capas.","Cl\xE1sico p5"],particles:["Part\xEDculas","Campo de part\xEDculas reactivas.","Cl\xE1sico p5"],waves:["Olas","Ondas de frecuencia sobre el plano.","Cl\xE1sico p5"],fractal:["\xC1rbol fractal","Recursi\xF3n ramificada.","Cl\xE1sico p5"],matrix:["Matrix","Lluvia de caracteres.","Cl\xE1sico p5"],glitch:["Glitch","Ruido, bandas y desplazamiento digital.","Cl\xE1sico p5"],melt:["Melt","Deriva y goteo vertical.","Cl\xE1sico p5"],fractalGlitch:["\xC1rbol Glitch","Fractal con interferencias.","Cl\xE1sico p5"],waveGlitch:["Olas Glitch","Ondas atravesadas por ruido.","Cl\xE1sico p5"],sacredGeometry:["Geometr\xEDa Sagrada","Flor de la vida y patrones.","Cl\xE1sico p5"],biomech:["Biomech","Estructuras org\xE1nicas y mec\xE1nicas.","Cl\xE1sico p5"],dune:["Duna","Dunas suaves en capas.","Cl\xE1sico p5"],yinYang:["Yin Yang","Dualidad en equilibrio.","Cl\xE1sico p5"]},ji="umbral-vision:transition-interval",Wi="umbral-vision:playback-mode",Ki="umbral-vision:transition-type";function ws(){let e={};for(let[t,n]of Object.entries(jt)){let a=()=>({draw:()=>{}});a.preview=n.preview,a.isEngine=!0,a.label=n.label,e[t]=a}return{...Je,...e}}function Yi(e){return String(e).padStart(2,"0")}function Ms(e){try{return new Date(e).toLocaleDateString("es-AR",{day:"2-digit",month:"short"})}catch{return""}}function Ss(){let e=document.getElementById("panel"),t=document.getElementById("uv-dock");if(!e||!t)return null;Vi();let n=ws(),a=$i.filter(y=>n[y]).concat(Object.keys(n).filter(y=>!$i.includes(y))),r=document.getElementById("thumbnails"),i=zi(window.location.search),s=n[i.effect]?i.effect:"fluidFields",o="auto";try{o=localStorage.getItem(Ki)||"auto"}catch{}let l={current:s,interval:i.interval||Number(localStorage.getItem(ji))||10,transitionType:o,auto:!1,paused:!1};Gn(s,document.querySelector("#generator main"));let c=!Y(s)||!!ii();c||(l.current="tunnel",Gn("tunnel",document.querySelector("#generator main")),Q("WebGL 2 no disponible: usando efectos p5")),i.params&&Y(s)&&c&&bt(i.params);let d=(y,k,N)=>{let H=document.getElementById(y);return H?(H.appendChild(se(k,18)),H.setAttribute("aria-label",N),H):null};d("fullscreenBtn","expand","Pantalla completa"),d("uv-panel-btn","grid","Mostrar u ocultar panel"),d("uv-prev","prev","Efecto anterior"),d("uv-next","next","Efecto siguiente"),d("uv-play","pause","Pausar"),d("uv-strip-prev","chevron","Desplazar efectos"),d("uv-strip-next","chevron","Desplazar efectos"),document.getElementById("uv-strip-prev")?.classList.add("uv-flip"),d("lite-mode-btn","moon","Modo lite"),d("uv-save-preset","bookmark","Guardar preset"),d("capture-btn","camera","Descargar PNG"),d("share-btn","share","Compartir URL");let f=document.getElementById("uv-explore-btn");f&&!f.querySelector("svg")&&f.appendChild(se("chevron",14));let m=e.querySelector(".panel-toggle");m&&m.appendChild(se("chevron",14));let h=document.getElementById("micBtn");h&&!h.querySelector("svg")&&h.prepend(se("mic",16));let u=document.getElementById("uv-play"),v=[e,t,document.querySelector(".uv-transport"),document.querySelector(".uv-topbar")].filter(Boolean),x=null,g=!1,E=!1,p=new URLSearchParams(window.location.search).has("uihold");function b(){let y=document.activeElement;return y?/^(INPUT|TEXTAREA|SELECT)$/.test(y.tagName)||y.isContentEditable:!1}function S(){return v.some(y=>y.matches(":hover"))}function w(){x&&clearTimeout(x),!(g||b()||p)&&(x=setTimeout(()=>{if(S()||b()){w();return}M(!0,!0)},4200))}function M(y,k=!1){g=!!y,document.body.classList.toggle("uv-immersive",g);for(let H of v)if(H!==e){try{H.inert=g}catch{}H.setAttribute("aria-hidden",String(g))}L();let N=document.getElementById("uv-panel-btn");N&&N.setAttribute("aria-expanded",String(!g)),g?(x&&clearTimeout(x),X&&(X.hidden=!0),k&&!E&&(E=!0,Q("Interfaz oculta \xB7 mov\xE9 el mouse o toc\xE1 para volver",2600))):w()}function A(){g?M(!1):w()}for(let y of v)y.addEventListener("pointerenter",()=>{x&&clearTimeout(x)}),y.addEventListener("pointerleave",()=>w());for(let y of["pointermove","pointerdown","wheel","touchstart"])window.addEventListener(y,A,{passive:!0});window.addEventListener("keydown",y=>{y.key==="h"||y.key==="H"||A()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&w()});let _=document.getElementById("effect-params-host"),I=document.getElementById("uv-params-fallback"),z=hi(_,{emptyText:"Este efecto no expone par\xE1metros en vivo."}),U=pi(document.getElementById("audio-controls")),j=Ni(),T=Ii({limit:30,thumbnailStore:j}),F="hybrid";try{F=localStorage.getItem(Wi)||"hybrid"}catch{}let B=Pi({mode:F,scenes:fn(),noRepeatWindow:10,weights:{curated:.3,generated:.7}}),V=Li({playlist:B,intervalMs:l.interval*1e3,getAudio:()=>Ce(),onScene:y=>{y&&Se(y,{record:!0,silent:!0})}}),K=document.createElement("section");K.id="uv-scene-controls-host",K.className="uv-scene-controls-host",_?.parentNode?_.parentNode.insertBefore(K,_):e.querySelector(".panel-body")?.appendChild(K);let fe=_i(K,{isFamilyAvailable:y=>y.renderer!=="webgl"||c,getState:()=>({scene:Z(),mode:B.mode,history:T.list(),transitionType:l.transitionType,familyId:we(Z()),variantId:Z()?.variant}),onTransitionChange:y=>{l.transitionType=y;try{localStorage.setItem(Ki,y)}catch{}Q(y==="auto"?"Transiciones autom\xE1ticas":`Transici\xF3n: ${y}`)},onSelect:({familyId:y,variantId:k})=>{let N=Tt(y,k);if(!N)return;if(N.family.renderer==="webgl"&&!c){Q("WebGL 2 no disponible en este navegador");return}let H=Z();Se(O({...H||{},effect:N.effect,variant:k}),{transitionMs:"auto"})},onModeChange:y=>{B.setMode(y);try{localStorage.setItem(Wi,y)}catch{}l.auto&&Lt(),ee()},onGenerate:()=>{let y=fe.getSelection(),k=Kn({familyId:y.familyId,variantId:y.variantId});Se(k,{record:!0}),Q("Escena generada")},onMutate:()=>{let y=Z();if(!y)return;let k=Yn(y,{allowVariantChange:!0});Se(k,{record:!0}),Q("Escena mutada")},onSave:()=>{let y=Z();if(!y)return;let k=y.name||`${gn[y.effect]?.[0]||y.effect} ${new Date().toLocaleDateString("es-AR")}`,N=(prompt("Nombre de la escena:",k)||"").trim();if(!N)return;jn(N,y);let H=T.push({...y,name:N});Ye(H.id),Me(),Nt(),ee(),Q(`Escena \u201C${N}\u201D guardada`)},onHistorySelect:y=>{let k=T.get(y);k&&Se(k.scene,{silent:!0})},onHistorySave:y=>{let k=T.get(y);if(!k)return;let N=k.scene.name||`${gn[k.scene.effect]?.[0]||k.scene.effect} ${new Date().toLocaleDateString("es-AR")}`,H=(prompt("Nombre del preset:",N)||"").trim();if(!H)return;let J=T.promote(y,H);J&&(jn(H,J),Me(),Nt(),Q(`Preset \u201C${H}\u201D guardado`))}});function we(y){return dt(y)}function Z(){try{return Ua()}catch{return null}}function ee(){let y=Z();fe.refresh({scene:y,mode:B.mode,history:T.list({withThumbnails:!0}),transitionType:l.transitionType,familyId:we(y),variantId:y?.variant})}let re=0,oe=0;function Ye(y){if(!y||typeof document>"u"||document.visibilityState==="hidden")return;let k=++re;oe&&clearTimeout(oe);let N=(J=0)=>{if(k!==re)return;let Te=Ui({maxWidth:160,maxHeight:100,quality:.6});if(Te){T.attachThumbnail(y,Te)&&ee();return}J<1&&(oe=setTimeout(()=>N(J+1),600))},H=(J=0)=>{if(k!==re)return;let Te=Y(l.current),Jn=Te?Va():null;if(Te&&Jn?.transitioning&&J<30){oe=setTimeout(()=>H(J+1),150);return}oe=setTimeout(()=>{k===re&&(typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>requestAnimationFrame(()=>N(0))):N(0))},Te?80:900)};H()}function Me(){B.setScenes(fn()),ee()}function Se(y,k={}){if(!y)return null;if(!c&&Y(y.effect))return Q("WebGL 2 no disponible en este navegador"),null;let N={};k.transitionMs!=null&&(N.transitionMs=k.transitionMs);let H=k.transitionType||(l.transitionType!=="auto"?l.transitionType:null);H&&(N.transitionType=H);let J=ti(y,N);if(!J)return null;if(l.current=J.effect,R&&R.highlight(J.effect),k.record){let Te=T.push(J);Ye(Te.id)}return ie(),ee(),J}let Yt=[...e.querySelectorAll("[data-uv-tab]")],Pt=[...e.querySelectorAll("[data-uv-panel]")];function qe(y){for(let k of Yt){let N=k.dataset.uvTab===y;k.setAttribute("aria-selected",String(N)),k.tabIndex=N?0:-1}for(let k of Pt)k.hidden=k.dataset.uvPanel!==y;y==="presets"&&Nt()}Yt.forEach(y=>y.addEventListener("click",()=>qe(y.dataset.uvTab)));function L(){let y=g||e.classList.contains("is-hidden");try{e.inert=y}catch{}e.setAttribute("aria-hidden",String(y)),document.body.classList.toggle("uv-panel-open",!y)}function $(y){e.classList.toggle("is-hidden",!y);let k=document.getElementById("uv-panel-btn");k&&k.setAttribute("aria-expanded",String(y)),L()}document.getElementById("uv-panel-btn")?.addEventListener("click",()=>{$(e.classList.contains("is-hidden"))}),m?.addEventListener("click",()=>$(!1));let X=document.getElementById("uv-explore-menu"),P=()=>{if(!X)return;let y=X.hidden;X.hidden=!y,f?.setAttribute("aria-expanded",String(y))};f?.addEventListener("click",y=>{y.stopPropagation(),P()}),document.addEventListener("click",()=>{X&&!X.hidden&&(X.hidden=!0,f?.setAttribute("aria-expanded","false"))}),document.addEventListener("keydown",y=>{y.key==="Escape"&&X&&!X.hidden&&(X.hidden=!0,f?.setAttribute("aria-expanded","false"))}),X?.querySelectorAll("[data-uv-tab-target]").forEach(y=>{y.addEventListener("click",()=>{$(!0),qe(y.dataset.uvTabTarget),X.hidden=!0})});let R=r?mi(r,n,y=>te(y),{labels:Es,order:a,classicNames:_r()}):null,D=document.getElementById("uv-effect-count");D&&(D.textContent=String(a.length)),R&&R.highlight(l.current),document.getElementById("uv-strip-prev")?.addEventListener("click",()=>{r?.scrollBy({left:-260,behavior:"smooth"})}),document.getElementById("uv-strip-next")?.addEventListener("click",()=>{r?.scrollBy({left:260,behavior:"smooth"})});function te(y){if(n[y]){if(!c&&Y(y)){Q("WebGL 2 no disponible en este navegador");return}Hn(y,l.transitionType!=="auto"?{transitionType:l.transitionType}:void 0),l.current=y,R&&R.highlight(y),ie(),ee(),l.auto&&Lt()}}function ue(y){let k=a.indexOf(l.current),N=a[(k+y+a.length)%a.length];te(N)}function ie(){let y=gn[l.current]||[l.current,"","\u2014"],k=a.indexOf(l.current);ye("uv-effect-index",`${Yi(k+1)} / ${Yi(a.length)}`),ye("uv-effect-title",y[0]),ye("uv-effect-desc",y[1]),ye("uv-info-family",y[2]),ye("uv-info-renderer",Y(l.current)?"WebGL 2":"p5 \xB7 Canvas 2D"),z&&z.refresh(l.current),I&&(I.hidden=Y(l.current)),Zn()}document.getElementById("uv-prev")?.addEventListener("click",()=>ue(-1)),document.getElementById("uv-next")?.addEventListener("click",()=>ue(1));function pe(){u&&(u.replaceChildren(se(l.paused?"play":"pause",18)),u.setAttribute("aria-label",l.paused?"Reanudar":"Pausar"),u.classList.toggle("is-paused",l.paused),document.getElementById("uv-live")?.classList.toggle("is-paused",l.paused))}u?.addEventListener("click",()=>{l.paused=ni(!l.paused),pe()});let Ae=document.getElementById("autoTransition"),Xe=document.getElementById("transitionInterval"),at=document.getElementById("transitionIntervalValue");Xe&&(Xe.value=String(l.interval),at&&(at.textContent=`${l.interval}s`),Xe.addEventListener("input",()=>{l.interval=Number(Xe.value),at&&(at.textContent=`${l.interval}s`);try{localStorage.setItem(ji,String(l.interval))}catch{}V.setIntervalMs(l.interval*1e3),l.auto&&Lt()}));function Lt(){if(V.setIntervalMs(l.interval*1e3),V.stop(),B.mode==="curated"&&B.getState().scenes===0){li(l.interval*1e3,a,te);return}V.start()}function be(y){l.auto=y,Ae&&(Ae.checked=y),y?Lt():(V.stop(),Ga())}Ae?.addEventListener("change",()=>be(Ae.checked)),gi(document.getElementById("audio-spectrum")).start();let ge={on:!1};function rt(){if(!h)return;h.classList.toggle("is-on",ge.on),h.setAttribute("aria-pressed",String(ge.on)),h.closest(".uv-audio")?.classList.toggle("is-on",ge.on);let y=h.querySelector("[data-uv-mic-label]");y&&(y.textContent=ge.on?"Mic ON":"Audio")}h?.addEventListener("click",async()=>{if(ge.on)await nr(),ge.on=!1,rt();else try{await tr(),ge.on=!0,rt(),Q("Micr\xF3fono activo")}catch{h.classList.add("is-error"),setTimeout(()=>h.classList.remove("is-error"),1200),Q("No se pudo acceder al micr\xF3fono")}}),rt();function _t(){let y=document.getElementById("lite-mode-btn");if(!y)return;let k=Ue();y.classList.toggle("is-on",k),y.setAttribute("aria-pressed",String(k))}document.getElementById("lite-mode-btn")?.addEventListener("click",()=>{Pr(!Ue()),_t(),Q(`Modo lite ${Ue()?"activo":"desactivado"}`),setTimeout(Zn,700)}),_t();let vn=document.getElementById("preset-name"),xt=document.getElementById("preset-list");function Xi(){let y=Z();return{effect:l.current,interval:l.interval,audioEnabled:ae().enabled,params:Y(l.current)?Kt():null,scene:y}}function Qi(){let y=`${gn[l.current]?.[0]||l.current} ${new Date().toLocaleDateString("es-AR")}`,k=(vn?.value||"").trim()||y,N=qa(k,Xi());if(!N){Q("No se pudo guardar el preset");return}vn&&(vn.value=""),Me(),Nt(),Q(`Preset \u201C${N.name}\u201D guardado`)}document.getElementById("preset-save")?.addEventListener("click",Qi),document.getElementById("uv-save-preset")?.addEventListener("click",()=>{$(!0),qe("presets"),vn?.focus()});let Qn=document.createElement("div");Qn.className="uv-preset-pack";let It=document.createElement("button");It.type="button",It.className="uv-btn uv-btn-quiet",It.id="uv-pack-export",It.textContent="Exportar pack";let Bt=document.createElement("button");Bt.type="button",Bt.className="uv-btn uv-btn-quiet",Bt.id="uv-pack-import",Bt.textContent="Importar pack";let $e=document.createElement("input");$e.type="file",$e.accept="application/json",$e.hidden=!0,$e.id="uv-pack-file",Qn.append(It,Bt,$e),xt?.parentNode&&xt.parentNode.insertBefore(Qn,xt),It.addEventListener("click",()=>{let y=fn();if(y.length===0){Q("Todav\xEDa no hay escenas para exportar");return}let k=wi(y,{name:"Umbral Vision"}),N=new Blob([Mi(k)],{type:"application/json"}),H=URL.createObjectURL(N),J=document.createElement("a"),Te=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);J.href=H,J.download=`umbral-vision-pack-${Te}.json`,document.body.appendChild(J),J.click(),J.remove(),setTimeout(()=>URL.revokeObjectURL(H),1e3),Q(`Pack exportado (${y.length} escenas)`)}),Bt.addEventListener("click",()=>$e.click()),$e.addEventListener("change",async()=>{let y=$e.files&&$e.files[0];if(y)try{let k=await y.text(),N=Si(k,fn().map(H=>H.id));N.scenes.forEach((H,J)=>{jn(H.name||`Importada ${J+1}`,H)}),Me(),Nt(),Q(`Pack: ${N.added} agregadas \xB7 ${N.skipped} omitidas \xB7 ${N.failed} fallidas`)}catch(k){console.error("No se pudo importar el pack:",k),Q("No se pudo importar el pack")}finally{$e.value=""}});function Nt(){if(!xt)return;xt.replaceChildren();let y=bi();if(y.length===0){let k=document.createElement("p");k.className="uv-preset-empty",k.textContent="Todav\xEDa no hay presets. Guard\xE1 la configuraci\xF3n actual.",xt.appendChild(k);return}for(let k of y){let N=document.createElement("div");N.className="uv-preset-item";let H=document.createElement("button");H.type="button",H.className="uv-preset-load";let J=document.createElement("b");J.textContent=k.name;let Te=document.createElement("span"),Jn=gn[k.state?.effect]?.[0]||k.state?.effect||"\u2014";Te.textContent=`${Jn} \xB7 ${Ms(k.createdAt)}`,H.append(J,Te),H.addEventListener("click",()=>Zi(k));let Dt=document.createElement("button");Dt.type="button",Dt.className="uv-btn uv-btn-icon uv-preset-delete",Dt.setAttribute("aria-label",`Eliminar ${k.name}`),Dt.appendChild(se("trash",14)),Dt.addEventListener("click",()=>{yi(k.id),Me(),Nt(),Q("Preset eliminado")}),N.append(H,Dt),xt.appendChild(N)}}function Zi(y){!y||!y.state||(y.state.scene?Se(y.state.scene,{silent:!0}):n[y.state.effect]&&(te(y.state.effect),Y(y.state.effect)&&y.state.params&&(bt(y.state.params),z?.refresh(y.state.effect))),y.state.interval&&(l.interval=y.state.interval,Xe&&(Xe.value=String(l.interval)),at&&(at.textContent=`${l.interval}s`)),Q(`Preset \u201C${y.name}\u201D cargado`))}document.getElementById("capture-btn")?.addEventListener("click",async()=>{let y=await Di();Q(y?"PNG descargado":"No se pudo capturar el frame")}),document.getElementById("share-btn")?.addEventListener("click",async()=>{(await Oi({effect:l.current,interval:l.interval,audio:ae().enabled,params:Y(l.current)?Kt():null,scene:Z()})).method==="clipboard"?Q("URL copiada"):Q("No se pudo copiar la URL")}),document.getElementById("fullscreenBtn")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}),document.addEventListener("fullscreenchange",()=>{let y=document.getElementById("fullscreenBtn");y&&(y.replaceChildren(se(document.fullscreenElement?"collapse":"expand",18)),y.setAttribute("aria-label",document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa"))});function ye(y,k){let N=document.getElementById(y);N&&(N.textContent=k)}function Zn(){let y=Va(),k=Y(l.current),N=oi(),H=N&&(N.getAvg?.()||N.getInstant?.())||0;ye("uv-fps",`${Math.round(H)} FPS`),ye("uv-backend",k?"GPU":"P5"),ye("uv-info-fps",y?`${y.fps.toFixed(1)}`:Math.round(H).toString()),k&&y?(ye("uv-info-res",`${y.width}\xD7${y.height}`),ye("uv-info-quality",y.quality),ye("uv-info-particles",y.activeParticles>0?y.activeParticles.toLocaleString("es-AR"):"\u2014")):(ye("uv-info-res",`${window.innerWidth}\xD7${window.innerHeight}`),ye("uv-info-quality",Ue()?"lite":"high"),ye("uv-info-particles","\u2014"))}return setInterval(Zn,600),setInterval(()=>U.refresh(),120),Gi({selectByIndex:y=>{a[y]&&te(a[y])},prevEffect:()=>ue(-1),nextEffect:()=>ue(1),toggleAuto:()=>be(!l.auto),toggleFullscreen:()=>document.getElementById("fullscreenBtn")?.click(),toggleMic:()=>h?.click(),togglePanel:()=>M(!g),toggleOnboarding:()=>document.getElementById("onboarding")?.removeAttribute("hidden"),togglePause:()=>u?.click()}),window.matchMedia&&window.matchMedia("(max-width: 720px)").matches&&$(!1),be(!1),l.paused=ai(),pe(),ie(),ee(),T.hydrateThumbnails().then(y=>{y>0&&ee()}),qe("params"),L(),new URLSearchParams(window.location.search).has("nointro")||qi({onFirstFrame:y=>requestAnimationFrame(()=>requestAnimationFrame(y))}),w(),{selectEffect:te,openTab:qe,setImmersive:M,getState:()=>({...l,immersive:g}),refresh:ie}}if(typeof window<"u"&&document.getElementById("uv-dock")&&!window.__UV_NO_AUTO_INIT__){let e=()=>{window.__UV_STUDIO_MOUNTED__||(window.__UV_STUDIO_MOUNTED__=!0,Ss())};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e):e()}export{Ss as mountStudioUI};

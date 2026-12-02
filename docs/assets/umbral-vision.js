var Wr=Object.defineProperty;var Kr=(t,e,n)=>e in t?Wr(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var xe=(t,e,n)=>Kr(t,typeof e!="symbol"?e+"":e,n);function rn(t,e,n=parseFloat){let a=document.getElementById(t);if(!a)return e;let i=n(a.value);return isNaN(i)?e:i}function bt(t,e=.1){return Math.random()<e?(Math.random()-.5)*2:0}function wa(t,e,n,a=.1,i=10){return Math.sin((t+e)*.1+n*a)*i}function Aa(t,e,n=1){return Math.sin(t*.05+e*.1)*n*20}function Bn(t,e,n,a=.01){let i=Math.sin(t*a+n)*.5,o=Math.cos(e*a+n*.7)*.5;return(i+o)*50}var Ea={sync:{mode:"grid",bpm:"auto",fallbackBpm:128,minBpm:80,maxBpm:180,visualLatencyMs:28},kick:{rangeHz:[35,120],refractoryMs:180,threshold:1.55,minFlux:.006,sensitivity:1,depth:.7,decaySec:1.5,spring:18,damping:4.5,cameraDolly:.03,bloomPulse:.18},bassBody:{attackMs:80,releaseMs:800,scale:.05},midFlow:{attackMs:120,releaseMs:600,twist:.22,waveSpeed:.8,waveAmp:.12},highShimmer:{attackMs:15,releaseMs:180,porosity:.5,microDisplace:.012},volume:{exposure:.2,bloom:.15},dynamics:{autoGain:.6,floor:.04},agc:{autoGain:.6,floor:.03,decay:.996,onsetThreshold:1.6,onsetMinFlux:.0015,refractoryMs:140},feedback:{amount:.25,decay:.92,zoom:.5,rotation:.3,warp:.5,bassZoom:.35,midRotation:.4,kickDecay:.035,highWarp:.25},effects:{fluidFields:{kick:1,body:.7,mid:.9,high:1},organicStructures:{kick:1,body:.8,mid:1,high:1},mathematicalForms:{kick:1,body:.5,mid:.8,high:.8},temporalVeil:{kick:1,body:.6,mid:.9,high:.8}}},ki="umbral-vision:audio-map",ut=Sa(Ea),qt=Ci();function Sa(t){return JSON.parse(JSON.stringify(t))}function _t(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function sn(t,e){if(!_t(e))return t;for(let[n,a]of Object.entries(e))_t(a)&&_t(t[n])?sn(t[n],a):a!==void 0&&(t[n]=Array.isArray(a)?a.slice():a);return t}function Ci(){try{if(typeof localStorage>"u")return{};let t=localStorage.getItem(ki),e=t?JSON.parse(t):{};return _t(e)?e:{}}catch{return{}}}function Pi(){try{if(typeof localStorage>"u")return;localStorage.setItem(ki,JSON.stringify(qt))}catch{}}function Ma(){return ut=Sa(Ea),sn(ut,qt),ut}Ma();async function Yr(t=null){let e=null;if(typeof window<"u"&&typeof window.fetch=="function")try{let a=t||new URL("./audio-map.json",import.meta.url).href,i=await window.fetch(a,{cache:"no-cache"});i.ok&&(e=await i.json())}catch{}let n=typeof window<"u"?window.UV_AUDIO_MAP:null;return qt=Ci(),ut=Sa(Ea),_t(e)&&sn(ut,e),_t(n)&&sn(ut,n),sn(ut,qt),ut}function te(){return ut}function $t(t,e){let n=String(t).split("."),a=qt;for(let i=0;i<n.length-1;i++){let o=n[i];_t(a[o])||(a[o]={}),a=a[o]}return a[n[n.length-1]]=e,Pi(),Ma()}function Li(){return qt={},Pi(),Ma()}typeof window<"u"&&typeof window.fetch=="function"&&Yr();var je=null,Se=null,ln=null,Nn=null,qe=null,$e=null,tt=null,mn=0,dn=!1,Vn=2048,Xr=.35,Qr=.045,Jr=.22,Ta=.012,Fa=.09,Zr=.035,es=.16,On=30,La=32,De={bass:[20,160],mid:[160,2e3],high:[2e3,12e3]},k={enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,flux:0,bassBody:0,midFlow:0,highShimmer:0,bassFast:0,midFast:0,highFast:0,bassSlow:0,midSlow:0,highSlow:0,waveRms:0,transient:0,bassOnset:!1,midOnset:!1,highOnset:!1,kick:0,kickFlash:0,kickTrigger:!1,kickStrength:0,kickOnset:!1,kickInterval:0,kickFlux:0,kickEnergy:0,bpm:0,beatPhase:0,tempoConfidence:0,syncMode:"grid"},Dn=.12,Qt={bass:.12,mid:.12,high:.12},cn={bass:.001,mid:.001,high:.001},ge=0,_a=new Float32Array(On),zn=0,It=0,Kt=0,Ia=-10,Ba=new Float32Array(La),Un=0,Bt=0,vt=-10,un={bass:-10,mid:-10,high:-10},Na=0,Oa=0,Gn=-10,Yt=0,Xt=0,Nt=[],Ot=0,za=0,yt=0,xt=[],Da=null;function Ra(t,e,n){let a=Math.max(0,Math.floor(e)),i=Math.min(t.length,Math.max(a+1,Math.ceil(n))),o=0;for(let r=a;r<i;r++)o+=t[r];return o/(i-a)/255}function ts(t,e=44100,n=Vn){if(!t||t.length===0)return{bass:0,mid:0,high:0,rms:0};let a=t.length,i=e/n,o=c=>c/i,r=0;for(let c=0;c<a;c++){let m=t[c]/255;r+=m*m}let s=Math.min(1,Math.sqrt(r/a)*1.6),l={bass:[o(De.bass[0]),o(De.bass[1])],mid:[o(De.mid[0]),o(De.mid[1])],high:[o(De.high[0]),o(De.high[1])]};return{bass:Ra(t,l.bass[0],l.bass[1]),mid:Ra(t,l.mid[0],l.mid[1]),high:Ra(t,l.high[0],l.high[1]),rms:s}}function ns(t){if(!t.length)return 0;let e=t.slice().sort((a,i)=>a-i),n=e.length>>1;return e.length%2?e[n]:(e[n-1]+e[n])/2}function as(t,e){return t.length?t.reduce((n,a)=>n+Math.abs(a-e),0)/t.length:0}function Oe(t,e,n,a=Qr,i=Jr){let o=e>t?a:i,r=1-Math.exp(-Math.max(0,n)/Math.max(.001,o));return t+(e-t)*r}function Wt(t,e){let n=Number(t);return Number.isFinite(n)&&n>0?n/1e3/3:e}function mt(t,e,n){return Math.min(n,Math.max(e,t))}function is(t,e,n){let a=Math.pow(.996,Math.max(0,e)*60);Dn=Math.max(t,Dn*a);let i=mt(Number(n.dynamics?.autoGain??.6),0,1),o=Math.max(.01,Number(n.dynamics?.floor??.04));return Math.max(Dn*(1-i*.35),o)}function ka(t,e,n,a){let i=Number(a.agc?.decay??.996),o=Math.pow(i,Math.max(0,n)*60);Qt[t]=Math.max(e,Qt[t]*o);let r=mt(Number(a.agc?.autoGain??a.dynamics?.autoGain??.6),0,1),s=Math.max(.008,Number(a.agc?.floor??a.dynamics?.floor??.03));return Math.max(Qt[t]*(1-r*.35),s)}function Hn(){k.enabled=!1;for(let t of Object.keys(k))t==="syncMode"?k[t]="grid":t==="kickTrigger"||t==="kickOnset"||t==="enabled"||t.endsWith("Onset")?k[t]=!1:k[t]=0;Dn=.12,Qt.bass=.12,Qt.mid=.12,Qt.high=.12,cn.bass=.001,cn.mid=.001,cn.high=.001,mn=0,$e&&$e.fill(128),ge=0,zn=0,It=0,_a.fill(0),Kt=0,Ia=-10,Un=0,Bt=0,Ba.fill(0),vt=-10,un.bass=-10,un.mid=-10,un.high=-10,Na=0,Oa=0,Gn=-10,Yt=0,Xt=0,Nt.length=0,Ot=0,za=0,yt=0,xt=[],Da=null,tt&&tt.fill(0)}function os(t,e){let n=te(),a=Number(n.sync?.minBpm??80),i=Number(n.sync?.maxBpm??180),o=60/i,r=60/a;if(e<o||e>r)return;Nt.push(e),Nt.length>8&&Nt.shift();let s=ns(Nt);Ot=s>0?mt(60/s,a,i):0;let l=s>0?as(Nt,s)/s:1,c=mt(Nt.length/4,0,1);za=mt((1-l*7)*c,0,1)}function Ca(t){let e=t.sync?.bpm;return typeof e=="number"&&Number.isFinite(e)?mt(e,Number(t.sync?.minBpm??80),Number(t.sync?.maxBpm??180)):Ot||Number(t.sync?.fallbackBpm??128)}function Pa(t,e,n){let a=Math.max(0,Number(n.sync?.visualLatencyMs??28))/1e3;xt.push({at:e+a,strength:mt(t,0,1)}),xt.length>8&&xt.shift()}function rs(t,e){Gn=e,Yt=t,Xt=1,k.kick=t,k.kickFlash=1,k.kickTrigger=!0,k.kickStrength=t}function ss(t){if(!xt.length)return;let e=[];if(xt=xt.filter(n=>n.at<=t?(e.push(n),!1):!0),e.length){let n=e.reduce((a,i)=>i.strength>a.strength?i:a);rs(n.strength,t)}}function ls(t){let e=te(),n=Se.context?.sampleRate||44100,a=Se.fftSize||Vn,i=ts(qe,n,a);k.syncMode=e.sync?.mode||"grid",k.kickTrigger=!1,k.kickOnset=!1,k.syncMode!==Da&&(xt=[],yt=0,Da=k.syncMode);let o=qe.length,r=n/a,s=(L,Y)=>[Math.max(1,Math.floor(L/r)),Math.min(o-1,Math.ceil(Y/r))],l=s(De.bass[0],De.bass[1]),c=s(De.mid[0],De.mid[1]),m=s(De.high[0],De.high[1]),u=ka("bass",i.bass,t,e),d=ka("mid",i.mid,t,e),h=ka("high",i.high,t,e),f=is(Math.max(i.bass,i.mid,i.high),t,e),y=(L,Y)=>Math.min(1.5,L/Y*.7+L/f*.3),g=y(i.bass,u),b=y(i.mid,d),w=y(i.high,h);k.rms=Oe(k.rms,Math.min(1.5,i.rms*2.6),t,Zr,es),k.bass=Oe(k.bass,g,t),k.mid=Oe(k.mid,b,t),k.high=Oe(k.high,w,t),k.bassFast=Oe(k.bassFast,g,t,Ta,Fa),k.midFast=Oe(k.midFast,b,t,Ta,Fa),k.highFast=Oe(k.highFast,w,t,Ta,Fa),k.bassBody=Oe(k.bassBody,g,t,Wt(e.bassBody?.attackMs,.06),Wt(e.bassBody?.releaseMs,.6)),k.midFlow=Oe(k.midFlow,b,t,Wt(e.midFlow?.attackMs,.08),Wt(e.midFlow?.releaseMs,.5)),k.highShimmer=Oe(k.highShimmer,w,t,Wt(e.highShimmer?.attackMs,.02),Wt(e.highShimmer?.releaseMs,.18)),k.bassSlow=k.bassBody,k.midSlow=k.midFlow,k.highSlow=k.highShimmer;let p=0,x=0;if($e&&$e.length){let L=0;for(let Y=0;Y<$e.length;Y++){let oe=($e[Y]-128)/128;L+=oe*oe;let C=Math.abs(oe);C>x&&(x=C)}p=Math.sqrt(L/$e.length)}let S=Math.max(0,p-mn);mn=p,k.waveRms=Oe(k.waveRms,Math.min(1,p*3.5),t,.02,.12),k.transient=Oe(k.transient,Math.min(1,S*18+x*.08),t,.01,.1),k.energy=k.bass*.55+k.mid*.3+k.high*.15,k.level=Math.min(1,k.rms*1.15+k.energy*.22);let A=0,E=0,M=0,F=0,R=0,_=0,z=Number(e.kick?.rangeHz?.[0]??35),q=Number(e.kick?.rangeHz?.[1]??120),G=Math.max(1,Math.floor(z/r)),V=Math.min(o-1,Math.ceil(q/r));if(tt&&tt.length===o)for(let L=0;L<o;L++){let Y=qe[L]-tt[L];Y>0&&(A+=Y,L>=G&&L<=V&&(E+=Y),L>=l[0]&&L<=l[1]?F+=Y:L>=c[0]&&L<=c[1]?R+=Y:L>=m[0]&&L<=m[1]&&(_+=Y)),tt[L]=qe[L]}else{tt=new Float32Array(o);for(let L=0;L<o;L++)tt[L]=qe[L]}let ne=Math.max(1.25,Number(e.agc?.onsetThreshold??1.6)),X=Math.max(5e-4,Number(e.agc?.onsetMinFlux??.0015)),B=Math.max(.06,Number(e.agc?.refractoryMs??140)/1e3),D={bass:F/Math.max(1,l[1]-l[0]+1)/255*5.5,mid:R/Math.max(1,c[1]-c[0]+1)/255*4.2,high:_/Math.max(1,m[1]-m[0]+1)/255*4.8};for(let L of["bass","mid","high"]){let Y=D[L],oe=cn[L],C=Y>oe*ne&&Y>X&&ge-un[L]>B;k[`${L}Onset`]=C,C&&(un[L]=ge),cn[L]=oe*.92+Y*.08}for(let L=G;L<=V;L++)M+=qe[L];M=M/Math.max(1,V-G+1)/255;let W=M-Oa;Oa=M,A=A/o/255*3.2,E=E/Math.max(1,V-G+1)/255*6.5,_a[zn]=A,zn=(zn+1)%On,It<On&&It++;let K=0;for(let L=0;L<It;L++)K+=_a[L];K=It>0?K/It:0,Kt*=Math.exp(-t/.14),Kt<.001&&(Kt=0),It===On&&A>K*1.55&&A>.012&&ge-Ia>.12&&(Kt=1,Ia=ge),k.beat=Kt,Ba[Un]=E,Un=(Un+1)%La,Bt<La&&Bt++;let Q=0;for(let L=0;L<Bt;L++)Q+=Ba[L];Q=Bt>0?Q/Bt:0;let ce=Math.max(1.05,Number(e.kick?.threshold??1.55)),Te=Math.max(.001,Number(e.kick?.minFlux??.006)),Le=Ot>0?60/Ca(e):0,Fe=Math.max(Math.max(.05,Number(e.kick?.refractoryMs??180)/1e3),Le*.85),ae=mt(Number(e.kick?.sensitivity??1),.2,4);if(Bt>=6&&E>Q*ce/ae&&E>Te&&M>.04&&W>.025&&ge-vt>Fe){let L=mt(.35+E/Math.max(.001,Q*ce)*.45+M*.5,.35,1),Y=ge-vt;if(vt>=0){let oe=60/Number(e.sync?.maxBpm??180),C=60/Number(e.sync?.minBpm??80),P=Y;for(;P>0&&P<oe;)P*=2;for(;P>C;)P/=2;Y=P,k.kickInterval=Y,os(ge,Y)}k.kickOnset=!0,vt=ge,Na=L,(e.sync?.mode==="kick"||e.sync?.mode==="grid"&&!Ot)&&Pa(L,ge,e)}if(e.sync?.mode==="grid"&&(Ot>0||typeof e.sync?.bpm=="number")){let L=60/Ca(e);(!yt||yt<ge-L*2)&&(yt=(vt>=0?vt:ge)+L);let Y=0;for(;ge>=yt&&Y<2;){let oe=ge-vt,C=oe<L*1.45?Math.max(.4,Na*(1-oe/(L*2))):.35;Pa(C,yt,e),yt+=L,Y++}}let rt=Math.max(.15,Number(e.kick?.decaySec??1.5));Yt*=Math.exp(-t/rt),Yt<.001&&(Yt=0),Xt*=Math.exp(-t/.18),Xt<.001&&(Xt=0),ss(ge),k.kick=Yt,k.kickFlash=Xt,k.kickFlux=E,k.kickEnergy=M;let Qe=Ca(e);k.bpm=Ot>0||typeof e.sync?.bpm=="number"?Math.round(Qe*10)/10:0,k.tempoConfidence=typeof e.sync?.bpm=="number"?1:za,k.beatPhase=k.bpm>0&&Gn>=0?(ge-Gn)/(60/k.bpm)%1:0,k.flux=A,k.enabled=!0,ge+=t}async function _i(){if(dn)return!0;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("getUserMedia no est\xE1 disponible en este navegador");let t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(Nn=t,!je||je.state==="closed"){let e=window.AudioContext||window.webkitAudioContext;je=new e}return je.state==="suspended"&&await je.resume(),Se=je.createAnalyser(),Se.fftSize=Vn,Se.smoothingTimeConstant=Xr,qe=new Uint8Array(Se.frequencyBinCount),$e=new Uint8Array(Se.fftSize||Vn),tt=null,mn=0,ln=je.createMediaStreamSource(t),ln.connect(Se),dn=!0,Hn(),!0}function jn(t=1/60){if(!dn||!Se||!qe){k.enabled&&Hn();return}try{Se.getByteFrequencyData(qe),$e&&typeof Se.getByteTimeDomainData=="function"&&Se.getByteTimeDomainData($e),ls(Math.min(.1,Math.max(.001,t)))}catch{Hn()}}async function Ii(){if(dn=!1,ln){try{ln.disconnect()}catch{}ln=null}if(Se){try{Se.disconnect()}catch{}Se=null}if(Nn){try{Nn.getTracks().forEach(t=>t.stop())}catch{}Nn=null}if(je&&je.state!=="closed")try{await je.close()}catch{}je=null,qe=null,$e=null,tt=null,mn=0,Hn()}function me(){return{enabled:dn,level:k.level,kick:k.kick,bpm:k.bpm,mode:k.syncMode}}function ze(){return k}function Bi(){return qe}var dt={tunnel:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=me(),i=rn("ellipseCount",100,parseInt),o=rn("ellipseSpacing",10),r=rn("angleIncrement",.05),s=rn("ellipseSizeFactor",1),l=r,c=s,m=1;n&&a>.01&&(l=r*(1+a*3),c=s*(1+a*2),m=1+a*4),t.strokeWeight(m),t.colorMode(t.HSB,360,100,100);let u=200,d=a*30,h=40+a*30,f=30+a*40;t.stroke((u+d)%360,h,f),t.background(0,8),t.translate(t.width/2,t.height/2);for(let y=0;y<i;y++){let g=y*o,b=e+y*.1,w=g*c;if(n&&a>.01){let p=Math.sin(b+e*2)*a*30;w+=p}t.ellipse(g*Math.cos(b),g*Math.sin(b),w,w)}e+=l}}},spiral:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=me();t.background(0,5),t.translate(t.width/2,t.height/2);let i=300,o=Math.min(t.width,t.height)*.45,r=n&&a>.01?1+a*1.5:1;for(let s=0;s<i;s++){let l=s/i*Math.PI*12+e*r,c=s/i*o,m=2+Math.sin(l*3+e)*1.5,u=(220+l*20+e*15)%360,d=25+a*25,h=20+a*35;t.stroke(u,d,h),t.strokeWeight(1+a*2),t.noFill(),t.ellipse(c*Math.cos(l),c*Math.sin(l),m,m)}e+=.02*r}}},mandala:t=>{let e=0,n=12,a=6,i=6,o=Math.PI*2,r=o/i,s=new Float32Array(i),l=new Float32Array(i);for(let c=0;c<i;c++)s[c]=Math.cos(r*c),l[c]=Math.sin(r*c);return{draw:c=>{let m=!!(c&&c.isLite),u=c?.variant==="flower",d=u?m?5:9:m?a:n,{enabled:h,level:f}=me();t.background(0,8),t.push(),t.translate(t.width/2,t.height/2);let y=h&&f>.01?1+f*1.2:1;e+=(u?.01:.008)*y;let g=new Array(d);for(let b=0;b<d;b++)g[b]=u?6+b*2:8+b*3;for(let b=0;b<d;b++){let w=e*(1+b*(u?.12:.08)),p=u?26+b*30:40+b*35,x=g[b],S=o/x;t.push(),t.rotate(w);for(let A=0;A<x;A++){let E=S*A,M=Math.cos(E),F=Math.sin(E),R=p*M,_=p*F,z=(u?15:20)+Math.sin(w*2+A)*(u?7:10),q=f*15,G=(z+q)/2,V=u?(300+b*16+A*12+e*40)%360:(180+b*15+A*10+e*30)%360,ne=(u?42:30)+f*20,X=(u?30:25)+f*30;t.fill(V,ne,X),t.stroke(V,ne+10,X+10),t.strokeWeight(.5),t.push(),t.translate(R,_),t.rotate(E),t.beginShape();for(let B=0;B<i;B++)t.vertex(G*s[B],G*l[B]);t.endShape(t.CLOSE),t.pop()}t.pop()}t.pop()}}},particles:t=>{let e=[],n=!1;return{draw:()=>{let{enabled:a,level:i}=me();if(!n){for(let s=0;s<150;s++)e.push({x:Math.random()*t.width,y:Math.random()*t.height,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,size:Math.random()*5+2,hue:Math.random()*360});n=!0}t.background(0,12);let o=a&&i>.01?1+i*2:1;for(let r=0;r<e.length;r++){let s=e[r];s.x+=s.vx*o,s.y+=s.vy*o,(s.x<0||s.x>t.width)&&(s.vx*=-1),(s.y<0||s.y>t.height)&&(s.vy*=-1),s.x=t.constrain(s.x,0,t.width),s.y=t.constrain(s.y,0,t.height);let l=s.size*(1+i*1.5);s.hue=(s.hue+1.5*o)%360;let c=(200+s.hue*.3)%360,m=20+i*15,u=15+i*25;t.fill(c,m,u),t.noStroke(),t.ellipse(s.x,s.y,l,l);for(let d=r+1;d<e.length;d++){let h=e[d],f=t.dist(s.x,s.y,h.x,h.y);if(f<80){let y=t.map(f,0,80,60,0);t.stroke(c,m,u,y),t.strokeWeight(.5),t.line(s.x,s.y,h.x,h.y)}}}}}},waves:t=>{let e=0;return{draw:n=>{let a=n?.variant==="interference",{enabled:i,level:o}=me();t.background(0,6);let r=i&&o>.01?o:.1;e+=.04*(1+r);let s=a?10:6,l=t.height/2;for(let c=0;c<s;c++){let m=(a?22:40)+c*(a?18:25),u=(a?.028:.015)+c*.008,d=.04+c*.015;t.beginShape(),t.noFill();let h=a?(190+c*11+e*7)%360:(35+c*8+e*5)%360,f=(a?38:25)+o*20,y=(a?30:20)+o*35;t.stroke(h,f,y),t.strokeWeight((a?1:1.5)+o*2);for(let g=0;g<t.width;g+=4){let b=l+Math.sin(g*u+e+c)*m*(1+r)+Math.cos(g*u*.7+e*1.3)*m*.4*r;a&&(b+=Math.sin(g*u*1.7-e*.8+c*1.7)*m*.45,b+=Math.sin(g*.09+e*.6)*10*o),t.vertex(g,b)}t.endShape()}}}},fractal:t=>{let e=0,n=6,a=4,i=4,o=3,r=Math.PI*2;return{draw:s=>{let{enabled:l,level:c}=me();t.background(0,5),t.push(),t.translate(t.width/2,t.height/2);let m=!!(s&&s.isLite),u=l&&c>.01?1+c*1.5:1;e+=.008*u;let d=m?a:n,h=m?o:i,f=r/d,y=90;function g(b,w,p){if(w===0)return;let x=(190+w*12+e*20)%360,S=30+c*15,A=20+c*25;t.stroke(x,S,A),t.strokeWeight(w*1.5+c*2),t.push(),t.rotate(p),t.line(0,0,0,-b),t.translate(0,-b);for(let E=0;E<d;E++){let M=f*E+e*.4,F=b*.72*(1+c*.25);g(F,w-1,M)}t.pop()}for(let b=0;b<d;b++){let w=f*b;g(y*(1+c*.5),h,w+e)}t.pop()}}},matrix:t=>{let e="01\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F2\u30F3",n=[],a=!1,i=20;return{draw:()=>{let{enabled:o,level:r}=me();if(!a){for(let l=0;l<50;l++)n.push({x:Math.random()*t.width,y:Math.random()*t.height,speed:Math.random()*5+2,length:Math.floor(Math.random()*20)+5});a=!0}t.background(0,20),t.colorMode(t.HSB,360,100,100);let s=o&&r>.01?1+r*1.5:1;t.textSize(i),t.textAlign(t.CENTER);for(let l of n){l.y+=l.speed*s,l.y>t.height+l.length*i&&(l.y=-l.length*i,l.x=Math.random()*t.width);for(let c=0;c<l.length;c++){let m=l.y-c*i;if(m>0&&m<t.height){let u=t.map(c,0,l.length,80,5),d=140,h=30+r*20,f=15+r*25;t.fill(d,h,f,u);let y=e[Math.floor(Math.random()*e.length)];t.text(y,l.x,m)}}}}}},glitch:t=>{let e=0,n=0;return{draw:()=>{let{enabled:a,level:i}=me();t.background(0,5),e+=.05;let o=a&&i>.01?i:.1;n=i*30;for(let r=0;r<t.height;r+=3){let s=bt(e+r*.01,.03+i*.08),l=s*n,c=(200+s*20)%360,m=15+i*15,u=10+i*20;t.stroke(c,m,u),t.strokeWeight(.5),t.line(0+l,r,t.width+l,r)}for(let r=0;r<4;r++){let s=e+r*.6,l=t.height/2+Math.sin(s)*80,c=wa(0,l,s,.15,n*.8),m=(210+r*15)%360,u=20+i*15,d=15+i*25;t.stroke(m,u,d),t.strokeWeight(1.5+i*2),t.noFill(),t.beginShape();for(let h=0;h<t.width;h+=4){let f=l+c+Math.sin(h*.015+s)*25;t.vertex(h,f)}t.endShape()}}}},melt:t=>{let e=0,n=[],a=!1;return{draw:()=>{let{enabled:i,level:o}=me();if(!a){for(let s=0;s<200;s++)n.push({x:Math.random()*t.width,y:Math.random()*t.height*.3,vx:(Math.random()-.5)*2,vy:Math.random()*2+1,size:Math.random()*8+3,hue:Math.random()*360,melt:0});a=!0}t.background(0,20),e+=.02;let r=i&&o>.01?1+o*2:1;for(let s of n){let l=Aa(s.y,e,o+.3);s.x+=s.vx*r+l*.1,s.y+=s.vy*r,s.y>t.height&&(s.y=-10,s.x=Math.random()*t.width,s.melt=0),s.melt+=.05*r;let c=s.size*(1-s.melt*.1)*(1+o);s.hue=(s.hue+2*r)%360;let m=o*20,u=bt(e+s.x*.01,.08)*m,d=bt(e+s.y*.01,.08)*m*.5,h=(220+s.hue*.2)%360,f=20+o*12,y=15+o*20;t.fill(h,f,y),t.stroke(h,f+5,y+5),t.strokeWeight(.3),t.push(),t.translate(s.x+u,s.y+d),t.rotate(s.melt*.4);let g=Math.sin(s.melt*2)*.2;t.ellipse(0,0,c*(1+g),c*(1+s.melt*.25)),t.pop()}}}},fractalGlitch:t=>{let e=0,n=0;return{draw:()=>{let{enabled:a,level:i}=me();t.background(0,8),t.translate(t.width/2,t.height/2);let o=a&&i>.01?1+i*1.3:1;e+=.008*o,n+=.04*(1+i);let r=5,s=4,l=130,c=i*15;function m(d,h,f,y=0,g=0){if(h===0||d<8)return;let b=Math.sin(n+h*.3)>.8,w=b?bt(n+h,.15)*c:0,p=Bn(y,g,n,.012)*(b?.4:.1),x=(190+h*12+e*10)%360,S=22+i*10,A=16+i*18;t.stroke(x,S,A),t.strokeWeight(h*.7+i*1),t.push(),t.translate(y,g),t.rotate(f+w*.03);let E=p*.03,M=-d+p*.05;t.line(0,0,E,M),t.translate(E,M);let F=Math.PI*2/r;for(let R=0;R<r;R++){let _=F*R+e*.25+w*.01,z=d*.78,q=h-1;q>0&&z>8&&m(z,q,_,0,0)}t.pop()}let u=bt(n,.1)*c*.2;m(l*(1+i*.3),s,e+u*.02)}}},waveGlitch:t=>{let e=0,n=8,a=4,i=3,o=6,r=Math.PI*2,s=[],l=[],c=!1;return{draw:m=>{let u=!!(m&&m.isLite),d=u?a:n,h=u?o:i,{enabled:f,level:y}=me();if(t.background(0,15),e+=.08,!c){for(let p=0;p<n;p++)s[p]=Math.random()*r,l[p]=Math.random()*r;c=!0}let g=f&&y>.01?y:.1,b=y*40,w=t.height/2;for(let p=0;p<d;p++){let x=(.15+p*.05)*(p%2===0?1:-1),S=40+p*25,A=.015+p*.008,E=.02+p*.01;l[p]+=E*(1+y*.3);let M=(Math.sin(l[p])+1)/2,F=S*.3,R=S*1.5,_=F+M*(R-F);s[p]+=x*(1+y*.5),t.beginShape(),t.noFill();let z=(30+p*6+e*8)%360,q=20+y*15,G=18+y*28;t.stroke(z,q,G),t.strokeWeight(1.2+y*1.5);for(let V=0;V<t.width;V+=h){let ne=V*A+s[p]+p*.5,X=w+Math.sin(ne)*_*(1+g);X+=Math.sin(e*.3+p*.4)*10*g;let B=bt(e+V*.01+p,.06+y*.04)*b*.7,D=bt(e+V*.015+p*.5,.08)*b*.4,W=wa(V,X,e+p,.12,b*.25),K=Aa(X,e+p*.25,y*.4)*.2;X+=D+W+K;let Q=V+B;t.vertex(Q,X)}t.endShape()}}}},sacredGeometry:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=me();t.background(0,4),t.translate(t.width/2,t.height/2);let i=n&&a>.01?1+a*1.2:1;e+=.006*i;let o=10,r=60;for(let s=0;s<o;s++){let l=e*(1+s*.05),c=r+s*30,m=6+s*2;t.push(),t.rotate(l);let u=(180+s*8+e*10)%360,d=25+a*12,h=18+a*22;t.stroke(u,d,h),t.strokeWeight(1+s*.1+a*1.5),t.noFill(),t.beginShape();for(let f=0;f<m;f++){let y=Math.PI*2/m*f,g=c*(1+Math.sin(l*2+f)*.1*a);t.vertex(g*Math.cos(y),g*Math.sin(y))}t.endShape(t.CLOSE),t.pop()}}}},biomech:t=>{let e=0,n=[],a=!1,i=null;return{draw:o=>{let r=o?.variant==="coral"||o?.variant==="tendril"?o.variant:"biomech",s=r==="coral",l=r==="tendril",{enabled:c,level:m}=me();if(!a||i!==r){n.length=0,i=r;let d=s?12:l?6:8;for(let h=0;h<d;h++)n.push({x:t.width/(d+1)*(h+1),y:t.height/2,size:s?28+Math.random()*18:l?62+Math.random()*28:40+Math.random()*30,rotation:Math.random()*Math.PI*2,segments:s?10+Math.floor(Math.random()*7):l?5+Math.floor(Math.random()*3):8+Math.floor(Math.random()*6)});a=!0}t.background(0,6),e+=.02;let u=c&&m>.01?1+m*1.3:1;for(let d of n){d.rotation+=(s?.006:l?.012:.003)*u,t.push(),t.translate(d.x,d.y),t.rotate(d.rotation),l&&t.scale(.55,1.55),s&&t.scale(1.08,1);let h=s?(12+d.x*.05+e*3)%360:l?(285+d.x*.08+e*4)%360:(200+d.x*.1+e*5)%360,f=(s?48:l?35:18)+m*12,y=(s?28:l?24:12)+m*20;t.stroke(h,f,y),t.strokeWeight(1.5+m*2),t.noFill();let g=s?.45:l?.14:.3;t.beginShape();for(let w=0;w<d.segments;w++){let p=Math.PI*2/d.segments*w,x=Bn(d.x,d.y,e+w,.05)*g,S=d.size*(1+x)*(1+m*.3);t.vertex(S*Math.cos(p),S*Math.sin(p))}t.endShape(t.CLOSE);let b=s?4:l?2:3;for(let w=0;w<b;w++){let p=d.size*(l?.2+w*.28:.3+w*.2);t.beginShape();for(let x=0;x<d.segments;x++){let S=Math.PI*2/d.segments*x+e*.1,A=Bn(d.x,d.y,e+x,.08)*(s?.3:.2),E=p*(1+A);t.vertex(E*Math.cos(S),E*Math.sin(S))}t.endShape(t.CLOSE)}t.pop()}}}},dune:t=>{let e=0,n=4,a=2,i=6,o=Math.PI*2/i,r=new Float32Array(i),s=new Float32Array(i),l=new Float32Array(i),c=new Float32Array(i);for(let m=0;m<i;m++)r[m]=Math.cos(o*m),s[m]=Math.sin(o*m),l[m]=Math.cos(o*m+Math.PI/6),c[m]=Math.sin(o*m+Math.PI/6);return{draw:m=>{let u=!!(m&&m.isLite),d=u?a:n,{enabled:h,level:f}=me();t.background(0,5),e+=.03;let y=h&&f>.01?f:.1,g=t.height*.6,b=u?4:2;for(let E=0;E<d;E++){let M=30+E*20,F=.01+E*.005,R=.03+E*.01;t.beginShape(),t.noFill();let _=(25+E*3+e*2)%360,z=20+f*15,q=15+f*25;t.stroke(_,z,q),t.strokeWeight(2+f*2);for(let G=0;G<t.width;G+=b){let V=g+Math.sin(G*F+e*R+E)*M*(1+y)+Math.cos(G*F*.6+e*1.2)*M*.3*y;t.vertex(G,V)}t.endShape()}t.push(),t.translate(t.width/2,t.height*.3);let w=80+f*40,p=e*.02;t.push(),t.rotate(p);let x=(30+e*3)%360,S=15+f*10,A=20+f*20;t.stroke(x,S,A),t.strokeWeight(1.5+f*1.5),t.noFill();for(let E=0;E<i;E++){let M=w*r[E],F=w*s[E],R=w*.6*l[E],_=w*.6*c[E];t.line(M,F,R,_)}t.pop(),t.pop()}}},yinYang:t=>{let e=0,n=.03;return{draw:()=>{let{enabled:a,level:i}=me(),o=a&&i>.01?1+i*.6:1;t.colorMode(t.RGB),t.background(150,150,150),t.colorMode(t.HSB,360,100,100),t.translate(t.width/2,t.height/2),t.rotate(e);let r=Math.min(t.width,t.height)*.62,s=r/2;t.noStroke(),t.fill(0,0,100),t.circle(0,0,r),t.fill(0,0,0),t.arc(0,0,r,r,t.HALF_PI,t.PI+t.HALF_PI,t.PIE),t.fill(0,0,100),t.circle(0,-s/2,s),t.fill(0,0,0),t.circle(0,s/2,s),t.fill(0,0,0),t.circle(0,-s/2,s/4),t.fill(0,0,100),t.circle(0,s/2,s/4);let l=33e-5*o;n+=l;let c=.84*o;n>c&&(n=c),e+=n*o}}}};console.log("Umbral Vision - Efectos cargados:",Object.keys(dt));var ve=class{constructor(e={}){this.params={},this.time=0,this.elapsed=0,this._resetParams(),e&&this.setParameters(e)}_resetParams(){for(let[e,n]of Object.entries(this.constructor.schema))this.params[e]=n.default}setParameters(e){if(!e)return[];let n=this.constructor.schema,a=[];for(let[i,o]of Object.entries(e)){let r=n[i];if(!r)continue;let s;if(r.type==="boolean")s=!!o;else{if(s=Number(o),!Number.isFinite(s))continue;r.type==="int"&&(s=Math.round(s)),typeof r.min=="number"&&(s=Math.max(r.min,s)),typeof r.max=="number"&&(s=Math.min(r.max,s))}s!==this.params[i]&&(this.params[i]=s,a.push(i))}return a}getParameters(){return{...this.params}}getSchema(){return this.constructor.schema}update(e,n){this.time+=e,this.elapsed+=e}render(e){throw new Error("Effect.render() must be implemented")}onResize(e,n){}initialize(){}dispose(){}};xe(ve,"schema",{});function Ni(t,e,n,a){let i=t.createShader(e);if(t.shaderSource(i,n),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS)){let o=t.getShaderInfoLog(i);throw t.deleteShader(i),new Error(`[${a}] shader compile error:
${o}
${n}`)}return i}var ie=class{constructor(e,n,a,i="program"){this.gl=e,this.name=i,this.disposed=!1;let o=Ni(e,e.VERTEX_SHADER,n,`${i}:vs`),r=Ni(e,e.FRAGMENT_SHADER,a,`${i}:fs`),s=e.createProgram();if(e.attachShader(s,o),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){let l=e.getProgramInfoLog(s);throw e.deleteProgram(s),e.deleteShader(o),e.deleteShader(r),new Error(`[${i}] program link error:
${l}`)}e.deleteShader(o),e.deleteShader(r),this.program=s,this.uniforms=new Map,this._introspect()}_introspect(){let e=this.gl,n=e.getProgramParameter(this.program,e.ACTIVE_UNIFORMS);for(let a=0;a<n;a++){let i=e.getActiveUniform(this.program,a);if(!i)continue;let o=i.name.replace(/\[0\]$/,"");this.uniforms.set(o,{location:e.getUniformLocation(this.program,i.name),type:i.type,size:i.size})}}use(){return this.gl.useProgram(this.program),this}has(e){return this.uniforms.has(e)}location(e){let n=this.uniforms.get(e);return n?n.location:null}set(e,n){let a=this.uniforms.get(e);if(!a||a.location===null)return this;let i=this.gl;switch(a.type){case i.FLOAT:i.uniform1f(a.location,n);break;case i.FLOAT_VEC2:i.uniform2fv(a.location,n);break;case i.FLOAT_VEC3:i.uniform3fv(a.location,n);break;case i.FLOAT_VEC4:i.uniform4fv(a.location,n);break;case i.INT:case i.BOOL:case i.SAMPLER_2D:case i.SAMPLER_CUBE:i.uniform1i(a.location,n);break;case i.INT_VEC2:i.uniform2iv(a.location,n);break;case i.INT_VEC3:i.uniform3iv(a.location,n);break;case i.INT_VEC4:i.uniform4iv(a.location,n);break;case i.FLOAT_MAT3:i.uniformMatrix3fv(a.location,!1,n);break;case i.FLOAT_MAT4:i.uniformMatrix4fv(a.location,!1,n);break;default:break}return this}dispose(){this.disposed||(this.disposed=!0,this.uniforms.clear(),this.program&&(this.gl.deleteProgram(this.program),this.program=null))}};var Oi={rgba8:{internal:"RGBA8",type:"UNSIGNED_BYTE"},rgba16f:{internal:"RGBA16F",type:"HALF_FLOAT"},rgba32f:{internal:"RGBA32F",type:"FLOAT"}};function be(t,e){let n=Oi[e];if(!n)return!1;let a=t[n.internal],i=t[n.type];if(a==null||i==null)return!1;let o=t.createTexture();t.bindTexture(t.TEXTURE_2D,o),t.texImage2D(t.TEXTURE_2D,0,a,1,1,0,t.RGBA,i,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST);let r=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,r),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o,0);let s=t.checkFramebufferStatus(t.FRAMEBUFFER);return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(r),t.deleteTexture(o),s===t.FRAMEBUFFER_COMPLETE}var se=class{constructor(e,n){this.gl=e,this.format=n.format||"rgba16f",this.filterMode=n.filter||"linear",this.needsDepth=!!n.depth,this.width=0,this.height=0,this.texture=null,this.fbo=null,this.depthBuffer=null,this.disposed=!1,this.resize(Math.max(1,n.width|0),Math.max(1,n.height|0))}resize(e,n){if(this.disposed||(e=Math.max(1,e|0),n=Math.max(1,n|0),e===this.width&&n===this.height))return;this.width=e,this.height=n;let a=this.gl;this.texture||(this.texture=a.createTexture()),this.fbo||(this.fbo=a.createFramebuffer());let i=Oi[this.format],o=a[i.internal],r=a[i.type],l=!(this.format==="rgba16f"||this.format==="rgba32f")||!!(a.getExtension("OES_texture_float_linear")||a.getExtension("OES_texture_half_float_linear")),c=this.filterMode==="nearest"||!l?a.NEAREST:a.LINEAR;a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,o,e,n,0,a.RGBA,r,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,this.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,this.texture,0),this.needsDepth&&(this.depthBuffer||(this.depthBuffer=a.createRenderbuffer()),a.bindRenderbuffer(a.RENDERBUFFER,this.depthBuffer),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT24,e,n),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,this.depthBuffer),a.bindRenderbuffer(a.RENDERBUFFER,null)),a.bindFramebuffer(a.FRAMEBUFFER,null)}bind(){let e=this.gl;return e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.viewport(0,0,this.width,this.height),this}dispose(){if(this.disposed)return;this.disposed=!0;let e=this.gl;this.texture&&e.deleteTexture(this.texture),this.fbo&&e.deleteFramebuffer(this.fbo),this.depthBuffer&&e.deleteRenderbuffer(this.depthBuffer),this.texture=null,this.fbo=null,this.depthBuffer=null}};function nt(t){let e=t.createVertexArray(),n=t.createBuffer();return t.bindVertexArray(e),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{vao:e,draw(){t.bindVertexArray(e),t.drawArrays(t.TRIANGLE_STRIP,0,4)},dispose(){t.deleteBuffer(n),t.deleteVertexArray(e)}}}function Di(t){let e=t.createVertexArray(),n=t.createBuffer();return t.bindVertexArray(e),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{vao:e,drawInstanced(a){t.bindVertexArray(e),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,a)},dispose(){t.deleteBuffer(n),t.deleteVertexArray(e)}}}var qn=`#version 300 es
precision highp float;
precision highp int;
`,le=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,at=`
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
`,Ue=`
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
`,zi=`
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
`,Me=`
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
`;var Ui=`
vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
`;var Vi=`${le}
${at}
${Ue}
${zi}
${Me}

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
`,Gi=`#version 300 es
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

${at}
${Ue}
${Me}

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
`,Hi=`${le}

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
`;function cs(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function $n(t,e,n=new Float32Array(16)){for(let a=0;a<4;a++){let i=e[a*4],o=e[a*4+1],r=e[a*4+2],s=e[a*4+3];n[a*4]=t[0]*i+t[4]*o+t[8]*r+t[12]*s,n[a*4+1]=t[1]*i+t[5]*o+t[9]*r+t[13]*s,n[a*4+2]=t[2]*i+t[6]*o+t[10]*r+t[14]*s,n[a*4+3]=t[3]*i+t[7]*o+t[11]*r+t[15]*s}return n}function Wn(t,e,n,a,i=new Float32Array(16)){let o=1/Math.tan(t/2),r=1/(n-a);return i.fill(0),i[0]=o/e,i[5]=o,i[10]=(a+n)*r,i[11]=-1,i[14]=2*a*n*r,i}function Kn(t,e,n,a=new Float32Array(16)){let i=t[0]-e[0],o=t[1]-e[1],r=t[2]-e[2],s=Math.hypot(i,o,r)||1;i/=s,o/=s,r/=s;let l=n[1]*r-n[2]*o,c=n[2]*i-n[0]*r,m=n[0]*o-n[1]*i;s=Math.hypot(l,c,m)||1,l/=s,c/=s,m/=s;let u=o*m-r*c,d=r*l-i*m,h=i*c-o*l;return a[0]=l,a[1]=u,a[2]=i,a[3]=0,a[4]=c,a[5]=d,a[6]=o,a[7]=0,a[8]=m,a[9]=h,a[10]=r,a[11]=0,a[12]=-(l*t[0]+c*t[1]+m*t[2]),a[13]=-(u*t[0]+d*t[1]+h*t[2]),a[14]=-(i*t[0]+o*t[1]+r*t[2]),a[15]=1,a}function ji(t,e=new Float32Array(16)){let n=Math.cos(t),a=Math.sin(t);return e.set(cs()),e[0]=n,e[2]=-a,e[8]=a,e[10]=n,e}function Ce(t){let e=t>>>0;return function(){e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function wt(t,e){return Number.isFinite(Number(t))?Number(t):e}var we=class{constructor(){this.kickPos=0,this.kickVel=0,this.flowPhase=0}update(e,n,a,i,o=1){let r=a.effects?.[i]||{},s=wt(r.kick,1),l=wt(r.mid,1),c=a.kick||{};o>0&&n?.kickTrigger&&(this.kickVel+=wt(n.kickStrength,1)*wt(c.depth,.7)*s*6*o);let m=wt(c.spring,18),u=wt(c.damping,4.5);this.kickVel+=(-m*this.kickPos-u*this.kickVel)*e,this.kickPos+=this.kickVel*e,this.kickPos=Math.max(-1.2,Math.min(1.2,this.kickPos));let d=wt(n?.midFlow,0)*l*o;return this.flowPhase+=e*(.18+d*wt(a.midFlow?.waveSpeed,.8)*1.6),this}};var Ua=Math.PI*2,Va={density:{type:"number",default:.9,min:.1,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.62,min:0,max:2,label:"Amplitud",group:"Movimiento"},complexity:{type:"number",default:.62,min:0,max:1,label:"Complejidad",group:"Forma"},turbulence:{type:"number",default:.55,min:0,max:1.5,label:"Turbulencia",group:"Movimiento"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.68,min:.2,max:4,label:"Glow",group:"Apariencia"},particleSize:{type:"number",default:1,min:.4,max:3,label:"Tama\xF1o",group:"Forma"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.98,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},sc=Object.freeze(["membrane","torus","ribbon","smoke","swarm","vortex"]),us=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function ms(t,e,n=1){let a=e*e,i=new Float32Array(a*4),o=new Float32Array(a*4),r=new Float32Array(a*4),s=Ce(n|0||1),l=t|0;for(let c=0;c<e;c++)for(let m=0;m<e;m++){let u=(c*e+m)*4,d=(m+.5+c*.61803398875)%e/e,h=(c+.5)/e*2-1,f=d*Ua,y=s(),g=s(),b=s(),w,p,x;if(l===1){let A=h*Math.PI,E=1.05+.1*Math.sin(f*3),M=.42,F=E+M*Math.cos(A+Math.sin(f*2)*.18);w=Math.cos(f)*F,p=M*Math.sin(A)+.08*Math.sin(f*4),x=Math.sin(f)*F}else if(l===2){let A=h*1.25,E=f+A,M=1.22+.16*Math.cos(h*Math.PI*2.2);w=Math.cos(E)*M,p=h*1.65+.16*Math.sin(f*2+h*2.4),x=Math.sin(E)*M}else if(l===3){let E=1.08+(Math.sin(f*3+h*5)*.24+Math.sin(f*7-h*2.2)*.12)+.2*Math.cos(h*Math.PI*1.4);w=Math.cos(f)*E+.16*Math.sin(h*8+f*2),p=h*1.75+.22*Math.sin(f*4+h*3),x=Math.sin(f)*E+.12*Math.cos(h*7-f*1.6)}else if(l===4){let A=Math.floor(d*3),E=f*3+h*.9+A*2.1,M=.92+.34*Math.cos(h*Math.PI*2)+A*.1;w=Math.cos(E)*M+.24*Math.sin(A*2.1+h*3),p=h*1.35+.34*Math.sin(d*Ua*5+A)+(A-1)*.35,x=Math.sin(E)*M+.24*Math.cos(A*1.7-h*2.4)}else if(l===5){let E=Math.floor(d*9),M=d*9-E,F=h*.5+.5,R=E*(Ua/9)+F*6.4+(M-.5)*.26,_=.22+F*1.32+(M-.5)*.08+Math.sin(F*12+E)*.025;w=Math.cos(R)*_,p=h*.045+Math.sin(R*2)*.018,x=Math.sin(R)*_}else{let A=Math.sin(f*3+h*2.2)*.2+Math.sin(f*5-h*1.7)*.07,E=1.28+.3*Math.cos(h*Math.PI*.92)+A;w=Math.cos(f)*E+.1*Math.sin(f*4+h*3),p=h*1.95+.2*Math.sin(f*2+h*3.4),x=Math.sin(f)*E}i[u]=w,i[u+1]=p,i[u+2]=x,i[u+3]=(d+h*.08+1)%1;let S=.035;r[u]=w+(s()-.5)*S,r[u+1]=p+(s()-.5)*S,r[u+2]=x+(s()-.5)*S,r[u+3]=s()*.7,o[u]=(y-.5)*.08,o[u+1]=(g-.5)*.08,o[u+2]=(b-.5)*.08,o[u+3]=y}return{home:i,pos:r,vel:o}}var fn=class extends ve{constructor(e,n={}){if(super(n),this.renderer=e,this.particleSize=e.quality.particleSize,this.particleCount=this.particleSize*this.particleSize,this.gl=e.gl,this.sceneFormat=be(this.gl,"rgba16f")?"rgba16f":"rgba8",this.simFormat=be(this.gl,"rgba32f")?"rgba32f":be(this.gl,"rgba16f")?"rgba16f":null,this.programs=[],this.state=null,this.homeTexture=null,this.sceneTarget=null,this.sprite=null,this.fullscreen=null,this.viewProj=new Float32Array(16),this.eye=[0,0,4.8],this.lightPos=[2.2,1.8,2.4],this.lastAudio=null,this.motion=new we,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickImpulse:0},!this.simFormat)throw new Error("WebGL 2 sin soporte de render a texturas float (se requiere EXT_color_buffer_float)");this._initialize()}_initialize(){let e=this.gl;this.updateProgram=new ie(e,`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,Vi,"fluid:update"),this.renderProgram=new ie(e,Gi,Hi,"fluid:render"),this.programs.push(this.updateProgram,this.renderProgram),this.sprite=Di(e),this.fullscreen=nt(e),this.sceneTarget=new se(e,{width:this.renderer.width,height:this.renderer.height,format:this.sceneFormat,filter:"linear"}),this._createHomeAndState()}_createHomeAndState(){let e=this.gl,n=this.particleSize,a=ms(this.params.variant|0,n,this.params.seed|0||1);this.homeTexture=this._createTexture(n,a.home);let i=this._createTexture(n,a.pos),o=this._createTexture(n,a.vel),r=this._createTexture(n,null),s=this._createTexture(n,null),l=e.createFramebuffer();this.state={fbo:l,posA:i,velA:o,posB:r,velB:s,read:"a"},e.bindFramebuffer(e.FRAMEBUFFER,l),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),e.bindFramebuffer(e.FRAMEBUFFER,null)}_createTexture(e,n){let a=this.gl,i=a.createTexture(),o=a.FLOAT;return a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(a.TEXTURE_2D,0,this.simFormat==="rgba32f"?a.RGBA32F:a.RGBA16F,e,e,0,a.RGBA,o,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),i}initialize(){}setParameters(e){let n=super.setParameters(e);return(n.includes("seed")||n.includes("variant"))&&this.state&&this._rebuildState(),n}_rebuildState(){this._destroyState(),this._createHomeAndState()}_destroyState(){let e=this.gl;this.state&&(e.deleteTexture(this.state.posA),e.deleteTexture(this.state.posB),e.deleteTexture(this.state.velA),e.deleteTexture(this.state.velB),e.deleteFramebuffer(this.state.fbo),this.state=null),this.homeTexture&&(e.deleteTexture(this.homeTexture),this.homeTexture=null)}update(e,n=us){super.update(e,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,o=te(),r=o.effects?.fluidFields||{},s=this.motion.update(e,n,o,"fluidFields",i),l=(n.bassBody||0)*i*Number(r.body??1),c=(n.midFlow||0)*i*Number(r.mid??1),m=(n.highShimmer||0)*i*Number(r.high??1),u=(n.rms||0)*i,d=s.kickPos*Number(r.kick??1),h=n.kickTrigger?(n.kickStrength||1)*Number(r.kick??1):0;this.signals={body:l,mid:c,high:m,rms:u,kickPos:d,kickImpulse:h},this._stepSimulation(Math.min(.033,Math.max(0,e)),n);let f=this.time,y=this.renderer.pointer||{x:0,y:0},g=d*Number(o.kick?.cameraDolly??.03)*8,b=l*Number(o.bassBody?.scale??.05)*2;if((a.variant|0)===5){let S=3.2-g*.6-b*.3,A=f*.22+y.x*.3;this.eye=[Math.sin(A)*S*.2,3.4+Math.sin(f*.07)*.18+y.y*.4,Math.cos(A)*S*.2]}else{let S=4.9-g-b+Math.sin(f*.09)*.35,A=f*.11+s.flowPhase*.12+y.x*.22;this.eye=[Math.sin(A)*S,Math.sin(f*.07)*1.15+y.y*.9+d*.3,Math.cos(A)*S]}let w=(a.variant|0)===5?[0,0,-1]:[0,1,0],p=Kn(this.eye,[0,0,0],w),x=Wn(55*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,40);$n(x,p,this.viewProj),this.lightPos=[Math.sin(f*.23)*2.6,1.7+Math.cos(f*.17)*.9,Math.cos(f*.23)*2.8]}_stepSimulation(e,n){let a=this.gl,i=this.state,o=this.params,r=this.signals,s=i.read==="a"?i.posA:i.posB,l=i.read==="a"?i.velA:i.velB,c=i.read==="a"?i.posB:i.posA,m=i.read==="a"?i.velB:i.velA;a.bindFramebuffer(a.FRAMEBUFFER,i.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,c,0),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT1,a.TEXTURE_2D,m,0),a.viewport(0,0,this.particleSize,this.particleSize),a.disable(a.BLEND),a.disable(a.DEPTH_TEST);let u=(o.variant|0)===5;this.updateProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uTime",this.time).set("uDt",e).set("uSpeed",o.speed*(u?.55:1)).set("uAmplitude",o.amplitude*(u?.22:1)).set("uComplexity",o.complexity).set("uTurbulence",o.turbulence*(u?.18:1)).set("uVortex",u?1:0).set("uAudioBass",r.body).set("uAudioMid",r.mid).set("uAudioHigh",r.high).set("uAudioRms",r.rms).set("uKick",r.kickPos).set("uKickImpulse",r.kickImpulse).set("uAudioAmount",1),this._bindTexture(s,0),this._bindTexture(l,1),this._bindTexture(this.homeTexture,2),this.fullscreen.draw(),a.bindFramebuffer(a.FRAMEBUFFER,null),i.read=i.read==="a"?"b":"a"}_bindTexture(e,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,e)}render(e){let n=this.gl,a=this.params,i=this.state,o=this.signals,r=i.read==="a"?i.posA:i.posB,s=i.read==="a"?i.velA:i.velB;this.sceneTarget.bind(),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ONE),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE);let l=Math.max(1,Math.floor(this.particleCount*a.density)),c=[this.sceneTarget.width,this.sceneTarget.height];this.renderProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uViewProj",this.viewProj).set("uResolution",c).set("uTime",this.time).set("uPointSize",a.particleSize*((a.variant|0)===5?.5:1.95)).set("uOpacity",(a.variant|0)===5?.6:.62).set("uGlow",a.glow*((a.variant|0)===5?1.4:1)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uStretch",e.quality.trailLength*((a.variant|0)===5?.25:1)).set("uLightPos",this.lightPos).set("uLightPower",1.35+o.rms*.8).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uVortex",(a.variant|0)===5?1:0).set("uAudioAmount",1),this._bindTexture(r,0),this._bindTexture(s,1),this._bindTexture(this.homeTexture,2),this.sprite.drawInstanced(l),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null)}setAudioFeatures(e){this.lastAudio=e}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.3,bloomKnee:.26,exposure:e.exposure,vignette:.55,grain:.028,aberration:.014,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){for(let e of this.programs)e.dispose();this.programs=[],this.sprite&&this.sprite.dispose(),this.fullscreen&&this.fullscreen.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this._destroyState(),this.sprite=null,this.fullscreen=null,this.sceneTarget=null}};xe(fn,"schema",Va);var Yn=class{constructor(e,n){this.gl=e,this.vao=e.createVertexArray(),this.buffers=[],this.vertexCount=n.positions.length/3,this.indexCount=n.indices.length,e.bindVertexArray(this.vao),this.positionBuffer=this._buffer(e.ARRAY_BUFFER,n.positions,3),this.normalBuffer=this._buffer(e.ARRAY_BUFFER,n.normals,3,1),this.uvBuffer=this._buffer(e.ARRAY_BUFFER,n.uvs,2,2),this.indexBuffer=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n.indices,e.STATIC_DRAW),this.buffers.push(this.indexBuffer),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)}_buffer(e,n,a,i=0){let o=this.gl,r=o.createBuffer();return o.bindBuffer(e,r),o.bufferData(e,n,o.STATIC_DRAW),o.enableVertexAttribArray(i),o.vertexAttribPointer(i,a,o.FLOAT,!1,0,0),this.buffers.push(r),r}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawElements(e.TRIANGLES,this.indexCount,e.UNSIGNED_INT,0),e.bindVertexArray(null)}dispose(){let e=this.gl;for(let n of this.buffers)e.deleteBuffer(n);this.buffers=[],e.deleteVertexArray(this.vao),this.vao=null}};var qi=`#version 300 es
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

${Ue}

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
`,$i=`${le}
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

${Ue}
${Me}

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
`;var We=Math.PI*2;function Ga(t,e,n){let a=Math.max(24,t.segmentsU??240),i=Math.max(8,t.segmentsV??56),o=t.twist??0,r=t.seed??1,l=Ce(r)()*We,c=a*i,m=new Float32Array(c*3),u=new Float32Array(c*3),d=new Float32Array(c*2),h=new Uint32Array(a*i*6),f=.001,y=[0,1,0];for(let b=0;b<i;b++){let w=b/i,p=w*We;for(let x=0;x<a;x++){let S=x/a,A=(b*a+x)*3,E=(b*a+x)*2,M=e(S),F=e(S+f),R=F[0]-M[0],_=F[1]-M[1],z=F[2]-M[2],q=Math.hypot(R,_,z)||1;R/=q,_/=q,z/=q;let G=_*y[2]-z*y[1],V=z*y[0]-R*y[2],ne=R*y[1]-_*y[0],X=Math.hypot(G,V,ne);X<1e-4&&(G=_*0-z*1,V=z*1-R*0,ne=R*0-_*1,X=Math.hypot(G,V,ne)||1),G/=X,V/=X,ne/=X;let B=_*ne-z*V,D=z*G-R*ne,W=R*V-_*G,K=p+o*S*We,Q=Math.cos(K),ce=Math.sin(K),Te=n(S,p,l),Le=G*Q+B*ce,Fe=V*Q+D*ce,ae=ne*Q+W*ce;m[A]=M[0]+Le*Te,m[A+1]=M[1]+Fe*Te,m[A+2]=M[2]+ae*Te,u[A]=Le,u[A+1]=Fe,u[A+2]=ae,d[E]=S,d[E+1]=w}}let g=0;for(let b=0;b<i;b++){let w=(b+1)%i;for(let p=0;p<a;p++){let x=(p+1)%a,S=b*a+p,A=b*a+x,E=w*a+p,M=w*a+x;h[g++]=S,h[g++]=E,h[g++]=A,h[g++]=A,h[g++]=E,h[g++]=M}}return{positions:m,normals:u,uvs:d,indices:h}}function ds(t){let e=Math.max(24,t.segmentsU??240),n=Math.max(12,t.segmentsV??56),a=t.scale??.95,i=t.seed??1,o=Ce(i)()*We,r=e*n,s=new Float32Array(r*3),l=new Float32Array(r*3),c=new Float32Array(r*2),m=new Uint32Array(e*(n-1)*6);for(let d=0;d<n;d++){let h=d/(n-1),f=h*Math.PI,y=Math.sin(f),g=Math.cos(f);for(let b=0;b<e;b++){let w=b/e,p=w*We,x=1+.16*Math.sin(p*3+o)*Math.sin(f*2)+.1*Math.sin(p*5-f*3+o*.7)+.06*Math.sin(p*8+f*4),S=a*.9*x,A=(d*e+b)*3,E=(d*e+b)*2,M=y*Math.cos(p),F=g,R=y*Math.sin(p);s[A]=M*S,s[A+1]=F*S,s[A+2]=R*S,l[A]=M,l[A+1]=F,l[A+2]=R,c[E]=w,c[E+1]=h}}let u=0;for(let d=0;d<n-1;d++)for(let h=0;h<e;h++){let f=(h+1)%e,y=d*e+h,g=d*e+f,b=(d+1)*e+h,w=(d+1)*e+f;m[u++]=y,m[u++]=b,m[u++]=g,m[u++]=g,m[u++]=b,m[u++]=w}return{positions:s,normals:l,uvs:c,indices:m}}function Wi(t={}){let e=t.variant|0,n=t.scale??.95,a=t.tube??.24;return e===1?ds(t):e===2?Ga(t,i=>{let o=i*We;return[(Math.sin(2*o)+.8*Math.sin(5*o))*n*.72,(Math.cos(3*o)+.5*Math.cos(7*o))*n*.72,Math.sin(4*o)*n*.9]},(i,o,r)=>{let s=i*We;return a*1.15*(1+.3*Math.sin(s*9+r)+.18*Math.sin(s*17-o*3))}):e===3?Ga(t,i=>{let o=i*We;return[Math.sin(o)*n*1.1,(Math.cos(o)*.45+.25*Math.sin(4*o))*n,Math.cos(2*o)*n*.9]},(i,o,r)=>{let s=i*We,l=.5+.5*Math.sin(s*24+r);return a*(.72+.42*l+.12*Math.sin(o*4+r))}):Ga(t,i=>{let o=i*We;return[(Math.sin(o)+2*Math.sin(2*o))*n,(Math.cos(o)-2*Math.cos(2*o))*n,-Math.sin(3*o)*n]},(i,o,r)=>{let s=i*We;return a*(1+.22*Math.sin(s*3+o*2+r)+.1*Math.sin(s*5-o*3+r*.7))})}var Ha={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.26,min:0,max:.9,label:"Deformaci\xF3n",group:"Forma"},frequency:{type:"number",default:1.35,min:.3,max:4,label:"Frecuencia",group:"Forma"},twist:{type:"number",default:0,min:0,max:1,label:"Torsi\xF3n",group:"Forma"},hue:{type:"number",default:.53,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.95,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},opacity:{type:"number",default:.85,min:.05,max:1,label:"Opacidad",group:"Apariencia"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:3,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Xn=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,bassBody:0,midFlow:0,highShimmer:0,kick:0,kickTrigger:!1,kickStrength:0}),Ki={lite:{u:170,v:42},high:{u:260,v:60},ultra:{u:360,v:84}},hn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl,this.sceneFormat=be(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new se(this.gl,{width:e.width,height:e.height,format:this.sceneFormat}),this.program=new ie(this.gl,qi,$i,"organic:render"),this.mesh=null,this.model=new Float32Array(16),this.viewProj=new Float32Array(16),this.eye=[0,1.5,7],this.lastAudio=Xn,this.motion=new we,this._buildMesh()}_buildMesh(){let e=Ki[this.renderer.quality.name]||Ki.high,n=Wi({segmentsU:e.u,segmentsV:e.v,tube:.26,scale:.95,twist:this.params.twist,seed:this.params.seed|0,variant:this.params.variant|0});this.mesh&&this.mesh.dispose(),this.mesh=new Yn(this.gl,n),this.vertexCount=this.mesh.vertexCount,this.triangleCount=this.mesh.indexCount/3}setParameters(e){let n=super.setParameters(e);return this.mesh&&(n.includes("seed")||n.includes("twist")||n.includes("variant"))&&this._buildMesh(),n}setAudioFeatures(e){this.lastAudio=e||Xn}update(e,n=Xn){super.update(e,n),this.lastAudio=n;let a=this.params,i=this.time,o=te(),r=a.audio>0&&n.enabled?a.audio:0,s=o.effects?.organicStructures||{},l=(n.bassBody||0)*r*Number(s.body??1),c=this.motion.update(e,n,o,"organicStructures",r),m=c.kickPos*Number(s.kick??1),u=this.renderer.pointer||{x:0,y:0},d=m*Number(o.kick?.cameraDolly??.03)*8,h=l*Number(o.bassBody?.scale??.05)*2,f=7.1+Math.sin(i*.085)*.45-d-h,y=i*.09*a.speed+c.flowPhase*.12+u.x*.2;this.eye=[Math.sin(y)*f,1.35+Math.sin(i*.07)*1.1-u.y*.8,Math.cos(y)*f];let g=Kn(this.eye,[0,0,0],[0,1,0]),b=Wn(52*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,60);$n(b,g,this.viewProj);let w=i*.055*a.speed+c.flowPhase*.1+(a.seed|0)*.01;ji(w,this.model)}render(){let e=this.gl,n=this.params,a=this.lastAudio||Xn,i=n.audio>0&&a.enabled?n.audio:0,o=te(),r=o.effects?.organicStructures||{},s=this.motion,l=(a.bassBody||0)*i*Number(r.body??1),c=(a.midFlow||0)*i*Number(r.mid??1),m=s.kickPos*Number(r.kick??1);this.sceneTarget.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.SRC_ALPHA,e.ONE),this.program.use().set("uViewProj",this.viewProj).set("uModel",this.model).set("uTime",this.time).set("uAmplitude",n.amplitude).set("uFrequency",n.frequency).set("uSeed",(n.seed|0)%997).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uOpacity",n.opacity).set("uCamPos",this.eye).set("uKick",m*i).set("uBody",l).set("uMidFlow",c).set("uHighShimmer",(a.highShimmer||0)*i*Number(r.high??1)*Number(o.highShimmer?.porosity??1)).set("uFlowPhase",s.flowPhase).set("uWaveAmp",Number(o.midFlow?.waveAmp??.12)).set("uTwist",Number(o.midFlow?.twist??.22)*Math.sin(s.flowPhase*.35)).set("uMicroDisplace",Number(o.highShimmer?.microDisplace??.012)).set("uScale",1+m*i*.12+l*Number(o.bassBody?.scale??.05)),this.mesh.draw(),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.3,bloomKnee:.24,exposure:e.exposure,vignette:.5,grain:.022,aberration:.012,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.mesh&&this.mesh.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.mesh=null,this.sceneTarget=null}};xe(hn,"schema",Ha);var Ie=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Yi=`${le}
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
`,Xi=`${le}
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
`,Qi=`${le}
${at}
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
`,Ji=`${le}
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
`,Zi=`${le}
in vec2 vUv;
uniform sampler2D uSource;
out vec4 outColor;
void main() {
  outColor = texture(uSource, vUv);
}
`,eo=`${le}
${at}
${Ui}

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
`;var to=Ie,no=`${le}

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

${Me}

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
`;var $a={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},power:{type:"number",default:7.6,min:3,max:12,label:"Potencia",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.5,label:"Warp",group:"Forma"},detail:{type:"number",default:.55,min:0,max:1,label:"Detalle",group:"Forma"},hue:{type:"number",default:.58,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.85,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.58,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.88,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:5,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},ja=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function qa(t){let e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]}function ao(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}var pn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl,this.sceneFormat=be(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new se(this.gl,{width:e.width,height:e.height,format:this.sceneFormat}),this.quad=nt(this.gl),this.program=new ie(this.gl,to,no,"math:raymarch"),this.lastAudio=ja,this.motion=new we,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this.camera={pos:[0,0,3.4],right:[1,0,0],up:[0,1,0],forward:[0,0,-1]}}setAudioFeatures(e){this.lastAudio=e||ja}update(e,n=ja){super.update(e,n),this.lastAudio=n;let a=this.params,i=this.time,o=this.renderer.pointer||{x:0,y:0},r=a.audio>0&&n.enabled?a.audio:0,s=te(),l=s.effects?.mathematicalForms||{},c=this.motion.update(e,n,s,"mathematicalForms",r),m=(n.bassBody||0)*r*Number(l.body??1),u=(n.midFlow||0)*r*Number(l.mid??1),d=(n.highShimmer||0)*r*Number(l.high??1),h=(n.rms||0)*r,f=c.kickPos*Number(l.kick??1);this.signals={body:m,mid:u,high:d,rms:h,kickPos:f,kickFlash:n.kickFlash||0};let g=3.35-f*Number(s.kick?.cameraDolly??.03)*8-m*.5+Math.sin(i*.1)*.16,b=i*.12*a.speed+c.flowPhase*.16+o.x*.25+(a.seed|0)*.013,w=Math.sin(i*.09)*1.6+o.y*.9+u*.4,p=[Math.cos(b)*g,w,Math.sin(b)*g],x=qa([-p[0],-p[1]*.55,-p[2]]),S=qa(ao(x,[0,1,0])),A=qa(ao(S,x)),E=u*.42+(n.kickFlash||0)*.12,M=Math.cos(E),F=Math.sin(E),R=[S[0]*M+A[0]*F,S[1]*M+A[1]*F,S[2]*M+A[2]*F],_=[A[0]*M-S[0]*F,A[1]*M-S[1]*F,A[2]*M-S[2]*F];this.camera={pos:p,right:R,up:_,forward:x}}getDetail(){let n=this.renderer.quality.name==="lite"?-16:0,a=Math.round(56+this.params.detail*64)+n,i=4+Math.round(this.params.detail*2);return{steps:Math.max(32,Math.min(120,a)),iterations:Math.max(3,Math.min(6,i))}}render(){let e=this.gl,n=this.params,a=this.signals,i=this.getDetail();this.sceneTarget.bind(),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let o=this.camera;this.program.use().set("uResolution",[this.sceneTarget.width,this.sceneTarget.height]).set("uTime",this.time).set("uSpeed",n.speed).set("uPower",n.power).set("uWarp",n.warp).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3*.01).set("uVariant",n.variant|0).set("uSteps",i.steps).set("uIterations",i.iterations).set("uCamPos",o.pos).set("uCamRight",o.right).set("uCamUp",o.up).set("uCamForward",o.forward).set("uTanHalfFov",Math.tan(48*Math.PI/360)).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.42,bloomKnee:.25,exposure:e.exposure,vignette:.55,grain:.02,aberration:.016,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};xe(pn,"schema",$a);var io=Ie,oo=`${le}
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

${at}
${Ue}
${Me}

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

  if (uVariant == 4) {
    // Datamosh: bandas horizontales con bloques desplazados, algunos tramos
    // brillantes y scanlines. El negro entre bandas es parte del look.
    vec2 grid = vec2(52.0, 26.0);
    vec2 cell = floor(vUv * grid);
    float tick = floor(t * (2.0 + uAudioMid * a * 5.0));
    float rowSeed = hash11(cell.y * 17.0 + tick * 3.1 + uSeed);
    float blockRand = hash12(cell + vec2(tick * 0.7, tick * 1.3));
    float rowActive = step(0.45, rowSeed);
    float band = step(0.2, hash11(cell.y * 5.3 + floor(t * 0.4)));
    float gate = rowActive * band;

    float shift = (rowSeed - 0.5) * (0.2 + uWarp * 0.25 + uKick * a * 0.3) * rowActive;
    vec2 sampleUv = vec2(clamp(vUv.x + shift, 0.0, 1.0), vUv.y);
    sampleUv.y += (blockRand - 0.5) * 0.012;
    // Muestreo pixelado: conserva los bordes duros del datamosh.
    vec2 texel = 1.0 / uResolution;
    vec2 snappedUv = (floor(sampleUv / texel) + 0.5) * texel;
    vec3 prev = texture(uPrev, snappedUv).rgb;

    float chunk = step(0.35, hash11(floor(cell.x * 0.34) + rowSeed * 9.0));
    float holes = step(0.12, hash11(cell.x * 3.1 + cell.y * 7.7 + tick));
    float pixel = hash12(floor(vUv * uResolution * 0.35) + tick * 2.3);
    float blocks = step(0.45, blockRand) * chunk * holes * gate * (0.6 + 0.4 * pixel);
    float bright = step(0.8, blockRand) * holes * gate * (0.7 + 0.3 * pixel);
    float streak = step(0.6, hash11(cell.y * 3.7 + tick))
      * step(0.55, hash11(cell.x * 7.3 + tick * 1.9)) * gate;
    float scan = smoothstep(0.72, 1.0, 0.5 + 0.5 * sin(vUv.y * uResolution.y * 0.9 + t * 22.0)) * 0.08;
    float emit = blocks * (0.45 + blockRand * 0.55) + bright * 0.75 + streak * 0.35 + scan;

    vec3 base = fluidColor(fract(uHue + rowSeed * 0.1), uSaturation * 0.8);
    vec3 color = mix(vec3(1.0), base, 0.4);
    vec3 emission = color * emit * uGlow;
    emission *= 0.75 + uKick * a * 1.5 + uAudioHigh * a * 0.6;

    float datamoshDecay = clamp(uDecay - 0.26, 0.4, 0.72);
    vec3 col = prev * datamoshDecay + emission;
    col = col / (1.0 + col * 0.9);
    col = pow(max(col, 0.0), vec3(1.1)) * 1.3;
    outColor = vec4(min(col, vec3(2.2)), 1.0);
    return;
  }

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
`;var Ka={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},decay:{type:"number",default:.93,min:.7,max:.998,label:"Persistencia",group:"Forma"},zoom:{type:"number",default:.55,min:0,max:1,label:"Zoom",group:"Forma"},rotation:{type:"number",default:.45,min:-1,max:1,label:"Rotaci\xF3n",group:"Forma"},warp:{type:"number",default:.55,min:0,max:1.5,label:"Distorsi\xF3n",group:"Forma"},density:{type:"number",default:.3,min:.05,max:1.5,label:"Densidad",group:"Forma"},hue:{type:"number",default:.62,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.85,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.7,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:9,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Wa=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),gn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=be(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.targets=[new se(this.gl,{width:e.width,height:e.height,format:a}),new se(this.gl,{width:e.width,height:e.height,format:a})],this.index=0,this.quad=nt(this.gl),this.program=new ie(this.gl,io,oo,"temporal:feedback"),this.lastAudio=Wa,this.motion=new we,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this._clearTargets()}_clearTargets(){let e=this.gl;for(let n of this.targets)n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null)}setAudioFeatures(e){this.lastAudio=e||Wa}update(e,n=Wa){super.update(e,n),this.lastAudio=n,this.dt=e;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,o=te(),r=o.effects?.temporalVeil||{},s=this.motion.update(e,n,o,"temporalVeil",i);this.signals={body:(n.bassBody||0)*i*Number(r.body??1),mid:(n.midFlow||0)*i*Number(r.mid??1),high:(n.highShimmer||0)*i*Number(r.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(r.kick??1),kickFlash:(n.kickFlash||0)*Number(r.kick??1)}}render(){let e=this.gl,n=this.params,a=this.signals,i=this.targets[this.index],o=this.targets[1-this.index];o.bind(),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uPrev",0).set("uResolution",[o.width,o.height]).set("uTime",this.time).set("uDt",Math.min(.05,this.dt||1/60)).set("uDecay",n.decay).set("uZoom",n.zoom*n.speed*(1+a.body*.7+a.kickPos*.5)).set("uRotation",n.rotation*n.speed*(1+a.mid*.7+a.kickFlash*.2)).set("uWarp",n.warp).set("uDensity",n.density*(1+a.body*.4+a.kickPos*.3)).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3).set("uVariant",n.variant|0).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i.texture),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null),this.index=1-this.index}getSceneTarget(){return this.targets[this.index]}getPostParams(){let e=this.params,n=(e.variant|0)===4;return{bloomStrength:e.bloom,bloomThreshold:n?.72:.34,bloomKnee:n?.18:.24,exposure:e.exposure,vignette:n?.5:.62,grain:n?.055:.018,aberration:n?.02:.008,time:this.time}}onResize(e,n){for(let a of this.targets)a.resize(e,n);this._clearTargets()}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose();for(let e of this.targets)e.dispose();this.program=null,this.quad=null,this.targets=[]}};xe(gn,"schema",Ka);var ro=`${qn}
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
`,so=`${le}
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

${Me}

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
`;var lo=Object.freeze(["flower","geometry","mandala"]),it=Math.PI*2;function co(t){return Math.max(36,Math.min(220,Math.round(t*240)))}function fs(){let t=[],e=[];return{line(n,a,i,o,r=.5){t.push(n,a,i,o),e.push(r)},circle(n,a,i,o=.5,r=co(i)){let s=Math.max(3,r|0);for(let l=0;l<s;l++){let c=l/s*it,m=(l+1)/s*it;this.line(n+Math.cos(c)*i,a+Math.sin(c)*i,n+Math.cos(m)*i,a+Math.sin(m)*i,o)}},polygon(n,a,i,o,r,s=.5){let l=Math.max(3,o|0),c=[];for(let m=0;m<l;m++){let u=m/l*it+r;c.push([n+Math.cos(u)*i,a+Math.sin(u)*i])}for(let m=0;m<c.length;m++){let u=c[m],d=c[(m+1)%c.length];this.line(u[0],u[1],d[0],d[1],s)}return c},result(){let n=e.length,a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=n<=1?0:i/(n-1);return{positions:new Float32Array(t),params:new Float32Array(e),orders:a,count:t.length/2,lineCount:n}}}}function hs(t,{layers:e,points:n,radius:a,phase:i}){t.circle(0,0,a,.12,192);for(let o=0;o<e;o++){let r=a*(.3+o*.16),s=i*.12+o*.11;for(let l=0;l<n;l++){let c=s+l/n*it;t.circle(Math.cos(c)*r,Math.sin(c)*r,r,.24+o*.035,co(r))}}for(let o=0;o<n;o++){let r=i+o/n*it;t.line(0,0,Math.cos(r)*a,Math.sin(r)*a,.72)}for(let o=0;o<n;o++){let r=i+o/n*it;t.circle(Math.cos(r)*a,Math.sin(r)*a,a*.075,.82,36)}}function ps(t,{layers:e,points:n,radius:a,phase:i}){let o=Math.max(3,n),r=Math.max(3,Math.min(6,e+1)),s=[];for(let m=0;m<r;m++){let u=a*(.16+m/(r-1)*.84),d=i+m*(it/o)*.18;s.push(t.polygon(0,0,u,o,d,.15+m*.03))}s.forEach((m,u)=>{for(let d=0;d<m.length;d++)for(let h=d+1;h<m.length;h++)(u===s.length-1||(h-d)%2===1)&&t.line(m[d][0],m[d][1],m[h][0],m[h][1],.48+u*.045)});for(let m=1;m<s.length;m++){let u=s[m-1],d=s[m];for(let h=0;h<u.length;h++){let f=u[h];for(let y of[-1,0,1]){let g=d[(h+y+d.length)%d.length];t.line(f[0],f[1],g[0],g[1],.58+m*.04)}}}let l=s[s.length-1]||[],c=Math.max(2,Math.floor(o/2));for(let m=0;m<l.length;m++){let u=l[m],d=l[(m+c)%l.length];t.line(0,0,u[0],u[1],.7),t.line(u[0],u[1],d[0],d[1],.62)}t.circle(0,0,a*1.015,.1,192)}function gs(t,{layers:e,points:n,radius:a,phase:i}){let o=Math.max(4,n),r=[];for(let l=0;l<e;l++){let c=a*(.24+l*.17),m=i+l*(it/o)*.34;r.push(t.polygon(0,0,c,o,m,.14+l*.03))}for(let l=1;l<r.length;l++){let c=r[l-1],m=r[l],u=Math.min(c.length,m.length);for(let d=0;d<u;d++)t.line(c[d][0],c[d][1],m[d][0],m[d][1],.52+l*.04)}let s=r[r.length-1]||[];for(let l=0;l<s.length;l++)t.line(0,0,s[l][0],s[l][1],.68);for(let l=0;l<s.length;l++){let c=i+l/o*it+(o%2?0:Math.PI/o);t.circle(Math.cos(c)*a,Math.sin(c)*a,a*.09,.82,40)}t.circle(0,0,a,.1,160)}function uo(t={}){let e=Math.max(0,Math.min(lo.length-1,t.pattern|0)),n=Math.max(1,Math.min(6,t.layers|0||3)),a=Math.max(4,Math.min(32,t.points|0||12)),i=Math.max(.2,Number(t.radius)||1),r=((t.seed|0||1)>>>0)%1e3/1e3*it,s=fs();return e===0?hs(s,{layers:n,points:a,radius:i,phase:r}):e===1?ps(s,{layers:n,points:a,radius:i,phase:r}):gs(s,{layers:n,points:a,radius:i,phase:r}),s.result()}var Ya={pattern:{type:"int",default:1,min:0,max:2,label:"Patr\xF3n (flor \xB7 ret\xEDcula \xB7 m\xE1ndala)",group:"Forma"},layers:{type:"int",default:4,min:1,max:6,label:"Capas",group:"Forma"},points:{type:"int",default:6,min:4,max:32,label:"Puntos",group:"Forma"},density:{type:"number",default:.92,min:.2,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},complexity:{type:"number",default:.55,min:0,max:1,label:"Complejidad",group:"Movimiento"},lineWidth:{type:"number",default:1.45,min:.4,max:3,label:"Grosor",group:"Apariencia"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.55,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.25,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.92,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:5,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}};var bs=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),bn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=be(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new se(this.gl,{width:e.width,height:e.height,format:a}),this.program=new ie(this.gl,ro,so,"lineLattice:render"),this.motion=new we,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0},this.rotation=0,this.layerTwist=0,this.reveal=0,this.lineCount=0,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this._buildGeometry(),this.ready=!0}_buildGeometry(){let e=this.gl,n=this.params,a=uo({pattern:n.pattern,layers:n.layers,points:n.points,seed:n.seed});this.lineCount=a.lineCount;let i=new Float32Array(a.lineCount*6);for(let r=0;r<a.lineCount;r++){let s=r*6;i[s]=a.positions[r*4],i[s+1]=a.positions[r*4+1],i[s+2]=a.positions[r*4+2],i[s+3]=a.positions[r*4+3],i[s+4]=a.params[r],i[s+5]=a.orders[r]}this.vao||(this.vao=e.createVertexArray()),e.bindVertexArray(this.vao),this.cornerBuffer||(this.cornerBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.vertexAttribDivisor(0,0),this.instanceBuffer||(this.instanceBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuffer),e.bufferData(e.ARRAY_BUFFER,i,e.DYNAMIC_DRAW);let o=24;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,o,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,o,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,o,16),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,1,e.FLOAT,!1,o,20),e.vertexAttribDivisor(4,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}setParameters(e){let n=super.setParameters(e);return this.ready&&(n.includes("pattern")||n.includes("layers")||n.includes("points")||n.includes("seed"))&&this._buildGeometry(),n}setAudioFeatures(e){this.lastAudio=e}update(e,n=bs){super.update(e,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,o=te(),r=o.effects?.lineLattice||{},s=this.motion.update(e,n,o,"lineLattice",i);this.signals={body:(n.bassBody||0)*i*Number(r.body??1),mid:(n.midFlow||0)*i*Number(r.mid??1),high:(n.highShimmer||0)*i*Number(r.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(r.kick??1)};let l=this.signals;this.rotation=this.time*.045*a.speed+l.mid*.28+l.kickPos*.035,this.layerTwist=Math.sin(this.time*.11)*.035*(.35+a.complexity)+l.mid*.09*(.4+a.complexity),this.reveal=Math.min(1,this.time/1.4)}render(){let e=this.gl,n=this.sceneTarget,a=this.params,i=this.signals,o=[n.width,n.height];n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let r=Math.max(1,this.lineCount),s=.96+i.body*.06+i.kickPos*.035,l=a.lineWidth*(1+i.high*.18);this.program.use().set("uResolution",o).set("uAspect",n.width/Math.max(1,n.height)).set("uTime",this.time).set("uRotation",this.rotation).set("uScale",s).set("uLineWidth",l).set("uLayerTwist",this.layerTwist).set("uReveal",this.reveal).set("uDensity",a.density).set("uIntensity",a.glow*(.9+i.rms*.55+i.kickPos*.25)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uAudioAmount",1),e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r),e.bindVertexArray(null),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.52,bloomKnee:.24,exposure:e.exposure,vignette:.6,grain:.02,aberration:.008,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){let e=this.gl;this.program&&this.program.dispose(),this.vao&&e.deleteVertexArray(this.vao),this.cornerBuffer&&e.deleteBuffer(this.cornerBuffer),this.instanceBuffer&&e.deleteBuffer(this.instanceBuffer),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this.sceneTarget=null}};xe(bn,"schema",Ya);var mo=`${qn}
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec2 aStart;
layout(location = 2) in vec2 aEnd;
layout(location = 3) in float aParam;
layout(location = 4) in float aOrder;

uniform vec2 uResolution;
uniform float uRotation;
uniform float uScale;
uniform float uLineWidth;
uniform float uCrackle;
uniform float uTime;

out float vDist;
out float vHalfWidth;
out float vParam;
out float vOrder;

${Ue}

vec2 crackle(vec2 p) {
  return vec2(
    snoise(vec3(p * 3.1, uTime * 1.15)),
    snoise(vec3(p * 3.1 + 31.7, uTime * 1.15))
  );
}

void main() {
  float cs = cos(uRotation);
  float sn = sin(uRotation);
  mat2 rot = mat2(cs, -sn, sn, cs);

  // El jitter depende de la posici\xF3n: los extremos compartidos se mueven
  // igual y las ramas siguen conectadas.
  // Un rayo no necesita c\xEDrculos perfectos: sin correcci\xF3n de aspecto llena
  // el cuadro ancho en lugar de dejar m\xE1rgenes laterales.
  vec2 worldA = rot * (aStart + crackle(aStart) * uCrackle) * uScale;
  vec2 worldB = rot * (aEnd + crackle(aEnd) * uCrackle) * uScale;

  vec2 p0 = worldA * uResolution * 0.5;
  vec2 p1 = worldB * uResolution * 0.5;

  vec2 delta = p1 - p0;
  float len = length(delta);
  vec2 dir = len > 0.0001 ? delta / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);

  float trunk = mix(1.0, 0.3, aParam);
  float halfWidth = max(0.45, uLineWidth * 0.5 * trunk);
  float pad = halfWidth + 2.0;
  vec2 px = mix(p0, p1, aCorner.y)
    + dir * (aCorner.y * 2.0 - 1.0) * 0.9
    + nrm * (aCorner.x * pad);

  gl_Position = vec4(px / max(vec2(1.0), uResolution * 0.5), 0.0, 1.0);
  vDist = aCorner.x * pad;
  vHalfWidth = halfWidth;
  vParam = aParam;
  vOrder = aOrder;
}
`,fo=`${le}
in float vDist;
in float vHalfWidth;
in float vParam;
in float vOrder;

uniform float uTime;
uniform float uReveal;
uniform float uIntensity;
uniform float uHue;
uniform float uSaturation;
uniform float uAudioHigh;
uniform float uAudioRms;
uniform float uKick;
uniform float uAudioAmount;

out vec4 outColor;

${Me}

void main() {
  float dist = abs(vDist);
  float core = 1.0 - smoothstep(vHalfWidth - 0.9, vHalfWidth + 0.9, dist);
  float outside = max(0.0, dist - vHalfWidth);
  float halo = exp(-outside * 0.75) * 0.3;

  float reveal = smoothstep(vOrder * 0.9 - 0.04, vOrder * 0.9 + 0.02, uReveal);

  // Pulso de energ\xEDa que viaja desde el tronco hacia las puntas.
  float pulsePhase = fract(uTime * 0.33);
  float pulse = exp(-pow((vOrder - pulsePhase) * 5.2, 2.0));

  float flicker = 0.82 + 0.18 * sin(uTime * 16.0 + vOrder * 47.0 + vParam * 11.0);
  float audioGlow = 1.0 + (uAudioRms * 0.5 + uKick * 0.35) * uAudioAmount;

  vec3 base = hsv2rgb(vec3(fract(uHue + vParam * 0.09), uSaturation * 0.55, 1.0));
  vec3 color = mix(vec3(1.0), base, 0.42);
  color += vec3(0.05, 0.02, 0.10) * halo * (0.6 + uAudioHigh * uAudioAmount);

  float intensity = (core * 1.15 + halo) * reveal * flicker
    * (1.0 + pulse * 1.5) * uIntensity * audioGlow;
  outColor = vec4(color * intensity, 1.0);
}
`;var vs=Math.PI*2;function Jt(t,e,n){return Math.min(n,Math.max(e,t))}function ho(t={}){let e=Jt(t.branches|0||5,2,10),n=Jt(t.depth|0||7,2,10),a=Jt(Number(t.spread)||.75,.1,2),i=Jt(Number(t.complexity)||.65,0,1),o=t.seed|0||1,r=Ce(o),s=[],l=[],c=[],m=0;function u(g,b,w,p,x,S){s.push(g,b,w,p),l.push(Jt(x,0,1)),c.push(Jt(S,0,1));let A=Math.hypot(g,b),E=Math.hypot(w,p);A>m&&(m=A),E>m&&(m=E)}function d(g,b,w,p,x){let A=g,E=b,M=w,F=(.25+i*.9)*a,R=.35+i*.35;for(let _=0;_<5;_++){let z=p/5;M+=(r()-.5)*F;let q=A+Math.cos(M)*z,G=E+Math.sin(M)*z,V=1-x/n;if(u(A,E,q,G,V,V+(r()-.5)*.05),A=q,E=G,x>2&&r()<R){let ne=M+(r()<.5?-1:1)*(.45+r()*.9);d(A,E,ne,p*(.42+r()*.22),x-2)}}x<=0||d(A,E,M+(r()-.5)*.5,p*(.76+r()*.08),x-1)}let h=.004;for(let g=0;g<e;g++){let b=(g+.5)/e*vs+(r()-.5)*.95,w=.36*(.8+r()*.45);d(Math.cos(b)*h,Math.sin(b)*h,b,w,n)}let f=.94/Math.max(1e-4,m);for(let g=0;g<s.length;g++)s[g]*=f;let y=l.length;return{positions:new Float32Array(s),params:new Float32Array(l),orders:new Float32Array(c),count:s.length/2,lineCount:y,radius:m*f}}var Xa={branches:{type:"int",default:6,min:2,max:8,label:"Ramas",group:"Forma"},depth:{type:"int",default:7,min:2,max:8,label:"Profundidad",group:"Forma"},spread:{type:"number",default:.8,min:.1,max:2,label:"Apertura",group:"Forma"},complexity:{type:"number",default:.7,min:0,max:1,label:"Complejidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},lineWidth:{type:"number",default:1,min:.5,max:3,label:"Grosor",group:"Apariencia"},hue:{type:"number",default:.72,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.65,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.2,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:4,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},ys=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),vn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=be(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new se(this.gl,{width:e.width,height:e.height,format:a}),this.program=new ie(this.gl,mo,fo,"lightning:render"),this.motion=new we,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0},this.rotation=0,this.crackle=.005,this.reveal=0,this.lineCount=0,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this._buildGeometry(),this.ready=!0}_buildGeometry(){let e=this.gl,n=this.params,a=ho({branches:n.branches,depth:n.depth,spread:n.spread,complexity:n.complexity,seed:n.seed});this.lineCount=a.lineCount;let i=new Float32Array(a.lineCount*6);for(let r=0;r<a.lineCount;r++){let s=r*6;i[s]=a.positions[r*4],i[s+1]=a.positions[r*4+1],i[s+2]=a.positions[r*4+2],i[s+3]=a.positions[r*4+3],i[s+4]=a.params[r],i[s+5]=a.orders[r]}this.vao||(this.vao=e.createVertexArray()),e.bindVertexArray(this.vao),this.cornerBuffer||(this.cornerBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.vertexAttribDivisor(0,0),this.instanceBuffer||(this.instanceBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuffer),e.bufferData(e.ARRAY_BUFFER,i,e.DYNAMIC_DRAW);let o=24;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,o,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,o,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,o,16),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,1,e.FLOAT,!1,o,20),e.vertexAttribDivisor(4,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}setParameters(e){let n=super.setParameters(e);return this.ready&&(n.includes("branches")||n.includes("depth")||n.includes("spread")||n.includes("complexity")||n.includes("seed"))&&this._buildGeometry(),n}setAudioFeatures(e){this.lastAudio=e}update(e,n=ys){super.update(e,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,o=te(),r=o.effects?.lightning||{},s=this.motion.update(e,n,o,"lightning",i);this.signals={body:(n.bassBody||0)*i*Number(r.body??1),mid:(n.midFlow||0)*i*Number(r.mid??1),high:(n.highShimmer||0)*i*Number(r.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(r.kick??1)};let l=this.signals;this.rotation=Math.sin(this.time*.08*a.speed)*.055+l.mid*.03,this.crackle=.004+l.high*.012+l.kickPos*.012,this.reveal=Math.min(1,this.time/.9)}render(){let e=this.gl,n=this.sceneTarget,a=this.params,i=this.signals,o=[n.width,n.height];n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.MAX),e.blendFunc(e.ONE,e.ONE),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let r=1.08+i.body*.035+i.kickPos*.025,s=a.lineWidth*(1+i.high*.2);this.program.use().set("uResolution",o).set("uTime",this.time).set("uRotation",this.rotation).set("uScale",r).set("uLineWidth",s).set("uCrackle",this.crackle).set("uReveal",this.reveal).set("uIntensity",a.glow*(.95+i.rms*.5+i.kickPos*.3)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uAudioAmount",1),e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,Math.max(1,this.lineCount)),e.bindVertexArray(null),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.78,bloomKnee:.22,exposure:e.exposure,vignette:.62,grain:.02,aberration:.008,feedbackCap:.1,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){let e=this.gl;this.program&&this.program.dispose(),this.vao&&e.deleteVertexArray(this.vao),this.cornerBuffer&&e.deleteBuffer(this.cornerBuffer),this.instanceBuffer&&e.deleteBuffer(this.instanceBuffer),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this.sceneTarget=null}};xe(vn,"schema",Xa);var po=Ie,go=`${le}
in vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uScale;
uniform float uWarp;
uniform float uFilament;
uniform float uSpeed;
uniform float uHue;
uniform float uSaturation;
uniform float uGlow;
uniform float uSeed;

uniform float uAudioHigh;
uniform float uAudioRms;
uniform float uKick;
uniform float uAudioAmount;

out vec4 outColor;

${at}
${Ue}
${Me}

vec2 hash22(vec2 p) {
  return vec2(hash12(p), hash12(p + 17.31));
}

// Distancia al borde de celda (F2 - F1). Cero sobre la arista.
float voronoiDist(vec2 p, float t, out float cellRand) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  float f1 = 8.0;
  float f2 = 8.0;
  cellRand = 0.0;

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      o = 0.15 + 0.7 * o;
      o += 0.055 * vec2(
        sin(t + o.x * 6.2831853),
        cos(t * 0.8 + o.y * 6.2831853)
      );
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < f1) {
        f2 = f1;
        f1 = d;
        cellRand = hash12(n + g + 3.7);
      } else if (d < f2) {
        f2 = d;
      }
    }
  }

  return sqrt(f2) - sqrt(f1);
}

void main() {
  float t = uTime * (0.2 + uSpeed * 0.5);
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * uScale;

  // Domain warp: la red respira y se desplaza como tejido vivo.
  p += uWarp * vec2(
    snoise(vec3(p * 0.65, t * 0.12 + uSeed)),
    snoise(vec3(p * 0.65 + 13.1, t * 0.12))
  );
  p += 0.06 * vec2(
    snoise(vec3(p * 2.4 + uSeed, t * 0.4)),
    snoise(vec3(p * 2.4 + 7.7, t * 0.4))
  );

  float cellA = 0.0;
  float cellB = 0.0;
  float dA = voronoiDist(p, t, cellA);
  float dB = voronoiDist(p * 2.7 + 7.0, t * 1.35, cellB);

  float edge = 1.0 - smoothstep(0.0, 0.075, dA);
  float fineEdge = 1.0 - smoothstep(0.0, 0.12, dB);
  float web = max(edge, fineEdge * 0.55);
  float halo = exp(-dA * 16.0) * 0.22 + exp(-dB * 22.0) * 0.10;

  float mask = smoothstep(-0.35, 0.45, fbm3(vec3(p * 0.32, t * 0.06), 3));
  float grain = snoise(vec3(p * 14.0, t * 0.55 + uSeed)) * 0.5 + 0.5;
  float filaments = edge * smoothstep(0.55, 0.9, grain) * uFilament;

  float intensity = (web * 0.92 + halo + filaments * 0.7) * mask;
  float audioGlow = 1.0 + (uAudioRms * 0.35 + uKick * 0.6) * uAudioAmount;
  intensity *= audioGlow;

  vec3 base = fluidColor(fract(uHue + cellA * 0.12 + cellB * 0.05), uSaturation);
  vec3 color = mix(vec3(1.0), base, 0.4);
  color += vec3(0.03, 0.015, 0.06) * halo * (0.6 + uAudioHigh * uAudioAmount);

  outColor = vec4(color * intensity * uGlow, 1.0);
}
`;var Qa={scale:{type:"number",default:6.5,min:2,max:12,label:"Escala",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.2,label:"Distorsi\xF3n",group:"Forma"},filament:{type:"number",default:.65,min:0,max:1,label:"Filamentos",group:"Forma"},speed:{type:"number",default:.8,min:.1,max:3,label:"Velocidad",group:"Movimiento"},hue:{type:"number",default:.6,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.8,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.2,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:4,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},xs=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),yn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=be(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new se(this.gl,{width:e.width,height:e.height,format:a}),this.quad=nt(this.gl),this.program=new ie(this.gl,po,go,"bioweb:render"),this.motion=new we,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0}}setAudioFeatures(e){this.lastAudio=e}update(e,n=xs){super.update(e,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,o=te(),r=o.effects?.bioweb||{},s=this.motion.update(e,n,o,"bioweb",i);this.signals={body:(n.bassBody||0)*i*Number(r.body??1),mid:(n.midFlow||0)*i*Number(r.mid??1),high:(n.highShimmer||0)*i*Number(r.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(r.kick??1)}}render(){let e=this.gl,n=this.sceneTarget,a=this.params,i=this.signals;n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uResolution",[n.width,n.height]).set("uTime",this.time).set("uScale",a.scale*(1+i.body*.05)).set("uWarp",a.warp*(1+i.mid*.3)).set("uFilament",a.filament).set("uSpeed",a.speed).set("uHue",a.hue).set("uSaturation",a.saturation).set("uGlow",a.glow).set("uSeed",(a.seed|0)%997).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.42,bloomKnee:.24,exposure:e.exposure,vignette:.56,grain:.025,aberration:.01,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};xe(yn,"schema",Qa);function ws(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let i=e/2,o=n/2,r=t.createRadialGradient(i,o,0,i,o,e*.55);r.addColorStop(0,"rgba(150, 128, 220, 0.26)"),r.addColorStop(.55,"rgba(90, 70, 150, 0.08)"),r.addColorStop(1,"rgba(10, 8, 20, 0)"),t.fillStyle=r,t.fillRect(0,0,e,n);let s=c=>{let m=Math.sin(c*12.9898+a*.7)*43758.5453;return m-Math.floor(m)};t.globalCompositeOperation="lighter";let l=150;for(let c=0;c<l;c++){let m=c+1,u=s(m*1.13),d=s(m*2.71),h=s(m*4.37),f=u*2-1,y=Math.sin(f*4.2+a*.6)*.12+Math.sin(f*7.1-a*.3)*.05,g=i+(y+(d-.5)*.34)*e,b=o+f*n*.34+Math.sin(d*6.2831+a*.4)*n*.03,w=.6+h*1.8,p=.12+h*.45;t.fillStyle=`rgba(${210+h*40}, ${200+h*45}, 255, ${p})`,t.beginPath(),t.arc(g,b,w,0,Math.PI*2),t.fill()}for(let c=0;c<14;c++){let m=c+40,u=s(m*1.7),d=s(m*3.3),h=i+(u-.5)*e*.42,f=o+(d-.5)*n*.6;t.fillStyle="rgba(246, 242, 255, 0.72)",t.beginPath(),t.arc(h,f,.9+u*1.4,0,Math.PI*2),t.fill()}t.globalCompositeOperation="source-over"}function As(t,e,n,a){t.fillStyle="#04060a",t.fillRect(0,0,e,n);let i=e/2,o=n/2,r=Math.min(e,n)*.115;t.globalCompositeOperation="lighter";for(let s=0;s<3;s++){t.beginPath();for(let l=0;l<=180;l++){let c=l/180*Math.PI*2,m=1+Math.sin(c*6+a*1.3+s)*.08,u=i+(Math.sin(c)+2*Math.sin(2*c))*r*.62*m,d=o+(Math.cos(c)-2*Math.cos(2*c))*r*.62*m;l===0?t.moveTo(u,d):t.lineTo(u,d)}t.strokeStyle=`rgba(214, 206, 255, ${.5-s*.12})`,t.lineWidth=1.2+s*.8,t.stroke()}t.globalCompositeOperation="source-over"}function Es(t,e,n,a){t.fillStyle="#05040a",t.fillRect(0,0,e,n);let i=e/2,o=n/2,r=Math.min(e,n)*.42;t.globalCompositeOperation="lighter";for(let l=0;l<64;l++){let c=l/64*Math.PI*2+a*.15,m=.55+.45*Math.abs(Math.sin(c*4+a)),u=r*m*(.75+.25*Math.sin(c*7-a)),d=i+Math.cos(c)*u,h=o+Math.sin(c)*u*.9;t.fillStyle="rgba(230, 224, 255, 0.5)",t.beginPath(),t.arc(d,h,1.6+m*2,0,Math.PI*2),t.fill()}let s=t.createRadialGradient(i,o,0,i,o,r);s.addColorStop(0,"rgba(150,128,230,0.24)"),s.addColorStop(1,"rgba(12,8,24,0)"),t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over"}function Ss(t,e,n,a){t.fillStyle="#030408",t.fillRect(0,0,e,n);let i=e/2,o=n/2;t.globalCompositeOperation="lighter";for(let r=0;r<12;r++){let s=r/12*Math.min(e,n)*.46;t.beginPath(),t.arc(i,o,s,a*.5+r*.5,a*.5+r*.5+2.2),t.strokeStyle=`rgba(220, 212, 255, ${.55-r*.03})`,t.lineWidth=1+r%3*.7,t.stroke()}t.globalCompositeOperation="source-over"}function Ms(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let i=e/2,o=n/2,r=Math.min(e,n)*.38;t.globalCompositeOperation="lighter",t.lineWidth=.8,t.strokeStyle="rgba(214, 206, 255, 0.72)",t.beginPath(),t.arc(i,o,r,0,Math.PI*2),t.stroke();for(let s=0;s<3;s++){let l=r*(.32+s*.16);for(let c=0;c<12;c++){let m=c/12*Math.PI*2+s*.11+a*.05;t.beginPath(),t.arc(i+Math.cos(m)*l,o+Math.sin(m)*l,l,0,Math.PI*2),t.strokeStyle=`rgba(190, 176, 255, ${.28+s*.1})`,t.stroke()}}t.strokeStyle="rgba(238, 232, 255, 0.82)";for(let s=0;s<12;s++){let l=s/12*Math.PI*2+a*.05;t.beginPath(),t.moveTo(i,o),t.lineTo(i+Math.cos(l)*r,o+Math.sin(l)*r),t.stroke()}t.globalCompositeOperation="source-over"}function Ts(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let i=e/2,o=n/2,r=Math.min(e,n)*.44;t.globalCompositeOperation="lighter",t.lineCap="round";let s=(l,c,m,u,d,h,f)=>{let g=l,b=c,w=m;for(let p=0;p<3;p++){let x=Math.sin(f*3.7+p*2.1+a*.4)*.35;w+=x;let S=g+Math.cos(w)*(u/3),A=b+Math.sin(w)*(u/3);t.strokeStyle=`rgba(226, 218, 255, ${.28+d/8*.55})`,t.lineWidth=h,t.beginPath(),t.moveTo(g,b),t.lineTo(S,A),t.stroke(),g=S,b=A}if(!(d<=0))for(let p=-1;p<=1;p+=2)s(g,b,w+p*(.28+Math.abs(Math.sin(f+p))*.2),u*.68,d-1,Math.max(.5,h*.62),f+p*1.7)};for(let l=0;l<4;l++){let c=l/4*Math.PI*2+a*.02;s(i,o,c,r*.45,4,1.6,l+1)}t.globalCompositeOperation="source-over"}function Fs(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let i=5,o=4,r=[];for(let s=0;s<o;s++)for(let l=0;l<i;l++){let c=s*i+l,m=Math.sin(c*12.9898+a*.2)*.24,u=Math.cos(c*7.233+a*.17)*.24;r.push({x:(l+.5+m)/i*e,y:(s+.5+u)/o*n})}t.globalCompositeOperation="lighter",t.lineCap="round";for(let s=0;s<r.length;s++){let l=r[s],c=r.map((u,d)=>({q:u,j:d,d:(u.x-l.x)**2+(u.y-l.y)**2})).filter(u=>u.j!==s).sort((u,d)=>u.d-d.d).slice(0,3);for(let{q:u,d}of c){let h=.18+.32*Math.max(0,1-Math.sqrt(d)/(e*.45));t.strokeStyle=`rgba(204, 194, 248, ${h})`,t.lineWidth=.8,t.beginPath(),t.moveTo(l.x,l.y),t.lineTo(u.x,u.y),t.stroke()}let m=Math.max(3,Math.min(e,n)*.075);t.strokeStyle="rgba(232, 224, 255, 0.55)",t.lineWidth=1,t.beginPath(),t.arc(l.x,l.y,m,0,Math.PI*2),t.stroke()}t.globalCompositeOperation="source-over"}var Zt={fluidFields:{label:"Fluid Fields",family:"fluid",schema:Va,create:(t,e)=>new fn(t,e),preview:ws,thumbnail:"./assets/thumbs/fluidFields.jpg"},organicStructures:{label:"Organic Structures",family:"organic",schema:Ha,create:(t,e)=>new hn(t,e),preview:As,thumbnail:"./assets/thumbs/organicStructures.jpg"},mathematicalForms:{label:"Mathematical Forms",family:"mathematical",schema:$a,create:(t,e)=>new pn(t,e),preview:Es,thumbnail:"./assets/thumbs/mathematicalForms.jpg"},temporalVeil:{label:"Temporal Veil",family:"temporal",schema:Ka,create:(t,e)=>new gn(t,e),preview:Ss,thumbnail:"./assets/thumbs/temporalVeil.jpg"},lineLattice:{label:"Line Lattice",family:"kinetic",schema:Ya,create:(t,e)=>new bn(t,e),preview:Ms,thumbnail:"./assets/thumbs/lineLattice.jpg"},lightning:{label:"Lightning",family:"fractal",schema:Xa,create:(t,e)=>new vn(t,e),preview:Ts,thumbnail:"./assets/thumbs/lightning.jpg"},bioweb:{label:"Bioweb",family:"organic",schema:Qa,create:(t,e)=>new yn(t,e),preview:Fs,thumbnail:"./assets/thumbs/bioweb.jpg"}};function Z(t){return Object.prototype.hasOwnProperty.call(Zt,t)}function bo(t,e,n){let a=Zt[t];if(!a)throw new Error(`Efecto GPU desconocido: ${t}`);return a.create(e,n)}function vo({targetFps:t=60,fpsCounter:e,onFrame:n}){let a=0,i=0,o=1e3/t,r=!1;function s(l){if(!r)return;let c=document.visibilityState==="visible",m=c?o:200,u=0;if(i>0&&(u=l-i,e&&e.tick(u)),i=l,c){jn(u>0?u/1e3:1/60);try{n({now:l,fpsCounter:e,audio:me()})}catch(d){console.error("renderLoop frame error:",d)}}a=requestAnimationFrame(s)}return{start(){r||(r=!0,i=0,a=requestAnimationFrame(s))},stop(){r=!1,a&&cancelAnimationFrame(a),a=0},isRunning(){return r}}}function Qn(){let t=new Float32Array(60),e=0,n=0,a=0,i=0;return{tick(o){i=o,a=o>0?1e3/o:0,t[e]=o,e=(e+1)%60,n<60&&n++},getInstant(){return a},getFrameMs(){return i},getAvg(){if(n===0)return 0;let o=0;for(let s=0;s<n;s++)o+=t[s];let r=o/n;return r>0?1e3/r:0},getLow1Percent(){if(n===0)return 0;let o=Array.from(t.subarray(0,n)).sort((l,c)=>c-l),r=Math.max(0,Math.floor(o.length*.01)-1),s=o[r];return s>0?1e3/s:0},reset(){e=0,n=0,a=0,i=0}}}var Rs=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i,Jn=null;function Ja(){if(Jn)return Jn;let t=navigator.userAgent||"",e=Rs.test(t),n="ontouchstart"in window&&window.innerWidth<=1024,a=navigator.hardwareConcurrency||4,i=navigator.deviceMemory||null,o=navigator.connection?.saveData||!1,r=e||n,s;return o?s=!0:typeof i=="number"?s=i<4||a<4:s=a<4||r,Jn={hardwareConcurrency:a,deviceMemory:i,isMobile:r,isLiteRecommended:s,saveData:o,dpr:Math.min(window.devicePixelRatio||1,r?1:1.5)},Jn}function Ke(){try{let t=localStorage.getItem("umbral-vision:lite-mode");if(t==="on")return!0;if(t==="off")return!1}catch{}return Ja().isLiteRecommended}function yo(t){try{localStorage.setItem("umbral-vision:lite-mode",t?"on":"off")}catch{}try{window.dispatchEvent(new CustomEvent("uv:lite-mode",{detail:{lite:!!t}}))}catch{}}var xo={lite:{name:"lite",particleSize:128,maxDpr:1,renderScale:.7,minRenderScale:.5,bloomMips:1,bloomQuality:5,simSteps:1,trailLength:1,targetFrameMs:22,minFrameMs:12},high:{name:"high",particleSize:256,maxDpr:1.5,renderScale:.9,minRenderScale:.55,bloomMips:2,bloomQuality:9,simSteps:1,trailLength:1.35,targetFrameMs:19,minFrameMs:11},ultra:{name:"ultra",particleSize:512,maxDpr:2,renderScale:1,minRenderScale:.6,bloomMips:3,bloomQuality:11,simSteps:1,trailLength:1.6,targetFrameMs:15,minFrameMs:8}};function Za(t){return xo[t]||xo.high}function ei(t){let e=t.renderScale,n=0,a=0;return{get scale(){return e},reset(){e=t.renderScale,n=0,a=0},sample(i){if(!Number.isFinite(i)||i<=0)return!1;i>t.targetFrameMs?(n++,a=0):i<t.minFrameMs?(a++,n=0):(n=0,a=0);let o=e;return n>=45&&e>t.minRenderScale?(o=Math.max(t.minRenderScale,e-.1),n=0):a>=180&&e<1&&(o=Math.min(1,e+.05),a=0),o!==e?(e=o,!0):!1}}}var Zn=class{constructor(e={}){this.container=e.container||null,this.quality=Za(e.quality||"high"),this.adaptive=ei(this.quality),this.onScaleChange=e.onScaleChange||null,this.pointer={x:0,y:0},this.frameMs=0,this.fps=0,this.cpuMs=0,this.contextLost=!1,this.disposed=!1,this.canvas=e.canvas||document.createElement("canvas"),this.canvas.className="uv-engine-canvas",this.canvas.style.position="absolute",this.canvas.style.inset="0",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.pointerEvents="none",this.canvas.style.zIndex="0",this.canvas.setAttribute("aria-hidden","true"),this.container&&this.canvas.parentNode!==this.container&&this.container.appendChild(this.canvas);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0,desynchronized:!0});if(!n)throw this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),new Error("WebGL 2 no est\xE1 disponible en este navegador");this.gl=n,this.refreshExtensions(),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.clearColor(0,0,0,1),this._onResize=()=>this.resize(),this._onPointer=a=>{this.pointer.x=a.clientX/Math.max(1,window.innerWidth)*2-1,this.pointer.y=-(a.clientY/Math.max(1,window.innerHeight)*2-1)},window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointer,{passive:!0}),this._lastFrameTime=0,this.resize()}refreshExtensions(){let e=this.gl;e&&(this.extFloat=e.getExtension("EXT_color_buffer_float"),this.extHalfFloat=e.getExtension("EXT_color_buffer_half_float"),this.extFloatLinear=e.getExtension("OES_texture_float_linear"),e.getExtension("OES_texture_half_float_linear"))}get width(){return this.canvas.width}get height(){return this.canvas.height}get output(){return{width:this.canvas.width,height:this.canvas.height}}get aspect(){return this.canvas.width/Math.max(1,this.canvas.height)}_cssSize(){if(this.container){let e=this.container.getBoundingClientRect();if(e.width>0&&e.height>0)return{width:e.width,height:e.height};if(this.container.clientWidth>0&&this.container.clientHeight>0)return{width:this.container.clientWidth,height:this.container.clientHeight}}return{width:window.innerWidth||1,height:window.innerHeight||1}}resize(){if(this.disposed)return!1;let{width:e,height:n}=this._cssSize(),i=Math.min(window.devicePixelRatio||1,this.quality.maxDpr)*this.adaptive.scale,o=Math.max(2,Math.round(e*i)),r=Math.max(2,Math.round(n*i));return this.cssWidth=e,this.cssHeight=n,o===this.canvas.width&&r===this.canvas.height?!1:(this.canvas.width=o,this.canvas.height=r,this.gl.viewport(0,0,o,r),this.onScaleChange&&this.onScaleChange(o,r),!0)}setQuality(e){let n=Za(e);return n.name===this.quality.name?!1:(this.quality=n,this.adaptive=ei(n),this.resize(),!0)}sampleFrame(e){return!Number.isFinite(e)||e<=0?!1:(this.frameMs=this.frameMs===0?e:this.frameMs*.9+e*.1,this.fps=1e3/Math.max(1,this.frameMs),this.adaptive.sample(e)?this.resize():!1)}beginFrame(){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clear(e.COLOR_BUFFER_BIT)}getStats(){return{fps:Math.round(this.fps*10)/10,frameMs:Math.round(this.frameMs*100)/100,cpuMs:Math.round(this.cpuMs*100)/100,width:this.canvas.width,height:this.canvas.height,cssWidth:this.cssWidth,cssHeight:this.cssHeight,scale:Math.round(this.adaptive.scale*100)/100,quality:this.quality.name}}dispose(){if(this.disposed)return;this.disposed=!0,window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointer),this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas);let e=this.gl.getExtension("WEBGL_lose_context");e&&e.loseContext(),this.gl=null}};var Xu=Object.freeze(["keep","merge","refactor","retire"]),ea=Object.freeze({fluidFields:{decision:"keep",family:"fluidFields",variant:"membrane",classic:!1,reason:"T\xE9cnica GPU propia y buena base de variantes."},lineLattice:{decision:"keep",family:"kineticGeometry",variant:"lineLattice",classic:!1,reason:"L\xEDneas finas aditivas para mandalas y ret\xEDculas Nocturne."},lightning:{decision:"keep",family:"fractalGrowth",variant:"lightning",classic:!1,reason:"\xC1rbol fractal de ramas el\xE9ctricas para el lenguaje Nocturne."},bioweb:{decision:"keep",family:"organicStructures",variant:"bioweb",classic:!1,reason:"Red celular Voronoi con filamentos finos."},organicStructures:{decision:"keep",family:"organicStructures",variant:"knot",classic:!1,reason:"Mesh 3D con Fresnel y silueta propia."},mathematicalForms:{decision:"keep",family:"mathematicalForms",variant:"mandelbulb",classic:!1,reason:"Raymarch + SDF con alto techo visual."},temporalVeil:{decision:"refactor",family:"temporalSystems",variant:"veil",classic:!1,reason:"Base del feedback global y de la familia temporal."},tunnel:{decision:"refactor",family:"kineticGeometry",variant:"tunnel",classic:!0,reason:"Concepto de t\xFAnel reutilizable como variante geom\xE9trica."},spiral:{decision:"refactor",family:"kineticGeometry",variant:"spiral",classic:!0,reason:"Espiral cl\xE1sica; variante de geometr\xEDa cin\xE9tica."},mandala:{decision:"refactor",family:"kineticGeometry",variant:"mandala",classic:!0,reason:"Simetr\xEDa radial; variante de geometr\xEDa cin\xE9tica."},particles:{decision:"merge",family:"fluidFields",variant:"swarm",classic:!0,reason:"Se solapa con Fluid Fields; queda como variante y cl\xE1sico."},waves:{decision:"refactor",family:"wavesAndFields",variant:"waves",classic:!0,reason:"Base de la familia de ondas y campos."},fractal:{decision:"refactor",family:"fractalGrowth",variant:"tree",classic:!0,reason:"Recursi\xF3n ramificada; base de crecimiento fractal."},matrix:{decision:"retire",family:"classics",variant:"matrix",classic:!0,reason:"Referencia literal; no es una familia visual."},glitch:{decision:"retire",family:"classics",variant:"glitch",classic:!0,reason:"Su valor es post-proceso/transici\xF3n, no una familia."},melt:{decision:"retire",family:"classics",variant:"melt",classic:!0,reason:"Efecto puntual fuera de la taxonom\xEDa principal."},fractalGlitch:{decision:"merge",family:"fractalGrowth",variant:"glitch",classic:!0,reason:"Duplicaba el fractal con interferencias."},waveGlitch:{decision:"merge",family:"wavesAndFields",variant:"glitch",classic:!0,reason:"Duplicaba las ondas con interferencias."},sacredGeometry:{decision:"merge",family:"kineticGeometry",variant:"sacred",classic:!0,reason:"Casi id\xE9ntico a mandala; variante sagrada."},biomech:{decision:"refactor",family:"organicStructures",variant:"biomech",classic:!0,reason:"Estructura org\xE1nica; variante de Organic Structures."},dune:{decision:"merge",family:"wavesAndFields",variant:"dunes",classic:!0,reason:"Ondas + geometr\xEDa; variante de dunas."},yinYang:{decision:"retire",family:"classics",variant:"yinYang",classic:!0,reason:"S\xEDmbolo \xFAnico, no una familia."}});function $(t,e,n,a=!1){return{label:t,effect:e,structural:n,implemented:a}}var ft=Object.freeze({fluidFields:{id:"fluidFields",label:"Fluid Fields",description:"Tejido de part\xEDculas y membranas vivas.",renderer:"webgl",effect:"fluidFields",defaultVariant:"membrane",variants:{membrane:$("Membrana","fluidFields",{topology:"open-cylinder",folds:3},!0),torus:$("Toro","fluidFields",{topology:"torus",folds:0},!0),ribbon:$("Cinta","fluidFields",{topology:"twisted-ribbon",folds:2},!0),smoke:$("Humo","fluidFields",{topology:"volume",folds:5},!0),swarm:$("Enjambre","fluidFields",{topology:"free-swarm",folds:0},!0),vortex:$("V\xF3rtice","fluidFields",{topology:"spiral-disk",folds:2},!0)}},organicStructures:{id:"organicStructures",label:"Organic Structures",description:"Membranas topol\xF3gicas transl\xFAcidas y volumen real.",renderer:"webgl",effect:"organicStructures",defaultVariant:"knot",variants:{knot:$("Nudo","organicStructures",{topology:"torus-knot",shell:"translucent"},!0),cell:$("C\xE9lula","organicStructures",{topology:"cell",shell:"membrane"},!0),coral:$("Coral","organicStructures",{topology:"coral",shell:"branched"},!0),biomech:$("Biomech","organicStructures",{topology:"biomech",shell:"segmented"},!0),bioweb:$("Bioweb","bioweb",{topology:"cellular-web",shell:"filaments"},!0)}},mathematicalForms:{id:"mathematicalForms",label:"Mathematical Forms",description:"Formas matem\xE1ticas volum\xE9tricas por ray marching.",renderer:"webgl",effect:"mathematicalForms",defaultVariant:"mandelbulb",variants:{mandelbulb:$("Mandelbulb","mathematicalForms",{surface:"mandelbulb",symmetry:"radial"},!0),knot:$("Nudo SDF","mathematicalForms",{surface:"torus-knot",symmetry:"none"},!0),lattice:$("Ret\xEDcula","mathematicalForms",{surface:"lattice",symmetry:"cubic"},!0),orb:$("Orbe","mathematicalForms",{surface:"sphere",symmetry:"radial"},!0)}},temporalSystems:{id:"temporalSystems",label:"Temporal Systems",description:"Estelas, acumulaci\xF3n y memoria visual.",renderer:"webgl",effect:"temporalVeil",defaultVariant:"veil",variants:{veil:$("Velo","temporalVeil",{feedback:"warp",emitters:"filaments"},!0),echo:$("Eco","temporalVeil",{feedback:"echo",emitters:"rings"},!0),smear:$("Smear","temporalVeil",{feedback:"directional",emitters:"streaks"},!0),tunnel:$("T\xFAnel temporal","temporalVeil",{feedback:"zoom",emitters:"tunnel"},!0),datamosh:$("Datamosh","temporalVeil",{feedback:"blocks",emitters:"glitch",topology:"block-grid"},!0)}},kineticGeometry:{id:"kineticGeometry",label:"Kinetic Geometry",description:"Geometr\xEDa cin\xE9tica: t\xFAneles, espirales y simetr\xEDas radiales.",renderer:"p5",effect:"tunnel",defaultVariant:"tunnel",variants:{tunnel:$("T\xFAnel","tunnel",{symmetry:"radial",motif:"ellipses"},!0),spiral:$("Espiral","spiral",{symmetry:"spiral",motif:"dots"},!0),mandala:$("M\xE1ndala","mandala",{symmetry:"radial",motif:"petals"},!0),sacred:$("Sagrada","sacredGeometry",{symmetry:"radial",motif:"polygons"},!0),flower:$("Flor","mandala",{symmetry:"radial",motif:"flower"},!0),lineLattice:$("Ret\xEDcula de l\xEDneas","lineLattice",{symmetry:"radial",motif:"line-lattice",topology:"line-segments"},!0)}},wavesAndFields:{id:"wavesAndFields",label:"Waves & Fields",description:"Ondas, dunas e interferencias sobre el plano.",renderer:"p5",effect:"waves",defaultVariant:"waves",variants:{waves:$("Olas","waves",{field:"sine-lines",motif:"layered"},!0),glitch:$("Olas Glitch","waveGlitch",{field:"sine-distorted",motif:"glitch"},!0),dunes:$("Dunas","dune",{field:"dunes",motif:"sand"},!0),interference:$("Interferencia","waves",{field:"interference",motif:"ripples"},!0)}},fractalGrowth:{id:"fractalGrowth",label:"Fractal Growth",description:"Crecimiento recursivo y estructuras ramificadas.",renderer:"p5",effect:"fractal",defaultVariant:"tree",variants:{tree:$("\xC1rbol","fractal",{growth:"recursive-tree",motif:"branches"},!0),glitch:$("\xC1rbol Glitch","fractalGlitch",{growth:"recursive-tree",motif:"glitch"},!0),coral:$("Coral","biomech",{growth:"radial",motif:"coral"},!0),tendril:$("Tendril","biomech",{growth:"radial",motif:"tendrils"},!0),lightning:$("Rel\xE1mpago","lightning",{growth:"recursive-lightning",motif:"branches",topology:"fractal-tree"},!0)}},classics:{id:"classics",label:"Cl\xE1sicos",description:"Efectos hist\xF3ricos conservados fuera de la taxonom\xEDa principal.",renderer:"p5",effect:"matrix",defaultVariant:"matrix",variants:{matrix:$("Matrix","matrix",{motif:"code-rain"},!0),glitch:$("Glitch","glitch",{motif:"scanlines"},!0),melt:$("Melt","melt",{motif:"dripping"},!0),yinYang:$("Yin Yang","yinYang",{motif:"symbol"},!0)}}}),ks=Object.freeze(Object.keys(ft)),wo=Object.freeze({fluidFields:Object.freeze(["membrane","torus","ribbon","smoke","swarm","vortex"]),organicStructures:Object.freeze(["knot","cell","coral","biomech","bioweb"]),mathematicalForms:Object.freeze(["mandelbulb","knot","lattice","orb"]),temporalSystems:Object.freeze(["veil","echo","smear","tunnel","datamosh"]),kineticGeometry:Object.freeze(["lineLattice"]),fractalGrowth:Object.freeze(["lightning"])}),Cs=Object.freeze(Object.keys(wo));function Ps(){let t={};for(let[e,n]of Object.entries(wo)){let a=ft[e];if(!a)continue;let i={};for(let s of n)a.variants[s]&&(i[s]=a.variants[s]);let o=Object.keys(i),r=i[a.defaultVariant]?a.defaultVariant:o[0];t[e]=Object.freeze({...a,defaultVariant:r,variants:Object.freeze(i)})}return Object.freeze(t)}var en=Ps();function Ao(){return Cs.map(t=>en[t]).filter(Boolean)}function tn(t){return Object.prototype.hasOwnProperty.call(ft,t)?ft[t]:null}function ti(t){let e=ea[t];if(e)return e.family;for(let n of Object.values(ft)){if(n.effect===t)return n.id;for(let a of Object.values(n.variants))if(a.effect===t)return n.id}return null}function At(t){if(!t)return null;for(let e of Object.values(ft))if(e.variants?.[t.variant]?.effect===t.effect)return e.id;return ti(t.effect)}function Be(t){let e=ea[t];return e?e.variant:"default"}function xn(t,e){let n=tn(t);if(!n)return null;let a=e&&n.variants[e]?e:n.defaultVariant,i=n.variants[a];return{family:n,variantId:a,entry:i,effect:i.effect||n.effect}}function ta({includeClassics:t=!0}={}){return ks.filter(e=>t||e!=="classics").map(e=>ft[e])}function Eo(){return Object.keys(ea).filter(t=>ea[t].decision==="retire")}function Ls(t,e){let n=tn(t);if(!n)return 0;let i=Object.keys(n.variants).indexOf(e);return i<0?0:i}function _s(t,e){let n=tn(t);if(!n)return null;let a=Object.keys(n.variants);return a[Math.max(0,Math.min(a.length-1,Number(e)|0))]||n.defaultVariant}function So(t,e){let n=ti(t);return n?Ls(n,e||Be(t)):0}function Mo(t,e){let n=ti(t);return n?_s(n,e):Be(t)}var Fo=Object.freeze(["dissolve","luma","zoom","wipe","feedback"]),e0=Object.freeze(["smooth","cubic","expo","linear"]),Ro=Object.freeze({dissolve:"Disolver",luma:"Luz",zoom:"Zoom",wipe:"Barrido",feedback:"Feedback"});function ni(t,e,n){return Math.min(n,Math.max(e,t))}function ko(t,e){let n=ni(Number(e)||0,0,1);switch(t){case"linear":return n;case"cubic":return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;case"expo":return n===0?0:n===1?1:n<.5?Math.pow(2,20*n-10)/2:(2-Math.pow(2,-20*n+10))/2;case"smooth":default:return n*n*(3-2*n)}}function Co(t){switch(t){case"luma":return 1;case"zoom":return 2;case"wipe":return 3;case"feedback":return 1;default:return 0}}function Po(t){switch(t){case"cubic":return"cubic-bezier(0.22, 0.8, 0.25, 1)";case"expo":return"cubic-bezier(0.16, 1, 0.3, 1)";case"linear":return"linear";case"smooth":default:return"ease-in-out"}}function To(t){return t?.effect?At(t):null}function Lo(t={}){let e=Number.isFinite(t.seed)?t.seed>>>0:null,n=t.random||(e!=null?Ce(e):Math.random),a=To(t.from),i=To(t.to),o=!!(a&&i&&a===i),r=t.sameBackend!==!1,s=t.audio||{},l=ni((Number(s.level)||0)*.45+(Number(s.kickFlash)||0)*.35+(Number(s.bassFast)||0)*.2,0,1),c;r?o?c=["dissolve","zoom","luma"]:c=["zoom","wipe","luma","feedback","dissolve"]:c=["luma","dissolve","wipe"];let m=c.filter(w=>w!==t.lastType),u=m.length?m:c,d=u[Math.min(u.length-1,Math.floor(n()*u.length))],h=o?1500:r?2100:1400,f=o?700:r?1400:600,y=h+n()*f;y*=1-l*.24,y=Math.round(ni(y,900,3800));let g=d==="zoom"||d==="feedback"?"cubic":d==="wipe"?"expo":"smooth",b=n()*Math.PI*2;return{type:d,durationMs:y,easing:g,direction:[Math.cos(b),Math.sin(b)],seed:Math.floor(n()*2147483647),sameFamily:o,sameBackend:r,energy:Math.round(l*100)/100}}function _o(t){return t==="feedback"||t==="feedback-smear"?{amount:.2,decay:.025,zoom:.4}:t==="zoom"?{amount:.08,decay:.01,zoom:.2}:null}var Io={1:[1,0,0],2:[.62,.38,0],3:[.5,.3,.2]},na=class{constructor(e,n,a={}){this.gl=e,this.quad=n,this.mips=Math.max(1,Math.min(3,a.mips||2)),this.format=a.hdr?"rgba16f":"rgba8",this.bloomQuality=a.bloomQuality||9,this.bright=new ie(e,Ie,Yi,"post:bright"),this.blur=new ie(e,Ie,Xi,"post:blur"),this.copy=new ie(e,Ie,Zi,"post:copy"),this.mix=new ie(e,Ie,Qi,"post:mix"),this.feedback=new ie(e,Ie,Ji,"post:feedback"),this.composite=new ie(e,Ie,eo,"post:composite"),this.levels=[],this.mixTarget=null,this.feedbackTargets=[],this.feedbackIndex=0,this.width=0,this.height=0,this.disposed=!1}resize(e,n){if(e=Math.max(1,e|0),n=Math.max(1,n|0),e===this.width&&n===this.height)return;this.width=e,this.height=n;for(let l of this.levels)l.a.dispose(),l.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=new se(this.gl,{width:e,height:n,format:this.format});for(let l of this.feedbackTargets)l.dispose();let a=Math.max(1,e>>1),i=Math.max(1,n>>1);this.feedbackTargets=[new se(this.gl,{width:a,height:i,format:this.format}),new se(this.gl,{width:a,height:i,format:this.format})],this.feedbackIndex=0;let o=this.gl;for(let l of this.feedbackTargets)l.bind(),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT);o.bindFramebuffer(o.FRAMEBUFFER,null);let r=Math.max(1,e>>1),s=Math.max(1,n>>1);for(let l=0;l<this.mips;l++)this.levels.push({a:new se(this.gl,{width:r,height:s,format:this.format}),b:new se(this.gl,{width:r,height:s,format:this.format}),width:r,height:s}),r=Math.max(1,r>>1),s=Math.max(1,s>>1)}render(e,n,a={},i=null,o=1){let r=this.gl;if(this.levels.length===0)return;i&&this.mixTarget&&(this.mixTarget.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),this.mix.use().set("uSceneA",0).set("uSceneB",1).set("uMix",Math.max(0,Math.min(1,o))).set("uMode",Co(a.transitionType||"dissolve")).set("uDirection",a.transitionDirection||[1,0]).set("uSeed",Number(a.transitionSeed)||0),this._bindTexture(e.texture,0),this._bindTexture(i.texture,1),this.quad.draw(),e=this.mixTarget);let s=Math.max(0,Math.min(1,Number(a.feedback??0)));if(s>0&&this.feedbackTargets.length===2){let h=this.feedbackTargets[this.feedbackIndex],f=this.feedbackTargets[1-this.feedbackIndex];f.bind(),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),this.feedback.use().set("uScene",0).set("uPrev",1).set("uResolution",[f.width,f.height]).set("uTime",a.time??0).set("uFeedback",s).set("uDecay",Math.max(.5,Math.min(.999,Number(a.feedbackDecay??.92)))).set("uZoom",Number(a.feedbackZoom??.5)).set("uRotation",Number(a.feedbackRotation??.3)).set("uWarp",Number(a.feedbackWarp??.5)),this._bindTexture(e.texture,0),this._bindTexture(h.texture,1),this.quad.draw(),e=f,this.feedbackIndex=1-this.feedbackIndex}r.disable(r.DEPTH_TEST),r.disable(r.BLEND),r.disable(r.CULL_FACE),this.levels[0].a.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),this.bright.use().set("uScene",0).set("uThreshold",a.bloomThreshold??.55).set("uKnee",a.bloomKnee??.25).set("uIntensity",1),this._bindTexture(e.texture,0),this.quad.draw();for(let h=0;h<this.levels.length;h++){let f=this.levels[h];if(h>0){let b=this.levels[h-1];f.a.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),this.copy.use().set("uSource",0),this._bindTexture(b.a.texture,0),this.quad.draw()}let y=1/f.width,g=1/f.height;f.b.bind(),r.clear(r.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[y*1.4,0]).set("uQuality",this.bloomQuality),this._bindTexture(f.a.texture,0),this.quad.draw(),f.a.bind(),r.clear(r.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[0,g*1.4]).set("uQuality",this.bloomQuality),this._bindTexture(f.b.texture,0),this.quad.draw()}r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,n.width,n.height),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT);let c=Io[this.levels.length]||Io[1],m=this.levels[0]?.a,u=this.levels[1]?.a||m,d=this.levels[2]?.a||u;this.composite.use().set("uScene",0).set("uBloom0",1).set("uBloom1",2).set("uBloom2",3).set("uBloomWeights",c).set("uBloomStrength",a.bloomStrength??.9).set("uExposure",a.exposure??1).set("uVignette",a.vignette??.55).set("uGrain",a.grain??.035).set("uAberration",a.aberration??.012).set("uDuotone",Math.max(0,Math.min(1,Number(a.duotone??0)))).set("uDuotoneShadow",a.duotoneShadow||[.012,.01,.028]).set("uDuotoneMid",a.duotoneMid||[.32,.2,.62]).set("uDuotoneHighlight",a.duotoneHighlight||[.95,.93,1]).set("uTime",a.time??0).set("uResolution",[n.width,n.height]),this._bindTexture(e.texture,0),this._bindTexture(m?.texture??null,1),this._bindTexture(u?.texture??null,2),this._bindTexture(d?.texture??null,3),this.quad.draw()}_bindTexture(e,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,e)}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.levels)e.a.dispose(),e.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=null;for(let e of this.feedbackTargets)e.dispose();this.feedbackTargets=[],this.bright.dispose(),this.blur.dispose(),this.copy.dispose(),this.mix.dispose(),this.feedback.dispose(),this.composite.dispose()}}};function Bo(t={},e=null){let n={...t,...e||{}};return e&&Number.isFinite(Number(e.bloom))&&(n.bloomStrength=Number(e.bloom)),n}var ri=2,Is=Object.freeze(["manual","generated","mutated","curated"]),ai=Object.freeze({mode:"procedural",hue:.56,saturation:.9}),de=Object.freeze({bloom:.85,exposure:.98,vignette:.55,grain:.028,aberration:.014,feedback:.25,feedbackDecay:.92,duotone:0,duotoneShadow:[.012,.01,.028],duotoneMid:[.32,.2,.62],duotoneHighlight:[.95,.93,1]}),Bs=Object.freeze({enabled:!0,rates:{hue:.01,warp:.015}}),ii=0;function Pe(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Ns(t){return t==null?t:JSON.parse(JSON.stringify(t))}function Ye(t,e,n){return Math.min(n,Math.max(e,t))}function Ne(t,e){let n=Number(t);return Number.isFinite(n)?n:e}function Et(){try{let t=globalThis.crypto;if(t&&typeof t.getRandomValues=="function"){let e=new Uint32Array(1);return t.getRandomValues(e),e[0]>>>0}}catch{}return Math.random()*4294967295>>>0}function St(t="sc"){ii=(ii+1)%16777215;let e=Math.random().toString(36).slice(2,7);return`${t}_${Date.now().toString(36)}_${ii.toString(36)}_${e}`}function Os(t){let e=Pe(t)?t:{};return{...ai,...e,hue:Ye(Ne(e.hue,ai.hue),0,1),saturation:Ye(Ne(e.saturation,ai.saturation),0,1)}}function oi(t,e){return!Array.isArray(t)||t.length!==3?e.slice():t.map((n,a)=>Ye(Ne(n,e[a]),0,1))}function Ds(t){let e=Pe(t)?t:{},n={...de,...e};return n.bloom=Ye(Ne(n.bloom,de.bloom),0,3),n.exposure=Ye(Ne(n.exposure,de.exposure),.1,3),n.vignette=Ye(Ne(n.vignette,de.vignette),0,1),n.grain=Ye(Ne(n.grain,de.grain),0,.2),n.aberration=Ye(Ne(n.aberration,de.aberration),0,.1),n.feedback=Ye(Ne(n.feedback,de.feedback),0,1),n.feedbackDecay=Ye(Ne(n.feedbackDecay,de.feedbackDecay),.5,.999),n.duotone=Ye(Ne(n.duotone,de.duotone),0,1),n.duotoneShadow=oi(n.duotoneShadow,de.duotoneShadow),n.duotoneMid=oi(n.duotoneMid,de.duotoneMid),n.duotoneHighlight=oi(n.duotoneHighlight,de.duotoneHighlight),n}function zs(t){let e=Pe(t)?t:{},n=Pe(e.rates)?e.rates:{};return{enabled:e.enabled!==!1,rates:{...Bs.rates,...n}}}function Us(t){if(!t||!Pe(t))return null;let e=Ne(t.timeOffset,0);return{timeOffset:Math.max(0,e)}}function I(t={}){let e=String(t.effect||"fluidFields"),n=String(t.variant||Be(e)),a=Math.max(0,Math.floor(Ne(t.seed??t.params?.seed,1)))>>>0,i=new Date().toISOString(),o=Is.includes(t.origin)?t.origin:"manual";return{schemaVersion:ri,id:String(t.id||St()),name:String(t.name||""),createdAt:t.createdAt||i,updatedAt:t.updatedAt||i,origin:o,parentId:t.parentId?String(t.parentId):null,effect:e,variant:n,seed:a,params:Pe(t.params)?Ns(t.params):{},palette:Os(t.palette),post:Ds(t.post),drift:zs(t.drift),moment:Us(t.moment),tags:Array.isArray(t.tags)?t.tags.map(String):[],favorite:!!t.favorite}}function Mt(t){if(!Pe(t))throw new Error("Escena inv\xE1lida: se esperaba un objeto");if(t.scene&&Pe(t.scene))return Mt(t.scene);if(!t.state&&!t.effect)throw new Error("Escena inv\xE1lida: falta effect");if(t.state&&Pe(t.state))return wn(t.state,{id:t.id,name:t.name,createdAt:t.createdAt});let e=Number(t.schemaVersion??1);if(e>ri)throw new Error(`schemaVersion ${e} no soportada (m\xE1xima ${ri})`);return I(t)}function wn(t={},e={}){let n=t.effect||"fluidFields",a=Pe(t.params)?t.params:{},i=t.variant||Pe(t.scene)&&t.scene.variant||Be(n),o=t.seed??a.seed??(Pe(t.scene)?t.scene.seed:void 0),r=Pe(t.scene)?t.scene:{};return I({...r,effect:n,variant:i,seed:o,params:a,id:e.id||r.id,name:e.name||r.name,createdAt:e.createdAt||r.createdAt,origin:r.origin||"manual",parentId:r.parentId||null,palette:r.palette,post:r.post,drift:r.drift,moment:r.moment,tags:r.tags,favorite:r.favorite})}function An(t){let e=I(t);return{...e.params,seed:e.seed}}function Vs(t){let e=globalThis.TextEncoder,n=new e().encode(t),a="",i=32768;for(let l=0;l<n.length;l+=i)a+=String.fromCharCode(...n.subarray(l,l+i));let o=globalThis.btoa,r=globalThis.Buffer;return(typeof o=="function"?o(a):r.from(a,"binary").toString("base64")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Gs(t){let e=String(t).replace(/-/g,"+").replace(/_/g,"/"),n=e+"=".repeat((4-e.length%4)%4),a=globalThis.atob,i=globalThis.Buffer,o=typeof a=="function"?a(n):i.from(n,"base64").toString("binary"),r=Uint8Array.from(o,l=>l.charCodeAt(0)),s=globalThis.TextDecoder;return new s().decode(r)}function No(t){let e=I(t),n={e:e.effect,r:e.variant,s:e.seed,p:e.params,l:e.palette,o:e.post,d:e.drift,m:e.moment,n:e.name||void 0};return Vs(JSON.stringify(n))}function Oo(t){if(!t)return null;try{let e=JSON.parse(Gs(t));return!Pe(e)||!e.e?null:I({effect:e.e,variant:e.r,seed:e.s,params:e.p,palette:e.l,post:e.o,drift:e.d,moment:e.m,name:e.n})}catch{return null}}var si="fluidFields";function Hs(t){return!Number.isFinite(t)||t<=0?1/60:Math.min(t,.05)}function js(t){return t&&t!=="auto"?t:Ke()?"lite":"high"}function qs(t,e=Math.random){return t==="auto"?1500+e()*2500:Math.max(0,Number(t)||0)}function Do(t={}){let{container:e=null,canvas:n=null,autoStart:a=!0,effectName:i=si,params:o={},onStats:r=null}=t,s=js(t.quality),l=Qn(),c=null,m=null,u=null,d=null,h=null,f=null,y=null,g=null,b=!1,w=0,p=0,x=!1,S=0,A={},E={};function M(){u&&(u.dispose(),u=null),m||(m=nt(c.gl));let C=be(c.gl,"rgba16f");u=new na(c.gl,m,{mips:c.quality.bloomMips,hdr:C,bloomQuality:c.quality.bloomQuality}),u.resize(c.width,c.height)}function F(C,P){let O=bo(C,c,P||o);return O.initialize(),O.onResize(c.width,c.height),O}function R(C,P){d&&(d.dispose(),d=null),h&&(h.dispose(),h=null),f=null,M(),y=C,d=F(C,P)}function _(C){if(!b)return;if(w=requestAnimationFrame(_),document.visibilityState==="hidden"){p=C;return}let P=p===0?16.67:C-p;p=C,l.tick(P);let O=Hs(P/1e3);jn(O);let he=ze(),pe=typeof performance<"u"?performance.now():Date.now();try{z(O,he)}catch(Je){console.error("UmbralEngine frame error:",Je),G();return}let re=typeof performance<"u"?performance.now():Date.now();c.cpuMs=re-pe,c.sampleFrame(P)&&(d.onResize(c.width,c.height),h&&h.onResize(c.width,c.height)),r&&C-S>500&&(S=C,r(Fe()))}function z(C,P=ze()){let O=1;if(h&&f){f.elapsed+=C;let Ln=Math.min(1,f.elapsed/Math.max(.001,f.duration));O=ko(f.easing||"smooth",Ln),h.setAudioFeatures?.(P),h.update(C,P),h.render(c)}d.setAudioFeatures?.(P),d.update(C,P),d.render(c);let he=h?h.getSceneTarget():null,pe=d.getSceneTarget(),re=g?.palette?.mode,pt=re&&re!=="procedural"?g.post:null,Je=d.getPostParams(),_e=Bo(Je,pt),Ze=P.enabled?d.params?.audio??1:0,He=te(),kt=Number(He.volume?.exposure??.2),on=Number(He.volume?.bloom??.15),Pn=Number(He.kick?.bloomPulse??.18),Ee=He.feedback||{},st=Ln=>Math.min(1,Math.max(0,Number(Ln)||0)),Re={exposure:(_e.exposure??1)*(1+(P.rms*kt+P.kickFlash*kt*.6)*Ze),bloomStrength:(_e.bloomStrength??1)*(1+(P.high*.3+P.rms*on+P.kickFlash*Pn)*Ze),feedback:st((_e.feedback??Ee.amount??.25)+((P.bassFast||0)*Number(Ee.bassZoom??.35)*.22+(P.kickFlash||0)*.12)*Ze),feedbackDecay:Math.min(.999,Math.max(.5,(_e.feedbackDecay??Ee.decay??.92)-(P.kick||0)*Number(Ee.kickDecay??.035)*Ze)),feedbackZoom:Math.max(0,(_e.feedbackZoom??Ee.zoom??.5)+(P.bassFast||0)*Number(Ee.bassZoom??.35)*Ze),feedbackRotation:(_e.feedbackRotation??Ee.rotation??.3)+(P.midFast||0)*Number(Ee.midRotation??.4)*Ze,feedbackWarp:Math.max(0,(_e.feedbackWarp??Ee.warp??.5)+(P.highFast||0)*Number(Ee.highWarp??.25)*Ze)},lt=_o(f?.type);lt&&(Re.feedback=st(Re.feedback+lt.amount),Re.feedbackDecay=Math.min(.985,Re.feedbackDecay+lt.decay),Re.feedbackZoom=Math.max(0,Re.feedbackZoom+lt.zoom));let Ct={..._e,...Re,...A};Number.isFinite(Je.feedbackCap)&&(Ct.feedback=Math.min(Ct.feedback??Je.feedbackCap,Je.feedbackCap)),u.render(he||pe,c.output,{...Ct,transitionType:f?.type||"dissolve",transitionDirection:f?.direction||[1,0],transitionSeed:f?.seed||0,transitionProgress:O},he?pe:null,O),h&&f&&f.elapsed>=f.duration&&(h.dispose(),h=null,f=null)}function q(){x||b||(b=!0,p=0,_(typeof performance<"u"?performance.now():Date.now()))}function G(){b=!1,w&&cancelAnimationFrame(w),w=0}function V(C){return qs(C)}function ne(C){let P={...C||{}};return delete P.variant,delete P.seed,P}function X(C=null){let P=d?d.getParameters():{},O=Mo(y,P.variant??0);return I({...C||g||{},effect:y,variant:O,seed:P.seed??1,params:ne(P)})}function B(C,P,O={}){if(!Z(C))throw new Error(`Efecto GPU desconocido: ${C}`);if(C===y)return P&&d.setParameters(P),g=O.scene?I({...O.scene,effect:C}):X(),d;y&&d&&(E[y]=d.getParameters());let he=V(O.transitionMs??0),pe=d,re=y,pt=F(C,{...o,...E[C]||{},...P||{}});return pe&&he>0?(h&&h.dispose(),h=pe,f={from:re,to:C,elapsed:0,duration:he/1e3,type:O.transitionType||"dissolve",easing:O.transitionEasing||"smooth",direction:O.transitionDirection||[1,0],seed:O.transitionSeed||0}):pe&&(pe.dispose(),f=null,h=null),d=pt,y=C,g=O.scene?I({...O.scene,effect:C}):X(),d}function D(C,P={}){let O=I(C);if(!Z(O.effect))throw new Error(`La escena usa un efecto no-GPU: ${O.effect}`);let he=So(O.effect,O.variant),pe={...An(O),variant:he},re=V(P.transitionMs??0);if(O.effect===y&&d&&re>0){E[y]=d.getParameters();let pt=d,Je=F(O.effect,{...o,...E[O.effect]||{},...pe});return h&&h.dispose(),h=pt,f={from:y,to:O.effect,elapsed:0,duration:re/1e3,type:P.transitionType||"dissolve",easing:P.transitionEasing||"smooth",direction:P.transitionDirection||[1,0],seed:P.transitionSeed||0},d=Je,g=I({...O,effect:O.effect,variant:O.variant,seed:O.seed}),g}return B(O.effect,pe,{...P,scene:O}),g=I({...O,effect:O.effect,variant:O.variant,seed:O.seed}),g}function W(){return d?X():null}function K(C){if(!d)return[];let P=d.setParameters(C);return h&&h.setParameters(C),P.length&&(g=X()),P}function Q(){return d?d.getParameters():{}}function ce(){return d?d.getSchema():{}}function Te(C){if(!c.setQuality(C))return;let P=d?d.getParameters():o;R(y,P)}function Le(C){Object.assign(A,C||{})}function Fe(){return{...c.getStats(),effect:y,particleSize:d?.particleSize||0,particleCount:d?.particleCount||0,activeParticles:d?.particleCount?Math.floor(d.particleCount*(d.params.density??1)):0,transitioning:!!f,transitionFrom:f?.from||null,transitionType:f?.type||null,transitionProgress:f?Math.round(f.elapsed/f.duration*100)/100:1,renderer:"webgl2"}}function ae(){c&&(c.canvas.style.display="block",q())}function Ae(){c&&(G(),h&&(h.dispose(),h=null),f=null,c.canvas.style.display="none")}function rt(C){C.preventDefault(),G(),c.contextLost=!0,c.canvas.dispatchEvent(new CustomEvent("uv:engine-context-lost"))}function Qe(){c.contextLost=!1;let C=y||si,P=(O=0)=>{if(!x){c.refreshExtensions?.();try{let he=d?d.getParameters():o;R(C,he),c.resize(),d.onResize(c.width,c.height),q()}catch(he){if(O<3){setTimeout(()=>P(O+1),120);return}console.error("No se pudo restaurar el contexto WebGL:",he),window.dispatchEvent(new CustomEvent("uv:engine-restore-failed",{detail:{error:he}}))}}};typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>P(0)):P(0)}function L(){x||(x=!0,G(),oe(),d&&d.dispose(),d=null,g=null,h&&h.dispose(),h=null,u&&u.dispose(),u=null,m&&m.dispose(),m=null,c&&(c.canvas.removeEventListener("webglcontextlost",rt),c.canvas.removeEventListener("webglcontextrestored",Qe),c.dispose()),c=null)}c=new Zn({container:e,canvas:n,quality:s,onScaleChange:(C,P)=>{u&&u.resize(C,P),d&&d.onResize(C,P),h&&h.onResize(C,P)}}),c.canvas.addEventListener("webglcontextlost",rt,!1),c.canvas.addEventListener("webglcontextrestored",Qe,!1);function Y(C){let P=C?.detail?.lite??Ke();Te(P?"lite":"high")}window.addEventListener("uv:lite-mode",Y);let oe=()=>window.removeEventListener("uv:lite-mode",Y);try{R(i||si,o)}catch(C){throw u&&u.dispose(),u=null,m&&m.dispose(),m=null,window.removeEventListener("uv:lite-mode",Y),c.dispose(),c=null,C}return a&&q(),{get canvas(){return c?.canvas||null},get gl(){return c?.gl||null},get renderer(){return c},get effect(){return d},get currentEffect(){return y},get currentScene(){return g?I(g):null},get transitioning(){return!!f},get running(){return b},get fpsCounter(){return l},start:q,stop:G,show:ae,hide:Ae,renderFrame:z,setEffect:B,setScene:D,getScene:W,setParameters:K,getParameters:Q,getSchema:ce,setQuality:Te,setPostParams:Le,getStats:Fe,dispose:L}}function ci(t,e){return!(t&&e)}function li(t){t&&(t.parentNode?t.parentNode.removeChild(t):t.remove?.())}function zo(t={}){let e=t.source;if(!e||!e.width||!e.height)return null;let n=t.container||document.body,a=n.ownerDocument||document,i=Math.max(0,Number(t.durationMs)||0),o=t.easing||"ease-in-out",r=t.type||"dissolve",s;try{s=a.createElement("canvas")}catch{return null}s.width=e.width,s.height=e.height,s.className="uv-backend-crossfade",s.setAttribute("aria-hidden","true"),s.style.position="fixed",s.style.inset="0",s.style.width="100%",s.style.height="100%",s.style.zIndex="5",s.style.pointerEvents="none",s.style.opacity="1",s.style.transformOrigin="center",s.style.willChange="opacity, transform, clip-path",s.style.transition=`opacity ${i}ms ${o}, transform ${i}ms ${o}, clip-path ${i}ms ${o}`,r==="wipe"&&(s.style.clipPath="inset(0 0 0 0)");let l;try{l=t.contextFactory?t.contextFactory(s):s.getContext("2d")}catch{l=null}if(!l)return null;try{l.drawImage(e,0,0)}catch{return li(s),null}n.appendChild(s);let c=t.requestFrame||(typeof requestAnimationFrame=="function"?requestAnimationFrame:f=>setTimeout(f,16)),m=t.setTimeoutFn||(typeof setTimeout=="function"?setTimeout:f=>f()),u=!1,d=!1;function h(){d||(d=!0,r==="zoom"?(s.style.transform="scale(1.08)",s.style.opacity="0"):r==="wipe"?s.style.clipPath="inset(0 0 0 100%)":s.style.opacity="0")}return{canvas:s,finish(){u||(u=!0,c(()=>c(h)),m(h,80),m(()=>li(s),i+160))},cancel(){u||(u=!0,li(s))}}}var En=null,Vo=null,Dt=null,ye=null,Ve=null,Sn=null,H=null,aa=null,ht=null,Xe=null,oa={isLite:!1},Tt=!1,Uo=null,zt=null,$s=Ja();function ui(){oa={...oa,isLite:Ke()}}function Ws(){ht&&(ht.style.display="none"),Ve&&Ve.stop()}function Go(){ht&&(ht.style.display="block")}function Ho(){return document.querySelector("#generator main")||document.body}function Ks(){return H?.canvas&&H.canvas.style.display!=="none"?H.canvas:ht&&ht.style.display!=="none"?ht:H?.canvas||ht}function jo(t){zt&&(zt.cancel(),zt=null);let e=Ks();e&&(zt=zo({source:e,durationMs:t.transitionMs,easing:Po(t.transitionEasing),type:t.transitionType,container:document.body}))}function ia(){zt&&(zt.finish(),zt=null)}function qo(t,e={}){if(!ye)return{transitionMs:0};if(e.transitionMs===0)return{...e,transitionMs:0};if(e.transitionType&&Number.isFinite(Number(e.transitionMs)))return{...e};let n=Z(ye),a=Z(t),i=sa(),o=I({effect:t,variant:Be(t)}),r=Lo({from:i,to:o,audio:ze(),lastType:Uo,sameBackend:n===a});return Uo=r.type,{...r,transitionMs:e.transitionMs==="auto"||e.transitionMs==null?r.durationMs:e.transitionMs,transitionType:e.transitionType||r.type,transitionEasing:e.transitionEasing||r.easing,transitionDirection:e.transitionDirection||r.direction,transitionSeed:e.transitionSeed??r.seed}}function mi(t,e=null,n={}){if(!Zt[t]){console.warn("Efecto GPU no encontrado:",t);return}if(En&&Ws(),aa=e||aa||Ho(),H){let a=H.currentEffect===t,i=H.running;H.setEffect(t,void 0,{transitionMs:a||!i?0:n.transitionMs??1e3,transitionType:n.transitionType,transitionEasing:n.transitionEasing,transitionDirection:n.transitionDirection,transitionSeed:n.transitionSeed}),H.show(),Sn=H.fpsCounter}else{try{H=Do({container:aa,effectName:t,quality:Ke()?"lite":"auto"})}catch(a){console.error("No se pudo iniciar el motor GPU:",a),H=null,typeof window<"u"&&typeof window.dispatchEvent=="function"&&window.dispatchEvent(new CustomEvent("uv:engine-unavailable",{detail:{effectName:t,error:a}}));return}Sn=H.fpsCounter}Dt=null,ye=t,Xe=H?.getScene?.()||I({effect:t,variant:Be(t)}),Tt&&H&&H.stop()}function Ys(t,e=null){if(typeof p5>"u"){console.warn("p5.js no est\xE1 cargado \u2014 el visualizador requiere p5");return}if(dt[t]||(console.warn("Efecto no encontrado:",t),t="tunnel"),H&&H.hide(),Go(),ui(),!En){En=new p5(n=>{n.setup=function(){let a=n.createCanvas(window.innerWidth,window.innerHeight),i=Ho();a&&a.elt&&i&&a.elt.parentNode!==i&&i.appendChild(a.elt),ht=a&&a.elt?a.elt:null;let o=$s.isMobile?1:1.5;n.pixelDensity(Math.min(window.devicePixelRatio||1,o)),n.colorMode(n.HSB,360,100,100),n.stroke(255),n.noFill()},n.windowResized=function(){n.resizeCanvas(window.innerWidth,window.innerHeight)},ui(),ye=t,Xe=I({effect:t,variant:Be(t)}),Vo=n,Dt=dt[t](n),Sn=Qn(),Ve=vo({targetFps:60,fpsCounter:Sn,onFrame:()=>{Dt&&Dt.draw&&(oa.variant=Xe?.variant,Dt.draw(oa))}}),Ve.start(),Tt&&Ve.stop(),n.draw=function(){}},e||aa||null);return}$o(t)}function ra(t="tunnel",e=null){if(Z(t)){mi(t,e);return}Ys(t,e)}function $o(t,e={}){let n=Z(t);if(!n&&!dt[t]){console.warn("Efecto no encontrado:",t);return}let a=qo(t,e),i=Z(ye);if(!!ye&&ci(i,n)&&a.transitionMs>0&&jo(a),n){mi(t,null,a),ia();return}if(!En){ra(t),ia();return}H&&H.hide(),Go(),ui();let r=Vo||En;ye=t,Dt=dt[t](r),Xe=I({effect:t,variant:Be(t)}),Ve&&!Ve.isRunning()&&!Tt&&Ve.start(),Tt&&H&&H.stop(),ia()}function di(t,e={}){let n=I(t);if(!Z(n.effect)&&!dt[n.effect])return console.warn("Efecto no encontrado:",n.effect),null;let a=qo(n.effect,e),i=Z(ye),o=Z(n.effect);return o?(!!ye&&ci(i,o)&&a.transitionMs>0&&jo(a),mi(n.effect,null,a),H&&H.setScene(n,a),ye=n.effect,Dt=null,Xe=n,ia(),n):($o(n.effect,a),ye=n.effect,Xe=n,n)}function sa(){return ye?Z(ye)&&H?(Xe=H.getScene(),Xe):Xe&&Xe.effect===ye?I(Xe):I({effect:ye,variant:Be(ye)}):null}function Wo(t){return Tt=!!t,Tt?(H&&H.stop(),Ve&&Ve.stop()):Z(ye)&&H?H.show():Ve&&Ve.start(),Tt}function Ko(){return Tt}function Ft(t){return H?H.setParameters(t):[]}function nn(){return H?H.getParameters():{}}function Yo(){return H?H.getSchema():{}}function la(){return H?H.getStats():null}function fi(){return H}function Xo(){return H?H.fpsCounter:Sn}var ca=null,Qo=!1,ua=null;function Jo(t,e,n){if(hi(),!e||e.length===0){console.warn("No hay efectos disponibles para transici\xF3n");return}ua=n,Qo=!0;let a=0;ca=setInterval(()=>{ua&&(a=(a+1)%e.length,ua(e[a]))},t)}function hi(){ca&&(clearInterval(ca),ca=null),Qo=!1,ua=null}var pi=["1","2","3","4","5","6","7","8","9","0","-","="],Xs={tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",particles:"Part\xEDculas",waves:"Olas",fractal:"Fractal",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"Fractal Glitch",waveGlitch:"Wave Glitch",sacredGeometry:"Geometr\xEDa Sagrada",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang",fluidFields:"Fluid Fields",organicStructures:"Organic Structures",mathematicalForms:"Mathematical Forms",temporalVeil:"Temporal Veil"};function tr(t,e,n,a={}){if(!t||!e)return null;let i={...Xs,...a.labels||{}},o=Object.keys(e),r=Array.isArray(a.order)&&a.order.length>0?a.order.filter(y=>o.includes(y)).concat(o.filter(y=>!a.order.includes(y))):o.sort(),s=Js(),l=new Map,c=new Set(a.classicNames||[]);for(let y of r){let g=document.createElement("button");if(g.className=`thumb${c.has(y)?" is-classic":""}`,g.type="button",g.setAttribute("aria-label",i[y]||y),g.setAttribute("aria-pressed","false"),g.dataset.effectName=y,c.has(y)){let S=document.createElement("span");S.className="thumb-classic-badge",S.textContent="Cl\xE1sico",g.appendChild(S)}let b=pi[l.size];if(b){let S=document.createElement("span");S.className="thumb-key",S.textContent=b,g.appendChild(S)}let w=document.createElement("span");if(w.className="thumb-label",w.textContent=i[y]||y,g.appendChild(w),!s){let S=document.createElement("canvas");S.width=80,S.height=80,g.appendChild(S)}g.addEventListener("click",()=>n?.(y)),t.appendChild(g);let p=g.querySelector("canvas");if(l.set(y,{btn:g,preview:p}),p){let S=e[y],A=p.getContext("2d");if(A&&S)try{if(typeof S.preview=="function")S.preview(A,p.width,p.height,.6);else{let E=Zo(p),M=S(E);for(let F=0;F<4;F++)M.draw()}}catch{}}let x=e[y]?.thumbnail;if(p&&x){let S=p.getContext("2d"),A=document.createElement("img");A.onload=()=>{if(!S)return;let E=p.width,M=Math.max(E/A.width,E/A.height),F=A.width*M,R=A.height*M;S.globalCompositeOperation="source-over",S.fillStyle="#04040a",S.fillRect(0,0,E,E),S.drawImage(A,(E-F)/2,(E-R)/2,F,R)},A.src=x}}let m=null,u=null,d=y=>{h(),u=y;let{preview:g}=l.get(y)||{},b=e[y];if(!g||!b||b.thumbnail)return;if(typeof b.preview=="function"){let M=g.getContext("2d"),F=0,R=_=>{if(u===y){try{b.preview(M,g.width,g.height,_/1e3)}catch{return}F=requestAnimationFrame(R)}};F=requestAnimationFrame(R),m=()=>{u=null,cancelAnimationFrame(F)};return}let w=Zo(g),p=b(w),x=0,S=1e3/5,A=0,E=M=>{if(u===y){if(M-x>=S){x=M;try{p.draw()}catch{return}}A=requestAnimationFrame(E)}};A=requestAnimationFrame(E),m=()=>{u=null,cancelAnimationFrame(A)}},h=()=>{m&&m(),m=null};return{highlight:y=>{if(l.has(y)){for(let[g,{btn:b}]of l)b.setAttribute("aria-pressed",g===y?"true":"false");d(y)}},stopPreview:h,getNames:()=>r,getKey:y=>{let g=r.indexOf(y);return g>=0&&g<pi.length?pi[g]:null},destroy:()=>{h(),t.innerHTML=""}}}function Zo(t){let e=t.getContext("2d"),n=t.width,a=t.height,i=()=>{},o={mode:"RGB",maxR:255,maxG:255,maxB:255},r={on:!1,r:0,g:0,b:0,a:255};return{width:n,height:a,background:(s,l)=>{let c=typeof l=="number"?l:255;e.fillStyle=`rgba(0, 0, 0, ${c/255})`,e.fillRect(0,0,n,a)},noFill:()=>{r.on=!1,e.fillStyle="transparent"},fill:(s,l,c,m)=>{r.on=!0,r.r=s,r.g=l,r.b=c,r.a=m??255,e.fillStyle=er(o,s,l,c,r.a)},stroke:(s,l,c,m)=>{e.strokeStyle=er(o,s,l,c,m??255)},strokeWeight:s=>{e.lineWidth=s},colorMode:(s,l,c,m)=>{o.mode=s,o.maxR=l??255,o.maxG=c??l??255,o.maxB=m??l??255},translate:(s,l)=>{e.translate(s,l)},push:()=>{e.save()},pop:()=>{e.restore()},rotate:s=>{e.rotate(s)},ellipse:(s,l,c,m)=>{e.beginPath(),e.ellipse(s,l,c/2,m/2,0,0,Math.PI*2),r.on&&e.fill(),e.stroke()},line:(s,l,c,m)=>{e.beginPath(),e.moveTo(s,l),e.lineTo(c,m),e.stroke()},point:(s,l)=>{e.fillRect(s,l,1,1)},rect:(s,l,c,m)=>{e.strokeRect(s,l,c,m),r.on&&e.fillRect(s,l,c,m)},beginShape:i,endShape:i,vertex:(s,l)=>{e.lineTo(s,l)},PI:Math.PI,TWO_PI:Math.PI*2,HALF_PI:Math.PI/2,HSB:"HSB",RGB:"RGB",DEGREES:"degrees",RADIANS:"radians",createCanvas:i}}function er(t,e,n,a,i){let o=(r,s)=>s===255?r:r/s*255;return t.mode==="HSB"?Qs(e,n,a,i):`rgba(${o(e,t.maxR)}, ${o(n,t.maxG)}, ${o(a,t.maxB)}, ${i/255})`}function Qs(t,e,n,a){t=(t%360+360)%360/360,e=Math.min(1,Math.max(0,e/100));let i=Math.min(1,Math.max(0,n/100)),o=Math.floor(t*6),r=t*6-o,s=i*(1-e),l=i*(1-r*e),c=i*(1-(1-r)*e),m,u,d;switch(o%6){case 0:m=i,u=c,d=s;break;case 1:m=l,u=i,d=s;break;case 2:m=s,u=i,d=c;break;case 3:m=s,u=l,d=i;break;case 4:m=c,u=s,d=i;break;case 5:m=i,u=s,d=l;break}return`rgba(${Math.round(m*255)}, ${Math.round(u*255)}, ${Math.round(d*255)}, ${a/255})`}function Js(){try{let t=navigator.deviceMemory;if(typeof t=="number"&&t<4)return!0;let e=navigator.hardwareConcurrency;if(typeof e=="number"&&e<4)return!0;let n=navigator.connection;if(n&&n.saveData)return!0}catch{}return!1}var nr={play:["M8 5.5v13l11-6.5z"],pause:["M8 5v14","M16 5v14"],prev:["M18 6l-9 6 9 6z","M6 6v12"],next:["M6 6l9 6-9 6z","M18 6v12"],mic:["M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3z","M6 11a6 6 0 0 0 12 0","M12 17v4","M9 21h6"],camera:["M4 8h3l2-2h6l2 2h3v11H4z","M12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"],share:["M12 16V4","M7 9l5-5 5 5","M5 14v5h14v-5"],bookmark:["M6 4h12v17l-6-4-6 4z"],expand:["M4 9V4h5","M20 9V4h-5","M4 15v5h5","M20 15v5h-5"],collapse:["M9 4v5H4","M15 4v5h5","M9 20v-5H4","M15 20v-5h5"],chevron:["M8 10l4 4 4-4"],sliders:["M4 7h10","M18 7h2","M4 12h4","M12 12h8","M4 17h12","M20 17h0","M16 5v4","M10 10v4","M16 15v4"],cube:["M12 3l8 4.5v9L12 21l-8-4.5v-9z","M12 12l8-4.5","M12 12L4 7.5","M12 12v9"],wave:["M3 14c3 0 3-6 6-6s3 8 6 8 3-6 6-6"],circle:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],dice:["M5 5h14v14H5z","M9 9h.01","M15 9h.01","M12 12h.01","M9 15h.01","M15 15h.01"],reset:["M4 10a8 8 0 1 1 2 7","M4 4v6h6"],close:["M6 6l12 12","M18 6L6 18"],menu:["M4 7h16","M4 12h16","M4 17h16"],grid:["M4 4h6v6H4z","M14 4h6v6h-6z","M4 14h6v6H4z","M14 14h6v6h-6z"],info:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 11v5","M12 8h.01"],moon:["M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"],trash:["M5 7h14","M9 7V5h6v2","M7 7l1 13h8l1-13"],sparkle:["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"],external:["M14 4h6v6","M20 4l-9 9","M11 5H5v14h14v-6"]};function fe(t,e=16){let n="http://www.w3.org/2000/svg",a=document.createElementNS(n,"svg");a.setAttribute("viewBox","0 0 24 24"),a.setAttribute("width",String(e)),a.setAttribute("height",String(e)),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),a.setAttribute("aria-hidden","true"),a.classList.add("uv-icon");let i=nr[t]||nr.circle;for(let o of i){let r=document.createElementNS(n,"path");r.setAttribute("d",o),a.appendChild(r)}return a}var Zs=new Set(["seed"]),ar=["Forma","Movimiento","Apariencia","Comportamiento"],el={Forma:"cube",Movimiento:"wave",Apariencia:"circle",Comportamiento:"sliders"};function ir(t,{onChange:e=null,emptyText:n=null}={}){if(!t)return{refresh(){},destroy(){}};let a=document.createElement("div");a.className="uv-params-list",a.id="effect-params-list";let i=document.createElement("div");i.className="uv-params-actions";let o=document.createElement("button");o.type="button",o.className="uv-btn uv-btn-quiet",o.append(fe("reset",14),document.createTextNode("Reiniciar")),i.appendChild(o),t.append(a,i),t.hidden=!0;let r=null,s={};function l(){e&&e(nn())}function c(f,y,g){let b=document.createElement("div");b.className="uv-param-row";let w=document.createElement("label");w.textContent=y.label||f,w.htmlFor=`uv-param-${f}`;let p=document.createElement("input");p.type="range",p.id=`uv-param-${f}`,p.min=String(y.min??0),p.max=String(y.max??1),p.step=y.type==="int"?"1":"0.01",p.value=String(g),f==="hue"&&(p.dataset.kind="hue");let x=()=>{let A=Number(p.min)||0,E=Number(p.max)||1,M=E===A?0:(Number(p.value)-A)/(E-A)*100;p.style.setProperty("--fill",`${M}%`)};x();let S=document.createElement("span");return S.className="uv-param-value",S.textContent=y.type==="int"?String(g):Number(g).toFixed(2),p.addEventListener("input",()=>{let A=Number(p.value);Ft({[f]:A}),S.textContent=y.type==="int"?String(A):A.toFixed(2),x(),l()}),b.append(w,p,S),b}function m(f,y,g){let b=document.createElement("div");b.className="uv-param-row uv-param-toggle";let w=document.createElement("label");w.textContent=y.label||f,w.htmlFor=`uv-param-${f}`;let p=document.createElement("span");p.className="uv-switch";let x=document.createElement("input");x.type="checkbox",x.id=`uv-param-${f}`,x.checked=!!g;let S=document.createElement("span");return S.className="uv-switch-track",p.append(x,S),x.addEventListener("change",()=>{Ft({[f]:x.checked}),l()}),b.append(w,p),b}function u(f,y){let g=document.createElement("div");g.className="uv-param-row uv-param-seed";let b=document.createElement("label");b.textContent=f.label||"Seed";let w=document.createElement("span");w.className="uv-seed-value",w.textContent=String(y);let p=document.createElement("button");return p.type="button",p.className="uv-btn uv-btn-icon",p.title="Nueva seed",p.setAttribute("aria-label","Nueva seed"),p.appendChild(fe("dice",15)),p.addEventListener("click",()=>{let x=Math.floor(Math.random()*1e5);Ft({seed:x}),w.textContent=String(x),l()}),g.append(b,w,p),g}function d(f,y,g){let b=document.createElement("section");b.className="uv-param-group";let w=document.createElement("button");w.type="button",w.className="uv-param-group-head",w.setAttribute("aria-expanded","true"),w.append(fe(el[f]||"sliders",14));let p=document.createElement("span");p.textContent=f,w.appendChild(p),w.appendChild(fe("chevron",14));let x=document.createElement("div");x.className="uv-param-group-body";for(let[S,A]of y)A.type==="boolean"?x.appendChild(m(S,A,g[S]??A.default)):Zs.has(S)?x.appendChild(u(A,g[S]??A.default)):x.appendChild(c(S,A,g[S]??A.default));return w.addEventListener("click",()=>{let S=w.getAttribute("aria-expanded")!=="false";w.setAttribute("aria-expanded",String(!S)),x.hidden=S}),b.append(w,x),b}function h(){a.innerHTML="",s=Yo();let f=nn(),y=Object.entries(s);if(i.hidden=y.length===0,y.length===0){let w=document.createElement("p");w.className="uv-params-empty",w.textContent=n||"Este efecto no expone par\xE1metros en vivo.",a.appendChild(w);return}let g=new Map;for(let[w,p]of y){let x=p.group||"Par\xE1metros";g.has(x)||g.set(x,[]),g.get(x).push([w,p])}let b=[...g.keys()].sort((w,p)=>{let x=ar.indexOf(w),S=ar.indexOf(p);return(x<0?99:x)-(S<0?99:S)});for(let w of b)a.appendChild(d(w,g.get(w),f))}return o.addEventListener("click",()=>{if(!r)return;let f={};for(let[y,g]of Object.entries(s))f[y]=g.default;Ft(f),h(),l()}),{refresh(f){if(r=f,!f||!Z(f)){t.hidden=!0,a.innerHTML="",s={};return}t.hidden=!1,h()},getEffectName(){return r},destroy(){t.hidden=!0,a.innerHTML=""}}}var tl=[{label:"Kick",path:"kick.depth",min:0,max:1.5,step:.01,digits:2},{label:"Retumbe",path:"kick.decaySec",min:.4,max:2.5,step:.05,digits:2},{label:"Sensibilidad",path:"kick.sensitivity",min:.2,max:3,step:.05,digits:2},{label:"Torsi\xF3n",path:"midFlow.twist",min:0,max:.6,step:.01,digits:2},{label:"Shimmer",path:"highShimmer.porosity",min:0,max:1.5,step:.01,digits:2},{label:"Volumen",path:"volume.exposure",min:0,max:.8,step:.01,digits:2},{label:"Din\xE1mica",path:"dynamics.autoGain",min:0,max:1,step:.01,digits:2}];function nl(t,e){return e.split(".").reduce((n,a)=>n==null?n:n[a],t)}function or(t){if(!t)return{refresh(){}};let e=document.createElement("section");e.className="uv-audio-panel";let n=document.createElement("div");n.className="uv-audio-head",n.append(fe("wave",14));let a=document.createElement("span");a.textContent="Audio reactivo",n.appendChild(a);let i=document.createElement("button");i.type="button",i.className="uv-btn uv-btn-icon",i.title="Reiniciar audio",i.setAttribute("aria-label","Reiniciar audio"),i.appendChild(fe("reset",14)),i.addEventListener("click",()=>{Li(),p()}),n.appendChild(i),e.appendChild(n);let o=document.createElement("div");o.className="uv-audio-body",e.appendChild(o);function r(A,E,M,F){let R=document.createElement("div");R.className="uv-param-row uv-audio-row";let _=document.createElement("label");_.textContent=A;let z=document.createElement("select");z.className="uv-select";for(let[q,G]of E){let V=document.createElement("option");V.value=q,V.textContent=G,q===M&&(V.selected=!0),z.appendChild(V)}return z.addEventListener("change",()=>F(z.value)),R.append(_,z),o.appendChild(R),z}function s(A,E){let M=document.createElement("div");M.className="uv-param-row";let F=document.createElement("label");F.textContent=A.label;let R=document.createElement("input");R.type="range",R.min=String(A.min),R.max=String(A.max),R.step=String(A.step),R.value=String(E);let _=document.createElement("span");_.className="uv-param-value",_.textContent=Number(E).toFixed(A.digits);let z=()=>{let q=(Number(R.value)-A.min)/(A.max-A.min)*100;R.style.setProperty("--fill",`${q}%`)};z(),R.addEventListener("input",()=>{let q=Number(R.value);$t(A.path,q),_.textContent=q.toFixed(A.digits),z()}),M.append(F,R,_),o.appendChild(M)}let l=document.createElement("div");l.className="uv-param-row uv-audio-row";let c=document.createElement("label");c.textContent="BPM";let m=document.createElement("span");m.className="uv-bpm-wrap";let u=document.createElement("input");u.type="number",u.min="60",u.max="200",u.step="1",u.className="uv-number";let d=document.createElement("button");d.type="button",d.className="uv-btn uv-btn-quiet",d.textContent="Auto",m.append(u,d),l.append(c,m),o.appendChild(l);function h(){let A=te().sync?.bpm,E=typeof A!="number";u.value=String(E?te().sync?.fallbackBpm??128:A),u.disabled=E,d.textContent=E?"Auto":"Manual",d.classList.toggle("is-on",E),d.setAttribute("aria-pressed",String(E)),d.title=E?"BPM autom\xE1tico \xB7 click para fijar manual":"BPM manual \xB7 click para volver a autom\xE1tico"}u.addEventListener("change",()=>{let A=Math.max(60,Math.min(200,Number(u.value)||128));$t("sync.bpm",A),h()}),d.addEventListener("click",()=>{if(typeof te().sync?.bpm=="number")$t("sync.bpm","auto");else{let E=ze().bpm||te().sync?.fallbackBpm||128;$t("sync.bpm",Math.round(E))}h()});let f=document.createElement("div");f.className="uv-audio-status";let y=document.createElement("span");y.className="uv-audio-status-text";let g=document.createElement("span");g.className="uv-phase-track";let b=document.createElement("span");b.className="uv-phase-fill",g.appendChild(b);let w=document.createElement("span");w.className="uv-kick-dot",f.append(w,y,g),e.appendChild(f);function p(){o.replaceChildren(),h();let A=te().sync?.mode||"grid";r("Sincron\xEDa",[["grid","Grilla 4/4"],["kick","Kick real"],["off","Off"]],A,E=>$t("sync.mode",E)),o.appendChild(l);for(let E of tl)s(E,Number(nl(te(),E.path)??E.min));h()}t.appendChild(e),p();let x=0;function S(){let A=performance.now();if(A-x<120)return;x=A;let E=ze(),M=E.syncMode==="grid"?"4/4":E.syncMode==="kick"?"kick":"off",F=E.bpm?Math.round(E.bpm):"\u2014",R=Math.round((E.tempoConfidence||0)*100);y.textContent=`${M} \xB7 ${F} BPM \xB7 ${R}%`,b.style.width=`${Math.max(0,Math.min(1,E.beatPhase||0))*100}%`,w.style.transform=`scale(${1+Math.min(1.4,E.kick||0)*.9})`,w.classList.toggle("is-hit",(E.kick||0)>.35)}return{refresh:S,rebuild:p}}var Mn=42;function rr(t){if(!t)return{start(){},stop(){}};let e=156,n=34,a=Math.min(window.devicePixelRatio||1,2);t.width=Math.round(e*a),t.height=Math.round(n*a),t.style.width=`${e}px`,t.style.height=`${n}px`;let i=t.getContext("2d");if(!i)return{start(){},stop(){}};i.scale(a,a);let o=new Float32Array(Mn),r=0,s=!1,l=0;function c(u){return u<.3?"187, 140, 255":u<.68?"137, 176, 255":"226, 221, 242"}function m(u){if(!s||(r=requestAnimationFrame(m),u-l<24))return;l=u;let d=Bi(),h=ze(),f=!!d&&h.enabled,y=e,g=n;i.clearRect(0,0,y,g);let b=1.4,w=(y-b*(Mn-1))/Mn,p=g-1;for(let M=0;M<Mn;M++){let F=M/(Mn-1),R=Math.pow(F,1.9),_=d?Math.min(d.length-1,Math.floor(R*d.length*.58)+1):0,z=d?d[_]/255:0;f&&(z=Math.pow(z,.78)),o[M]=Math.max(z,o[M]*.9);let q=Math.max(f?1.2:.8,z*(g-4)),G=M*(w+b),V=c(F);if(i.fillStyle=`rgba(${V}, ${f?.78:.22})`,i.fillRect(G,p-q,w,q),f&&o[M]>.04){let ne=p-o[M]*(g-4);i.fillStyle=`rgba(${V}, 0.95)`,i.fillRect(G,Math.max(0,ne-1),w,1)}}let x=g-4,S=["187, 140, 255","137, 176, 255","226, 221, 242"],A=[h.bass,h.mid,h.high],E=y/3;for(let M=0;M<3;M++){i.fillStyle="rgba(255, 255, 255, 0.08)",i.fillRect(M*E,x,E-2,2);let F=f?Math.min(1,A[M]/1.2):0;i.fillStyle=`rgba(${S[M]}, ${f?.95:.2})`,i.fillRect(M*E,x,Math.max(0,(E-2)*F),2)}}return{start(){s||(s=!0,l=0,r=requestAnimationFrame(m))},stop(){s=!1,r&&cancelAnimationFrame(r),r=0},destroy(){this.stop(),i.clearRect(0,0,e,n)}}}var gi="umbral-vision:presets",al="umbral-vision:presets:backup",Ut={data:[],warned:!1};function sr(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function il(t){if(!t||typeof t!="object")return null;let e=t.state&&typeof t.state=="object"?t.state:{},n;try{n=e.scene?Mt(e.scene):wn(e,{id:t.id,name:t.name,createdAt:t.createdAt})}catch{return null}let a=t.id||n.id,i=I({...n,id:a,name:t.name||n.name,createdAt:t.createdAt||n.createdAt,updatedAt:n.updatedAt||t.createdAt||new Date().toISOString()});return{...t,id:a,name:t.name||i.name,createdAt:t.createdAt||i.createdAt,state:{...e,effect:e.effect||i.effect,interval:e.interval??null,audioEnabled:!!e.audioEnabled,params:e.params===void 0?null:e.params,scene:i}}}function bi(){return[...an()].sort((e,n)=>String(n.createdAt).localeCompare(String(e.createdAt)))}function vi(t,e){if(!t||!e)return null;let n=String(t).trim();if(!n)return null;let a=an(),i=e.presetId||sr(),o=e.scene?Mt(e.scene):wn(e,{id:i,name:n}),r=I({...o,id:i,name:n,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}),s={id:i,name:n,state:{effect:e.effect||r.effect,interval:e.interval??null,audioEnabled:!!e.audioEnabled,params:e.params===void 0?null:e.params,scene:r},createdAt:r.createdAt},l=a.findIndex(c=>c.id===i);return l>=0?a[l]=s:a.push(s),Fn(a),s}function ma(t,e,n={}){return e?vi(t,{effect:e.effect,interval:n.interval??null,audioEnabled:!!n.audioEnabled,params:An(e),scene:e,presetId:e.id}):null}function lr(t="manual"){try{let e=localStorage.getItem(gi);if(!e)return 0;let n=JSON.parse(e);return!Array.isArray(n)||n.length===0?0:(localStorage.setItem(al,JSON.stringify({at:new Date().toISOString(),reason:t,presets:n})),n.length)}catch{return 0}}function cr(t){if(typeof t!="function")return 0;let e=an(),n=e.filter(t),a=e.length-n.length;return a>0&&Fn(n),a}function ur(t,{replace:e=!1}={}){let n=e?[]:an(),a=0;return(t||[]).forEach((i,o)=>{if(!i)return;let r=I(i),s=r.id||sr(),l={id:s,name:r.name||`Nocturne ${o+1}`,state:{effect:r.effect,interval:null,audioEnabled:!1,params:An(r),scene:I({...r,id:s})},createdAt:new Date(Date.now()-o*1e3).toISOString()},c=n.findIndex(m=>m.id===s);c>=0?n[c]=l:n.push(l),a++}),a>0&&Fn(n),{added:a,total:n.length}}function mr(t){let e=an(),n=e.findIndex(a=>a.id===t);return n<0?!1:(e.splice(n,1),Fn(e),!0)}function Tn(){return an().map(t=>t.state?.scene).filter(Boolean)}function an(){let t=[];try{let n=localStorage.getItem(gi);if(n){let a=JSON.parse(n);Array.isArray(a)&&(t=a)}}catch{return Ut.data.slice()}let e=t.map(il).filter(Boolean);try{let n=JSON.stringify(t),a=JSON.stringify(e);t.length&&n!==a&&Fn(e)}catch{}return Ut.data=e.slice(),e}function Fn(t){try{localStorage.setItem(gi,JSON.stringify(t)),Ut.data=t.slice(),Ut.warned=!1}catch{Ut.data=t.slice(),Ut.warned||(Ut.warned=!0,typeof window<"u"&&window.dispatchEvent(new CustomEvent("uv:toast",{detail:{text:"Los presets no persistir\xE1n al cerrar esta ventana",duration:3500}})))}}var dr="umbral-vision-pack",fr=1;function hr(t,{name:e="Umbral Vision",includeThumbnails:n=!1}={}){let a=(t||[]).map(i=>{let o=I(i),r={id:o.id,scene:o};return n&&i.thumbnail&&(r.thumbnail=i.thumbnail),r});return{format:dr,version:fr,name:String(e||"Umbral Vision"),createdAt:new Date().toISOString(),count:a.length,scenes:a}}function pr(t){return JSON.stringify(t,null,2)}function ol(t){let e=typeof t=="string"?JSON.parse(t):t;if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Pack inv\xE1lido: se esperaba un objeto");if(e.format!==dr)throw new Error(`Pack inv\xE1lido: formato "${e.format||"desconocido"}"`);if(Number(e.version)>fr)throw new Error(`Pack con versi\xF3n ${e.version} no soportada`);if(!Array.isArray(e.scenes))throw new Error("Pack inv\xE1lido: falta la lista de escenas");return e}function gr(t,e=[]){let n=ol(t),a=new Set(e.map(String)),i=[],o=[],r=[];for(let s of n.scenes)try{let l=s&&s.scene?s.scene:s,c=Mt(l),m=c.id||St("imp");if(a.has(String(m))){o.push(m);continue}let u=I({...c,id:m,thumbnail:void 0});i.push(u),a.add(String(m))}catch(l){r.push({item:s,error:l.message})}return{pack:{name:n.name,version:n.version},added:i.length,skipped:o.length,failed:r.length,scenes:i,skippedIds:o,errors:r}}var yi=[{name:"abyss",hue:.56,saturation:.9},{name:"ember",hue:.05,saturation:.95},{name:"acid",hue:.22,saturation:.85},{name:"ultraviolet",hue:.78,saturation:.95},{name:"ice",hue:.48,saturation:.7},{name:"blood",hue:.98,saturation:.9},{name:"sand",hue:.11,saturation:.65}],xi=Object.freeze({fluidFields:{variants:["membrane","torus","ribbon","smoke","swarm","vortex"],params:{density:{min:.55,max:1,default:.9,sigma:.09},speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.35,max:1.1,default:.62,sigma:.14},complexity:{min:.3,max:1,default:.62,sigma:.13},turbulence:{min:.2,max:1.2,default:.55,sigma:.16},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.45,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.68,sigma:.22},particleSize:{min:.7,max:1.8,default:1,sigma:.18},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.98,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},organicStructures:{variants:["knot","cell","coral","biomech","bioweb"],params:{speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.08,max:.6,default:.26,sigma:.09},frequency:{min:.6,max:3,default:1.35,sigma:.35},twist:{min:0,max:1,default:.2,sigma:.2},hue:{min:0,max:1,default:.53,sigma:.16},saturation:{min:.45,max:1,default:.95,sigma:.08},glow:{min:.4,max:2,default:.95,sigma:.24},opacity:{min:.35,max:1,default:.85,sigma:.12},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.95,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08},scale:{min:2.5,max:10,default:6.5,sigma:1.6},warp:{min:0,max:1,default:.35,sigma:.16},filament:{min:0,max:1,default:.65,sigma:.18}}},mathematicalForms:{variants:["mandelbulb"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},power:{min:4,max:11,default:7.6,sigma:1.1},warp:{min:0,max:1.2,default:.35,sigma:.2},detail:{min:.25,max:.9,default:.55,sigma:.14},hue:{min:0,max:1,default:.58,sigma:.16},saturation:{min:.4,max:1,default:.85,sigma:.1},glow:{min:.4,max:2,default:.95,sigma:.24},bloom:{min:.2,max:1.6,default:.58,sigma:.2},exposure:{min:.55,max:1.4,default:.88,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},temporalSystems:{variants:["veil","echo","smear","tunnel","datamosh"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},decay:{min:.82,max:.985,default:.93,sigma:.025},zoom:{min:.2,max:.9,default:.55,sigma:.14},rotation:{min:-.8,max:.8,default:.45,sigma:.2},warp:{min:.1,max:1.2,default:.55,sigma:.18},density:{min:.1,max:.9,default:.3,sigma:.12},hue:{min:0,max:1,default:.62,sigma:.16},saturation:{min:.4,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.85,sigma:.22},bloom:{min:.25,max:1.8,default:.7,sigma:.2},exposure:{min:.6,max:1.5,default:.95,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},kineticGeometry:{variants:["tunnel","spiral","mandala","sacred","flower","lineLattice"],params:{pattern:{min:0,max:2,default:1,sigma:.7},layers:{min:1,max:6,default:4,sigma:1.1},points:{min:4,max:32,default:6,sigma:3.5},density:{min:.35,max:1,default:.92,sigma:.12},speed:{min:.3,max:2,default:1,sigma:.22},complexity:{min:0,max:1,default:.55,sigma:.18},lineWidth:{min:.4,max:2.4,default:1.45,sigma:.3},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.2,max:1,default:.55,sigma:.16},glow:{min:.4,max:2.4,default:1.25,sigma:.3},bloom:{min:.3,max:1.8,default:.92,sigma:.24},exposure:{min:.6,max:1.5,default:1,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},fractalGrowth:{variants:["tree","glitch","coral","tendril","lightning"],params:{branches:{min:3,max:8,default:6,sigma:1.4},depth:{min:4,max:8,default:7,sigma:1.2},spread:{min:.3,max:1.4,default:.8,sigma:.2},complexity:{min:.2,max:1,default:.7,sigma:.16},speed:{min:.4,max:2,default:1,sigma:.2},lineWidth:{min:.5,max:2.2,default:1,sigma:.28},hue:{min:0,max:1,default:.72,sigma:.14},saturation:{min:.25,max:1,default:.65,sigma:.14},glow:{min:.5,max:2.4,default:1.2,sigma:.3},bloom:{min:.3,max:1.8,default:.9,sigma:.24},exposure:{min:.6,max:1.5,default:1,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}}}),rl={bloom:{min:.25,max:1.8,default:.8,sigma:.2},exposure:{min:.65,max:1.4,default:.98,sigma:.14},vignette:{min:.25,max:.8,default:.55,sigma:.1},grain:{min:.008,max:.06,default:.028,sigma:.01},aberration:{min:.002,max:.035,default:.014,sigma:.006},feedback:{min:.08,max:.55,default:.25,sigma:.08},feedbackDecay:{min:.86,max:.975,default:.92,sigma:.02}};function Vt(t,e,n){return Math.min(n,Math.max(e,t))}function br(t){let e=0,n=0;for(;e===0;)e=t();for(;n===0;)n=t();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*n)}function vr(t,e,n=null){let a=Number.isFinite(n)?n:e.default;return t()<.3?e.min+t()*(e.max-e.min):Vt(a+br(t)*e.sigma,e.min,e.max)}function sl(t){let e=yi[Math.floor(t()*yi.length)]||yi[0];return{mode:"named",name:e.name,hue:Vt(e.hue+(t()-.5)*.12,0,1),saturation:Vt(e.saturation+(t()-.5)*.18,.25,1)}}function ll(t){let e={};for(let[n,a]of Object.entries(rl))e[n]=vr(t,a);return e}function wi(t){if(!t)return[];let e=en[t.id]?.variants;return Object.entries(t.variants).filter(([n,a])=>a.implemented!==!1&&(!e||!!e[n])).map(([n])=>n)}function cl(t,e){if(e)return tn(e);let a=ta({includeClassics:!1}).filter(i=>!!en[i.id]).filter(i=>wi(i).length>0);return a[Math.floor(t()*a.length)]||a[0]||null}function da(t={}){let e=Number.isFinite(t.seed)?t.seed>>>0:Et(),n=t.rng||Ce(e),a=cl(n,t.familyId);if(!a)throw new Error("No hay familias disponibles para samplear");let i=wi(a),o=t.variantId&&a.variants[t.variantId]?t.variantId:i[Math.floor(n()*i.length)]||a.defaultVariant,r=xn(a.id,o),s=xi[a.id]||{params:{}},l={};for(let[m,u]of Object.entries(s.params||{}))l[m]=vr(n,u);let c=I({id:St("gen"),name:t.name||"",origin:"generated",effect:r.effect,variant:o,seed:e,params:l,palette:sl(n),post:ll(n),drift:{enabled:!0,rates:{hue:.004+n()*.02,warp:.004+n()*.025}},tags:[a.id,o]});return fa(c)}function fa(t){let e=I(t),n=yr(e),a=xi[n]||{params:{}},i={...e.params};for(let[o,r]of Object.entries(a.params||{}))Number.isFinite(Number(i[o]))?i[o]=Vt(Number(i[o]),r.min,r.max):i[o]=r.default;return Number.isFinite(i.saturation)&&i.saturation<.2&&(i.saturation=.35),Number.isFinite(i.exposure)&&Number.isFinite(i.bloom)&&i.exposure*(1+i.bloom)<.55&&(i.exposure=Math.max(.7,i.exposure),i.bloom=Math.max(.35,i.bloom)),I({...e,params:i})}function yr(t){return At(t)||t.tags?.[0]||null}function ha(t,e={}){let n=I(t),a=Number.isFinite(e.seed)?e.seed>>>0:Et(),i=e.rng||Ce(a),o=yr(n),r=tn(o),s=xi[o]||{params:{}},l=Math.max(.05,Math.min(1,Number(e.strength??.35))),c=Object.keys(s.params||{}),m=Array.isArray(e.genes)&&e.genes.length?e.genes.filter(g=>c.includes(g)):[],u=m.length?m:c.filter(()=>i()<.35).slice(0,3),d={...n.params};for(let g of u){let b=s.params[g],w=Number.isFinite(Number(d[g]))?Number(d[g]):b.default;d[g]=Vt(w+br(i)*b.sigma*l,b.min,b.max)}let h=n.variant;if(e.allowVariantChange&&r){let g=wi(r).filter(b=>b!==n.variant);g.length&&i()<.25&&(h=g[Math.floor(i()*g.length)])}let f=r?xn(r.id,h):null,y={...n.palette,hue:Vt(n.palette.hue+(i()-.5)*.08,0,1),saturation:Vt(n.palette.saturation+(i()-.5)*.1,.25,1)};return fa(I({...n,id:St("mut"),name:e.name||"",origin:"mutated",parentId:n.id,effect:f?f.effect:n.effect,variant:h,seed:a,params:d,palette:y,tags:[o,h].filter(Boolean)}))}var Rn=Object.freeze(["curated","generative","hybrid"]);function xr(t){return Rn.includes(t)}function ul({bpm:t,beatPhase:e,beatsPerBar:n=4,phraseBars:a=1}={}){let i=Number(t);if(!Number.isFinite(i)||i<=0)return null;let o=Number.isFinite(Number(e))?Math.min(.999,Math.max(0,Number(e))):0,r=60/i,s=Math.max(1,Number(n)||4)*Math.max(1,Number(a)||1);return(1-o+(s-1))*r}function wr(t,e=()=>1,n=Math.random){if(!t||t.length===0)return null;let a=0,i=t.map(r=>{let s=Math.max(0,Number(e(r))||0);return a+=s,s});if(a<=0)return t[Math.floor(n()*t.length)];let o=n()*a;for(let r=0;r<t.length;r++)if(o-=i[r],o<=0)return t[r];return t[t.length-1]}function Ai(t){return t?.id||null}function Ar(t={}){let e=t.rng||Ce(Et()),n={sampleScene:t.sampler?.sampleScene||da,mutateScene:t.sampler?.mutateScene||ha},a=xr(t.mode)?t.mode:"hybrid",i=(t.scenes||[]).map(f=>I(f)),o=Math.max(0,Number(t.noRepeatWindow??10)),r={curated:Math.max(0,Number(t.weights?.curated??.3)),generated:Math.max(0,Number(t.weights?.generated??.7))},s=[],l=null;function c(f){let y=Ai(f);for(s.push(y);s.length>o;)s.shift()}function m(){let f=new Set(s),y=i.filter(g=>!f.has(Ai(g)));return y.length?y:i}function u(){let f=m();return wr(f,y=>y.favorite?2.5:1,e)}function d(){let f=m(),y=f.length&&e()<.45?wr(f,g=>g.favorite?2.5:1,e):l;return y&&e()<.65?n.mutateScene(y,{seed:Et()+Math.floor(e()*1e5)>>>0,allowVariantChange:!0}):n.sampleScene({seed:Et()+Math.floor(e()*1e5)>>>0})}function h(){let f=null;if(a==="curated"?f=u():a==="generative"?f=d():f=i.length>0&&e()<r.curated/Math.max(1e-4,r.curated+r.generated)?u():d(),!f){if(a==="curated")return null;f=n.sampleScene({seed:Et()+Math.floor(e()*1e5)>>>0})}return f=I(f),c(f),l=f,f}return{get mode(){return a},setMode(f){return xr(f)&&(a=f),a},get scenes(){return i.slice()},setScenes(f){i=(f||[]).map(y=>I(y))},addScene(f){i.push(I(f))},get noRepeatWindow(){return o},setNoRepeatWindow(f){for(o=Math.max(0,Number(f)||0);s.length>o;)s.shift()},get weights(){return{...r}},setWeights(f){r={curated:Math.max(0,Number(f?.curated??r.curated)),generated:Math.max(0,Number(f?.generated??r.generated))}},get history(){return s.slice()},get last(){return l},next:h,nextDelay(f=null){return f?ul({bpm:f.bpm,beatPhase:f.beatPhase,beatsPerBar:4,phraseBars:1}):null},getState(){return{mode:a,scenes:i.length,noRepeatWindow:o,weights:{...r},history:s.slice(),lastId:Ai(l)}}}}function Er({playlist:t,onScene:e,intervalMs:n=1e4,getAudio:a=()=>null,setTimeoutFn:i=typeof setTimeout=="function"?setTimeout:null,clearTimeoutFn:o=typeof clearTimeout=="function"?clearTimeout:null}={}){if(!t||typeof e!="function")throw new Error("createSceneScheduler requiere playlist y onScene");let r=0,s=!1,l=Math.max(0,Number(n)||0);function c(u){!s||!i||(r=i(()=>{if(!s)return;let d=t.next();d&&e(d),m()},Math.max(0,u)))}function m(){if(!s)return;let u=a(),d=u?t.nextDelay(u):null,h=d!=null?d*1e3:l;c(h)}return{start(){s||(s=!0,m())},stop(){s=!1,r&&o&&o(r),r=0},setIntervalMs(u){l=Math.max(0,Number(u)||0),s&&(r&&o&&o(r),m())},get intervalMs(){return l},get running(){return s},tickNow(){let u=t.next();return u&&e(u),u}}}var Si=Object.freeze(["natural","nocturne"]),Sr=Object.freeze({natural:"Natural",nocturne:"Nocturne"}),Ei=Object.freeze({natural:Object.freeze({id:"natural",palette:{mode:"procedural"},post:Object.freeze({duotone:0,bloom:de.bloom,grain:de.grain,vignette:de.vignette,aberration:de.aberration,feedback:de.feedback,feedbackDecay:de.feedbackDecay})}),nocturne:Object.freeze({id:"nocturne",palette:{mode:"nocturne"},post:Object.freeze({duotone:1,duotoneShadow:[.01,.008,.02],duotoneMid:[.4,.34,.58],duotoneHighlight:[.98,.97,1],bloom:.92,grain:.04,vignette:.66,aberration:.012,feedback:.2,feedbackDecay:.9})})});function ml(t){return Object.prototype.hasOwnProperty.call(Ei,t)?Ei[t]:Ei.natural}function dl(t){return Si.includes(t)}function pa(t,e){let n=I(t),a=ml(e);return a.id==="natural"?I({...n,palette:{...n.palette,mode:"procedural"},post:{...de}}):I({...n,palette:{...n.palette,mode:a.id},post:{...n.post,...a.post}})}function ga(t){let e=t?.palette?.mode;return dl(e)?e:"natural"}var fl={curated:"Curado",generative:"Generativo",hybrid:"H\xEDbrido"};function j(t,e,n){let a=document.createElement(t);return e&&(a.className=e),n!=null&&(a.textContent=n),a}function Mr(t,e={}){if(!t)return{refresh(){},destroy(){},setMode(){},get elements(){return{}}};let n=e.isFamilyAvailable||(()=>!0),a=e.catalog||ft,i=Array.isArray(e.families)?e.families:ta({includeClassics:!0}),o=()=>{let B=i.find(D=>n(D));return B?B.id:"fluidFields"};t.classList.add("uv-scene-controls"),t.replaceChildren();let r=j("div","uv-scene-head");r.append(fe("grid",14)),r.append(j("span",null,"Escena"));let s=j("span","uv-badge uv-badge-classic","Cl\xE1sico");s.hidden=!0,r.append(s),t.append(r);let l=j("label","uv-scene-row");l.append(j("span",null,"Modo"));let c=j("select","uv-select");c.id="uv-playback-mode";for(let B of Rn){let D=j("option",null,fl[B]||B);D.value=B,c.append(D)}l.append(c),t.append(l);let m=j("label","uv-scene-row");m.append(j("span",null,"Familia"));let u=j("select","uv-select");u.id="uv-family-select";for(let B of i){let D=n(B),W=j("option",null,D?B.label:`${B.label} (requiere WebGL 2)`);W.value=B.id,W.disabled=!D,u.append(W)}m.append(u),t.append(m);let d=j("label","uv-scene-row");d.append(j("span",null,"Variante"));let h=j("select","uv-select");h.id="uv-variant-select",d.append(h),t.append(d);let f=j("label","uv-scene-row");f.append(j("span",null,"Transici\xF3n"));let y=j("select","uv-select");y.id="uv-transition-type";let g=j("option",null,"Auto");g.value="auto",y.append(g);for(let B of Fo){let D=j("option",null,Ro[B]||B);D.value=B,y.append(D)}f.append(y),t.append(f);let b=j("label","uv-scene-row");b.append(j("span",null,"Estilo"));let w=j("select","uv-select");w.id="uv-style-select";for(let B of Si){let D=j("option",null,Sr[B]||B);D.value=B,w.append(D)}b.append(w),t.append(b);let p=j("div","uv-scene-actions"),x=j("button","uv-btn","Generar");x.type="button",x.id="uv-generate";let S=j("button","uv-btn","Mutar");S.type="button",S.id="uv-mutate";let A=j("button","uv-btn uv-btn-quiet","Guardar escena");A.type="button",A.id="uv-save-scene",p.append(x,S,A),t.append(p);let E=j("p","uv-scene-status","");E.id="uv-scene-status",t.append(E);let M=j("div","uv-scene-history-head");M.append(j("span",null,"Historial"));let F=j("span","uv-scene-history-count","0");M.append(F),t.append(M);let R=j("div","uv-scene-history");R.id="uv-scene-history",t.append(R);let _={},z=-1;function q(B){let D=a[B];return D?Object.entries(D.variants).map(([W,K])=>({id:W,...K})):[]}function G(B,D){h.replaceChildren();for(let K of q(B)){let Q=j("option",null,K.implemented===!1?`${K.label} (pr\xF3x.)`:K.label);Q.value=K.id,K.implemented===!1&&(Q.disabled=!0),h.append(Q)}let W=a[B]?.defaultVariant;h.value=q(B).some(K=>K.id===D)?D:W}function V(){let B=u.value,D=h.value,W=a[B],K=W?.variants?.[D];return{familyId:B,variantId:D,effect:K?.effect||W?.effect||""}}function ne(B){let D=Array.isArray(B)?B:[];if(D.length===z&&D.length>0,z=D.length,F.textContent=String(D.length),R.replaceChildren(),!D.length){R.append(j("p","uv-scene-empty","Todav\xEDa no hay escenas en el historial."));return}for(let W of D.slice(0,12)){let K=j("div","uv-scene-history-row"),Q=j("button","uv-scene-history-open");Q.type="button",Q.dataset.sceneId=W.id;let ce=W.scene||{},Te=j("span","uv-scene-history-thumb");if(W.thumbnail){let Ae=document.createElement("img");Ae.src=W.thumbnail,Ae.alt="",Ae.loading="lazy",Te.append(Ae)}let Le=j("span","uv-scene-history-copy");Le.append(j("b",null,ce.name||`${ce.effect||"escena"} \xB7 ${ce.variant||"\u2014"}`));let Fe=ce.origin==="generated"?"generada":ce.origin==="mutated"?"mutada":ce.origin==="curated"?"curada":"guardada";Le.append(j("span",null,`${Fe} \xB7 ${new Date(W.at||Date.now()).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})}`)),Q.append(Te,Le),Q.addEventListener("click",()=>e.onHistorySelect?.(W.id));let ae=j("button","uv-btn uv-btn-icon","");ae.type="button",ae.title="Promover a preset",ae.setAttribute("aria-label","Promover a preset"),ae.append(fe("bookmark",14)),ae.addEventListener("click",()=>e.onHistorySave?.(W.id)),K.append(Q,ae),R.append(K)}}function X(B={}){_=B||{};let D=_.scene||null;_.mode&&Rn.includes(_.mode)&&(c.value=_.mode),y.value=_.transitionType||"auto",w.value=_.styleId||"natural";let W=_.familyId||(D?At(D):null)||u.value||"fluidFields";(!a[W]||!n(a[W]))&&(W=o()),a[W]&&(u.value=W),G(W,_.variantId||D?.variant||a[W]?.defaultVariant);let K=W==="classics";s.hidden=!K,E.textContent=D?`${D.effect} \xB7 ${D.variant} \xB7 seed ${D.seed}`:"Sin escena activa",_.history&&ne(_.history)}return c.addEventListener("change",()=>e.onModeChange?.(c.value)),u.addEventListener("change",()=>{G(u.value,a[u.value]?.defaultVariant),s.hidden=u.value!=="classics",e.onSelect?.(V())}),h.addEventListener("change",()=>e.onSelect?.(V())),y.addEventListener("change",()=>e.onTransitionChange?.(y.value)),w.addEventListener("change",()=>e.onStyleChange?.(w.value)),x.addEventListener("click",()=>e.onGenerate?.()),S.addEventListener("click",()=>e.onMutate?.()),A.addEventListener("click",()=>e.onSave?.()),X(e.getState?.()||{}),{refresh:X,setMode(B){Rn.includes(B)&&(c.value=B)},renderHistory:ne,getSelection:V,get elements(){return{root:t,modeSelect:c,familySelect:u,variantSelect:h,transitionSelect:y,styleSelect:w,generateBtn:x,mutateBtn:S,saveBtn:A,status:E,historyList:R,classicBadge:s}},destroy(){t.replaceChildren(),t.classList.remove("uv-scene-controls")}}}var hl="umbral-vision:scene-history";function pl(t){try{if(typeof localStorage>"u")return[];let e=localStorage.getItem(t);if(!e)return[];let n=JSON.parse(e);return Array.isArray(n)?n:[]}catch{return[]}}function gl(t,e){try{return typeof localStorage>"u"?!1:(localStorage.setItem(t,JSON.stringify(e)),!0)}catch{return!1}}function Tr(t={}){let e=Math.max(1,Number(t.limit??30)),n=t.storageKey||hl,a=t.persist!==!1,i=t.thumbnailStore||null,o=[];a&&(o=pl(n).map(x=>{try{let S=Mt(x.scene||x);return{id:x.id||S.id,scene:S,at:x.at||Date.now(),hasThumbnail:!!x.hasThumbnail}}catch{return null}}).filter(Boolean).slice(0,e));function r(){a&&gl(n,o.map(p=>({id:p.id,scene:p.scene,at:p.at,hasThumbnail:!!p.hasThumbnail})))}function s(){o.length>e&&(o=o.slice(0,e))}function l({withThumbnails:p=!1}={}){return o.map(x=>({id:x.id,scene:I(x.scene),at:x.at,hasThumbnail:!!x.hasThumbnail,thumbnail:p?x.thumbnail||null:void 0}))}function c(p){let x=o.find(S=>S.id===p);return x?{...x,scene:I(x.scene)}:null}function m(p,{thumbnail:x=null,at:S=Date.now()}={}){let A=I(p),E={id:A.id||St("hist"),scene:A,at:S,hasThumbnail:!!x,thumbnail:x};return o.unshift(E),s(),r(),x&&i&&Promise.resolve(i.put(E.id,x,{sceneId:E.id})).catch(()=>{}),{...E,scene:I(E.scene)}}let u=m;async function d(p){let x=o.find(S=>S.id===p);if(x?.thumbnail)return x.thumbnail;if(!i)return null;try{return await i.get(p)}catch{return null}}function h(p,x){let S=o.find(A=>A.id===p);return!S||!x?!1:(S.thumbnail=x,S.hasThumbnail=!0,r(),i&&Promise.resolve(i.put(S.id,x,{sceneId:S.id})).catch(()=>{}),!0)}async function f({limit:p=e}={}){if(!i)return 0;let x=o.slice(0,Math.max(0,Number(p)||0)).filter(A=>A.hasThumbnail&&!A.thumbnail),S=0;return await Promise.all(x.map(async A=>{try{let E=await i.get(A.id);E&&(A.thumbnail=E,S++)}catch{}})),S}function y(p){let x=o.findIndex(S=>S.id===p);return x<0?!1:(o.splice(x,1),r(),i&&Promise.resolve(i.delete(p)).catch(()=>{}),!0)}function g(){o=[],r(),i&&Promise.resolve(i.clear()).catch(()=>{})}function b(p,x){let S=o.find(E=>E.id===p);if(!S)return null;let A=String(x||"").trim();return I({...S.scene,name:A||S.scene.name,updatedAt:new Date().toISOString()})}function w(){return{limit:e,entries:o.length,withThumbnail:o.filter(p=>p.hasThumbnail).length}}return{push:m,capture:u,list:l,get:c,getThumbnail:d,attachThumbnail:h,hydrateThumbnails:f,remove:y,clear:g,promote:b,stats:w,get limit(){return e}}}var bl="umbral-vision";var Ge="thumbnails";function Fr(t){return new Promise((e,n)=>{t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error||new Error("IndexedDB request failed"))})}function kn(t){return new Promise((e,n)=>{t.oncomplete=()=>e(),t.onerror=()=>n(t.error||new Error("IndexedDB transaction failed")),t.onabort=()=>n(t.error||new Error("IndexedDB transaction aborted"))})}function vl(t){return t==null?0:typeof t=="string"?t.length*2:t.size!=null?Number(t.size)||0:t.byteLength!=null&&Number(t.byteLength)||0}function Rr(t={}){let e=t.indexedDB!==void 0?t.indexedDB:globalThis.indexedDB||null,n=Math.max(0,Number(t.maxBytes??20*1024*1024)),a=Math.max(1,Number(t.maxEntries??120)),i=new Map,o=null,r=!1,s=!!e;async function l(){if(r)return o;if(r=!0,!e)return null;try{return o=await new Promise((b,w)=>{let p=e.open(bl,1);p.onupgradeneeded=()=>{let x=p.result;x.objectStoreNames.contains(Ge)||x.createObjectStore(Ge,{keyPath:"key"}).createIndex("at","at")},p.onsuccess=()=>b(p.result),p.onerror=()=>w(p.error||new Error("IndexedDB open failed"))}),o}catch{return s=!1,o=null,null}}async function c(){if(!s)return[...i.values()];let b=await l();if(!b)return[...i.values()];try{let w=b.transaction(Ge,"readonly"),p=w.objectStore(Ge),x=await Fr(p.getAll());return await kn(w),Array.isArray(x)?x:[]}catch{return s=!1,[...i.values()]}}async function m(){let b=await c();b.sort((x,S)=>Number(S.at||0)-Number(x.at||0));let w=b.reduce((x,S)=>x+Number(S.size||0),0),p=[];for(let x of b)p.length>=a||w>n&&p.length>0?(w-=Number(x.size||0),await h(x.key)):w>n&&p.length===0?await h(x.key):p.push(x);return p.length}async function u(b,w,p={}){if(!b)return!1;let x=vl(w);if(x>n)return!1;let S={key:String(b),data:w,size:x,at:Date.now(),sceneId:p.sceneId||null};if(!s)return i.set(S.key,S),f(),!0;try{let A=await l();if(!A)return i.set(S.key,S),f(),!0;let E=A.transaction(Ge,"readwrite");return E.objectStore(Ge).put(S),await kn(E),await m(),!0}catch{return s=!1,i.set(S.key,S),f(),!0}}async function d(b){if(!b)return null;if(!s)return i.get(String(b))?.data??null;try{let w=await l();if(!w)return i.get(String(b))?.data??null;let p=w.transaction(Ge,"readonly"),x=await Fr(p.objectStore(Ge).get(String(b)));return await kn(p),x?.data??null}catch{return s=!1,i.get(String(b))?.data??null}}async function h(b){if(!b)return!1;if(i.delete(String(b)),!s)return!0;try{let w=await l();if(!w)return!0;let p=w.transaction(Ge,"readwrite");return p.objectStore(Ge).delete(String(b)),await kn(p),!0}catch{return!0}}function f(){let b=[...i.values()].sort((p,x)=>p.at-x.at),w=b.reduce((p,x)=>p+x.size,0);for(;b.length>a||w>n&&b.length>0;){let p=b.shift();w-=p.size,i.delete(p.key)}}async function y(){if(i.clear(),!!s)try{let b=await l();if(!b)return;let w=b.transaction(Ge,"readwrite");w.objectStore(Ge).clear(),await kn(w)}catch{}}async function g(){let b=await c();return{available:s,entries:b.length,bytes:b.reduce((w,p)=>w+Number(p.size||0),0),maxBytes:n,maxEntries:a}}return{put:u,get:d,delete:h,clear:y,prune:m,stats:g,open:l,get available(){return s}}}function ot(t,e,n,a,i,o){let r=pa(I({id:`cur_${t}`,name:e,origin:"curated",effect:n,variant:a,seed:i,params:o,tags:["nocturne",a]}),"nocturne");return fa(r)}var Mi=Object.freeze([ot("vortex","V\xF3rtice Nocturne","fluidFields","vortex",7,{density:.95,speed:.9,amplitude:.45,complexity:.55,turbulence:.35,hue:.55,saturation:.7,glow:.75,particleSize:.55,bloom:.85,exposure:.95,audio:1}),ot("lattice","Ret\xEDcula Nocturne","lineLattice","lineLattice",3,{pattern:1,layers:4,points:6,density:.92,speed:.8,complexity:.45,lineWidth:1.35,hue:.58,saturation:.55,glow:1.1,bloom:.85,exposure:1,audio:1}),ot("mandala","M\xE1ndala de l\xEDneas","lineLattice","lineLattice",11,{pattern:2,layers:5,points:9,density:.88,speed:.5,complexity:.7,lineWidth:1.2,hue:.62,saturation:.5,glow:1.2,bloom:.9,exposure:1,audio:1}),ot("lightning","Rel\xE1mpago","lightning","lightning",4,{branches:6,depth:7,spread:.8,complexity:.7,speed:.8,lineWidth:1,hue:.72,saturation:.65,glow:1.2,bloom:.9,exposure:1,audio:1}),ot("datamosh","Datamosh","temporalVeil","datamosh",5,{speed:.9,decay:.93,zoom:.55,rotation:.45,warp:.65,density:.3,hue:.62,saturation:.9,glow:.9,bloom:.7,exposure:.95,audio:1}),ot("bioweb","Bioweb","bioweb","bioweb",2,{scale:6.5,warp:.35,filament:.65,speed:.7,hue:.6,saturation:.8,glow:1.15,bloom:.9,exposure:1,audio:1}),ot("membrane","Membrana Nocturne","fluidFields","membrane",21,{density:.9,speed:.9,amplitude:.55,complexity:.6,turbulence:.45,hue:.56,saturation:.75,glow:.7,particleSize:1,bloom:.85,exposure:.98,audio:1}),ot("knot","Nudo transl\xFAcido","organicStructures","knot",6,{speed:.8,amplitude:.22,frequency:1.2,twist:.15,hue:.55,saturation:.85,glow:.9,opacity:.8,bloom:.85,exposure:.95,audio:1}),ot("mandelbulb","Mandelbulb Nocturne","mathematicalForms","mandelbulb",9,{speed:.8,power:7.2,warp:.3,detail:.55,hue:.6,saturation:.75,glow:.9,bloom:.65,exposure:.9,audio:1}),ot("veil","Velo Nocturne","temporalVeil","veil",8,{speed:.9,decay:.94,zoom:.4,rotation:.35,warp:.5,density:.3,hue:.6,saturation:.85,glow:.9,bloom:.75,exposure:.95,audio:1})]),Em=Object.freeze(Mi.map(t=>t.id));function yl(){let t=Array.from(document.querySelectorAll("#generator canvas, main canvas, body > canvas")),e=t.find(n=>n.style.display!=="none"&&!n.hidden)||t[0];return!e||typeof e.toBlob!="function"?null:new Promise(n=>{e.toBlob(a=>n(a),"image/png")})}function kr(){return yl().then(t=>{if(!t)return!1;let e=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),n=URL.createObjectURL(t),a=document.createElement("a");return a.href=n,a.download=`umbral-vision-${e}.png`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3),!0})}function xl({effect:t,interval:e,audio:n,params:a,scene:i}={}){let o=new URLSearchParams;if(t&&o.set("effect",String(t)),e!=null&&o.set("interval",String(e)),o.set("audio",n?"1":"0"),i){let s=I(i);o.set("s",No(s)),o.set("effect",s.effect)}else a&&typeof a=="object"&&Object.keys(a).length>0&&o.set("p",JSON.stringify(a));let r=new URL(window.location.href);return r.search=o.toString(),r.hash="",r.toString()}async function Cr(t){let e=xl(t);try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(e),{ok:!0,url:e,method:"clipboard"}}catch{}return{ok:!1,url:e,method:"fallback"}}function Pr(t){let e=new URLSearchParams(t),n=null;if(e.has("p"))try{let o=JSON.parse(e.get("p"));o&&typeof o=="object"&&!Array.isArray(o)&&(n=o)}catch{}let a=null;return e.has("s")&&(a=Oo(e.get("s"))),{effect:a?.effect||e.get("effect")||null,interval:e.has("interval")&&Number(e.get("interval"))||null,audio:e.get("audio")==="1",params:a?{...a.params,seed:a.seed}:n,scene:a}}function wl(t,e,n=160,a=100){let i=Math.max(0,Number(t)||0),o=Math.max(0,Number(e)||0);if(!i||!o)return{width:0,height:0};let r=Math.min(1,n/i,a/o);return{width:Math.max(1,Math.round(i*r)),height:Math.max(1,Math.round(o*r))}}function Al(t=document){if(!t||typeof t.querySelectorAll!="function")return null;let e=t.querySelectorAll("#generator main canvas, main canvas, .uv-engine-canvas, .p5Canvas, body > canvas"),n=new Set,a=[];for(let i of e)!i||n.has(i)||(n.add(i),!i.hidden&&(i.style&&i.style.display==="none"||!i.width||!i.height||i.width<200||i.height<120||a.push(i)));return a.length===0?null:a.find(i=>i.classList?.contains("uv-engine-canvas"))||a.find(i=>i.classList?.contains("p5Canvas"))||a.sort((i,o)=>o.width*o.height-i.width*i.height)[0]}function El(t={}){let e=t.canvas;if(!e||!e.width||!e.height)return null;let{width:n,height:a}=wl(e.width,e.height,t.maxWidth??160,t.maxHeight??100);if(!n||!a)return null;let i;try{i=t.createCanvas?t.createCanvas():document.createElement("canvas")}catch{return null}i.width=n,i.height=a;let o;try{o=t.contextFactory?t.contextFactory(i):i.getContext("2d")}catch{o=null}if(!o)return null;try{o.drawImage(e,0,0,n,a);let r=t.type||"image/jpeg",s=Number.isFinite(t.quality)?t.quality:.6;return i.toDataURL(r,s)}catch{return null}}function Lr(t={}){let e=t.canvas||Al(t.root);return El({...t,canvas:e})}var Rt=null,Ti=null;function Sl(){return Rt||(Rt=document.createElement("div"),Rt.id="toast",Rt.setAttribute("role","status"),Rt.setAttribute("aria-live","polite"),document.body.appendChild(Rt),Rt)}function ee(t,e=2e3){let n=Sl();n.textContent=t,n.classList.add("show"),Ti&&clearTimeout(Ti),Ti=setTimeout(()=>{n.classList.remove("show")},e)}function _r(){window.addEventListener("uv:toast",t=>{ee(t.detail?.text||"",t.detail?.duration??2e3)})}var Ml=new Set(["INPUT","TEXTAREA","SELECT"]);function Ir(t){let e={" ":()=>t.toggleAuto?.(),f:()=>t.toggleFullscreen?.(),F:()=>t.toggleFullscreen?.(),h:()=>t.togglePanel?.(),H:()=>t.togglePanel?.(),m:()=>t.toggleMic?.(),M:()=>t.toggleMic?.(),p:()=>t.togglePause?.(),P:()=>t.togglePause?.(),"?":()=>t.toggleOnboarding?.(),ArrowLeft:()=>t.prevEffect?.(),ArrowRight:()=>t.nextEffect?.()};for(let a=1;a<=9;a++)e[String(a)]=()=>t.selectByIndex?.(a-1);e[0]=()=>t.selectByIndex?.(9),e["-"]=()=>t.selectByIndex?.(10),e["="]=()=>t.selectByIndex?.(11);let n=a=>{if(a.ctrlKey||a.metaKey||a.altKey)return;let i=a.target;if(i&&Ml.has(i.tagName)||i&&i.isContentEditable)return;let o=e[a.key];o&&(a.preventDefault(),o())};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)}var Br="umbral-vision:onboarded";var Tl=[{keys:["1","\u2013","9"],text:"Cambiar efecto (atajo num\xE9rico)"},{keys:["\u2190","\u2192"],text:"Efecto anterior / siguiente"},{keys:["Espacio"],text:"Auto-transici\xF3n on/off"},{keys:["F"],text:"Pantalla completa"},{keys:["H"],text:"Ocultar / mostrar interfaz"},{keys:["M"],text:"Activar / desactivar micr\xF3fono"}];function Nr({onFirstFrame:t}){let e=document.getElementById("onboarding");e||(e=Rl(),document.body.appendChild(e));let n=null,a=Fl(),i=()=>{a||(e.hidden=!1,n=setTimeout(o,6e3))},o=()=>{if(n&&clearTimeout(n),n=null,e.hidden=!0,!a){a=!0;try{localStorage.setItem(Br,"1")}catch{}}};return e.addEventListener("click",r=>{r.target===e&&o()}),e.querySelector(".onboarding-dismiss")?.addEventListener("click",o),document.addEventListener("keydown",r=>{e.hidden||(r.key==="Escape"||r.key==="Enter")&&o()}),a||t(()=>setTimeout(i,800)),{show:()=>{a=!1,i()},dismiss:o}}function Fl(){try{return localStorage.getItem(Br)==="1"}catch{return!1}}function Rl(){let t=document.createElement("div");t.id="onboarding",t.hidden=!0;let e=document.createElement("div");e.className="onboarding-card";let n=document.createElement("h2");n.textContent="Umbral Vision",e.appendChild(n);let a=document.createElement("p");a.style.cssText="margin: 0; font-size: 0.9rem; opacity: 0.75;",a.textContent="Atajos principales:",e.appendChild(a);let i=document.createElement("ul");i.className="onboarding-tips";for(let r of Tl){let s=document.createElement("li");for(let c of r.keys){let m=document.createElement("kbd");m.textContent=c,s.appendChild(m)}let l=document.createElement("span");l.textContent=" "+r.text,s.appendChild(l),i.appendChild(s)}e.appendChild(i);let o=document.createElement("button");return o.className="uv-btn uv-btn-primary onboarding-dismiss",o.textContent="Entendido",e.appendChild(o),t.appendChild(e),t}var Or=["fluidFields","organicStructures","mathematicalForms","temporalVeil","tunnel","spiral","mandala","lineLattice","particles","waves","fractal","lightning","matrix","glitch","melt","fractalGlitch","waveGlitch","sacredGeometry","biomech","bioweb","dune","yinYang"],kl={fluidFields:"Fluid",organicStructures:"Organic",mathematicalForms:"Fractal",temporalVeil:"Temporal",tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",lineLattice:"L\xEDneas",particles:"Part\xEDculas",waves:"Olas",fractal:"\xC1rbol",lightning:"Rayo",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"\xC1rbol Glitch",waveGlitch:"Olas Glitch",sacredGeometry:"Geometr\xEDa",biomech:"Biomech",bioweb:"Bioweb",dune:"Duna",yinYang:"Yin Yang"},Cn={fluidFields:["Fluid Fields","Tejido de part\xEDculas sobre una membrana viva.","Fluid Fields"],organicStructures:["Organic Structures","Membranas topol\xF3gicas transl\xFAcidas.","Organic Structures"],mathematicalForms:["Mathematical Forms","Fractal volum\xE9trico raymarched.","Mathematical Forms"],temporalVeil:["Temporal Veil","Estelas que evolucionan desde su memoria.","Temporal Systems"],tunnel:["T\xFAnel","Elipses conc\xE9ntricas en c\xE1mara infinita.","Cl\xE1sico p5"],spiral:["Espiral","Crom\xE1tica en rotaci\xF3n continua.","Cl\xE1sico p5"],mandala:["M\xE1ndala","Simetr\xEDa radial en capas.","Cl\xE1sico p5"],lineLattice:["Ret\xEDcula de l\xEDneas","M\xE1ndala geom\xE9trica de l\xEDneas finas aditivas.","Kinetic Geometry"],particles:["Part\xEDculas","Campo de part\xEDculas reactivas.","Cl\xE1sico p5"],waves:["Olas","Ondas de frecuencia sobre el plano.","Cl\xE1sico p5"],fractal:["\xC1rbol fractal","Recursi\xF3n ramificada.","Cl\xE1sico p5"],lightning:["Rel\xE1mpago","\xC1rbol fractal de ramas el\xE9ctricas con glow.","Fractal Growth"],matrix:["Matrix","Lluvia de caracteres.","Cl\xE1sico p5"],glitch:["Glitch","Ruido, bandas y desplazamiento digital.","Cl\xE1sico p5"],melt:["Melt","Deriva y goteo vertical.","Cl\xE1sico p5"],fractalGlitch:["\xC1rbol Glitch","Fractal con interferencias.","Cl\xE1sico p5"],waveGlitch:["Olas Glitch","Ondas atravesadas por ruido.","Cl\xE1sico p5"],sacredGeometry:["Geometr\xEDa Sagrada","Flor de la vida y patrones.","Cl\xE1sico p5"],biomech:["Biomech","Estructuras org\xE1nicas y mec\xE1nicas.","Cl\xE1sico p5"],bioweb:["Bioweb","Red celular Voronoi con filamentos.","Organic Structures"],dune:["Duna","Dunas suaves en capas.","Cl\xE1sico p5"],yinYang:["Yin Yang","Dualidad en equilibrio.","Cl\xE1sico p5"]},Dr="umbral-vision:transition-interval",zr="umbral-vision:playback-mode",Ur="umbral-vision:transition-type",ba="umbral-vision:visual-style",Vr="umbral-vision:nocturne-pack",Gr="1";function Cl(){let t={};for(let[e,n]of Object.entries(Zt)){let a=()=>({draw:()=>{}});a.preview=n.preview,a.thumbnail=n.thumbnail,a.isEngine=!0,a.label=n.label,t[e]=a}return{...dt,...t}}function Hr(t){return String(t).padStart(2,"0")}function Pl(t){try{return new Date(t).toLocaleDateString("es-AR",{day:"2-digit",month:"short"})}catch{return""}}function Ll(){let t=document.getElementById("panel"),e=document.getElementById("uv-dock");if(!t||!e)return null;_r();let n=Cl(),a=Ao(),i=new Set(a.flatMap(v=>Object.values(v.variants).map(T=>T.effect))),o=Or.filter(v=>n[v]&&i.has(v)).concat(Object.keys(n).filter(v=>!Or.includes(v)&&i.has(v))),r=document.getElementById("thumbnails"),s=Pr(window.location.search),l=n[s.effect]?s.effect:"fluidFields",c="auto";try{c=localStorage.getItem(Ur)||"auto"}catch{}let m="nocturne";try{m=localStorage.getItem(ba)||"nocturne"}catch{}let u={current:l,interval:s.interval||Number(localStorage.getItem(Dr))||10,transitionType:c,styleId:m,auto:!1,paused:!1};ra(l,document.querySelector("#generator main"));let d=!Z(l)||!!fi();d||(u.current="tunnel",ra("tunnel",document.querySelector("#generator main")),ee("WebGL 2 no disponible: usando efectos p5")),s.params&&Z(l)&&d&&Ft(s.params);let h=(v,T,N)=>{let U=document.getElementById(v);return U?(U.appendChild(fe(T,18)),U.setAttribute("aria-label",N),U):null};h("fullscreenBtn","expand","Pantalla completa"),h("uv-panel-btn","grid","Mostrar u ocultar panel"),h("uv-prev","prev","Efecto anterior"),h("uv-next","next","Efecto siguiente"),h("uv-play","pause","Pausar"),h("uv-strip-prev","chevron","Desplazar efectos"),h("uv-strip-next","chevron","Desplazar efectos"),document.getElementById("uv-strip-prev")?.classList.add("uv-flip"),h("lite-mode-btn","moon","Modo lite"),h("uv-save-preset","bookmark","Guardar preset"),h("capture-btn","camera","Descargar PNG"),h("share-btn","share","Compartir URL");let f=document.getElementById("uv-explore-btn");f&&!f.querySelector("svg")&&f.appendChild(fe("chevron",14));let y=t.querySelector(".panel-toggle");y&&y.appendChild(fe("chevron",14));let g=document.getElementById("micBtn");g&&!g.querySelector("svg")&&g.prepend(fe("mic",16));let b=document.getElementById("uv-play"),w=[t,e,document.querySelector(".uv-transport"),document.querySelector(".uv-topbar")].filter(Boolean),p=null,x=!1,S=!1,A=new URLSearchParams(window.location.search).has("uihold");function E(){let v=document.activeElement;return v?/^(INPUT|TEXTAREA|SELECT)$/.test(v.tagName)||v.isContentEditable:!1}function M(){return w.some(v=>v.matches(":hover"))}function F(){p&&clearTimeout(p),!(x||E()||A)&&(p=setTimeout(()=>{if(M()||E()){F();return}R(!0,!0)},4200))}function R(v,T=!1){x=!!v,document.body.classList.toggle("uv-immersive",x);for(let U of w)if(U!==t){try{U.inert=x}catch{}U.setAttribute("aria-hidden",String(x))}he();let N=document.getElementById("uv-panel-btn");N&&N.setAttribute("aria-expanded",String(!x)),x?(p&&clearTimeout(p),re&&(re.hidden=!0),T&&!S&&(S=!0,ee("Interfaz oculta \xB7 mov\xE9 el mouse o toc\xE1 para volver",2600))):F()}function _(){x?R(!1):F()}for(let v of w)v.addEventListener("pointerenter",()=>{p&&clearTimeout(p)}),v.addEventListener("pointerleave",()=>F());for(let v of["pointermove","pointerdown","wheel","touchstart"])window.addEventListener(v,_,{passive:!0});window.addEventListener("keydown",v=>{v.key==="h"||v.key==="H"||_()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&F()});let z=document.getElementById("effect-params-host"),q=document.getElementById("uv-params-fallback"),G=ir(z,{emptyText:"Este efecto no expone par\xE1metros en vivo."}),V=or(document.getElementById("audio-controls")),ne=Rr(),X=Tr({limit:30,thumbnailStore:ne});function B(){try{if(localStorage.getItem(Vr)===Gr)return null;let v=bi(),T=v.filter(J=>{let ue=J.state?.scene;return ue?.palette?.mode==="nocturne"&&i.has(ue.effect)}),N=v.length-T.length;if(N>0){lr("nocturne-cleanup");let J=new Set(T.map(ue=>ue.id));cr(ue=>J.has(ue.id))}let U=ur(Mi);return localStorage.setItem(Vr,Gr),{removed:N,added:U.added}}catch{return null}}let D=B(),W="hybrid";try{W=localStorage.getItem(zr)||"hybrid"}catch{}let K=Ar({mode:W,scenes:Tn(),noRepeatWindow:10,weights:{curated:.3,generated:.7}}),Q=Er({playlist:K,intervalMs:u.interval*1e3,getAudio:()=>ze(),onScene:v=>{v&&oe(v,{record:!0,silent:!0})}}),ce=document.createElement("section");ce.id="uv-scene-controls-host",ce.className="uv-scene-controls-host",z?.parentNode?z.parentNode.insertBefore(ce,z):t.querySelector(".panel-body")?.appendChild(ce);let Te=Mr(ce,{families:a,catalog:en,isFamilyAvailable:v=>v.renderer!=="webgl"||d,getState:()=>({scene:ae(),mode:K.mode,history:X.list({withThumbnails:!0}),transitionType:u.transitionType,styleId:u.styleId,familyId:Le(ae()),variantId:ae()?.variant}),onTransitionChange:v=>{u.transitionType=v;try{localStorage.setItem(Ur,v)}catch{}ee(v==="auto"?"Transiciones autom\xE1ticas":`Transici\xF3n: ${v}`)},onStyleChange:v=>{u.styleId=v;try{localStorage.setItem(ba,v)}catch{}Fe();let T=ae();T&&oe(T,{record:!1,styleId:v}),ee(v==="nocturne"?"Estilo Nocturne":"Estilo Natural")},onSelect:({familyId:v,variantId:T})=>{let N=xn(v,T);if(!N)return;if(N.family.renderer==="webgl"&&!d){ee("WebGL 2 no disponible en este navegador");return}let U=ae(),J=U&&U.effect===N.effect?I({...U,variant:T}):I({effect:N.effect,variant:T,seed:U?.seed,palette:U?.palette,post:U?.post});oe(J,{transitionMs:"auto"})},onModeChange:v=>{K.setMode(v);try{localStorage.setItem(zr,v)}catch{}u.auto&&lt(),Ae()},onGenerate:()=>{let v=Te.getSelection(),T=da({familyId:v.familyId,variantId:v.variantId});oe(T,{record:!0}),ee("Escena generada")},onMutate:()=>{let v=ae();if(!v)return;let T=ha(v,{allowVariantChange:!0});oe(T,{record:!0}),ee("Escena mutada")},onSave:()=>{let v=ae();if(!v)return;let T=v.name||`${Cn[v.effect]?.[0]||v.effect} ${new Date().toLocaleDateString("es-AR")}`,N=(prompt("Nombre de la escena:",T)||"").trim();if(!N)return;ma(N,v);let U=X.push({...v,name:N});L(U.id),Y(),jt(),Ae(),ee(`Escena \u201C${N}\u201D guardada`)},onHistorySelect:v=>{let T=X.get(v);if(T){u.styleId=ga(T.scene);try{localStorage.setItem(ba,u.styleId)}catch{}Fe(),oe(T.scene,{silent:!0,applyStyle:!1})}},onHistorySave:v=>{let T=X.get(v);if(!T)return;let N=T.scene.name||`${Cn[T.scene.effect]?.[0]||T.scene.effect} ${new Date().toLocaleDateString("es-AR")}`,U=(prompt("Nombre del preset:",N)||"").trim();if(!U)return;let J=X.promote(v,U);J&&(ma(U,J),Y(),jt(),ee(`Preset \u201C${U}\u201D guardado`))}});function Le(v){return At(v)}function Fe(){document.body.classList.toggle("uv-style-nocturne",u.styleId==="nocturne")}function ae(){try{return sa()}catch{return null}}function Ae(){let v=ae();Te.refresh({scene:v,mode:K.mode,history:X.list({withThumbnails:!0}),transitionType:u.transitionType,styleId:u.styleId,familyId:Le(v),variantId:v?.variant})}let rt=0,Qe=0;function L(v){if(!v||typeof document>"u"||document.visibilityState==="hidden")return;let T=++rt;Qe&&clearTimeout(Qe);let N=(J=0)=>{if(T!==rt)return;let ue=Lr({maxWidth:160,maxHeight:100,quality:.6});if(ue){X.attachThumbnail(v,ue)&&Ae();return}J<1&&(Qe=setTimeout(()=>N(J+1),600))},U=(J=0)=>{if(T!==rt)return;let ue=Z(u.current),ct=ue?la():null;if(ue&&ct?.transitioning&&J<30){Qe=setTimeout(()=>U(J+1),150);return}Qe=setTimeout(()=>{T===rt&&(typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>requestAnimationFrame(()=>N(0))):N(0))},ue?80:900)};U()}function Y(){K.setScenes(Tn()),Ae()}function oe(v,T={}){if(!v)return null;if(!d&&Z(v.effect))return ee("WebGL 2 no disponible en este navegador"),null;let N=T.applyStyle===!1?null:T.styleId||u.styleId,U=N?pa(v,N):v,J={};T.transitionMs!=null&&(J.transitionMs=T.transitionMs);let ue=T.transitionType||(u.transitionType!=="auto"?u.transitionType:null);ue&&(J.transitionType=ue);let ct=di(U,J);if(!ct)return null;if(u.current=ct.effect,_e&&_e.highlight(ct.effect),T.record){let gt=X.push(ct);L(gt.id)}return on(),Ae(),ct}let C=[...t.querySelectorAll("[data-uv-tab]")],P=[...t.querySelectorAll("[data-uv-panel]")];function O(v){for(let T of C){let N=T.dataset.uvTab===v;T.setAttribute("aria-selected",String(N)),T.tabIndex=N?0:-1}for(let T of P)T.hidden=T.dataset.uvPanel!==v;v==="presets"&&jt()}C.forEach(v=>v.addEventListener("click",()=>O(v.dataset.uvTab)));function he(){let v=x||t.classList.contains("is-hidden");try{t.inert=v}catch{}t.setAttribute("aria-hidden",String(v)),document.body.classList.toggle("uv-panel-open",!v)}function pe(v){t.classList.toggle("is-hidden",!v);let T=document.getElementById("uv-panel-btn");T&&T.setAttribute("aria-expanded",String(v)),he()}document.getElementById("uv-panel-btn")?.addEventListener("click",()=>{pe(t.classList.contains("is-hidden"))}),y?.addEventListener("click",()=>pe(!1));let re=document.getElementById("uv-explore-menu"),pt=()=>{if(!re)return;let v=re.hidden;re.hidden=!v,f?.setAttribute("aria-expanded",String(v))};f?.addEventListener("click",v=>{v.stopPropagation(),pt()}),document.addEventListener("click",()=>{re&&!re.hidden&&(re.hidden=!0,f?.setAttribute("aria-expanded","false"))}),document.addEventListener("keydown",v=>{v.key==="Escape"&&re&&!re.hidden&&(re.hidden=!0,f?.setAttribute("aria-expanded","false"))}),re?.querySelectorAll("[data-uv-tab-target]").forEach(v=>{v.addEventListener("click",()=>{pe(!0),O(v.dataset.uvTabTarget),re.hidden=!0})});let Je=Object.fromEntries(o.map(v=>[v,n[v]])),_e=r?tr(r,Je,v=>He(v),{labels:kl,order:o,classicNames:Eo()}):null,Ze=document.getElementById("uv-effect-count");Ze&&(Ze.textContent=String(o.length)),_e&&_e.highlight(u.current),document.getElementById("uv-strip-prev")?.addEventListener("click",()=>{r?.scrollBy({left:-260,behavior:"smooth"})}),document.getElementById("uv-strip-next")?.addEventListener("click",()=>{r?.scrollBy({left:260,behavior:"smooth"})});function He(v){if(n[v]){if(!d&&Z(v)){ee("WebGL 2 no disponible en este navegador");return}oe(I({effect:v,variant:Be(v)}),{record:!1}),u.auto&&lt()}}function kt(v){let T=o.indexOf(u.current),N=o[(T+v+o.length)%o.length];He(N)}function on(){let v=Cn[u.current]||[u.current,"","\u2014"],T=o.indexOf(u.current);ke("uv-effect-index",`${Hr(T+1)} / ${Hr(o.length)}`),ke("uv-effect-title",v[0]),ke("uv-effect-desc",v[1]),ke("uv-info-family",v[2]),ke("uv-info-renderer",Z(u.current)?"WebGL 2":"p5 \xB7 Canvas 2D"),G&&G.refresh(u.current),q&&(q.hidden=Z(u.current)),xa()}document.getElementById("uv-prev")?.addEventListener("click",()=>kt(-1)),document.getElementById("uv-next")?.addEventListener("click",()=>kt(1));function Pn(){b&&(b.replaceChildren(fe(u.paused?"play":"pause",18)),b.setAttribute("aria-label",u.paused?"Reanudar":"Pausar"),b.classList.toggle("is-paused",u.paused),document.getElementById("uv-live")?.classList.toggle("is-paused",u.paused))}b?.addEventListener("click",()=>{u.paused=Wo(!u.paused),Pn()});let Ee=document.getElementById("autoTransition"),st=document.getElementById("transitionInterval"),Re=document.getElementById("transitionIntervalValue");st&&(st.value=String(u.interval),Re&&(Re.textContent=`${u.interval}s`),st.addEventListener("input",()=>{u.interval=Number(st.value),Re&&(Re.textContent=`${u.interval}s`);try{localStorage.setItem(Dr,String(u.interval))}catch{}Q.setIntervalMs(u.interval*1e3),u.auto&&lt()}));function lt(){if(Q.setIntervalMs(u.interval*1e3),Q.stop(),K.mode==="curated"&&K.getState().scenes===0){Jo(u.interval*1e3,o,He);return}Q.start()}function Ct(v){u.auto=v,Ee&&(Ee.checked=v),v?lt():(Q.stop(),hi())}Ee?.addEventListener("change",()=>Ct(Ee.checked)),rr(document.getElementById("audio-spectrum")).start();let Pt={on:!1};function va(){if(!g)return;g.classList.toggle("is-on",Pt.on),g.setAttribute("aria-pressed",String(Pt.on)),g.closest(".uv-audio")?.classList.toggle("is-on",Pt.on);let v=g.querySelector("[data-uv-mic-label]");v&&(v.textContent=Pt.on?"Mic ON":"Audio")}g?.addEventListener("click",async()=>{if(Pt.on)await Ii(),Pt.on=!1,va();else try{await _i(),Pt.on=!0,va(),ee("Micr\xF3fono activo")}catch{g.classList.add("is-error"),setTimeout(()=>g.classList.remove("is-error"),1200),ee("No se pudo acceder al micr\xF3fono")}}),va();function Fi(){let v=document.getElementById("lite-mode-btn");if(!v)return;let T=Ke();v.classList.toggle("is-on",T),v.setAttribute("aria-pressed",String(T))}document.getElementById("lite-mode-btn")?.addEventListener("click",()=>{yo(!Ke()),Fi(),ee(`Modo lite ${Ke()?"activo":"desactivado"}`),setTimeout(xa,700)}),Fi();let _n=document.getElementById("preset-name"),Lt=document.getElementById("preset-list");function jr(){let v=ae();return{effect:u.current,interval:u.interval,audioEnabled:me().enabled,params:Z(u.current)?nn():null,scene:v}}function qr(){let v=`${Cn[u.current]?.[0]||u.current} ${new Date().toLocaleDateString("es-AR")}`,T=(_n?.value||"").trim()||v,N=vi(T,jr());if(!N){ee("No se pudo guardar el preset");return}_n&&(_n.value=""),Y(),jt(),ee(`Preset \u201C${N.name}\u201D guardado`)}document.getElementById("preset-save")?.addEventListener("click",qr),document.getElementById("uv-save-preset")?.addEventListener("click",()=>{pe(!0),O("presets"),_n?.focus()});let ya=document.createElement("div");ya.className="uv-preset-pack";let Gt=document.createElement("button");Gt.type="button",Gt.className="uv-btn uv-btn-quiet",Gt.id="uv-pack-export",Gt.textContent="Exportar pack";let Ht=document.createElement("button");Ht.type="button",Ht.className="uv-btn uv-btn-quiet",Ht.id="uv-pack-import",Ht.textContent="Importar pack";let et=document.createElement("input");et.type="file",et.accept="application/json",et.hidden=!0,et.id="uv-pack-file",ya.append(Gt,Ht,et),Lt?.parentNode&&Lt.parentNode.insertBefore(ya,Lt),Gt.addEventListener("click",()=>{let v=Tn();if(v.length===0){ee("Todav\xEDa no hay escenas para exportar");return}let T=hr(v,{name:"Umbral Vision"}),N=new Blob([pr(T)],{type:"application/json"}),U=URL.createObjectURL(N),J=document.createElement("a"),ue=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);J.href=U,J.download=`umbral-vision-pack-${ue}.json`,document.body.appendChild(J),J.click(),J.remove(),setTimeout(()=>URL.revokeObjectURL(U),1e3),ee(`Pack exportado (${v.length} escenas)`)}),Ht.addEventListener("click",()=>et.click()),et.addEventListener("change",async()=>{let v=et.files&&et.files[0];if(v)try{let T=await v.text(),N=gr(T,Tn().map(U=>U.id));N.scenes.forEach((U,J)=>{ma(U.name||`Importada ${J+1}`,U)}),Y(),jt(),ee(`Pack: ${N.added} agregadas \xB7 ${N.skipped} omitidas \xB7 ${N.failed} fallidas`)}catch(T){console.error("No se pudo importar el pack:",T),ee("No se pudo importar el pack")}finally{et.value=""}});function jt(){if(!Lt)return;Lt.replaceChildren();let v=bi();if(v.length===0){let T=document.createElement("p");T.className="uv-preset-empty",T.textContent="Todav\xEDa no hay presets. Guard\xE1 la configuraci\xF3n actual.",Lt.appendChild(T);return}for(let T of v){let N=document.createElement("div");N.className="uv-preset-item";let U=document.createElement("button");U.type="button",U.className="uv-preset-load";let J=document.createElement("b");J.textContent=T.name;let ue=document.createElement("span"),ct=Cn[T.state?.effect]?.[0]||T.state?.effect||"\u2014";ue.textContent=`${ct} \xB7 ${Pl(T.createdAt)}`,U.append(J,ue),U.addEventListener("click",()=>$r(T));let gt=document.createElement("button");gt.type="button",gt.className="uv-btn uv-btn-icon uv-preset-delete",gt.setAttribute("aria-label",`Eliminar ${T.name}`),gt.appendChild(fe("trash",14)),gt.addEventListener("click",()=>{mr(T.id),Y(),jt(),ee("Preset eliminado")}),N.append(U,gt),Lt.appendChild(N)}}function $r(v){if(!(!v||!v.state)){if(v.state.scene){u.styleId=ga(v.state.scene);try{localStorage.setItem(ba,u.styleId)}catch{}Fe(),oe(v.state.scene,{silent:!0,applyStyle:!1})}else n[v.state.effect]&&(He(v.state.effect),Z(v.state.effect)&&v.state.params&&(Ft(v.state.params),G?.refresh(v.state.effect)));v.state.interval&&(u.interval=v.state.interval,st&&(st.value=String(u.interval)),Re&&(Re.textContent=`${u.interval}s`)),ee(`Preset \u201C${v.name}\u201D cargado`)}}document.getElementById("capture-btn")?.addEventListener("click",async()=>{let v=await kr();ee(v?"PNG descargado":"No se pudo capturar el frame")}),document.getElementById("share-btn")?.addEventListener("click",async()=>{(await Cr({effect:u.current,interval:u.interval,audio:me().enabled,params:Z(u.current)?nn():null,scene:ae()})).method==="clipboard"?ee("URL copiada"):ee("No se pudo copiar la URL")}),document.getElementById("fullscreenBtn")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}),document.addEventListener("fullscreenchange",()=>{let v=document.getElementById("fullscreenBtn");v&&(v.replaceChildren(fe(document.fullscreenElement?"collapse":"expand",18)),v.setAttribute("aria-label",document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa"))});function ke(v,T){let N=document.getElementById(v);N&&(N.textContent=T)}function xa(){let v=la(),T=Z(u.current),N=Xo(),U=N&&(N.getAvg?.()||N.getInstant?.())||0;ke("uv-fps",`${Math.round(U)} FPS`),ke("uv-backend",T?"GPU":"P5"),ke("uv-info-fps",v?`${v.fps.toFixed(1)}`:Math.round(U).toString()),T&&v?(ke("uv-info-res",`${v.width}\xD7${v.height}`),ke("uv-info-quality",v.quality),ke("uv-info-particles",v.activeParticles>0?v.activeParticles.toLocaleString("es-AR"):"\u2014")):(ke("uv-info-res",`${window.innerWidth}\xD7${window.innerHeight}`),ke("uv-info-quality",Ke()?"lite":"high"),ke("uv-info-particles","\u2014"))}setInterval(xa,600),setInterval(()=>V.refresh(),120),Ir({selectByIndex:v=>{o[v]&&He(o[v])},prevEffect:()=>kt(-1),nextEffect:()=>kt(1),toggleAuto:()=>Ct(!u.auto),toggleFullscreen:()=>document.getElementById("fullscreenBtn")?.click(),toggleMic:()=>g?.click(),togglePanel:()=>R(!x),toggleOnboarding:()=>document.getElementById("onboarding")?.removeAttribute("hidden"),togglePause:()=>b?.click()}),window.matchMedia&&window.matchMedia("(max-width: 720px)").matches&&pe(!1),Ct(!1),u.paused=Ko(),Pn(),on();let In=ae(),Ri=In?ga(In):"natural";return Ri!=="natural"?u.styleId=Ri:u.styleId!=="natural"&&In&&oe(In,{record:!1,transitionMs:0}),Fe(),Ae(),X.hydrateThumbnails().then(v=>{v>0&&Ae()}),O("params"),he(),new URLSearchParams(window.location.search).has("nointro")||Nr({onFirstFrame:v=>requestAnimationFrame(()=>requestAnimationFrame(v))}),F(),typeof window<"u"&&(window.UV_STUDIO={getEngine:fi,getScene:sa,setScene:di,getEngineStats:la,getState:()=>({...u,immersive:x})}),D&&ee(D.removed>0?`Pack Nocturne \xB7 ${D.removed} presets viejos archivados`:"Pack Nocturne instalado"),{selectEffect:He,openTab:O,setImmersive:R,getState:()=>({...u,immersive:x}),refresh:on}}if(typeof window<"u"&&document.getElementById("uv-dock")&&!window.__UV_NO_AUTO_INIT__){let t=()=>{window.__UV_STUDIO_MOUNTED__||(window.__UV_STUDIO_MOUNTED__=!0,Ll())};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t):t()}export{Ll as mountStudioUI};

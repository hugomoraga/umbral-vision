var as=Object.defineProperty;var os=(t,e,n)=>e in t?as(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var he=(t,e,n)=>os(t,typeof e!="symbol"?e+"":e,n);function rn(t,e,n=parseFloat){let a=document.getElementById(t);if(!a)return e;let o=n(a.value);return isNaN(o)?e:o}function bt(t,e=.1){return Math.random()<e?(Math.random()-.5)*2:0}function Ea(t,e,n,a=.1,o=10){return Math.sin((t+e)*.1+n*a)*o}function Sa(t,e,n=1){return Math.sin(t*.05+e*.1)*n*20}function Dn(t,e,n,a=.01){let o=Math.sin(t*a+n)*.5,i=Math.cos(e*a+n*.7)*.5;return(o+i)*50}var Ma={sync:{mode:"grid",bpm:"auto",fallbackBpm:128,minBpm:80,maxBpm:180,visualLatencyMs:28},kick:{rangeHz:[35,120],refractoryMs:180,threshold:1.55,minFlux:.006,sensitivity:1,depth:.7,decaySec:1.5,spring:18,damping:4.5,cameraDolly:.03,bloomPulse:.18},bassBody:{attackMs:80,releaseMs:800,scale:.05},midFlow:{attackMs:120,releaseMs:600,twist:.22,waveSpeed:.8,waveAmp:.12},highShimmer:{attackMs:15,releaseMs:180,porosity:.5,microDisplace:.012},volume:{exposure:.2,bloom:.15},dynamics:{autoGain:.6,floor:.04},agc:{autoGain:.6,floor:.03,decay:.996,onsetThreshold:1.6,onsetMinFlux:.0015,refractoryMs:140},feedback:{amount:.25,decay:.92,zoom:.5,rotation:.3,warp:.5,bassZoom:.35,midRotation:.4,kickDecay:.035,highWarp:.25},effects:{fluidFields:{kick:1,body:.7,mid:.9,high:1},organicStructures:{kick:1,body:.8,mid:1,high:1},mathematicalForms:{kick:1,body:.5,mid:.8,high:.8},temporalVeil:{kick:1,body:.6,mid:.9,high:.8}}},Bo="umbral-vision:audio-map",ut=Ta(Ma),qt=No();function Ta(t){return JSON.parse(JSON.stringify(t))}function _t(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function sn(t,e){if(!_t(e))return t;for(let[n,a]of Object.entries(e))_t(a)&&_t(t[n])?sn(t[n],a):a!==void 0&&(t[n]=Array.isArray(a)?a.slice():a);return t}function No(){try{if(typeof localStorage>"u")return{};let t=localStorage.getItem(Bo),e=t?JSON.parse(t):{};return _t(e)?e:{}}catch{return{}}}function Io(){try{if(typeof localStorage>"u")return;localStorage.setItem(Bo,JSON.stringify(qt))}catch{}}function Fa(){return ut=Ta(Ma),sn(ut,qt),ut}Fa();async function is(t=null){let e=null;if(typeof window<"u"&&typeof window.fetch=="function")try{let a=t||new URL("./audio-map.json",import.meta.url).href,o=await window.fetch(a,{cache:"no-cache"});o.ok&&(e=await o.json())}catch{}let n=typeof window<"u"?window.UV_AUDIO_MAP:null;return qt=No(),ut=Ta(Ma),_t(e)&&sn(ut,e),_t(n)&&sn(ut,n),sn(ut,qt),ut}function Q(){return ut}function $t(t,e){let n=String(t).split("."),a=qt;for(let o=0;o<n.length-1;o++){let i=n[o];_t(a[i])||(a[i]={}),a=a[i]}return a[n[n.length-1]]=e,Io(),Fa()}function Do(){return qt={},Io(),Fa()}typeof window<"u"&&typeof window.fetch=="function"&&is();var We=null,Fe=null,ln=null,On=null,Ke=null,Ye=null,ot=null,mn=0,dn=!1,Hn=2048,rs=.35,ss=.045,ls=.22,Ra=.012,ka=.09,cs=.035,us=.16,zn=30,Ba=32,Ve={bass:[20,160],mid:[160,2e3],high:[2e3,12e3]},k={enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,flux:0,bassBody:0,midFlow:0,highShimmer:0,bassFast:0,midFast:0,highFast:0,bassSlow:0,midSlow:0,highSlow:0,waveRms:0,transient:0,bassOnset:!1,midOnset:!1,highOnset:!1,kick:0,kickFlash:0,kickTrigger:!1,kickStrength:0,kickOnset:!1,kickInterval:0,kickFlux:0,kickEnergy:0,bpm:0,beatPhase:0,tempoConfidence:0,syncMode:"grid"},Un=.12,Qt={bass:.12,mid:.12,high:.12},cn={bass:.001,mid:.001,high:.001},Ae=0,Na=new Float32Array(zn),Vn=0,Bt=0,Kt=0,Ia=-10,Da=new Float32Array(Ba),Gn=0,Nt=0,vt=-10,un={bass:-10,mid:-10,high:-10},Oa=0,za=0,jn=-10,Yt=0,Xt=0,It=[],Dt=0,Va=0,yt=0,xt=[],Ua=null;function Ca(t,e,n){let a=Math.max(0,Math.floor(e)),o=Math.min(t.length,Math.max(a+1,Math.ceil(n))),i=0;for(let r=a;r<o;r++)i+=t[r];return i/(o-a)/255}function ms(t,e=44100,n=Hn){if(!t||t.length===0)return{bass:0,mid:0,high:0,rms:0};let a=t.length,o=e/n,i=c=>c/o,r=0;for(let c=0;c<a;c++){let m=t[c]/255;r+=m*m}let s=Math.min(1,Math.sqrt(r/a)*1.6),l={bass:[i(Ve.bass[0]),i(Ve.bass[1])],mid:[i(Ve.mid[0]),i(Ve.mid[1])],high:[i(Ve.high[0]),i(Ve.high[1])]};return{bass:Ca(t,l.bass[0],l.bass[1]),mid:Ca(t,l.mid[0],l.mid[1]),high:Ca(t,l.high[0],l.high[1]),rms:s}}function ds(t){if(!t.length)return 0;let e=t.slice().sort((a,o)=>a-o),n=e.length>>1;return e.length%2?e[n]:(e[n-1]+e[n])/2}function fs(t,e){return t.length?t.reduce((n,a)=>n+Math.abs(a-e),0)/t.length:0}function Ue(t,e,n,a=ss,o=ls){let i=e>t?a:o,r=1-Math.exp(-Math.max(0,n)/Math.max(.001,i));return t+(e-t)*r}function Wt(t,e){let n=Number(t);return Number.isFinite(n)&&n>0?n/1e3/3:e}function mt(t,e,n){return Math.min(n,Math.max(e,t))}function hs(t,e,n){let a=Math.pow(.996,Math.max(0,e)*60);Un=Math.max(t,Un*a);let o=mt(Number(n.dynamics?.autoGain??.6),0,1),i=Math.max(.01,Number(n.dynamics?.floor??.04));return Math.max(Un*(1-o*.35),i)}function Pa(t,e,n,a){let o=Number(a.agc?.decay??.996),i=Math.pow(o,Math.max(0,n)*60);Qt[t]=Math.max(e,Qt[t]*i);let r=mt(Number(a.agc?.autoGain??a.dynamics?.autoGain??.6),0,1),s=Math.max(.008,Number(a.agc?.floor??a.dynamics?.floor??.03));return Math.max(Qt[t]*(1-r*.35),s)}function qn(){k.enabled=!1;for(let t of Object.keys(k))t==="syncMode"?k[t]="grid":t==="kickTrigger"||t==="kickOnset"||t==="enabled"||t.endsWith("Onset")?k[t]=!1:k[t]=0;Un=.12,Qt.bass=.12,Qt.mid=.12,Qt.high=.12,cn.bass=.001,cn.mid=.001,cn.high=.001,mn=0,Ye&&Ye.fill(128),Ae=0,Vn=0,Bt=0,Na.fill(0),Kt=0,Ia=-10,Gn=0,Nt=0,Da.fill(0),vt=-10,un.bass=-10,un.mid=-10,un.high=-10,Oa=0,za=0,jn=-10,Yt=0,Xt=0,It.length=0,Dt=0,Va=0,yt=0,xt=[],Ua=null,ot&&ot.fill(0)}function ps(t,e){let n=Q(),a=Number(n.sync?.minBpm??80),o=Number(n.sync?.maxBpm??180),i=60/o,r=60/a;if(e<i||e>r)return;It.push(e),It.length>8&&It.shift();let s=ds(It);Dt=s>0?mt(60/s,a,o):0;let l=s>0?fs(It,s)/s:1,c=mt(It.length/4,0,1);Va=mt((1-l*7)*c,0,1)}function La(t){let e=t.sync?.bpm;return typeof e=="number"&&Number.isFinite(e)?mt(e,Number(t.sync?.minBpm??80),Number(t.sync?.maxBpm??180)):Dt||Number(t.sync?.fallbackBpm??128)}function _a(t,e,n){let a=Math.max(0,Number(n.sync?.visualLatencyMs??28))/1e3;xt.push({at:e+a,strength:mt(t,0,1)}),xt.length>8&&xt.shift()}function gs(t,e){jn=e,Yt=t,Xt=1,k.kick=t,k.kickFlash=1,k.kickTrigger=!0,k.kickStrength=t}function bs(t){if(!xt.length)return;let e=[];if(xt=xt.filter(n=>n.at<=t?(e.push(n),!1):!0),e.length){let n=e.reduce((a,o)=>o.strength>a.strength?o:a);gs(n.strength,t)}}function vs(t){let e=Q(),n=Fe.context?.sampleRate||44100,a=Fe.fftSize||Hn,o=ms(Ke,n,a);k.syncMode=e.sync?.mode||"grid",k.kickTrigger=!1,k.kickOnset=!1,k.syncMode!==Ua&&(xt=[],yt=0,Ua=k.syncMode);let i=Ke.length,r=n/a,s=(L,Y)=>[Math.max(1,Math.floor(L/r)),Math.min(i-1,Math.ceil(Y/r))],l=s(Ve.bass[0],Ve.bass[1]),c=s(Ve.mid[0],Ve.mid[1]),m=s(Ve.high[0],Ve.high[1]),u=Pa("bass",o.bass,t,e),d=Pa("mid",o.mid,t,e),h=Pa("high",o.high,t,e),f=hs(Math.max(o.bass,o.mid,o.high),t,e),y=(L,Y)=>Math.min(1.5,L/Y*.7+L/f*.3),g=y(o.bass,u),b=y(o.mid,d),A=y(o.high,h);k.rms=Ue(k.rms,Math.min(1.5,o.rms*2.6),t,cs,us),k.bass=Ue(k.bass,g,t),k.mid=Ue(k.mid,b,t),k.high=Ue(k.high,A,t),k.bassFast=Ue(k.bassFast,g,t,Ra,ka),k.midFast=Ue(k.midFast,b,t,Ra,ka),k.highFast=Ue(k.highFast,A,t,Ra,ka),k.bassBody=Ue(k.bassBody,g,t,Wt(e.bassBody?.attackMs,.06),Wt(e.bassBody?.releaseMs,.6)),k.midFlow=Ue(k.midFlow,b,t,Wt(e.midFlow?.attackMs,.08),Wt(e.midFlow?.releaseMs,.5)),k.highShimmer=Ue(k.highShimmer,A,t,Wt(e.highShimmer?.attackMs,.02),Wt(e.highShimmer?.releaseMs,.18)),k.bassSlow=k.bassBody,k.midSlow=k.midFlow,k.highSlow=k.highShimmer;let p=0,x=0;if(Ye&&Ye.length){let L=0;for(let Y=0;Y<Ye.length;Y++){let se=(Ye[Y]-128)/128;L+=se*se;let C=Math.abs(se);C>x&&(x=C)}p=Math.sqrt(L/Ye.length)}let S=Math.max(0,p-mn);mn=p,k.waveRms=Ue(k.waveRms,Math.min(1,p*3.5),t,.02,.12),k.transient=Ue(k.transient,Math.min(1,S*18+x*.08),t,.01,.1),k.energy=k.bass*.55+k.mid*.3+k.high*.15,k.level=Math.min(1,k.rms*1.15+k.energy*.22);let w=0,E=0,M=0,F=0,R=0,_=0,z=Number(e.kick?.rangeHz?.[0]??35),$=Number(e.kick?.rangeHz?.[1]??120),G=Math.max(1,Math.floor(z/r)),V=Math.min(i-1,Math.ceil($/r));if(ot&&ot.length===i)for(let L=0;L<i;L++){let Y=Ke[L]-ot[L];Y>0&&(w+=Y,L>=G&&L<=V&&(E+=Y),L>=l[0]&&L<=l[1]?F+=Y:L>=c[0]&&L<=c[1]?R+=Y:L>=m[0]&&L<=m[1]&&(_+=Y)),ot[L]=Ke[L]}else{ot=new Float32Array(i);for(let L=0;L<i;L++)ot[L]=Ke[L]}let ie=Math.max(1.25,Number(e.agc?.onsetThreshold??1.6)),X=Math.max(5e-4,Number(e.agc?.onsetMinFlux??.0015)),N=Math.max(.06,Number(e.agc?.refractoryMs??140)/1e3),O={bass:F/Math.max(1,l[1]-l[0]+1)/255*5.5,mid:R/Math.max(1,c[1]-c[0]+1)/255*4.2,high:_/Math.max(1,m[1]-m[0]+1)/255*4.8};for(let L of["bass","mid","high"]){let Y=O[L],se=cn[L],C=Y>se*ie&&Y>X&&Ae-un[L]>N;k[`${L}Onset`]=C,C&&(un[L]=Ae),cn[L]=se*.92+Y*.08}for(let L=G;L<=V;L++)M+=Ke[L];M=M/Math.max(1,V-G+1)/255;let W=M-za;za=M,w=w/i/255*3.2,E=E/Math.max(1,V-G+1)/255*6.5,Na[Vn]=w,Vn=(Vn+1)%zn,Bt<zn&&Bt++;let K=0;for(let L=0;L<Bt;L++)K+=Na[L];K=Bt>0?K/Bt:0,Kt*=Math.exp(-t/.14),Kt<.001&&(Kt=0),Bt===zn&&w>K*1.55&&w>.012&&Ae-Ia>.12&&(Kt=1,Ia=Ae),k.beat=Kt,Da[Gn]=E,Gn=(Gn+1)%Ba,Nt<Ba&&Nt++;let J=0;for(let L=0;L<Nt;L++)J+=Da[L];J=Nt>0?J/Nt:0;let ue=Math.max(1.05,Number(e.kick?.threshold??1.55)),Re=Math.max(.001,Number(e.kick?.minFlux??.006)),Ie=Dt>0?60/La(e):0,ke=Math.max(Math.max(.05,Number(e.kick?.refractoryMs??180)/1e3),Ie*.85),re=mt(Number(e.kick?.sensitivity??1),.2,4);if(Nt>=6&&E>J*ue/re&&E>Re&&M>.04&&W>.025&&Ae-vt>ke){let L=mt(.35+E/Math.max(.001,J*ue)*.45+M*.5,.35,1),Y=Ae-vt;if(vt>=0){let se=60/Number(e.sync?.maxBpm??180),C=60/Number(e.sync?.minBpm??80),P=Y;for(;P>0&&P<se;)P*=2;for(;P>C;)P/=2;Y=P,k.kickInterval=Y,ps(Ae,Y)}k.kickOnset=!0,vt=Ae,Oa=L,(e.sync?.mode==="kick"||e.sync?.mode==="grid"&&!Dt)&&_a(L,Ae,e)}if(e.sync?.mode==="grid"&&(Dt>0||typeof e.sync?.bpm=="number")){let L=60/La(e);(!yt||yt<Ae-L*2)&&(yt=(vt>=0?vt:Ae)+L);let Y=0;for(;Ae>=yt&&Y<2;){let se=Ae-vt,C=se<L*1.45?Math.max(.4,Oa*(1-se/(L*2))):.35;_a(C,yt,e),yt+=L,Y++}}let rt=Math.max(.15,Number(e.kick?.decaySec??1.5));Yt*=Math.exp(-t/rt),Yt<.001&&(Yt=0),Xt*=Math.exp(-t/.18),Xt<.001&&(Xt=0),bs(Ae),k.kick=Yt,k.kickFlash=Xt,k.kickFlux=E,k.kickEnergy=M;let et=La(e);k.bpm=Dt>0||typeof e.sync?.bpm=="number"?Math.round(et*10)/10:0,k.tempoConfidence=typeof e.sync?.bpm=="number"?1:Va,k.beatPhase=k.bpm>0&&jn>=0?(Ae-jn)/(60/k.bpm)%1:0,k.flux=w,k.enabled=!0,Ae+=t}async function Oo(){if(dn)return!0;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("getUserMedia no est\xE1 disponible en este navegador");let t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(On=t,!We||We.state==="closed"){let e=window.AudioContext||window.webkitAudioContext;We=new e}return We.state==="suspended"&&await We.resume(),Fe=We.createAnalyser(),Fe.fftSize=Hn,Fe.smoothingTimeConstant=rs,Ke=new Uint8Array(Fe.frequencyBinCount),Ye=new Uint8Array(Fe.fftSize||Hn),ot=null,mn=0,ln=We.createMediaStreamSource(t),ln.connect(Fe),dn=!0,qn(),!0}function $n(t=1/60){if(!dn||!Fe||!Ke){k.enabled&&qn();return}try{Fe.getByteFrequencyData(Ke),Ye&&typeof Fe.getByteTimeDomainData=="function"&&Fe.getByteTimeDomainData(Ye),vs(Math.min(.1,Math.max(.001,t)))}catch{qn()}}async function zo(){if(dn=!1,ln){try{ln.disconnect()}catch{}ln=null}if(Fe){try{Fe.disconnect()}catch{}Fe=null}if(On){try{On.getTracks().forEach(t=>t.stop())}catch{}On=null}if(We&&We.state!=="closed")try{await We.close()}catch{}We=null,Ke=null,Ye=null,ot=null,mn=0,qn()}function de(){return{enabled:dn,level:k.level,kick:k.kick,bpm:k.bpm,mode:k.syncMode}}function Ge(){return k}function Uo(){return Ke}var dt={tunnel:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=de(),o=rn("ellipseCount",100,parseInt),i=rn("ellipseSpacing",10),r=rn("angleIncrement",.05),s=rn("ellipseSizeFactor",1),l=r,c=s,m=1;n&&a>.01&&(l=r*(1+a*3),c=s*(1+a*2),m=1+a*4),t.strokeWeight(m),t.colorMode(t.HSB,360,100,100);let u=200,d=a*30,h=40+a*30,f=30+a*40;t.stroke((u+d)%360,h,f),t.background(0,8),t.translate(t.width/2,t.height/2);for(let y=0;y<o;y++){let g=y*i,b=e+y*.1,A=g*c;if(n&&a>.01){let p=Math.sin(b+e*2)*a*30;A+=p}t.ellipse(g*Math.cos(b),g*Math.sin(b),A,A)}e+=l}}},spiral:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=de();t.background(0,5),t.translate(t.width/2,t.height/2);let o=300,i=Math.min(t.width,t.height)*.45,r=n&&a>.01?1+a*1.5:1;for(let s=0;s<o;s++){let l=s/o*Math.PI*12+e*r,c=s/o*i,m=2+Math.sin(l*3+e)*1.5,u=(220+l*20+e*15)%360,d=25+a*25,h=20+a*35;t.stroke(u,d,h),t.strokeWeight(1+a*2),t.noFill(),t.ellipse(c*Math.cos(l),c*Math.sin(l),m,m)}e+=.02*r}}},mandala:t=>{let e=0,n=12,a=6,o=6,i=Math.PI*2,r=i/o,s=new Float32Array(o),l=new Float32Array(o);for(let c=0;c<o;c++)s[c]=Math.cos(r*c),l[c]=Math.sin(r*c);return{draw:c=>{let m=!!(c&&c.isLite),u=c?.variant==="flower",d=u?m?5:9:m?a:n,{enabled:h,level:f}=de();t.background(0,8),t.push(),t.translate(t.width/2,t.height/2);let y=h&&f>.01?1+f*1.2:1;e+=(u?.01:.008)*y;let g=new Array(d);for(let b=0;b<d;b++)g[b]=u?6+b*2:8+b*3;for(let b=0;b<d;b++){let A=e*(1+b*(u?.12:.08)),p=u?26+b*30:40+b*35,x=g[b],S=i/x;t.push(),t.rotate(A);for(let w=0;w<x;w++){let E=S*w,M=Math.cos(E),F=Math.sin(E),R=p*M,_=p*F,z=(u?15:20)+Math.sin(A*2+w)*(u?7:10),$=f*15,G=(z+$)/2,V=u?(300+b*16+w*12+e*40)%360:(180+b*15+w*10+e*30)%360,ie=(u?42:30)+f*20,X=(u?30:25)+f*30;t.fill(V,ie,X),t.stroke(V,ie+10,X+10),t.strokeWeight(.5),t.push(),t.translate(R,_),t.rotate(E),t.beginShape();for(let N=0;N<o;N++)t.vertex(G*s[N],G*l[N]);t.endShape(t.CLOSE),t.pop()}t.pop()}t.pop()}}},particles:t=>{let e=[],n=!1;return{draw:()=>{let{enabled:a,level:o}=de();if(!n){for(let s=0;s<150;s++)e.push({x:Math.random()*t.width,y:Math.random()*t.height,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,size:Math.random()*5+2,hue:Math.random()*360});n=!0}t.background(0,12);let i=a&&o>.01?1+o*2:1;for(let r=0;r<e.length;r++){let s=e[r];s.x+=s.vx*i,s.y+=s.vy*i,(s.x<0||s.x>t.width)&&(s.vx*=-1),(s.y<0||s.y>t.height)&&(s.vy*=-1),s.x=t.constrain(s.x,0,t.width),s.y=t.constrain(s.y,0,t.height);let l=s.size*(1+o*1.5);s.hue=(s.hue+1.5*i)%360;let c=(200+s.hue*.3)%360,m=20+o*15,u=15+o*25;t.fill(c,m,u),t.noStroke(),t.ellipse(s.x,s.y,l,l);for(let d=r+1;d<e.length;d++){let h=e[d],f=t.dist(s.x,s.y,h.x,h.y);if(f<80){let y=t.map(f,0,80,60,0);t.stroke(c,m,u,y),t.strokeWeight(.5),t.line(s.x,s.y,h.x,h.y)}}}}}},waves:t=>{let e=0;return{draw:n=>{let a=n?.variant==="interference",{enabled:o,level:i}=de();t.background(0,6);let r=o&&i>.01?i:.1;e+=.04*(1+r);let s=a?10:6,l=t.height/2;for(let c=0;c<s;c++){let m=(a?22:40)+c*(a?18:25),u=(a?.028:.015)+c*.008,d=.04+c*.015;t.beginShape(),t.noFill();let h=a?(190+c*11+e*7)%360:(35+c*8+e*5)%360,f=(a?38:25)+i*20,y=(a?30:20)+i*35;t.stroke(h,f,y),t.strokeWeight((a?1:1.5)+i*2);for(let g=0;g<t.width;g+=4){let b=l+Math.sin(g*u+e+c)*m*(1+r)+Math.cos(g*u*.7+e*1.3)*m*.4*r;a&&(b+=Math.sin(g*u*1.7-e*.8+c*1.7)*m*.45,b+=Math.sin(g*.09+e*.6)*10*i),t.vertex(g,b)}t.endShape()}}}},fractal:t=>{let e=0,n=6,a=4,o=4,i=3,r=Math.PI*2;return{draw:s=>{let{enabled:l,level:c}=de();t.background(0,5),t.push(),t.translate(t.width/2,t.height/2);let m=!!(s&&s.isLite),u=l&&c>.01?1+c*1.5:1;e+=.008*u;let d=m?a:n,h=m?i:o,f=r/d,y=90;function g(b,A,p){if(A===0)return;let x=(190+A*12+e*20)%360,S=30+c*15,w=20+c*25;t.stroke(x,S,w),t.strokeWeight(A*1.5+c*2),t.push(),t.rotate(p),t.line(0,0,0,-b),t.translate(0,-b);for(let E=0;E<d;E++){let M=f*E+e*.4,F=b*.72*(1+c*.25);g(F,A-1,M)}t.pop()}for(let b=0;b<d;b++){let A=f*b;g(y*(1+c*.5),h,A+e)}t.pop()}}},matrix:t=>{let e="01\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F2\u30F3",n=[],a=!1,o=20;return{draw:()=>{let{enabled:i,level:r}=de();if(!a){for(let l=0;l<50;l++)n.push({x:Math.random()*t.width,y:Math.random()*t.height,speed:Math.random()*5+2,length:Math.floor(Math.random()*20)+5});a=!0}t.background(0,20),t.colorMode(t.HSB,360,100,100);let s=i&&r>.01?1+r*1.5:1;t.textSize(o),t.textAlign(t.CENTER);for(let l of n){l.y+=l.speed*s,l.y>t.height+l.length*o&&(l.y=-l.length*o,l.x=Math.random()*t.width);for(let c=0;c<l.length;c++){let m=l.y-c*o;if(m>0&&m<t.height){let u=t.map(c,0,l.length,80,5),d=140,h=30+r*20,f=15+r*25;t.fill(d,h,f,u);let y=e[Math.floor(Math.random()*e.length)];t.text(y,l.x,m)}}}}}},glitch:t=>{let e=0,n=0;return{draw:()=>{let{enabled:a,level:o}=de();t.background(0,5),e+=.05;let i=a&&o>.01?o:.1;n=o*30;for(let r=0;r<t.height;r+=3){let s=bt(e+r*.01,.03+o*.08),l=s*n,c=(200+s*20)%360,m=15+o*15,u=10+o*20;t.stroke(c,m,u),t.strokeWeight(.5),t.line(0+l,r,t.width+l,r)}for(let r=0;r<4;r++){let s=e+r*.6,l=t.height/2+Math.sin(s)*80,c=Ea(0,l,s,.15,n*.8),m=(210+r*15)%360,u=20+o*15,d=15+o*25;t.stroke(m,u,d),t.strokeWeight(1.5+o*2),t.noFill(),t.beginShape();for(let h=0;h<t.width;h+=4){let f=l+c+Math.sin(h*.015+s)*25;t.vertex(h,f)}t.endShape()}}}},melt:t=>{let e=0,n=[],a=!1;return{draw:()=>{let{enabled:o,level:i}=de();if(!a){for(let s=0;s<200;s++)n.push({x:Math.random()*t.width,y:Math.random()*t.height*.3,vx:(Math.random()-.5)*2,vy:Math.random()*2+1,size:Math.random()*8+3,hue:Math.random()*360,melt:0});a=!0}t.background(0,20),e+=.02;let r=o&&i>.01?1+i*2:1;for(let s of n){let l=Sa(s.y,e,i+.3);s.x+=s.vx*r+l*.1,s.y+=s.vy*r,s.y>t.height&&(s.y=-10,s.x=Math.random()*t.width,s.melt=0),s.melt+=.05*r;let c=s.size*(1-s.melt*.1)*(1+i);s.hue=(s.hue+2*r)%360;let m=i*20,u=bt(e+s.x*.01,.08)*m,d=bt(e+s.y*.01,.08)*m*.5,h=(220+s.hue*.2)%360,f=20+i*12,y=15+i*20;t.fill(h,f,y),t.stroke(h,f+5,y+5),t.strokeWeight(.3),t.push(),t.translate(s.x+u,s.y+d),t.rotate(s.melt*.4);let g=Math.sin(s.melt*2)*.2;t.ellipse(0,0,c*(1+g),c*(1+s.melt*.25)),t.pop()}}}},fractalGlitch:t=>{let e=0,n=0;return{draw:()=>{let{enabled:a,level:o}=de();t.background(0,8),t.translate(t.width/2,t.height/2);let i=a&&o>.01?1+o*1.3:1;e+=.008*i,n+=.04*(1+o);let r=5,s=4,l=130,c=o*15;function m(d,h,f,y=0,g=0){if(h===0||d<8)return;let b=Math.sin(n+h*.3)>.8,A=b?bt(n+h,.15)*c:0,p=Dn(y,g,n,.012)*(b?.4:.1),x=(190+h*12+e*10)%360,S=22+o*10,w=16+o*18;t.stroke(x,S,w),t.strokeWeight(h*.7+o*1),t.push(),t.translate(y,g),t.rotate(f+A*.03);let E=p*.03,M=-d+p*.05;t.line(0,0,E,M),t.translate(E,M);let F=Math.PI*2/r;for(let R=0;R<r;R++){let _=F*R+e*.25+A*.01,z=d*.78,$=h-1;$>0&&z>8&&m(z,$,_,0,0)}t.pop()}let u=bt(n,.1)*c*.2;m(l*(1+o*.3),s,e+u*.02)}}},waveGlitch:t=>{let e=0,n=8,a=4,o=3,i=6,r=Math.PI*2,s=[],l=[],c=!1;return{draw:m=>{let u=!!(m&&m.isLite),d=u?a:n,h=u?i:o,{enabled:f,level:y}=de();if(t.background(0,15),e+=.08,!c){for(let p=0;p<n;p++)s[p]=Math.random()*r,l[p]=Math.random()*r;c=!0}let g=f&&y>.01?y:.1,b=y*40,A=t.height/2;for(let p=0;p<d;p++){let x=(.15+p*.05)*(p%2===0?1:-1),S=40+p*25,w=.015+p*.008,E=.02+p*.01;l[p]+=E*(1+y*.3);let M=(Math.sin(l[p])+1)/2,F=S*.3,R=S*1.5,_=F+M*(R-F);s[p]+=x*(1+y*.5),t.beginShape(),t.noFill();let z=(30+p*6+e*8)%360,$=20+y*15,G=18+y*28;t.stroke(z,$,G),t.strokeWeight(1.2+y*1.5);for(let V=0;V<t.width;V+=h){let ie=V*w+s[p]+p*.5,X=A+Math.sin(ie)*_*(1+g);X+=Math.sin(e*.3+p*.4)*10*g;let N=bt(e+V*.01+p,.06+y*.04)*b*.7,O=bt(e+V*.015+p*.5,.08)*b*.4,W=Ea(V,X,e+p,.12,b*.25),K=Sa(X,e+p*.25,y*.4)*.2;X+=O+W+K;let J=V+N;t.vertex(J,X)}t.endShape()}}}},sacredGeometry:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=de();t.background(0,4),t.translate(t.width/2,t.height/2);let o=n&&a>.01?1+a*1.2:1;e+=.006*o;let i=10,r=60;for(let s=0;s<i;s++){let l=e*(1+s*.05),c=r+s*30,m=6+s*2;t.push(),t.rotate(l);let u=(180+s*8+e*10)%360,d=25+a*12,h=18+a*22;t.stroke(u,d,h),t.strokeWeight(1+s*.1+a*1.5),t.noFill(),t.beginShape();for(let f=0;f<m;f++){let y=Math.PI*2/m*f,g=c*(1+Math.sin(l*2+f)*.1*a);t.vertex(g*Math.cos(y),g*Math.sin(y))}t.endShape(t.CLOSE),t.pop()}}}},biomech:t=>{let e=0,n=[],a=!1,o=null;return{draw:i=>{let r=i?.variant==="coral"||i?.variant==="tendril"?i.variant:"biomech",s=r==="coral",l=r==="tendril",{enabled:c,level:m}=de();if(!a||o!==r){n.length=0,o=r;let d=s?12:l?6:8;for(let h=0;h<d;h++)n.push({x:t.width/(d+1)*(h+1),y:t.height/2,size:s?28+Math.random()*18:l?62+Math.random()*28:40+Math.random()*30,rotation:Math.random()*Math.PI*2,segments:s?10+Math.floor(Math.random()*7):l?5+Math.floor(Math.random()*3):8+Math.floor(Math.random()*6)});a=!0}t.background(0,6),e+=.02;let u=c&&m>.01?1+m*1.3:1;for(let d of n){d.rotation+=(s?.006:l?.012:.003)*u,t.push(),t.translate(d.x,d.y),t.rotate(d.rotation),l&&t.scale(.55,1.55),s&&t.scale(1.08,1);let h=s?(12+d.x*.05+e*3)%360:l?(285+d.x*.08+e*4)%360:(200+d.x*.1+e*5)%360,f=(s?48:l?35:18)+m*12,y=(s?28:l?24:12)+m*20;t.stroke(h,f,y),t.strokeWeight(1.5+m*2),t.noFill();let g=s?.45:l?.14:.3;t.beginShape();for(let A=0;A<d.segments;A++){let p=Math.PI*2/d.segments*A,x=Dn(d.x,d.y,e+A,.05)*g,S=d.size*(1+x)*(1+m*.3);t.vertex(S*Math.cos(p),S*Math.sin(p))}t.endShape(t.CLOSE);let b=s?4:l?2:3;for(let A=0;A<b;A++){let p=d.size*(l?.2+A*.28:.3+A*.2);t.beginShape();for(let x=0;x<d.segments;x++){let S=Math.PI*2/d.segments*x+e*.1,w=Dn(d.x,d.y,e+x,.08)*(s?.3:.2),E=p*(1+w);t.vertex(E*Math.cos(S),E*Math.sin(S))}t.endShape(t.CLOSE)}t.pop()}}}},dune:t=>{let e=0,n=4,a=2,o=6,i=Math.PI*2/o,r=new Float32Array(o),s=new Float32Array(o),l=new Float32Array(o),c=new Float32Array(o);for(let m=0;m<o;m++)r[m]=Math.cos(i*m),s[m]=Math.sin(i*m),l[m]=Math.cos(i*m+Math.PI/6),c[m]=Math.sin(i*m+Math.PI/6);return{draw:m=>{let u=!!(m&&m.isLite),d=u?a:n,{enabled:h,level:f}=de();t.background(0,5),e+=.03;let y=h&&f>.01?f:.1,g=t.height*.6,b=u?4:2;for(let E=0;E<d;E++){let M=30+E*20,F=.01+E*.005,R=.03+E*.01;t.beginShape(),t.noFill();let _=(25+E*3+e*2)%360,z=20+f*15,$=15+f*25;t.stroke(_,z,$),t.strokeWeight(2+f*2);for(let G=0;G<t.width;G+=b){let V=g+Math.sin(G*F+e*R+E)*M*(1+y)+Math.cos(G*F*.6+e*1.2)*M*.3*y;t.vertex(G,V)}t.endShape()}t.push(),t.translate(t.width/2,t.height*.3);let A=80+f*40,p=e*.02;t.push(),t.rotate(p);let x=(30+e*3)%360,S=15+f*10,w=20+f*20;t.stroke(x,S,w),t.strokeWeight(1.5+f*1.5),t.noFill();for(let E=0;E<o;E++){let M=A*r[E],F=A*s[E],R=A*.6*l[E],_=A*.6*c[E];t.line(M,F,R,_)}t.pop(),t.pop()}}},yinYang:t=>{let e=0,n=.03;return{draw:()=>{let{enabled:a,level:o}=de(),i=a&&o>.01?1+o*.6:1;t.colorMode(t.RGB),t.background(150,150,150),t.colorMode(t.HSB,360,100,100),t.translate(t.width/2,t.height/2),t.rotate(e);let r=Math.min(t.width,t.height)*.62,s=r/2;t.noStroke(),t.fill(0,0,100),t.circle(0,0,r),t.fill(0,0,0),t.arc(0,0,r,r,t.HALF_PI,t.PI+t.HALF_PI,t.PIE),t.fill(0,0,100),t.circle(0,-s/2,s),t.fill(0,0,0),t.circle(0,s/2,s),t.fill(0,0,0),t.circle(0,-s/2,s/4),t.fill(0,0,100),t.circle(0,s/2,s/4);let l=33e-5*i;n+=l;let c=.84*i;n>c&&(n=c),e+=n*i}}}};console.log("Umbral Vision - Efectos cargados:",Object.keys(dt));var fe=class{constructor(e={}){this.params={},this.time=0,this.elapsed=0,this._resetParams(),e&&this.setParameters(e)}_resetParams(){for(let[e,n]of Object.entries(this.constructor.schema))this.params[e]=n.default}setParameters(e){if(!e)return[];let n=this.constructor.schema,a=[];for(let[o,i]of Object.entries(e)){let r=n[o];if(!r)continue;let s;if(r.type==="boolean")s=!!i;else{if(s=Number(i),!Number.isFinite(s))continue;r.type==="int"&&(s=Math.round(s)),typeof r.min=="number"&&(s=Math.max(r.min,s)),typeof r.max=="number"&&(s=Math.min(r.max,s))}s!==this.params[o]&&(this.params[o]=s,a.push(o))}return a}getParameters(){return{...this.params}}getSchema(){return this.constructor.schema}update(e,n){this.time+=e,this.elapsed+=e}render(e){throw new Error("Effect.render() must be implemented")}onResize(e,n){}initialize(){}dispose(){}};he(fe,"schema",{});function Vo(t,e,n,a){let o=t.createShader(e);if(t.shaderSource(o,n),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS)){let i=t.getShaderInfoLog(o);throw t.deleteShader(o),new Error(`[${a}] shader compile error:
${i}
${n}`)}return o}var ee=class{constructor(e,n,a,o="program"){this.gl=e,this.name=o,this.disposed=!1;let i=Vo(e,e.VERTEX_SHADER,n,`${o}:vs`),r=Vo(e,e.FRAGMENT_SHADER,a,`${o}:fs`),s=e.createProgram();if(e.attachShader(s,i),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){let l=e.getProgramInfoLog(s);throw e.deleteProgram(s),e.deleteShader(i),e.deleteShader(r),new Error(`[${o}] program link error:
${l}`)}e.deleteShader(i),e.deleteShader(r),this.program=s,this.uniforms=new Map,this._introspect()}_introspect(){let e=this.gl,n=e.getProgramParameter(this.program,e.ACTIVE_UNIFORMS);for(let a=0;a<n;a++){let o=e.getActiveUniform(this.program,a);if(!o)continue;let i=o.name.replace(/\[0\]$/,"");this.uniforms.set(i,{location:e.getUniformLocation(this.program,o.name),type:o.type,size:o.size})}}use(){return this.gl.useProgram(this.program),this}has(e){return this.uniforms.has(e)}location(e){let n=this.uniforms.get(e);return n?n.location:null}set(e,n){let a=this.uniforms.get(e);if(!a||a.location===null)return this;let o=this.gl;switch(a.type){case o.FLOAT:o.uniform1f(a.location,n);break;case o.FLOAT_VEC2:o.uniform2fv(a.location,n);break;case o.FLOAT_VEC3:o.uniform3fv(a.location,n);break;case o.FLOAT_VEC4:o.uniform4fv(a.location,n);break;case o.INT:case o.BOOL:case o.SAMPLER_2D:case o.SAMPLER_CUBE:o.uniform1i(a.location,n);break;case o.INT_VEC2:o.uniform2iv(a.location,n);break;case o.INT_VEC3:o.uniform3iv(a.location,n);break;case o.INT_VEC4:o.uniform4iv(a.location,n);break;case o.FLOAT_MAT3:o.uniformMatrix3fv(a.location,!1,n);break;case o.FLOAT_MAT4:o.uniformMatrix4fv(a.location,!1,n);break;default:break}return this}dispose(){this.disposed||(this.disposed=!0,this.uniforms.clear(),this.program&&(this.gl.deleteProgram(this.program),this.program=null))}};var Go={rgba8:{internal:"RGBA8",type:"UNSIGNED_BYTE"},rgba16f:{internal:"RGBA16F",type:"HALF_FLOAT"},rgba32f:{internal:"RGBA32F",type:"FLOAT"}};function ce(t,e){let n=Go[e];if(!n)return!1;let a=t[n.internal],o=t[n.type];if(a==null||o==null)return!1;let i=t.createTexture();t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,a,1,1,0,t.RGBA,o,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST);let r=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,r),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0);let s=t.checkFramebufferStatus(t.FRAMEBUFFER);return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(r),t.deleteTexture(i),s===t.FRAMEBUFFER_COMPLETE}var ae=class{constructor(e,n){this.gl=e,this.format=n.format||"rgba16f",this.filterMode=n.filter||"linear",this.needsDepth=!!n.depth,this.width=0,this.height=0,this.texture=null,this.fbo=null,this.depthBuffer=null,this.disposed=!1,this.resize(Math.max(1,n.width|0),Math.max(1,n.height|0))}resize(e,n){if(this.disposed||(e=Math.max(1,e|0),n=Math.max(1,n|0),e===this.width&&n===this.height))return;this.width=e,this.height=n;let a=this.gl;this.texture||(this.texture=a.createTexture()),this.fbo||(this.fbo=a.createFramebuffer());let o=Go[this.format],i=a[o.internal],r=a[o.type],l=!(this.format==="rgba16f"||this.format==="rgba32f")||!!(a.getExtension("OES_texture_float_linear")||a.getExtension("OES_texture_half_float_linear")),c=this.filterMode==="nearest"||!l?a.NEAREST:a.LINEAR;a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,i,e,n,0,a.RGBA,r,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,this.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,this.texture,0),this.needsDepth&&(this.depthBuffer||(this.depthBuffer=a.createRenderbuffer()),a.bindRenderbuffer(a.RENDERBUFFER,this.depthBuffer),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT24,e,n),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,this.depthBuffer),a.bindRenderbuffer(a.RENDERBUFFER,null)),a.bindFramebuffer(a.FRAMEBUFFER,null)}bind(){let e=this.gl;return e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.viewport(0,0,this.width,this.height),this}dispose(){if(this.disposed)return;this.disposed=!0;let e=this.gl;this.texture&&e.deleteTexture(this.texture),this.fbo&&e.deleteFramebuffer(this.fbo),this.depthBuffer&&e.deleteRenderbuffer(this.depthBuffer),this.texture=null,this.fbo=null,this.depthBuffer=null}};function Le(t){let e=t.createVertexArray(),n=t.createBuffer();return t.bindVertexArray(e),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{vao:e,draw(){t.bindVertexArray(e),t.drawArrays(t.TRIANGLE_STRIP,0,4)},dispose(){t.deleteBuffer(n),t.deleteVertexArray(e)}}}function Ho(t){let e=t.createVertexArray(),n=t.createBuffer();return t.bindVertexArray(e),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{vao:e,drawInstanced(a){t.bindVertexArray(e),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,a)},dispose(){t.deleteBuffer(n),t.deleteVertexArray(e)}}}var Wn=`#version 300 es
precision highp float;
precision highp int;
`,oe=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,_e=`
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
`,Se=`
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
`,jo=`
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
`,be=`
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
`;var qo=`
vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
`;var $o=`${oe}
${_e}
${Se}
${jo}
${be}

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
`,Wo=`#version 300 es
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

${_e}
${Se}
${be}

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
`,Ko=`${oe}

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
`;function ys(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Kn(t,e,n=new Float32Array(16)){for(let a=0;a<4;a++){let o=e[a*4],i=e[a*4+1],r=e[a*4+2],s=e[a*4+3];n[a*4]=t[0]*o+t[4]*i+t[8]*r+t[12]*s,n[a*4+1]=t[1]*o+t[5]*i+t[9]*r+t[13]*s,n[a*4+2]=t[2]*o+t[6]*i+t[10]*r+t[14]*s,n[a*4+3]=t[3]*o+t[7]*i+t[11]*r+t[15]*s}return n}function Yn(t,e,n,a,o=new Float32Array(16)){let i=1/Math.tan(t/2),r=1/(n-a);return o.fill(0),o[0]=i/e,o[5]=i,o[10]=(a+n)*r,o[11]=-1,o[14]=2*a*n*r,o}function Xn(t,e,n,a=new Float32Array(16)){let o=t[0]-e[0],i=t[1]-e[1],r=t[2]-e[2],s=Math.hypot(o,i,r)||1;o/=s,i/=s,r/=s;let l=n[1]*r-n[2]*i,c=n[2]*o-n[0]*r,m=n[0]*i-n[1]*o;s=Math.hypot(l,c,m)||1,l/=s,c/=s,m/=s;let u=i*m-r*c,d=r*l-o*m,h=o*c-i*l;return a[0]=l,a[1]=u,a[2]=o,a[3]=0,a[4]=c,a[5]=d,a[6]=i,a[7]=0,a[8]=m,a[9]=h,a[10]=r,a[11]=0,a[12]=-(l*t[0]+c*t[1]+m*t[2]),a[13]=-(u*t[0]+d*t[1]+h*t[2]),a[14]=-(o*t[0]+i*t[1]+r*t[2]),a[15]=1,a}function Yo(t,e=new Float32Array(16)){let n=Math.cos(t),a=Math.sin(t);return e.set(ys()),e[0]=n,e[2]=-a,e[8]=a,e[10]=n,e}function Be(t){let e=t>>>0;return function(){e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function At(t,e){return Number.isFinite(Number(t))?Number(t):e}var pe=class{constructor(){this.kickPos=0,this.kickVel=0,this.flowPhase=0}update(e,n,a,o,i=1){let r=a.effects?.[o]||{},s=At(r.kick,1),l=At(r.mid,1),c=a.kick||{};i>0&&n?.kickTrigger&&(this.kickVel+=At(n.kickStrength,1)*At(c.depth,.7)*s*6*i);let m=At(c.spring,18),u=At(c.damping,4.5);this.kickVel+=(-m*this.kickPos-u*this.kickVel)*e,this.kickPos+=this.kickVel*e,this.kickPos=Math.max(-1.2,Math.min(1.2,this.kickPos));let d=At(n?.midFlow,0)*l*i;return this.flowPhase+=e*(.18+d*At(a.midFlow?.waveSpeed,.8)*1.6),this}};var Ga=Math.PI*2,Ha={density:{type:"number",default:.9,min:.1,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.62,min:0,max:2,label:"Amplitud",group:"Movimiento"},complexity:{type:"number",default:.62,min:0,max:1,label:"Complejidad",group:"Forma"},turbulence:{type:"number",default:.55,min:0,max:1.5,label:"Turbulencia",group:"Movimiento"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.68,min:.2,max:4,label:"Glow",group:"Apariencia"},particleSize:{type:"number",default:1,min:.4,max:3,label:"Tama\xF1o",group:"Forma"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.98,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},bc=Object.freeze(["membrane","torus","ribbon","smoke","swarm","vortex"]),xs=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function As(t,e,n=1){let a=e*e,o=new Float32Array(a*4),i=new Float32Array(a*4),r=new Float32Array(a*4),s=Be(n|0||1),l=t|0;for(let c=0;c<e;c++)for(let m=0;m<e;m++){let u=(c*e+m)*4,d=(m+.5+c*.61803398875)%e/e,h=(c+.5)/e*2-1,f=d*Ga,y=s(),g=s(),b=s(),A,p,x;if(l===1){let w=h*Math.PI,E=1.05+.1*Math.sin(f*3),M=.42,F=E+M*Math.cos(w+Math.sin(f*2)*.18);A=Math.cos(f)*F,p=M*Math.sin(w)+.08*Math.sin(f*4),x=Math.sin(f)*F}else if(l===2){let w=h*1.25,E=f+w,M=1.22+.16*Math.cos(h*Math.PI*2.2);A=Math.cos(E)*M,p=h*1.65+.16*Math.sin(f*2+h*2.4),x=Math.sin(E)*M}else if(l===3){let E=1.08+(Math.sin(f*3+h*5)*.24+Math.sin(f*7-h*2.2)*.12)+.2*Math.cos(h*Math.PI*1.4);A=Math.cos(f)*E+.16*Math.sin(h*8+f*2),p=h*1.75+.22*Math.sin(f*4+h*3),x=Math.sin(f)*E+.12*Math.cos(h*7-f*1.6)}else if(l===4){let w=Math.floor(d*3),E=f*3+h*.9+w*2.1,M=.92+.34*Math.cos(h*Math.PI*2)+w*.1;A=Math.cos(E)*M+.24*Math.sin(w*2.1+h*3),p=h*1.35+.34*Math.sin(d*Ga*5+w)+(w-1)*.35,x=Math.sin(E)*M+.24*Math.cos(w*1.7-h*2.4)}else if(l===5){let E=Math.floor(d*9),M=d*9-E,F=h*.5+.5,R=E*(Ga/9)+F*6.4+(M-.5)*.26,_=.22+F*1.32+(M-.5)*.08+Math.sin(F*12+E)*.025;A=Math.cos(R)*_,p=h*.045+Math.sin(R*2)*.018,x=Math.sin(R)*_}else{let w=Math.sin(f*3+h*2.2)*.2+Math.sin(f*5-h*1.7)*.07,E=1.28+.3*Math.cos(h*Math.PI*.92)+w;A=Math.cos(f)*E+.1*Math.sin(f*4+h*3),p=h*1.95+.2*Math.sin(f*2+h*3.4),x=Math.sin(f)*E}o[u]=A,o[u+1]=p,o[u+2]=x,o[u+3]=(d+h*.08+1)%1;let S=.035;r[u]=A+(s()-.5)*S,r[u+1]=p+(s()-.5)*S,r[u+2]=x+(s()-.5)*S,r[u+3]=s()*.7,i[u]=(y-.5)*.08,i[u+1]=(g-.5)*.08,i[u+2]=(b-.5)*.08,i[u+3]=y}return{home:o,pos:r,vel:i}}var fn=class extends fe{constructor(e,n={}){if(super(n),this.renderer=e,this.particleSize=e.quality.particleSize,this.particleCount=this.particleSize*this.particleSize,this.gl=e.gl,this.sceneFormat=ce(this.gl,"rgba16f")?"rgba16f":"rgba8",this.simFormat=ce(this.gl,"rgba32f")?"rgba32f":ce(this.gl,"rgba16f")?"rgba16f":null,this.programs=[],this.state=null,this.homeTexture=null,this.sceneTarget=null,this.sprite=null,this.fullscreen=null,this.viewProj=new Float32Array(16),this.eye=[0,0,4.8],this.lightPos=[2.2,1.8,2.4],this.lastAudio=null,this.motion=new pe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickImpulse:0},!this.simFormat)throw new Error("WebGL 2 sin soporte de render a texturas float (se requiere EXT_color_buffer_float)");this._initialize()}_initialize(){let e=this.gl;this.updateProgram=new ee(e,`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,$o,"fluid:update"),this.renderProgram=new ee(e,Wo,Ko,"fluid:render"),this.programs.push(this.updateProgram,this.renderProgram),this.sprite=Ho(e),this.fullscreen=Le(e),this.sceneTarget=new ae(e,{width:this.renderer.width,height:this.renderer.height,format:this.sceneFormat,filter:"linear"}),this._createHomeAndState()}_createHomeAndState(){let e=this.gl,n=this.particleSize,a=As(this.params.variant|0,n,this.params.seed|0||1);this.homeTexture=this._createTexture(n,a.home);let o=this._createTexture(n,a.pos),i=this._createTexture(n,a.vel),r=this._createTexture(n,null),s=this._createTexture(n,null),l=e.createFramebuffer();this.state={fbo:l,posA:o,velA:i,posB:r,velB:s,read:"a"},e.bindFramebuffer(e.FRAMEBUFFER,l),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),e.bindFramebuffer(e.FRAMEBUFFER,null)}_createTexture(e,n){let a=this.gl,o=a.createTexture(),i=a.FLOAT;return a.bindTexture(a.TEXTURE_2D,o),a.texImage2D(a.TEXTURE_2D,0,this.simFormat==="rgba32f"?a.RGBA32F:a.RGBA16F,e,e,0,a.RGBA,i,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),o}initialize(){}setParameters(e){let n=super.setParameters(e);return(n.includes("seed")||n.includes("variant"))&&this.state&&this._rebuildState(),n}_rebuildState(){this._destroyState(),this._createHomeAndState()}_destroyState(){let e=this.gl;this.state&&(e.deleteTexture(this.state.posA),e.deleteTexture(this.state.posB),e.deleteTexture(this.state.velA),e.deleteTexture(this.state.velB),e.deleteFramebuffer(this.state.fbo),this.state=null),this.homeTexture&&(e.deleteTexture(this.homeTexture),this.homeTexture=null)}update(e,n=xs){super.update(e,n),this.lastAudio=n;let a=this.params,o=a.audio>0&&n.enabled?a.audio:0,i=Q(),r=i.effects?.fluidFields||{},s=this.motion.update(e,n,i,"fluidFields",o),l=(n.bassBody||0)*o*Number(r.body??1),c=(n.midFlow||0)*o*Number(r.mid??1),m=(n.highShimmer||0)*o*Number(r.high??1),u=(n.rms||0)*o,d=s.kickPos*Number(r.kick??1),h=n.kickTrigger?(n.kickStrength||1)*Number(r.kick??1):0;this.signals={body:l,mid:c,high:m,rms:u,kickPos:d,kickImpulse:h},this._stepSimulation(Math.min(.033,Math.max(0,e)),n);let f=this.time,y=this.renderer.pointer||{x:0,y:0},g=d*Number(i.kick?.cameraDolly??.03)*8,b=l*Number(i.bassBody?.scale??.05)*2;if((a.variant|0)===5){let S=3.2-g*.6-b*.3,w=f*.22+y.x*.3;this.eye=[Math.sin(w)*S*.2,3.4+Math.sin(f*.07)*.18+y.y*.4,Math.cos(w)*S*.2]}else{let S=4.9-g-b+Math.sin(f*.09)*.35,w=f*.11+s.flowPhase*.12+y.x*.22;this.eye=[Math.sin(w)*S,Math.sin(f*.07)*1.15+y.y*.9+d*.3,Math.cos(w)*S]}let A=(a.variant|0)===5?[0,0,-1]:[0,1,0],p=Xn(this.eye,[0,0,0],A),x=Yn(55*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,40);Kn(x,p,this.viewProj),this.lightPos=[Math.sin(f*.23)*2.6,1.7+Math.cos(f*.17)*.9,Math.cos(f*.23)*2.8]}_stepSimulation(e,n){let a=this.gl,o=this.state,i=this.params,r=this.signals,s=o.read==="a"?o.posA:o.posB,l=o.read==="a"?o.velA:o.velB,c=o.read==="a"?o.posB:o.posA,m=o.read==="a"?o.velB:o.velA;a.bindFramebuffer(a.FRAMEBUFFER,o.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,c,0),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT1,a.TEXTURE_2D,m,0),a.viewport(0,0,this.particleSize,this.particleSize),a.disable(a.BLEND),a.disable(a.DEPTH_TEST);let u=(i.variant|0)===5;this.updateProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uTime",this.time).set("uDt",e).set("uSpeed",i.speed*(u?.55:1)).set("uAmplitude",i.amplitude*(u?.22:1)).set("uComplexity",i.complexity).set("uTurbulence",i.turbulence*(u?.18:1)).set("uVortex",u?1:0).set("uAudioBass",r.body).set("uAudioMid",r.mid).set("uAudioHigh",r.high).set("uAudioRms",r.rms).set("uKick",r.kickPos).set("uKickImpulse",r.kickImpulse).set("uAudioAmount",1),this._bindTexture(s,0),this._bindTexture(l,1),this._bindTexture(this.homeTexture,2),this.fullscreen.draw(),a.bindFramebuffer(a.FRAMEBUFFER,null),o.read=o.read==="a"?"b":"a"}_bindTexture(e,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,e)}render(e){let n=this.gl,a=this.params,o=this.state,i=this.signals,r=o.read==="a"?o.posA:o.posB,s=o.read==="a"?o.velA:o.velB;this.sceneTarget.bind(),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ONE),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE);let l=Math.max(1,Math.floor(this.particleCount*a.density)),c=[this.sceneTarget.width,this.sceneTarget.height];this.renderProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uViewProj",this.viewProj).set("uResolution",c).set("uTime",this.time).set("uPointSize",a.particleSize*((a.variant|0)===5?.5:1.95)).set("uOpacity",(a.variant|0)===5?.6:.62).set("uGlow",a.glow*((a.variant|0)===5?1.4:1)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uStretch",e.quality.trailLength*((a.variant|0)===5?.25:1)).set("uLightPos",this.lightPos).set("uLightPower",1.35+i.rms*.8).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uVortex",(a.variant|0)===5?1:0).set("uAudioAmount",1),this._bindTexture(r,0),this._bindTexture(s,1),this._bindTexture(this.homeTexture,2),this.sprite.drawInstanced(l),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null)}setAudioFeatures(e){this.lastAudio=e}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.3,bloomKnee:.26,exposure:e.exposure,vignette:.55,grain:.028,aberration:.014,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){for(let e of this.programs)e.dispose();this.programs=[],this.sprite&&this.sprite.dispose(),this.fullscreen&&this.fullscreen.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this._destroyState(),this.sprite=null,this.fullscreen=null,this.sceneTarget=null}};he(fn,"schema",Ha);var Qn=class{constructor(e,n){this.gl=e,this.vao=e.createVertexArray(),this.buffers=[],this.vertexCount=n.positions.length/3,this.indexCount=n.indices.length,e.bindVertexArray(this.vao),this.positionBuffer=this._buffer(e.ARRAY_BUFFER,n.positions,3),this.normalBuffer=this._buffer(e.ARRAY_BUFFER,n.normals,3,1),this.uvBuffer=this._buffer(e.ARRAY_BUFFER,n.uvs,2,2),this.indexBuffer=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n.indices,e.STATIC_DRAW),this.buffers.push(this.indexBuffer),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)}_buffer(e,n,a,o=0){let i=this.gl,r=i.createBuffer();return i.bindBuffer(e,r),i.bufferData(e,n,i.STATIC_DRAW),i.enableVertexAttribArray(o),i.vertexAttribPointer(o,a,i.FLOAT,!1,0,0),this.buffers.push(r),r}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawElements(e.TRIANGLES,this.indexCount,e.UNSIGNED_INT,0),e.bindVertexArray(null)}dispose(){let e=this.gl;for(let n of this.buffers)e.deleteBuffer(n);this.buffers=[],e.deleteVertexArray(this.vao),this.vao=null}};var Xo=`#version 300 es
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

${Se}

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
`,Qo=`${oe}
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

${Se}
${be}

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
`;var Xe=Math.PI*2;function ja(t,e,n){let a=Math.max(24,t.segmentsU??240),o=Math.max(8,t.segmentsV??56),i=t.twist??0,r=t.seed??1,l=Be(r)()*Xe,c=a*o,m=new Float32Array(c*3),u=new Float32Array(c*3),d=new Float32Array(c*2),h=new Uint32Array(a*o*6),f=.001,y=[0,1,0];for(let b=0;b<o;b++){let A=b/o,p=A*Xe;for(let x=0;x<a;x++){let S=x/a,w=(b*a+x)*3,E=(b*a+x)*2,M=e(S),F=e(S+f),R=F[0]-M[0],_=F[1]-M[1],z=F[2]-M[2],$=Math.hypot(R,_,z)||1;R/=$,_/=$,z/=$;let G=_*y[2]-z*y[1],V=z*y[0]-R*y[2],ie=R*y[1]-_*y[0],X=Math.hypot(G,V,ie);X<1e-4&&(G=_*0-z*1,V=z*1-R*0,ie=R*0-_*1,X=Math.hypot(G,V,ie)||1),G/=X,V/=X,ie/=X;let N=_*ie-z*V,O=z*G-R*ie,W=R*V-_*G,K=p+i*S*Xe,J=Math.cos(K),ue=Math.sin(K),Re=n(S,p,l),Ie=G*J+N*ue,ke=V*J+O*ue,re=ie*J+W*ue;m[w]=M[0]+Ie*Re,m[w+1]=M[1]+ke*Re,m[w+2]=M[2]+re*Re,u[w]=Ie,u[w+1]=ke,u[w+2]=re,d[E]=S,d[E+1]=A}}let g=0;for(let b=0;b<o;b++){let A=(b+1)%o;for(let p=0;p<a;p++){let x=(p+1)%a,S=b*a+p,w=b*a+x,E=A*a+p,M=A*a+x;h[g++]=S,h[g++]=E,h[g++]=w,h[g++]=w,h[g++]=E,h[g++]=M}}return{positions:m,normals:u,uvs:d,indices:h}}function ws(t){let e=Math.max(24,t.segmentsU??240),n=Math.max(12,t.segmentsV??56),a=t.scale??.95,o=t.seed??1,i=Be(o)()*Xe,r=e*n,s=new Float32Array(r*3),l=new Float32Array(r*3),c=new Float32Array(r*2),m=new Uint32Array(e*(n-1)*6);for(let d=0;d<n;d++){let h=d/(n-1),f=h*Math.PI,y=Math.sin(f),g=Math.cos(f);for(let b=0;b<e;b++){let A=b/e,p=A*Xe,x=1+.16*Math.sin(p*3+i)*Math.sin(f*2)+.1*Math.sin(p*5-f*3+i*.7)+.06*Math.sin(p*8+f*4),S=a*.9*x,w=(d*e+b)*3,E=(d*e+b)*2,M=y*Math.cos(p),F=g,R=y*Math.sin(p);s[w]=M*S,s[w+1]=F*S,s[w+2]=R*S,l[w]=M,l[w+1]=F,l[w+2]=R,c[E]=A,c[E+1]=h}}let u=0;for(let d=0;d<n-1;d++)for(let h=0;h<e;h++){let f=(h+1)%e,y=d*e+h,g=d*e+f,b=(d+1)*e+h,A=(d+1)*e+f;m[u++]=y,m[u++]=b,m[u++]=g,m[u++]=g,m[u++]=b,m[u++]=A}return{positions:s,normals:l,uvs:c,indices:m}}function Jo(t={}){let e=t.variant|0,n=t.scale??.95,a=t.tube??.24;return e===1?ws(t):e===2?ja(t,o=>{let i=o*Xe;return[(Math.sin(2*i)+.8*Math.sin(5*i))*n*.72,(Math.cos(3*i)+.5*Math.cos(7*i))*n*.72,Math.sin(4*i)*n*.9]},(o,i,r)=>{let s=o*Xe;return a*1.15*(1+.3*Math.sin(s*9+r)+.18*Math.sin(s*17-i*3))}):e===3?ja(t,o=>{let i=o*Xe;return[Math.sin(i)*n*1.1,(Math.cos(i)*.45+.25*Math.sin(4*i))*n,Math.cos(2*i)*n*.9]},(o,i,r)=>{let s=o*Xe,l=.5+.5*Math.sin(s*24+r);return a*(.72+.42*l+.12*Math.sin(i*4+r))}):ja(t,o=>{let i=o*Xe;return[(Math.sin(i)+2*Math.sin(2*i))*n,(Math.cos(i)-2*Math.cos(2*i))*n,-Math.sin(3*i)*n]},(o,i,r)=>{let s=o*Xe;return a*(1+.22*Math.sin(s*3+i*2+r)+.1*Math.sin(s*5-i*3+r*.7))})}var qa={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.26,min:0,max:.9,label:"Deformaci\xF3n",group:"Forma"},frequency:{type:"number",default:1.35,min:.3,max:4,label:"Frecuencia",group:"Forma"},twist:{type:"number",default:0,min:0,max:1,label:"Torsi\xF3n",group:"Forma"},hue:{type:"number",default:.53,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.95,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},opacity:{type:"number",default:.85,min:.05,max:1,label:"Opacidad",group:"Apariencia"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:3,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Jn=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,bassBody:0,midFlow:0,highShimmer:0,kick:0,kickTrigger:!1,kickStrength:0}),Zo={lite:{u:170,v:42},high:{u:260,v:60},ultra:{u:360,v:84}},hn=class extends fe{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl,this.sceneFormat=ce(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new ae(this.gl,{width:e.width,height:e.height,format:this.sceneFormat}),this.program=new ee(this.gl,Xo,Qo,"organic:render"),this.mesh=null,this.model=new Float32Array(16),this.viewProj=new Float32Array(16),this.eye=[0,1.5,7],this.lastAudio=Jn,this.motion=new pe,this._buildMesh()}_buildMesh(){let e=Zo[this.renderer.quality.name]||Zo.high,n=Jo({segmentsU:e.u,segmentsV:e.v,tube:.26,scale:.95,twist:this.params.twist,seed:this.params.seed|0,variant:this.params.variant|0});this.mesh&&this.mesh.dispose(),this.mesh=new Qn(this.gl,n),this.vertexCount=this.mesh.vertexCount,this.triangleCount=this.mesh.indexCount/3}setParameters(e){let n=super.setParameters(e);return this.mesh&&(n.includes("seed")||n.includes("twist")||n.includes("variant"))&&this._buildMesh(),n}setAudioFeatures(e){this.lastAudio=e||Jn}update(e,n=Jn){super.update(e,n),this.lastAudio=n;let a=this.params,o=this.time,i=Q(),r=a.audio>0&&n.enabled?a.audio:0,s=i.effects?.organicStructures||{},l=(n.bassBody||0)*r*Number(s.body??1),c=this.motion.update(e,n,i,"organicStructures",r),m=c.kickPos*Number(s.kick??1),u=this.renderer.pointer||{x:0,y:0},d=m*Number(i.kick?.cameraDolly??.03)*8,h=l*Number(i.bassBody?.scale??.05)*2,f=7.1+Math.sin(o*.085)*.45-d-h,y=o*.09*a.speed+c.flowPhase*.12+u.x*.2;this.eye=[Math.sin(y)*f,1.35+Math.sin(o*.07)*1.1-u.y*.8,Math.cos(y)*f];let g=Xn(this.eye,[0,0,0],[0,1,0]),b=Yn(52*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,60);Kn(b,g,this.viewProj);let A=o*.055*a.speed+c.flowPhase*.1+(a.seed|0)*.01;Yo(A,this.model)}render(){let e=this.gl,n=this.params,a=this.lastAudio||Jn,o=n.audio>0&&a.enabled?n.audio:0,i=Q(),r=i.effects?.organicStructures||{},s=this.motion,l=(a.bassBody||0)*o*Number(r.body??1),c=(a.midFlow||0)*o*Number(r.mid??1),m=s.kickPos*Number(r.kick??1);this.sceneTarget.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.SRC_ALPHA,e.ONE),this.program.use().set("uViewProj",this.viewProj).set("uModel",this.model).set("uTime",this.time).set("uAmplitude",n.amplitude).set("uFrequency",n.frequency).set("uSeed",(n.seed|0)%997).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uOpacity",n.opacity).set("uCamPos",this.eye).set("uKick",m*o).set("uBody",l).set("uMidFlow",c).set("uHighShimmer",(a.highShimmer||0)*o*Number(r.high??1)*Number(i.highShimmer?.porosity??1)).set("uFlowPhase",s.flowPhase).set("uWaveAmp",Number(i.midFlow?.waveAmp??.12)).set("uTwist",Number(i.midFlow?.twist??.22)*Math.sin(s.flowPhase*.35)).set("uMicroDisplace",Number(i.highShimmer?.microDisplace??.012)).set("uScale",1+m*o*.12+l*Number(i.bassBody?.scale??.05)),this.mesh.draw(),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.3,bloomKnee:.24,exposure:e.exposure,vignette:.5,grain:.022,aberration:.012,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.mesh&&this.mesh.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.mesh=null,this.sceneTarget=null}};he(hn,"schema",qa);var we=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,ei=`${oe}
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
`,ti=`${oe}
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
`,ni=`${oe}
${_e}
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
`,ai=`${oe}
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
`,oi=`${oe}
in vec2 vUv;
uniform sampler2D uSource;
out vec4 outColor;
void main() {
  outColor = texture(uSource, vUv);
}
`,ii=`${oe}
${_e}
${qo}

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
`;var ri=we,si=`${oe}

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

${be}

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
`;var Ka={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},power:{type:"number",default:7.6,min:3,max:12,label:"Potencia",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.5,label:"Warp",group:"Forma"},detail:{type:"number",default:.55,min:0,max:1,label:"Detalle",group:"Forma"},hue:{type:"number",default:.58,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.85,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.58,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.88,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:5,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},$a=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function Wa(t){let e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]}function li(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}var pn=class extends fe{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl,this.sceneFormat=ce(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new ae(this.gl,{width:e.width,height:e.height,format:this.sceneFormat}),this.quad=Le(this.gl),this.program=new ee(this.gl,ri,si,"math:raymarch"),this.lastAudio=$a,this.motion=new pe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this.camera={pos:[0,0,3.4],right:[1,0,0],up:[0,1,0],forward:[0,0,-1]}}setAudioFeatures(e){this.lastAudio=e||$a}update(e,n=$a){super.update(e,n),this.lastAudio=n;let a=this.params,o=this.time,i=this.renderer.pointer||{x:0,y:0},r=a.audio>0&&n.enabled?a.audio:0,s=Q(),l=s.effects?.mathematicalForms||{},c=this.motion.update(e,n,s,"mathematicalForms",r),m=(n.bassBody||0)*r*Number(l.body??1),u=(n.midFlow||0)*r*Number(l.mid??1),d=(n.highShimmer||0)*r*Number(l.high??1),h=(n.rms||0)*r,f=c.kickPos*Number(l.kick??1);this.signals={body:m,mid:u,high:d,rms:h,kickPos:f,kickFlash:n.kickFlash||0};let g=3.35-f*Number(s.kick?.cameraDolly??.03)*8-m*.5+Math.sin(o*.1)*.16,b=o*.12*a.speed+c.flowPhase*.16+i.x*.25+(a.seed|0)*.013,A=Math.sin(o*.09)*1.6+i.y*.9+u*.4,p=[Math.cos(b)*g,A,Math.sin(b)*g],x=Wa([-p[0],-p[1]*.55,-p[2]]),S=Wa(li(x,[0,1,0])),w=Wa(li(S,x)),E=u*.42+(n.kickFlash||0)*.12,M=Math.cos(E),F=Math.sin(E),R=[S[0]*M+w[0]*F,S[1]*M+w[1]*F,S[2]*M+w[2]*F],_=[w[0]*M-S[0]*F,w[1]*M-S[1]*F,w[2]*M-S[2]*F];this.camera={pos:p,right:R,up:_,forward:x}}getDetail(){let n=this.renderer.quality.name==="lite"?-16:0,a=Math.round(56+this.params.detail*64)+n,o=4+Math.round(this.params.detail*2);return{steps:Math.max(32,Math.min(120,a)),iterations:Math.max(3,Math.min(6,o))}}render(){let e=this.gl,n=this.params,a=this.signals,o=this.getDetail();this.sceneTarget.bind(),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let i=this.camera;this.program.use().set("uResolution",[this.sceneTarget.width,this.sceneTarget.height]).set("uTime",this.time).set("uSpeed",n.speed).set("uPower",n.power).set("uWarp",n.warp).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3*.01).set("uVariant",n.variant|0).set("uSteps",o.steps).set("uIterations",o.iterations).set("uCamPos",i.pos).set("uCamRight",i.right).set("uCamUp",i.up).set("uCamForward",i.forward).set("uTanHalfFov",Math.tan(48*Math.PI/360)).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.42,bloomKnee:.25,exposure:e.exposure,vignette:.55,grain:.02,aberration:.016,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};he(pn,"schema",Ka);var ci=we,ui=`${oe}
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

${_e}
${Se}
${be}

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
`;var Xa={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},decay:{type:"number",default:.93,min:.7,max:.998,label:"Persistencia",group:"Forma"},zoom:{type:"number",default:.55,min:0,max:1,label:"Zoom",group:"Forma"},rotation:{type:"number",default:.45,min:-1,max:1,label:"Rotaci\xF3n",group:"Forma"},warp:{type:"number",default:.55,min:0,max:1.5,label:"Distorsi\xF3n",group:"Forma"},density:{type:"number",default:.3,min:.05,max:1.5,label:"Densidad",group:"Forma"},hue:{type:"number",default:.62,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.85,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.7,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:9,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Ya=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),gn=class extends fe{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=ce(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.targets=[new ae(this.gl,{width:e.width,height:e.height,format:a}),new ae(this.gl,{width:e.width,height:e.height,format:a})],this.index=0,this.quad=Le(this.gl),this.program=new ee(this.gl,ci,ui,"temporal:feedback"),this.lastAudio=Ya,this.motion=new pe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this._clearTargets()}_clearTargets(){let e=this.gl;for(let n of this.targets)n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null)}setAudioFeatures(e){this.lastAudio=e||Ya}update(e,n=Ya){super.update(e,n),this.lastAudio=n,this.dt=e;let a=this.params,o=a.audio>0&&n.enabled?a.audio:0,i=Q(),r=i.effects?.temporalVeil||{},s=this.motion.update(e,n,i,"temporalVeil",o);this.signals={body:(n.bassBody||0)*o*Number(r.body??1),mid:(n.midFlow||0)*o*Number(r.mid??1),high:(n.highShimmer||0)*o*Number(r.high??1),rms:(n.rms||0)*o,kickPos:s.kickPos*Number(r.kick??1),kickFlash:(n.kickFlash||0)*Number(r.kick??1)}}render(){let e=this.gl,n=this.params,a=this.signals,o=this.targets[this.index],i=this.targets[1-this.index];i.bind(),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uPrev",0).set("uResolution",[i.width,i.height]).set("uTime",this.time).set("uDt",Math.min(.05,this.dt||1/60)).set("uDecay",n.decay).set("uZoom",n.zoom*n.speed*(1+a.body*.7+a.kickPos*.5)).set("uRotation",n.rotation*n.speed*(1+a.mid*.7+a.kickFlash*.2)).set("uWarp",n.warp).set("uDensity",n.density*(1+a.body*.4+a.kickPos*.3)).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3).set("uVariant",n.variant|0).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,o.texture),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null),this.index=1-this.index}getSceneTarget(){return this.targets[this.index]}getPostParams(){let e=this.params,n=(e.variant|0)===4;return{bloomStrength:e.bloom,bloomThreshold:n?.72:.34,bloomKnee:n?.18:.24,exposure:e.exposure,vignette:n?.5:.62,grain:n?.055:.018,aberration:n?.02:.008,time:this.time}}onResize(e,n){for(let a of this.targets)a.resize(e,n);this._clearTargets()}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose();for(let e of this.targets)e.dispose();this.program=null,this.quad=null,this.targets=[]}};he(gn,"schema",Xa);var mi=`${Wn}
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
`,di=`${oe}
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

${be}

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
`;var fi=Object.freeze(["flower","geometry","mandala"]),it=Math.PI*2;function hi(t){return Math.max(36,Math.min(220,Math.round(t*240)))}function Es(){let t=[],e=[];return{line(n,a,o,i,r=.5){t.push(n,a,o,i),e.push(r)},circle(n,a,o,i=.5,r=hi(o)){let s=Math.max(3,r|0);for(let l=0;l<s;l++){let c=l/s*it,m=(l+1)/s*it;this.line(n+Math.cos(c)*o,a+Math.sin(c)*o,n+Math.cos(m)*o,a+Math.sin(m)*o,i)}},polygon(n,a,o,i,r,s=.5){let l=Math.max(3,i|0),c=[];for(let m=0;m<l;m++){let u=m/l*it+r;c.push([n+Math.cos(u)*o,a+Math.sin(u)*o])}for(let m=0;m<c.length;m++){let u=c[m],d=c[(m+1)%c.length];this.line(u[0],u[1],d[0],d[1],s)}return c},result(){let n=e.length,a=new Float32Array(n);for(let o=0;o<n;o++)a[o]=n<=1?0:o/(n-1);return{positions:new Float32Array(t),params:new Float32Array(e),orders:a,count:t.length/2,lineCount:n}}}}function Ss(t,{layers:e,points:n,radius:a,phase:o}){t.circle(0,0,a,.12,192);for(let i=0;i<e;i++){let r=a*(.3+i*.16),s=o*.12+i*.11;for(let l=0;l<n;l++){let c=s+l/n*it;t.circle(Math.cos(c)*r,Math.sin(c)*r,r,.24+i*.035,hi(r))}}for(let i=0;i<n;i++){let r=o+i/n*it;t.line(0,0,Math.cos(r)*a,Math.sin(r)*a,.72)}for(let i=0;i<n;i++){let r=o+i/n*it;t.circle(Math.cos(r)*a,Math.sin(r)*a,a*.075,.82,36)}}function Ms(t,{layers:e,points:n,radius:a,phase:o}){let i=Math.max(3,n),r=Math.max(3,Math.min(6,e+1)),s=[];for(let m=0;m<r;m++){let u=a*(.16+m/(r-1)*.84),d=o+m*(it/i)*.18;s.push(t.polygon(0,0,u,i,d,.15+m*.03))}s.forEach((m,u)=>{for(let d=0;d<m.length;d++)for(let h=d+1;h<m.length;h++)(u===s.length-1||(h-d)%2===1)&&t.line(m[d][0],m[d][1],m[h][0],m[h][1],.48+u*.045)});for(let m=1;m<s.length;m++){let u=s[m-1],d=s[m];for(let h=0;h<u.length;h++){let f=u[h];for(let y of[-1,0,1]){let g=d[(h+y+d.length)%d.length];t.line(f[0],f[1],g[0],g[1],.58+m*.04)}}}let l=s[s.length-1]||[],c=Math.max(2,Math.floor(i/2));for(let m=0;m<l.length;m++){let u=l[m],d=l[(m+c)%l.length];t.line(0,0,u[0],u[1],.7),t.line(u[0],u[1],d[0],d[1],.62)}t.circle(0,0,a*1.015,.1,192)}function Ts(t,{layers:e,points:n,radius:a,phase:o}){let i=Math.max(4,n),r=[];for(let l=0;l<e;l++){let c=a*(.24+l*.17),m=o+l*(it/i)*.34;r.push(t.polygon(0,0,c,i,m,.14+l*.03))}for(let l=1;l<r.length;l++){let c=r[l-1],m=r[l],u=Math.min(c.length,m.length);for(let d=0;d<u;d++)t.line(c[d][0],c[d][1],m[d][0],m[d][1],.52+l*.04)}let s=r[r.length-1]||[];for(let l=0;l<s.length;l++)t.line(0,0,s[l][0],s[l][1],.68);for(let l=0;l<s.length;l++){let c=o+l/i*it+(i%2?0:Math.PI/i);t.circle(Math.cos(c)*a,Math.sin(c)*a,a*.09,.82,40)}t.circle(0,0,a,.1,160)}function pi(t={}){let e=Math.max(0,Math.min(fi.length-1,t.pattern|0)),n=Math.max(1,Math.min(6,t.layers|0||3)),a=Math.max(4,Math.min(32,t.points|0||12)),o=Math.max(.2,Number(t.radius)||1),r=((t.seed|0||1)>>>0)%1e3/1e3*it,s=Es();return e===0?Ss(s,{layers:n,points:a,radius:o,phase:r}):e===1?Ms(s,{layers:n,points:a,radius:o,phase:r}):Ts(s,{layers:n,points:a,radius:o,phase:r}),s.result()}var Qa={pattern:{type:"int",default:1,min:0,max:2,label:"Patr\xF3n (flor \xB7 ret\xEDcula \xB7 m\xE1ndala)",group:"Forma"},layers:{type:"int",default:4,min:1,max:6,label:"Capas",group:"Forma"},points:{type:"int",default:6,min:4,max:32,label:"Puntos",group:"Forma"},density:{type:"number",default:.92,min:.2,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},complexity:{type:"number",default:.55,min:0,max:1,label:"Complejidad",group:"Movimiento"},lineWidth:{type:"number",default:1.45,min:.4,max:3,label:"Grosor",group:"Apariencia"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.55,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.25,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.92,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:5,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}};var Fs=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),bn=class extends fe{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=ce(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new ae(this.gl,{width:e.width,height:e.height,format:a}),this.program=new ee(this.gl,mi,di,"lineLattice:render"),this.motion=new pe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0},this.rotation=0,this.layerTwist=0,this.reveal=0,this.lineCount=0,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this._buildGeometry(),this.ready=!0}_buildGeometry(){let e=this.gl,n=this.params,a=pi({pattern:n.pattern,layers:n.layers,points:n.points,seed:n.seed});this.lineCount=a.lineCount;let o=new Float32Array(a.lineCount*6);for(let r=0;r<a.lineCount;r++){let s=r*6;o[s]=a.positions[r*4],o[s+1]=a.positions[r*4+1],o[s+2]=a.positions[r*4+2],o[s+3]=a.positions[r*4+3],o[s+4]=a.params[r],o[s+5]=a.orders[r]}this.vao||(this.vao=e.createVertexArray()),e.bindVertexArray(this.vao),this.cornerBuffer||(this.cornerBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.vertexAttribDivisor(0,0),this.instanceBuffer||(this.instanceBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuffer),e.bufferData(e.ARRAY_BUFFER,o,e.DYNAMIC_DRAW);let i=24;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,i,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,i,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,i,16),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,1,e.FLOAT,!1,i,20),e.vertexAttribDivisor(4,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}setParameters(e){let n=super.setParameters(e);return this.ready&&(n.includes("pattern")||n.includes("layers")||n.includes("points")||n.includes("seed"))&&this._buildGeometry(),n}setAudioFeatures(e){this.lastAudio=e}update(e,n=Fs){super.update(e,n),this.lastAudio=n;let a=this.params,o=a.audio>0&&n.enabled?a.audio:0,i=Q(),r=i.effects?.lineLattice||{},s=this.motion.update(e,n,i,"lineLattice",o);this.signals={body:(n.bassBody||0)*o*Number(r.body??1),mid:(n.midFlow||0)*o*Number(r.mid??1),high:(n.highShimmer||0)*o*Number(r.high??1),rms:(n.rms||0)*o,kickPos:s.kickPos*Number(r.kick??1)};let l=this.signals;this.rotation=this.time*.045*a.speed+l.mid*.28+l.kickPos*.035,this.layerTwist=Math.sin(this.time*.11)*.035*(.35+a.complexity)+l.mid*.09*(.4+a.complexity),this.reveal=Math.min(1,this.time/1.4)}render(){let e=this.gl,n=this.sceneTarget,a=this.params,o=this.signals,i=[n.width,n.height];n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let r=Math.max(1,this.lineCount),s=.96+o.body*.06+o.kickPos*.035,l=a.lineWidth*(1+o.high*.18);this.program.use().set("uResolution",i).set("uAspect",n.width/Math.max(1,n.height)).set("uTime",this.time).set("uRotation",this.rotation).set("uScale",s).set("uLineWidth",l).set("uLayerTwist",this.layerTwist).set("uReveal",this.reveal).set("uDensity",a.density).set("uIntensity",a.glow*(.9+o.rms*.55+o.kickPos*.25)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uAudioAmount",1),e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r),e.bindVertexArray(null),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.52,bloomKnee:.24,exposure:e.exposure,vignette:.6,grain:.02,aberration:.008,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){let e=this.gl;this.program&&this.program.dispose(),this.vao&&e.deleteVertexArray(this.vao),this.cornerBuffer&&e.deleteBuffer(this.cornerBuffer),this.instanceBuffer&&e.deleteBuffer(this.instanceBuffer),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this.sceneTarget=null}};he(bn,"schema",Qa);var gi=`${Wn}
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

${Se}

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
`,bi=`${oe}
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

${be}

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
`;var Rs=Math.PI*2;function Jt(t,e,n){return Math.min(n,Math.max(e,t))}function vi(t={}){let e=Jt(t.branches|0||5,2,10),n=Jt(t.depth|0||7,2,10),a=Jt(Number(t.spread)||.75,.1,2),o=Jt(Number(t.complexity)||.65,0,1),i=t.seed|0||1,r=Be(i),s=[],l=[],c=[],m=0;function u(g,b,A,p,x,S){s.push(g,b,A,p),l.push(Jt(x,0,1)),c.push(Jt(S,0,1));let w=Math.hypot(g,b),E=Math.hypot(A,p);w>m&&(m=w),E>m&&(m=E)}function d(g,b,A,p,x){let w=g,E=b,M=A,F=(.25+o*.9)*a,R=.35+o*.35;for(let _=0;_<5;_++){let z=p/5;M+=(r()-.5)*F;let $=w+Math.cos(M)*z,G=E+Math.sin(M)*z,V=1-x/n;if(u(w,E,$,G,V,V+(r()-.5)*.05),w=$,E=G,x>2&&r()<R){let ie=M+(r()<.5?-1:1)*(.45+r()*.9);d(w,E,ie,p*(.42+r()*.22),x-2)}}x<=0||d(w,E,M+(r()-.5)*.5,p*(.76+r()*.08),x-1)}let h=.004;for(let g=0;g<e;g++){let b=(g+.5)/e*Rs+(r()-.5)*.95,A=.36*(.8+r()*.45);d(Math.cos(b)*h,Math.sin(b)*h,b,A,n)}let f=.94/Math.max(1e-4,m);for(let g=0;g<s.length;g++)s[g]*=f;let y=l.length;return{positions:new Float32Array(s),params:new Float32Array(l),orders:new Float32Array(c),count:s.length/2,lineCount:y,radius:m*f}}var Ja={branches:{type:"int",default:6,min:2,max:8,label:"Ramas",group:"Forma"},depth:{type:"int",default:7,min:2,max:8,label:"Profundidad",group:"Forma"},spread:{type:"number",default:.8,min:.1,max:2,label:"Apertura",group:"Forma"},complexity:{type:"number",default:.7,min:0,max:1,label:"Complejidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},lineWidth:{type:"number",default:1,min:.5,max:3,label:"Grosor",group:"Apariencia"},hue:{type:"number",default:.72,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.65,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.2,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:4,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},ks=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),vn=class extends fe{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=ce(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new ae(this.gl,{width:e.width,height:e.height,format:a}),this.program=new ee(this.gl,gi,bi,"lightning:render"),this.motion=new pe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0},this.rotation=0,this.crackle=.005,this.reveal=0,this.lineCount=0,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this._buildGeometry(),this.ready=!0}_buildGeometry(){let e=this.gl,n=this.params,a=vi({branches:n.branches,depth:n.depth,spread:n.spread,complexity:n.complexity,seed:n.seed});this.lineCount=a.lineCount;let o=new Float32Array(a.lineCount*6);for(let r=0;r<a.lineCount;r++){let s=r*6;o[s]=a.positions[r*4],o[s+1]=a.positions[r*4+1],o[s+2]=a.positions[r*4+2],o[s+3]=a.positions[r*4+3],o[s+4]=a.params[r],o[s+5]=a.orders[r]}this.vao||(this.vao=e.createVertexArray()),e.bindVertexArray(this.vao),this.cornerBuffer||(this.cornerBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.vertexAttribDivisor(0,0),this.instanceBuffer||(this.instanceBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuffer),e.bufferData(e.ARRAY_BUFFER,o,e.DYNAMIC_DRAW);let i=24;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,i,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,i,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,i,16),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,1,e.FLOAT,!1,i,20),e.vertexAttribDivisor(4,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}setParameters(e){let n=super.setParameters(e);return this.ready&&(n.includes("branches")||n.includes("depth")||n.includes("spread")||n.includes("complexity")||n.includes("seed"))&&this._buildGeometry(),n}setAudioFeatures(e){this.lastAudio=e}update(e,n=ks){super.update(e,n),this.lastAudio=n;let a=this.params,o=a.audio>0&&n.enabled?a.audio:0,i=Q(),r=i.effects?.lightning||{},s=this.motion.update(e,n,i,"lightning",o);this.signals={body:(n.bassBody||0)*o*Number(r.body??1),mid:(n.midFlow||0)*o*Number(r.mid??1),high:(n.highShimmer||0)*o*Number(r.high??1),rms:(n.rms||0)*o,kickPos:s.kickPos*Number(r.kick??1)};let l=this.signals;this.rotation=Math.sin(this.time*.08*a.speed)*.055+l.mid*.03,this.crackle=.004+l.high*.012+l.kickPos*.012,this.reveal=Math.min(1,this.time/.9)}render(){let e=this.gl,n=this.sceneTarget,a=this.params,o=this.signals,i=[n.width,n.height];n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.MAX),e.blendFunc(e.ONE,e.ONE),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let r=1.08+o.body*.035+o.kickPos*.025,s=a.lineWidth*(1+o.high*.2);this.program.use().set("uResolution",i).set("uTime",this.time).set("uRotation",this.rotation).set("uScale",r).set("uLineWidth",s).set("uCrackle",this.crackle).set("uReveal",this.reveal).set("uIntensity",a.glow*(.95+o.rms*.5+o.kickPos*.3)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uAudioAmount",1),e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,Math.max(1,this.lineCount)),e.bindVertexArray(null),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.78,bloomKnee:.22,exposure:e.exposure,vignette:.62,grain:.02,aberration:.008,feedbackCap:.1,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){let e=this.gl;this.program&&this.program.dispose(),this.vao&&e.deleteVertexArray(this.vao),this.cornerBuffer&&e.deleteBuffer(this.cornerBuffer),this.instanceBuffer&&e.deleteBuffer(this.instanceBuffer),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this.sceneTarget=null}};he(vn,"schema",Ja);var yi=we,xi=`${oe}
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

${_e}
${Se}
${be}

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
`;var Za={scale:{type:"number",default:6.5,min:2,max:12,label:"Escala",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.2,label:"Distorsi\xF3n",group:"Forma"},filament:{type:"number",default:.65,min:0,max:1,label:"Filamentos",group:"Forma"},speed:{type:"number",default:.8,min:.1,max:3,label:"Velocidad",group:"Movimiento"},hue:{type:"number",default:.6,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.8,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.2,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:4,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Cs=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),yn=class extends fe{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=ce(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new ae(this.gl,{width:e.width,height:e.height,format:a}),this.quad=Le(this.gl),this.program=new ee(this.gl,yi,xi,"bioweb:render"),this.motion=new pe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0}}setAudioFeatures(e){this.lastAudio=e}update(e,n=Cs){super.update(e,n),this.lastAudio=n;let a=this.params,o=a.audio>0&&n.enabled?a.audio:0,i=Q(),r=i.effects?.bioweb||{},s=this.motion.update(e,n,i,"bioweb",o);this.signals={body:(n.bassBody||0)*o*Number(r.body??1),mid:(n.midFlow||0)*o*Number(r.mid??1),high:(n.highShimmer||0)*o*Number(r.high??1),rms:(n.rms||0)*o,kickPos:s.kickPos*Number(r.kick??1)}}render(){let e=this.gl,n=this.sceneTarget,a=this.params,o=this.signals;n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uResolution",[n.width,n.height]).set("uTime",this.time).set("uScale",a.scale*(1+o.body*.05)).set("uWarp",a.warp*(1+o.mid*.3)).set("uFilament",a.filament).set("uSpeed",a.speed).set("uHue",a.hue).set("uSaturation",a.saturation).set("uGlow",a.glow).set("uSeed",(a.seed|0)%997).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.42,bloomKnee:.24,exposure:e.exposure,vignette:.56,grain:.025,aberration:.01,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};he(yn,"schema",Za);var Ai=we,wi=`${oe}
in vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uDensity;
uniform float uSpread;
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

${_e}
${Se}
${be}

void main() {
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * 2.2;
  float r = length(p);
  float ang = atan(p.y, p.x);
  float t = uTime * (0.35 + uSpeed * 0.6);

  // Warp angular: los rayos se tuercen sin perder el centro.
  float warp = uSpread * 0.5 * snoise(vec3(p * 1.7, t * 0.15 + uSeed))
    + 0.12 * snoise(vec3(p * 4.0, t * 0.3));
  float a = ang + warp;

  // Rayos finos.
  float rayNoise = snoise(vec3(p * 3.5, t * 0.2 + uSeed));
  float rays = pow(0.5 + 0.5 * cos(a * 72.0 + rayNoise * 3.0 + uSeed), 9.0);
  rays *= smoothstep(0.02, 0.15, r) * smoothstep(1.15, 0.3, r);

  // Anillo de part\xEDculas.
  float ring = exp(-pow((r - 0.62) * 13.0, 2.0)) * (0.35 + 0.65 * rays);

  // Puntos: hash en coordenadas polares.
  float gridN = hash12(floor(vec2(a / 6.2831853 * 64.0, r * 34.0)) + floor(t * 1.7) * 3.1);
  float dots = step(0.94 - uDensity * 0.04, gridN)
    * smoothstep(0.06, 0.18, r) * smoothstep(1.05, 0.7, r);

  // N\xFAcleo.
  float core = exp(-r * 10.0) * 1.3;

  float intensity = (rays * 0.65 + ring * 0.45 + dots * 0.8 + core) * uGlow;
  intensity *= 0.8 + (uAudioRms * 0.35 + uKick * 0.5) * uAudioAmount;

  vec3 base = fluidColor(fract(uHue + r * 0.12 + a * 0.015), uSaturation);
  vec3 color = mix(vec3(1.0), base, 0.4);
  color += vec3(0.03, 0.015, 0.06) * ring * (0.6 + uAudioHigh * uAudioAmount);

  outColor = vec4(color * intensity, 1.0);
}
`;var eo={density:{type:"number",default:.7,min:.1,max:1,label:"Densidad",group:"Forma"},spread:{type:"number",default:.6,min:0,max:1.5,label:"Apertura",group:"Forma"},speed:{type:"number",default:.8,min:.1,max:3,label:"Velocidad",group:"Movimiento"},hue:{type:"number",default:.66,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.7,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.3,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:6,min:0,max:6,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Ps=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),xn=class extends fe{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=ce(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new ae(this.gl,{width:e.width,height:e.height,format:a}),this.quad=Le(this.gl),this.program=new ee(this.gl,Ai,wi,"burst:render"),this.motion=new pe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0}}setAudioFeatures(e){this.lastAudio=e}update(e,n=Ps){super.update(e,n),this.lastAudio=n;let a=this.params,o=a.audio>0&&n.enabled?a.audio:0,i=Q(),r=i.effects?.burst||{},s=this.motion.update(e,n,i,"burst",o);this.signals={body:(n.bassBody||0)*o*Number(r.body??1),mid:(n.midFlow||0)*o*Number(r.mid??1),high:(n.highShimmer||0)*o*Number(r.high??1),rms:(n.rms||0)*o,kickPos:s.kickPos*Number(r.kick??1)}}render(){let e=this.gl,n=this.sceneTarget,a=this.params,o=this.signals;n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uResolution",[n.width,n.height]).set("uTime",this.time).set("uDensity",a.density).set("uSpread",a.spread*(1+o.mid*.25)).set("uSpeed",a.speed).set("uHue",a.hue).set("uSaturation",a.saturation).set("uGlow",a.glow).set("uSeed",(a.seed|0)%997).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.45,bloomKnee:.24,exposure:e.exposure,vignette:.56,grain:.025,aberration:.01,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};he(xn,"schema",eo);var Ei=we,Si=`${oe}
in vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uDensity;
uniform float uTwist;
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

${_e}
${Se}
${be}

void main() {
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * 2.0;
  float r = length(p);
  float a = atan(p.y, p.x);
  float t = uTime * (0.3 + uSpeed * 0.5);

  float f = snoise(vec3(p * 1.2, t * 0.08 + uSeed));

  // Anillos cortados por una fase que gira con el radio: arcos espirales.
  float rings = pow(0.5 + 0.5 * sin(r * 34.0 - t * 0.8 + f * 3.0), 16.0);
  float phase = a * 4.0 + r * (4.0 + uTwist * 3.0) - t * 0.7 + uSeed;
  float arcs = rings * smoothstep(0.45, 0.65, 0.5 + 0.5 * sin(phase));

  // Segunda escala, m\xE1s fina y tenue.
  float rings2 = pow(0.5 + 0.5 * sin(r * 58.0 + t * 0.5 + f * 2.0), 20.0);
  float phase2 = a * 7.0 - r * (9.0 + uTwist * 4.0) + t * 0.9;
  float arcs2 = rings2 * smoothstep(0.55, 0.8, 0.5 + 0.5 * sin(phase2)) * 0.55;

  float core = exp(-r * 10.0) * 0.9;
  float mask = smoothstep(1.5, 0.35, r) * smoothstep(0.04, 0.18, r);
  float intensity = (arcs + arcs2 + core) * mask * uGlow;
  intensity *= 0.85 + (uAudioRms * 0.35 + uKick * 0.45) * uAudioAmount;

  vec3 base = fluidColor(fract(uHue + r * 0.1 + a * 0.02), uSaturation);
  vec3 color = mix(vec3(1.0), base, 0.4);
  color += vec3(0.03, 0.015, 0.06) * arcs2 * (0.6 + uAudioHigh * uAudioAmount);

  outColor = vec4(color * intensity * (0.65 + uDensity * 0.5), 1.0);
}
`;var to={density:{type:"number",default:.7,min:.1,max:1,label:"Densidad",group:"Forma"},twist:{type:"number",default:.8,min:0,max:2,label:"Torsi\xF3n",group:"Forma"},speed:{type:"number",default:.7,min:.1,max:3,label:"Velocidad",group:"Movimiento"},hue:{type:"number",default:.66,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.7,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.1,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:7,min:0,max:7,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Ls=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),An=class extends fe{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=ce(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new ae(this.gl,{width:e.width,height:e.height,format:a}),this.quad=Le(this.gl),this.program=new ee(this.gl,Ei,Si,"arcs:render"),this.motion=new pe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0}}setAudioFeatures(e){this.lastAudio=e}update(e,n=Ls){super.update(e,n),this.lastAudio=n;let a=this.params,o=a.audio>0&&n.enabled?a.audio:0,i=Q(),r=i.effects?.arcs||{},s=this.motion.update(e,n,i,"arcs",o);this.signals={body:(n.bassBody||0)*o*Number(r.body??1),mid:(n.midFlow||0)*o*Number(r.mid??1),high:(n.highShimmer||0)*o*Number(r.high??1),rms:(n.rms||0)*o,kickPos:s.kickPos*Number(r.kick??1)}}render(){let e=this.gl,n=this.sceneTarget,a=this.params,o=this.signals;n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uResolution",[n.width,n.height]).set("uTime",this.time).set("uDensity",a.density).set("uTwist",a.twist*(1+o.mid*.2)).set("uSpeed",a.speed).set("uHue",a.hue).set("uSaturation",a.saturation).set("uGlow",a.glow).set("uSeed",(a.seed|0)%997).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.62,bloomKnee:.2,exposure:e.exposure,vignette:.56,grain:.025,aberration:.01,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};he(An,"schema",to);function _s(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let o=e/2,i=n/2,r=t.createRadialGradient(o,i,0,o,i,e*.55);r.addColorStop(0,"rgba(150, 128, 220, 0.26)"),r.addColorStop(.55,"rgba(90, 70, 150, 0.08)"),r.addColorStop(1,"rgba(10, 8, 20, 0)"),t.fillStyle=r,t.fillRect(0,0,e,n);let s=c=>{let m=Math.sin(c*12.9898+a*.7)*43758.5453;return m-Math.floor(m)};t.globalCompositeOperation="lighter";let l=150;for(let c=0;c<l;c++){let m=c+1,u=s(m*1.13),d=s(m*2.71),h=s(m*4.37),f=u*2-1,y=Math.sin(f*4.2+a*.6)*.12+Math.sin(f*7.1-a*.3)*.05,g=o+(y+(d-.5)*.34)*e,b=i+f*n*.34+Math.sin(d*6.2831+a*.4)*n*.03,A=.6+h*1.8,p=.12+h*.45;t.fillStyle=`rgba(${210+h*40}, ${200+h*45}, 255, ${p})`,t.beginPath(),t.arc(g,b,A,0,Math.PI*2),t.fill()}for(let c=0;c<14;c++){let m=c+40,u=s(m*1.7),d=s(m*3.3),h=o+(u-.5)*e*.42,f=i+(d-.5)*n*.6;t.fillStyle="rgba(246, 242, 255, 0.72)",t.beginPath(),t.arc(h,f,.9+u*1.4,0,Math.PI*2),t.fill()}t.globalCompositeOperation="source-over"}function Bs(t,e,n,a){t.fillStyle="#04060a",t.fillRect(0,0,e,n);let o=e/2,i=n/2,r=Math.min(e,n)*.115;t.globalCompositeOperation="lighter";for(let s=0;s<3;s++){t.beginPath();for(let l=0;l<=180;l++){let c=l/180*Math.PI*2,m=1+Math.sin(c*6+a*1.3+s)*.08,u=o+(Math.sin(c)+2*Math.sin(2*c))*r*.62*m,d=i+(Math.cos(c)-2*Math.cos(2*c))*r*.62*m;l===0?t.moveTo(u,d):t.lineTo(u,d)}t.strokeStyle=`rgba(214, 206, 255, ${.5-s*.12})`,t.lineWidth=1.2+s*.8,t.stroke()}t.globalCompositeOperation="source-over"}function Mi(t,e,n,a){t.fillStyle="#05040a",t.fillRect(0,0,e,n);let o=e/2,i=n/2,r=Math.min(e,n)*.42;t.globalCompositeOperation="lighter";for(let l=0;l<64;l++){let c=l/64*Math.PI*2+a*.15,m=.55+.45*Math.abs(Math.sin(c*4+a)),u=r*m*(.75+.25*Math.sin(c*7-a)),d=o+Math.cos(c)*u,h=i+Math.sin(c)*u*.9;t.fillStyle="rgba(230, 224, 255, 0.5)",t.beginPath(),t.arc(d,h,1.6+m*2,0,Math.PI*2),t.fill()}let s=t.createRadialGradient(o,i,0,o,i,r);s.addColorStop(0,"rgba(150,128,230,0.24)"),s.addColorStop(1,"rgba(12,8,24,0)"),t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over"}function Ti(t,e,n,a){t.fillStyle="#030408",t.fillRect(0,0,e,n);let o=e/2,i=n/2;t.globalCompositeOperation="lighter";for(let r=0;r<12;r++){let s=r/12*Math.min(e,n)*.46;t.beginPath(),t.arc(o,i,s,a*.5+r*.5,a*.5+r*.5+2.2),t.strokeStyle=`rgba(220, 212, 255, ${.55-r*.03})`,t.lineWidth=1+r%3*.7,t.stroke()}t.globalCompositeOperation="source-over"}function Ns(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let o=e/2,i=n/2,r=Math.min(e,n)*.38;t.globalCompositeOperation="lighter",t.lineWidth=.8,t.strokeStyle="rgba(214, 206, 255, 0.72)",t.beginPath(),t.arc(o,i,r,0,Math.PI*2),t.stroke();for(let s=0;s<3;s++){let l=r*(.32+s*.16);for(let c=0;c<12;c++){let m=c/12*Math.PI*2+s*.11+a*.05;t.beginPath(),t.arc(o+Math.cos(m)*l,i+Math.sin(m)*l,l,0,Math.PI*2),t.strokeStyle=`rgba(190, 176, 255, ${.28+s*.1})`,t.stroke()}}t.strokeStyle="rgba(238, 232, 255, 0.82)";for(let s=0;s<12;s++){let l=s/12*Math.PI*2+a*.05;t.beginPath(),t.moveTo(o,i),t.lineTo(o+Math.cos(l)*r,i+Math.sin(l)*r),t.stroke()}t.globalCompositeOperation="source-over"}function Is(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let o=e/2,i=n/2,r=Math.min(e,n)*.44;t.globalCompositeOperation="lighter",t.lineCap="round";let s=(l,c,m,u,d,h,f)=>{let g=l,b=c,A=m;for(let p=0;p<3;p++){let x=Math.sin(f*3.7+p*2.1+a*.4)*.35;A+=x;let S=g+Math.cos(A)*(u/3),w=b+Math.sin(A)*(u/3);t.strokeStyle=`rgba(226, 218, 255, ${.28+d/8*.55})`,t.lineWidth=h,t.beginPath(),t.moveTo(g,b),t.lineTo(S,w),t.stroke(),g=S,b=w}if(!(d<=0))for(let p=-1;p<=1;p+=2)s(g,b,A+p*(.28+Math.abs(Math.sin(f+p))*.2),u*.68,d-1,Math.max(.5,h*.62),f+p*1.7)};for(let l=0;l<4;l++){let c=l/4*Math.PI*2+a*.02;s(o,i,c,r*.45,4,1.6,l+1)}t.globalCompositeOperation="source-over"}function Ds(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let o=5,i=4,r=[];for(let s=0;s<i;s++)for(let l=0;l<o;l++){let c=s*o+l,m=Math.sin(c*12.9898+a*.2)*.24,u=Math.cos(c*7.233+a*.17)*.24;r.push({x:(l+.5+m)/o*e,y:(s+.5+u)/i*n})}t.globalCompositeOperation="lighter",t.lineCap="round";for(let s=0;s<r.length;s++){let l=r[s],c=r.map((u,d)=>({q:u,j:d,d:(u.x-l.x)**2+(u.y-l.y)**2})).filter(u=>u.j!==s).sort((u,d)=>u.d-d.d).slice(0,3);for(let{q:u,d}of c){let h=.18+.32*Math.max(0,1-Math.sqrt(d)/(e*.45));t.strokeStyle=`rgba(204, 194, 248, ${h})`,t.lineWidth=.8,t.beginPath(),t.moveTo(l.x,l.y),t.lineTo(u.x,u.y),t.stroke()}let m=Math.max(3,Math.min(e,n)*.075);t.strokeStyle="rgba(232, 224, 255, 0.55)",t.lineWidth=1,t.beginPath(),t.arc(l.x,l.y,m,0,Math.PI*2),t.stroke()}t.globalCompositeOperation="source-over"}var Zt={fluidFields:{label:"Fluid Fields",family:"fluid",schema:Ha,create:(t,e)=>new fn(t,e),preview:_s,thumbnail:"./assets/thumbs/fluidFields.jpg"},organicStructures:{label:"Organic Structures",family:"organic",schema:qa,create:(t,e)=>new hn(t,e),preview:Bs,thumbnail:"./assets/thumbs/organicStructures.jpg"},mathematicalForms:{label:"Mathematical Forms",family:"mathematical",schema:Ka,create:(t,e)=>new pn(t,e),preview:Mi,thumbnail:"./assets/thumbs/mathematicalForms.jpg"},temporalVeil:{label:"Temporal Veil",family:"temporal",schema:Xa,create:(t,e)=>new gn(t,e),preview:Ti,thumbnail:"./assets/thumbs/temporalVeil.jpg"},lineLattice:{label:"Line Lattice",family:"kinetic",schema:Qa,create:(t,e)=>new bn(t,e),preview:Ns,thumbnail:"./assets/thumbs/lineLattice.jpg"},lightning:{label:"Lightning",family:"fractal",schema:Ja,create:(t,e)=>new vn(t,e),preview:Is,thumbnail:"./assets/thumbs/lightning.jpg"},bioweb:{label:"Bioweb",family:"organic",schema:Za,create:(t,e)=>new yn(t,e),preview:Ds,thumbnail:"./assets/thumbs/bioweb.jpg"},burst:{label:"Burst",family:"kinetic",schema:eo,create:(t,e)=>new xn(t,e),preview:Mi,thumbnail:"./assets/thumbs/burst.jpg"},arcs:{label:"Arcs",family:"kinetic",schema:to,create:(t,e)=>new An(t,e),preview:Ti,thumbnail:"./assets/thumbs/arcs.jpg"}};function te(t){return Object.prototype.hasOwnProperty.call(Zt,t)}function Fi(t,e,n){let a=Zt[t];if(!a)throw new Error(`Efecto GPU desconocido: ${t}`);return a.create(e,n)}function Ri({targetFps:t=60,fpsCounter:e,onFrame:n}){let a=0,o=0,i=1e3/t,r=!1;function s(l){if(!r)return;let c=document.visibilityState==="visible",m=c?i:200,u=0;if(o>0&&(u=l-o,e&&e.tick(u)),o=l,c){$n(u>0?u/1e3:1/60);try{n({now:l,fpsCounter:e,audio:de()})}catch(d){console.error("renderLoop frame error:",d)}}a=requestAnimationFrame(s)}return{start(){r||(r=!0,o=0,a=requestAnimationFrame(s))},stop(){r=!1,a&&cancelAnimationFrame(a),a=0},isRunning(){return r}}}function Zn(){let t=new Float32Array(60),e=0,n=0,a=0,o=0;return{tick(i){o=i,a=i>0?1e3/i:0,t[e]=i,e=(e+1)%60,n<60&&n++},getInstant(){return a},getFrameMs(){return o},getAvg(){if(n===0)return 0;let i=0;for(let s=0;s<n;s++)i+=t[s];let r=i/n;return r>0?1e3/r:0},getLow1Percent(){if(n===0)return 0;let i=Array.from(t.subarray(0,n)).sort((l,c)=>c-l),r=Math.max(0,Math.floor(i.length*.01)-1),s=i[r];return s>0?1e3/s:0},reset(){e=0,n=0,a=0,o=0}}}var Os=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i,ea=null;function no(){if(ea)return ea;let t=navigator.userAgent||"",e=Os.test(t),n="ontouchstart"in window&&window.innerWidth<=1024,a=navigator.hardwareConcurrency||4,o=navigator.deviceMemory||null,i=navigator.connection?.saveData||!1,r=e||n,s;return i?s=!0:typeof o=="number"?s=o<4||a<4:s=a<4||r,ea={hardwareConcurrency:a,deviceMemory:o,isMobile:r,isLiteRecommended:s,saveData:i,dpr:Math.min(window.devicePixelRatio||1,r?1:1.5)},ea}function Qe(){try{let t=localStorage.getItem("umbral-vision:lite-mode");if(t==="on")return!0;if(t==="off")return!1}catch{}return no().isLiteRecommended}function ki(t){try{localStorage.setItem("umbral-vision:lite-mode",t?"on":"off")}catch{}try{window.dispatchEvent(new CustomEvent("uv:lite-mode",{detail:{lite:!!t}}))}catch{}}var Ci={lite:{name:"lite",particleSize:128,maxDpr:1,renderScale:.7,minRenderScale:.5,bloomMips:1,bloomQuality:5,simSteps:1,trailLength:1,targetFrameMs:22,minFrameMs:12},high:{name:"high",particleSize:256,maxDpr:1.5,renderScale:.9,minRenderScale:.55,bloomMips:2,bloomQuality:9,simSteps:1,trailLength:1.35,targetFrameMs:19,minFrameMs:11},ultra:{name:"ultra",particleSize:512,maxDpr:2,renderScale:1,minRenderScale:.6,bloomMips:3,bloomQuality:11,simSteps:1,trailLength:1.6,targetFrameMs:15,minFrameMs:8}};function ao(t){return Ci[t]||Ci.high}function oo(t){let e=t.renderScale,n=0,a=0;return{get scale(){return e},reset(){e=t.renderScale,n=0,a=0},sample(o){if(!Number.isFinite(o)||o<=0)return!1;o>t.targetFrameMs?(n++,a=0):o<t.minFrameMs?(a++,n=0):(n=0,a=0);let i=e;return n>=45&&e>t.minRenderScale?(i=Math.max(t.minRenderScale,e-.1),n=0):a>=180&&e<1&&(i=Math.min(1,e+.05),a=0),i!==e?(e=i,!0):!1}}}var ta=class{constructor(e={}){this.container=e.container||null,this.quality=ao(e.quality||"high"),this.adaptive=oo(this.quality),this.onScaleChange=e.onScaleChange||null,this.pointer={x:0,y:0},this.frameMs=0,this.fps=0,this.cpuMs=0,this.contextLost=!1,this.disposed=!1,this.canvas=e.canvas||document.createElement("canvas"),this.canvas.className="uv-engine-canvas",this.canvas.style.position="absolute",this.canvas.style.inset="0",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.pointerEvents="none",this.canvas.style.zIndex="0",this.canvas.setAttribute("aria-hidden","true"),this.container&&this.canvas.parentNode!==this.container&&this.container.appendChild(this.canvas);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0,desynchronized:!0});if(!n)throw this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),new Error("WebGL 2 no est\xE1 disponible en este navegador");this.gl=n,this.refreshExtensions(),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.clearColor(0,0,0,1),this._onResize=()=>this.resize(),this._onPointer=a=>{this.pointer.x=a.clientX/Math.max(1,window.innerWidth)*2-1,this.pointer.y=-(a.clientY/Math.max(1,window.innerHeight)*2-1)},window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointer,{passive:!0}),this._lastFrameTime=0,this.resize()}refreshExtensions(){let e=this.gl;e&&(this.extFloat=e.getExtension("EXT_color_buffer_float"),this.extHalfFloat=e.getExtension("EXT_color_buffer_half_float"),this.extFloatLinear=e.getExtension("OES_texture_float_linear"),e.getExtension("OES_texture_half_float_linear"))}get width(){return this.canvas.width}get height(){return this.canvas.height}get output(){return{width:this.canvas.width,height:this.canvas.height}}get aspect(){return this.canvas.width/Math.max(1,this.canvas.height)}_cssSize(){if(this.container){let e=this.container.getBoundingClientRect();if(e.width>0&&e.height>0)return{width:e.width,height:e.height};if(this.container.clientWidth>0&&this.container.clientHeight>0)return{width:this.container.clientWidth,height:this.container.clientHeight}}return{width:window.innerWidth||1,height:window.innerHeight||1}}resize(){if(this.disposed)return!1;let{width:e,height:n}=this._cssSize(),o=Math.min(window.devicePixelRatio||1,this.quality.maxDpr)*this.adaptive.scale,i=Math.max(2,Math.round(e*o)),r=Math.max(2,Math.round(n*o));return this.cssWidth=e,this.cssHeight=n,i===this.canvas.width&&r===this.canvas.height?!1:(this.canvas.width=i,this.canvas.height=r,this.gl.viewport(0,0,i,r),this.onScaleChange&&this.onScaleChange(i,r),!0)}setQuality(e){let n=ao(e);return n.name===this.quality.name?!1:(this.quality=n,this.adaptive=oo(n),this.resize(),!0)}sampleFrame(e){return!Number.isFinite(e)||e<=0?!1:(this.frameMs=this.frameMs===0?e:this.frameMs*.9+e*.1,this.fps=1e3/Math.max(1,this.frameMs),this.adaptive.sample(e)?this.resize():!1)}beginFrame(){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clear(e.COLOR_BUFFER_BIT)}getStats(){return{fps:Math.round(this.fps*10)/10,frameMs:Math.round(this.frameMs*100)/100,cpuMs:Math.round(this.cpuMs*100)/100,width:this.canvas.width,height:this.canvas.height,cssWidth:this.cssWidth,cssHeight:this.cssHeight,scale:Math.round(this.adaptive.scale*100)/100,quality:this.quality.name}}dispose(){if(this.disposed)return;this.disposed=!0,window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointer),this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas);let e=this.gl.getExtension("WEBGL_lose_context");e&&e.loseContext(),this.gl=null}};var Lm=Object.freeze(["keep","merge","refactor","retire"]),na=Object.freeze({fluidFields:{decision:"keep",family:"fluidFields",variant:"membrane",classic:!1,reason:"T\xE9cnica GPU propia y buena base de variantes."},lineLattice:{decision:"keep",family:"kineticGeometry",variant:"lineLattice",classic:!1,reason:"L\xEDneas finas aditivas para mandalas y ret\xEDculas Nocturne."},lightning:{decision:"keep",family:"fractalGrowth",variant:"lightning",classic:!1,reason:"\xC1rbol fractal de ramas el\xE9ctricas para el lenguaje Nocturne."},bioweb:{decision:"keep",family:"organicStructures",variant:"bioweb",classic:!1,reason:"Red celular Voronoi con filamentos finos."},burst:{decision:"keep",family:"kineticGeometry",variant:"burst",classic:!1,reason:"Estallido radial de part\xEDculas y rayos."},arcs:{decision:"keep",family:"kineticGeometry",variant:"arcs",classic:!1,reason:"Arcos espirales conc\xE9ntricos."},organicStructures:{decision:"keep",family:"organicStructures",variant:"knot",classic:!1,reason:"Mesh 3D con Fresnel y silueta propia."},mathematicalForms:{decision:"keep",family:"mathematicalForms",variant:"mandelbulb",classic:!1,reason:"Raymarch + SDF con alto techo visual."},temporalVeil:{decision:"refactor",family:"temporalSystems",variant:"veil",classic:!1,reason:"Base del feedback global y de la familia temporal."},tunnel:{decision:"refactor",family:"kineticGeometry",variant:"tunnel",classic:!0,reason:"Concepto de t\xFAnel reutilizable como variante geom\xE9trica."},spiral:{decision:"refactor",family:"kineticGeometry",variant:"spiral",classic:!0,reason:"Espiral cl\xE1sica; variante de geometr\xEDa cin\xE9tica."},mandala:{decision:"refactor",family:"kineticGeometry",variant:"mandala",classic:!0,reason:"Simetr\xEDa radial; variante de geometr\xEDa cin\xE9tica."},particles:{decision:"merge",family:"fluidFields",variant:"swarm",classic:!0,reason:"Se solapa con Fluid Fields; queda como variante y cl\xE1sico."},waves:{decision:"refactor",family:"wavesAndFields",variant:"waves",classic:!0,reason:"Base de la familia de ondas y campos."},fractal:{decision:"refactor",family:"fractalGrowth",variant:"tree",classic:!0,reason:"Recursi\xF3n ramificada; base de crecimiento fractal."},matrix:{decision:"retire",family:"classics",variant:"matrix",classic:!0,reason:"Referencia literal; no es una familia visual."},glitch:{decision:"retire",family:"classics",variant:"glitch",classic:!0,reason:"Su valor es post-proceso/transici\xF3n, no una familia."},melt:{decision:"retire",family:"classics",variant:"melt",classic:!0,reason:"Efecto puntual fuera de la taxonom\xEDa principal."},fractalGlitch:{decision:"merge",family:"fractalGrowth",variant:"glitch",classic:!0,reason:"Duplicaba el fractal con interferencias."},waveGlitch:{decision:"merge",family:"wavesAndFields",variant:"glitch",classic:!0,reason:"Duplicaba las ondas con interferencias."},sacredGeometry:{decision:"merge",family:"kineticGeometry",variant:"sacred",classic:!0,reason:"Casi id\xE9ntico a mandala; variante sagrada."},biomech:{decision:"refactor",family:"organicStructures",variant:"biomech",classic:!0,reason:"Estructura org\xE1nica; variante de Organic Structures."},dune:{decision:"merge",family:"wavesAndFields",variant:"dunes",classic:!0,reason:"Ondas + geometr\xEDa; variante de dunas."},yinYang:{decision:"retire",family:"classics",variant:"yinYang",classic:!0,reason:"S\xEDmbolo \xFAnico, no una familia."}});function H(t,e,n,a=!1){return{label:t,effect:e,structural:n,implemented:a}}var ft=Object.freeze({fluidFields:{id:"fluidFields",label:"Fluid Fields",description:"Tejido de part\xEDculas y membranas vivas.",renderer:"webgl",effect:"fluidFields",defaultVariant:"membrane",variants:{membrane:H("Membrana","fluidFields",{topology:"open-cylinder",folds:3},!0),torus:H("Toro","fluidFields",{topology:"torus",folds:0},!0),ribbon:H("Cinta","fluidFields",{topology:"twisted-ribbon",folds:2},!0),smoke:H("Humo","fluidFields",{topology:"volume",folds:5},!0),swarm:H("Enjambre","fluidFields",{topology:"free-swarm",folds:0},!0),vortex:H("V\xF3rtice","fluidFields",{topology:"spiral-disk",folds:2},!0)}},organicStructures:{id:"organicStructures",label:"Organic Structures",description:"Membranas topol\xF3gicas transl\xFAcidas y volumen real.",renderer:"webgl",effect:"organicStructures",defaultVariant:"knot",variants:{knot:H("Nudo","organicStructures",{topology:"torus-knot",shell:"translucent"},!0),cell:H("C\xE9lula","organicStructures",{topology:"cell",shell:"membrane"},!0),coral:H("Coral","organicStructures",{topology:"coral",shell:"branched"},!0),biomech:H("Biomech","organicStructures",{topology:"biomech",shell:"segmented"},!0),bioweb:H("Bioweb","bioweb",{topology:"cellular-web",shell:"filaments"},!0)}},mathematicalForms:{id:"mathematicalForms",label:"Mathematical Forms",description:"Formas matem\xE1ticas volum\xE9tricas por ray marching.",renderer:"webgl",effect:"mathematicalForms",defaultVariant:"mandelbulb",variants:{mandelbulb:H("Mandelbulb","mathematicalForms",{surface:"mandelbulb",symmetry:"radial"},!0),knot:H("Nudo SDF","mathematicalForms",{surface:"torus-knot",symmetry:"none"},!0),lattice:H("Ret\xEDcula","mathematicalForms",{surface:"lattice",symmetry:"cubic"},!0),orb:H("Orbe","mathematicalForms",{surface:"sphere",symmetry:"radial"},!0)}},temporalSystems:{id:"temporalSystems",label:"Temporal Systems",description:"Estelas, acumulaci\xF3n y memoria visual.",renderer:"webgl",effect:"temporalVeil",defaultVariant:"veil",variants:{veil:H("Velo","temporalVeil",{feedback:"warp",emitters:"filaments"},!0),echo:H("Eco","temporalVeil",{feedback:"echo",emitters:"rings"},!0),smear:H("Smear","temporalVeil",{feedback:"directional",emitters:"streaks"},!0),tunnel:H("T\xFAnel temporal","temporalVeil",{feedback:"zoom",emitters:"tunnel"},!0),datamosh:H("Datamosh","temporalVeil",{feedback:"blocks",emitters:"glitch",topology:"block-grid"},!0)}},kineticGeometry:{id:"kineticGeometry",label:"Kinetic Geometry",description:"Geometr\xEDa cin\xE9tica: t\xFAneles, espirales y simetr\xEDas radiales.",renderer:"p5",effect:"tunnel",defaultVariant:"tunnel",variants:{tunnel:H("T\xFAnel","tunnel",{symmetry:"radial",motif:"ellipses"},!0),spiral:H("Espiral","spiral",{symmetry:"spiral",motif:"dots"},!0),mandala:H("M\xE1ndala","mandala",{symmetry:"radial",motif:"petals"},!0),sacred:H("Sagrada","sacredGeometry",{symmetry:"radial",motif:"polygons"},!0),flower:H("Flor","mandala",{symmetry:"radial",motif:"flower"},!0),lineLattice:H("Ret\xEDcula de l\xEDneas","lineLattice",{symmetry:"radial",motif:"line-lattice",topology:"line-segments"},!0),burst:H("Estallido","burst",{symmetry:"radial",motif:"particles",topology:"radial-burst"},!0),arcs:H("Arcos","arcs",{symmetry:"spiral",motif:"arcs",topology:"spiral-arcs"},!0)}},wavesAndFields:{id:"wavesAndFields",label:"Waves & Fields",description:"Ondas, dunas e interferencias sobre el plano.",renderer:"p5",effect:"waves",defaultVariant:"waves",variants:{waves:H("Olas","waves",{field:"sine-lines",motif:"layered"},!0),glitch:H("Olas Glitch","waveGlitch",{field:"sine-distorted",motif:"glitch"},!0),dunes:H("Dunas","dune",{field:"dunes",motif:"sand"},!0),interference:H("Interferencia","waves",{field:"interference",motif:"ripples"},!0)}},fractalGrowth:{id:"fractalGrowth",label:"Fractal Growth",description:"Crecimiento recursivo y estructuras ramificadas.",renderer:"p5",effect:"fractal",defaultVariant:"tree",variants:{tree:H("\xC1rbol","fractal",{growth:"recursive-tree",motif:"branches"},!0),glitch:H("\xC1rbol Glitch","fractalGlitch",{growth:"recursive-tree",motif:"glitch"},!0),coral:H("Coral","biomech",{growth:"radial",motif:"coral"},!0),tendril:H("Tendril","biomech",{growth:"radial",motif:"tendrils"},!0),lightning:H("Rel\xE1mpago","lightning",{growth:"recursive-lightning",motif:"branches",topology:"fractal-tree"},!0)}},classics:{id:"classics",label:"Cl\xE1sicos",description:"Efectos hist\xF3ricos conservados fuera de la taxonom\xEDa principal.",renderer:"p5",effect:"matrix",defaultVariant:"matrix",variants:{matrix:H("Matrix","matrix",{motif:"code-rain"},!0),glitch:H("Glitch","glitch",{motif:"scanlines"},!0),melt:H("Melt","melt",{motif:"dripping"},!0),yinYang:H("Yin Yang","yinYang",{motif:"symbol"},!0)}}}),zs=Object.freeze(Object.keys(ft)),Pi=Object.freeze({fluidFields:Object.freeze(["membrane","torus","ribbon","smoke","swarm","vortex"]),organicStructures:Object.freeze(["knot","cell","coral","biomech","bioweb"]),mathematicalForms:Object.freeze(["mandelbulb","knot","lattice","orb"]),temporalSystems:Object.freeze(["veil","echo","smear","tunnel","datamosh"]),kineticGeometry:Object.freeze(["lineLattice","burst","arcs"]),fractalGrowth:Object.freeze(["lightning"])}),Us=Object.freeze(Object.keys(Pi));function Vs(){let t={};for(let[e,n]of Object.entries(Pi)){let a=ft[e];if(!a)continue;let o={};for(let s of n)a.variants[s]&&(o[s]=a.variants[s]);let i=Object.keys(o),r=o[a.defaultVariant]?a.defaultVariant:i[0];t[e]=Object.freeze({...a,defaultVariant:r,variants:Object.freeze(o)})}return Object.freeze(t)}var en=Vs();function Li(){return Us.map(t=>en[t]).filter(Boolean)}function tn(t){return Object.prototype.hasOwnProperty.call(ft,t)?ft[t]:null}function io(t){let e=na[t];if(e)return e.family;for(let n of Object.values(ft)){if(n.effect===t)return n.id;for(let a of Object.values(n.variants))if(a.effect===t)return n.id}return null}function wt(t){if(!t)return null;for(let e of Object.values(ft))if(e.variants?.[t.variant]?.effect===t.effect)return e.id;return io(t.effect)}function Oe(t){let e=na[t];return e?e.variant:"default"}function wn(t,e){let n=tn(t);if(!n)return null;let a=e&&n.variants[e]?e:n.defaultVariant,o=n.variants[a];return{family:n,variantId:a,entry:o,effect:o.effect||n.effect}}function aa({includeClassics:t=!0}={}){return zs.filter(e=>t||e!=="classics").map(e=>ft[e])}function _i(){return Object.keys(na).filter(t=>na[t].decision==="retire")}function Gs(t,e){let n=tn(t);if(!n)return 0;let o=Object.keys(n.variants).indexOf(e);return o<0?0:o}function Hs(t,e){let n=tn(t);if(!n)return null;let a=Object.keys(n.variants);return a[Math.max(0,Math.min(a.length-1,Number(e)|0))]||n.defaultVariant}function Bi(t,e){let n=io(t);return n?Gs(n,e||Oe(t)):0}function Ni(t,e){let n=io(t);return n?Hs(n,e):Oe(t)}var Di=Object.freeze(["dissolve","luma","zoom","wipe","feedback"]),Im=Object.freeze(["smooth","cubic","expo","linear"]),Oi=Object.freeze({dissolve:"Disolver",luma:"Luz",zoom:"Zoom",wipe:"Barrido",feedback:"Feedback"});function ro(t,e,n){return Math.min(n,Math.max(e,t))}function zi(t,e){let n=ro(Number(e)||0,0,1);switch(t){case"linear":return n;case"cubic":return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;case"expo":return n===0?0:n===1?1:n<.5?Math.pow(2,20*n-10)/2:(2-Math.pow(2,-20*n+10))/2;case"smooth":default:return n*n*(3-2*n)}}function Ui(t){switch(t){case"luma":return 1;case"zoom":return 2;case"wipe":return 3;case"feedback":return 1;default:return 0}}function Vi(t){switch(t){case"cubic":return"cubic-bezier(0.22, 0.8, 0.25, 1)";case"expo":return"cubic-bezier(0.16, 1, 0.3, 1)";case"linear":return"linear";case"smooth":default:return"ease-in-out"}}function Ii(t){return t?.effect?wt(t):null}function Gi(t={}){let e=Number.isFinite(t.seed)?t.seed>>>0:null,n=t.random||(e!=null?Be(e):Math.random),a=Ii(t.from),o=Ii(t.to),i=!!(a&&o&&a===o),r=t.sameBackend!==!1,s=t.audio||{},l=ro((Number(s.level)||0)*.45+(Number(s.kickFlash)||0)*.35+(Number(s.bassFast)||0)*.2,0,1),c;r?i?c=["dissolve","zoom","luma"]:c=["zoom","wipe","luma","feedback","dissolve"]:c=["luma","dissolve","wipe"];let m=c.filter(A=>A!==t.lastType),u=m.length?m:c,d=u[Math.min(u.length-1,Math.floor(n()*u.length))],h=i?1500:r?2100:1400,f=i?700:r?1400:600,y=h+n()*f;y*=1-l*.24,y=Math.round(ro(y,900,3800));let g=d==="zoom"||d==="feedback"?"cubic":d==="wipe"?"expo":"smooth",b=n()*Math.PI*2;return{type:d,durationMs:y,easing:g,direction:[Math.cos(b),Math.sin(b)],seed:Math.floor(n()*2147483647),sameFamily:i,sameBackend:r,energy:Math.round(l*100)/100}}function Hi(t){return t==="feedback"||t==="feedback-smear"?{amount:.2,decay:.025,zoom:.4}:t==="zoom"?{amount:.08,decay:.01,zoom:.2}:null}var ji={1:[1,0,0],2:[.62,.38,0],3:[.5,.3,.2]},oa=class{constructor(e,n,a={}){this.gl=e,this.quad=n,this.mips=Math.max(1,Math.min(3,a.mips||2)),this.format=a.hdr?"rgba16f":"rgba8",this.bloomQuality=a.bloomQuality||9,this.bright=new ee(e,we,ei,"post:bright"),this.blur=new ee(e,we,ti,"post:blur"),this.copy=new ee(e,we,oi,"post:copy"),this.mix=new ee(e,we,ni,"post:mix"),this.feedback=new ee(e,we,ai,"post:feedback"),this.composite=new ee(e,we,ii,"post:composite"),this.levels=[],this.mixTarget=null,this.feedbackTargets=[],this.feedbackIndex=0,this.width=0,this.height=0,this.disposed=!1}resize(e,n){if(e=Math.max(1,e|0),n=Math.max(1,n|0),e===this.width&&n===this.height)return;this.width=e,this.height=n;for(let l of this.levels)l.a.dispose(),l.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=new ae(this.gl,{width:e,height:n,format:this.format});for(let l of this.feedbackTargets)l.dispose();let a=Math.max(1,e>>1),o=Math.max(1,n>>1);this.feedbackTargets=[new ae(this.gl,{width:a,height:o,format:this.format}),new ae(this.gl,{width:a,height:o,format:this.format})],this.feedbackIndex=0;let i=this.gl;for(let l of this.feedbackTargets)l.bind(),i.clearColor(0,0,0,1),i.clear(i.COLOR_BUFFER_BIT);i.bindFramebuffer(i.FRAMEBUFFER,null);let r=Math.max(1,e>>1),s=Math.max(1,n>>1);for(let l=0;l<this.mips;l++)this.levels.push({a:new ae(this.gl,{width:r,height:s,format:this.format}),b:new ae(this.gl,{width:r,height:s,format:this.format}),width:r,height:s}),r=Math.max(1,r>>1),s=Math.max(1,s>>1)}render(e,n,a={},o=null,i=1){let r=this.gl;if(this.levels.length===0)return;o&&this.mixTarget&&(this.mixTarget.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),this.mix.use().set("uSceneA",0).set("uSceneB",1).set("uMix",Math.max(0,Math.min(1,i))).set("uMode",Ui(a.transitionType||"dissolve")).set("uDirection",a.transitionDirection||[1,0]).set("uSeed",Number(a.transitionSeed)||0),this._bindTexture(e.texture,0),this._bindTexture(o.texture,1),this.quad.draw(),e=this.mixTarget);let s=Math.max(0,Math.min(1,Number(a.feedback??0)));if(s>0&&this.feedbackTargets.length===2){let h=this.feedbackTargets[this.feedbackIndex],f=this.feedbackTargets[1-this.feedbackIndex];f.bind(),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),this.feedback.use().set("uScene",0).set("uPrev",1).set("uResolution",[f.width,f.height]).set("uTime",a.time??0).set("uFeedback",s).set("uDecay",Math.max(.5,Math.min(.999,Number(a.feedbackDecay??.92)))).set("uZoom",Number(a.feedbackZoom??.5)).set("uRotation",Number(a.feedbackRotation??.3)).set("uWarp",Number(a.feedbackWarp??.5)),this._bindTexture(e.texture,0),this._bindTexture(h.texture,1),this.quad.draw(),e=f,this.feedbackIndex=1-this.feedbackIndex}r.disable(r.DEPTH_TEST),r.disable(r.BLEND),r.disable(r.CULL_FACE),this.levels[0].a.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),this.bright.use().set("uScene",0).set("uThreshold",a.bloomThreshold??.55).set("uKnee",a.bloomKnee??.25).set("uIntensity",1),this._bindTexture(e.texture,0),this.quad.draw();for(let h=0;h<this.levels.length;h++){let f=this.levels[h];if(h>0){let b=this.levels[h-1];f.a.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),this.copy.use().set("uSource",0),this._bindTexture(b.a.texture,0),this.quad.draw()}let y=1/f.width,g=1/f.height;f.b.bind(),r.clear(r.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[y*1.4,0]).set("uQuality",this.bloomQuality),this._bindTexture(f.a.texture,0),this.quad.draw(),f.a.bind(),r.clear(r.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[0,g*1.4]).set("uQuality",this.bloomQuality),this._bindTexture(f.b.texture,0),this.quad.draw()}r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,n.width,n.height),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT);let c=ji[this.levels.length]||ji[1],m=this.levels[0]?.a,u=this.levels[1]?.a||m,d=this.levels[2]?.a||u;this.composite.use().set("uScene",0).set("uBloom0",1).set("uBloom1",2).set("uBloom2",3).set("uBloomWeights",c).set("uBloomStrength",a.bloomStrength??.9).set("uExposure",a.exposure??1).set("uVignette",a.vignette??.55).set("uGrain",a.grain??.035).set("uAberration",a.aberration??.012).set("uDuotone",Math.max(0,Math.min(1,Number(a.duotone??0)))).set("uDuotoneShadow",a.duotoneShadow||[.012,.01,.028]).set("uDuotoneMid",a.duotoneMid||[.32,.2,.62]).set("uDuotoneHighlight",a.duotoneHighlight||[.95,.93,1]).set("uTime",a.time??0).set("uResolution",[n.width,n.height]),this._bindTexture(e.texture,0),this._bindTexture(m?.texture??null,1),this._bindTexture(u?.texture??null,2),this._bindTexture(d?.texture??null,3),this.quad.draw()}_bindTexture(e,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,e)}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.levels)e.a.dispose(),e.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=null;for(let e of this.feedbackTargets)e.dispose();this.feedbackTargets=[],this.bright.dispose(),this.blur.dispose(),this.copy.dispose(),this.mix.dispose(),this.feedback.dispose(),this.composite.dispose()}}};function qi(t={},e=null){let n={...t,...e||{}};return e&&Number.isFinite(Number(e.bloom))&&(n.bloomStrength=Number(e.bloom)),n}var uo=2,js=Object.freeze(["manual","generated","mutated","curated"]),so=Object.freeze({mode:"procedural",hue:.56,saturation:.9}),ge=Object.freeze({bloom:.85,exposure:.98,vignette:.55,grain:.028,aberration:.014,feedback:.25,feedbackDecay:.92,duotone:0,duotoneShadow:[.012,.01,.028],duotoneMid:[.32,.2,.62],duotoneHighlight:[.95,.93,1]}),qs=Object.freeze({enabled:!0,rates:{hue:.01,warp:.015}}),lo=0;function Ne(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function $s(t){return t==null?t:JSON.parse(JSON.stringify(t))}function Je(t,e,n){return Math.min(n,Math.max(e,t))}function ze(t,e){let n=Number(t);return Number.isFinite(n)?n:e}function Et(){try{let t=globalThis.crypto;if(t&&typeof t.getRandomValues=="function"){let e=new Uint32Array(1);return t.getRandomValues(e),e[0]>>>0}}catch{}return Math.random()*4294967295>>>0}function St(t="sc"){lo=(lo+1)%16777215;let e=Math.random().toString(36).slice(2,7);return`${t}_${Date.now().toString(36)}_${lo.toString(36)}_${e}`}function Ws(t){let e=Ne(t)?t:{};return{...so,...e,hue:Je(ze(e.hue,so.hue),0,1),saturation:Je(ze(e.saturation,so.saturation),0,1)}}function co(t,e){return!Array.isArray(t)||t.length!==3?e.slice():t.map((n,a)=>Je(ze(n,e[a]),0,1))}function Ks(t){let e=Ne(t)?t:{},n={...ge,...e};return n.bloom=Je(ze(n.bloom,ge.bloom),0,3),n.exposure=Je(ze(n.exposure,ge.exposure),.1,3),n.vignette=Je(ze(n.vignette,ge.vignette),0,1),n.grain=Je(ze(n.grain,ge.grain),0,.2),n.aberration=Je(ze(n.aberration,ge.aberration),0,.1),n.feedback=Je(ze(n.feedback,ge.feedback),0,1),n.feedbackDecay=Je(ze(n.feedbackDecay,ge.feedbackDecay),.5,.999),n.duotone=Je(ze(n.duotone,ge.duotone),0,1),n.duotoneShadow=co(n.duotoneShadow,ge.duotoneShadow),n.duotoneMid=co(n.duotoneMid,ge.duotoneMid),n.duotoneHighlight=co(n.duotoneHighlight,ge.duotoneHighlight),n}function Ys(t){let e=Ne(t)?t:{},n=Ne(e.rates)?e.rates:{};return{enabled:e.enabled!==!1,rates:{...qs.rates,...n}}}function Xs(t){if(!t||!Ne(t))return null;let e=ze(t.timeOffset,0);return{timeOffset:Math.max(0,e)}}function B(t={}){let e=String(t.effect||"fluidFields"),n=String(t.variant||Oe(e)),a=Math.max(0,Math.floor(ze(t.seed??t.params?.seed,1)))>>>0,o=new Date().toISOString(),i=js.includes(t.origin)?t.origin:"manual";return{schemaVersion:uo,id:String(t.id||St()),name:String(t.name||""),createdAt:t.createdAt||o,updatedAt:t.updatedAt||o,origin:i,parentId:t.parentId?String(t.parentId):null,effect:e,variant:n,seed:a,params:Ne(t.params)?$s(t.params):{},palette:Ws(t.palette),post:Ks(t.post),drift:Ys(t.drift),moment:Xs(t.moment),tags:Array.isArray(t.tags)?t.tags.map(String):[],favorite:!!t.favorite}}function Mt(t){if(!Ne(t))throw new Error("Escena inv\xE1lida: se esperaba un objeto");if(t.scene&&Ne(t.scene))return Mt(t.scene);if(!t.state&&!t.effect)throw new Error("Escena inv\xE1lida: falta effect");if(t.state&&Ne(t.state))return En(t.state,{id:t.id,name:t.name,createdAt:t.createdAt});let e=Number(t.schemaVersion??1);if(e>uo)throw new Error(`schemaVersion ${e} no soportada (m\xE1xima ${uo})`);return B(t)}function En(t={},e={}){let n=t.effect||"fluidFields",a=Ne(t.params)?t.params:{},o=t.variant||Ne(t.scene)&&t.scene.variant||Oe(n),i=t.seed??a.seed??(Ne(t.scene)?t.scene.seed:void 0),r=Ne(t.scene)?t.scene:{};return B({...r,effect:n,variant:o,seed:i,params:a,id:e.id||r.id,name:e.name||r.name,createdAt:e.createdAt||r.createdAt,origin:r.origin||"manual",parentId:r.parentId||null,palette:r.palette,post:r.post,drift:r.drift,moment:r.moment,tags:r.tags,favorite:r.favorite})}function Sn(t){let e=B(t);return{...e.params,seed:e.seed}}function Qs(t){let e=globalThis.TextEncoder,n=new e().encode(t),a="",o=32768;for(let l=0;l<n.length;l+=o)a+=String.fromCharCode(...n.subarray(l,l+o));let i=globalThis.btoa,r=globalThis.Buffer;return(typeof i=="function"?i(a):r.from(a,"binary").toString("base64")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Js(t){let e=String(t).replace(/-/g,"+").replace(/_/g,"/"),n=e+"=".repeat((4-e.length%4)%4),a=globalThis.atob,o=globalThis.Buffer,i=typeof a=="function"?a(n):o.from(n,"base64").toString("binary"),r=Uint8Array.from(i,l=>l.charCodeAt(0)),s=globalThis.TextDecoder;return new s().decode(r)}function $i(t){let e=B(t),n={e:e.effect,r:e.variant,s:e.seed,p:e.params,l:e.palette,o:e.post,d:e.drift,m:e.moment,n:e.name||void 0};return Qs(JSON.stringify(n))}function Wi(t){if(!t)return null;try{let e=JSON.parse(Js(t));return!Ne(e)||!e.e?null:B({effect:e.e,variant:e.r,seed:e.s,params:e.p,palette:e.l,post:e.o,drift:e.d,moment:e.m,name:e.n})}catch{return null}}var mo="fluidFields";function Zs(t){return!Number.isFinite(t)||t<=0?1/60:Math.min(t,.05)}function el(t){return t&&t!=="auto"?t:Qe()?"lite":"high"}function tl(t,e=Math.random){return t==="auto"?1500+e()*2500:Math.max(0,Number(t)||0)}function Ki(t={}){let{container:e=null,canvas:n=null,autoStart:a=!0,effectName:o=mo,params:i={},onStats:r=null}=t,s=el(t.quality),l=Zn(),c=null,m=null,u=null,d=null,h=null,f=null,y=null,g=null,b=!1,A=0,p=0,x=!1,S=0,w={},E={};function M(){u&&(u.dispose(),u=null),m||(m=Le(c.gl));let C=ce(c.gl,"rgba16f");u=new oa(c.gl,m,{mips:c.quality.bloomMips,hdr:C,bloomQuality:c.quality.bloomQuality}),u.resize(c.width,c.height)}function F(C,P){let D=Fi(C,c,P||i);return D.initialize(),D.onResize(c.width,c.height),D}function R(C,P){d&&(d.dispose(),d=null),h&&(h.dispose(),h=null),f=null,M(),y=C,d=F(C,P)}function _(C){if(!b)return;if(A=requestAnimationFrame(_),document.visibilityState==="hidden"){p=C;return}let P=p===0?16.67:C-p;p=C,l.tick(P);let D=Zs(P/1e3);$n(D);let ye=Ge(),xe=typeof performance<"u"?performance.now():Date.now();try{z(D,ye)}catch(tt){console.error("UmbralEngine frame error:",tt),G();return}let le=typeof performance<"u"?performance.now():Date.now();c.cpuMs=le-xe,c.sampleFrame(P)&&(d.onResize(c.width,c.height),h&&h.onResize(c.width,c.height)),r&&C-S>500&&(S=C,r(ke()))}function z(C,P=Ge()){let D=1;if(h&&f){f.elapsed+=C;let Bn=Math.min(1,f.elapsed/Math.max(.001,f.duration));D=zi(f.easing||"smooth",Bn),h.setAudioFeatures?.(P),h.update(C,P),h.render(c)}d.setAudioFeatures?.(P),d.update(C,P),d.render(c);let ye=h?h.getSceneTarget():null,xe=d.getSceneTarget(),le=g?.palette?.mode,pt=le&&le!=="procedural"?g.post:null,tt=d.getPostParams(),De=qi(tt,pt),nt=P.enabled?d.params?.audio??1:0,$e=Q(),kt=Number($e.volume?.exposure??.2),on=Number($e.volume?.bloom??.15),_n=Number($e.kick?.bloomPulse??.18),Te=$e.feedback||{},st=Bn=>Math.min(1,Math.max(0,Number(Bn)||0)),Ce={exposure:(De.exposure??1)*(1+(P.rms*kt+P.kickFlash*kt*.6)*nt),bloomStrength:(De.bloomStrength??1)*(1+(P.high*.3+P.rms*on+P.kickFlash*_n)*nt),feedback:st((De.feedback??Te.amount??.25)+((P.bassFast||0)*Number(Te.bassZoom??.35)*.22+(P.kickFlash||0)*.12)*nt),feedbackDecay:Math.min(.999,Math.max(.5,(De.feedbackDecay??Te.decay??.92)-(P.kick||0)*Number(Te.kickDecay??.035)*nt)),feedbackZoom:Math.max(0,(De.feedbackZoom??Te.zoom??.5)+(P.bassFast||0)*Number(Te.bassZoom??.35)*nt),feedbackRotation:(De.feedbackRotation??Te.rotation??.3)+(P.midFast||0)*Number(Te.midRotation??.4)*nt,feedbackWarp:Math.max(0,(De.feedbackWarp??Te.warp??.5)+(P.highFast||0)*Number(Te.highWarp??.25)*nt)},lt=Hi(f?.type);lt&&(Ce.feedback=st(Ce.feedback+lt.amount),Ce.feedbackDecay=Math.min(.985,Ce.feedbackDecay+lt.decay),Ce.feedbackZoom=Math.max(0,Ce.feedbackZoom+lt.zoom));let Ct={...De,...Ce,...w};Number.isFinite(tt.feedbackCap)&&(Ct.feedback=Math.min(Ct.feedback??tt.feedbackCap,tt.feedbackCap)),u.render(ye||xe,c.output,{...Ct,transitionType:f?.type||"dissolve",transitionDirection:f?.direction||[1,0],transitionSeed:f?.seed||0,transitionProgress:D},ye?xe:null,D),h&&f&&f.elapsed>=f.duration&&(h.dispose(),h=null,f=null)}function $(){x||b||(b=!0,p=0,_(typeof performance<"u"?performance.now():Date.now()))}function G(){b=!1,A&&cancelAnimationFrame(A),A=0}function V(C){return tl(C)}function ie(C){let P={...C||{}};return delete P.variant,delete P.seed,P}function X(C=null){let P=d?d.getParameters():{},D=Ni(y,P.variant??0);return B({...C||g||{},effect:y,variant:D,seed:P.seed??1,params:ie(P)})}function N(C,P,D={}){if(!te(C))throw new Error(`Efecto GPU desconocido: ${C}`);if(C===y)return P&&d.setParameters(P),g=D.scene?B({...D.scene,effect:C}):X(),d;y&&d&&(E[y]=d.getParameters());let ye=V(D.transitionMs??0),xe=d,le=y,pt=F(C,{...i,...E[C]||{},...P||{}});return xe&&ye>0?(h&&h.dispose(),h=xe,f={from:le,to:C,elapsed:0,duration:ye/1e3,type:D.transitionType||"dissolve",easing:D.transitionEasing||"smooth",direction:D.transitionDirection||[1,0],seed:D.transitionSeed||0}):xe&&(xe.dispose(),f=null,h=null),d=pt,y=C,g=D.scene?B({...D.scene,effect:C}):X(),d}function O(C,P={}){let D=B(C);if(!te(D.effect))throw new Error(`La escena usa un efecto no-GPU: ${D.effect}`);let ye=Bi(D.effect,D.variant),xe={...Sn(D),variant:ye},le=V(P.transitionMs??0);if(D.effect===y&&d&&le>0){E[y]=d.getParameters();let pt=d,tt=F(D.effect,{...i,...E[D.effect]||{},...xe});return h&&h.dispose(),h=pt,f={from:y,to:D.effect,elapsed:0,duration:le/1e3,type:P.transitionType||"dissolve",easing:P.transitionEasing||"smooth",direction:P.transitionDirection||[1,0],seed:P.transitionSeed||0},d=tt,g=B({...D,effect:D.effect,variant:D.variant,seed:D.seed}),g}return N(D.effect,xe,{...P,scene:D}),g=B({...D,effect:D.effect,variant:D.variant,seed:D.seed}),g}function W(){return d?X():null}function K(C){if(!d)return[];let P=d.setParameters(C);return h&&h.setParameters(C),P.length&&(g=X()),P}function J(){return d?d.getParameters():{}}function ue(){return d?d.getSchema():{}}function Re(C){if(!c.setQuality(C))return;let P=d?d.getParameters():i;R(y,P)}function Ie(C){Object.assign(w,C||{})}function ke(){return{...c.getStats(),effect:y,particleSize:d?.particleSize||0,particleCount:d?.particleCount||0,activeParticles:d?.particleCount?Math.floor(d.particleCount*(d.params.density??1)):0,transitioning:!!f,transitionFrom:f?.from||null,transitionType:f?.type||null,transitionProgress:f?Math.round(f.elapsed/f.duration*100)/100:1,renderer:"webgl2"}}function re(){c&&(c.canvas.style.display="block",$())}function Me(){c&&(G(),h&&(h.dispose(),h=null),f=null,c.canvas.style.display="none")}function rt(C){C.preventDefault(),G(),c.contextLost=!0,c.canvas.dispatchEvent(new CustomEvent("uv:engine-context-lost"))}function et(){c.contextLost=!1;let C=y||mo,P=(D=0)=>{if(!x){c.refreshExtensions?.();try{let ye=d?d.getParameters():i;R(C,ye),c.resize(),d.onResize(c.width,c.height),$()}catch(ye){if(D<3){setTimeout(()=>P(D+1),120);return}console.error("No se pudo restaurar el contexto WebGL:",ye),window.dispatchEvent(new CustomEvent("uv:engine-restore-failed",{detail:{error:ye}}))}}};typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>P(0)):P(0)}function L(){x||(x=!0,G(),se(),d&&d.dispose(),d=null,g=null,h&&h.dispose(),h=null,u&&u.dispose(),u=null,m&&m.dispose(),m=null,c&&(c.canvas.removeEventListener("webglcontextlost",rt),c.canvas.removeEventListener("webglcontextrestored",et),c.dispose()),c=null)}c=new ta({container:e,canvas:n,quality:s,onScaleChange:(C,P)=>{u&&u.resize(C,P),d&&d.onResize(C,P),h&&h.onResize(C,P)}}),c.canvas.addEventListener("webglcontextlost",rt,!1),c.canvas.addEventListener("webglcontextrestored",et,!1);function Y(C){let P=C?.detail?.lite??Qe();Re(P?"lite":"high")}window.addEventListener("uv:lite-mode",Y);let se=()=>window.removeEventListener("uv:lite-mode",Y);try{R(o||mo,i)}catch(C){throw u&&u.dispose(),u=null,m&&m.dispose(),m=null,window.removeEventListener("uv:lite-mode",Y),c.dispose(),c=null,C}return a&&$(),{get canvas(){return c?.canvas||null},get gl(){return c?.gl||null},get renderer(){return c},get effect(){return d},get currentEffect(){return y},get currentScene(){return g?B(g):null},get transitioning(){return!!f},get running(){return b},get fpsCounter(){return l},start:$,stop:G,show:re,hide:Me,renderFrame:z,setEffect:N,setScene:O,getScene:W,setParameters:K,getParameters:J,getSchema:ue,setQuality:Re,setPostParams:Ie,getStats:ke,dispose:L}}function ho(t,e){return!(t&&e)}function fo(t){t&&(t.parentNode?t.parentNode.removeChild(t):t.remove?.())}function Yi(t={}){let e=t.source;if(!e||!e.width||!e.height)return null;let n=t.container||document.body,a=n.ownerDocument||document,o=Math.max(0,Number(t.durationMs)||0),i=t.easing||"ease-in-out",r=t.type||"dissolve",s;try{s=a.createElement("canvas")}catch{return null}s.width=e.width,s.height=e.height,s.className="uv-backend-crossfade",s.setAttribute("aria-hidden","true"),s.style.position="fixed",s.style.inset="0",s.style.width="100%",s.style.height="100%",s.style.zIndex="5",s.style.pointerEvents="none",s.style.opacity="1",s.style.transformOrigin="center",s.style.willChange="opacity, transform, clip-path",s.style.transition=`opacity ${o}ms ${i}, transform ${o}ms ${i}, clip-path ${o}ms ${i}`,r==="wipe"&&(s.style.clipPath="inset(0 0 0 0)");let l;try{l=t.contextFactory?t.contextFactory(s):s.getContext("2d")}catch{l=null}if(!l)return null;try{l.drawImage(e,0,0)}catch{return fo(s),null}n.appendChild(s);let c=t.requestFrame||(typeof requestAnimationFrame=="function"?requestAnimationFrame:f=>setTimeout(f,16)),m=t.setTimeoutFn||(typeof setTimeout=="function"?setTimeout:f=>f()),u=!1,d=!1;function h(){d||(d=!0,r==="zoom"?(s.style.transform="scale(1.08)",s.style.opacity="0"):r==="wipe"?s.style.clipPath="inset(0 0 0 100%)":s.style.opacity="0")}return{canvas:s,finish(){u||(u=!0,c(()=>c(h)),m(h,80),m(()=>fo(s),o+160))},cancel(){u||(u=!0,fo(s))}}}var Mn=null,Qi=null,Ot=null,Ee=null,He=null,Tn=null,j=null,ia=null,ht=null,Ze=null,sa={isLite:!1},Tt=!1,Xi=null,zt=null,nl=no();function po(){sa={...sa,isLite:Qe()}}function al(){ht&&(ht.style.display="none"),He&&He.stop()}function Ji(){ht&&(ht.style.display="block")}function Zi(){return document.querySelector("#generator main")||document.body}function ol(){return j?.canvas&&j.canvas.style.display!=="none"?j.canvas:ht&&ht.style.display!=="none"?ht:j?.canvas||ht}function er(t){zt&&(zt.cancel(),zt=null);let e=ol();e&&(zt=Yi({source:e,durationMs:t.transitionMs,easing:Vi(t.transitionEasing),type:t.transitionType,container:document.body}))}function ra(){zt&&(zt.finish(),zt=null)}function tr(t,e={}){if(!Ee)return{transitionMs:0};if(e.transitionMs===0)return{...e,transitionMs:0};if(e.transitionType&&Number.isFinite(Number(e.transitionMs)))return{...e};let n=te(Ee),a=te(t),o=ca(),i=B({effect:t,variant:Oe(t)}),r=Gi({from:o,to:i,audio:Ge(),lastType:Xi,sameBackend:n===a});return Xi=r.type,{...r,transitionMs:e.transitionMs==="auto"||e.transitionMs==null?r.durationMs:e.transitionMs,transitionType:e.transitionType||r.type,transitionEasing:e.transitionEasing||r.easing,transitionDirection:e.transitionDirection||r.direction,transitionSeed:e.transitionSeed??r.seed}}function go(t,e=null,n={}){if(!Zt[t]){console.warn("Efecto GPU no encontrado:",t);return}if(Mn&&al(),ia=e||ia||Zi(),j){let a=j.currentEffect===t,o=j.running;j.setEffect(t,void 0,{transitionMs:a||!o?0:n.transitionMs??1e3,transitionType:n.transitionType,transitionEasing:n.transitionEasing,transitionDirection:n.transitionDirection,transitionSeed:n.transitionSeed}),j.show(),Tn=j.fpsCounter}else{try{j=Ki({container:ia,effectName:t,quality:Qe()?"lite":"auto"})}catch(a){console.error("No se pudo iniciar el motor GPU:",a),j=null,typeof window<"u"&&typeof window.dispatchEvent=="function"&&window.dispatchEvent(new CustomEvent("uv:engine-unavailable",{detail:{effectName:t,error:a}}));return}Tn=j.fpsCounter}Ot=null,Ee=t,Ze=j?.getScene?.()||B({effect:t,variant:Oe(t)}),Tt&&j&&j.stop()}function il(t,e=null){if(typeof p5>"u"){console.warn("p5.js no est\xE1 cargado \u2014 el visualizador requiere p5");return}if(dt[t]||(console.warn("Efecto no encontrado:",t),t="tunnel"),j&&j.hide(),Ji(),po(),!Mn){Mn=new p5(n=>{n.setup=function(){let a=n.createCanvas(window.innerWidth,window.innerHeight),o=Zi();a&&a.elt&&o&&a.elt.parentNode!==o&&o.appendChild(a.elt),ht=a&&a.elt?a.elt:null;let i=nl.isMobile?1:1.5;n.pixelDensity(Math.min(window.devicePixelRatio||1,i)),n.colorMode(n.HSB,360,100,100),n.stroke(255),n.noFill()},n.windowResized=function(){n.resizeCanvas(window.innerWidth,window.innerHeight)},po(),Ee=t,Ze=B({effect:t,variant:Oe(t)}),Qi=n,Ot=dt[t](n),Tn=Zn(),He=Ri({targetFps:60,fpsCounter:Tn,onFrame:()=>{Ot&&Ot.draw&&(sa.variant=Ze?.variant,Ot.draw(sa))}}),He.start(),Tt&&He.stop(),n.draw=function(){}},e||ia||null);return}nr(t)}function la(t="tunnel",e=null){if(te(t)){go(t,e);return}il(t,e)}function nr(t,e={}){let n=te(t);if(!n&&!dt[t]){console.warn("Efecto no encontrado:",t);return}let a=tr(t,e),o=te(Ee);if(!!Ee&&ho(o,n)&&a.transitionMs>0&&er(a),n){go(t,null,a),ra();return}if(!Mn){la(t),ra();return}j&&j.hide(),Ji(),po();let r=Qi||Mn;Ee=t,Ot=dt[t](r),Ze=B({effect:t,variant:Oe(t)}),He&&!He.isRunning()&&!Tt&&He.start(),Tt&&j&&j.stop(),ra()}function bo(t,e={}){let n=B(t);if(!te(n.effect)&&!dt[n.effect])return console.warn("Efecto no encontrado:",n.effect),null;let a=tr(n.effect,e),o=te(Ee),i=te(n.effect);return i?(!!Ee&&ho(o,i)&&a.transitionMs>0&&er(a),go(n.effect,null,a),j&&j.setScene(n,a),Ee=n.effect,Ot=null,Ze=n,ra(),n):(nr(n.effect,a),Ee=n.effect,Ze=n,n)}function ca(){return Ee?te(Ee)&&j?(Ze=j.getScene(),Ze):Ze&&Ze.effect===Ee?B(Ze):B({effect:Ee,variant:Oe(Ee)}):null}function ar(t){return Tt=!!t,Tt?(j&&j.stop(),He&&He.stop()):te(Ee)&&j?j.show():He&&He.start(),Tt}function or(){return Tt}function Ft(t){return j?j.setParameters(t):[]}function nn(){return j?j.getParameters():{}}function ir(){return j?j.getSchema():{}}function ua(){return j?j.getStats():null}function vo(){return j}function rr(){return j?j.fpsCounter:Tn}var ma=null,sr=!1,da=null;function lr(t,e,n){if(yo(),!e||e.length===0){console.warn("No hay efectos disponibles para transici\xF3n");return}da=n,sr=!0;let a=0;ma=setInterval(()=>{da&&(a=(a+1)%e.length,da(e[a]))},t)}function yo(){ma&&(clearInterval(ma),ma=null),sr=!1,da=null}var xo=["1","2","3","4","5","6","7","8","9","0","-","="],rl={tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",particles:"Part\xEDculas",waves:"Olas",fractal:"Fractal",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"Fractal Glitch",waveGlitch:"Wave Glitch",sacredGeometry:"Geometr\xEDa Sagrada",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang",fluidFields:"Fluid Fields",organicStructures:"Organic Structures",mathematicalForms:"Mathematical Forms",temporalVeil:"Temporal Veil"};function mr(t,e,n,a={}){if(!t||!e)return null;let o={...rl,...a.labels||{}},i=Object.keys(e),r=Array.isArray(a.order)&&a.order.length>0?a.order.filter(y=>i.includes(y)).concat(i.filter(y=>!a.order.includes(y))):i.sort(),s=ll(),l=new Map,c=new Set(a.classicNames||[]);for(let y of r){let g=document.createElement("button");if(g.className=`thumb${c.has(y)?" is-classic":""}`,g.type="button",g.setAttribute("aria-label",o[y]||y),g.setAttribute("aria-pressed","false"),g.dataset.effectName=y,c.has(y)){let S=document.createElement("span");S.className="thumb-classic-badge",S.textContent="Cl\xE1sico",g.appendChild(S)}let b=xo[l.size];if(b){let S=document.createElement("span");S.className="thumb-key",S.textContent=b,g.appendChild(S)}let A=document.createElement("span");if(A.className="thumb-label",A.textContent=o[y]||y,g.appendChild(A),!s){let S=document.createElement("canvas");S.width=80,S.height=80,g.appendChild(S)}g.addEventListener("click",()=>n?.(y)),t.appendChild(g);let p=g.querySelector("canvas");if(l.set(y,{btn:g,preview:p}),p){let S=e[y],w=p.getContext("2d");if(w&&S)try{if(typeof S.preview=="function")S.preview(w,p.width,p.height,.6);else{let E=cr(p),M=S(E);for(let F=0;F<4;F++)M.draw()}}catch{}}let x=e[y]?.thumbnail;if(p&&x){let S=p.getContext("2d"),w=document.createElement("img");w.onload=()=>{if(!S)return;let E=p.width,M=Math.max(E/w.width,E/w.height),F=w.width*M,R=w.height*M;S.globalCompositeOperation="source-over",S.fillStyle="#04040a",S.fillRect(0,0,E,E),S.drawImage(w,(E-F)/2,(E-R)/2,F,R)},w.src=x}}let m=null,u=null,d=y=>{h(),u=y;let{preview:g}=l.get(y)||{},b=e[y];if(!g||!b||b.thumbnail)return;if(typeof b.preview=="function"){let M=g.getContext("2d"),F=0,R=_=>{if(u===y){try{b.preview(M,g.width,g.height,_/1e3)}catch{return}F=requestAnimationFrame(R)}};F=requestAnimationFrame(R),m=()=>{u=null,cancelAnimationFrame(F)};return}let A=cr(g),p=b(A),x=0,S=1e3/5,w=0,E=M=>{if(u===y){if(M-x>=S){x=M;try{p.draw()}catch{return}}w=requestAnimationFrame(E)}};w=requestAnimationFrame(E),m=()=>{u=null,cancelAnimationFrame(w)}},h=()=>{m&&m(),m=null};return{highlight:y=>{if(l.has(y)){for(let[g,{btn:b}]of l)b.setAttribute("aria-pressed",g===y?"true":"false");d(y)}},stopPreview:h,getNames:()=>r,getKey:y=>{let g=r.indexOf(y);return g>=0&&g<xo.length?xo[g]:null},destroy:()=>{h(),t.innerHTML=""}}}function cr(t){let e=t.getContext("2d"),n=t.width,a=t.height,o=()=>{},i={mode:"RGB",maxR:255,maxG:255,maxB:255},r={on:!1,r:0,g:0,b:0,a:255};return{width:n,height:a,background:(s,l)=>{let c=typeof l=="number"?l:255;e.fillStyle=`rgba(0, 0, 0, ${c/255})`,e.fillRect(0,0,n,a)},noFill:()=>{r.on=!1,e.fillStyle="transparent"},fill:(s,l,c,m)=>{r.on=!0,r.r=s,r.g=l,r.b=c,r.a=m??255,e.fillStyle=ur(i,s,l,c,r.a)},stroke:(s,l,c,m)=>{e.strokeStyle=ur(i,s,l,c,m??255)},strokeWeight:s=>{e.lineWidth=s},colorMode:(s,l,c,m)=>{i.mode=s,i.maxR=l??255,i.maxG=c??l??255,i.maxB=m??l??255},translate:(s,l)=>{e.translate(s,l)},push:()=>{e.save()},pop:()=>{e.restore()},rotate:s=>{e.rotate(s)},ellipse:(s,l,c,m)=>{e.beginPath(),e.ellipse(s,l,c/2,m/2,0,0,Math.PI*2),r.on&&e.fill(),e.stroke()},line:(s,l,c,m)=>{e.beginPath(),e.moveTo(s,l),e.lineTo(c,m),e.stroke()},point:(s,l)=>{e.fillRect(s,l,1,1)},rect:(s,l,c,m)=>{e.strokeRect(s,l,c,m),r.on&&e.fillRect(s,l,c,m)},beginShape:o,endShape:o,vertex:(s,l)=>{e.lineTo(s,l)},PI:Math.PI,TWO_PI:Math.PI*2,HALF_PI:Math.PI/2,HSB:"HSB",RGB:"RGB",DEGREES:"degrees",RADIANS:"radians",createCanvas:o}}function ur(t,e,n,a,o){let i=(r,s)=>s===255?r:r/s*255;return t.mode==="HSB"?sl(e,n,a,o):`rgba(${i(e,t.maxR)}, ${i(n,t.maxG)}, ${i(a,t.maxB)}, ${o/255})`}function sl(t,e,n,a){t=(t%360+360)%360/360,e=Math.min(1,Math.max(0,e/100));let o=Math.min(1,Math.max(0,n/100)),i=Math.floor(t*6),r=t*6-i,s=o*(1-e),l=o*(1-r*e),c=o*(1-(1-r)*e),m,u,d;switch(i%6){case 0:m=o,u=c,d=s;break;case 1:m=l,u=o,d=s;break;case 2:m=s,u=o,d=c;break;case 3:m=s,u=l,d=o;break;case 4:m=c,u=s,d=o;break;case 5:m=o,u=s,d=l;break}return`rgba(${Math.round(m*255)}, ${Math.round(u*255)}, ${Math.round(d*255)}, ${a/255})`}function ll(){try{let t=navigator.deviceMemory;if(typeof t=="number"&&t<4)return!0;let e=navigator.hardwareConcurrency;if(typeof e=="number"&&e<4)return!0;let n=navigator.connection;if(n&&n.saveData)return!0}catch{}return!1}var dr={play:["M8 5.5v13l11-6.5z"],pause:["M8 5v14","M16 5v14"],prev:["M18 6l-9 6 9 6z","M6 6v12"],next:["M6 6l9 6-9 6z","M18 6v12"],mic:["M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3z","M6 11a6 6 0 0 0 12 0","M12 17v4","M9 21h6"],camera:["M4 8h3l2-2h6l2 2h3v11H4z","M12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"],share:["M12 16V4","M7 9l5-5 5 5","M5 14v5h14v-5"],bookmark:["M6 4h12v17l-6-4-6 4z"],expand:["M4 9V4h5","M20 9V4h-5","M4 15v5h5","M20 15v5h-5"],collapse:["M9 4v5H4","M15 4v5h5","M9 20v-5H4","M15 20v-5h5"],chevron:["M8 10l4 4 4-4"],sliders:["M4 7h10","M18 7h2","M4 12h4","M12 12h8","M4 17h12","M20 17h0","M16 5v4","M10 10v4","M16 15v4"],cube:["M12 3l8 4.5v9L12 21l-8-4.5v-9z","M12 12l8-4.5","M12 12L4 7.5","M12 12v9"],wave:["M3 14c3 0 3-6 6-6s3 8 6 8 3-6 6-6"],circle:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],dice:["M5 5h14v14H5z","M9 9h.01","M15 9h.01","M12 12h.01","M9 15h.01","M15 15h.01"],reset:["M4 10a8 8 0 1 1 2 7","M4 4v6h6"],close:["M6 6l12 12","M18 6L6 18"],menu:["M4 7h16","M4 12h16","M4 17h16"],grid:["M4 4h6v6H4z","M14 4h6v6h-6z","M4 14h6v6H4z","M14 14h6v6h-6z"],info:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 11v5","M12 8h.01"],moon:["M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"],trash:["M5 7h14","M9 7V5h6v2","M7 7l1 13h8l1-13"],sparkle:["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"],external:["M14 4h6v6","M20 4l-9 9","M11 5H5v14h14v-6"]};function ve(t,e=16){let n="http://www.w3.org/2000/svg",a=document.createElementNS(n,"svg");a.setAttribute("viewBox","0 0 24 24"),a.setAttribute("width",String(e)),a.setAttribute("height",String(e)),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),a.setAttribute("aria-hidden","true"),a.classList.add("uv-icon");let o=dr[t]||dr.circle;for(let i of o){let r=document.createElementNS(n,"path");r.setAttribute("d",i),a.appendChild(r)}return a}var cl=new Set(["seed"]),fr=["Forma","Movimiento","Apariencia","Comportamiento"],ul={Forma:"cube",Movimiento:"wave",Apariencia:"circle",Comportamiento:"sliders"};function hr(t,{onChange:e=null,emptyText:n=null}={}){if(!t)return{refresh(){},destroy(){}};let a=document.createElement("div");a.className="uv-params-list",a.id="effect-params-list";let o=document.createElement("div");o.className="uv-params-actions";let i=document.createElement("button");i.type="button",i.className="uv-btn uv-btn-quiet",i.append(ve("reset",14),document.createTextNode("Reiniciar")),o.appendChild(i),t.append(a,o),t.hidden=!0;let r=null,s={};function l(){e&&e(nn())}function c(f,y,g){let b=document.createElement("div");b.className="uv-param-row";let A=document.createElement("label");A.textContent=y.label||f,A.htmlFor=`uv-param-${f}`;let p=document.createElement("input");p.type="range",p.id=`uv-param-${f}`,p.min=String(y.min??0),p.max=String(y.max??1),p.step=y.type==="int"?"1":"0.01",p.value=String(g),f==="hue"&&(p.dataset.kind="hue");let x=()=>{let w=Number(p.min)||0,E=Number(p.max)||1,M=E===w?0:(Number(p.value)-w)/(E-w)*100;p.style.setProperty("--fill",`${M}%`)};x();let S=document.createElement("span");return S.className="uv-param-value",S.textContent=y.type==="int"?String(g):Number(g).toFixed(2),p.addEventListener("input",()=>{let w=Number(p.value);Ft({[f]:w}),S.textContent=y.type==="int"?String(w):w.toFixed(2),x(),l()}),b.append(A,p,S),b}function m(f,y,g){let b=document.createElement("div");b.className="uv-param-row uv-param-toggle";let A=document.createElement("label");A.textContent=y.label||f,A.htmlFor=`uv-param-${f}`;let p=document.createElement("span");p.className="uv-switch";let x=document.createElement("input");x.type="checkbox",x.id=`uv-param-${f}`,x.checked=!!g;let S=document.createElement("span");return S.className="uv-switch-track",p.append(x,S),x.addEventListener("change",()=>{Ft({[f]:x.checked}),l()}),b.append(A,p),b}function u(f,y){let g=document.createElement("div");g.className="uv-param-row uv-param-seed";let b=document.createElement("label");b.textContent=f.label||"Seed";let A=document.createElement("span");A.className="uv-seed-value",A.textContent=String(y);let p=document.createElement("button");return p.type="button",p.className="uv-btn uv-btn-icon",p.title="Nueva seed",p.setAttribute("aria-label","Nueva seed"),p.appendChild(ve("dice",15)),p.addEventListener("click",()=>{let x=Math.floor(Math.random()*1e5);Ft({seed:x}),A.textContent=String(x),l()}),g.append(b,A,p),g}function d(f,y,g){let b=document.createElement("section");b.className="uv-param-group";let A=document.createElement("button");A.type="button",A.className="uv-param-group-head",A.setAttribute("aria-expanded","true"),A.append(ve(ul[f]||"sliders",14));let p=document.createElement("span");p.textContent=f,A.appendChild(p),A.appendChild(ve("chevron",14));let x=document.createElement("div");x.className="uv-param-group-body";for(let[S,w]of y)w.type==="boolean"?x.appendChild(m(S,w,g[S]??w.default)):cl.has(S)?x.appendChild(u(w,g[S]??w.default)):x.appendChild(c(S,w,g[S]??w.default));return A.addEventListener("click",()=>{let S=A.getAttribute("aria-expanded")!=="false";A.setAttribute("aria-expanded",String(!S)),x.hidden=S}),b.append(A,x),b}function h(){a.innerHTML="",s=ir();let f=nn(),y=Object.entries(s);if(o.hidden=y.length===0,y.length===0){let A=document.createElement("p");A.className="uv-params-empty",A.textContent=n||"Este efecto no expone par\xE1metros en vivo.",a.appendChild(A);return}let g=new Map;for(let[A,p]of y){let x=p.group||"Par\xE1metros";g.has(x)||g.set(x,[]),g.get(x).push([A,p])}let b=[...g.keys()].sort((A,p)=>{let x=fr.indexOf(A),S=fr.indexOf(p);return(x<0?99:x)-(S<0?99:S)});for(let A of b)a.appendChild(d(A,g.get(A),f))}return i.addEventListener("click",()=>{if(!r)return;let f={};for(let[y,g]of Object.entries(s))f[y]=g.default;Ft(f),h(),l()}),{refresh(f){if(r=f,!f||!te(f)){t.hidden=!0,a.innerHTML="",s={};return}t.hidden=!1,h()},getEffectName(){return r},destroy(){t.hidden=!0,a.innerHTML=""}}}var ml=[{label:"Kick",path:"kick.depth",min:0,max:1.5,step:.01,digits:2},{label:"Retumbe",path:"kick.decaySec",min:.4,max:2.5,step:.05,digits:2},{label:"Sensibilidad",path:"kick.sensitivity",min:.2,max:3,step:.05,digits:2},{label:"Torsi\xF3n",path:"midFlow.twist",min:0,max:.6,step:.01,digits:2},{label:"Shimmer",path:"highShimmer.porosity",min:0,max:1.5,step:.01,digits:2},{label:"Volumen",path:"volume.exposure",min:0,max:.8,step:.01,digits:2},{label:"Din\xE1mica",path:"dynamics.autoGain",min:0,max:1,step:.01,digits:2}];function dl(t,e){return e.split(".").reduce((n,a)=>n==null?n:n[a],t)}function pr(t){if(!t)return{refresh(){}};let e=document.createElement("section");e.className="uv-audio-panel";let n=document.createElement("div");n.className="uv-audio-head",n.append(ve("wave",14));let a=document.createElement("span");a.textContent="Audio reactivo",n.appendChild(a);let o=document.createElement("button");o.type="button",o.className="uv-btn uv-btn-icon",o.title="Reiniciar audio",o.setAttribute("aria-label","Reiniciar audio"),o.appendChild(ve("reset",14)),o.addEventListener("click",()=>{Do(),p()}),n.appendChild(o),e.appendChild(n);let i=document.createElement("div");i.className="uv-audio-body",e.appendChild(i);function r(w,E,M,F){let R=document.createElement("div");R.className="uv-param-row uv-audio-row";let _=document.createElement("label");_.textContent=w;let z=document.createElement("select");z.className="uv-select";for(let[$,G]of E){let V=document.createElement("option");V.value=$,V.textContent=G,$===M&&(V.selected=!0),z.appendChild(V)}return z.addEventListener("change",()=>F(z.value)),R.append(_,z),i.appendChild(R),z}function s(w,E){let M=document.createElement("div");M.className="uv-param-row";let F=document.createElement("label");F.textContent=w.label;let R=document.createElement("input");R.type="range",R.min=String(w.min),R.max=String(w.max),R.step=String(w.step),R.value=String(E);let _=document.createElement("span");_.className="uv-param-value",_.textContent=Number(E).toFixed(w.digits);let z=()=>{let $=(Number(R.value)-w.min)/(w.max-w.min)*100;R.style.setProperty("--fill",`${$}%`)};z(),R.addEventListener("input",()=>{let $=Number(R.value);$t(w.path,$),_.textContent=$.toFixed(w.digits),z()}),M.append(F,R,_),i.appendChild(M)}let l=document.createElement("div");l.className="uv-param-row uv-audio-row";let c=document.createElement("label");c.textContent="BPM";let m=document.createElement("span");m.className="uv-bpm-wrap";let u=document.createElement("input");u.type="number",u.min="60",u.max="200",u.step="1",u.className="uv-number";let d=document.createElement("button");d.type="button",d.className="uv-btn uv-btn-quiet",d.textContent="Auto",m.append(u,d),l.append(c,m),i.appendChild(l);function h(){let w=Q().sync?.bpm,E=typeof w!="number";u.value=String(E?Q().sync?.fallbackBpm??128:w),u.disabled=E,d.textContent=E?"Auto":"Manual",d.classList.toggle("is-on",E),d.setAttribute("aria-pressed",String(E)),d.title=E?"BPM autom\xE1tico \xB7 click para fijar manual":"BPM manual \xB7 click para volver a autom\xE1tico"}u.addEventListener("change",()=>{let w=Math.max(60,Math.min(200,Number(u.value)||128));$t("sync.bpm",w),h()}),d.addEventListener("click",()=>{if(typeof Q().sync?.bpm=="number")$t("sync.bpm","auto");else{let E=Ge().bpm||Q().sync?.fallbackBpm||128;$t("sync.bpm",Math.round(E))}h()});let f=document.createElement("div");f.className="uv-audio-status";let y=document.createElement("span");y.className="uv-audio-status-text";let g=document.createElement("span");g.className="uv-phase-track";let b=document.createElement("span");b.className="uv-phase-fill",g.appendChild(b);let A=document.createElement("span");A.className="uv-kick-dot",f.append(A,y,g),e.appendChild(f);function p(){i.replaceChildren(),h();let w=Q().sync?.mode||"grid";r("Sincron\xEDa",[["grid","Grilla 4/4"],["kick","Kick real"],["off","Off"]],w,E=>$t("sync.mode",E)),i.appendChild(l);for(let E of ml)s(E,Number(dl(Q(),E.path)??E.min));h()}t.appendChild(e),p();let x=0;function S(){let w=performance.now();if(w-x<120)return;x=w;let E=Ge(),M=E.syncMode==="grid"?"4/4":E.syncMode==="kick"?"kick":"off",F=E.bpm?Math.round(E.bpm):"\u2014",R=Math.round((E.tempoConfidence||0)*100);y.textContent=`${M} \xB7 ${F} BPM \xB7 ${R}%`,b.style.width=`${Math.max(0,Math.min(1,E.beatPhase||0))*100}%`,A.style.transform=`scale(${1+Math.min(1.4,E.kick||0)*.9})`,A.classList.toggle("is-hit",(E.kick||0)>.35)}return{refresh:S,rebuild:p}}var Fn=42;function gr(t){if(!t)return{start(){},stop(){}};let e=156,n=34,a=Math.min(window.devicePixelRatio||1,2);t.width=Math.round(e*a),t.height=Math.round(n*a),t.style.width=`${e}px`,t.style.height=`${n}px`;let o=t.getContext("2d");if(!o)return{start(){},stop(){}};o.scale(a,a);let i=new Float32Array(Fn),r=0,s=!1,l=0;function c(u){return u<.3?"187, 140, 255":u<.68?"137, 176, 255":"226, 221, 242"}function m(u){if(!s||(r=requestAnimationFrame(m),u-l<24))return;l=u;let d=Uo(),h=Ge(),f=!!d&&h.enabled,y=e,g=n;o.clearRect(0,0,y,g);let b=1.4,A=(y-b*(Fn-1))/Fn,p=g-1;for(let M=0;M<Fn;M++){let F=M/(Fn-1),R=Math.pow(F,1.9),_=d?Math.min(d.length-1,Math.floor(R*d.length*.58)+1):0,z=d?d[_]/255:0;f&&(z=Math.pow(z,.78)),i[M]=Math.max(z,i[M]*.9);let $=Math.max(f?1.2:.8,z*(g-4)),G=M*(A+b),V=c(F);if(o.fillStyle=`rgba(${V}, ${f?.78:.22})`,o.fillRect(G,p-$,A,$),f&&i[M]>.04){let ie=p-i[M]*(g-4);o.fillStyle=`rgba(${V}, 0.95)`,o.fillRect(G,Math.max(0,ie-1),A,1)}}let x=g-4,S=["187, 140, 255","137, 176, 255","226, 221, 242"],w=[h.bass,h.mid,h.high],E=y/3;for(let M=0;M<3;M++){o.fillStyle="rgba(255, 255, 255, 0.08)",o.fillRect(M*E,x,E-2,2);let F=f?Math.min(1,w[M]/1.2):0;o.fillStyle=`rgba(${S[M]}, ${f?.95:.2})`,o.fillRect(M*E,x,Math.max(0,(E-2)*F),2)}}return{start(){s||(s=!0,l=0,r=requestAnimationFrame(m))},stop(){s=!1,r&&cancelAnimationFrame(r),r=0},destroy(){this.stop(),o.clearRect(0,0,e,n)}}}var Ao="umbral-vision:presets",fl="umbral-vision:presets:backup",Ut={data:[],warned:!1};function br(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function hl(t){if(!t||typeof t!="object")return null;let e=t.state&&typeof t.state=="object"?t.state:{},n;try{n=e.scene?Mt(e.scene):En(e,{id:t.id,name:t.name,createdAt:t.createdAt})}catch{return null}let a=t.id||n.id,o=B({...n,id:a,name:t.name||n.name,createdAt:t.createdAt||n.createdAt,updatedAt:n.updatedAt||t.createdAt||new Date().toISOString()});return{...t,id:a,name:t.name||o.name,createdAt:t.createdAt||o.createdAt,state:{...e,effect:e.effect||o.effect,interval:e.interval??null,audioEnabled:!!e.audioEnabled,params:e.params===void 0?null:e.params,scene:o}}}function wo(){return[...an()].sort((e,n)=>String(n.createdAt).localeCompare(String(e.createdAt)))}function Eo(t,e){if(!t||!e)return null;let n=String(t).trim();if(!n)return null;let a=an(),o=e.presetId||br(),i=e.scene?Mt(e.scene):En(e,{id:o,name:n}),r=B({...i,id:o,name:n,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}),s={id:o,name:n,state:{effect:e.effect||r.effect,interval:e.interval??null,audioEnabled:!!e.audioEnabled,params:e.params===void 0?null:e.params,scene:r},createdAt:r.createdAt},l=a.findIndex(c=>c.id===o);return l>=0?a[l]=s:a.push(s),kn(a),s}function fa(t,e,n={}){return e?Eo(t,{effect:e.effect,interval:n.interval??null,audioEnabled:!!n.audioEnabled,params:Sn(e),scene:e,presetId:e.id}):null}function vr(t="manual"){try{let e=localStorage.getItem(Ao);if(!e)return 0;let n=JSON.parse(e);return!Array.isArray(n)||n.length===0?0:(localStorage.setItem(fl,JSON.stringify({at:new Date().toISOString(),reason:t,presets:n})),n.length)}catch{return 0}}function yr(t){if(typeof t!="function")return 0;let e=an(),n=e.filter(t),a=e.length-n.length;return a>0&&kn(n),a}function xr(t,{replace:e=!1}={}){let n=e?[]:an(),a=0;return(t||[]).forEach((o,i)=>{if(!o)return;let r=B(o),s=r.id||br(),l={id:s,name:r.name||`Nocturne ${i+1}`,state:{effect:r.effect,interval:null,audioEnabled:!1,params:Sn(r),scene:B({...r,id:s})},createdAt:new Date(Date.now()-i*1e3).toISOString()},c=n.findIndex(m=>m.id===s);c>=0?n[c]=l:n.push(l),a++}),a>0&&kn(n),{added:a,total:n.length}}function Ar(t){let e=an(),n=e.findIndex(a=>a.id===t);return n<0?!1:(e.splice(n,1),kn(e),!0)}function Rn(){return an().map(t=>t.state?.scene).filter(Boolean)}function an(){let t=[];try{let n=localStorage.getItem(Ao);if(n){let a=JSON.parse(n);Array.isArray(a)&&(t=a)}}catch{return Ut.data.slice()}let e=t.map(hl).filter(Boolean);try{let n=JSON.stringify(t),a=JSON.stringify(e);t.length&&n!==a&&kn(e)}catch{}return Ut.data=e.slice(),e}function kn(t){try{localStorage.setItem(Ao,JSON.stringify(t)),Ut.data=t.slice(),Ut.warned=!1}catch{Ut.data=t.slice(),Ut.warned||(Ut.warned=!0,typeof window<"u"&&window.dispatchEvent(new CustomEvent("uv:toast",{detail:{text:"Los presets no persistir\xE1n al cerrar esta ventana",duration:3500}})))}}var wr="umbral-vision-pack",Er=1;function Sr(t,{name:e="Umbral Vision",includeThumbnails:n=!1}={}){let a=(t||[]).map(o=>{let i=B(o),r={id:i.id,scene:i};return n&&o.thumbnail&&(r.thumbnail=o.thumbnail),r});return{format:wr,version:Er,name:String(e||"Umbral Vision"),createdAt:new Date().toISOString(),count:a.length,scenes:a}}function Mr(t){return JSON.stringify(t,null,2)}function pl(t){let e=typeof t=="string"?JSON.parse(t):t;if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Pack inv\xE1lido: se esperaba un objeto");if(e.format!==wr)throw new Error(`Pack inv\xE1lido: formato "${e.format||"desconocido"}"`);if(Number(e.version)>Er)throw new Error(`Pack con versi\xF3n ${e.version} no soportada`);if(!Array.isArray(e.scenes))throw new Error("Pack inv\xE1lido: falta la lista de escenas");return e}function Tr(t,e=[]){let n=pl(t),a=new Set(e.map(String)),o=[],i=[],r=[];for(let s of n.scenes)try{let l=s&&s.scene?s.scene:s,c=Mt(l),m=c.id||St("imp");if(a.has(String(m))){i.push(m);continue}let u=B({...c,id:m,thumbnail:void 0});o.push(u),a.add(String(m))}catch(l){r.push({item:s,error:l.message})}return{pack:{name:n.name,version:n.version},added:o.length,skipped:i.length,failed:r.length,scenes:o,skippedIds:i,errors:r}}var So=[{name:"abyss",hue:.56,saturation:.9},{name:"ember",hue:.05,saturation:.95},{name:"acid",hue:.22,saturation:.85},{name:"ultraviolet",hue:.78,saturation:.95},{name:"ice",hue:.48,saturation:.7},{name:"blood",hue:.98,saturation:.9},{name:"sand",hue:.11,saturation:.65}],Mo=Object.freeze({fluidFields:{variants:["membrane","torus","ribbon","smoke","swarm","vortex"],params:{density:{min:.55,max:1,default:.9,sigma:.09},speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.35,max:1.1,default:.62,sigma:.14},complexity:{min:.3,max:1,default:.62,sigma:.13},turbulence:{min:.2,max:1.2,default:.55,sigma:.16},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.45,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.68,sigma:.22},particleSize:{min:.7,max:1.8,default:1,sigma:.18},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.98,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},organicStructures:{variants:["knot","cell","coral","biomech","bioweb"],params:{speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.08,max:.6,default:.26,sigma:.09},frequency:{min:.6,max:3,default:1.35,sigma:.35},twist:{min:0,max:1,default:.2,sigma:.2},hue:{min:0,max:1,default:.53,sigma:.16},saturation:{min:.45,max:1,default:.95,sigma:.08},glow:{min:.4,max:2,default:.95,sigma:.24},opacity:{min:.35,max:1,default:.85,sigma:.12},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.95,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08},scale:{min:2.5,max:10,default:6.5,sigma:1.6},warp:{min:0,max:1,default:.35,sigma:.16},filament:{min:0,max:1,default:.65,sigma:.18}}},mathematicalForms:{variants:["mandelbulb"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},power:{min:4,max:11,default:7.6,sigma:1.1},warp:{min:0,max:1.2,default:.35,sigma:.2},detail:{min:.25,max:.9,default:.55,sigma:.14},hue:{min:0,max:1,default:.58,sigma:.16},saturation:{min:.4,max:1,default:.85,sigma:.1},glow:{min:.4,max:2,default:.95,sigma:.24},bloom:{min:.2,max:1.6,default:.58,sigma:.2},exposure:{min:.55,max:1.4,default:.88,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},temporalSystems:{variants:["veil","echo","smear","tunnel","datamosh"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},decay:{min:.82,max:.985,default:.93,sigma:.025},zoom:{min:.2,max:.9,default:.55,sigma:.14},rotation:{min:-.8,max:.8,default:.45,sigma:.2},warp:{min:.1,max:1.2,default:.55,sigma:.18},density:{min:.1,max:.9,default:.3,sigma:.12},hue:{min:0,max:1,default:.62,sigma:.16},saturation:{min:.4,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.85,sigma:.22},bloom:{min:.25,max:1.8,default:.7,sigma:.2},exposure:{min:.6,max:1.5,default:.95,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},kineticGeometry:{variants:["tunnel","spiral","mandala","sacred","flower","lineLattice","burst","arcs"],params:{pattern:{min:0,max:2,default:1,sigma:.7},layers:{min:1,max:6,default:4,sigma:1.1},points:{min:4,max:32,default:6,sigma:3.5},density:{min:.35,max:1,default:.92,sigma:.12},speed:{min:.3,max:2,default:1,sigma:.22},complexity:{min:0,max:1,default:.55,sigma:.18},lineWidth:{min:.4,max:2.4,default:1.45,sigma:.3},spread:{min:0,max:1.5,default:.6,sigma:.2},twist:{min:0,max:2,default:.8,sigma:.25},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.2,max:1,default:.55,sigma:.16},glow:{min:.4,max:2.4,default:1.25,sigma:.3},bloom:{min:.3,max:1.8,default:.92,sigma:.24},exposure:{min:.6,max:1.5,default:1,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},fractalGrowth:{variants:["tree","glitch","coral","tendril","lightning"],params:{branches:{min:3,max:8,default:6,sigma:1.4},depth:{min:4,max:8,default:7,sigma:1.2},spread:{min:.3,max:1.4,default:.8,sigma:.2},complexity:{min:.2,max:1,default:.7,sigma:.16},speed:{min:.4,max:2,default:1,sigma:.2},lineWidth:{min:.5,max:2.2,default:1,sigma:.28},hue:{min:0,max:1,default:.72,sigma:.14},saturation:{min:.25,max:1,default:.65,sigma:.14},glow:{min:.5,max:2.4,default:1.2,sigma:.3},bloom:{min:.3,max:1.8,default:.9,sigma:.24},exposure:{min:.6,max:1.5,default:1,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}}}),gl={bloom:{min:.25,max:1.8,default:.8,sigma:.2},exposure:{min:.65,max:1.4,default:.98,sigma:.14},vignette:{min:.25,max:.8,default:.55,sigma:.1},grain:{min:.008,max:.06,default:.028,sigma:.01},aberration:{min:.002,max:.035,default:.014,sigma:.006},feedback:{min:.08,max:.55,default:.25,sigma:.08},feedbackDecay:{min:.86,max:.975,default:.92,sigma:.02}};function Vt(t,e,n){return Math.min(n,Math.max(e,t))}function Fr(t){let e=0,n=0;for(;e===0;)e=t();for(;n===0;)n=t();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*n)}function Rr(t,e,n=null){let a=Number.isFinite(n)?n:e.default;return t()<.3?e.min+t()*(e.max-e.min):Vt(a+Fr(t)*e.sigma,e.min,e.max)}function bl(t){let e=So[Math.floor(t()*So.length)]||So[0];return{mode:"named",name:e.name,hue:Vt(e.hue+(t()-.5)*.12,0,1),saturation:Vt(e.saturation+(t()-.5)*.18,.25,1)}}function vl(t){let e={};for(let[n,a]of Object.entries(gl))e[n]=Rr(t,a);return e}function To(t){if(!t)return[];let e=en[t.id]?.variants;return Object.entries(t.variants).filter(([n,a])=>a.implemented!==!1&&(!e||!!e[n])).map(([n])=>n)}function yl(t,e){if(e)return tn(e);let a=aa({includeClassics:!1}).filter(o=>!!en[o.id]).filter(o=>To(o).length>0);return a[Math.floor(t()*a.length)]||a[0]||null}function ha(t={}){let e=Number.isFinite(t.seed)?t.seed>>>0:Et(),n=t.rng||Be(e),a=yl(n,t.familyId);if(!a)throw new Error("No hay familias disponibles para samplear");let o=To(a),i=t.variantId&&a.variants[t.variantId]?t.variantId:o[Math.floor(n()*o.length)]||a.defaultVariant,r=wn(a.id,i),s=Mo[a.id]||{params:{}},l={};for(let[m,u]of Object.entries(s.params||{}))l[m]=Rr(n,u);let c=B({id:St("gen"),name:t.name||"",origin:"generated",effect:r.effect,variant:i,seed:e,params:l,palette:bl(n),post:vl(n),drift:{enabled:!0,rates:{hue:.004+n()*.02,warp:.004+n()*.025}},tags:[a.id,i]});return pa(c)}function pa(t){let e=B(t),n=kr(e),a=Mo[n]||{params:{}},o={...e.params};for(let[i,r]of Object.entries(a.params||{}))Number.isFinite(Number(o[i]))?o[i]=Vt(Number(o[i]),r.min,r.max):o[i]=r.default;return Number.isFinite(o.saturation)&&o.saturation<.2&&(o.saturation=.35),Number.isFinite(o.exposure)&&Number.isFinite(o.bloom)&&o.exposure*(1+o.bloom)<.55&&(o.exposure=Math.max(.7,o.exposure),o.bloom=Math.max(.35,o.bloom)),B({...e,params:o})}function kr(t){return wt(t)||t.tags?.[0]||null}function ga(t,e={}){let n=B(t),a=Number.isFinite(e.seed)?e.seed>>>0:Et(),o=e.rng||Be(a),i=kr(n),r=tn(i),s=Mo[i]||{params:{}},l=Math.max(.05,Math.min(1,Number(e.strength??.35))),c=Object.keys(s.params||{}),m=Array.isArray(e.genes)&&e.genes.length?e.genes.filter(g=>c.includes(g)):[],u=m.length?m:c.filter(()=>o()<.35).slice(0,3),d={...n.params};for(let g of u){let b=s.params[g],A=Number.isFinite(Number(d[g]))?Number(d[g]):b.default;d[g]=Vt(A+Fr(o)*b.sigma*l,b.min,b.max)}let h=n.variant;if(e.allowVariantChange&&r){let g=To(r).filter(b=>b!==n.variant);g.length&&o()<.25&&(h=g[Math.floor(o()*g.length)])}let f=r?wn(r.id,h):null,y={...n.palette,hue:Vt(n.palette.hue+(o()-.5)*.08,0,1),saturation:Vt(n.palette.saturation+(o()-.5)*.1,.25,1)};return pa(B({...n,id:St("mut"),name:e.name||"",origin:"mutated",parentId:n.id,effect:f?f.effect:n.effect,variant:h,seed:a,params:d,palette:y,tags:[i,h].filter(Boolean)}))}var Cn=Object.freeze(["curated","generative","hybrid"]);function Cr(t){return Cn.includes(t)}function xl({bpm:t,beatPhase:e,beatsPerBar:n=4,phraseBars:a=1}={}){let o=Number(t);if(!Number.isFinite(o)||o<=0)return null;let i=Number.isFinite(Number(e))?Math.min(.999,Math.max(0,Number(e))):0,r=60/o,s=Math.max(1,Number(n)||4)*Math.max(1,Number(a)||1);return(1-i+(s-1))*r}function Pr(t,e=()=>1,n=Math.random){if(!t||t.length===0)return null;let a=0,o=t.map(r=>{let s=Math.max(0,Number(e(r))||0);return a+=s,s});if(a<=0)return t[Math.floor(n()*t.length)];let i=n()*a;for(let r=0;r<t.length;r++)if(i-=o[r],i<=0)return t[r];return t[t.length-1]}function Fo(t){return t?.id||null}function Lr(t={}){let e=t.rng||Be(Et()),n={sampleScene:t.sampler?.sampleScene||ha,mutateScene:t.sampler?.mutateScene||ga},a=Cr(t.mode)?t.mode:"hybrid",o=(t.scenes||[]).map(f=>B(f)),i=Math.max(0,Number(t.noRepeatWindow??10)),r={curated:Math.max(0,Number(t.weights?.curated??.3)),generated:Math.max(0,Number(t.weights?.generated??.7))},s=[],l=null;function c(f){let y=Fo(f);for(s.push(y);s.length>i;)s.shift()}function m(){let f=new Set(s),y=o.filter(g=>!f.has(Fo(g)));return y.length?y:o}function u(){let f=m();return Pr(f,y=>y.favorite?2.5:1,e)}function d(){let f=m(),y=f.length&&e()<.45?Pr(f,g=>g.favorite?2.5:1,e):l;return y&&e()<.65?n.mutateScene(y,{seed:Et()+Math.floor(e()*1e5)>>>0,allowVariantChange:!0}):n.sampleScene({seed:Et()+Math.floor(e()*1e5)>>>0})}function h(){let f=null;if(a==="curated"?f=u():a==="generative"?f=d():f=o.length>0&&e()<r.curated/Math.max(1e-4,r.curated+r.generated)?u():d(),!f){if(a==="curated")return null;f=n.sampleScene({seed:Et()+Math.floor(e()*1e5)>>>0})}return f=B(f),c(f),l=f,f}return{get mode(){return a},setMode(f){return Cr(f)&&(a=f),a},get scenes(){return o.slice()},setScenes(f){o=(f||[]).map(y=>B(y))},addScene(f){o.push(B(f))},get noRepeatWindow(){return i},setNoRepeatWindow(f){for(i=Math.max(0,Number(f)||0);s.length>i;)s.shift()},get weights(){return{...r}},setWeights(f){r={curated:Math.max(0,Number(f?.curated??r.curated)),generated:Math.max(0,Number(f?.generated??r.generated))}},get history(){return s.slice()},get last(){return l},next:h,nextDelay(f=null){return f?xl({bpm:f.bpm,beatPhase:f.beatPhase,beatsPerBar:4,phraseBars:1}):null},getState(){return{mode:a,scenes:o.length,noRepeatWindow:i,weights:{...r},history:s.slice(),lastId:Fo(l)}}}}function _r({playlist:t,onScene:e,intervalMs:n=1e4,getAudio:a=()=>null,setTimeoutFn:o=typeof setTimeout=="function"?setTimeout:null,clearTimeoutFn:i=typeof clearTimeout=="function"?clearTimeout:null}={}){if(!t||typeof e!="function")throw new Error("createSceneScheduler requiere playlist y onScene");let r=0,s=!1,l=Math.max(0,Number(n)||0);function c(u){!s||!o||(r=o(()=>{if(!s)return;let d=t.next();d&&e(d),m()},Math.max(0,u)))}function m(){if(!s)return;let u=a(),d=u?t.nextDelay(u):null,h=d!=null?d*1e3:l;c(h)}return{start(){s||(s=!0,m())},stop(){s=!1,r&&i&&i(r),r=0},setIntervalMs(u){l=Math.max(0,Number(u)||0),s&&(r&&i&&i(r),m())},get intervalMs(){return l},get running(){return s},tickNow(){let u=t.next();return u&&e(u),u}}}var ko=Object.freeze(["natural","nocturne"]),Br=Object.freeze({natural:"Natural",nocturne:"Nocturne"}),Ro=Object.freeze({natural:Object.freeze({id:"natural",palette:{mode:"procedural"},post:Object.freeze({duotone:0,bloom:ge.bloom,grain:ge.grain,vignette:ge.vignette,aberration:ge.aberration,feedback:ge.feedback,feedbackDecay:ge.feedbackDecay})}),nocturne:Object.freeze({id:"nocturne",palette:{mode:"nocturne"},post:Object.freeze({duotone:1,duotoneShadow:[.01,.008,.02],duotoneMid:[.4,.34,.58],duotoneHighlight:[.98,.97,1],bloom:.92,grain:.04,vignette:.66,aberration:.012,feedback:.2,feedbackDecay:.9})})});function Al(t){return Object.prototype.hasOwnProperty.call(Ro,t)?Ro[t]:Ro.natural}function wl(t){return ko.includes(t)}function ba(t,e){let n=B(t),a=Al(e);return a.id==="natural"?B({...n,palette:{...n.palette,mode:"procedural"},post:{...ge}}):B({...n,palette:{...n.palette,mode:a.id},post:{...n.post,...a.post}})}function va(t){let e=t?.palette?.mode;return wl(e)?e:"natural"}var El={curated:"Curado",generative:"Generativo",hybrid:"H\xEDbrido"};function q(t,e,n){let a=document.createElement(t);return e&&(a.className=e),n!=null&&(a.textContent=n),a}function Nr(t,e={}){if(!t)return{refresh(){},destroy(){},setMode(){},get elements(){return{}}};let n=e.isFamilyAvailable||(()=>!0),a=e.catalog||ft,o=Array.isArray(e.families)?e.families:aa({includeClassics:!0}),i=()=>{let N=o.find(O=>n(O));return N?N.id:"fluidFields"};t.classList.add("uv-scene-controls"),t.replaceChildren();let r=q("div","uv-scene-head");r.append(ve("grid",14)),r.append(q("span",null,"Escena"));let s=q("span","uv-badge uv-badge-classic","Cl\xE1sico");s.hidden=!0,r.append(s),t.append(r);let l=q("label","uv-scene-row");l.append(q("span",null,"Modo"));let c=q("select","uv-select");c.id="uv-playback-mode";for(let N of Cn){let O=q("option",null,El[N]||N);O.value=N,c.append(O)}l.append(c),t.append(l);let m=q("label","uv-scene-row");m.append(q("span",null,"Familia"));let u=q("select","uv-select");u.id="uv-family-select";for(let N of o){let O=n(N),W=q("option",null,O?N.label:`${N.label} (requiere WebGL 2)`);W.value=N.id,W.disabled=!O,u.append(W)}m.append(u),t.append(m);let d=q("label","uv-scene-row");d.append(q("span",null,"Variante"));let h=q("select","uv-select");h.id="uv-variant-select",d.append(h),t.append(d);let f=q("label","uv-scene-row");f.append(q("span",null,"Transici\xF3n"));let y=q("select","uv-select");y.id="uv-transition-type";let g=q("option",null,"Auto");g.value="auto",y.append(g);for(let N of Di){let O=q("option",null,Oi[N]||N);O.value=N,y.append(O)}f.append(y),t.append(f);let b=q("label","uv-scene-row");b.append(q("span",null,"Estilo"));let A=q("select","uv-select");A.id="uv-style-select";for(let N of ko){let O=q("option",null,Br[N]||N);O.value=N,A.append(O)}b.append(A),t.append(b);let p=q("div","uv-scene-actions"),x=q("button","uv-btn","Generar");x.type="button",x.id="uv-generate";let S=q("button","uv-btn","Mutar");S.type="button",S.id="uv-mutate";let w=q("button","uv-btn uv-btn-quiet","Guardar escena");w.type="button",w.id="uv-save-scene",p.append(x,S,w),t.append(p);let E=q("p","uv-scene-status","");E.id="uv-scene-status",t.append(E);let M=q("div","uv-scene-history-head");M.append(q("span",null,"Historial"));let F=q("span","uv-scene-history-count","0");M.append(F),t.append(M);let R=q("div","uv-scene-history");R.id="uv-scene-history",t.append(R);let _={},z=-1;function $(N){let O=a[N];return O?Object.entries(O.variants).map(([W,K])=>({id:W,...K})):[]}function G(N,O){h.replaceChildren();for(let K of $(N)){let J=q("option",null,K.implemented===!1?`${K.label} (pr\xF3x.)`:K.label);J.value=K.id,K.implemented===!1&&(J.disabled=!0),h.append(J)}let W=a[N]?.defaultVariant;h.value=$(N).some(K=>K.id===O)?O:W}function V(){let N=u.value,O=h.value,W=a[N],K=W?.variants?.[O];return{familyId:N,variantId:O,effect:K?.effect||W?.effect||""}}function ie(N){let O=Array.isArray(N)?N:[];if(O.length===z&&O.length>0,z=O.length,F.textContent=String(O.length),R.replaceChildren(),!O.length){R.append(q("p","uv-scene-empty","Todav\xEDa no hay escenas en el historial."));return}for(let W of O.slice(0,12)){let K=q("div","uv-scene-history-row"),J=q("button","uv-scene-history-open");J.type="button",J.dataset.sceneId=W.id;let ue=W.scene||{},Re=q("span","uv-scene-history-thumb");if(W.thumbnail){let Me=document.createElement("img");Me.src=W.thumbnail,Me.alt="",Me.loading="lazy",Re.append(Me)}let Ie=q("span","uv-scene-history-copy");Ie.append(q("b",null,ue.name||`${ue.effect||"escena"} \xB7 ${ue.variant||"\u2014"}`));let ke=ue.origin==="generated"?"generada":ue.origin==="mutated"?"mutada":ue.origin==="curated"?"curada":"guardada";Ie.append(q("span",null,`${ke} \xB7 ${new Date(W.at||Date.now()).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})}`)),J.append(Re,Ie),J.addEventListener("click",()=>e.onHistorySelect?.(W.id));let re=q("button","uv-btn uv-btn-icon","");re.type="button",re.title="Promover a preset",re.setAttribute("aria-label","Promover a preset"),re.append(ve("bookmark",14)),re.addEventListener("click",()=>e.onHistorySave?.(W.id)),K.append(J,re),R.append(K)}}function X(N={}){_=N||{};let O=_.scene||null;_.mode&&Cn.includes(_.mode)&&(c.value=_.mode),y.value=_.transitionType||"auto",A.value=_.styleId||"natural";let W=_.familyId||(O?wt(O):null)||u.value||"fluidFields";(!a[W]||!n(a[W]))&&(W=i()),a[W]&&(u.value=W),G(W,_.variantId||O?.variant||a[W]?.defaultVariant);let K=W==="classics";s.hidden=!K,E.textContent=O?`${O.effect} \xB7 ${O.variant} \xB7 seed ${O.seed}`:"Sin escena activa",_.history&&ie(_.history)}return c.addEventListener("change",()=>e.onModeChange?.(c.value)),u.addEventListener("change",()=>{G(u.value,a[u.value]?.defaultVariant),s.hidden=u.value!=="classics",e.onSelect?.(V())}),h.addEventListener("change",()=>e.onSelect?.(V())),y.addEventListener("change",()=>e.onTransitionChange?.(y.value)),A.addEventListener("change",()=>e.onStyleChange?.(A.value)),x.addEventListener("click",()=>e.onGenerate?.()),S.addEventListener("click",()=>e.onMutate?.()),w.addEventListener("click",()=>e.onSave?.()),X(e.getState?.()||{}),{refresh:X,setMode(N){Cn.includes(N)&&(c.value=N)},renderHistory:ie,getSelection:V,get elements(){return{root:t,modeSelect:c,familySelect:u,variantSelect:h,transitionSelect:y,styleSelect:A,generateBtn:x,mutateBtn:S,saveBtn:w,status:E,historyList:R,classicBadge:s}},destroy(){t.replaceChildren(),t.classList.remove("uv-scene-controls")}}}var Sl="umbral-vision:scene-history";function Ml(t){try{if(typeof localStorage>"u")return[];let e=localStorage.getItem(t);if(!e)return[];let n=JSON.parse(e);return Array.isArray(n)?n:[]}catch{return[]}}function Tl(t,e){try{return typeof localStorage>"u"?!1:(localStorage.setItem(t,JSON.stringify(e)),!0)}catch{return!1}}function Ir(t={}){let e=Math.max(1,Number(t.limit??30)),n=t.storageKey||Sl,a=t.persist!==!1,o=t.thumbnailStore||null,i=[];a&&(i=Ml(n).map(x=>{try{let S=Mt(x.scene||x);return{id:x.id||S.id,scene:S,at:x.at||Date.now(),hasThumbnail:!!x.hasThumbnail}}catch{return null}}).filter(Boolean).slice(0,e));function r(){a&&Tl(n,i.map(p=>({id:p.id,scene:p.scene,at:p.at,hasThumbnail:!!p.hasThumbnail})))}function s(){i.length>e&&(i=i.slice(0,e))}function l({withThumbnails:p=!1}={}){return i.map(x=>({id:x.id,scene:B(x.scene),at:x.at,hasThumbnail:!!x.hasThumbnail,thumbnail:p?x.thumbnail||null:void 0}))}function c(p){let x=i.find(S=>S.id===p);return x?{...x,scene:B(x.scene)}:null}function m(p,{thumbnail:x=null,at:S=Date.now()}={}){let w=B(p),E={id:w.id||St("hist"),scene:w,at:S,hasThumbnail:!!x,thumbnail:x};return i.unshift(E),s(),r(),x&&o&&Promise.resolve(o.put(E.id,x,{sceneId:E.id})).catch(()=>{}),{...E,scene:B(E.scene)}}let u=m;async function d(p){let x=i.find(S=>S.id===p);if(x?.thumbnail)return x.thumbnail;if(!o)return null;try{return await o.get(p)}catch{return null}}function h(p,x){let S=i.find(w=>w.id===p);return!S||!x?!1:(S.thumbnail=x,S.hasThumbnail=!0,r(),o&&Promise.resolve(o.put(S.id,x,{sceneId:S.id})).catch(()=>{}),!0)}async function f({limit:p=e}={}){if(!o)return 0;let x=i.slice(0,Math.max(0,Number(p)||0)).filter(w=>w.hasThumbnail&&!w.thumbnail),S=0;return await Promise.all(x.map(async w=>{try{let E=await o.get(w.id);E&&(w.thumbnail=E,S++)}catch{}})),S}function y(p){let x=i.findIndex(S=>S.id===p);return x<0?!1:(i.splice(x,1),r(),o&&Promise.resolve(o.delete(p)).catch(()=>{}),!0)}function g(){i=[],r(),o&&Promise.resolve(o.clear()).catch(()=>{})}function b(p,x){let S=i.find(E=>E.id===p);if(!S)return null;let w=String(x||"").trim();return B({...S.scene,name:w||S.scene.name,updatedAt:new Date().toISOString()})}function A(){return{limit:e,entries:i.length,withThumbnail:i.filter(p=>p.hasThumbnail).length}}return{push:m,capture:u,list:l,get:c,getThumbnail:d,attachThumbnail:h,hydrateThumbnails:f,remove:y,clear:g,promote:b,stats:A,get limit(){return e}}}var Fl="umbral-vision";var je="thumbnails";function Dr(t){return new Promise((e,n)=>{t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error||new Error("IndexedDB request failed"))})}function Pn(t){return new Promise((e,n)=>{t.oncomplete=()=>e(),t.onerror=()=>n(t.error||new Error("IndexedDB transaction failed")),t.onabort=()=>n(t.error||new Error("IndexedDB transaction aborted"))})}function Rl(t){return t==null?0:typeof t=="string"?t.length*2:t.size!=null?Number(t.size)||0:t.byteLength!=null&&Number(t.byteLength)||0}function Or(t={}){let e=t.indexedDB!==void 0?t.indexedDB:globalThis.indexedDB||null,n=Math.max(0,Number(t.maxBytes??20*1024*1024)),a=Math.max(1,Number(t.maxEntries??120)),o=new Map,i=null,r=!1,s=!!e;async function l(){if(r)return i;if(r=!0,!e)return null;try{return i=await new Promise((b,A)=>{let p=e.open(Fl,1);p.onupgradeneeded=()=>{let x=p.result;x.objectStoreNames.contains(je)||x.createObjectStore(je,{keyPath:"key"}).createIndex("at","at")},p.onsuccess=()=>b(p.result),p.onerror=()=>A(p.error||new Error("IndexedDB open failed"))}),i}catch{return s=!1,i=null,null}}async function c(){if(!s)return[...o.values()];let b=await l();if(!b)return[...o.values()];try{let A=b.transaction(je,"readonly"),p=A.objectStore(je),x=await Dr(p.getAll());return await Pn(A),Array.isArray(x)?x:[]}catch{return s=!1,[...o.values()]}}async function m(){let b=await c();b.sort((x,S)=>Number(S.at||0)-Number(x.at||0));let A=b.reduce((x,S)=>x+Number(S.size||0),0),p=[];for(let x of b)p.length>=a||A>n&&p.length>0?(A-=Number(x.size||0),await h(x.key)):A>n&&p.length===0?await h(x.key):p.push(x);return p.length}async function u(b,A,p={}){if(!b)return!1;let x=Rl(A);if(x>n)return!1;let S={key:String(b),data:A,size:x,at:Date.now(),sceneId:p.sceneId||null};if(!s)return o.set(S.key,S),f(),!0;try{let w=await l();if(!w)return o.set(S.key,S),f(),!0;let E=w.transaction(je,"readwrite");return E.objectStore(je).put(S),await Pn(E),await m(),!0}catch{return s=!1,o.set(S.key,S),f(),!0}}async function d(b){if(!b)return null;if(!s)return o.get(String(b))?.data??null;try{let A=await l();if(!A)return o.get(String(b))?.data??null;let p=A.transaction(je,"readonly"),x=await Dr(p.objectStore(je).get(String(b)));return await Pn(p),x?.data??null}catch{return s=!1,o.get(String(b))?.data??null}}async function h(b){if(!b)return!1;if(o.delete(String(b)),!s)return!0;try{let A=await l();if(!A)return!0;let p=A.transaction(je,"readwrite");return p.objectStore(je).delete(String(b)),await Pn(p),!0}catch{return!0}}function f(){let b=[...o.values()].sort((p,x)=>p.at-x.at),A=b.reduce((p,x)=>p+x.size,0);for(;b.length>a||A>n&&b.length>0;){let p=b.shift();A-=p.size,o.delete(p.key)}}async function y(){if(o.clear(),!!s)try{let b=await l();if(!b)return;let A=b.transaction(je,"readwrite");A.objectStore(je).clear(),await Pn(A)}catch{}}async function g(){let b=await c();return{available:s,entries:b.length,bytes:b.reduce((A,p)=>A+Number(p.size||0),0),maxBytes:n,maxEntries:a}}return{put:u,get:d,delete:h,clear:y,prune:m,stats:g,open:l,get available(){return s}}}function qe(t,e,n,a,o,i){let r=ba(B({id:`cur_${t}`,name:e,origin:"curated",effect:n,variant:a,seed:o,params:i,tags:["nocturne",a]}),"nocturne");return pa(r)}var Co=Object.freeze([qe("vortex","V\xF3rtice Nocturne","fluidFields","vortex",7,{density:.95,speed:.9,amplitude:.45,complexity:.55,turbulence:.35,hue:.55,saturation:.7,glow:.75,particleSize:.55,bloom:.85,exposure:.95,audio:1}),qe("lattice","Ret\xEDcula Nocturne","lineLattice","lineLattice",3,{pattern:1,layers:4,points:6,density:.92,speed:.8,complexity:.45,lineWidth:1.35,hue:.58,saturation:.55,glow:1.1,bloom:.85,exposure:1,audio:1}),qe("mandala","M\xE1ndala de l\xEDneas","lineLattice","lineLattice",11,{pattern:2,layers:5,points:9,density:.88,speed:.5,complexity:.7,lineWidth:1.2,hue:.62,saturation:.5,glow:1.2,bloom:.9,exposure:1,audio:1}),qe("burst","Estallido Nocturne","burst","burst",12,{density:.7,spread:.6,speed:.8,hue:.66,saturation:.7,glow:1.3,bloom:.9,exposure:1,audio:1}),qe("arcs","Arcos Nocturne","arcs","arcs",13,{density:.7,twist:.8,speed:.7,hue:.66,saturation:.7,glow:1.25,bloom:.9,exposure:1,audio:1}),qe("lightning","Rel\xE1mpago","lightning","lightning",4,{branches:6,depth:7,spread:.8,complexity:.7,speed:.8,lineWidth:1,hue:.72,saturation:.65,glow:1.2,bloom:.9,exposure:1,audio:1}),qe("datamosh","Datamosh","temporalVeil","datamosh",5,{speed:.9,decay:.93,zoom:.55,rotation:.45,warp:.65,density:.3,hue:.62,saturation:.9,glow:.9,bloom:.7,exposure:.95,audio:1}),qe("bioweb","Bioweb","bioweb","bioweb",2,{scale:6.5,warp:.35,filament:.65,speed:.7,hue:.6,saturation:.8,glow:1.15,bloom:.9,exposure:1,audio:1}),qe("membrane","Membrana Nocturne","fluidFields","membrane",21,{density:.9,speed:.9,amplitude:.55,complexity:.6,turbulence:.45,hue:.56,saturation:.75,glow:.7,particleSize:1,bloom:.85,exposure:.98,audio:1}),qe("knot","Nudo transl\xFAcido","organicStructures","knot",6,{speed:.8,amplitude:.22,frequency:1.2,twist:.15,hue:.55,saturation:.85,glow:.9,opacity:.8,bloom:.85,exposure:.95,audio:1}),qe("mandelbulb","Mandelbulb Nocturne","mathematicalForms","mandelbulb",9,{speed:.8,power:7.2,warp:.3,detail:.55,hue:.6,saturation:.75,glow:.9,bloom:.65,exposure:.9,audio:1}),qe("veil","Velo Nocturne","temporalVeil","veil",8,{speed:.9,decay:.94,zoom:.4,rotation:.35,warp:.5,density:.3,hue:.6,saturation:.85,glow:.9,bloom:.75,exposure:.95,audio:1})]),id=Object.freeze(Co.map(t=>t.id));function kl(){let t=Array.from(document.querySelectorAll("#generator canvas, main canvas, body > canvas")),e=t.find(n=>n.style.display!=="none"&&!n.hidden)||t[0];return!e||typeof e.toBlob!="function"?null:new Promise(n=>{e.toBlob(a=>n(a),"image/png")})}function zr(){return kl().then(t=>{if(!t)return!1;let e=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),n=URL.createObjectURL(t),a=document.createElement("a");return a.href=n,a.download=`umbral-vision-${e}.png`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3),!0})}function Cl({effect:t,interval:e,audio:n,params:a,scene:o}={}){let i=new URLSearchParams;if(t&&i.set("effect",String(t)),e!=null&&i.set("interval",String(e)),i.set("audio",n?"1":"0"),o){let s=B(o);i.set("s",$i(s)),i.set("effect",s.effect)}else a&&typeof a=="object"&&Object.keys(a).length>0&&i.set("p",JSON.stringify(a));let r=new URL(window.location.href);return r.search=i.toString(),r.hash="",r.toString()}async function Ur(t){let e=Cl(t);try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(e),{ok:!0,url:e,method:"clipboard"}}catch{}return{ok:!1,url:e,method:"fallback"}}function Vr(t){let e=new URLSearchParams(t),n=null;if(e.has("p"))try{let i=JSON.parse(e.get("p"));i&&typeof i=="object"&&!Array.isArray(i)&&(n=i)}catch{}let a=null;return e.has("s")&&(a=Wi(e.get("s"))),{effect:a?.effect||e.get("effect")||null,interval:e.has("interval")&&Number(e.get("interval"))||null,audio:e.get("audio")==="1",params:a?{...a.params,seed:a.seed}:n,scene:a}}function Pl(t,e,n=160,a=100){let o=Math.max(0,Number(t)||0),i=Math.max(0,Number(e)||0);if(!o||!i)return{width:0,height:0};let r=Math.min(1,n/o,a/i);return{width:Math.max(1,Math.round(o*r)),height:Math.max(1,Math.round(i*r))}}function Ll(t=document){if(!t||typeof t.querySelectorAll!="function")return null;let e=t.querySelectorAll("#generator main canvas, main canvas, .uv-engine-canvas, .p5Canvas, body > canvas"),n=new Set,a=[];for(let o of e)!o||n.has(o)||(n.add(o),!o.hidden&&(o.style&&o.style.display==="none"||!o.width||!o.height||o.width<200||o.height<120||a.push(o)));return a.length===0?null:a.find(o=>o.classList?.contains("uv-engine-canvas"))||a.find(o=>o.classList?.contains("p5Canvas"))||a.sort((o,i)=>i.width*i.height-o.width*o.height)[0]}function _l(t={}){let e=t.canvas;if(!e||!e.width||!e.height)return null;let{width:n,height:a}=Pl(e.width,e.height,t.maxWidth??160,t.maxHeight??100);if(!n||!a)return null;let o;try{o=t.createCanvas?t.createCanvas():document.createElement("canvas")}catch{return null}o.width=n,o.height=a;let i;try{i=t.contextFactory?t.contextFactory(o):o.getContext("2d")}catch{i=null}if(!i)return null;try{i.drawImage(e,0,0,n,a);let r=t.type||"image/jpeg",s=Number.isFinite(t.quality)?t.quality:.6;return o.toDataURL(r,s)}catch{return null}}function Gr(t={}){let e=t.canvas||Ll(t.root);return _l({...t,canvas:e})}var Rt=null,Po=null;function Bl(){return Rt||(Rt=document.createElement("div"),Rt.id="toast",Rt.setAttribute("role","status"),Rt.setAttribute("aria-live","polite"),document.body.appendChild(Rt),Rt)}function ne(t,e=2e3){let n=Bl();n.textContent=t,n.classList.add("show"),Po&&clearTimeout(Po),Po=setTimeout(()=>{n.classList.remove("show")},e)}function Hr(){window.addEventListener("uv:toast",t=>{ne(t.detail?.text||"",t.detail?.duration??2e3)})}var Nl=new Set(["INPUT","TEXTAREA","SELECT"]);function jr(t){let e={" ":()=>t.toggleAuto?.(),f:()=>t.toggleFullscreen?.(),F:()=>t.toggleFullscreen?.(),h:()=>t.togglePanel?.(),H:()=>t.togglePanel?.(),m:()=>t.toggleMic?.(),M:()=>t.toggleMic?.(),p:()=>t.togglePause?.(),P:()=>t.togglePause?.(),"?":()=>t.toggleOnboarding?.(),ArrowLeft:()=>t.prevEffect?.(),ArrowRight:()=>t.nextEffect?.()};for(let a=1;a<=9;a++)e[String(a)]=()=>t.selectByIndex?.(a-1);e[0]=()=>t.selectByIndex?.(9),e["-"]=()=>t.selectByIndex?.(10),e["="]=()=>t.selectByIndex?.(11);let n=a=>{if(a.ctrlKey||a.metaKey||a.altKey)return;let o=a.target;if(o&&Nl.has(o.tagName)||o&&o.isContentEditable)return;let i=e[a.key];i&&(a.preventDefault(),i())};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)}var qr="umbral-vision:onboarded";var Il=[{keys:["1","\u2013","9"],text:"Cambiar efecto (atajo num\xE9rico)"},{keys:["\u2190","\u2192"],text:"Efecto anterior / siguiente"},{keys:["Espacio"],text:"Auto-transici\xF3n on/off"},{keys:["F"],text:"Pantalla completa"},{keys:["H"],text:"Ocultar / mostrar interfaz"},{keys:["M"],text:"Activar / desactivar micr\xF3fono"}];function $r({onFirstFrame:t}){let e=document.getElementById("onboarding");e||(e=Ol(),document.body.appendChild(e));let n=null,a=Dl(),o=()=>{a||(e.hidden=!1,n=setTimeout(i,6e3))},i=()=>{if(n&&clearTimeout(n),n=null,e.hidden=!0,!a){a=!0;try{localStorage.setItem(qr,"1")}catch{}}};return e.addEventListener("click",r=>{r.target===e&&i()}),e.querySelector(".onboarding-dismiss")?.addEventListener("click",i),document.addEventListener("keydown",r=>{e.hidden||(r.key==="Escape"||r.key==="Enter")&&i()}),a||t(()=>setTimeout(o,800)),{show:()=>{a=!1,o()},dismiss:i}}function Dl(){try{return localStorage.getItem(qr)==="1"}catch{return!1}}function Ol(){let t=document.createElement("div");t.id="onboarding",t.hidden=!0;let e=document.createElement("div");e.className="onboarding-card";let n=document.createElement("h2");n.textContent="Umbral Vision",e.appendChild(n);let a=document.createElement("p");a.style.cssText="margin: 0; font-size: 0.9rem; opacity: 0.75;",a.textContent="Atajos principales:",e.appendChild(a);let o=document.createElement("ul");o.className="onboarding-tips";for(let r of Il){let s=document.createElement("li");for(let c of r.keys){let m=document.createElement("kbd");m.textContent=c,s.appendChild(m)}let l=document.createElement("span");l.textContent=" "+r.text,s.appendChild(l),o.appendChild(s)}e.appendChild(o);let i=document.createElement("button");return i.className="uv-btn uv-btn-primary onboarding-dismiss",i.textContent="Entendido",e.appendChild(i),t.appendChild(e),t}var Wr=["fluidFields","organicStructures","mathematicalForms","temporalVeil","tunnel","spiral","mandala","lineLattice","burst","arcs","particles","waves","fractal","lightning","matrix","glitch","melt","fractalGlitch","waveGlitch","sacredGeometry","biomech","bioweb","dune","yinYang"],zl={fluidFields:"Fluid",organicStructures:"Organic",mathematicalForms:"Fractal",temporalVeil:"Temporal",tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",lineLattice:"L\xEDneas",burst:"Estallido",arcs:"Arcos",particles:"Part\xEDculas",waves:"Olas",fractal:"\xC1rbol",lightning:"Rayo",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"\xC1rbol Glitch",waveGlitch:"Olas Glitch",sacredGeometry:"Geometr\xEDa",biomech:"Biomech",bioweb:"Bioweb",dune:"Duna",yinYang:"Yin Yang"},Ln={fluidFields:["Fluid Fields","Tejido de part\xEDculas sobre una membrana viva.","Fluid Fields"],organicStructures:["Organic Structures","Membranas topol\xF3gicas transl\xFAcidas.","Organic Structures"],mathematicalForms:["Mathematical Forms","Fractal volum\xE9trico raymarched.","Mathematical Forms"],temporalVeil:["Temporal Veil","Estelas que evolucionan desde su memoria.","Temporal Systems"],tunnel:["T\xFAnel","Elipses conc\xE9ntricas en c\xE1mara infinita.","Cl\xE1sico p5"],spiral:["Espiral","Crom\xE1tica en rotaci\xF3n continua.","Cl\xE1sico p5"],mandala:["M\xE1ndala","Simetr\xEDa radial en capas.","Cl\xE1sico p5"],lineLattice:["Ret\xEDcula de l\xEDneas","M\xE1ndala geom\xE9trica de l\xEDneas finas aditivas.","Kinetic Geometry"],burst:["Estallido","Estallido radial de part\xEDculas y rayos.","Kinetic Geometry"],arcs:["Arcos","Arcos espirales conc\xE9ntricos.","Kinetic Geometry"],particles:["Part\xEDculas","Campo de part\xEDculas reactivas.","Cl\xE1sico p5"],waves:["Olas","Ondas de frecuencia sobre el plano.","Cl\xE1sico p5"],fractal:["\xC1rbol fractal","Recursi\xF3n ramificada.","Cl\xE1sico p5"],lightning:["Rel\xE1mpago","\xC1rbol fractal de ramas el\xE9ctricas con glow.","Fractal Growth"],matrix:["Matrix","Lluvia de caracteres.","Cl\xE1sico p5"],glitch:["Glitch","Ruido, bandas y desplazamiento digital.","Cl\xE1sico p5"],melt:["Melt","Deriva y goteo vertical.","Cl\xE1sico p5"],fractalGlitch:["\xC1rbol Glitch","Fractal con interferencias.","Cl\xE1sico p5"],waveGlitch:["Olas Glitch","Ondas atravesadas por ruido.","Cl\xE1sico p5"],sacredGeometry:["Geometr\xEDa Sagrada","Flor de la vida y patrones.","Cl\xE1sico p5"],biomech:["Biomech","Estructuras org\xE1nicas y mec\xE1nicas.","Cl\xE1sico p5"],bioweb:["Bioweb","Red celular Voronoi con filamentos.","Organic Structures"],dune:["Duna","Dunas suaves en capas.","Cl\xE1sico p5"],yinYang:["Yin Yang","Dualidad en equilibrio.","Cl\xE1sico p5"]},Kr="umbral-vision:transition-interval",Yr="umbral-vision:playback-mode",Xr="umbral-vision:transition-type",ya="umbral-vision:visual-style",Qr="umbral-vision:nocturne-pack",Jr="3";function Ul(){let t={};for(let[e,n]of Object.entries(Zt)){let a=()=>({draw:()=>{}});a.preview=n.preview,a.thumbnail=n.thumbnail,a.isEngine=!0,a.label=n.label,t[e]=a}return{...dt,...t}}function Zr(t){return String(t).padStart(2,"0")}function Vl(t){try{return new Date(t).toLocaleDateString("es-AR",{day:"2-digit",month:"short"})}catch{return""}}function Gl(){let t=document.getElementById("panel"),e=document.getElementById("uv-dock");if(!t||!e)return null;Hr();let n=Ul(),a=Li(),o=new Set(a.flatMap(v=>Object.values(v.variants).map(T=>T.effect))),i=Wr.filter(v=>n[v]&&o.has(v)).concat(Object.keys(n).filter(v=>!Wr.includes(v)&&o.has(v))),r=document.getElementById("thumbnails"),s=Vr(window.location.search),l=n[s.effect]?s.effect:"fluidFields",c="auto";try{c=localStorage.getItem(Xr)||"auto"}catch{}let m="nocturne";try{m=localStorage.getItem(ya)||"nocturne"}catch{}let u={current:l,interval:s.interval||Number(localStorage.getItem(Kr))||10,transitionType:c,styleId:m,auto:!1,paused:!1};la(l,document.querySelector("#generator main"));let d=!te(l)||!!vo();d||(u.current="tunnel",la("tunnel",document.querySelector("#generator main")),ne("WebGL 2 no disponible: usando efectos p5")),s.params&&te(l)&&d&&Ft(s.params);let h=(v,T,I)=>{let U=document.getElementById(v);return U?(U.appendChild(ve(T,18)),U.setAttribute("aria-label",I),U):null};h("fullscreenBtn","expand","Pantalla completa"),h("uv-panel-btn","grid","Mostrar u ocultar panel"),h("uv-prev","prev","Efecto anterior"),h("uv-next","next","Efecto siguiente"),h("uv-play","pause","Pausar"),h("uv-strip-prev","chevron","Desplazar efectos"),h("uv-strip-next","chevron","Desplazar efectos"),document.getElementById("uv-strip-prev")?.classList.add("uv-flip"),h("lite-mode-btn","moon","Modo lite"),h("uv-save-preset","bookmark","Guardar preset"),h("capture-btn","camera","Descargar PNG"),h("share-btn","share","Compartir URL");let f=document.getElementById("uv-explore-btn");f&&!f.querySelector("svg")&&f.appendChild(ve("chevron",14));let y=t.querySelector(".panel-toggle");y&&y.appendChild(ve("chevron",14));let g=document.getElementById("micBtn");g&&!g.querySelector("svg")&&g.prepend(ve("mic",16));let b=document.getElementById("uv-play"),A=[t,e,document.querySelector(".uv-transport"),document.querySelector(".uv-topbar")].filter(Boolean),p=null,x=!1,S=!1,w=new URLSearchParams(window.location.search).has("uihold");function E(){let v=document.activeElement;return v?/^(INPUT|TEXTAREA|SELECT)$/.test(v.tagName)||v.isContentEditable:!1}function M(){return A.some(v=>v.matches(":hover"))}function F(){p&&clearTimeout(p),!(x||E()||w)&&(p=setTimeout(()=>{if(M()||E()){F();return}R(!0,!0)},4200))}function R(v,T=!1){x=!!v,document.body.classList.toggle("uv-immersive",x);for(let U of A)if(U!==t){try{U.inert=x}catch{}U.setAttribute("aria-hidden",String(x))}ye();let I=document.getElementById("uv-panel-btn");I&&I.setAttribute("aria-expanded",String(!x)),x?(p&&clearTimeout(p),le&&(le.hidden=!0),T&&!S&&(S=!0,ne("Interfaz oculta \xB7 mov\xE9 el mouse o toc\xE1 para volver",2600))):F()}function _(){x?R(!1):F()}for(let v of A)v.addEventListener("pointerenter",()=>{p&&clearTimeout(p)}),v.addEventListener("pointerleave",()=>F());for(let v of["pointermove","pointerdown","wheel","touchstart"])window.addEventListener(v,_,{passive:!0});window.addEventListener("keydown",v=>{v.key==="h"||v.key==="H"||_()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&F()});let z=document.getElementById("effect-params-host"),$=document.getElementById("uv-params-fallback"),G=hr(z,{emptyText:"Este efecto no expone par\xE1metros en vivo."}),V=pr(document.getElementById("audio-controls")),ie=Or(),X=Ir({limit:30,thumbnailStore:ie});function N(){try{if(localStorage.getItem(Qr)===Jr)return null;let v=wo(),T=v.filter(Z=>{let me=Z.state?.scene;return me?.palette?.mode==="nocturne"&&o.has(me.effect)}),I=v.length-T.length;if(I>0){vr("nocturne-cleanup");let Z=new Set(T.map(me=>me.id));yr(me=>Z.has(me.id))}let U=xr(Co);return localStorage.setItem(Qr,Jr),{removed:I,added:U.added}}catch{return null}}let O=N(),W="hybrid";try{W=localStorage.getItem(Yr)||"hybrid"}catch{}let K=Lr({mode:W,scenes:Rn(),noRepeatWindow:10,weights:{curated:.3,generated:.7}}),J=_r({playlist:K,intervalMs:u.interval*1e3,getAudio:()=>Ge(),onScene:v=>{v&&se(v,{record:!0,silent:!0})}}),ue=document.createElement("section");ue.id="uv-scene-controls-host",ue.className="uv-scene-controls-host",z?.parentNode?z.parentNode.insertBefore(ue,z):t.querySelector(".panel-body")?.appendChild(ue);let Re=Nr(ue,{families:a,catalog:en,isFamilyAvailable:v=>v.renderer!=="webgl"||d,getState:()=>({scene:re(),mode:K.mode,history:X.list({withThumbnails:!0}),transitionType:u.transitionType,styleId:u.styleId,familyId:Ie(re()),variantId:re()?.variant}),onTransitionChange:v=>{u.transitionType=v;try{localStorage.setItem(Xr,v)}catch{}ne(v==="auto"?"Transiciones autom\xE1ticas":`Transici\xF3n: ${v}`)},onStyleChange:v=>{u.styleId=v;try{localStorage.setItem(ya,v)}catch{}ke();let T=re();T&&se(T,{record:!1,styleId:v}),ne(v==="nocturne"?"Estilo Nocturne":"Estilo Natural")},onSelect:({familyId:v,variantId:T})=>{let I=wn(v,T);if(!I)return;if(I.family.renderer==="webgl"&&!d){ne("WebGL 2 no disponible en este navegador");return}let U=re(),Z=U&&U.effect===I.effect?B({...U,variant:T}):B({effect:I.effect,variant:T,seed:U?.seed,palette:U?.palette,post:U?.post});se(Z,{transitionMs:"auto"})},onModeChange:v=>{K.setMode(v);try{localStorage.setItem(Yr,v)}catch{}u.auto&&lt(),Me()},onGenerate:()=>{let v=Re.getSelection(),T=ha({familyId:v.familyId,variantId:v.variantId});se(T,{record:!0}),ne("Escena generada")},onMutate:()=>{let v=re();if(!v)return;let T=ga(v,{allowVariantChange:!0});se(T,{record:!0}),ne("Escena mutada")},onSave:()=>{let v=re();if(!v)return;let T=v.name||`${Ln[v.effect]?.[0]||v.effect} ${new Date().toLocaleDateString("es-AR")}`,I=(prompt("Nombre de la escena:",T)||"").trim();if(!I)return;fa(I,v);let U=X.push({...v,name:I});L(U.id),Y(),jt(),Me(),ne(`Escena \u201C${I}\u201D guardada`)},onHistorySelect:v=>{let T=X.get(v);if(T){u.styleId=va(T.scene);try{localStorage.setItem(ya,u.styleId)}catch{}ke(),se(T.scene,{silent:!0,applyStyle:!1})}},onHistorySave:v=>{let T=X.get(v);if(!T)return;let I=T.scene.name||`${Ln[T.scene.effect]?.[0]||T.scene.effect} ${new Date().toLocaleDateString("es-AR")}`,U=(prompt("Nombre del preset:",I)||"").trim();if(!U)return;let Z=X.promote(v,U);Z&&(fa(U,Z),Y(),jt(),ne(`Preset \u201C${U}\u201D guardado`))}});function Ie(v){return wt(v)}function ke(){document.body.classList.toggle("uv-style-nocturne",u.styleId==="nocturne")}function re(){try{return ca()}catch{return null}}function Me(){let v=re();Re.refresh({scene:v,mode:K.mode,history:X.list({withThumbnails:!0}),transitionType:u.transitionType,styleId:u.styleId,familyId:Ie(v),variantId:v?.variant})}let rt=0,et=0;function L(v){if(!v||typeof document>"u"||document.visibilityState==="hidden")return;let T=++rt;et&&clearTimeout(et);let I=(Z=0)=>{if(T!==rt)return;let me=Gr({maxWidth:160,maxHeight:100,quality:.6});if(me){X.attachThumbnail(v,me)&&Me();return}Z<1&&(et=setTimeout(()=>I(Z+1),600))},U=(Z=0)=>{if(T!==rt)return;let me=te(u.current),ct=me?ua():null;if(me&&ct?.transitioning&&Z<30){et=setTimeout(()=>U(Z+1),150);return}et=setTimeout(()=>{T===rt&&(typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>requestAnimationFrame(()=>I(0))):I(0))},me?80:900)};U()}function Y(){K.setScenes(Rn()),Me()}function se(v,T={}){if(!v)return null;if(!d&&te(v.effect))return ne("WebGL 2 no disponible en este navegador"),null;let I=T.applyStyle===!1?null:T.styleId||u.styleId,U=I?ba(v,I):v,Z={};T.transitionMs!=null&&(Z.transitionMs=T.transitionMs);let me=T.transitionType||(u.transitionType!=="auto"?u.transitionType:null);me&&(Z.transitionType=me);let ct=bo(U,Z);if(!ct)return null;if(u.current=ct.effect,De&&De.highlight(ct.effect),T.record){let gt=X.push(ct);L(gt.id)}return on(),Me(),ct}let C=[...t.querySelectorAll("[data-uv-tab]")],P=[...t.querySelectorAll("[data-uv-panel]")];function D(v){for(let T of C){let I=T.dataset.uvTab===v;T.setAttribute("aria-selected",String(I)),T.tabIndex=I?0:-1}for(let T of P)T.hidden=T.dataset.uvPanel!==v;v==="presets"&&jt()}C.forEach(v=>v.addEventListener("click",()=>D(v.dataset.uvTab)));function ye(){let v=x||t.classList.contains("is-hidden");try{t.inert=v}catch{}t.setAttribute("aria-hidden",String(v)),document.body.classList.toggle("uv-panel-open",!v)}function xe(v){t.classList.toggle("is-hidden",!v);let T=document.getElementById("uv-panel-btn");T&&T.setAttribute("aria-expanded",String(v)),ye()}document.getElementById("uv-panel-btn")?.addEventListener("click",()=>{xe(t.classList.contains("is-hidden"))}),y?.addEventListener("click",()=>xe(!1));let le=document.getElementById("uv-explore-menu"),pt=()=>{if(!le)return;let v=le.hidden;le.hidden=!v,f?.setAttribute("aria-expanded",String(v))};f?.addEventListener("click",v=>{v.stopPropagation(),pt()}),document.addEventListener("click",()=>{le&&!le.hidden&&(le.hidden=!0,f?.setAttribute("aria-expanded","false"))}),document.addEventListener("keydown",v=>{v.key==="Escape"&&le&&!le.hidden&&(le.hidden=!0,f?.setAttribute("aria-expanded","false"))}),le?.querySelectorAll("[data-uv-tab-target]").forEach(v=>{v.addEventListener("click",()=>{xe(!0),D(v.dataset.uvTabTarget),le.hidden=!0})});let tt=Object.fromEntries(i.map(v=>[v,n[v]])),De=r?mr(r,tt,v=>$e(v),{labels:zl,order:i,classicNames:_i()}):null,nt=document.getElementById("uv-effect-count");nt&&(nt.textContent=String(i.length)),De&&De.highlight(u.current),document.getElementById("uv-strip-prev")?.addEventListener("click",()=>{r?.scrollBy({left:-260,behavior:"smooth"})}),document.getElementById("uv-strip-next")?.addEventListener("click",()=>{r?.scrollBy({left:260,behavior:"smooth"})});function $e(v){if(n[v]){if(!d&&te(v)){ne("WebGL 2 no disponible en este navegador");return}se(B({effect:v,variant:Oe(v)}),{record:!1}),u.auto&&lt()}}function kt(v){let T=i.indexOf(u.current),I=i[(T+v+i.length)%i.length];$e(I)}function on(){let v=Ln[u.current]||[u.current,"","\u2014"],T=i.indexOf(u.current);Pe("uv-effect-index",`${Zr(T+1)} / ${Zr(i.length)}`),Pe("uv-effect-title",v[0]),Pe("uv-effect-desc",v[1]),Pe("uv-info-family",v[2]),Pe("uv-info-renderer",te(u.current)?"WebGL 2":"p5 \xB7 Canvas 2D"),G&&G.refresh(u.current),$&&($.hidden=te(u.current)),wa()}document.getElementById("uv-prev")?.addEventListener("click",()=>kt(-1)),document.getElementById("uv-next")?.addEventListener("click",()=>kt(1));function _n(){b&&(b.replaceChildren(ve(u.paused?"play":"pause",18)),b.setAttribute("aria-label",u.paused?"Reanudar":"Pausar"),b.classList.toggle("is-paused",u.paused),document.getElementById("uv-live")?.classList.toggle("is-paused",u.paused))}b?.addEventListener("click",()=>{u.paused=ar(!u.paused),_n()});let Te=document.getElementById("autoTransition"),st=document.getElementById("transitionInterval"),Ce=document.getElementById("transitionIntervalValue");st&&(st.value=String(u.interval),Ce&&(Ce.textContent=`${u.interval}s`),st.addEventListener("input",()=>{u.interval=Number(st.value),Ce&&(Ce.textContent=`${u.interval}s`);try{localStorage.setItem(Kr,String(u.interval))}catch{}J.setIntervalMs(u.interval*1e3),u.auto&&lt()}));function lt(){if(J.setIntervalMs(u.interval*1e3),J.stop(),K.mode==="curated"&&K.getState().scenes===0){lr(u.interval*1e3,i,$e);return}J.start()}function Ct(v){u.auto=v,Te&&(Te.checked=v),v?lt():(J.stop(),yo())}Te?.addEventListener("change",()=>Ct(Te.checked)),gr(document.getElementById("audio-spectrum")).start();let Pt={on:!1};function xa(){if(!g)return;g.classList.toggle("is-on",Pt.on),g.setAttribute("aria-pressed",String(Pt.on)),g.closest(".uv-audio")?.classList.toggle("is-on",Pt.on);let v=g.querySelector("[data-uv-mic-label]");v&&(v.textContent=Pt.on?"Mic ON":"Audio")}g?.addEventListener("click",async()=>{if(Pt.on)await zo(),Pt.on=!1,xa();else try{await Oo(),Pt.on=!0,xa(),ne("Micr\xF3fono activo")}catch{g.classList.add("is-error"),setTimeout(()=>g.classList.remove("is-error"),1200),ne("No se pudo acceder al micr\xF3fono")}}),xa();function Lo(){let v=document.getElementById("lite-mode-btn");if(!v)return;let T=Qe();v.classList.toggle("is-on",T),v.setAttribute("aria-pressed",String(T))}document.getElementById("lite-mode-btn")?.addEventListener("click",()=>{ki(!Qe()),Lo(),ne(`Modo lite ${Qe()?"activo":"desactivado"}`),setTimeout(wa,700)}),Lo();let Nn=document.getElementById("preset-name"),Lt=document.getElementById("preset-list");function es(){let v=re();return{effect:u.current,interval:u.interval,audioEnabled:de().enabled,params:te(u.current)?nn():null,scene:v}}function ts(){let v=`${Ln[u.current]?.[0]||u.current} ${new Date().toLocaleDateString("es-AR")}`,T=(Nn?.value||"").trim()||v,I=Eo(T,es());if(!I){ne("No se pudo guardar el preset");return}Nn&&(Nn.value=""),Y(),jt(),ne(`Preset \u201C${I.name}\u201D guardado`)}document.getElementById("preset-save")?.addEventListener("click",ts),document.getElementById("uv-save-preset")?.addEventListener("click",()=>{xe(!0),D("presets"),Nn?.focus()});let Aa=document.createElement("div");Aa.className="uv-preset-pack";let Gt=document.createElement("button");Gt.type="button",Gt.className="uv-btn uv-btn-quiet",Gt.id="uv-pack-export",Gt.textContent="Exportar pack";let Ht=document.createElement("button");Ht.type="button",Ht.className="uv-btn uv-btn-quiet",Ht.id="uv-pack-import",Ht.textContent="Importar pack";let at=document.createElement("input");at.type="file",at.accept="application/json",at.hidden=!0,at.id="uv-pack-file",Aa.append(Gt,Ht,at),Lt?.parentNode&&Lt.parentNode.insertBefore(Aa,Lt),Gt.addEventListener("click",()=>{let v=Rn();if(v.length===0){ne("Todav\xEDa no hay escenas para exportar");return}let T=Sr(v,{name:"Umbral Vision"}),I=new Blob([Mr(T)],{type:"application/json"}),U=URL.createObjectURL(I),Z=document.createElement("a"),me=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);Z.href=U,Z.download=`umbral-vision-pack-${me}.json`,document.body.appendChild(Z),Z.click(),Z.remove(),setTimeout(()=>URL.revokeObjectURL(U),1e3),ne(`Pack exportado (${v.length} escenas)`)}),Ht.addEventListener("click",()=>at.click()),at.addEventListener("change",async()=>{let v=at.files&&at.files[0];if(v)try{let T=await v.text(),I=Tr(T,Rn().map(U=>U.id));I.scenes.forEach((U,Z)=>{fa(U.name||`Importada ${Z+1}`,U)}),Y(),jt(),ne(`Pack: ${I.added} agregadas \xB7 ${I.skipped} omitidas \xB7 ${I.failed} fallidas`)}catch(T){console.error("No se pudo importar el pack:",T),ne("No se pudo importar el pack")}finally{at.value=""}});function jt(){if(!Lt)return;Lt.replaceChildren();let v=wo();if(v.length===0){let T=document.createElement("p");T.className="uv-preset-empty",T.textContent="Todav\xEDa no hay presets. Guard\xE1 la configuraci\xF3n actual.",Lt.appendChild(T);return}for(let T of v){let I=document.createElement("div");I.className="uv-preset-item";let U=document.createElement("button");U.type="button",U.className="uv-preset-load";let Z=document.createElement("b");Z.textContent=T.name;let me=document.createElement("span"),ct=Ln[T.state?.effect]?.[0]||T.state?.effect||"\u2014";me.textContent=`${ct} \xB7 ${Vl(T.createdAt)}`,U.append(Z,me),U.addEventListener("click",()=>ns(T));let gt=document.createElement("button");gt.type="button",gt.className="uv-btn uv-btn-icon uv-preset-delete",gt.setAttribute("aria-label",`Eliminar ${T.name}`),gt.appendChild(ve("trash",14)),gt.addEventListener("click",()=>{Ar(T.id),Y(),jt(),ne("Preset eliminado")}),I.append(U,gt),Lt.appendChild(I)}}function ns(v){if(!(!v||!v.state)){if(v.state.scene){u.styleId=va(v.state.scene);try{localStorage.setItem(ya,u.styleId)}catch{}ke(),se(v.state.scene,{silent:!0,applyStyle:!1})}else n[v.state.effect]&&($e(v.state.effect),te(v.state.effect)&&v.state.params&&(Ft(v.state.params),G?.refresh(v.state.effect)));v.state.interval&&(u.interval=v.state.interval,st&&(st.value=String(u.interval)),Ce&&(Ce.textContent=`${u.interval}s`)),ne(`Preset \u201C${v.name}\u201D cargado`)}}document.getElementById("capture-btn")?.addEventListener("click",async()=>{let v=await zr();ne(v?"PNG descargado":"No se pudo capturar el frame")}),document.getElementById("share-btn")?.addEventListener("click",async()=>{(await Ur({effect:u.current,interval:u.interval,audio:de().enabled,params:te(u.current)?nn():null,scene:re()})).method==="clipboard"?ne("URL copiada"):ne("No se pudo copiar la URL")}),document.getElementById("fullscreenBtn")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}),document.addEventListener("fullscreenchange",()=>{let v=document.getElementById("fullscreenBtn");v&&(v.replaceChildren(ve(document.fullscreenElement?"collapse":"expand",18)),v.setAttribute("aria-label",document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa"))});function Pe(v,T){let I=document.getElementById(v);I&&(I.textContent=T)}function wa(){let v=ua(),T=te(u.current),I=rr(),U=I&&(I.getAvg?.()||I.getInstant?.())||0;Pe("uv-fps",`${Math.round(U)} FPS`),Pe("uv-backend",T?"GPU":"P5"),Pe("uv-info-fps",v?`${v.fps.toFixed(1)}`:Math.round(U).toString()),T&&v?(Pe("uv-info-res",`${v.width}\xD7${v.height}`),Pe("uv-info-quality",v.quality),Pe("uv-info-particles",v.activeParticles>0?v.activeParticles.toLocaleString("es-AR"):"\u2014")):(Pe("uv-info-res",`${window.innerWidth}\xD7${window.innerHeight}`),Pe("uv-info-quality",Qe()?"lite":"high"),Pe("uv-info-particles","\u2014"))}setInterval(wa,600),setInterval(()=>V.refresh(),120),jr({selectByIndex:v=>{i[v]&&$e(i[v])},prevEffect:()=>kt(-1),nextEffect:()=>kt(1),toggleAuto:()=>Ct(!u.auto),toggleFullscreen:()=>document.getElementById("fullscreenBtn")?.click(),toggleMic:()=>g?.click(),togglePanel:()=>R(!x),toggleOnboarding:()=>document.getElementById("onboarding")?.removeAttribute("hidden"),togglePause:()=>b?.click()}),window.matchMedia&&window.matchMedia("(max-width: 720px)").matches&&xe(!1),Ct(!1),u.paused=or(),_n(),on();let In=re(),_o=In?va(In):"natural";return _o!=="natural"?u.styleId=_o:u.styleId!=="natural"&&In&&se(In,{record:!1,transitionMs:0}),ke(),Me(),X.hydrateThumbnails().then(v=>{v>0&&Me()}),D("params"),ye(),new URLSearchParams(window.location.search).has("nointro")||$r({onFirstFrame:v=>requestAnimationFrame(()=>requestAnimationFrame(v))}),F(),typeof window<"u"&&(window.UV_STUDIO={getEngine:vo,getScene:ca,setScene:bo,getEngineStats:ua,getState:()=>({...u,immersive:x})}),O&&ne(O.removed>0?`Pack Nocturne \xB7 ${O.removed} presets viejos archivados`:"Pack Nocturne instalado"),{selectEffect:$e,openTab:D,setImmersive:R,getState:()=>({...u,immersive:x}),refresh:on}}if(typeof window<"u"&&document.getElementById("uv-dock")&&!window.__UV_NO_AUTO_INIT__){let t=()=>{window.__UV_STUDIO_MOUNTED__||(window.__UV_STUDIO_MOUNTED__=!0,Gl())};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t):t()}export{Gl as mountStudioUI};

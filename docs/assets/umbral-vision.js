var ls=Object.defineProperty;var cs=(t,e,a)=>e in t?ls(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var me=(t,e,a)=>cs(t,typeof e!="symbol"?e+"":e,a);function ia(t,e,a=parseFloat){let n=document.getElementById(t);if(!n)return e;let o=a(n.value);return isNaN(o)?e:o}function bt(t,e=.1){return Math.random()<e?(Math.random()-.5)*2:0}function Sn(t,e,a,n=.1,o=10){return Math.sin((t+e)*.1+a*n)*o}function Mn(t,e,a=1){return Math.sin(t*.05+e*.1)*a*20}function Da(t,e,a,n=.01){let o=Math.sin(t*n+a)*.5,r=Math.cos(e*n+a*.7)*.5;return(o+r)*50}var Tn={sync:{mode:"grid",bpm:"auto",fallbackBpm:128,minBpm:80,maxBpm:180,visualLatencyMs:28},kick:{rangeHz:[35,120],refractoryMs:180,threshold:1.55,minFlux:.006,sensitivity:1,depth:.7,decaySec:1.5,spring:18,damping:4.5,cameraDolly:.03,bloomPulse:.18},bassBody:{attackMs:80,releaseMs:800,scale:.05},midFlow:{attackMs:120,releaseMs:600,twist:.22,waveSpeed:.8,waveAmp:.12},highShimmer:{attackMs:15,releaseMs:180,porosity:.5,microDisplace:.012},volume:{exposure:.2,bloom:.15},dynamics:{autoGain:.6,floor:.04},agc:{autoGain:.6,floor:.03,decay:.996,onsetThreshold:1.6,onsetMinFlux:.0015,refractoryMs:140},feedback:{amount:.25,decay:.92,zoom:.5,rotation:.3,warp:.5,bassZoom:.35,midRotation:.4,kickDecay:.035,highWarp:.25},effects:{fluidFields:{kick:1,body:.7,mid:.9,high:1},organicStructures:{kick:1,body:.8,mid:1,high:1},mathematicalForms:{kick:1,body:.5,mid:.8,high:.8},temporalVeil:{kick:1,body:.6,mid:.9,high:.8}}},Io="umbral-vision:audio-map",ut=Fn(Tn),jt=Do();function Fn(t){return JSON.parse(JSON.stringify(t))}function _t(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function ra(t,e){if(!_t(e))return t;for(let[a,n]of Object.entries(e))_t(n)&&_t(t[a])?ra(t[a],n):n!==void 0&&(t[a]=Array.isArray(n)?n.slice():n);return t}function Do(){try{if(typeof localStorage>"u")return{};let t=localStorage.getItem(Io),e=t?JSON.parse(t):{};return _t(e)?e:{}}catch{return{}}}function Oo(){try{if(typeof localStorage>"u")return;localStorage.setItem(Io,JSON.stringify(jt))}catch{}}function Rn(){return ut=Fn(Tn),ra(ut,jt),ut}Rn();async function us(t=null){let e=null;if(typeof window<"u"&&typeof window.fetch=="function")try{let n=t||new URL("./audio-map.json",import.meta.url).href,o=await window.fetch(n,{cache:"no-cache"});o.ok&&(e=await o.json())}catch{}let a=typeof window<"u"?window.UV_AUDIO_MAP:null;return jt=Do(),ut=Fn(Tn),_t(e)&&ra(ut,e),_t(a)&&ra(ut,a),ra(ut,jt),ut}function Q(){return ut}function $t(t,e){let a=String(t).split("."),n=jt;for(let o=0;o<a.length-1;o++){let r=a[o];_t(n[r])||(n[r]={}),n=n[r]}return n[a[a.length-1]]=e,Oo(),Rn()}function zo(){return jt={},Oo(),Rn()}typeof window<"u"&&typeof window.fetch=="function"&&us();var We=null,ke=null,sa=null,Oa=null,Ke=null,Ye=null,ot=null,ua=0,ma=!1,Ha=2048,ms=.35,ds=.045,fs=.22,kn=.012,Cn=.09,ps=.035,hs=.16,za=30,Bn=32,Ge={bass:[20,160],mid:[160,2e3],high:[2e3,12e3]},k={enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,flux:0,bassBody:0,midFlow:0,highShimmer:0,bassFast:0,midFast:0,highFast:0,bassSlow:0,midSlow:0,highSlow:0,waveRms:0,transient:0,bassOnset:!1,midOnset:!1,highOnset:!1,kick:0,kickFlash:0,kickTrigger:!1,kickStrength:0,kickOnset:!1,kickInterval:0,kickFlux:0,kickEnergy:0,bpm:0,beatPhase:0,tempoConfidence:0,syncMode:"grid"},Ua=.12,Qt={bass:.12,mid:.12,high:.12},la={bass:.001,mid:.001,high:.001},we=0,In=new Float32Array(za),Va=0,Nt=0,Kt=0,Dn=-10,On=new Float32Array(Bn),Ga=0,Bt=0,vt=-10,ca={bass:-10,mid:-10,high:-10},zn=0,Un=0,qa=-10,Yt=0,Xt=0,It=[],Dt=0,Gn=0,yt=0,xt=[],Vn=null;function Pn(t,e,a){let n=Math.max(0,Math.floor(e)),o=Math.min(t.length,Math.max(n+1,Math.ceil(a))),r=0;for(let i=n;i<o;i++)r+=t[i];return r/(o-n)/255}function gs(t,e=44100,a=Ha){if(!t||t.length===0)return{bass:0,mid:0,high:0,rms:0};let n=t.length,o=e/a,r=c=>c/o,i=0;for(let c=0;c<n;c++){let m=t[c]/255;i+=m*m}let s=Math.min(1,Math.sqrt(i/n)*1.6),l={bass:[r(Ge.bass[0]),r(Ge.bass[1])],mid:[r(Ge.mid[0]),r(Ge.mid[1])],high:[r(Ge.high[0]),r(Ge.high[1])]};return{bass:Pn(t,l.bass[0],l.bass[1]),mid:Pn(t,l.mid[0],l.mid[1]),high:Pn(t,l.high[0],l.high[1]),rms:s}}function bs(t){if(!t.length)return 0;let e=t.slice().sort((n,o)=>n-o),a=e.length>>1;return e.length%2?e[a]:(e[a-1]+e[a])/2}function vs(t,e){return t.length?t.reduce((a,n)=>a+Math.abs(n-e),0)/t.length:0}function Ve(t,e,a,n=ds,o=fs){let r=e>t?n:o,i=1-Math.exp(-Math.max(0,a)/Math.max(.001,r));return t+(e-t)*i}function Wt(t,e){let a=Number(t);return Number.isFinite(a)&&a>0?a/1e3/3:e}function mt(t,e,a){return Math.min(a,Math.max(e,t))}function ys(t,e,a){let n=Math.pow(.996,Math.max(0,e)*60);Ua=Math.max(t,Ua*n);let o=mt(Number(a.dynamics?.autoGain??.6),0,1),r=Math.max(.01,Number(a.dynamics?.floor??.04));return Math.max(Ua*(1-o*.35),r)}function Ln(t,e,a,n){let o=Number(n.agc?.decay??.996),r=Math.pow(o,Math.max(0,a)*60);Qt[t]=Math.max(e,Qt[t]*r);let i=mt(Number(n.agc?.autoGain??n.dynamics?.autoGain??.6),0,1),s=Math.max(.008,Number(n.agc?.floor??n.dynamics?.floor??.03));return Math.max(Qt[t]*(1-i*.35),s)}function ja(){k.enabled=!1;for(let t of Object.keys(k))t==="syncMode"?k[t]="grid":t==="kickTrigger"||t==="kickOnset"||t==="enabled"||t.endsWith("Onset")?k[t]=!1:k[t]=0;Ua=.12,Qt.bass=.12,Qt.mid=.12,Qt.high=.12,la.bass=.001,la.mid=.001,la.high=.001,ua=0,Ye&&Ye.fill(128),we=0,Va=0,Nt=0,In.fill(0),Kt=0,Dn=-10,Ga=0,Bt=0,On.fill(0),vt=-10,ca.bass=-10,ca.mid=-10,ca.high=-10,zn=0,Un=0,qa=-10,Yt=0,Xt=0,It.length=0,Dt=0,Gn=0,yt=0,xt=[],Vn=null,ot&&ot.fill(0)}function xs(t,e){let a=Q(),n=Number(a.sync?.minBpm??80),o=Number(a.sync?.maxBpm??180),r=60/o,i=60/n;if(e<r||e>i)return;It.push(e),It.length>8&&It.shift();let s=bs(It);Dt=s>0?mt(60/s,n,o):0;let l=s>0?vs(It,s)/s:1,c=mt(It.length/4,0,1);Gn=mt((1-l*7)*c,0,1)}function _n(t){let e=t.sync?.bpm;return typeof e=="number"&&Number.isFinite(e)?mt(e,Number(t.sync?.minBpm??80),Number(t.sync?.maxBpm??180)):Dt||Number(t.sync?.fallbackBpm??128)}function Nn(t,e,a){let n=Math.max(0,Number(a.sync?.visualLatencyMs??28))/1e3;xt.push({at:e+n,strength:mt(t,0,1)}),xt.length>8&&xt.shift()}function As(t,e){qa=e,Yt=t,Xt=1,k.kick=t,k.kickFlash=1,k.kickTrigger=!0,k.kickStrength=t}function ws(t){if(!xt.length)return;let e=[];if(xt=xt.filter(a=>a.at<=t?(e.push(a),!1):!0),e.length){let a=e.reduce((n,o)=>o.strength>n.strength?o:n);As(a.strength,t)}}function Es(t){let e=Q(),a=ke.context?.sampleRate||44100,n=ke.fftSize||Ha,o=gs(Ke,a,n);k.syncMode=e.sync?.mode||"grid",k.kickTrigger=!1,k.kickOnset=!1,k.syncMode!==Vn&&(xt=[],yt=0,Vn=k.syncMode);let r=Ke.length,i=a/n,s=(L,Y)=>[Math.max(1,Math.floor(L/i)),Math.min(r-1,Math.ceil(Y/i))],l=s(Ge.bass[0],Ge.bass[1]),c=s(Ge.mid[0],Ge.mid[1]),m=s(Ge.high[0],Ge.high[1]),u=Ln("bass",o.bass,t,e),d=Ln("mid",o.mid,t,e),p=Ln("high",o.high,t,e),f=ys(Math.max(o.bass,o.mid,o.high),t,e),y=(L,Y)=>Math.min(1.5,L/Y*.7+L/f*.3),g=y(o.bass,u),b=y(o.mid,d),A=y(o.high,p);k.rms=Ve(k.rms,Math.min(1.5,o.rms*2.6),t,ps,hs),k.bass=Ve(k.bass,g,t),k.mid=Ve(k.mid,b,t),k.high=Ve(k.high,A,t),k.bassFast=Ve(k.bassFast,g,t,kn,Cn),k.midFast=Ve(k.midFast,b,t,kn,Cn),k.highFast=Ve(k.highFast,A,t,kn,Cn),k.bassBody=Ve(k.bassBody,g,t,Wt(e.bassBody?.attackMs,.06),Wt(e.bassBody?.releaseMs,.6)),k.midFlow=Ve(k.midFlow,b,t,Wt(e.midFlow?.attackMs,.08),Wt(e.midFlow?.releaseMs,.5)),k.highShimmer=Ve(k.highShimmer,A,t,Wt(e.highShimmer?.attackMs,.02),Wt(e.highShimmer?.releaseMs,.18)),k.bassSlow=k.bassBody,k.midSlow=k.midFlow,k.highSlow=k.highShimmer;let h=0,x=0;if(Ye&&Ye.length){let L=0;for(let Y=0;Y<Ye.length;Y++){let le=(Ye[Y]-128)/128;L+=le*le;let C=Math.abs(le);C>x&&(x=C)}h=Math.sqrt(L/Ye.length)}let S=Math.max(0,h-ua);ua=h,k.waveRms=Ve(k.waveRms,Math.min(1,h*3.5),t,.02,.12),k.transient=Ve(k.transient,Math.min(1,S*18+x*.08),t,.01,.1),k.energy=k.bass*.55+k.mid*.3+k.high*.15,k.level=Math.min(1,k.rms*1.15+k.energy*.22);let w=0,E=0,M=0,F=0,R=0,_=0,z=Number(e.kick?.rangeHz?.[0]??35),$=Number(e.kick?.rangeHz?.[1]??120),G=Math.max(1,Math.floor(z/i)),V=Math.min(r-1,Math.ceil($/i));if(ot&&ot.length===r)for(let L=0;L<r;L++){let Y=Ke[L]-ot[L];Y>0&&(w+=Y,L>=G&&L<=V&&(E+=Y),L>=l[0]&&L<=l[1]?F+=Y:L>=c[0]&&L<=c[1]?R+=Y:L>=m[0]&&L<=m[1]&&(_+=Y)),ot[L]=Ke[L]}else{ot=new Float32Array(r);for(let L=0;L<r;L++)ot[L]=Ke[L]}let ie=Math.max(1.25,Number(e.agc?.onsetThreshold??1.6)),X=Math.max(5e-4,Number(e.agc?.onsetMinFlux??.0015)),B=Math.max(.06,Number(e.agc?.refractoryMs??140)/1e3),O={bass:F/Math.max(1,l[1]-l[0]+1)/255*5.5,mid:R/Math.max(1,c[1]-c[0]+1)/255*4.2,high:_/Math.max(1,m[1]-m[0]+1)/255*4.8};for(let L of["bass","mid","high"]){let Y=O[L],le=la[L],C=Y>le*ie&&Y>X&&we-ca[L]>B;k[`${L}Onset`]=C,C&&(ca[L]=we),la[L]=le*.92+Y*.08}for(let L=G;L<=V;L++)M+=Ke[L];M=M/Math.max(1,V-G+1)/255;let W=M-Un;Un=M,w=w/r/255*3.2,E=E/Math.max(1,V-G+1)/255*6.5,In[Va]=w,Va=(Va+1)%za,Nt<za&&Nt++;let K=0;for(let L=0;L<Nt;L++)K+=In[L];K=Nt>0?K/Nt:0,Kt*=Math.exp(-t/.14),Kt<.001&&(Kt=0),Nt===za&&w>K*1.55&&w>.012&&we-Dn>.12&&(Kt=1,Dn=we),k.beat=Kt,On[Ga]=E,Ga=(Ga+1)%Bn,Bt<Bn&&Bt++;let Z=0;for(let L=0;L<Bt;L++)Z+=On[L];Z=Bt>0?Z/Bt:0;let fe=Math.max(1.05,Number(e.kick?.threshold??1.55)),Ce=Math.max(.001,Number(e.kick?.minFlux??.006)),Ie=Dt>0?60/_n(e):0,Pe=Math.max(Math.max(.05,Number(e.kick?.refractoryMs??180)/1e3),Ie*.85),re=mt(Number(e.kick?.sensitivity??1),.2,4);if(Bt>=6&&E>Z*fe/re&&E>Ce&&M>.04&&W>.025&&we-vt>Pe){let L=mt(.35+E/Math.max(.001,Z*fe)*.45+M*.5,.35,1),Y=we-vt;if(vt>=0){let le=60/Number(e.sync?.maxBpm??180),C=60/Number(e.sync?.minBpm??80),P=Y;for(;P>0&&P<le;)P*=2;for(;P>C;)P/=2;Y=P,k.kickInterval=Y,xs(we,Y)}k.kickOnset=!0,vt=we,zn=L,(e.sync?.mode==="kick"||e.sync?.mode==="grid"&&!Dt)&&Nn(L,we,e)}if(e.sync?.mode==="grid"&&(Dt>0||typeof e.sync?.bpm=="number")){let L=60/_n(e);(!yt||yt<we-L*2)&&(yt=(vt>=0?vt:we)+L);let Y=0;for(;we>=yt&&Y<2;){let le=we-vt,C=le<L*1.45?Math.max(.4,zn*(1-le/(L*2))):.35;Nn(C,yt,e),yt+=L,Y++}}let rt=Math.max(.15,Number(e.kick?.decaySec??1.5));Yt*=Math.exp(-t/rt),Yt<.001&&(Yt=0),Xt*=Math.exp(-t/.18),Xt<.001&&(Xt=0),ws(we),k.kick=Yt,k.kickFlash=Xt,k.kickFlux=E,k.kickEnergy=M;let et=_n(e);k.bpm=Dt>0||typeof e.sync?.bpm=="number"?Math.round(et*10)/10:0,k.tempoConfidence=typeof e.sync?.bpm=="number"?1:Gn,k.beatPhase=k.bpm>0&&qa>=0?(we-qa)/(60/k.bpm)%1:0,k.flux=w,k.enabled=!0,we+=t}async function Uo(){if(ma)return!0;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("getUserMedia no est\xE1 disponible en este navegador");let t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(Oa=t,!We||We.state==="closed"){let e=window.AudioContext||window.webkitAudioContext;We=new e}return We.state==="suspended"&&await We.resume(),ke=We.createAnalyser(),ke.fftSize=Ha,ke.smoothingTimeConstant=ms,Ke=new Uint8Array(ke.frequencyBinCount),Ye=new Uint8Array(ke.fftSize||Ha),ot=null,ua=0,sa=We.createMediaStreamSource(t),sa.connect(ke),ma=!0,ja(),!0}function $a(t=1/60){if(!ma||!ke||!Ke){k.enabled&&ja();return}try{ke.getByteFrequencyData(Ke),Ye&&typeof ke.getByteTimeDomainData=="function"&&ke.getByteTimeDomainData(Ye),Es(Math.min(.1,Math.max(.001,t)))}catch{ja()}}async function Vo(){if(ma=!1,sa){try{sa.disconnect()}catch{}sa=null}if(ke){try{ke.disconnect()}catch{}ke=null}if(Oa){try{Oa.getTracks().forEach(t=>t.stop())}catch{}Oa=null}if(We&&We.state!=="closed")try{await We.close()}catch{}We=null,Ke=null,Ye=null,ot=null,ua=0,ja()}function he(){return{enabled:ma,level:k.level,kick:k.kick,bpm:k.bpm,mode:k.syncMode}}function He(){return k}function Go(){return Ke}var dt={tunnel:t=>{let e=0;return{draw:()=>{let{enabled:a,level:n}=he(),o=ia("ellipseCount",100,parseInt),r=ia("ellipseSpacing",10),i=ia("angleIncrement",.05),s=ia("ellipseSizeFactor",1),l=i,c=s,m=1;a&&n>.01&&(l=i*(1+n*3),c=s*(1+n*2),m=1+n*4),t.strokeWeight(m),t.colorMode(t.HSB,360,100,100);let u=200,d=n*30,p=40+n*30,f=30+n*40;t.stroke((u+d)%360,p,f),t.background(0,8),t.translate(t.width/2,t.height/2);for(let y=0;y<o;y++){let g=y*r,b=e+y*.1,A=g*c;if(a&&n>.01){let h=Math.sin(b+e*2)*n*30;A+=h}t.ellipse(g*Math.cos(b),g*Math.sin(b),A,A)}e+=l}}},spiral:t=>{let e=0;return{draw:()=>{let{enabled:a,level:n}=he();t.background(0,5),t.translate(t.width/2,t.height/2);let o=300,r=Math.min(t.width,t.height)*.45,i=a&&n>.01?1+n*1.5:1;for(let s=0;s<o;s++){let l=s/o*Math.PI*12+e*i,c=s/o*r,m=2+Math.sin(l*3+e)*1.5,u=(220+l*20+e*15)%360,d=25+n*25,p=20+n*35;t.stroke(u,d,p),t.strokeWeight(1+n*2),t.noFill(),t.ellipse(c*Math.cos(l),c*Math.sin(l),m,m)}e+=.02*i}}},mandala:t=>{let e=0,a=12,n=6,o=6,r=Math.PI*2,i=r/o,s=new Float32Array(o),l=new Float32Array(o);for(let c=0;c<o;c++)s[c]=Math.cos(i*c),l[c]=Math.sin(i*c);return{draw:c=>{let m=!!(c&&c.isLite),u=c?.variant==="flower",d=u?m?5:9:m?n:a,{enabled:p,level:f}=he();t.background(0,8),t.push(),t.translate(t.width/2,t.height/2);let y=p&&f>.01?1+f*1.2:1;e+=(u?.01:.008)*y;let g=new Array(d);for(let b=0;b<d;b++)g[b]=u?6+b*2:8+b*3;for(let b=0;b<d;b++){let A=e*(1+b*(u?.12:.08)),h=u?26+b*30:40+b*35,x=g[b],S=r/x;t.push(),t.rotate(A);for(let w=0;w<x;w++){let E=S*w,M=Math.cos(E),F=Math.sin(E),R=h*M,_=h*F,z=(u?15:20)+Math.sin(A*2+w)*(u?7:10),$=f*15,G=(z+$)/2,V=u?(300+b*16+w*12+e*40)%360:(180+b*15+w*10+e*30)%360,ie=(u?42:30)+f*20,X=(u?30:25)+f*30;t.fill(V,ie,X),t.stroke(V,ie+10,X+10),t.strokeWeight(.5),t.push(),t.translate(R,_),t.rotate(E),t.beginShape();for(let B=0;B<o;B++)t.vertex(G*s[B],G*l[B]);t.endShape(t.CLOSE),t.pop()}t.pop()}t.pop()}}},particles:t=>{let e=[],a=!1;return{draw:()=>{let{enabled:n,level:o}=he();if(!a){for(let s=0;s<150;s++)e.push({x:Math.random()*t.width,y:Math.random()*t.height,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,size:Math.random()*5+2,hue:Math.random()*360});a=!0}t.background(0,12);let r=n&&o>.01?1+o*2:1;for(let i=0;i<e.length;i++){let s=e[i];s.x+=s.vx*r,s.y+=s.vy*r,(s.x<0||s.x>t.width)&&(s.vx*=-1),(s.y<0||s.y>t.height)&&(s.vy*=-1),s.x=t.constrain(s.x,0,t.width),s.y=t.constrain(s.y,0,t.height);let l=s.size*(1+o*1.5);s.hue=(s.hue+1.5*r)%360;let c=(200+s.hue*.3)%360,m=20+o*15,u=15+o*25;t.fill(c,m,u),t.noStroke(),t.ellipse(s.x,s.y,l,l);for(let d=i+1;d<e.length;d++){let p=e[d],f=t.dist(s.x,s.y,p.x,p.y);if(f<80){let y=t.map(f,0,80,60,0);t.stroke(c,m,u,y),t.strokeWeight(.5),t.line(s.x,s.y,p.x,p.y)}}}}}},waves:t=>{let e=0;return{draw:a=>{let n=a?.variant==="interference",{enabled:o,level:r}=he();t.background(0,6);let i=o&&r>.01?r:.1;e+=.04*(1+i);let s=n?10:6,l=t.height/2;for(let c=0;c<s;c++){let m=(n?22:40)+c*(n?18:25),u=(n?.028:.015)+c*.008,d=.04+c*.015;t.beginShape(),t.noFill();let p=n?(190+c*11+e*7)%360:(35+c*8+e*5)%360,f=(n?38:25)+r*20,y=(n?30:20)+r*35;t.stroke(p,f,y),t.strokeWeight((n?1:1.5)+r*2);for(let g=0;g<t.width;g+=4){let b=l+Math.sin(g*u+e+c)*m*(1+i)+Math.cos(g*u*.7+e*1.3)*m*.4*i;n&&(b+=Math.sin(g*u*1.7-e*.8+c*1.7)*m*.45,b+=Math.sin(g*.09+e*.6)*10*r),t.vertex(g,b)}t.endShape()}}}},fractal:t=>{let e=0,a=6,n=4,o=4,r=3,i=Math.PI*2;return{draw:s=>{let{enabled:l,level:c}=he();t.background(0,5),t.push(),t.translate(t.width/2,t.height/2);let m=!!(s&&s.isLite),u=l&&c>.01?1+c*1.5:1;e+=.008*u;let d=m?n:a,p=m?r:o,f=i/d,y=90;function g(b,A,h){if(A===0)return;let x=(190+A*12+e*20)%360,S=30+c*15,w=20+c*25;t.stroke(x,S,w),t.strokeWeight(A*1.5+c*2),t.push(),t.rotate(h),t.line(0,0,0,-b),t.translate(0,-b);for(let E=0;E<d;E++){let M=f*E+e*.4,F=b*.72*(1+c*.25);g(F,A-1,M)}t.pop()}for(let b=0;b<d;b++){let A=f*b;g(y*(1+c*.5),p,A+e)}t.pop()}}},matrix:t=>{let e="01\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F2\u30F3",a=[],n=!1,o=20;return{draw:()=>{let{enabled:r,level:i}=he();if(!n){for(let l=0;l<50;l++)a.push({x:Math.random()*t.width,y:Math.random()*t.height,speed:Math.random()*5+2,length:Math.floor(Math.random()*20)+5});n=!0}t.background(0,20),t.colorMode(t.HSB,360,100,100);let s=r&&i>.01?1+i*1.5:1;t.textSize(o),t.textAlign(t.CENTER);for(let l of a){l.y+=l.speed*s,l.y>t.height+l.length*o&&(l.y=-l.length*o,l.x=Math.random()*t.width);for(let c=0;c<l.length;c++){let m=l.y-c*o;if(m>0&&m<t.height){let u=t.map(c,0,l.length,80,5),d=140,p=30+i*20,f=15+i*25;t.fill(d,p,f,u);let y=e[Math.floor(Math.random()*e.length)];t.text(y,l.x,m)}}}}}},glitch:t=>{let e=0,a=0;return{draw:()=>{let{enabled:n,level:o}=he();t.background(0,5),e+=.05;let r=n&&o>.01?o:.1;a=o*30;for(let i=0;i<t.height;i+=3){let s=bt(e+i*.01,.03+o*.08),l=s*a,c=(200+s*20)%360,m=15+o*15,u=10+o*20;t.stroke(c,m,u),t.strokeWeight(.5),t.line(0+l,i,t.width+l,i)}for(let i=0;i<4;i++){let s=e+i*.6,l=t.height/2+Math.sin(s)*80,c=Sn(0,l,s,.15,a*.8),m=(210+i*15)%360,u=20+o*15,d=15+o*25;t.stroke(m,u,d),t.strokeWeight(1.5+o*2),t.noFill(),t.beginShape();for(let p=0;p<t.width;p+=4){let f=l+c+Math.sin(p*.015+s)*25;t.vertex(p,f)}t.endShape()}}}},melt:t=>{let e=0,a=[],n=!1;return{draw:()=>{let{enabled:o,level:r}=he();if(!n){for(let s=0;s<200;s++)a.push({x:Math.random()*t.width,y:Math.random()*t.height*.3,vx:(Math.random()-.5)*2,vy:Math.random()*2+1,size:Math.random()*8+3,hue:Math.random()*360,melt:0});n=!0}t.background(0,20),e+=.02;let i=o&&r>.01?1+r*2:1;for(let s of a){let l=Mn(s.y,e,r+.3);s.x+=s.vx*i+l*.1,s.y+=s.vy*i,s.y>t.height&&(s.y=-10,s.x=Math.random()*t.width,s.melt=0),s.melt+=.05*i;let c=s.size*(1-s.melt*.1)*(1+r);s.hue=(s.hue+2*i)%360;let m=r*20,u=bt(e+s.x*.01,.08)*m,d=bt(e+s.y*.01,.08)*m*.5,p=(220+s.hue*.2)%360,f=20+r*12,y=15+r*20;t.fill(p,f,y),t.stroke(p,f+5,y+5),t.strokeWeight(.3),t.push(),t.translate(s.x+u,s.y+d),t.rotate(s.melt*.4);let g=Math.sin(s.melt*2)*.2;t.ellipse(0,0,c*(1+g),c*(1+s.melt*.25)),t.pop()}}}},fractalGlitch:t=>{let e=0,a=0;return{draw:()=>{let{enabled:n,level:o}=he();t.background(0,8),t.translate(t.width/2,t.height/2);let r=n&&o>.01?1+o*1.3:1;e+=.008*r,a+=.04*(1+o);let i=5,s=4,l=130,c=o*15;function m(d,p,f,y=0,g=0){if(p===0||d<8)return;let b=Math.sin(a+p*.3)>.8,A=b?bt(a+p,.15)*c:0,h=Da(y,g,a,.012)*(b?.4:.1),x=(190+p*12+e*10)%360,S=22+o*10,w=16+o*18;t.stroke(x,S,w),t.strokeWeight(p*.7+o*1),t.push(),t.translate(y,g),t.rotate(f+A*.03);let E=h*.03,M=-d+h*.05;t.line(0,0,E,M),t.translate(E,M);let F=Math.PI*2/i;for(let R=0;R<i;R++){let _=F*R+e*.25+A*.01,z=d*.78,$=p-1;$>0&&z>8&&m(z,$,_,0,0)}t.pop()}let u=bt(a,.1)*c*.2;m(l*(1+o*.3),s,e+u*.02)}}},waveGlitch:t=>{let e=0,a=8,n=4,o=3,r=6,i=Math.PI*2,s=[],l=[],c=!1;return{draw:m=>{let u=!!(m&&m.isLite),d=u?n:a,p=u?r:o,{enabled:f,level:y}=he();if(t.background(0,15),e+=.08,!c){for(let h=0;h<a;h++)s[h]=Math.random()*i,l[h]=Math.random()*i;c=!0}let g=f&&y>.01?y:.1,b=y*40,A=t.height/2;for(let h=0;h<d;h++){let x=(.15+h*.05)*(h%2===0?1:-1),S=40+h*25,w=.015+h*.008,E=.02+h*.01;l[h]+=E*(1+y*.3);let M=(Math.sin(l[h])+1)/2,F=S*.3,R=S*1.5,_=F+M*(R-F);s[h]+=x*(1+y*.5),t.beginShape(),t.noFill();let z=(30+h*6+e*8)%360,$=20+y*15,G=18+y*28;t.stroke(z,$,G),t.strokeWeight(1.2+y*1.5);for(let V=0;V<t.width;V+=p){let ie=V*w+s[h]+h*.5,X=A+Math.sin(ie)*_*(1+g);X+=Math.sin(e*.3+h*.4)*10*g;let B=bt(e+V*.01+h,.06+y*.04)*b*.7,O=bt(e+V*.015+h*.5,.08)*b*.4,W=Sn(V,X,e+h,.12,b*.25),K=Mn(X,e+h*.25,y*.4)*.2;X+=O+W+K;let Z=V+B;t.vertex(Z,X)}t.endShape()}}}},sacredGeometry:t=>{let e=0;return{draw:()=>{let{enabled:a,level:n}=he();t.background(0,4),t.translate(t.width/2,t.height/2);let o=a&&n>.01?1+n*1.2:1;e+=.006*o;let r=10,i=60;for(let s=0;s<r;s++){let l=e*(1+s*.05),c=i+s*30,m=6+s*2;t.push(),t.rotate(l);let u=(180+s*8+e*10)%360,d=25+n*12,p=18+n*22;t.stroke(u,d,p),t.strokeWeight(1+s*.1+n*1.5),t.noFill(),t.beginShape();for(let f=0;f<m;f++){let y=Math.PI*2/m*f,g=c*(1+Math.sin(l*2+f)*.1*n);t.vertex(g*Math.cos(y),g*Math.sin(y))}t.endShape(t.CLOSE),t.pop()}}}},biomech:t=>{let e=0,a=[],n=!1,o=null;return{draw:r=>{let i=r?.variant==="coral"||r?.variant==="tendril"?r.variant:"biomech",s=i==="coral",l=i==="tendril",{enabled:c,level:m}=he();if(!n||o!==i){a.length=0,o=i;let d=s?12:l?6:8;for(let p=0;p<d;p++)a.push({x:t.width/(d+1)*(p+1),y:t.height/2,size:s?28+Math.random()*18:l?62+Math.random()*28:40+Math.random()*30,rotation:Math.random()*Math.PI*2,segments:s?10+Math.floor(Math.random()*7):l?5+Math.floor(Math.random()*3):8+Math.floor(Math.random()*6)});n=!0}t.background(0,6),e+=.02;let u=c&&m>.01?1+m*1.3:1;for(let d of a){d.rotation+=(s?.006:l?.012:.003)*u,t.push(),t.translate(d.x,d.y),t.rotate(d.rotation),l&&t.scale(.55,1.55),s&&t.scale(1.08,1);let p=s?(12+d.x*.05+e*3)%360:l?(285+d.x*.08+e*4)%360:(200+d.x*.1+e*5)%360,f=(s?48:l?35:18)+m*12,y=(s?28:l?24:12)+m*20;t.stroke(p,f,y),t.strokeWeight(1.5+m*2),t.noFill();let g=s?.45:l?.14:.3;t.beginShape();for(let A=0;A<d.segments;A++){let h=Math.PI*2/d.segments*A,x=Da(d.x,d.y,e+A,.05)*g,S=d.size*(1+x)*(1+m*.3);t.vertex(S*Math.cos(h),S*Math.sin(h))}t.endShape(t.CLOSE);let b=s?4:l?2:3;for(let A=0;A<b;A++){let h=d.size*(l?.2+A*.28:.3+A*.2);t.beginShape();for(let x=0;x<d.segments;x++){let S=Math.PI*2/d.segments*x+e*.1,w=Da(d.x,d.y,e+x,.08)*(s?.3:.2),E=h*(1+w);t.vertex(E*Math.cos(S),E*Math.sin(S))}t.endShape(t.CLOSE)}t.pop()}}}},dune:t=>{let e=0,a=4,n=2,o=6,r=Math.PI*2/o,i=new Float32Array(o),s=new Float32Array(o),l=new Float32Array(o),c=new Float32Array(o);for(let m=0;m<o;m++)i[m]=Math.cos(r*m),s[m]=Math.sin(r*m),l[m]=Math.cos(r*m+Math.PI/6),c[m]=Math.sin(r*m+Math.PI/6);return{draw:m=>{let u=!!(m&&m.isLite),d=u?n:a,{enabled:p,level:f}=he();t.background(0,5),e+=.03;let y=p&&f>.01?f:.1,g=t.height*.6,b=u?4:2;for(let E=0;E<d;E++){let M=30+E*20,F=.01+E*.005,R=.03+E*.01;t.beginShape(),t.noFill();let _=(25+E*3+e*2)%360,z=20+f*15,$=15+f*25;t.stroke(_,z,$),t.strokeWeight(2+f*2);for(let G=0;G<t.width;G+=b){let V=g+Math.sin(G*F+e*R+E)*M*(1+y)+Math.cos(G*F*.6+e*1.2)*M*.3*y;t.vertex(G,V)}t.endShape()}t.push(),t.translate(t.width/2,t.height*.3);let A=80+f*40,h=e*.02;t.push(),t.rotate(h);let x=(30+e*3)%360,S=15+f*10,w=20+f*20;t.stroke(x,S,w),t.strokeWeight(1.5+f*1.5),t.noFill();for(let E=0;E<o;E++){let M=A*i[E],F=A*s[E],R=A*.6*l[E],_=A*.6*c[E];t.line(M,F,R,_)}t.pop(),t.pop()}}},yinYang:t=>{let e=0,a=.03;return{draw:()=>{let{enabled:n,level:o}=he(),r=n&&o>.01?1+o*.6:1;t.colorMode(t.RGB),t.background(150,150,150),t.colorMode(t.HSB,360,100,100),t.translate(t.width/2,t.height/2),t.rotate(e);let i=Math.min(t.width,t.height)*.62,s=i/2;t.noStroke(),t.fill(0,0,100),t.circle(0,0,i),t.fill(0,0,0),t.arc(0,0,i,i,t.HALF_PI,t.PI+t.HALF_PI,t.PIE),t.fill(0,0,100),t.circle(0,-s/2,s),t.fill(0,0,0),t.circle(0,s/2,s),t.fill(0,0,0),t.circle(0,-s/2,s/4),t.fill(0,0,100),t.circle(0,s/2,s/4);let l=33e-5*r;a+=l;let c=.84*r;a>c&&(a=c),e+=a*r}}}};console.log("Umbral Vision - Efectos cargados:",Object.keys(dt));var ue=class{constructor(e={}){this.params={},this.time=0,this.elapsed=0,this._resetParams(),e&&this.setParameters(e)}_resetParams(){for(let[e,a]of Object.entries(this.constructor.schema))this.params[e]=a.default}setParameters(e){if(!e)return[];let a=this.constructor.schema,n=[];for(let[o,r]of Object.entries(e)){let i=a[o];if(!i)continue;let s;if(i.type==="boolean")s=!!r;else{if(s=Number(r),!Number.isFinite(s))continue;i.type==="int"&&(s=Math.round(s)),typeof i.min=="number"&&(s=Math.max(i.min,s)),typeof i.max=="number"&&(s=Math.min(i.max,s))}s!==this.params[o]&&(this.params[o]=s,n.push(o))}return n}getParameters(){return{...this.params}}getSchema(){return this.constructor.schema}update(e,a){this.time+=e,this.elapsed+=e}render(e){throw new Error("Effect.render() must be implemented")}onResize(e,a){}initialize(){}dispose(){}};me(ue,"schema",{});function Ho(t,e,a,n){let o=t.createShader(e);if(t.shaderSource(o,a),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS)){let r=t.getShaderInfoLog(o);throw t.deleteShader(o),new Error(`[${n}] shader compile error:
${r}
${a}`)}return o}var J=class{constructor(e,a,n,o="program"){this.gl=e,this.name=o,this.disposed=!1;let r=Ho(e,e.VERTEX_SHADER,a,`${o}:vs`),i=Ho(e,e.FRAGMENT_SHADER,n,`${o}:fs`),s=e.createProgram();if(e.attachShader(s,r),e.attachShader(s,i),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){let l=e.getProgramInfoLog(s);throw e.deleteProgram(s),e.deleteShader(r),e.deleteShader(i),new Error(`[${o}] program link error:
${l}`)}e.deleteShader(r),e.deleteShader(i),this.program=s,this.uniforms=new Map,this._introspect()}_introspect(){let e=this.gl,a=e.getProgramParameter(this.program,e.ACTIVE_UNIFORMS);for(let n=0;n<a;n++){let o=e.getActiveUniform(this.program,n);if(!o)continue;let r=o.name.replace(/\[0\]$/,"");this.uniforms.set(r,{location:e.getUniformLocation(this.program,o.name),type:o.type,size:o.size})}}use(){return this.gl.useProgram(this.program),this}has(e){return this.uniforms.has(e)}location(e){let a=this.uniforms.get(e);return a?a.location:null}set(e,a){let n=this.uniforms.get(e);if(!n||n.location===null)return this;let o=this.gl;switch(n.type){case o.FLOAT:o.uniform1f(n.location,a);break;case o.FLOAT_VEC2:o.uniform2fv(n.location,a);break;case o.FLOAT_VEC3:o.uniform3fv(n.location,a);break;case o.FLOAT_VEC4:o.uniform4fv(n.location,a);break;case o.INT:case o.BOOL:case o.SAMPLER_2D:case o.SAMPLER_CUBE:o.uniform1i(n.location,a);break;case o.INT_VEC2:o.uniform2iv(n.location,a);break;case o.INT_VEC3:o.uniform3iv(n.location,a);break;case o.INT_VEC4:o.uniform4iv(n.location,a);break;case o.FLOAT_MAT3:o.uniformMatrix3fv(n.location,!1,a);break;case o.FLOAT_MAT4:o.uniformMatrix4fv(n.location,!1,a);break;default:break}return this}dispose(){this.disposed||(this.disposed=!0,this.uniforms.clear(),this.program&&(this.gl.deleteProgram(this.program),this.program=null))}};var qo={rgba8:{internal:"RGBA8",type:"UNSIGNED_BYTE"},rgba16f:{internal:"RGBA16F",type:"HALF_FLOAT"},rgba32f:{internal:"RGBA32F",type:"FLOAT"}};function se(t,e){let a=qo[e];if(!a)return!1;let n=t[a.internal],o=t[a.type];if(n==null||o==null)return!1;let r=t.createTexture();t.bindTexture(t.TEXTURE_2D,r),t.texImage2D(t.TEXTURE_2D,0,n,1,1,0,t.RGBA,o,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST);let i=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,i),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0);let s=t.checkFramebufferStatus(t.FRAMEBUFFER);return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(i),t.deleteTexture(r),s===t.FRAMEBUFFER_COMPLETE}var te=class{constructor(e,a){this.gl=e,this.format=a.format||"rgba16f",this.filterMode=a.filter||"linear",this.needsDepth=!!a.depth,this.width=0,this.height=0,this.texture=null,this.fbo=null,this.depthBuffer=null,this.disposed=!1,this.resize(Math.max(1,a.width|0),Math.max(1,a.height|0))}resize(e,a){if(this.disposed||(e=Math.max(1,e|0),a=Math.max(1,a|0),e===this.width&&a===this.height))return;this.width=e,this.height=a;let n=this.gl;this.texture||(this.texture=n.createTexture()),this.fbo||(this.fbo=n.createFramebuffer());let o=qo[this.format],r=n[o.internal],i=n[o.type],l=!(this.format==="rgba16f"||this.format==="rgba32f")||!!(n.getExtension("OES_texture_float_linear")||n.getExtension("OES_texture_half_float_linear")),c=this.filterMode==="nearest"||!l?n.NEAREST:n.LINEAR;n.bindTexture(n.TEXTURE_2D,this.texture),n.texImage2D(n.TEXTURE_2D,0,r,e,a,0,n.RGBA,i,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,c),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,c),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,this.fbo),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.texture,0),this.needsDepth&&(this.depthBuffer||(this.depthBuffer=n.createRenderbuffer()),n.bindRenderbuffer(n.RENDERBUFFER,this.depthBuffer),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,e,a),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,this.depthBuffer),n.bindRenderbuffer(n.RENDERBUFFER,null)),n.bindFramebuffer(n.FRAMEBUFFER,null)}bind(){let e=this.gl;return e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.viewport(0,0,this.width,this.height),this}dispose(){if(this.disposed)return;this.disposed=!0;let e=this.gl;this.texture&&e.deleteTexture(this.texture),this.fbo&&e.deleteFramebuffer(this.fbo),this.depthBuffer&&e.deleteRenderbuffer(this.depthBuffer),this.texture=null,this.fbo=null,this.depthBuffer=null}};function Me(t){let e=t.createVertexArray(),a=t.createBuffer();return t.bindVertexArray(e),t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{vao:e,draw(){t.bindVertexArray(e),t.drawArrays(t.TRIANGLE_STRIP,0,4)},dispose(){t.deleteBuffer(a),t.deleteVertexArray(e)}}}function jo(t){let e=t.createVertexArray(),a=t.createBuffer();return t.bindVertexArray(e),t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{vao:e,drawInstanced(n){t.bindVertexArray(e),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,n)},dispose(){t.deleteBuffer(a),t.deleteVertexArray(e)}}}var Wa=`#version 300 es
precision highp float;
precision highp int;
`,ae=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Te=`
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
`,Ee=`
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
`,$o=`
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
`,ge=`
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
`;var Wo=`
vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
`;var Ko=`${ae}
${Te}
${Ee}
${$o}
${ge}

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
`,Yo=`#version 300 es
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

${Te}
${Ee}
${ge}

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
`,Xo=`${ae}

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
`;function Ss(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Ka(t,e,a=new Float32Array(16)){for(let n=0;n<4;n++){let o=e[n*4],r=e[n*4+1],i=e[n*4+2],s=e[n*4+3];a[n*4]=t[0]*o+t[4]*r+t[8]*i+t[12]*s,a[n*4+1]=t[1]*o+t[5]*r+t[9]*i+t[13]*s,a[n*4+2]=t[2]*o+t[6]*r+t[10]*i+t[14]*s,a[n*4+3]=t[3]*o+t[7]*r+t[11]*i+t[15]*s}return a}function Ya(t,e,a,n,o=new Float32Array(16)){let r=1/Math.tan(t/2),i=1/(a-n);return o.fill(0),o[0]=r/e,o[5]=r,o[10]=(n+a)*i,o[11]=-1,o[14]=2*n*a*i,o}function Xa(t,e,a,n=new Float32Array(16)){let o=t[0]-e[0],r=t[1]-e[1],i=t[2]-e[2],s=Math.hypot(o,r,i)||1;o/=s,r/=s,i/=s;let l=a[1]*i-a[2]*r,c=a[2]*o-a[0]*i,m=a[0]*r-a[1]*o;s=Math.hypot(l,c,m)||1,l/=s,c/=s,m/=s;let u=r*m-i*c,d=i*l-o*m,p=o*c-r*l;return n[0]=l,n[1]=u,n[2]=o,n[3]=0,n[4]=c,n[5]=d,n[6]=r,n[7]=0,n[8]=m,n[9]=p,n[10]=i,n[11]=0,n[12]=-(l*t[0]+c*t[1]+m*t[2]),n[13]=-(u*t[0]+d*t[1]+p*t[2]),n[14]=-(o*t[0]+r*t[1]+i*t[2]),n[15]=1,n}function Qo(t,e=new Float32Array(16)){let a=Math.cos(t),n=Math.sin(t);return e.set(Ss()),e[0]=a,e[2]=-n,e[8]=n,e[10]=a,e}function Ne(t){let e=t>>>0;return function(){e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function At(t,e){return Number.isFinite(Number(t))?Number(t):e}var de=class{constructor(){this.kickPos=0,this.kickVel=0,this.flowPhase=0}update(e,a,n,o,r=1){let i=n.effects?.[o]||{},s=At(i.kick,1),l=At(i.mid,1),c=n.kick||{};r>0&&a?.kickTrigger&&(this.kickVel+=At(a.kickStrength,1)*At(c.depth,.7)*s*6*r);let m=At(c.spring,18),u=At(c.damping,4.5);this.kickVel+=(-m*this.kickPos-u*this.kickVel)*e,this.kickPos+=this.kickVel*e,this.kickPos=Math.max(-1.2,Math.min(1.2,this.kickPos));let d=At(a?.midFlow,0)*l*r;return this.flowPhase+=e*(.18+d*At(n.midFlow?.waveSpeed,.8)*1.6),this}};var Hn=Math.PI*2,qn={density:{type:"number",default:.9,min:.1,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.62,min:0,max:2,label:"Amplitud",group:"Movimiento"},complexity:{type:"number",default:.62,min:0,max:1,label:"Complejidad",group:"Forma"},turbulence:{type:"number",default:.55,min:0,max:1.5,label:"Turbulencia",group:"Movimiento"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.68,min:.2,max:4,label:"Glow",group:"Apariencia"},particleSize:{type:"number",default:1,min:.4,max:3,label:"Tama\xF1o",group:"Forma"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.98,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},wc=Object.freeze(["membrane","torus","ribbon","smoke","swarm","vortex"]),Ms=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function Ts(t,e,a=1){let n=e*e,o=new Float32Array(n*4),r=new Float32Array(n*4),i=new Float32Array(n*4),s=Ne(a|0||1),l=t|0;for(let c=0;c<e;c++)for(let m=0;m<e;m++){let u=(c*e+m)*4,d=(m+.5+c*.61803398875)%e/e,p=(c+.5)/e*2-1,f=d*Hn,y=s(),g=s(),b=s(),A,h,x;if(l===1){let w=p*Math.PI,E=1.05+.1*Math.sin(f*3),M=.42,F=E+M*Math.cos(w+Math.sin(f*2)*.18);A=Math.cos(f)*F,h=M*Math.sin(w)+.08*Math.sin(f*4),x=Math.sin(f)*F}else if(l===2){let w=p*1.25,E=f+w,M=1.22+.16*Math.cos(p*Math.PI*2.2);A=Math.cos(E)*M,h=p*1.65+.16*Math.sin(f*2+p*2.4),x=Math.sin(E)*M}else if(l===3){let E=1.08+(Math.sin(f*3+p*5)*.24+Math.sin(f*7-p*2.2)*.12)+.2*Math.cos(p*Math.PI*1.4);A=Math.cos(f)*E+.16*Math.sin(p*8+f*2),h=p*1.75+.22*Math.sin(f*4+p*3),x=Math.sin(f)*E+.12*Math.cos(p*7-f*1.6)}else if(l===4){let w=Math.floor(d*3),E=f*3+p*.9+w*2.1,M=.92+.34*Math.cos(p*Math.PI*2)+w*.1;A=Math.cos(E)*M+.24*Math.sin(w*2.1+p*3),h=p*1.35+.34*Math.sin(d*Hn*5+w)+(w-1)*.35,x=Math.sin(E)*M+.24*Math.cos(w*1.7-p*2.4)}else if(l===5){let E=Math.floor(d*9),M=d*9-E,F=p*.5+.5,R=E*(Hn/9)+F*6.4+(M-.5)*.26,_=.22+F*1.32+(M-.5)*.08+Math.sin(F*12+E)*.025;A=Math.cos(R)*_,h=p*.045+Math.sin(R*2)*.018,x=Math.sin(R)*_}else{let w=Math.sin(f*3+p*2.2)*.2+Math.sin(f*5-p*1.7)*.07,E=1.28+.3*Math.cos(p*Math.PI*.92)+w;A=Math.cos(f)*E+.1*Math.sin(f*4+p*3),h=p*1.95+.2*Math.sin(f*2+p*3.4),x=Math.sin(f)*E}o[u]=A,o[u+1]=h,o[u+2]=x,o[u+3]=(d+p*.08+1)%1;let S=.035;i[u]=A+(s()-.5)*S,i[u+1]=h+(s()-.5)*S,i[u+2]=x+(s()-.5)*S,i[u+3]=s()*.7,r[u]=(y-.5)*.08,r[u+1]=(g-.5)*.08,r[u+2]=(b-.5)*.08,r[u+3]=y}return{home:o,pos:i,vel:r}}var da=class extends ue{constructor(e,a={}){if(super(a),this.renderer=e,this.particleSize=e.quality.particleSize,this.particleCount=this.particleSize*this.particleSize,this.gl=e.gl,this.sceneFormat=se(this.gl,"rgba16f")?"rgba16f":"rgba8",this.simFormat=se(this.gl,"rgba32f")?"rgba32f":se(this.gl,"rgba16f")?"rgba16f":null,this.programs=[],this.state=null,this.homeTexture=null,this.sceneTarget=null,this.sprite=null,this.fullscreen=null,this.viewProj=new Float32Array(16),this.eye=[0,0,4.8],this.lightPos=[2.2,1.8,2.4],this.lastAudio=null,this.motion=new de,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickImpulse:0},!this.simFormat)throw new Error("WebGL 2 sin soporte de render a texturas float (se requiere EXT_color_buffer_float)");this._initialize()}_initialize(){let e=this.gl;this.updateProgram=new J(e,`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,Ko,"fluid:update"),this.renderProgram=new J(e,Yo,Xo,"fluid:render"),this.programs.push(this.updateProgram,this.renderProgram),this.sprite=jo(e),this.fullscreen=Me(e),this.sceneTarget=new te(e,{width:this.renderer.width,height:this.renderer.height,format:this.sceneFormat,filter:"linear"}),this._createHomeAndState()}_createHomeAndState(){let e=this.gl,a=this.particleSize,n=Ts(this.params.variant|0,a,this.params.seed|0||1);this.homeTexture=this._createTexture(a,n.home);let o=this._createTexture(a,n.pos),r=this._createTexture(a,n.vel),i=this._createTexture(a,null),s=this._createTexture(a,null),l=e.createFramebuffer();this.state={fbo:l,posA:o,velA:r,posB:i,velB:s,read:"a"},e.bindFramebuffer(e.FRAMEBUFFER,l),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),e.bindFramebuffer(e.FRAMEBUFFER,null)}_createTexture(e,a){let n=this.gl,o=n.createTexture(),r=n.FLOAT;return n.bindTexture(n.TEXTURE_2D,o),n.texImage2D(n.TEXTURE_2D,0,this.simFormat==="rgba32f"?n.RGBA32F:n.RGBA16F,e,e,0,n.RGBA,r,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindTexture(n.TEXTURE_2D,null),o}initialize(){}setParameters(e){let a=super.setParameters(e);return(a.includes("seed")||a.includes("variant"))&&this.state&&this._rebuildState(),a}_rebuildState(){this._destroyState(),this._createHomeAndState()}_destroyState(){let e=this.gl;this.state&&(e.deleteTexture(this.state.posA),e.deleteTexture(this.state.posB),e.deleteTexture(this.state.velA),e.deleteTexture(this.state.velB),e.deleteFramebuffer(this.state.fbo),this.state=null),this.homeTexture&&(e.deleteTexture(this.homeTexture),this.homeTexture=null)}update(e,a=Ms){super.update(e,a),this.lastAudio=a;let n=this.params,o=n.audio>0&&a.enabled?n.audio:0,r=Q(),i=r.effects?.fluidFields||{},s=this.motion.update(e,a,r,"fluidFields",o),l=(a.bassBody||0)*o*Number(i.body??1),c=(a.midFlow||0)*o*Number(i.mid??1),m=(a.highShimmer||0)*o*Number(i.high??1),u=(a.rms||0)*o,d=s.kickPos*Number(i.kick??1),p=a.kickTrigger?(a.kickStrength||1)*Number(i.kick??1):0;this.signals={body:l,mid:c,high:m,rms:u,kickPos:d,kickImpulse:p},this._stepSimulation(Math.min(.033,Math.max(0,e)),a);let f=this.time,y=this.renderer.pointer||{x:0,y:0},g=d*Number(r.kick?.cameraDolly??.03)*8,b=l*Number(r.bassBody?.scale??.05)*2;if((n.variant|0)===5){let S=3.2-g*.6-b*.3,w=f*.22+y.x*.3;this.eye=[Math.sin(w)*S*.2,3.4+Math.sin(f*.07)*.18+y.y*.4,Math.cos(w)*S*.2]}else{let S=4.9-g-b+Math.sin(f*.09)*.35,w=f*.11+s.flowPhase*.12+y.x*.22;this.eye=[Math.sin(w)*S,Math.sin(f*.07)*1.15+y.y*.9+d*.3,Math.cos(w)*S]}let A=(n.variant|0)===5?[0,0,-1]:[0,1,0],h=Xa(this.eye,[0,0,0],A),x=Ya(55*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,40);Ka(x,h,this.viewProj),this.lightPos=[Math.sin(f*.23)*2.6,1.7+Math.cos(f*.17)*.9,Math.cos(f*.23)*2.8]}_stepSimulation(e,a){let n=this.gl,o=this.state,r=this.params,i=this.signals,s=o.read==="a"?o.posA:o.posB,l=o.read==="a"?o.velA:o.velB,c=o.read==="a"?o.posB:o.posA,m=o.read==="a"?o.velB:o.velA;n.bindFramebuffer(n.FRAMEBUFFER,o.fbo),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,c,0),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT1,n.TEXTURE_2D,m,0),n.viewport(0,0,this.particleSize,this.particleSize),n.disable(n.BLEND),n.disable(n.DEPTH_TEST);let u=(r.variant|0)===5;this.updateProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uTime",this.time).set("uDt",e).set("uSpeed",r.speed*(u?.55:1)).set("uAmplitude",r.amplitude*(u?.22:1)).set("uComplexity",r.complexity).set("uTurbulence",r.turbulence*(u?.18:1)).set("uVortex",u?1:0).set("uAudioBass",i.body).set("uAudioMid",i.mid).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uKickImpulse",i.kickImpulse).set("uAudioAmount",1),this._bindTexture(s,0),this._bindTexture(l,1),this._bindTexture(this.homeTexture,2),this.fullscreen.draw(),n.bindFramebuffer(n.FRAMEBUFFER,null),o.read=o.read==="a"?"b":"a"}_bindTexture(e,a){let n=this.gl;n.activeTexture(n.TEXTURE0+a),n.bindTexture(n.TEXTURE_2D,e)}render(e){let a=this.gl,n=this.params,o=this.state,r=this.signals,i=o.read==="a"?o.posA:o.posB,s=o.read==="a"?o.velA:o.velB;this.sceneTarget.bind(),a.clearColor(0,0,0,1),a.clear(a.COLOR_BUFFER_BIT),a.enable(a.BLEND),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ONE),a.disable(a.DEPTH_TEST),a.disable(a.CULL_FACE);let l=Math.max(1,Math.floor(this.particleCount*n.density)),c=[this.sceneTarget.width,this.sceneTarget.height];this.renderProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uViewProj",this.viewProj).set("uResolution",c).set("uTime",this.time).set("uPointSize",n.particleSize*((n.variant|0)===5?.5:1.95)).set("uOpacity",(n.variant|0)===5?.6:.62).set("uGlow",n.glow*((n.variant|0)===5?1.4:1)).set("uHue",n.hue).set("uSaturation",n.saturation).set("uStretch",e.quality.trailLength*((n.variant|0)===5?.25:1)).set("uLightPos",this.lightPos).set("uLightPower",1.35+r.rms*.8).set("uAudioHigh",r.high).set("uAudioRms",r.rms).set("uKick",r.kickPos).set("uVortex",(n.variant|0)===5?1:0).set("uAudioAmount",1),this._bindTexture(i,0),this._bindTexture(s,1),this._bindTexture(this.homeTexture,2),this.sprite.drawInstanced(l),a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null)}setAudioFeatures(e){this.lastAudio=e}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.3,bloomKnee:.26,exposure:e.exposure,vignette:.55,grain:.028,aberration:.014,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,a){this.sceneTarget&&this.sceneTarget.resize(e,a)}dispose(){for(let e of this.programs)e.dispose();this.programs=[],this.sprite&&this.sprite.dispose(),this.fullscreen&&this.fullscreen.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this._destroyState(),this.sprite=null,this.fullscreen=null,this.sceneTarget=null}};me(da,"schema",qn);var Qa=class{constructor(e,a){this.gl=e,this.vao=e.createVertexArray(),this.buffers=[],this.vertexCount=a.positions.length/3,this.indexCount=a.indices.length,e.bindVertexArray(this.vao),this.positionBuffer=this._buffer(e.ARRAY_BUFFER,a.positions,3),this.normalBuffer=this._buffer(e.ARRAY_BUFFER,a.normals,3,1),this.uvBuffer=this._buffer(e.ARRAY_BUFFER,a.uvs,2,2),this.indexBuffer=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer),e.bufferData(e.ELEMENT_ARRAY_BUFFER,a.indices,e.STATIC_DRAW),this.buffers.push(this.indexBuffer),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)}_buffer(e,a,n,o=0){let r=this.gl,i=r.createBuffer();return r.bindBuffer(e,i),r.bufferData(e,a,r.STATIC_DRAW),r.enableVertexAttribArray(o),r.vertexAttribPointer(o,n,r.FLOAT,!1,0,0),this.buffers.push(i),i}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawElements(e.TRIANGLES,this.indexCount,e.UNSIGNED_INT,0),e.bindVertexArray(null)}dispose(){let e=this.gl;for(let a of this.buffers)e.deleteBuffer(a);this.buffers=[],e.deleteVertexArray(this.vao),this.vao=null}};var Jo=`#version 300 es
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

${Ee}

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
`,Zo=`${ae}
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

${Ee}
${ge}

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
`;var Xe=Math.PI*2;function jn(t,e,a){let n=Math.max(24,t.segmentsU??240),o=Math.max(8,t.segmentsV??56),r=t.twist??0,i=t.seed??1,l=Ne(i)()*Xe,c=n*o,m=new Float32Array(c*3),u=new Float32Array(c*3),d=new Float32Array(c*2),p=new Uint32Array(n*o*6),f=.001,y=[0,1,0];for(let b=0;b<o;b++){let A=b/o,h=A*Xe;for(let x=0;x<n;x++){let S=x/n,w=(b*n+x)*3,E=(b*n+x)*2,M=e(S),F=e(S+f),R=F[0]-M[0],_=F[1]-M[1],z=F[2]-M[2],$=Math.hypot(R,_,z)||1;R/=$,_/=$,z/=$;let G=_*y[2]-z*y[1],V=z*y[0]-R*y[2],ie=R*y[1]-_*y[0],X=Math.hypot(G,V,ie);X<1e-4&&(G=_*0-z*1,V=z*1-R*0,ie=R*0-_*1,X=Math.hypot(G,V,ie)||1),G/=X,V/=X,ie/=X;let B=_*ie-z*V,O=z*G-R*ie,W=R*V-_*G,K=h+r*S*Xe,Z=Math.cos(K),fe=Math.sin(K),Ce=a(S,h,l),Ie=G*Z+B*fe,Pe=V*Z+O*fe,re=ie*Z+W*fe;m[w]=M[0]+Ie*Ce,m[w+1]=M[1]+Pe*Ce,m[w+2]=M[2]+re*Ce,u[w]=Ie,u[w+1]=Pe,u[w+2]=re,d[E]=S,d[E+1]=A}}let g=0;for(let b=0;b<o;b++){let A=(b+1)%o;for(let h=0;h<n;h++){let x=(h+1)%n,S=b*n+h,w=b*n+x,E=A*n+h,M=A*n+x;p[g++]=S,p[g++]=E,p[g++]=w,p[g++]=w,p[g++]=E,p[g++]=M}}return{positions:m,normals:u,uvs:d,indices:p}}function Fs(t){let e=Math.max(24,t.segmentsU??240),a=Math.max(12,t.segmentsV??56),n=t.scale??.95,o=t.seed??1,r=Ne(o)()*Xe,i=e*a,s=new Float32Array(i*3),l=new Float32Array(i*3),c=new Float32Array(i*2),m=new Uint32Array(e*(a-1)*6);for(let d=0;d<a;d++){let p=d/(a-1),f=p*Math.PI,y=Math.sin(f),g=Math.cos(f);for(let b=0;b<e;b++){let A=b/e,h=A*Xe,x=1+.16*Math.sin(h*3+r)*Math.sin(f*2)+.1*Math.sin(h*5-f*3+r*.7)+.06*Math.sin(h*8+f*4),S=n*.9*x,w=(d*e+b)*3,E=(d*e+b)*2,M=y*Math.cos(h),F=g,R=y*Math.sin(h);s[w]=M*S,s[w+1]=F*S,s[w+2]=R*S,l[w]=M,l[w+1]=F,l[w+2]=R,c[E]=A,c[E+1]=p}}let u=0;for(let d=0;d<a-1;d++)for(let p=0;p<e;p++){let f=(p+1)%e,y=d*e+p,g=d*e+f,b=(d+1)*e+p,A=(d+1)*e+f;m[u++]=y,m[u++]=b,m[u++]=g,m[u++]=g,m[u++]=b,m[u++]=A}return{positions:s,normals:l,uvs:c,indices:m}}function ei(t={}){let e=t.variant|0,a=t.scale??.95,n=t.tube??.24;return e===1?Fs(t):e===2?jn(t,o=>{let r=o*Xe;return[(Math.sin(2*r)+.8*Math.sin(5*r))*a*.72,(Math.cos(3*r)+.5*Math.cos(7*r))*a*.72,Math.sin(4*r)*a*.9]},(o,r,i)=>{let s=o*Xe;return n*1.15*(1+.3*Math.sin(s*9+i)+.18*Math.sin(s*17-r*3))}):e===3?jn(t,o=>{let r=o*Xe;return[Math.sin(r)*a*1.1,(Math.cos(r)*.45+.25*Math.sin(4*r))*a,Math.cos(2*r)*a*.9]},(o,r,i)=>{let s=o*Xe,l=.5+.5*Math.sin(s*24+i);return n*(.72+.42*l+.12*Math.sin(r*4+i))}):jn(t,o=>{let r=o*Xe;return[(Math.sin(r)+2*Math.sin(2*r))*a,(Math.cos(r)-2*Math.cos(2*r))*a,-Math.sin(3*r)*a]},(o,r,i)=>{let s=o*Xe;return n*(1+.22*Math.sin(s*3+r*2+i)+.1*Math.sin(s*5-r*3+i*.7))})}var $n={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.26,min:0,max:.9,label:"Deformaci\xF3n",group:"Forma"},frequency:{type:"number",default:1.35,min:.3,max:4,label:"Frecuencia",group:"Forma"},twist:{type:"number",default:0,min:0,max:1,label:"Torsi\xF3n",group:"Forma"},hue:{type:"number",default:.53,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.95,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},opacity:{type:"number",default:.85,min:.05,max:1,label:"Opacidad",group:"Apariencia"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:3,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Ja=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,bassBody:0,midFlow:0,highShimmer:0,kick:0,kickTrigger:!1,kickStrength:0}),ti={lite:{u:170,v:42},high:{u:260,v:60},ultra:{u:360,v:84}},fa=class extends ue{constructor(e,a={}){super(a),this.renderer=e,this.gl=e.gl,this.sceneFormat=se(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new te(this.gl,{width:e.width,height:e.height,format:this.sceneFormat}),this.program=new J(this.gl,Jo,Zo,"organic:render"),this.mesh=null,this.model=new Float32Array(16),this.viewProj=new Float32Array(16),this.eye=[0,1.5,7],this.lastAudio=Ja,this.motion=new de,this._buildMesh()}_buildMesh(){let e=ti[this.renderer.quality.name]||ti.high,a=ei({segmentsU:e.u,segmentsV:e.v,tube:.26,scale:.95,twist:this.params.twist,seed:this.params.seed|0,variant:this.params.variant|0});this.mesh&&this.mesh.dispose(),this.mesh=new Qa(this.gl,a),this.vertexCount=this.mesh.vertexCount,this.triangleCount=this.mesh.indexCount/3}setParameters(e){let a=super.setParameters(e);return this.mesh&&(a.includes("seed")||a.includes("twist")||a.includes("variant"))&&this._buildMesh(),a}setAudioFeatures(e){this.lastAudio=e||Ja}update(e,a=Ja){super.update(e,a),this.lastAudio=a;let n=this.params,o=this.time,r=Q(),i=n.audio>0&&a.enabled?n.audio:0,s=r.effects?.organicStructures||{},l=(a.bassBody||0)*i*Number(s.body??1),c=this.motion.update(e,a,r,"organicStructures",i),m=c.kickPos*Number(s.kick??1),u=this.renderer.pointer||{x:0,y:0},d=m*Number(r.kick?.cameraDolly??.03)*8,p=l*Number(r.bassBody?.scale??.05)*2,f=7.1+Math.sin(o*.085)*.45-d-p,y=o*.09*n.speed+c.flowPhase*.12+u.x*.2;this.eye=[Math.sin(y)*f,1.35+Math.sin(o*.07)*1.1-u.y*.8,Math.cos(y)*f];let g=Xa(this.eye,[0,0,0],[0,1,0]),b=Ya(52*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,60);Ka(b,g,this.viewProj);let A=o*.055*n.speed+c.flowPhase*.1+(n.seed|0)*.01;Qo(A,this.model)}render(){let e=this.gl,a=this.params,n=this.lastAudio||Ja,o=a.audio>0&&n.enabled?a.audio:0,r=Q(),i=r.effects?.organicStructures||{},s=this.motion,l=(n.bassBody||0)*o*Number(i.body??1),c=(n.midFlow||0)*o*Number(i.mid??1),m=s.kickPos*Number(i.kick??1);this.sceneTarget.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.SRC_ALPHA,e.ONE),this.program.use().set("uViewProj",this.viewProj).set("uModel",this.model).set("uTime",this.time).set("uAmplitude",a.amplitude).set("uFrequency",a.frequency).set("uSeed",(a.seed|0)%997).set("uHue",a.hue).set("uSaturation",a.saturation).set("uGlow",a.glow).set("uOpacity",a.opacity).set("uCamPos",this.eye).set("uKick",m*o).set("uBody",l).set("uMidFlow",c).set("uHighShimmer",(n.highShimmer||0)*o*Number(i.high??1)*Number(r.highShimmer?.porosity??1)).set("uFlowPhase",s.flowPhase).set("uWaveAmp",Number(r.midFlow?.waveAmp??.12)).set("uTwist",Number(r.midFlow?.twist??.22)*Math.sin(s.flowPhase*.35)).set("uMicroDisplace",Number(r.highShimmer?.microDisplace??.012)).set("uScale",1+m*o*.12+l*Number(r.bassBody?.scale??.05)),this.mesh.draw(),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.3,bloomKnee:.24,exposure:e.exposure,vignette:.5,grain:.022,aberration:.012,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,a){this.sceneTarget&&this.sceneTarget.resize(e,a)}dispose(){this.program&&this.program.dispose(),this.mesh&&this.mesh.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.mesh=null,this.sceneTarget=null}};me(fa,"schema",$n);var ve=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,ai=`${ae}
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
`,ni=`${ae}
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
`,oi=`${ae}
${Te}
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
`,ii=`${ae}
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
`,ri=`${ae}
in vec2 vUv;
uniform sampler2D uSource;
out vec4 outColor;
void main() {
  outColor = texture(uSource, vUv);
}
`,si=`${ae}
${Te}
${Wo}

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
`;var li=ve,ci=`${ae}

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

${ge}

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
`;var Yn={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},power:{type:"number",default:7.6,min:3,max:12,label:"Potencia",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.5,label:"Warp",group:"Forma"},detail:{type:"number",default:.55,min:0,max:1,label:"Detalle",group:"Forma"},hue:{type:"number",default:.58,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.85,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.58,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.88,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:5,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Wn=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function Kn(t){let e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]}function ui(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}var pa=class extends ue{constructor(e,a={}){super(a),this.renderer=e,this.gl=e.gl,this.sceneFormat=se(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new te(this.gl,{width:e.width,height:e.height,format:this.sceneFormat}),this.quad=Me(this.gl),this.program=new J(this.gl,li,ci,"math:raymarch"),this.lastAudio=Wn,this.motion=new de,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this.camera={pos:[0,0,3.4],right:[1,0,0],up:[0,1,0],forward:[0,0,-1]}}setAudioFeatures(e){this.lastAudio=e||Wn}update(e,a=Wn){super.update(e,a),this.lastAudio=a;let n=this.params,o=this.time,r=this.renderer.pointer||{x:0,y:0},i=n.audio>0&&a.enabled?n.audio:0,s=Q(),l=s.effects?.mathematicalForms||{},c=this.motion.update(e,a,s,"mathematicalForms",i),m=(a.bassBody||0)*i*Number(l.body??1),u=(a.midFlow||0)*i*Number(l.mid??1),d=(a.highShimmer||0)*i*Number(l.high??1),p=(a.rms||0)*i,f=c.kickPos*Number(l.kick??1);this.signals={body:m,mid:u,high:d,rms:p,kickPos:f,kickFlash:a.kickFlash||0};let g=3.35-f*Number(s.kick?.cameraDolly??.03)*8-m*.5+Math.sin(o*.1)*.16,b=o*.12*n.speed+c.flowPhase*.16+r.x*.25+(n.seed|0)*.013,A=Math.sin(o*.09)*1.6+r.y*.9+u*.4,h=[Math.cos(b)*g,A,Math.sin(b)*g],x=Kn([-h[0],-h[1]*.55,-h[2]]),S=Kn(ui(x,[0,1,0])),w=Kn(ui(S,x)),E=u*.42+(a.kickFlash||0)*.12,M=Math.cos(E),F=Math.sin(E),R=[S[0]*M+w[0]*F,S[1]*M+w[1]*F,S[2]*M+w[2]*F],_=[w[0]*M-S[0]*F,w[1]*M-S[1]*F,w[2]*M-S[2]*F];this.camera={pos:h,right:R,up:_,forward:x}}getDetail(){let a=this.renderer.quality.name==="lite"?-16:0,n=Math.round(56+this.params.detail*64)+a,o=4+Math.round(this.params.detail*2);return{steps:Math.max(32,Math.min(120,n)),iterations:Math.max(3,Math.min(6,o))}}render(){let e=this.gl,a=this.params,n=this.signals,o=this.getDetail();this.sceneTarget.bind(),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let r=this.camera;this.program.use().set("uResolution",[this.sceneTarget.width,this.sceneTarget.height]).set("uTime",this.time).set("uSpeed",a.speed).set("uPower",a.power).set("uWarp",a.warp).set("uHue",a.hue).set("uSaturation",a.saturation).set("uGlow",a.glow).set("uSeed",(a.seed|0)%1e3*.01).set("uVariant",a.variant|0).set("uSteps",o.steps).set("uIterations",o.iterations).set("uCamPos",r.pos).set("uCamRight",r.right).set("uCamUp",r.up).set("uCamForward",r.forward).set("uTanHalfFov",Math.tan(48*Math.PI/360)).set("uAudioBass",n.body).set("uAudioMid",n.mid).set("uAudioHigh",n.high).set("uAudioRms",n.rms).set("uKick",n.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.42,bloomKnee:.25,exposure:e.exposure,vignette:.55,grain:.02,aberration:.016,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,a){this.sceneTarget&&this.sceneTarget.resize(e,a)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};me(pa,"schema",Yn);var mi=ve,di=`${ae}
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

${Te}
${Ee}
${ge}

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
`;var Qn={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},decay:{type:"number",default:.93,min:.7,max:.998,label:"Persistencia",group:"Forma"},zoom:{type:"number",default:.55,min:0,max:1,label:"Zoom",group:"Forma"},rotation:{type:"number",default:.45,min:-1,max:1,label:"Rotaci\xF3n",group:"Forma"},warp:{type:"number",default:.55,min:0,max:1.5,label:"Distorsi\xF3n",group:"Forma"},density:{type:"number",default:.3,min:.05,max:1.5,label:"Densidad",group:"Forma"},hue:{type:"number",default:.62,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.85,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.7,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:9,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Xn=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),ha=class extends ue{constructor(e,a={}){super(a),this.renderer=e,this.gl=e.gl;let n=se(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=n,this.targets=[new te(this.gl,{width:e.width,height:e.height,format:n}),new te(this.gl,{width:e.width,height:e.height,format:n})],this.index=0,this.quad=Me(this.gl),this.program=new J(this.gl,mi,di,"temporal:feedback"),this.lastAudio=Xn,this.motion=new de,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this._clearTargets()}_clearTargets(){let e=this.gl;for(let a of this.targets)a.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null)}setAudioFeatures(e){this.lastAudio=e||Xn}update(e,a=Xn){super.update(e,a),this.lastAudio=a,this.dt=e;let n=this.params,o=n.audio>0&&a.enabled?n.audio:0,r=Q(),i=r.effects?.temporalVeil||{},s=this.motion.update(e,a,r,"temporalVeil",o);this.signals={body:(a.bassBody||0)*o*Number(i.body??1),mid:(a.midFlow||0)*o*Number(i.mid??1),high:(a.highShimmer||0)*o*Number(i.high??1),rms:(a.rms||0)*o,kickPos:s.kickPos*Number(i.kick??1),kickFlash:(a.kickFlash||0)*Number(i.kick??1)}}render(){let e=this.gl,a=this.params,n=this.signals,o=this.targets[this.index],r=this.targets[1-this.index];r.bind(),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uPrev",0).set("uResolution",[r.width,r.height]).set("uTime",this.time).set("uDt",Math.min(.05,this.dt||1/60)).set("uDecay",a.decay).set("uZoom",a.zoom*a.speed*(1+n.body*.7+n.kickPos*.5)).set("uRotation",a.rotation*a.speed*(1+n.mid*.7+n.kickFlash*.2)).set("uWarp",a.warp).set("uDensity",a.density*(1+n.body*.4+n.kickPos*.3)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uGlow",a.glow).set("uSeed",(a.seed|0)%1e3).set("uVariant",a.variant|0).set("uAudioBass",n.body).set("uAudioMid",n.mid).set("uAudioHigh",n.high).set("uAudioRms",n.rms).set("uKick",n.kickPos).set("uAudioAmount",1),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,o.texture),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null),this.index=1-this.index}getSceneTarget(){return this.targets[this.index]}getPostParams(){let e=this.params,a=(e.variant|0)===4;return{bloomStrength:e.bloom,bloomThreshold:a?.72:.34,bloomKnee:a?.18:.24,exposure:e.exposure,vignette:a?.5:.62,grain:a?.055:.018,aberration:a?.02:.008,time:this.time}}onResize(e,a){for(let n of this.targets)n.resize(e,a);this._clearTargets()}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose();for(let e of this.targets)e.dispose();this.program=null,this.quad=null,this.targets=[]}};me(ha,"schema",Qn);var fi=`${Wa}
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
`,pi=`${ae}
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

${ge}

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
`;var hi=Object.freeze(["flower","geometry","mandala"]),it=Math.PI*2;function gi(t){return Math.max(36,Math.min(220,Math.round(t*240)))}function Rs(){let t=[],e=[];return{line(a,n,o,r,i=.5){t.push(a,n,o,r),e.push(i)},circle(a,n,o,r=.5,i=gi(o)){let s=Math.max(3,i|0);for(let l=0;l<s;l++){let c=l/s*it,m=(l+1)/s*it;this.line(a+Math.cos(c)*o,n+Math.sin(c)*o,a+Math.cos(m)*o,n+Math.sin(m)*o,r)}},polygon(a,n,o,r,i,s=.5){let l=Math.max(3,r|0),c=[];for(let m=0;m<l;m++){let u=m/l*it+i;c.push([a+Math.cos(u)*o,n+Math.sin(u)*o])}for(let m=0;m<c.length;m++){let u=c[m],d=c[(m+1)%c.length];this.line(u[0],u[1],d[0],d[1],s)}return c},result(){let a=e.length,n=new Float32Array(a);for(let o=0;o<a;o++)n[o]=a<=1?0:o/(a-1);return{positions:new Float32Array(t),params:new Float32Array(e),orders:n,count:t.length/2,lineCount:a}}}}function ks(t,{layers:e,points:a,radius:n,phase:o}){t.circle(0,0,n,.12,192);for(let r=0;r<e;r++){let i=n*(.3+r*.16),s=o*.12+r*.11;for(let l=0;l<a;l++){let c=s+l/a*it;t.circle(Math.cos(c)*i,Math.sin(c)*i,i,.24+r*.035,gi(i))}}for(let r=0;r<a;r++){let i=o+r/a*it;t.line(0,0,Math.cos(i)*n,Math.sin(i)*n,.72)}for(let r=0;r<a;r++){let i=o+r/a*it;t.circle(Math.cos(i)*n,Math.sin(i)*n,n*.075,.82,36)}}function Cs(t,{layers:e,points:a,radius:n,phase:o}){let r=Math.max(3,a),i=Math.max(3,Math.min(6,e+1)),s=[];for(let m=0;m<i;m++){let u=n*(.16+m/(i-1)*.84),d=o+m*(it/r)*.18;s.push(t.polygon(0,0,u,r,d,.15+m*.03))}s.forEach((m,u)=>{for(let d=0;d<m.length;d++)for(let p=d+1;p<m.length;p++)(u===s.length-1||(p-d)%2===1)&&t.line(m[d][0],m[d][1],m[p][0],m[p][1],.48+u*.045)});for(let m=1;m<s.length;m++){let u=s[m-1],d=s[m];for(let p=0;p<u.length;p++){let f=u[p];for(let y of[-1,0,1]){let g=d[(p+y+d.length)%d.length];t.line(f[0],f[1],g[0],g[1],.58+m*.04)}}}let l=s[s.length-1]||[],c=Math.max(2,Math.floor(r/2));for(let m=0;m<l.length;m++){let u=l[m],d=l[(m+c)%l.length];t.line(0,0,u[0],u[1],.7),t.line(u[0],u[1],d[0],d[1],.62)}t.circle(0,0,n*1.015,.1,192)}function Ps(t,{layers:e,points:a,radius:n,phase:o}){let r=Math.max(4,a),i=[];for(let l=0;l<e;l++){let c=n*(.24+l*.17),m=o+l*(it/r)*.34;i.push(t.polygon(0,0,c,r,m,.14+l*.03))}for(let l=1;l<i.length;l++){let c=i[l-1],m=i[l],u=Math.min(c.length,m.length);for(let d=0;d<u;d++)t.line(c[d][0],c[d][1],m[d][0],m[d][1],.52+l*.04)}let s=i[i.length-1]||[];for(let l=0;l<s.length;l++)t.line(0,0,s[l][0],s[l][1],.68);for(let l=0;l<s.length;l++){let c=o+l/r*it+(r%2?0:Math.PI/r);t.circle(Math.cos(c)*n,Math.sin(c)*n,n*.09,.82,40)}t.circle(0,0,n,.1,160)}function bi(t={}){let e=Math.max(0,Math.min(hi.length-1,t.pattern|0)),a=Math.max(1,Math.min(6,t.layers|0||3)),n=Math.max(4,Math.min(32,t.points|0||12)),o=Math.max(.2,Number(t.radius)||1),i=((t.seed|0||1)>>>0)%1e3/1e3*it,s=Rs();return e===0?ks(s,{layers:a,points:n,radius:o,phase:i}):e===1?Cs(s,{layers:a,points:n,radius:o,phase:i}):Ps(s,{layers:a,points:n,radius:o,phase:i}),s.result()}var Jn={pattern:{type:"int",default:1,min:0,max:2,label:"Patr\xF3n (flor \xB7 ret\xEDcula \xB7 m\xE1ndala)",group:"Forma"},layers:{type:"int",default:4,min:1,max:6,label:"Capas",group:"Forma"},points:{type:"int",default:6,min:4,max:32,label:"Puntos",group:"Forma"},density:{type:"number",default:.92,min:.2,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},complexity:{type:"number",default:.55,min:0,max:1,label:"Complejidad",group:"Movimiento"},lineWidth:{type:"number",default:1.45,min:.4,max:3,label:"Grosor",group:"Apariencia"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.55,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.25,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.92,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:5,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}};var Ls=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),ga=class extends ue{constructor(e,a={}){super(a),this.renderer=e,this.gl=e.gl;let n=se(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=n,this.sceneTarget=new te(this.gl,{width:e.width,height:e.height,format:n}),this.program=new J(this.gl,fi,pi,"lineLattice:render"),this.motion=new de,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0},this.rotation=0,this.layerTwist=0,this.reveal=0,this.lineCount=0,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this._buildGeometry(),this.ready=!0}_buildGeometry(){let e=this.gl,a=this.params,n=bi({pattern:a.pattern,layers:a.layers,points:a.points,seed:a.seed});this.lineCount=n.lineCount;let o=new Float32Array(n.lineCount*6);for(let i=0;i<n.lineCount;i++){let s=i*6;o[s]=n.positions[i*4],o[s+1]=n.positions[i*4+1],o[s+2]=n.positions[i*4+2],o[s+3]=n.positions[i*4+3],o[s+4]=n.params[i],o[s+5]=n.orders[i]}this.vao||(this.vao=e.createVertexArray()),e.bindVertexArray(this.vao),this.cornerBuffer||(this.cornerBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.vertexAttribDivisor(0,0),this.instanceBuffer||(this.instanceBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuffer),e.bufferData(e.ARRAY_BUFFER,o,e.DYNAMIC_DRAW);let r=24;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,r,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,r,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,r,16),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,1,e.FLOAT,!1,r,20),e.vertexAttribDivisor(4,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}setParameters(e){let a=super.setParameters(e);return this.ready&&(a.includes("pattern")||a.includes("layers")||a.includes("points")||a.includes("seed"))&&this._buildGeometry(),a}setAudioFeatures(e){this.lastAudio=e}update(e,a=Ls){super.update(e,a),this.lastAudio=a;let n=this.params,o=n.audio>0&&a.enabled?n.audio:0,r=Q(),i=r.effects?.lineLattice||{},s=this.motion.update(e,a,r,"lineLattice",o);this.signals={body:(a.bassBody||0)*o*Number(i.body??1),mid:(a.midFlow||0)*o*Number(i.mid??1),high:(a.highShimmer||0)*o*Number(i.high??1),rms:(a.rms||0)*o,kickPos:s.kickPos*Number(i.kick??1)};let l=this.signals;this.rotation=this.time*.045*n.speed+l.mid*.28+l.kickPos*.035,this.layerTwist=Math.sin(this.time*.11)*.035*(.35+n.complexity)+l.mid*.09*(.4+n.complexity),this.reveal=Math.min(1,this.time/1.4)}render(){let e=this.gl,a=this.sceneTarget,n=this.params,o=this.signals,r=[a.width,a.height];a.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let i=Math.max(1,this.lineCount),s=.96+o.body*.06+o.kickPos*.035,l=n.lineWidth*(1+o.high*.18);this.program.use().set("uResolution",r).set("uAspect",a.width/Math.max(1,a.height)).set("uTime",this.time).set("uRotation",this.rotation).set("uScale",s).set("uLineWidth",l).set("uLayerTwist",this.layerTwist).set("uReveal",this.reveal).set("uDensity",n.density).set("uIntensity",n.glow*(.9+o.rms*.55+o.kickPos*.25)).set("uHue",n.hue).set("uSaturation",n.saturation).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uAudioAmount",1),e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i),e.bindVertexArray(null),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.52,bloomKnee:.24,exposure:e.exposure,vignette:.6,grain:.02,aberration:.008,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,a){this.sceneTarget&&this.sceneTarget.resize(e,a)}dispose(){let e=this.gl;this.program&&this.program.dispose(),this.vao&&e.deleteVertexArray(this.vao),this.cornerBuffer&&e.deleteBuffer(this.cornerBuffer),this.instanceBuffer&&e.deleteBuffer(this.instanceBuffer),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this.sceneTarget=null}};me(ga,"schema",Jn);var vi=`${Wa}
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

${Ee}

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
`,yi=`${ae}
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

${ge}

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
`;var _s=Math.PI*2;function Jt(t,e,a){return Math.min(a,Math.max(e,t))}function xi(t={}){let e=Jt(t.branches|0||5,2,10),a=Jt(t.depth|0||7,2,10),n=Jt(Number(t.spread)||.75,.1,2),o=Jt(Number(t.complexity)||.65,0,1),r=t.seed|0||1,i=Ne(r),s=[],l=[],c=[],m=0;function u(g,b,A,h,x,S){s.push(g,b,A,h),l.push(Jt(x,0,1)),c.push(Jt(S,0,1));let w=Math.hypot(g,b),E=Math.hypot(A,h);w>m&&(m=w),E>m&&(m=E)}function d(g,b,A,h,x){let w=g,E=b,M=A,F=(.25+o*.9)*n,R=.35+o*.35;for(let _=0;_<5;_++){let z=h/5;M+=(i()-.5)*F;let $=w+Math.cos(M)*z,G=E+Math.sin(M)*z,V=1-x/a;if(u(w,E,$,G,V,V+(i()-.5)*.05),w=$,E=G,x>2&&i()<R){let ie=M+(i()<.5?-1:1)*(.45+i()*.9);d(w,E,ie,h*(.42+i()*.22),x-2)}}x<=0||d(w,E,M+(i()-.5)*.5,h*(.76+i()*.08),x-1)}let p=.004;for(let g=0;g<e;g++){let b=(g+.5)/e*_s+(i()-.5)*.95,A=.36*(.8+i()*.45);d(Math.cos(b)*p,Math.sin(b)*p,b,A,a)}let f=.94/Math.max(1e-4,m);for(let g=0;g<s.length;g++)s[g]*=f;let y=l.length;return{positions:new Float32Array(s),params:new Float32Array(l),orders:new Float32Array(c),count:s.length/2,lineCount:y,radius:m*f}}var Zn={branches:{type:"int",default:6,min:2,max:8,label:"Ramas",group:"Forma"},depth:{type:"int",default:7,min:2,max:8,label:"Profundidad",group:"Forma"},spread:{type:"number",default:.8,min:.1,max:2,label:"Apertura",group:"Forma"},complexity:{type:"number",default:.7,min:0,max:1,label:"Complejidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},lineWidth:{type:"number",default:1,min:.5,max:3,label:"Grosor",group:"Apariencia"},hue:{type:"number",default:.72,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.65,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.2,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:4,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Ns=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),ba=class extends ue{constructor(e,a={}){super(a),this.renderer=e,this.gl=e.gl;let n=se(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=n,this.sceneTarget=new te(this.gl,{width:e.width,height:e.height,format:n}),this.program=new J(this.gl,vi,yi,"lightning:render"),this.motion=new de,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0},this.rotation=0,this.crackle=.005,this.reveal=0,this.lineCount=0,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this._buildGeometry(),this.ready=!0}_buildGeometry(){let e=this.gl,a=this.params,n=xi({branches:a.branches,depth:a.depth,spread:a.spread,complexity:a.complexity,seed:a.seed});this.lineCount=n.lineCount;let o=new Float32Array(n.lineCount*6);for(let i=0;i<n.lineCount;i++){let s=i*6;o[s]=n.positions[i*4],o[s+1]=n.positions[i*4+1],o[s+2]=n.positions[i*4+2],o[s+3]=n.positions[i*4+3],o[s+4]=n.params[i],o[s+5]=n.orders[i]}this.vao||(this.vao=e.createVertexArray()),e.bindVertexArray(this.vao),this.cornerBuffer||(this.cornerBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.vertexAttribDivisor(0,0),this.instanceBuffer||(this.instanceBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuffer),e.bufferData(e.ARRAY_BUFFER,o,e.DYNAMIC_DRAW);let r=24;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,r,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,r,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,r,16),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,1,e.FLOAT,!1,r,20),e.vertexAttribDivisor(4,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}setParameters(e){let a=super.setParameters(e);return this.ready&&(a.includes("branches")||a.includes("depth")||a.includes("spread")||a.includes("complexity")||a.includes("seed"))&&this._buildGeometry(),a}setAudioFeatures(e){this.lastAudio=e}update(e,a=Ns){super.update(e,a),this.lastAudio=a;let n=this.params,o=n.audio>0&&a.enabled?n.audio:0,r=Q(),i=r.effects?.lightning||{},s=this.motion.update(e,a,r,"lightning",o);this.signals={body:(a.bassBody||0)*o*Number(i.body??1),mid:(a.midFlow||0)*o*Number(i.mid??1),high:(a.highShimmer||0)*o*Number(i.high??1),rms:(a.rms||0)*o,kickPos:s.kickPos*Number(i.kick??1)};let l=this.signals;this.rotation=Math.sin(this.time*.08*n.speed)*.055+l.mid*.03,this.crackle=.004+l.high*.012+l.kickPos*.012,this.reveal=Math.min(1,this.time/.9)}render(){let e=this.gl,a=this.sceneTarget,n=this.params,o=this.signals,r=[a.width,a.height];a.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.MAX),e.blendFunc(e.ONE,e.ONE),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let i=1.08+o.body*.035+o.kickPos*.025,s=n.lineWidth*(1+o.high*.2);this.program.use().set("uResolution",r).set("uTime",this.time).set("uRotation",this.rotation).set("uScale",i).set("uLineWidth",s).set("uCrackle",this.crackle).set("uReveal",this.reveal).set("uIntensity",n.glow*(.95+o.rms*.5+o.kickPos*.3)).set("uHue",n.hue).set("uSaturation",n.saturation).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uAudioAmount",1),e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,Math.max(1,this.lineCount)),e.bindVertexArray(null),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.78,bloomKnee:.22,exposure:e.exposure,vignette:.62,grain:.02,aberration:.008,feedbackCap:.1,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,a){this.sceneTarget&&this.sceneTarget.resize(e,a)}dispose(){let e=this.gl;this.program&&this.program.dispose(),this.vao&&e.deleteVertexArray(this.vao),this.cornerBuffer&&e.deleteBuffer(this.cornerBuffer),this.instanceBuffer&&e.deleteBuffer(this.instanceBuffer),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this.sceneTarget=null}};me(ba,"schema",Zn);var Ai=ve,wi=`${ae}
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

${Te}
${Ee}
${ge}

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
`;var eo={scale:{type:"number",default:6.5,min:2,max:12,label:"Escala",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.2,label:"Distorsi\xF3n",group:"Forma"},filament:{type:"number",default:.65,min:0,max:1,label:"Filamentos",group:"Forma"},speed:{type:"number",default:.8,min:.1,max:3,label:"Velocidad",group:"Movimiento"},hue:{type:"number",default:.6,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.8,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.2,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:4,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Bs=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),va=class extends ue{constructor(e,a={}){super(a),this.renderer=e,this.gl=e.gl;let n=se(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=n,this.sceneTarget=new te(this.gl,{width:e.width,height:e.height,format:n}),this.quad=Me(this.gl),this.program=new J(this.gl,Ai,wi,"bioweb:render"),this.motion=new de,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0}}setAudioFeatures(e){this.lastAudio=e}update(e,a=Bs){super.update(e,a),this.lastAudio=a;let n=this.params,o=n.audio>0&&a.enabled?n.audio:0,r=Q(),i=r.effects?.bioweb||{},s=this.motion.update(e,a,r,"bioweb",o);this.signals={body:(a.bassBody||0)*o*Number(i.body??1),mid:(a.midFlow||0)*o*Number(i.mid??1),high:(a.highShimmer||0)*o*Number(i.high??1),rms:(a.rms||0)*o,kickPos:s.kickPos*Number(i.kick??1)}}render(){let e=this.gl,a=this.sceneTarget,n=this.params,o=this.signals;a.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uResolution",[a.width,a.height]).set("uTime",this.time).set("uScale",n.scale*(1+o.body*.05)).set("uWarp",n.warp*(1+o.mid*.3)).set("uFilament",n.filament).set("uSpeed",n.speed).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%997).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.42,bloomKnee:.24,exposure:e.exposure,vignette:.56,grain:.025,aberration:.01,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,a){this.sceneTarget&&this.sceneTarget.resize(e,a)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};me(va,"schema",eo);var Ei=ve,Si=`${ae}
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

${Te}
${Ee}
${ge}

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
`;var to={density:{type:"number",default:.7,min:.1,max:1,label:"Densidad",group:"Forma"},spread:{type:"number",default:.6,min:0,max:1.5,label:"Apertura",group:"Forma"},speed:{type:"number",default:.8,min:.1,max:3,label:"Velocidad",group:"Movimiento"},hue:{type:"number",default:.66,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.7,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.3,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:6,min:0,max:6,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Is=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),ya=class extends ue{constructor(e,a={}){super(a),this.renderer=e,this.gl=e.gl;let n=se(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=n,this.sceneTarget=new te(this.gl,{width:e.width,height:e.height,format:n}),this.quad=Me(this.gl),this.program=new J(this.gl,Ei,Si,"burst:render"),this.motion=new de,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0}}setAudioFeatures(e){this.lastAudio=e}update(e,a=Is){super.update(e,a),this.lastAudio=a;let n=this.params,o=n.audio>0&&a.enabled?n.audio:0,r=Q(),i=r.effects?.burst||{},s=this.motion.update(e,a,r,"burst",o);this.signals={body:(a.bassBody||0)*o*Number(i.body??1),mid:(a.midFlow||0)*o*Number(i.mid??1),high:(a.highShimmer||0)*o*Number(i.high??1),rms:(a.rms||0)*o,kickPos:s.kickPos*Number(i.kick??1)}}render(){let e=this.gl,a=this.sceneTarget,n=this.params,o=this.signals;a.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uResolution",[a.width,a.height]).set("uTime",this.time).set("uDensity",n.density).set("uSpread",n.spread*(1+o.mid*.25)).set("uSpeed",n.speed).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%997).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.45,bloomKnee:.24,exposure:e.exposure,vignette:.56,grain:.025,aberration:.01,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,a){this.sceneTarget&&this.sceneTarget.resize(e,a)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};me(ya,"schema",to);var Mi=ve,Ti=`${ae}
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

${Te}
${Ee}
${ge}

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
`;var ao={density:{type:"number",default:.7,min:.1,max:1,label:"Densidad",group:"Forma"},twist:{type:"number",default:.8,min:0,max:2,label:"Torsi\xF3n",group:"Forma"},speed:{type:"number",default:.7,min:.1,max:3,label:"Velocidad",group:"Movimiento"},hue:{type:"number",default:.66,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.7,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.1,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:7,min:0,max:7,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Ds=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),xa=class extends ue{constructor(e,a={}){super(a),this.renderer=e,this.gl=e.gl;let n=se(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=n,this.sceneTarget=new te(this.gl,{width:e.width,height:e.height,format:n}),this.quad=Me(this.gl),this.program=new J(this.gl,Mi,Ti,"arcs:render"),this.motion=new de,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0}}setAudioFeatures(e){this.lastAudio=e}update(e,a=Ds){super.update(e,a),this.lastAudio=a;let n=this.params,o=n.audio>0&&a.enabled?n.audio:0,r=Q(),i=r.effects?.arcs||{},s=this.motion.update(e,a,r,"arcs",o);this.signals={body:(a.bassBody||0)*o*Number(i.body??1),mid:(a.midFlow||0)*o*Number(i.mid??1),high:(a.highShimmer||0)*o*Number(i.high??1),rms:(a.rms||0)*o,kickPos:s.kickPos*Number(i.kick??1)}}render(){let e=this.gl,a=this.sceneTarget,n=this.params,o=this.signals;a.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uResolution",[a.width,a.height]).set("uTime",this.time).set("uDensity",n.density).set("uTwist",n.twist*(1+o.mid*.2)).set("uSpeed",n.speed).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%997).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.62,bloomKnee:.2,exposure:e.exposure,vignette:.56,grain:.025,aberration:.01,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,a){this.sceneTarget&&this.sceneTarget.resize(e,a)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};me(xa,"schema",ao);var Fi=ve,Ri=`${ae}
in vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uDensity;
uniform float uScale;
uniform float uWarp;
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

${Te}
${Ee}
${ge}

void main() {
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * 2.0;
  float t = uTime * (0.08 + uSpeed * 0.15);

  vec2 q = p * uScale;
  vec2 warp = vec2(
    snoise(vec3(q * 1.6, t * 0.2 + uSeed)),
    snoise(vec3(q * 1.6 + 17.3, t * 0.2))
  );
  q += uWarp * 0.45 * warp;

  // Gas en dos octavas: volumen grande + detalle.
  float gas = fbm3(vec3(q * 1.2, t * 0.12), 5);
  float gas2 = fbm3(vec3(q * 2.6 + 7.0, t * 0.18), 4);
  float cloud = smoothstep(-0.2, 0.5, gas + gas2 * 0.35);
  float filaments = smoothstep(0.3, 0.75, abs(gas2)) * cloud;

  vec2 centered = p + 0.15 * warp;
  float radial = smoothstep(1.6, 0.12, length(centered));
  float mask = cloud * radial;
  float core = exp(-length(centered) * 3.5) * 0.5;

  float starSeed = hash12(floor(vUv * uResolution * 0.5) + floor(t * 3.0) * 7.1);
  float stars = step(0.988 - uDensity * 0.01, starSeed) * mask;

  float intensity = (mask * 0.5 + filaments * 0.75 + core * 1.1 + stars * 1.7) * uGlow;
  intensity *= 0.8 + (uAudioRms * 0.35 + uKick * 0.5) * uAudioAmount;

  vec3 color = mix(vec3(1.0), fluidColor(fract(uHue + gas * 0.15 + length(centered) * 0.08), uSaturation), 0.45);
  vec3 deep = fluidColor(fract(uHue + 0.12 + gas2 * 0.1), uSaturation * 0.8);
  color = mix(color, deep, 0.28);
  color += vec3(0.04, 0.02, 0.08) * filaments * (0.6 + uAudioHigh * uAudioAmount);

  outColor = vec4(color * intensity, 1.0);
}
`;var no={density:{type:"number",default:.55,min:.1,max:1,label:"Densidad",group:"Forma"},scale:{type:"number",default:1.4,min:.4,max:4,label:"Escala",group:"Forma"},warp:{type:"number",default:.5,min:0,max:1.5,label:"Distorsi\xF3n",group:"Forma"},speed:{type:"number",default:.6,min:.1,max:3,label:"Velocidad",group:"Movimiento"},hue:{type:"number",default:.6,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.75,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.35,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.95,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:6,min:0,max:6,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Os=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),Aa=class extends ue{constructor(e,a={}){super(a),this.renderer=e,this.gl=e.gl;let n=se(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=n,this.sceneTarget=new te(this.gl,{width:e.width,height:e.height,format:n}),this.quad=Me(this.gl),this.program=new J(this.gl,Fi,Ri,"nebula:render"),this.motion=new de,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0}}setAudioFeatures(e){this.lastAudio=e}update(e,a=Os){super.update(e,a),this.lastAudio=a;let n=this.params,o=n.audio>0&&a.enabled?n.audio:0,r=Q(),i=r.effects?.nebula||{},s=this.motion.update(e,a,r,"nebula",o);this.signals={body:(a.bassBody||0)*o*Number(i.body??1),mid:(a.midFlow||0)*o*Number(i.mid??1),high:(a.highShimmer||0)*o*Number(i.high??1),rms:(a.rms||0)*o,kickPos:s.kickPos*Number(i.kick??1)}}render(){let e=this.gl,a=this.sceneTarget,n=this.params,o=this.signals;a.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uResolution",[a.width,a.height]).set("uTime",this.time).set("uDensity",n.density).set("uScale",n.scale*(1+o.body*.05)).set("uWarp",n.warp*(1+o.mid*.25)).set("uSpeed",n.speed).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%997).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.42,bloomKnee:.24,exposure:e.exposure,vignette:.58,grain:.028,aberration:.01,feedbackCap:.14,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,a){this.sceneTarget&&this.sceneTarget.resize(e,a)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};me(Aa,"schema",no);function ki(t,e,a,n){t.fillStyle="#04040a",t.fillRect(0,0,e,a);let o=e/2,r=a/2,i=t.createRadialGradient(o,r,0,o,r,e*.55);i.addColorStop(0,"rgba(150, 128, 220, 0.26)"),i.addColorStop(.55,"rgba(90, 70, 150, 0.08)"),i.addColorStop(1,"rgba(10, 8, 20, 0)"),t.fillStyle=i,t.fillRect(0,0,e,a);let s=c=>{let m=Math.sin(c*12.9898+n*.7)*43758.5453;return m-Math.floor(m)};t.globalCompositeOperation="lighter";let l=150;for(let c=0;c<l;c++){let m=c+1,u=s(m*1.13),d=s(m*2.71),p=s(m*4.37),f=u*2-1,y=Math.sin(f*4.2+n*.6)*.12+Math.sin(f*7.1-n*.3)*.05,g=o+(y+(d-.5)*.34)*e,b=r+f*a*.34+Math.sin(d*6.2831+n*.4)*a*.03,A=.6+p*1.8,h=.12+p*.45;t.fillStyle=`rgba(${210+p*40}, ${200+p*45}, 255, ${h})`,t.beginPath(),t.arc(g,b,A,0,Math.PI*2),t.fill()}for(let c=0;c<14;c++){let m=c+40,u=s(m*1.7),d=s(m*3.3),p=o+(u-.5)*e*.42,f=r+(d-.5)*a*.6;t.fillStyle="rgba(246, 242, 255, 0.72)",t.beginPath(),t.arc(p,f,.9+u*1.4,0,Math.PI*2),t.fill()}t.globalCompositeOperation="source-over"}function zs(t,e,a,n){t.fillStyle="#04060a",t.fillRect(0,0,e,a);let o=e/2,r=a/2,i=Math.min(e,a)*.115;t.globalCompositeOperation="lighter";for(let s=0;s<3;s++){t.beginPath();for(let l=0;l<=180;l++){let c=l/180*Math.PI*2,m=1+Math.sin(c*6+n*1.3+s)*.08,u=o+(Math.sin(c)+2*Math.sin(2*c))*i*.62*m,d=r+(Math.cos(c)-2*Math.cos(2*c))*i*.62*m;l===0?t.moveTo(u,d):t.lineTo(u,d)}t.strokeStyle=`rgba(214, 206, 255, ${.5-s*.12})`,t.lineWidth=1.2+s*.8,t.stroke()}t.globalCompositeOperation="source-over"}function Ci(t,e,a,n){t.fillStyle="#05040a",t.fillRect(0,0,e,a);let o=e/2,r=a/2,i=Math.min(e,a)*.42;t.globalCompositeOperation="lighter";for(let l=0;l<64;l++){let c=l/64*Math.PI*2+n*.15,m=.55+.45*Math.abs(Math.sin(c*4+n)),u=i*m*(.75+.25*Math.sin(c*7-n)),d=o+Math.cos(c)*u,p=r+Math.sin(c)*u*.9;t.fillStyle="rgba(230, 224, 255, 0.5)",t.beginPath(),t.arc(d,p,1.6+m*2,0,Math.PI*2),t.fill()}let s=t.createRadialGradient(o,r,0,o,r,i);s.addColorStop(0,"rgba(150,128,230,0.24)"),s.addColorStop(1,"rgba(12,8,24,0)"),t.fillStyle=s,t.fillRect(0,0,e,a),t.globalCompositeOperation="source-over"}function Pi(t,e,a,n){t.fillStyle="#030408",t.fillRect(0,0,e,a);let o=e/2,r=a/2;t.globalCompositeOperation="lighter";for(let i=0;i<12;i++){let s=i/12*Math.min(e,a)*.46;t.beginPath(),t.arc(o,r,s,n*.5+i*.5,n*.5+i*.5+2.2),t.strokeStyle=`rgba(220, 212, 255, ${.55-i*.03})`,t.lineWidth=1+i%3*.7,t.stroke()}t.globalCompositeOperation="source-over"}function Us(t,e,a,n){t.fillStyle="#04040a",t.fillRect(0,0,e,a);let o=e/2,r=a/2,i=Math.min(e,a)*.38;t.globalCompositeOperation="lighter",t.lineWidth=.8,t.strokeStyle="rgba(214, 206, 255, 0.72)",t.beginPath(),t.arc(o,r,i,0,Math.PI*2),t.stroke();for(let s=0;s<3;s++){let l=i*(.32+s*.16);for(let c=0;c<12;c++){let m=c/12*Math.PI*2+s*.11+n*.05;t.beginPath(),t.arc(o+Math.cos(m)*l,r+Math.sin(m)*l,l,0,Math.PI*2),t.strokeStyle=`rgba(190, 176, 255, ${.28+s*.1})`,t.stroke()}}t.strokeStyle="rgba(238, 232, 255, 0.82)";for(let s=0;s<12;s++){let l=s/12*Math.PI*2+n*.05;t.beginPath(),t.moveTo(o,r),t.lineTo(o+Math.cos(l)*i,r+Math.sin(l)*i),t.stroke()}t.globalCompositeOperation="source-over"}function Vs(t,e,a,n){t.fillStyle="#04040a",t.fillRect(0,0,e,a);let o=e/2,r=a/2,i=Math.min(e,a)*.44;t.globalCompositeOperation="lighter",t.lineCap="round";let s=(l,c,m,u,d,p,f)=>{let g=l,b=c,A=m;for(let h=0;h<3;h++){let x=Math.sin(f*3.7+h*2.1+n*.4)*.35;A+=x;let S=g+Math.cos(A)*(u/3),w=b+Math.sin(A)*(u/3);t.strokeStyle=`rgba(226, 218, 255, ${.28+d/8*.55})`,t.lineWidth=p,t.beginPath(),t.moveTo(g,b),t.lineTo(S,w),t.stroke(),g=S,b=w}if(!(d<=0))for(let h=-1;h<=1;h+=2)s(g,b,A+h*(.28+Math.abs(Math.sin(f+h))*.2),u*.68,d-1,Math.max(.5,p*.62),f+h*1.7)};for(let l=0;l<4;l++){let c=l/4*Math.PI*2+n*.02;s(o,r,c,i*.45,4,1.6,l+1)}t.globalCompositeOperation="source-over"}function Gs(t,e,a,n){t.fillStyle="#04040a",t.fillRect(0,0,e,a);let o=5,r=4,i=[];for(let s=0;s<r;s++)for(let l=0;l<o;l++){let c=s*o+l,m=Math.sin(c*12.9898+n*.2)*.24,u=Math.cos(c*7.233+n*.17)*.24;i.push({x:(l+.5+m)/o*e,y:(s+.5+u)/r*a})}t.globalCompositeOperation="lighter",t.lineCap="round";for(let s=0;s<i.length;s++){let l=i[s],c=i.map((u,d)=>({q:u,j:d,d:(u.x-l.x)**2+(u.y-l.y)**2})).filter(u=>u.j!==s).sort((u,d)=>u.d-d.d).slice(0,3);for(let{q:u,d}of c){let p=.18+.32*Math.max(0,1-Math.sqrt(d)/(e*.45));t.strokeStyle=`rgba(204, 194, 248, ${p})`,t.lineWidth=.8,t.beginPath(),t.moveTo(l.x,l.y),t.lineTo(u.x,u.y),t.stroke()}let m=Math.max(3,Math.min(e,a)*.075);t.strokeStyle="rgba(232, 224, 255, 0.55)",t.lineWidth=1,t.beginPath(),t.arc(l.x,l.y,m,0,Math.PI*2),t.stroke()}t.globalCompositeOperation="source-over"}var Zt={fluidFields:{label:"Fluid Fields",family:"fluid",schema:qn,create:(t,e)=>new da(t,e),preview:ki,thumbnail:"./assets/thumbs/fluidFields.jpg"},organicStructures:{label:"Organic Structures",family:"organic",schema:$n,create:(t,e)=>new fa(t,e),preview:zs,thumbnail:"./assets/thumbs/organicStructures.jpg"},mathematicalForms:{label:"Mathematical Forms",family:"mathematical",schema:Yn,create:(t,e)=>new pa(t,e),preview:Ci,thumbnail:"./assets/thumbs/mathematicalForms.jpg"},temporalVeil:{label:"Temporal Veil",family:"temporal",schema:Qn,create:(t,e)=>new ha(t,e),preview:Pi,thumbnail:"./assets/thumbs/temporalVeil.jpg"},lineLattice:{label:"Line Lattice",family:"kinetic",schema:Jn,create:(t,e)=>new ga(t,e),preview:Us,thumbnail:"./assets/thumbs/lineLattice.jpg"},lightning:{label:"Lightning",family:"fractal",schema:Zn,create:(t,e)=>new ba(t,e),preview:Vs,thumbnail:"./assets/thumbs/lightning.jpg"},bioweb:{label:"Bioweb",family:"organic",schema:eo,create:(t,e)=>new va(t,e),preview:Gs,thumbnail:"./assets/thumbs/bioweb.jpg"},burst:{label:"Burst",family:"kinetic",schema:to,create:(t,e)=>new ya(t,e),preview:Ci,thumbnail:"./assets/thumbs/burst.jpg"},arcs:{label:"Arcs",family:"kinetic",schema:ao,create:(t,e)=>new xa(t,e),preview:Pi,thumbnail:"./assets/thumbs/arcs.jpg"},nebula:{label:"Nebula",family:"fluid",schema:no,create:(t,e)=>new Aa(t,e),preview:ki,thumbnail:"./assets/thumbs/nebula.jpg"}};function ne(t){return Object.prototype.hasOwnProperty.call(Zt,t)}function Li(t,e,a){let n=Zt[t];if(!n)throw new Error(`Efecto GPU desconocido: ${t}`);return n.create(e,a)}function _i({targetFps:t=60,fpsCounter:e,onFrame:a}){let n=0,o=0,r=1e3/t,i=!1;function s(l){if(!i)return;let c=document.visibilityState==="visible",m=c?r:200,u=0;if(o>0&&(u=l-o,e&&e.tick(u)),o=l,c){$a(u>0?u/1e3:1/60);try{a({now:l,fpsCounter:e,audio:he()})}catch(d){console.error("renderLoop frame error:",d)}}n=requestAnimationFrame(s)}return{start(){i||(i=!0,o=0,n=requestAnimationFrame(s))},stop(){i=!1,n&&cancelAnimationFrame(n),n=0},isRunning(){return i}}}function Za(){let t=new Float32Array(60),e=0,a=0,n=0,o=0;return{tick(r){o=r,n=r>0?1e3/r:0,t[e]=r,e=(e+1)%60,a<60&&a++},getInstant(){return n},getFrameMs(){return o},getAvg(){if(a===0)return 0;let r=0;for(let s=0;s<a;s++)r+=t[s];let i=r/a;return i>0?1e3/i:0},getLow1Percent(){if(a===0)return 0;let r=Array.from(t.subarray(0,a)).sort((l,c)=>c-l),i=Math.max(0,Math.floor(r.length*.01)-1),s=r[i];return s>0?1e3/s:0},reset(){e=0,a=0,n=0,o=0}}}var Hs=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i,en=null;function oo(){if(en)return en;let t=navigator.userAgent||"",e=Hs.test(t),a="ontouchstart"in window&&window.innerWidth<=1024,n=navigator.hardwareConcurrency||4,o=navigator.deviceMemory||null,r=navigator.connection?.saveData||!1,i=e||a,s;return r?s=!0:typeof o=="number"?s=o<4||n<4:s=n<4||i,en={hardwareConcurrency:n,deviceMemory:o,isMobile:i,isLiteRecommended:s,saveData:r,dpr:Math.min(window.devicePixelRatio||1,i?1:1.5)},en}function Qe(){try{let t=localStorage.getItem("umbral-vision:lite-mode");if(t==="on")return!0;if(t==="off")return!1}catch{}return oo().isLiteRecommended}function Ni(t){try{localStorage.setItem("umbral-vision:lite-mode",t?"on":"off")}catch{}try{window.dispatchEvent(new CustomEvent("uv:lite-mode",{detail:{lite:!!t}}))}catch{}}var Bi={lite:{name:"lite",particleSize:128,maxDpr:1,renderScale:.7,minRenderScale:.5,bloomMips:1,bloomQuality:5,simSteps:1,trailLength:1,targetFrameMs:22,minFrameMs:12},high:{name:"high",particleSize:256,maxDpr:1.5,renderScale:.9,minRenderScale:.55,bloomMips:2,bloomQuality:9,simSteps:1,trailLength:1.35,targetFrameMs:19,minFrameMs:11},ultra:{name:"ultra",particleSize:512,maxDpr:2,renderScale:1,minRenderScale:.6,bloomMips:3,bloomQuality:11,simSteps:1,trailLength:1.6,targetFrameMs:15,minFrameMs:8}};function io(t){return Bi[t]||Bi.high}function ro(t){let e=t.renderScale,a=0,n=0;return{get scale(){return e},reset(){e=t.renderScale,a=0,n=0},sample(o){if(!Number.isFinite(o)||o<=0)return!1;o>t.targetFrameMs?(a++,n=0):o<t.minFrameMs?(n++,a=0):(a=0,n=0);let r=e;return a>=45&&e>t.minRenderScale?(r=Math.max(t.minRenderScale,e-.1),a=0):n>=180&&e<1&&(r=Math.min(1,e+.05),n=0),r!==e?(e=r,!0):!1}}}var tn=class{constructor(e={}){this.container=e.container||null,this.quality=io(e.quality||"high"),this.adaptive=ro(this.quality),this.onScaleChange=e.onScaleChange||null,this.pointer={x:0,y:0},this.frameMs=0,this.fps=0,this.cpuMs=0,this.contextLost=!1,this.disposed=!1,this.canvas=e.canvas||document.createElement("canvas"),this.canvas.className="uv-engine-canvas",this.canvas.style.position="absolute",this.canvas.style.inset="0",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.pointerEvents="none",this.canvas.style.zIndex="0",this.canvas.setAttribute("aria-hidden","true"),this.container&&this.canvas.parentNode!==this.container&&this.container.appendChild(this.canvas);let a=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0,desynchronized:!0});if(!a)throw this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),new Error("WebGL 2 no est\xE1 disponible en este navegador");this.gl=a,this.refreshExtensions(),a.disable(a.DEPTH_TEST),a.disable(a.CULL_FACE),a.clearColor(0,0,0,1),this._onResize=()=>this.resize(),this._onPointer=n=>{this.pointer.x=n.clientX/Math.max(1,window.innerWidth)*2-1,this.pointer.y=-(n.clientY/Math.max(1,window.innerHeight)*2-1)},window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointer,{passive:!0}),this._lastFrameTime=0,this.resize()}refreshExtensions(){let e=this.gl;e&&(this.extFloat=e.getExtension("EXT_color_buffer_float"),this.extHalfFloat=e.getExtension("EXT_color_buffer_half_float"),this.extFloatLinear=e.getExtension("OES_texture_float_linear"),e.getExtension("OES_texture_half_float_linear"))}get width(){return this.canvas.width}get height(){return this.canvas.height}get output(){return{width:this.canvas.width,height:this.canvas.height}}get aspect(){return this.canvas.width/Math.max(1,this.canvas.height)}_cssSize(){if(this.container){let e=this.container.getBoundingClientRect();if(e.width>0&&e.height>0)return{width:e.width,height:e.height};if(this.container.clientWidth>0&&this.container.clientHeight>0)return{width:this.container.clientWidth,height:this.container.clientHeight}}return{width:window.innerWidth||1,height:window.innerHeight||1}}resize(){if(this.disposed)return!1;let{width:e,height:a}=this._cssSize(),o=Math.min(window.devicePixelRatio||1,this.quality.maxDpr)*this.adaptive.scale,r=Math.max(2,Math.round(e*o)),i=Math.max(2,Math.round(a*o));return this.cssWidth=e,this.cssHeight=a,r===this.canvas.width&&i===this.canvas.height?!1:(this.canvas.width=r,this.canvas.height=i,this.gl.viewport(0,0,r,i),this.onScaleChange&&this.onScaleChange(r,i),!0)}setQuality(e){let a=io(e);return a.name===this.quality.name?!1:(this.quality=a,this.adaptive=ro(a),this.resize(),!0)}sampleFrame(e){return!Number.isFinite(e)||e<=0?!1:(this.frameMs=this.frameMs===0?e:this.frameMs*.9+e*.1,this.fps=1e3/Math.max(1,this.frameMs),this.adaptive.sample(e)?this.resize():!1)}beginFrame(){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clear(e.COLOR_BUFFER_BIT)}getStats(){return{fps:Math.round(this.fps*10)/10,frameMs:Math.round(this.frameMs*100)/100,cpuMs:Math.round(this.cpuMs*100)/100,width:this.canvas.width,height:this.canvas.height,cssWidth:this.cssWidth,cssHeight:this.cssHeight,scale:Math.round(this.adaptive.scale*100)/100,quality:this.quality.name}}dispose(){if(this.disposed)return;this.disposed=!0,window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointer),this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas);let e=this.gl.getExtension("WEBGL_lose_context");e&&e.loseContext(),this.gl=null}};var Xm=Object.freeze(["keep","merge","refactor","retire"]),an=Object.freeze({fluidFields:{decision:"keep",family:"fluidFields",variant:"membrane",classic:!1,reason:"T\xE9cnica GPU propia y buena base de variantes."},lineLattice:{decision:"keep",family:"kineticGeometry",variant:"lineLattice",classic:!1,reason:"L\xEDneas finas aditivas para mandalas y ret\xEDculas Nocturne."},lightning:{decision:"keep",family:"fractalGrowth",variant:"lightning",classic:!1,reason:"\xC1rbol fractal de ramas el\xE9ctricas para el lenguaje Nocturne."},bioweb:{decision:"keep",family:"organicStructures",variant:"bioweb",classic:!1,reason:"Red celular Voronoi con filamentos finos."},burst:{decision:"keep",family:"kineticGeometry",variant:"burst",classic:!1,reason:"Estallido radial de part\xEDculas y rayos."},arcs:{decision:"keep",family:"kineticGeometry",variant:"arcs",classic:!1,reason:"Arcos espirales conc\xE9ntricos."},nebula:{decision:"keep",family:"fluidFields",variant:"nebula",classic:!1,reason:"Nebulosa difusa de gas y part\xEDculas."},organicStructures:{decision:"keep",family:"organicStructures",variant:"knot",classic:!1,reason:"Mesh 3D con Fresnel y silueta propia."},mathematicalForms:{decision:"keep",family:"mathematicalForms",variant:"mandelbulb",classic:!1,reason:"Raymarch + SDF con alto techo visual."},temporalVeil:{decision:"refactor",family:"temporalSystems",variant:"veil",classic:!1,reason:"Base del feedback global y de la familia temporal."},tunnel:{decision:"refactor",family:"kineticGeometry",variant:"tunnel",classic:!0,reason:"Concepto de t\xFAnel reutilizable como variante geom\xE9trica."},spiral:{decision:"refactor",family:"kineticGeometry",variant:"spiral",classic:!0,reason:"Espiral cl\xE1sica; variante de geometr\xEDa cin\xE9tica."},mandala:{decision:"refactor",family:"kineticGeometry",variant:"mandala",classic:!0,reason:"Simetr\xEDa radial; variante de geometr\xEDa cin\xE9tica."},particles:{decision:"merge",family:"fluidFields",variant:"swarm",classic:!0,reason:"Se solapa con Fluid Fields; queda como variante y cl\xE1sico."},waves:{decision:"refactor",family:"wavesAndFields",variant:"waves",classic:!0,reason:"Base de la familia de ondas y campos."},fractal:{decision:"refactor",family:"fractalGrowth",variant:"tree",classic:!0,reason:"Recursi\xF3n ramificada; base de crecimiento fractal."},matrix:{decision:"retire",family:"classics",variant:"matrix",classic:!0,reason:"Referencia literal; no es una familia visual."},glitch:{decision:"retire",family:"classics",variant:"glitch",classic:!0,reason:"Su valor es post-proceso/transici\xF3n, no una familia."},melt:{decision:"retire",family:"classics",variant:"melt",classic:!0,reason:"Efecto puntual fuera de la taxonom\xEDa principal."},fractalGlitch:{decision:"merge",family:"fractalGrowth",variant:"glitch",classic:!0,reason:"Duplicaba el fractal con interferencias."},waveGlitch:{decision:"merge",family:"wavesAndFields",variant:"glitch",classic:!0,reason:"Duplicaba las ondas con interferencias."},sacredGeometry:{decision:"merge",family:"kineticGeometry",variant:"sacred",classic:!0,reason:"Casi id\xE9ntico a mandala; variante sagrada."},biomech:{decision:"refactor",family:"organicStructures",variant:"biomech",classic:!0,reason:"Estructura org\xE1nica; variante de Organic Structures."},dune:{decision:"merge",family:"wavesAndFields",variant:"dunes",classic:!0,reason:"Ondas + geometr\xEDa; variante de dunas."},yinYang:{decision:"retire",family:"classics",variant:"yinYang",classic:!0,reason:"S\xEDmbolo \xFAnico, no una familia."}});function H(t,e,a,n=!1){return{label:t,effect:e,structural:a,implemented:n}}var ft=Object.freeze({fluidFields:{id:"fluidFields",label:"Fluid Fields",description:"Tejido de part\xEDculas y membranas vivas.",renderer:"webgl",effect:"fluidFields",defaultVariant:"membrane",variants:{membrane:H("Membrana","fluidFields",{topology:"open-cylinder",folds:3},!0),torus:H("Toro","fluidFields",{topology:"torus",folds:0},!0),ribbon:H("Cinta","fluidFields",{topology:"twisted-ribbon",folds:2},!0),smoke:H("Humo","fluidFields",{topology:"volume",folds:5},!0),swarm:H("Enjambre","fluidFields",{topology:"free-swarm",folds:0},!0),vortex:H("V\xF3rtice","fluidFields",{topology:"spiral-disk",folds:2},!0),nebula:H("Nebulosa","nebula",{topology:"volumetric-cloud",folds:0},!0)}},organicStructures:{id:"organicStructures",label:"Organic Structures",description:"Membranas topol\xF3gicas transl\xFAcidas y volumen real.",renderer:"webgl",effect:"organicStructures",defaultVariant:"knot",variants:{knot:H("Nudo","organicStructures",{topology:"torus-knot",shell:"translucent"},!0),cell:H("C\xE9lula","organicStructures",{topology:"cell",shell:"membrane"},!0),coral:H("Coral","organicStructures",{topology:"coral",shell:"branched"},!0),biomech:H("Biomech","organicStructures",{topology:"biomech",shell:"segmented"},!0),bioweb:H("Bioweb","bioweb",{topology:"cellular-web",shell:"filaments"},!0)}},mathematicalForms:{id:"mathematicalForms",label:"Mathematical Forms",description:"Formas matem\xE1ticas volum\xE9tricas por ray marching.",renderer:"webgl",effect:"mathematicalForms",defaultVariant:"mandelbulb",variants:{mandelbulb:H("Mandelbulb","mathematicalForms",{surface:"mandelbulb",symmetry:"radial"},!0),knot:H("Nudo SDF","mathematicalForms",{surface:"torus-knot",symmetry:"none"},!0),lattice:H("Ret\xEDcula","mathematicalForms",{surface:"lattice",symmetry:"cubic"},!0),orb:H("Orbe","mathematicalForms",{surface:"sphere",symmetry:"radial"},!0)}},temporalSystems:{id:"temporalSystems",label:"Temporal Systems",description:"Estelas, acumulaci\xF3n y memoria visual.",renderer:"webgl",effect:"temporalVeil",defaultVariant:"veil",variants:{veil:H("Velo","temporalVeil",{feedback:"warp",emitters:"filaments"},!0),echo:H("Eco","temporalVeil",{feedback:"echo",emitters:"rings"},!0),smear:H("Smear","temporalVeil",{feedback:"directional",emitters:"streaks"},!0),tunnel:H("T\xFAnel temporal","temporalVeil",{feedback:"zoom",emitters:"tunnel"},!0),datamosh:H("Datamosh","temporalVeil",{feedback:"blocks",emitters:"glitch",topology:"block-grid"},!0)}},kineticGeometry:{id:"kineticGeometry",label:"Kinetic Geometry",description:"Geometr\xEDa cin\xE9tica: t\xFAneles, espirales y simetr\xEDas radiales.",renderer:"p5",effect:"tunnel",defaultVariant:"tunnel",variants:{tunnel:H("T\xFAnel","tunnel",{symmetry:"radial",motif:"ellipses"},!0),spiral:H("Espiral","spiral",{symmetry:"spiral",motif:"dots"},!0),mandala:H("M\xE1ndala","mandala",{symmetry:"radial",motif:"petals"},!0),sacred:H("Sagrada","sacredGeometry",{symmetry:"radial",motif:"polygons"},!0),flower:H("Flor","mandala",{symmetry:"radial",motif:"flower"},!0),lineLattice:H("Ret\xEDcula de l\xEDneas","lineLattice",{symmetry:"radial",motif:"line-lattice",topology:"line-segments"},!0),burst:H("Estallido","burst",{symmetry:"radial",motif:"particles",topology:"radial-burst"},!0),arcs:H("Arcos","arcs",{symmetry:"spiral",motif:"arcs",topology:"spiral-arcs"},!0)}},wavesAndFields:{id:"wavesAndFields",label:"Waves & Fields",description:"Ondas, dunas e interferencias sobre el plano.",renderer:"p5",effect:"waves",defaultVariant:"waves",variants:{waves:H("Olas","waves",{field:"sine-lines",motif:"layered"},!0),glitch:H("Olas Glitch","waveGlitch",{field:"sine-distorted",motif:"glitch"},!0),dunes:H("Dunas","dune",{field:"dunes",motif:"sand"},!0),interference:H("Interferencia","waves",{field:"interference",motif:"ripples"},!0)}},fractalGrowth:{id:"fractalGrowth",label:"Fractal Growth",description:"Crecimiento recursivo y estructuras ramificadas.",renderer:"p5",effect:"fractal",defaultVariant:"tree",variants:{tree:H("\xC1rbol","fractal",{growth:"recursive-tree",motif:"branches"},!0),glitch:H("\xC1rbol Glitch","fractalGlitch",{growth:"recursive-tree",motif:"glitch"},!0),coral:H("Coral","biomech",{growth:"radial",motif:"coral"},!0),tendril:H("Tendril","biomech",{growth:"radial",motif:"tendrils"},!0),lightning:H("Rel\xE1mpago","lightning",{growth:"recursive-lightning",motif:"branches",topology:"fractal-tree"},!0)}},classics:{id:"classics",label:"Cl\xE1sicos",description:"Efectos hist\xF3ricos conservados fuera de la taxonom\xEDa principal.",renderer:"p5",effect:"matrix",defaultVariant:"matrix",variants:{matrix:H("Matrix","matrix",{motif:"code-rain"},!0),glitch:H("Glitch","glitch",{motif:"scanlines"},!0),melt:H("Melt","melt",{motif:"dripping"},!0),yinYang:H("Yin Yang","yinYang",{motif:"symbol"},!0)}}}),qs=Object.freeze(Object.keys(ft)),Ii=Object.freeze({fluidFields:Object.freeze(["membrane","torus","ribbon","smoke","swarm","vortex","nebula"]),organicStructures:Object.freeze(["knot","cell","coral","biomech","bioweb"]),mathematicalForms:Object.freeze(["mandelbulb","knot","lattice","orb"]),temporalSystems:Object.freeze(["veil","echo","smear","tunnel","datamosh"]),kineticGeometry:Object.freeze(["lineLattice","burst","arcs"]),fractalGrowth:Object.freeze(["lightning"])}),js=Object.freeze(Object.keys(Ii));function $s(){let t={};for(let[e,a]of Object.entries(Ii)){let n=ft[e];if(!n)continue;let o={};for(let s of a)n.variants[s]&&(o[s]=n.variants[s]);let r=Object.keys(o),i=o[n.defaultVariant]?n.defaultVariant:r[0];t[e]=Object.freeze({...n,defaultVariant:i,variants:Object.freeze(o)})}return Object.freeze(t)}var ea=$s();function Di(){return js.map(t=>ea[t]).filter(Boolean)}function ta(t){return Object.prototype.hasOwnProperty.call(ft,t)?ft[t]:null}function so(t){let e=an[t];if(e)return e.family;for(let a of Object.values(ft)){if(a.effect===t)return a.id;for(let n of Object.values(a.variants))if(n.effect===t)return a.id}return null}function wt(t){if(!t)return null;for(let e of Object.values(ft))if(e.variants?.[t.variant]?.effect===t.effect)return e.id;return so(t.effect)}function Oe(t){let e=an[t];return e?e.variant:"default"}function wa(t,e){let a=ta(t);if(!a)return null;let n=e&&a.variants[e]?e:a.defaultVariant,o=a.variants[n];return{family:a,variantId:n,entry:o,effect:o.effect||a.effect}}function nn({includeClassics:t=!0}={}){return qs.filter(e=>t||e!=="classics").map(e=>ft[e])}function Oi(){return Object.keys(an).filter(t=>an[t].decision==="retire")}function Ws(t,e){let a=ta(t);if(!a)return 0;let o=Object.keys(a.variants).indexOf(e);return o<0?0:o}function Ks(t,e){let a=ta(t);if(!a)return null;let n=Object.keys(a.variants);return n[Math.max(0,Math.min(n.length-1,Number(e)|0))]||a.defaultVariant}function zi(t,e){let a=so(t);return a?Ws(a,e||Oe(t)):0}function Ui(t,e){let a=so(t);return a?Ks(a,e):Oe(t)}var Gi=Object.freeze(["dissolve","luma","zoom","wipe","feedback"]),e0=Object.freeze(["smooth","cubic","expo","linear"]),Hi=Object.freeze({dissolve:"Disolver",luma:"Luz",zoom:"Zoom",wipe:"Barrido",feedback:"Feedback"});function lo(t,e,a){return Math.min(a,Math.max(e,t))}function qi(t,e){let a=lo(Number(e)||0,0,1);switch(t){case"linear":return a;case"cubic":return a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2;case"expo":return a===0?0:a===1?1:a<.5?Math.pow(2,20*a-10)/2:(2-Math.pow(2,-20*a+10))/2;case"smooth":default:return a*a*(3-2*a)}}function ji(t){switch(t){case"luma":return 1;case"zoom":return 2;case"wipe":return 3;case"feedback":return 1;default:return 0}}function $i(t){switch(t){case"cubic":return"cubic-bezier(0.22, 0.8, 0.25, 1)";case"expo":return"cubic-bezier(0.16, 1, 0.3, 1)";case"linear":return"linear";case"smooth":default:return"ease-in-out"}}function Vi(t){return t?.effect?wt(t):null}function Wi(t={}){let e=Number.isFinite(t.seed)?t.seed>>>0:null,a=t.random||(e!=null?Ne(e):Math.random),n=Vi(t.from),o=Vi(t.to),r=!!(n&&o&&n===o),i=t.sameBackend!==!1,s=t.audio||{},l=lo((Number(s.level)||0)*.45+(Number(s.kickFlash)||0)*.35+(Number(s.bassFast)||0)*.2,0,1),c;i?r?c=["dissolve","zoom","luma"]:c=["zoom","wipe","luma","feedback","dissolve"]:c=["luma","dissolve","wipe"];let m=c.filter(A=>A!==t.lastType),u=m.length?m:c,d=u[Math.min(u.length-1,Math.floor(a()*u.length))],p=r?1500:i?2100:1400,f=r?700:i?1400:600,y=p+a()*f;y*=1-l*.24,y=Math.round(lo(y,900,3800));let g=d==="zoom"||d==="feedback"?"cubic":d==="wipe"?"expo":"smooth",b=a()*Math.PI*2;return{type:d,durationMs:y,easing:g,direction:[Math.cos(b),Math.sin(b)],seed:Math.floor(a()*2147483647),sameFamily:r,sameBackend:i,energy:Math.round(l*100)/100}}function Ki(t){return t==="feedback"||t==="feedback-smear"?{amount:.2,decay:.025,zoom:.4}:t==="zoom"?{amount:.08,decay:.01,zoom:.2}:null}var Yi={1:[1,0,0],2:[.62,.38,0],3:[.5,.3,.2]},on=class{constructor(e,a,n={}){this.gl=e,this.quad=a,this.mips=Math.max(1,Math.min(3,n.mips||2)),this.format=n.hdr?"rgba16f":"rgba8",this.bloomQuality=n.bloomQuality||9,this.bright=new J(e,ve,ai,"post:bright"),this.blur=new J(e,ve,ni,"post:blur"),this.copy=new J(e,ve,ri,"post:copy"),this.mix=new J(e,ve,oi,"post:mix"),this.feedback=new J(e,ve,ii,"post:feedback"),this.composite=new J(e,ve,si,"post:composite"),this.levels=[],this.mixTarget=null,this.feedbackTargets=[],this.feedbackIndex=0,this.width=0,this.height=0,this.disposed=!1}resize(e,a){if(e=Math.max(1,e|0),a=Math.max(1,a|0),e===this.width&&a===this.height)return;this.width=e,this.height=a;for(let l of this.levels)l.a.dispose(),l.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=new te(this.gl,{width:e,height:a,format:this.format});for(let l of this.feedbackTargets)l.dispose();let n=Math.max(1,e>>1),o=Math.max(1,a>>1);this.feedbackTargets=[new te(this.gl,{width:n,height:o,format:this.format}),new te(this.gl,{width:n,height:o,format:this.format})],this.feedbackIndex=0;let r=this.gl;for(let l of this.feedbackTargets)l.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT);r.bindFramebuffer(r.FRAMEBUFFER,null);let i=Math.max(1,e>>1),s=Math.max(1,a>>1);for(let l=0;l<this.mips;l++)this.levels.push({a:new te(this.gl,{width:i,height:s,format:this.format}),b:new te(this.gl,{width:i,height:s,format:this.format}),width:i,height:s}),i=Math.max(1,i>>1),s=Math.max(1,s>>1)}render(e,a,n={},o=null,r=1){let i=this.gl;if(this.levels.length===0)return;o&&this.mixTarget&&(this.mixTarget.bind(),i.clearColor(0,0,0,1),i.clear(i.COLOR_BUFFER_BIT),this.mix.use().set("uSceneA",0).set("uSceneB",1).set("uMix",Math.max(0,Math.min(1,r))).set("uMode",ji(n.transitionType||"dissolve")).set("uDirection",n.transitionDirection||[1,0]).set("uSeed",Number(n.transitionSeed)||0),this._bindTexture(e.texture,0),this._bindTexture(o.texture,1),this.quad.draw(),e=this.mixTarget);let s=Math.max(0,Math.min(1,Number(n.feedback??0)));if(s>0&&this.feedbackTargets.length===2){let p=this.feedbackTargets[this.feedbackIndex],f=this.feedbackTargets[1-this.feedbackIndex];f.bind(),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),this.feedback.use().set("uScene",0).set("uPrev",1).set("uResolution",[f.width,f.height]).set("uTime",n.time??0).set("uFeedback",s).set("uDecay",Math.max(.5,Math.min(.999,Number(n.feedbackDecay??.92)))).set("uZoom",Number(n.feedbackZoom??.5)).set("uRotation",Number(n.feedbackRotation??.3)).set("uWarp",Number(n.feedbackWarp??.5)),this._bindTexture(e.texture,0),this._bindTexture(p.texture,1),this.quad.draw(),e=f,this.feedbackIndex=1-this.feedbackIndex}i.disable(i.DEPTH_TEST),i.disable(i.BLEND),i.disable(i.CULL_FACE),this.levels[0].a.bind(),i.clearColor(0,0,0,1),i.clear(i.COLOR_BUFFER_BIT),this.bright.use().set("uScene",0).set("uThreshold",n.bloomThreshold??.55).set("uKnee",n.bloomKnee??.25).set("uIntensity",1),this._bindTexture(e.texture,0),this.quad.draw();for(let p=0;p<this.levels.length;p++){let f=this.levels[p];if(p>0){let b=this.levels[p-1];f.a.bind(),i.clearColor(0,0,0,1),i.clear(i.COLOR_BUFFER_BIT),this.copy.use().set("uSource",0),this._bindTexture(b.a.texture,0),this.quad.draw()}let y=1/f.width,g=1/f.height;f.b.bind(),i.clear(i.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[y*1.4,0]).set("uQuality",this.bloomQuality),this._bindTexture(f.a.texture,0),this.quad.draw(),f.a.bind(),i.clear(i.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[0,g*1.4]).set("uQuality",this.bloomQuality),this._bindTexture(f.b.texture,0),this.quad.draw()}i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,a.width,a.height),i.clearColor(0,0,0,1),i.clear(i.COLOR_BUFFER_BIT);let c=Yi[this.levels.length]||Yi[1],m=this.levels[0]?.a,u=this.levels[1]?.a||m,d=this.levels[2]?.a||u;this.composite.use().set("uScene",0).set("uBloom0",1).set("uBloom1",2).set("uBloom2",3).set("uBloomWeights",c).set("uBloomStrength",n.bloomStrength??.9).set("uExposure",n.exposure??1).set("uVignette",n.vignette??.55).set("uGrain",n.grain??.035).set("uAberration",n.aberration??.012).set("uDuotone",Math.max(0,Math.min(1,Number(n.duotone??0)))).set("uDuotoneShadow",n.duotoneShadow||[.012,.01,.028]).set("uDuotoneMid",n.duotoneMid||[.32,.2,.62]).set("uDuotoneHighlight",n.duotoneHighlight||[.95,.93,1]).set("uTime",n.time??0).set("uResolution",[a.width,a.height]),this._bindTexture(e.texture,0),this._bindTexture(m?.texture??null,1),this._bindTexture(u?.texture??null,2),this._bindTexture(d?.texture??null,3),this.quad.draw()}_bindTexture(e,a){let n=this.gl;n.activeTexture(n.TEXTURE0+a),n.bindTexture(n.TEXTURE_2D,e)}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.levels)e.a.dispose(),e.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=null;for(let e of this.feedbackTargets)e.dispose();this.feedbackTargets=[],this.bright.dispose(),this.blur.dispose(),this.copy.dispose(),this.mix.dispose(),this.feedback.dispose(),this.composite.dispose()}}};function Xi(t={},e=null){let a={...t,...e||{}};return e&&Number.isFinite(Number(e.bloom))&&(a.bloomStrength=Number(e.bloom)),a}var fo=2,Ys=Object.freeze(["manual","generated","mutated","curated"]),co=Object.freeze({mode:"procedural",hue:.56,saturation:.9}),be=Object.freeze({bloom:.85,exposure:.98,vignette:.55,grain:.028,aberration:.014,feedback:.25,feedbackDecay:.92,duotone:0,duotoneShadow:[.012,.01,.028],duotoneMid:[.32,.2,.62],duotoneHighlight:[.95,.93,1]}),Xs=Object.freeze({enabled:!0,rates:{hue:.01,warp:.015}}),uo=0;function Be(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Qs(t){return t==null?t:JSON.parse(JSON.stringify(t))}function Je(t,e,a){return Math.min(a,Math.max(e,t))}function ze(t,e){let a=Number(t);return Number.isFinite(a)?a:e}function Et(){try{let t=globalThis.crypto;if(t&&typeof t.getRandomValues=="function"){let e=new Uint32Array(1);return t.getRandomValues(e),e[0]>>>0}}catch{}return Math.random()*4294967295>>>0}function St(t="sc"){uo=(uo+1)%16777215;let e=Math.random().toString(36).slice(2,7);return`${t}_${Date.now().toString(36)}_${uo.toString(36)}_${e}`}function Js(t){let e=Be(t)?t:{};return{...co,...e,hue:Je(ze(e.hue,co.hue),0,1),saturation:Je(ze(e.saturation,co.saturation),0,1)}}function mo(t,e){return!Array.isArray(t)||t.length!==3?e.slice():t.map((a,n)=>Je(ze(a,e[n]),0,1))}function Zs(t){let e=Be(t)?t:{},a={...be,...e};return a.bloom=Je(ze(a.bloom,be.bloom),0,3),a.exposure=Je(ze(a.exposure,be.exposure),.1,3),a.vignette=Je(ze(a.vignette,be.vignette),0,1),a.grain=Je(ze(a.grain,be.grain),0,.2),a.aberration=Je(ze(a.aberration,be.aberration),0,.1),a.feedback=Je(ze(a.feedback,be.feedback),0,1),a.feedbackDecay=Je(ze(a.feedbackDecay,be.feedbackDecay),.5,.999),a.duotone=Je(ze(a.duotone,be.duotone),0,1),a.duotoneShadow=mo(a.duotoneShadow,be.duotoneShadow),a.duotoneMid=mo(a.duotoneMid,be.duotoneMid),a.duotoneHighlight=mo(a.duotoneHighlight,be.duotoneHighlight),a}function el(t){let e=Be(t)?t:{},a=Be(e.rates)?e.rates:{};return{enabled:e.enabled!==!1,rates:{...Xs.rates,...a}}}function tl(t){if(!t||!Be(t))return null;let e=ze(t.timeOffset,0);return{timeOffset:Math.max(0,e)}}function N(t={}){let e=String(t.effect||"fluidFields"),a=String(t.variant||Oe(e)),n=Math.max(0,Math.floor(ze(t.seed??t.params?.seed,1)))>>>0,o=new Date().toISOString(),r=Ys.includes(t.origin)?t.origin:"manual";return{schemaVersion:fo,id:String(t.id||St()),name:String(t.name||""),createdAt:t.createdAt||o,updatedAt:t.updatedAt||o,origin:r,parentId:t.parentId?String(t.parentId):null,effect:e,variant:a,seed:n,params:Be(t.params)?Qs(t.params):{},palette:Js(t.palette),post:Zs(t.post),drift:el(t.drift),moment:tl(t.moment),tags:Array.isArray(t.tags)?t.tags.map(String):[],favorite:!!t.favorite}}function Mt(t){if(!Be(t))throw new Error("Escena inv\xE1lida: se esperaba un objeto");if(t.scene&&Be(t.scene))return Mt(t.scene);if(!t.state&&!t.effect)throw new Error("Escena inv\xE1lida: falta effect");if(t.state&&Be(t.state))return Ea(t.state,{id:t.id,name:t.name,createdAt:t.createdAt});let e=Number(t.schemaVersion??1);if(e>fo)throw new Error(`schemaVersion ${e} no soportada (m\xE1xima ${fo})`);return N(t)}function Ea(t={},e={}){let a=t.effect||"fluidFields",n=Be(t.params)?t.params:{},o=t.variant||Be(t.scene)&&t.scene.variant||Oe(a),r=t.seed??n.seed??(Be(t.scene)?t.scene.seed:void 0),i=Be(t.scene)?t.scene:{};return N({...i,effect:a,variant:o,seed:r,params:n,id:e.id||i.id,name:e.name||i.name,createdAt:e.createdAt||i.createdAt,origin:i.origin||"manual",parentId:i.parentId||null,palette:i.palette,post:i.post,drift:i.drift,moment:i.moment,tags:i.tags,favorite:i.favorite})}function Sa(t){let e=N(t);return{...e.params,seed:e.seed}}function al(t){let e=globalThis.TextEncoder,a=new e().encode(t),n="",o=32768;for(let l=0;l<a.length;l+=o)n+=String.fromCharCode(...a.subarray(l,l+o));let r=globalThis.btoa,i=globalThis.Buffer;return(typeof r=="function"?r(n):i.from(n,"binary").toString("base64")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function nl(t){let e=String(t).replace(/-/g,"+").replace(/_/g,"/"),a=e+"=".repeat((4-e.length%4)%4),n=globalThis.atob,o=globalThis.Buffer,r=typeof n=="function"?n(a):o.from(a,"base64").toString("binary"),i=Uint8Array.from(r,l=>l.charCodeAt(0)),s=globalThis.TextDecoder;return new s().decode(i)}function Qi(t){let e=N(t),a={e:e.effect,r:e.variant,s:e.seed,p:e.params,l:e.palette,o:e.post,d:e.drift,m:e.moment,n:e.name||void 0};return al(JSON.stringify(a))}function Ji(t){if(!t)return null;try{let e=JSON.parse(nl(t));return!Be(e)||!e.e?null:N({effect:e.e,variant:e.r,seed:e.s,params:e.p,palette:e.l,post:e.o,drift:e.d,moment:e.m,name:e.n})}catch{return null}}var po="fluidFields";function ol(t){return!Number.isFinite(t)||t<=0?1/60:Math.min(t,.05)}function il(t){return t&&t!=="auto"?t:Qe()?"lite":"high"}function rl(t,e=Math.random){return t==="auto"?1500+e()*2500:Math.max(0,Number(t)||0)}function Zi(t={}){let{container:e=null,canvas:a=null,autoStart:n=!0,effectName:o=po,params:r={},onStats:i=null}=t,s=il(t.quality),l=Za(),c=null,m=null,u=null,d=null,p=null,f=null,y=null,g=null,b=!1,A=0,h=0,x=!1,S=0,w={},E={};function M(){u&&(u.dispose(),u=null),m||(m=Me(c.gl));let C=se(c.gl,"rgba16f");u=new on(c.gl,m,{mips:c.quality.bloomMips,hdr:C,bloomQuality:c.quality.bloomQuality}),u.resize(c.width,c.height)}function F(C,P){let D=Li(C,c,P||r);return D.initialize(),D.onResize(c.width,c.height),D}function R(C,P){d&&(d.dispose(),d=null),p&&(p.dispose(),p=null),f=null,M(),y=C,d=F(C,P)}function _(C){if(!b)return;if(A=requestAnimationFrame(_),document.visibilityState==="hidden"){h=C;return}let P=h===0?16.67:C-h;h=C,l.tick(P);let D=ol(P/1e3);$a(D);let xe=He(),Ae=typeof performance<"u"?performance.now():Date.now();try{z(D,xe)}catch(tt){console.error("UmbralEngine frame error:",tt),G();return}let ce=typeof performance<"u"?performance.now():Date.now();c.cpuMs=ce-Ae,c.sampleFrame(P)&&(d.onResize(c.width,c.height),p&&p.onResize(c.width,c.height)),i&&C-S>500&&(S=C,i(Pe()))}function z(C,P=He()){let D=1;if(p&&f){f.elapsed+=C;let Na=Math.min(1,f.elapsed/Math.max(.001,f.duration));D=qi(f.easing||"smooth",Na),p.setAudioFeatures?.(P),p.update(C,P),p.render(c)}d.setAudioFeatures?.(P),d.update(C,P),d.render(c);let xe=p?p.getSceneTarget():null,Ae=d.getSceneTarget(),ce=g?.palette?.mode,ht=ce&&ce!=="procedural"?g.post:null,tt=d.getPostParams(),De=Xi(tt,ht),at=P.enabled?d.params?.audio??1:0,$e=Q(),kt=Number($e.volume?.exposure??.2),oa=Number($e.volume?.bloom??.15),_a=Number($e.kick?.bloomPulse??.18),Re=$e.feedback||{},st=Na=>Math.min(1,Math.max(0,Number(Na)||0)),Le={exposure:(De.exposure??1)*(1+(P.rms*kt+P.kickFlash*kt*.6)*at),bloomStrength:(De.bloomStrength??1)*(1+(P.high*.3+P.rms*oa+P.kickFlash*_a)*at),feedback:st((De.feedback??Re.amount??.25)+((P.bassFast||0)*Number(Re.bassZoom??.35)*.22+(P.kickFlash||0)*.12)*at),feedbackDecay:Math.min(.999,Math.max(.5,(De.feedbackDecay??Re.decay??.92)-(P.kick||0)*Number(Re.kickDecay??.035)*at)),feedbackZoom:Math.max(0,(De.feedbackZoom??Re.zoom??.5)+(P.bassFast||0)*Number(Re.bassZoom??.35)*at),feedbackRotation:(De.feedbackRotation??Re.rotation??.3)+(P.midFast||0)*Number(Re.midRotation??.4)*at,feedbackWarp:Math.max(0,(De.feedbackWarp??Re.warp??.5)+(P.highFast||0)*Number(Re.highWarp??.25)*at)},lt=Ki(f?.type);lt&&(Le.feedback=st(Le.feedback+lt.amount),Le.feedbackDecay=Math.min(.985,Le.feedbackDecay+lt.decay),Le.feedbackZoom=Math.max(0,Le.feedbackZoom+lt.zoom));let Ct={...De,...Le,...w};Number.isFinite(tt.feedbackCap)&&(Ct.feedback=Math.min(Ct.feedback??tt.feedbackCap,tt.feedbackCap)),u.render(xe||Ae,c.output,{...Ct,transitionType:f?.type||"dissolve",transitionDirection:f?.direction||[1,0],transitionSeed:f?.seed||0,transitionProgress:D},xe?Ae:null,D),p&&f&&f.elapsed>=f.duration&&(p.dispose(),p=null,f=null)}function $(){x||b||(b=!0,h=0,_(typeof performance<"u"?performance.now():Date.now()))}function G(){b=!1,A&&cancelAnimationFrame(A),A=0}function V(C){return rl(C)}function ie(C){let P={...C||{}};return delete P.variant,delete P.seed,P}function X(C=null){let P=d?d.getParameters():{},D=Ui(y,P.variant??0);return N({...C||g||{},effect:y,variant:D,seed:P.seed??1,params:ie(P)})}function B(C,P,D={}){if(!ne(C))throw new Error(`Efecto GPU desconocido: ${C}`);if(C===y)return P&&d.setParameters(P),g=D.scene?N({...D.scene,effect:C}):X(),d;y&&d&&(E[y]=d.getParameters());let xe=V(D.transitionMs??0),Ae=d,ce=y,ht=F(C,{...r,...E[C]||{},...P||{}});return Ae&&xe>0?(p&&p.dispose(),p=Ae,f={from:ce,to:C,elapsed:0,duration:xe/1e3,type:D.transitionType||"dissolve",easing:D.transitionEasing||"smooth",direction:D.transitionDirection||[1,0],seed:D.transitionSeed||0}):Ae&&(Ae.dispose(),f=null,p=null),d=ht,y=C,g=D.scene?N({...D.scene,effect:C}):X(),d}function O(C,P={}){let D=N(C);if(!ne(D.effect))throw new Error(`La escena usa un efecto no-GPU: ${D.effect}`);let xe=zi(D.effect,D.variant),Ae={...Sa(D),variant:xe},ce=V(P.transitionMs??0);if(D.effect===y&&d&&ce>0){E[y]=d.getParameters();let ht=d,tt=F(D.effect,{...r,...E[D.effect]||{},...Ae});return p&&p.dispose(),p=ht,f={from:y,to:D.effect,elapsed:0,duration:ce/1e3,type:P.transitionType||"dissolve",easing:P.transitionEasing||"smooth",direction:P.transitionDirection||[1,0],seed:P.transitionSeed||0},d=tt,g=N({...D,effect:D.effect,variant:D.variant,seed:D.seed}),g}return B(D.effect,Ae,{...P,scene:D}),g=N({...D,effect:D.effect,variant:D.variant,seed:D.seed}),g}function W(){return d?X():null}function K(C){if(!d)return[];let P=d.setParameters(C);return p&&p.setParameters(C),P.length&&(g=X()),P}function Z(){return d?d.getParameters():{}}function fe(){return d?d.getSchema():{}}function Ce(C){if(!c.setQuality(C))return;let P=d?d.getParameters():r;R(y,P)}function Ie(C){Object.assign(w,C||{})}function Pe(){return{...c.getStats(),effect:y,particleSize:d?.particleSize||0,particleCount:d?.particleCount||0,activeParticles:d?.particleCount?Math.floor(d.particleCount*(d.params.density??1)):0,transitioning:!!f,transitionFrom:f?.from||null,transitionType:f?.type||null,transitionProgress:f?Math.round(f.elapsed/f.duration*100)/100:1,renderer:"webgl2"}}function re(){c&&(c.canvas.style.display="block",$())}function Fe(){c&&(G(),p&&(p.dispose(),p=null),f=null,c.canvas.style.display="none")}function rt(C){C.preventDefault(),G(),c.contextLost=!0,c.canvas.dispatchEvent(new CustomEvent("uv:engine-context-lost"))}function et(){c.contextLost=!1;let C=y||po,P=(D=0)=>{if(!x){c.refreshExtensions?.();try{let xe=d?d.getParameters():r;R(C,xe),c.resize(),d.onResize(c.width,c.height),$()}catch(xe){if(D<3){setTimeout(()=>P(D+1),120);return}console.error("No se pudo restaurar el contexto WebGL:",xe),window.dispatchEvent(new CustomEvent("uv:engine-restore-failed",{detail:{error:xe}}))}}};typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>P(0)):P(0)}function L(){x||(x=!0,G(),le(),d&&d.dispose(),d=null,g=null,p&&p.dispose(),p=null,u&&u.dispose(),u=null,m&&m.dispose(),m=null,c&&(c.canvas.removeEventListener("webglcontextlost",rt),c.canvas.removeEventListener("webglcontextrestored",et),c.dispose()),c=null)}c=new tn({container:e,canvas:a,quality:s,onScaleChange:(C,P)=>{u&&u.resize(C,P),d&&d.onResize(C,P),p&&p.onResize(C,P)}}),c.canvas.addEventListener("webglcontextlost",rt,!1),c.canvas.addEventListener("webglcontextrestored",et,!1);function Y(C){let P=C?.detail?.lite??Qe();Ce(P?"lite":"high")}window.addEventListener("uv:lite-mode",Y);let le=()=>window.removeEventListener("uv:lite-mode",Y);try{R(o||po,r)}catch(C){throw u&&u.dispose(),u=null,m&&m.dispose(),m=null,window.removeEventListener("uv:lite-mode",Y),c.dispose(),c=null,C}return n&&$(),{get canvas(){return c?.canvas||null},get gl(){return c?.gl||null},get renderer(){return c},get effect(){return d},get currentEffect(){return y},get currentScene(){return g?N(g):null},get transitioning(){return!!f},get running(){return b},get fpsCounter(){return l},start:$,stop:G,show:re,hide:Fe,renderFrame:z,setEffect:B,setScene:O,getScene:W,setParameters:K,getParameters:Z,getSchema:fe,setQuality:Ce,setPostParams:Ie,getStats:Pe,dispose:L}}function go(t,e){return!(t&&e)}function ho(t){t&&(t.parentNode?t.parentNode.removeChild(t):t.remove?.())}function er(t={}){let e=t.source;if(!e||!e.width||!e.height)return null;let a=t.container||document.body,n=a.ownerDocument||document,o=Math.max(0,Number(t.durationMs)||0),r=t.easing||"ease-in-out",i=t.type||"dissolve",s;try{s=n.createElement("canvas")}catch{return null}s.width=e.width,s.height=e.height,s.className="uv-backend-crossfade",s.setAttribute("aria-hidden","true"),s.style.position="fixed",s.style.inset="0",s.style.width="100%",s.style.height="100%",s.style.zIndex="5",s.style.pointerEvents="none",s.style.opacity="1",s.style.transformOrigin="center",s.style.willChange="opacity, transform, clip-path",s.style.transition=`opacity ${o}ms ${r}, transform ${o}ms ${r}, clip-path ${o}ms ${r}`,i==="wipe"&&(s.style.clipPath="inset(0 0 0 0)");let l;try{l=t.contextFactory?t.contextFactory(s):s.getContext("2d")}catch{l=null}if(!l)return null;try{l.drawImage(e,0,0)}catch{return ho(s),null}a.appendChild(s);let c=t.requestFrame||(typeof requestAnimationFrame=="function"?requestAnimationFrame:f=>setTimeout(f,16)),m=t.setTimeoutFn||(typeof setTimeout=="function"?setTimeout:f=>f()),u=!1,d=!1;function p(){d||(d=!0,i==="zoom"?(s.style.transform="scale(1.08)",s.style.opacity="0"):i==="wipe"?s.style.clipPath="inset(0 0 0 100%)":s.style.opacity="0")}return{canvas:s,finish(){u||(u=!0,c(()=>c(p)),m(p,80),m(()=>ho(s),o+160))},cancel(){u||(u=!0,ho(s))}}}var Ma=null,ar=null,Ot=null,Se=null,qe=null,Ta=null,q=null,rn=null,pt=null,Ze=null,ln={isLite:!1},Tt=!1,tr=null,zt=null,sl=oo();function bo(){ln={...ln,isLite:Qe()}}function ll(){pt&&(pt.style.display="none"),qe&&qe.stop()}function nr(){pt&&(pt.style.display="block")}function or(){return document.querySelector("#generator main")||document.body}function cl(){return q?.canvas&&q.canvas.style.display!=="none"?q.canvas:pt&&pt.style.display!=="none"?pt:q?.canvas||pt}function ir(t){zt&&(zt.cancel(),zt=null);let e=cl();e&&(zt=er({source:e,durationMs:t.transitionMs,easing:$i(t.transitionEasing),type:t.transitionType,container:document.body}))}function sn(){zt&&(zt.finish(),zt=null)}function rr(t,e={}){if(!Se)return{transitionMs:0};if(e.transitionMs===0)return{...e,transitionMs:0};if(e.transitionType&&Number.isFinite(Number(e.transitionMs)))return{...e};let a=ne(Se),n=ne(t),o=un(),r=N({effect:t,variant:Oe(t)}),i=Wi({from:o,to:r,audio:He(),lastType:tr,sameBackend:a===n});return tr=i.type,{...i,transitionMs:e.transitionMs==="auto"||e.transitionMs==null?i.durationMs:e.transitionMs,transitionType:e.transitionType||i.type,transitionEasing:e.transitionEasing||i.easing,transitionDirection:e.transitionDirection||i.direction,transitionSeed:e.transitionSeed??i.seed}}function vo(t,e=null,a={}){if(!Zt[t]){console.warn("Efecto GPU no encontrado:",t);return}if(Ma&&ll(),rn=e||rn||or(),q){let n=q.currentEffect===t,o=q.running;q.setEffect(t,void 0,{transitionMs:n||!o?0:a.transitionMs??1e3,transitionType:a.transitionType,transitionEasing:a.transitionEasing,transitionDirection:a.transitionDirection,transitionSeed:a.transitionSeed}),q.show(),Ta=q.fpsCounter}else{try{q=Zi({container:rn,effectName:t,quality:Qe()?"lite":"auto"})}catch(n){console.error("No se pudo iniciar el motor GPU:",n),q=null,typeof window<"u"&&typeof window.dispatchEvent=="function"&&window.dispatchEvent(new CustomEvent("uv:engine-unavailable",{detail:{effectName:t,error:n}}));return}Ta=q.fpsCounter}Ot=null,Se=t,Ze=q?.getScene?.()||N({effect:t,variant:Oe(t)}),Tt&&q&&q.stop()}function ul(t,e=null){if(typeof p5>"u"){console.warn("p5.js no est\xE1 cargado \u2014 el visualizador requiere p5");return}if(dt[t]||(console.warn("Efecto no encontrado:",t),t="tunnel"),q&&q.hide(),nr(),bo(),!Ma){Ma=new p5(a=>{a.setup=function(){let n=a.createCanvas(window.innerWidth,window.innerHeight),o=or();n&&n.elt&&o&&n.elt.parentNode!==o&&o.appendChild(n.elt),pt=n&&n.elt?n.elt:null;let r=sl.isMobile?1:1.5;a.pixelDensity(Math.min(window.devicePixelRatio||1,r)),a.colorMode(a.HSB,360,100,100),a.stroke(255),a.noFill()},a.windowResized=function(){a.resizeCanvas(window.innerWidth,window.innerHeight)},bo(),Se=t,Ze=N({effect:t,variant:Oe(t)}),ar=a,Ot=dt[t](a),Ta=Za(),qe=_i({targetFps:60,fpsCounter:Ta,onFrame:()=>{Ot&&Ot.draw&&(ln.variant=Ze?.variant,Ot.draw(ln))}}),qe.start(),Tt&&qe.stop(),a.draw=function(){}},e||rn||null);return}sr(t)}function cn(t="tunnel",e=null){if(ne(t)){vo(t,e);return}ul(t,e)}function sr(t,e={}){let a=ne(t);if(!a&&!dt[t]){console.warn("Efecto no encontrado:",t);return}let n=rr(t,e),o=ne(Se);if(!!Se&&go(o,a)&&n.transitionMs>0&&ir(n),a){vo(t,null,n),sn();return}if(!Ma){cn(t),sn();return}q&&q.hide(),nr(),bo();let i=ar||Ma;Se=t,Ot=dt[t](i),Ze=N({effect:t,variant:Oe(t)}),qe&&!qe.isRunning()&&!Tt&&qe.start(),Tt&&q&&q.stop(),sn()}function yo(t,e={}){let a=N(t);if(!ne(a.effect)&&!dt[a.effect])return console.warn("Efecto no encontrado:",a.effect),null;let n=rr(a.effect,e),o=ne(Se),r=ne(a.effect);return r?(!!Se&&go(o,r)&&n.transitionMs>0&&ir(n),vo(a.effect,null,n),q&&q.setScene(a,n),Se=a.effect,Ot=null,Ze=a,sn(),a):(sr(a.effect,n),Se=a.effect,Ze=a,a)}function un(){return Se?ne(Se)&&q?(Ze=q.getScene(),Ze):Ze&&Ze.effect===Se?N(Ze):N({effect:Se,variant:Oe(Se)}):null}function lr(t){return Tt=!!t,Tt?(q&&q.stop(),qe&&qe.stop()):ne(Se)&&q?q.show():qe&&qe.start(),Tt}function cr(){return Tt}function Ft(t){return q?q.setParameters(t):[]}function aa(){return q?q.getParameters():{}}function ur(){return q?q.getSchema():{}}function mn(){return q?q.getStats():null}function xo(){return q}function mr(){return q?q.fpsCounter:Ta}var dn=null,dr=!1,fn=null;function fr(t,e,a){if(Ao(),!e||e.length===0){console.warn("No hay efectos disponibles para transici\xF3n");return}fn=a,dr=!0;let n=0;dn=setInterval(()=>{fn&&(n=(n+1)%e.length,fn(e[n]))},t)}function Ao(){dn&&(clearInterval(dn),dn=null),dr=!1,fn=null}var wo=["1","2","3","4","5","6","7","8","9","0","-","="],ml={tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",particles:"Part\xEDculas",waves:"Olas",fractal:"Fractal",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"Fractal Glitch",waveGlitch:"Wave Glitch",sacredGeometry:"Geometr\xEDa Sagrada",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang",fluidFields:"Fluid Fields",organicStructures:"Organic Structures",mathematicalForms:"Mathematical Forms",temporalVeil:"Temporal Veil"};function gr(t,e,a,n={}){if(!t||!e)return null;let o={...ml,...n.labels||{}},r=Object.keys(e),i=Array.isArray(n.order)&&n.order.length>0?n.order.filter(y=>r.includes(y)).concat(r.filter(y=>!n.order.includes(y))):r.sort(),s=fl(),l=new Map,c=new Set(n.classicNames||[]);for(let y of i){let g=document.createElement("button");if(g.className=`thumb${c.has(y)?" is-classic":""}`,g.type="button",g.setAttribute("aria-label",o[y]||y),g.setAttribute("aria-pressed","false"),g.dataset.effectName=y,c.has(y)){let S=document.createElement("span");S.className="thumb-classic-badge",S.textContent="Cl\xE1sico",g.appendChild(S)}let b=wo[l.size];if(b){let S=document.createElement("span");S.className="thumb-key",S.textContent=b,g.appendChild(S)}let A=document.createElement("span");if(A.className="thumb-label",A.textContent=o[y]||y,g.appendChild(A),!s){let S=document.createElement("canvas");S.width=80,S.height=80,g.appendChild(S)}g.addEventListener("click",()=>a?.(y)),t.appendChild(g);let h=g.querySelector("canvas");if(l.set(y,{btn:g,preview:h}),h){let S=e[y],w=h.getContext("2d");if(w&&S)try{if(typeof S.preview=="function")S.preview(w,h.width,h.height,.6);else{let E=pr(h),M=S(E);for(let F=0;F<4;F++)M.draw()}}catch{}}let x=e[y]?.thumbnail;if(h&&x){let S=h.getContext("2d"),w=document.createElement("img");w.onload=()=>{if(!S)return;let E=h.width,M=Math.max(E/w.width,E/w.height),F=w.width*M,R=w.height*M;S.globalCompositeOperation="source-over",S.fillStyle="#04040a",S.fillRect(0,0,E,E),S.drawImage(w,(E-F)/2,(E-R)/2,F,R)},w.src=x}}let m=null,u=null,d=y=>{p(),u=y;let{preview:g}=l.get(y)||{},b=e[y];if(!g||!b||b.thumbnail)return;if(typeof b.preview=="function"){let M=g.getContext("2d"),F=0,R=_=>{if(u===y){try{b.preview(M,g.width,g.height,_/1e3)}catch{return}F=requestAnimationFrame(R)}};F=requestAnimationFrame(R),m=()=>{u=null,cancelAnimationFrame(F)};return}let A=pr(g),h=b(A),x=0,S=1e3/5,w=0,E=M=>{if(u===y){if(M-x>=S){x=M;try{h.draw()}catch{return}}w=requestAnimationFrame(E)}};w=requestAnimationFrame(E),m=()=>{u=null,cancelAnimationFrame(w)}},p=()=>{m&&m(),m=null};return{highlight:y=>{if(l.has(y)){for(let[g,{btn:b}]of l)b.setAttribute("aria-pressed",g===y?"true":"false");d(y)}},stopPreview:p,getNames:()=>i,getKey:y=>{let g=i.indexOf(y);return g>=0&&g<wo.length?wo[g]:null},destroy:()=>{p(),t.innerHTML=""}}}function pr(t){let e=t.getContext("2d"),a=t.width,n=t.height,o=()=>{},r={mode:"RGB",maxR:255,maxG:255,maxB:255},i={on:!1,r:0,g:0,b:0,a:255};return{width:a,height:n,background:(s,l)=>{let c=typeof l=="number"?l:255;e.fillStyle=`rgba(0, 0, 0, ${c/255})`,e.fillRect(0,0,a,n)},noFill:()=>{i.on=!1,e.fillStyle="transparent"},fill:(s,l,c,m)=>{i.on=!0,i.r=s,i.g=l,i.b=c,i.a=m??255,e.fillStyle=hr(r,s,l,c,i.a)},stroke:(s,l,c,m)=>{e.strokeStyle=hr(r,s,l,c,m??255)},strokeWeight:s=>{e.lineWidth=s},colorMode:(s,l,c,m)=>{r.mode=s,r.maxR=l??255,r.maxG=c??l??255,r.maxB=m??l??255},translate:(s,l)=>{e.translate(s,l)},push:()=>{e.save()},pop:()=>{e.restore()},rotate:s=>{e.rotate(s)},ellipse:(s,l,c,m)=>{e.beginPath(),e.ellipse(s,l,c/2,m/2,0,0,Math.PI*2),i.on&&e.fill(),e.stroke()},line:(s,l,c,m)=>{e.beginPath(),e.moveTo(s,l),e.lineTo(c,m),e.stroke()},point:(s,l)=>{e.fillRect(s,l,1,1)},rect:(s,l,c,m)=>{e.strokeRect(s,l,c,m),i.on&&e.fillRect(s,l,c,m)},beginShape:o,endShape:o,vertex:(s,l)=>{e.lineTo(s,l)},PI:Math.PI,TWO_PI:Math.PI*2,HALF_PI:Math.PI/2,HSB:"HSB",RGB:"RGB",DEGREES:"degrees",RADIANS:"radians",createCanvas:o}}function hr(t,e,a,n,o){let r=(i,s)=>s===255?i:i/s*255;return t.mode==="HSB"?dl(e,a,n,o):`rgba(${r(e,t.maxR)}, ${r(a,t.maxG)}, ${r(n,t.maxB)}, ${o/255})`}function dl(t,e,a,n){t=(t%360+360)%360/360,e=Math.min(1,Math.max(0,e/100));let o=Math.min(1,Math.max(0,a/100)),r=Math.floor(t*6),i=t*6-r,s=o*(1-e),l=o*(1-i*e),c=o*(1-(1-i)*e),m,u,d;switch(r%6){case 0:m=o,u=c,d=s;break;case 1:m=l,u=o,d=s;break;case 2:m=s,u=o,d=c;break;case 3:m=s,u=l,d=o;break;case 4:m=c,u=s,d=o;break;case 5:m=o,u=s,d=l;break}return`rgba(${Math.round(m*255)}, ${Math.round(u*255)}, ${Math.round(d*255)}, ${n/255})`}function fl(){try{let t=navigator.deviceMemory;if(typeof t=="number"&&t<4)return!0;let e=navigator.hardwareConcurrency;if(typeof e=="number"&&e<4)return!0;let a=navigator.connection;if(a&&a.saveData)return!0}catch{}return!1}var br={play:["M8 5.5v13l11-6.5z"],pause:["M8 5v14","M16 5v14"],prev:["M18 6l-9 6 9 6z","M6 6v12"],next:["M6 6l9 6-9 6z","M18 6v12"],mic:["M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3z","M6 11a6 6 0 0 0 12 0","M12 17v4","M9 21h6"],camera:["M4 8h3l2-2h6l2 2h3v11H4z","M12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"],share:["M12 16V4","M7 9l5-5 5 5","M5 14v5h14v-5"],bookmark:["M6 4h12v17l-6-4-6 4z"],expand:["M4 9V4h5","M20 9V4h-5","M4 15v5h5","M20 15v5h-5"],collapse:["M9 4v5H4","M15 4v5h5","M9 20v-5H4","M15 20v-5h5"],chevron:["M8 10l4 4 4-4"],sliders:["M4 7h10","M18 7h2","M4 12h4","M12 12h8","M4 17h12","M20 17h0","M16 5v4","M10 10v4","M16 15v4"],cube:["M12 3l8 4.5v9L12 21l-8-4.5v-9z","M12 12l8-4.5","M12 12L4 7.5","M12 12v9"],wave:["M3 14c3 0 3-6 6-6s3 8 6 8 3-6 6-6"],circle:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],dice:["M5 5h14v14H5z","M9 9h.01","M15 9h.01","M12 12h.01","M9 15h.01","M15 15h.01"],reset:["M4 10a8 8 0 1 1 2 7","M4 4v6h6"],close:["M6 6l12 12","M18 6L6 18"],menu:["M4 7h16","M4 12h16","M4 17h16"],grid:["M4 4h6v6H4z","M14 4h6v6h-6z","M4 14h6v6H4z","M14 14h6v6h-6z"],info:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 11v5","M12 8h.01"],moon:["M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"],trash:["M5 7h14","M9 7V5h6v2","M7 7l1 13h8l1-13"],sparkle:["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"],external:["M14 4h6v6","M20 4l-9 9","M11 5H5v14h14v-6"]};function ye(t,e=16){let a="http://www.w3.org/2000/svg",n=document.createElementNS(a,"svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("width",String(e)),n.setAttribute("height",String(e)),n.setAttribute("fill","none"),n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width","1.5"),n.setAttribute("stroke-linecap","round"),n.setAttribute("stroke-linejoin","round"),n.setAttribute("aria-hidden","true"),n.classList.add("uv-icon");let o=br[t]||br.circle;for(let r of o){let i=document.createElementNS(a,"path");i.setAttribute("d",r),n.appendChild(i)}return n}var pl=new Set(["seed"]),vr=["Forma","Movimiento","Apariencia","Comportamiento"],hl={Forma:"cube",Movimiento:"wave",Apariencia:"circle",Comportamiento:"sliders"};function yr(t,{onChange:e=null,emptyText:a=null}={}){if(!t)return{refresh(){},destroy(){}};let n=document.createElement("div");n.className="uv-params-list",n.id="effect-params-list";let o=document.createElement("div");o.className="uv-params-actions";let r=document.createElement("button");r.type="button",r.className="uv-btn uv-btn-quiet",r.append(ye("reset",14),document.createTextNode("Reiniciar")),o.appendChild(r),t.append(n,o),t.hidden=!0;let i=null,s={};function l(){e&&e(aa())}function c(f,y,g){let b=document.createElement("div");b.className="uv-param-row";let A=document.createElement("label");A.textContent=y.label||f,A.htmlFor=`uv-param-${f}`;let h=document.createElement("input");h.type="range",h.id=`uv-param-${f}`,h.min=String(y.min??0),h.max=String(y.max??1),h.step=y.type==="int"?"1":"0.01",h.value=String(g),f==="hue"&&(h.dataset.kind="hue");let x=()=>{let w=Number(h.min)||0,E=Number(h.max)||1,M=E===w?0:(Number(h.value)-w)/(E-w)*100;h.style.setProperty("--fill",`${M}%`)};x();let S=document.createElement("span");return S.className="uv-param-value",S.textContent=y.type==="int"?String(g):Number(g).toFixed(2),h.addEventListener("input",()=>{let w=Number(h.value);Ft({[f]:w}),S.textContent=y.type==="int"?String(w):w.toFixed(2),x(),l()}),b.append(A,h,S),b}function m(f,y,g){let b=document.createElement("div");b.className="uv-param-row uv-param-toggle";let A=document.createElement("label");A.textContent=y.label||f,A.htmlFor=`uv-param-${f}`;let h=document.createElement("span");h.className="uv-switch";let x=document.createElement("input");x.type="checkbox",x.id=`uv-param-${f}`,x.checked=!!g;let S=document.createElement("span");return S.className="uv-switch-track",h.append(x,S),x.addEventListener("change",()=>{Ft({[f]:x.checked}),l()}),b.append(A,h),b}function u(f,y){let g=document.createElement("div");g.className="uv-param-row uv-param-seed";let b=document.createElement("label");b.textContent=f.label||"Seed";let A=document.createElement("span");A.className="uv-seed-value",A.textContent=String(y);let h=document.createElement("button");return h.type="button",h.className="uv-btn uv-btn-icon",h.title="Nueva seed",h.setAttribute("aria-label","Nueva seed"),h.appendChild(ye("dice",15)),h.addEventListener("click",()=>{let x=Math.floor(Math.random()*1e5);Ft({seed:x}),A.textContent=String(x),l()}),g.append(b,A,h),g}function d(f,y,g){let b=document.createElement("section");b.className="uv-param-group";let A=document.createElement("button");A.type="button",A.className="uv-param-group-head",A.setAttribute("aria-expanded","true"),A.append(ye(hl[f]||"sliders",14));let h=document.createElement("span");h.textContent=f,A.appendChild(h),A.appendChild(ye("chevron",14));let x=document.createElement("div");x.className="uv-param-group-body";for(let[S,w]of y)w.type==="boolean"?x.appendChild(m(S,w,g[S]??w.default)):pl.has(S)?x.appendChild(u(w,g[S]??w.default)):x.appendChild(c(S,w,g[S]??w.default));return A.addEventListener("click",()=>{let S=A.getAttribute("aria-expanded")!=="false";A.setAttribute("aria-expanded",String(!S)),x.hidden=S}),b.append(A,x),b}function p(){n.innerHTML="",s=ur();let f=aa(),y=Object.entries(s);if(o.hidden=y.length===0,y.length===0){let A=document.createElement("p");A.className="uv-params-empty",A.textContent=a||"Este efecto no expone par\xE1metros en vivo.",n.appendChild(A);return}let g=new Map;for(let[A,h]of y){let x=h.group||"Par\xE1metros";g.has(x)||g.set(x,[]),g.get(x).push([A,h])}let b=[...g.keys()].sort((A,h)=>{let x=vr.indexOf(A),S=vr.indexOf(h);return(x<0?99:x)-(S<0?99:S)});for(let A of b)n.appendChild(d(A,g.get(A),f))}return r.addEventListener("click",()=>{if(!i)return;let f={};for(let[y,g]of Object.entries(s))f[y]=g.default;Ft(f),p(),l()}),{refresh(f){if(i=f,!f||!ne(f)){t.hidden=!0,n.innerHTML="",s={};return}t.hidden=!1,p()},getEffectName(){return i},destroy(){t.hidden=!0,n.innerHTML=""}}}var gl=[{label:"Kick",path:"kick.depth",min:0,max:1.5,step:.01,digits:2},{label:"Retumbe",path:"kick.decaySec",min:.4,max:2.5,step:.05,digits:2},{label:"Sensibilidad",path:"kick.sensitivity",min:.2,max:3,step:.05,digits:2},{label:"Torsi\xF3n",path:"midFlow.twist",min:0,max:.6,step:.01,digits:2},{label:"Shimmer",path:"highShimmer.porosity",min:0,max:1.5,step:.01,digits:2},{label:"Volumen",path:"volume.exposure",min:0,max:.8,step:.01,digits:2},{label:"Din\xE1mica",path:"dynamics.autoGain",min:0,max:1,step:.01,digits:2}];function bl(t,e){return e.split(".").reduce((a,n)=>a==null?a:a[n],t)}function xr(t){if(!t)return{refresh(){}};let e=document.createElement("section");e.className="uv-audio-panel";let a=document.createElement("div");a.className="uv-audio-head",a.append(ye("wave",14));let n=document.createElement("span");n.textContent="Audio reactivo",a.appendChild(n);let o=document.createElement("button");o.type="button",o.className="uv-btn uv-btn-icon",o.title="Reiniciar audio",o.setAttribute("aria-label","Reiniciar audio"),o.appendChild(ye("reset",14)),o.addEventListener("click",()=>{zo(),h()}),a.appendChild(o),e.appendChild(a);let r=document.createElement("div");r.className="uv-audio-body",e.appendChild(r);function i(w,E,M,F){let R=document.createElement("div");R.className="uv-param-row uv-audio-row";let _=document.createElement("label");_.textContent=w;let z=document.createElement("select");z.className="uv-select";for(let[$,G]of E){let V=document.createElement("option");V.value=$,V.textContent=G,$===M&&(V.selected=!0),z.appendChild(V)}return z.addEventListener("change",()=>F(z.value)),R.append(_,z),r.appendChild(R),z}function s(w,E){let M=document.createElement("div");M.className="uv-param-row";let F=document.createElement("label");F.textContent=w.label;let R=document.createElement("input");R.type="range",R.min=String(w.min),R.max=String(w.max),R.step=String(w.step),R.value=String(E);let _=document.createElement("span");_.className="uv-param-value",_.textContent=Number(E).toFixed(w.digits);let z=()=>{let $=(Number(R.value)-w.min)/(w.max-w.min)*100;R.style.setProperty("--fill",`${$}%`)};z(),R.addEventListener("input",()=>{let $=Number(R.value);$t(w.path,$),_.textContent=$.toFixed(w.digits),z()}),M.append(F,R,_),r.appendChild(M)}let l=document.createElement("div");l.className="uv-param-row uv-audio-row";let c=document.createElement("label");c.textContent="BPM";let m=document.createElement("span");m.className="uv-bpm-wrap";let u=document.createElement("input");u.type="number",u.min="60",u.max="200",u.step="1",u.className="uv-number";let d=document.createElement("button");d.type="button",d.className="uv-btn uv-btn-quiet",d.textContent="Auto",m.append(u,d),l.append(c,m),r.appendChild(l);function p(){let w=Q().sync?.bpm,E=typeof w!="number";u.value=String(E?Q().sync?.fallbackBpm??128:w),u.disabled=E,d.textContent=E?"Auto":"Manual",d.classList.toggle("is-on",E),d.setAttribute("aria-pressed",String(E)),d.title=E?"BPM autom\xE1tico \xB7 click para fijar manual":"BPM manual \xB7 click para volver a autom\xE1tico"}u.addEventListener("change",()=>{let w=Math.max(60,Math.min(200,Number(u.value)||128));$t("sync.bpm",w),p()}),d.addEventListener("click",()=>{if(typeof Q().sync?.bpm=="number")$t("sync.bpm","auto");else{let E=He().bpm||Q().sync?.fallbackBpm||128;$t("sync.bpm",Math.round(E))}p()});let f=document.createElement("div");f.className="uv-audio-status";let y=document.createElement("span");y.className="uv-audio-status-text";let g=document.createElement("span");g.className="uv-phase-track";let b=document.createElement("span");b.className="uv-phase-fill",g.appendChild(b);let A=document.createElement("span");A.className="uv-kick-dot",f.append(A,y,g),e.appendChild(f);function h(){r.replaceChildren(),p();let w=Q().sync?.mode||"grid";i("Sincron\xEDa",[["grid","Grilla 4/4"],["kick","Kick real"],["off","Off"]],w,E=>$t("sync.mode",E)),r.appendChild(l);for(let E of gl)s(E,Number(bl(Q(),E.path)??E.min));p()}t.appendChild(e),h();let x=0;function S(){let w=performance.now();if(w-x<120)return;x=w;let E=He(),M=E.syncMode==="grid"?"4/4":E.syncMode==="kick"?"kick":"off",F=E.bpm?Math.round(E.bpm):"\u2014",R=Math.round((E.tempoConfidence||0)*100);y.textContent=`${M} \xB7 ${F} BPM \xB7 ${R}%`,b.style.width=`${Math.max(0,Math.min(1,E.beatPhase||0))*100}%`,A.style.transform=`scale(${1+Math.min(1.4,E.kick||0)*.9})`,A.classList.toggle("is-hit",(E.kick||0)>.35)}return{refresh:S,rebuild:h}}var Fa=42;function Ar(t){if(!t)return{start(){},stop(){}};let e=156,a=34,n=Math.min(window.devicePixelRatio||1,2);t.width=Math.round(e*n),t.height=Math.round(a*n),t.style.width=`${e}px`,t.style.height=`${a}px`;let o=t.getContext("2d");if(!o)return{start(){},stop(){}};o.scale(n,n);let r=new Float32Array(Fa),i=0,s=!1,l=0;function c(u){return u<.3?"187, 140, 255":u<.68?"137, 176, 255":"226, 221, 242"}function m(u){if(!s||(i=requestAnimationFrame(m),u-l<24))return;l=u;let d=Go(),p=He(),f=!!d&&p.enabled,y=e,g=a;o.clearRect(0,0,y,g);let b=1.4,A=(y-b*(Fa-1))/Fa,h=g-1;for(let M=0;M<Fa;M++){let F=M/(Fa-1),R=Math.pow(F,1.9),_=d?Math.min(d.length-1,Math.floor(R*d.length*.58)+1):0,z=d?d[_]/255:0;f&&(z=Math.pow(z,.78)),r[M]=Math.max(z,r[M]*.9);let $=Math.max(f?1.2:.8,z*(g-4)),G=M*(A+b),V=c(F);if(o.fillStyle=`rgba(${V}, ${f?.78:.22})`,o.fillRect(G,h-$,A,$),f&&r[M]>.04){let ie=h-r[M]*(g-4);o.fillStyle=`rgba(${V}, 0.95)`,o.fillRect(G,Math.max(0,ie-1),A,1)}}let x=g-4,S=["187, 140, 255","137, 176, 255","226, 221, 242"],w=[p.bass,p.mid,p.high],E=y/3;for(let M=0;M<3;M++){o.fillStyle="rgba(255, 255, 255, 0.08)",o.fillRect(M*E,x,E-2,2);let F=f?Math.min(1,w[M]/1.2):0;o.fillStyle=`rgba(${S[M]}, ${f?.95:.2})`,o.fillRect(M*E,x,Math.max(0,(E-2)*F),2)}}return{start(){s||(s=!0,l=0,i=requestAnimationFrame(m))},stop(){s=!1,i&&cancelAnimationFrame(i),i=0},destroy(){this.stop(),o.clearRect(0,0,e,a)}}}var Eo="umbral-vision:presets",vl="umbral-vision:presets:backup",Ut={data:[],warned:!1};function wr(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function yl(t){if(!t||typeof t!="object")return null;let e=t.state&&typeof t.state=="object"?t.state:{},a;try{a=e.scene?Mt(e.scene):Ea(e,{id:t.id,name:t.name,createdAt:t.createdAt})}catch{return null}let n=t.id||a.id,o=N({...a,id:n,name:t.name||a.name,createdAt:t.createdAt||a.createdAt,updatedAt:a.updatedAt||t.createdAt||new Date().toISOString()});return{...t,id:n,name:t.name||o.name,createdAt:t.createdAt||o.createdAt,state:{...e,effect:e.effect||o.effect,interval:e.interval??null,audioEnabled:!!e.audioEnabled,params:e.params===void 0?null:e.params,scene:o}}}function So(){return[...na()].sort((e,a)=>String(a.createdAt).localeCompare(String(e.createdAt)))}function Mo(t,e){if(!t||!e)return null;let a=String(t).trim();if(!a)return null;let n=na(),o=e.presetId||wr(),r=e.scene?Mt(e.scene):Ea(e,{id:o,name:a}),i=N({...r,id:o,name:a,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}),s={id:o,name:a,state:{effect:e.effect||i.effect,interval:e.interval??null,audioEnabled:!!e.audioEnabled,params:e.params===void 0?null:e.params,scene:i},createdAt:i.createdAt},l=n.findIndex(c=>c.id===o);return l>=0?n[l]=s:n.push(s),ka(n),s}function pn(t,e,a={}){return e?Mo(t,{effect:e.effect,interval:a.interval??null,audioEnabled:!!a.audioEnabled,params:Sa(e),scene:e,presetId:e.id}):null}function Er(t="manual"){try{let e=localStorage.getItem(Eo);if(!e)return 0;let a=JSON.parse(e);return!Array.isArray(a)||a.length===0?0:(localStorage.setItem(vl,JSON.stringify({at:new Date().toISOString(),reason:t,presets:a})),a.length)}catch{return 0}}function Sr(t){if(typeof t!="function")return 0;let e=na(),a=e.filter(t),n=e.length-a.length;return n>0&&ka(a),n}function Mr(t,{replace:e=!1}={}){let a=e?[]:na(),n=0;return(t||[]).forEach((o,r)=>{if(!o)return;let i=N(o),s=i.id||wr(),l={id:s,name:i.name||`Nocturne ${r+1}`,state:{effect:i.effect,interval:null,audioEnabled:!1,params:Sa(i),scene:N({...i,id:s})},createdAt:new Date(Date.now()-r*1e3).toISOString()},c=a.findIndex(m=>m.id===s);c>=0?a[c]=l:a.push(l),n++}),n>0&&ka(a),{added:n,total:a.length}}function Tr(t){let e=na(),a=e.findIndex(n=>n.id===t);return a<0?!1:(e.splice(a,1),ka(e),!0)}function Ra(){return na().map(t=>t.state?.scene).filter(Boolean)}function na(){let t=[];try{let a=localStorage.getItem(Eo);if(a){let n=JSON.parse(a);Array.isArray(n)&&(t=n)}}catch{return Ut.data.slice()}let e=t.map(yl).filter(Boolean);try{let a=JSON.stringify(t),n=JSON.stringify(e);t.length&&a!==n&&ka(e)}catch{}return Ut.data=e.slice(),e}function ka(t){try{localStorage.setItem(Eo,JSON.stringify(t)),Ut.data=t.slice(),Ut.warned=!1}catch{Ut.data=t.slice(),Ut.warned||(Ut.warned=!0,typeof window<"u"&&window.dispatchEvent(new CustomEvent("uv:toast",{detail:{text:"Los presets no persistir\xE1n al cerrar esta ventana",duration:3500}})))}}var Fr="umbral-vision-pack",Rr=1;function kr(t,{name:e="Umbral Vision",includeThumbnails:a=!1}={}){let n=(t||[]).map(o=>{let r=N(o),i={id:r.id,scene:r};return a&&o.thumbnail&&(i.thumbnail=o.thumbnail),i});return{format:Fr,version:Rr,name:String(e||"Umbral Vision"),createdAt:new Date().toISOString(),count:n.length,scenes:n}}function Cr(t){return JSON.stringify(t,null,2)}function xl(t){let e=typeof t=="string"?JSON.parse(t):t;if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Pack inv\xE1lido: se esperaba un objeto");if(e.format!==Fr)throw new Error(`Pack inv\xE1lido: formato "${e.format||"desconocido"}"`);if(Number(e.version)>Rr)throw new Error(`Pack con versi\xF3n ${e.version} no soportada`);if(!Array.isArray(e.scenes))throw new Error("Pack inv\xE1lido: falta la lista de escenas");return e}function Pr(t,e=[]){let a=xl(t),n=new Set(e.map(String)),o=[],r=[],i=[];for(let s of a.scenes)try{let l=s&&s.scene?s.scene:s,c=Mt(l),m=c.id||St("imp");if(n.has(String(m))){r.push(m);continue}let u=N({...c,id:m,thumbnail:void 0});o.push(u),n.add(String(m))}catch(l){i.push({item:s,error:l.message})}return{pack:{name:a.name,version:a.version},added:o.length,skipped:r.length,failed:i.length,scenes:o,skippedIds:r,errors:i}}var To=[{name:"abyss",hue:.56,saturation:.9},{name:"ember",hue:.05,saturation:.95},{name:"acid",hue:.22,saturation:.85},{name:"ultraviolet",hue:.78,saturation:.95},{name:"ice",hue:.48,saturation:.7},{name:"blood",hue:.98,saturation:.9},{name:"sand",hue:.11,saturation:.65}],Fo=Object.freeze({fluidFields:{variants:["membrane","torus","ribbon","smoke","swarm","vortex","nebula"],params:{density:{min:.55,max:1,default:.9,sigma:.09},speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.35,max:1.1,default:.62,sigma:.14},complexity:{min:.3,max:1,default:.62,sigma:.13},turbulence:{min:.2,max:1.2,default:.55,sigma:.16},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.45,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.68,sigma:.22},particleSize:{min:.7,max:1.8,default:1,sigma:.18},scale:{min:.5,max:3.5,default:1.4,sigma:.4},warp:{min:0,max:1.4,default:.5,sigma:.18},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.98,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},organicStructures:{variants:["knot","cell","coral","biomech","bioweb"],params:{speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.08,max:.6,default:.26,sigma:.09},frequency:{min:.6,max:3,default:1.35,sigma:.35},twist:{min:0,max:1,default:.2,sigma:.2},hue:{min:0,max:1,default:.53,sigma:.16},saturation:{min:.45,max:1,default:.95,sigma:.08},glow:{min:.4,max:2,default:.95,sigma:.24},opacity:{min:.35,max:1,default:.85,sigma:.12},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.95,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08},scale:{min:2.5,max:10,default:6.5,sigma:1.6},warp:{min:0,max:1,default:.35,sigma:.16},filament:{min:0,max:1,default:.65,sigma:.18}}},mathematicalForms:{variants:["mandelbulb"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},power:{min:4,max:11,default:7.6,sigma:1.1},warp:{min:0,max:1.2,default:.35,sigma:.2},detail:{min:.25,max:.9,default:.55,sigma:.14},hue:{min:0,max:1,default:.58,sigma:.16},saturation:{min:.4,max:1,default:.85,sigma:.1},glow:{min:.4,max:2,default:.95,sigma:.24},bloom:{min:.2,max:1.6,default:.58,sigma:.2},exposure:{min:.55,max:1.4,default:.88,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},temporalSystems:{variants:["veil","echo","smear","tunnel","datamosh"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},decay:{min:.82,max:.985,default:.93,sigma:.025},zoom:{min:.2,max:.9,default:.55,sigma:.14},rotation:{min:-.8,max:.8,default:.45,sigma:.2},warp:{min:.1,max:1.2,default:.55,sigma:.18},density:{min:.1,max:.9,default:.3,sigma:.12},hue:{min:0,max:1,default:.62,sigma:.16},saturation:{min:.4,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.85,sigma:.22},bloom:{min:.25,max:1.8,default:.7,sigma:.2},exposure:{min:.6,max:1.5,default:.95,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},kineticGeometry:{variants:["tunnel","spiral","mandala","sacred","flower","lineLattice","burst","arcs"],params:{pattern:{min:0,max:2,default:1,sigma:.7},layers:{min:1,max:6,default:4,sigma:1.1},points:{min:4,max:32,default:6,sigma:3.5},density:{min:.35,max:1,default:.92,sigma:.12},speed:{min:.3,max:2,default:1,sigma:.22},complexity:{min:0,max:1,default:.55,sigma:.18},lineWidth:{min:.4,max:2.4,default:1.45,sigma:.3},spread:{min:0,max:1.5,default:.6,sigma:.2},twist:{min:0,max:2,default:.8,sigma:.25},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.2,max:1,default:.55,sigma:.16},glow:{min:.4,max:2.4,default:1.25,sigma:.3},bloom:{min:.3,max:1.8,default:.92,sigma:.24},exposure:{min:.6,max:1.5,default:1,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},fractalGrowth:{variants:["tree","glitch","coral","tendril","lightning"],params:{branches:{min:3,max:8,default:6,sigma:1.4},depth:{min:4,max:8,default:7,sigma:1.2},spread:{min:.3,max:1.4,default:.8,sigma:.2},complexity:{min:.2,max:1,default:.7,sigma:.16},speed:{min:.4,max:2,default:1,sigma:.2},lineWidth:{min:.5,max:2.2,default:1,sigma:.28},hue:{min:0,max:1,default:.72,sigma:.14},saturation:{min:.25,max:1,default:.65,sigma:.14},glow:{min:.5,max:2.4,default:1.2,sigma:.3},bloom:{min:.3,max:1.8,default:.9,sigma:.24},exposure:{min:.6,max:1.5,default:1,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}}}),Al={bloom:{min:.25,max:1.8,default:.8,sigma:.2},exposure:{min:.65,max:1.4,default:.98,sigma:.14},vignette:{min:.25,max:.8,default:.55,sigma:.1},grain:{min:.008,max:.06,default:.028,sigma:.01},aberration:{min:.002,max:.035,default:.014,sigma:.006},feedback:{min:.08,max:.55,default:.25,sigma:.08},feedbackDecay:{min:.86,max:.975,default:.92,sigma:.02}};function Vt(t,e,a){return Math.min(a,Math.max(e,t))}function Lr(t){let e=0,a=0;for(;e===0;)e=t();for(;a===0;)a=t();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*a)}function _r(t,e,a=null){let n=Number.isFinite(a)?a:e.default;return t()<.3?e.min+t()*(e.max-e.min):Vt(n+Lr(t)*e.sigma,e.min,e.max)}function wl(t){let e=To[Math.floor(t()*To.length)]||To[0];return{mode:"named",name:e.name,hue:Vt(e.hue+(t()-.5)*.12,0,1),saturation:Vt(e.saturation+(t()-.5)*.18,.25,1)}}function El(t){let e={};for(let[a,n]of Object.entries(Al))e[a]=_r(t,n);return e}function Ro(t){if(!t)return[];let e=ea[t.id]?.variants;return Object.entries(t.variants).filter(([a,n])=>n.implemented!==!1&&(!e||!!e[a])).map(([a])=>a)}function Sl(t,e){if(e)return ta(e);let n=nn({includeClassics:!1}).filter(o=>!!ea[o.id]).filter(o=>Ro(o).length>0);return n[Math.floor(t()*n.length)]||n[0]||null}function hn(t={}){let e=Number.isFinite(t.seed)?t.seed>>>0:Et(),a=t.rng||Ne(e),n=Sl(a,t.familyId);if(!n)throw new Error("No hay familias disponibles para samplear");let o=Ro(n),r=t.variantId&&n.variants[t.variantId]?t.variantId:o[Math.floor(a()*o.length)]||n.defaultVariant,i=wa(n.id,r),s=Fo[n.id]||{params:{}},l={};for(let[m,u]of Object.entries(s.params||{}))l[m]=_r(a,u);let c=N({id:St("gen"),name:t.name||"",origin:"generated",effect:i.effect,variant:r,seed:e,params:l,palette:wl(a),post:El(a),drift:{enabled:!0,rates:{hue:.004+a()*.02,warp:.004+a()*.025}},tags:[n.id,r]});return gn(c)}function gn(t){let e=N(t),a=Nr(e),n=Fo[a]||{params:{}},o={...e.params};for(let[r,i]of Object.entries(n.params||{}))Number.isFinite(Number(o[r]))?o[r]=Vt(Number(o[r]),i.min,i.max):o[r]=i.default;return Number.isFinite(o.saturation)&&o.saturation<.2&&(o.saturation=.35),Number.isFinite(o.exposure)&&Number.isFinite(o.bloom)&&o.exposure*(1+o.bloom)<.55&&(o.exposure=Math.max(.7,o.exposure),o.bloom=Math.max(.35,o.bloom)),N({...e,params:o})}function Nr(t){return wt(t)||t.tags?.[0]||null}function bn(t,e={}){let a=N(t),n=Number.isFinite(e.seed)?e.seed>>>0:Et(),o=e.rng||Ne(n),r=Nr(a),i=ta(r),s=Fo[r]||{params:{}},l=Math.max(.05,Math.min(1,Number(e.strength??.35))),c=Object.keys(s.params||{}),m=Array.isArray(e.genes)&&e.genes.length?e.genes.filter(g=>c.includes(g)):[],u=m.length?m:c.filter(()=>o()<.35).slice(0,3),d={...a.params};for(let g of u){let b=s.params[g],A=Number.isFinite(Number(d[g]))?Number(d[g]):b.default;d[g]=Vt(A+Lr(o)*b.sigma*l,b.min,b.max)}let p=a.variant;if(e.allowVariantChange&&i){let g=Ro(i).filter(b=>b!==a.variant);g.length&&o()<.25&&(p=g[Math.floor(o()*g.length)])}let f=i?wa(i.id,p):null,y={...a.palette,hue:Vt(a.palette.hue+(o()-.5)*.08,0,1),saturation:Vt(a.palette.saturation+(o()-.5)*.1,.25,1)};return gn(N({...a,id:St("mut"),name:e.name||"",origin:"mutated",parentId:a.id,effect:f?f.effect:a.effect,variant:p,seed:n,params:d,palette:y,tags:[r,p].filter(Boolean)}))}var Ca=Object.freeze(["curated","generative","hybrid"]);function Br(t){return Ca.includes(t)}function Ml({bpm:t,beatPhase:e,beatsPerBar:a=4,phraseBars:n=1}={}){let o=Number(t);if(!Number.isFinite(o)||o<=0)return null;let r=Number.isFinite(Number(e))?Math.min(.999,Math.max(0,Number(e))):0,i=60/o,s=Math.max(1,Number(a)||4)*Math.max(1,Number(n)||1);return(1-r+(s-1))*i}function Ir(t,e=()=>1,a=Math.random){if(!t||t.length===0)return null;let n=0,o=t.map(i=>{let s=Math.max(0,Number(e(i))||0);return n+=s,s});if(n<=0)return t[Math.floor(a()*t.length)];let r=a()*n;for(let i=0;i<t.length;i++)if(r-=o[i],r<=0)return t[i];return t[t.length-1]}function ko(t){return t?.id||null}function Dr(t={}){let e=t.rng||Ne(Et()),a={sampleScene:t.sampler?.sampleScene||hn,mutateScene:t.sampler?.mutateScene||bn},n=Br(t.mode)?t.mode:"hybrid",o=(t.scenes||[]).map(f=>N(f)),r=Math.max(0,Number(t.noRepeatWindow??10)),i={curated:Math.max(0,Number(t.weights?.curated??.3)),generated:Math.max(0,Number(t.weights?.generated??.7))},s=[],l=null;function c(f){let y=ko(f);for(s.push(y);s.length>r;)s.shift()}function m(){let f=new Set(s),y=o.filter(g=>!f.has(ko(g)));return y.length?y:o}function u(){let f=m();return Ir(f,y=>y.favorite?2.5:1,e)}function d(){let f=m(),y=f.length&&e()<.45?Ir(f,g=>g.favorite?2.5:1,e):l;return y&&e()<.65?a.mutateScene(y,{seed:Et()+Math.floor(e()*1e5)>>>0,allowVariantChange:!0}):a.sampleScene({seed:Et()+Math.floor(e()*1e5)>>>0})}function p(){let f=null;if(n==="curated"?f=u():n==="generative"?f=d():f=o.length>0&&e()<i.curated/Math.max(1e-4,i.curated+i.generated)?u():d(),!f){if(n==="curated")return null;f=a.sampleScene({seed:Et()+Math.floor(e()*1e5)>>>0})}return f=N(f),c(f),l=f,f}return{get mode(){return n},setMode(f){return Br(f)&&(n=f),n},get scenes(){return o.slice()},setScenes(f){o=(f||[]).map(y=>N(y))},addScene(f){o.push(N(f))},get noRepeatWindow(){return r},setNoRepeatWindow(f){for(r=Math.max(0,Number(f)||0);s.length>r;)s.shift()},get weights(){return{...i}},setWeights(f){i={curated:Math.max(0,Number(f?.curated??i.curated)),generated:Math.max(0,Number(f?.generated??i.generated))}},get history(){return s.slice()},get last(){return l},next:p,nextDelay(f=null){return f?Ml({bpm:f.bpm,beatPhase:f.beatPhase,beatsPerBar:4,phraseBars:1}):null},getState(){return{mode:n,scenes:o.length,noRepeatWindow:r,weights:{...i},history:s.slice(),lastId:ko(l)}}}}function Or({playlist:t,onScene:e,intervalMs:a=1e4,getAudio:n=()=>null,setTimeoutFn:o=typeof setTimeout=="function"?setTimeout:null,clearTimeoutFn:r=typeof clearTimeout=="function"?clearTimeout:null}={}){if(!t||typeof e!="function")throw new Error("createSceneScheduler requiere playlist y onScene");let i=0,s=!1,l=Math.max(0,Number(a)||0);function c(u){!s||!o||(i=o(()=>{if(!s)return;let d=t.next();d&&e(d),m()},Math.max(0,u)))}function m(){if(!s)return;let u=n(),d=u?t.nextDelay(u):null,p=d!=null?d*1e3:l;c(p)}return{start(){s||(s=!0,m())},stop(){s=!1,i&&r&&r(i),i=0},setIntervalMs(u){l=Math.max(0,Number(u)||0),s&&(i&&r&&r(i),m())},get intervalMs(){return l},get running(){return s},tickNow(){let u=t.next();return u&&e(u),u}}}var Po=Object.freeze(["natural","nocturne"]),zr=Object.freeze({natural:"Natural",nocturne:"Nocturne"}),Co=Object.freeze({natural:Object.freeze({id:"natural",palette:{mode:"procedural"},post:Object.freeze({duotone:0,bloom:be.bloom,grain:be.grain,vignette:be.vignette,aberration:be.aberration,feedback:be.feedback,feedbackDecay:be.feedbackDecay})}),nocturne:Object.freeze({id:"nocturne",palette:{mode:"nocturne"},post:Object.freeze({duotone:1,duotoneShadow:[.01,.008,.02],duotoneMid:[.4,.34,.58],duotoneHighlight:[.98,.97,1],bloom:.92,grain:.04,vignette:.66,aberration:.012,feedback:.2,feedbackDecay:.9})})});function Tl(t){return Object.prototype.hasOwnProperty.call(Co,t)?Co[t]:Co.natural}function Fl(t){return Po.includes(t)}function vn(t,e){let a=N(t),n=Tl(e);return n.id==="natural"?N({...a,palette:{...a.palette,mode:"procedural"},post:{...be}}):N({...a,palette:{...a.palette,mode:n.id},post:{...a.post,...n.post}})}function yn(t){let e=t?.palette?.mode;return Fl(e)?e:"natural"}var Rl={curated:"Curado",generative:"Generativo",hybrid:"H\xEDbrido"};function j(t,e,a){let n=document.createElement(t);return e&&(n.className=e),a!=null&&(n.textContent=a),n}function Ur(t,e={}){if(!t)return{refresh(){},destroy(){},setMode(){},get elements(){return{}}};let a=e.isFamilyAvailable||(()=>!0),n=e.catalog||ft,o=Array.isArray(e.families)?e.families:nn({includeClassics:!0}),r=()=>{let B=o.find(O=>a(O));return B?B.id:"fluidFields"};t.classList.add("uv-scene-controls"),t.replaceChildren();let i=j("div","uv-scene-head");i.append(ye("grid",14)),i.append(j("span",null,"Escena"));let s=j("span","uv-badge uv-badge-classic","Cl\xE1sico");s.hidden=!0,i.append(s),t.append(i);let l=j("label","uv-scene-row");l.append(j("span",null,"Modo"));let c=j("select","uv-select");c.id="uv-playback-mode";for(let B of Ca){let O=j("option",null,Rl[B]||B);O.value=B,c.append(O)}l.append(c),t.append(l);let m=j("label","uv-scene-row");m.append(j("span",null,"Familia"));let u=j("select","uv-select");u.id="uv-family-select";for(let B of o){let O=a(B),W=j("option",null,O?B.label:`${B.label} (requiere WebGL 2)`);W.value=B.id,W.disabled=!O,u.append(W)}m.append(u),t.append(m);let d=j("label","uv-scene-row");d.append(j("span",null,"Variante"));let p=j("select","uv-select");p.id="uv-variant-select",d.append(p),t.append(d);let f=j("label","uv-scene-row");f.append(j("span",null,"Transici\xF3n"));let y=j("select","uv-select");y.id="uv-transition-type";let g=j("option",null,"Auto");g.value="auto",y.append(g);for(let B of Gi){let O=j("option",null,Hi[B]||B);O.value=B,y.append(O)}f.append(y),t.append(f);let b=j("label","uv-scene-row");b.append(j("span",null,"Estilo"));let A=j("select","uv-select");A.id="uv-style-select";for(let B of Po){let O=j("option",null,zr[B]||B);O.value=B,A.append(O)}b.append(A),t.append(b);let h=j("div","uv-scene-actions"),x=j("button","uv-btn","Generar");x.type="button",x.id="uv-generate";let S=j("button","uv-btn","Mutar");S.type="button",S.id="uv-mutate";let w=j("button","uv-btn uv-btn-quiet","Guardar escena");w.type="button",w.id="uv-save-scene",h.append(x,S,w),t.append(h);let E=j("p","uv-scene-status","");E.id="uv-scene-status",t.append(E);let M=j("div","uv-scene-history-head");M.append(j("span",null,"Historial"));let F=j("span","uv-scene-history-count","0");M.append(F),t.append(M);let R=j("div","uv-scene-history");R.id="uv-scene-history",t.append(R);let _={},z=-1;function $(B){let O=n[B];return O?Object.entries(O.variants).map(([W,K])=>({id:W,...K})):[]}function G(B,O){p.replaceChildren();for(let K of $(B)){let Z=j("option",null,K.implemented===!1?`${K.label} (pr\xF3x.)`:K.label);Z.value=K.id,K.implemented===!1&&(Z.disabled=!0),p.append(Z)}let W=n[B]?.defaultVariant;p.value=$(B).some(K=>K.id===O)?O:W}function V(){let B=u.value,O=p.value,W=n[B],K=W?.variants?.[O];return{familyId:B,variantId:O,effect:K?.effect||W?.effect||""}}function ie(B){let O=Array.isArray(B)?B:[];if(O.length===z&&O.length>0,z=O.length,F.textContent=String(O.length),R.replaceChildren(),!O.length){R.append(j("p","uv-scene-empty","Todav\xEDa no hay escenas en el historial."));return}for(let W of O.slice(0,12)){let K=j("div","uv-scene-history-row"),Z=j("button","uv-scene-history-open");Z.type="button",Z.dataset.sceneId=W.id;let fe=W.scene||{},Ce=j("span","uv-scene-history-thumb");if(W.thumbnail){let Fe=document.createElement("img");Fe.src=W.thumbnail,Fe.alt="",Fe.loading="lazy",Ce.append(Fe)}let Ie=j("span","uv-scene-history-copy");Ie.append(j("b",null,fe.name||`${fe.effect||"escena"} \xB7 ${fe.variant||"\u2014"}`));let Pe=fe.origin==="generated"?"generada":fe.origin==="mutated"?"mutada":fe.origin==="curated"?"curada":"guardada";Ie.append(j("span",null,`${Pe} \xB7 ${new Date(W.at||Date.now()).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})}`)),Z.append(Ce,Ie),Z.addEventListener("click",()=>e.onHistorySelect?.(W.id));let re=j("button","uv-btn uv-btn-icon","");re.type="button",re.title="Promover a preset",re.setAttribute("aria-label","Promover a preset"),re.append(ye("bookmark",14)),re.addEventListener("click",()=>e.onHistorySave?.(W.id)),K.append(Z,re),R.append(K)}}function X(B={}){_=B||{};let O=_.scene||null;_.mode&&Ca.includes(_.mode)&&(c.value=_.mode),y.value=_.transitionType||"auto",A.value=_.styleId||"natural";let W=_.familyId||(O?wt(O):null)||u.value||"fluidFields";(!n[W]||!a(n[W]))&&(W=r()),n[W]&&(u.value=W),G(W,_.variantId||O?.variant||n[W]?.defaultVariant);let K=W==="classics";s.hidden=!K,E.textContent=O?`${O.effect} \xB7 ${O.variant} \xB7 seed ${O.seed}`:"Sin escena activa",_.history&&ie(_.history)}return c.addEventListener("change",()=>e.onModeChange?.(c.value)),u.addEventListener("change",()=>{G(u.value,n[u.value]?.defaultVariant),s.hidden=u.value!=="classics",e.onSelect?.(V())}),p.addEventListener("change",()=>e.onSelect?.(V())),y.addEventListener("change",()=>e.onTransitionChange?.(y.value)),A.addEventListener("change",()=>e.onStyleChange?.(A.value)),x.addEventListener("click",()=>e.onGenerate?.()),S.addEventListener("click",()=>e.onMutate?.()),w.addEventListener("click",()=>e.onSave?.()),X(e.getState?.()||{}),{refresh:X,setMode(B){Ca.includes(B)&&(c.value=B)},renderHistory:ie,getSelection:V,get elements(){return{root:t,modeSelect:c,familySelect:u,variantSelect:p,transitionSelect:y,styleSelect:A,generateBtn:x,mutateBtn:S,saveBtn:w,status:E,historyList:R,classicBadge:s}},destroy(){t.replaceChildren(),t.classList.remove("uv-scene-controls")}}}var kl="umbral-vision:scene-history";function Cl(t){try{if(typeof localStorage>"u")return[];let e=localStorage.getItem(t);if(!e)return[];let a=JSON.parse(e);return Array.isArray(a)?a:[]}catch{return[]}}function Pl(t,e){try{return typeof localStorage>"u"?!1:(localStorage.setItem(t,JSON.stringify(e)),!0)}catch{return!1}}function Vr(t={}){let e=Math.max(1,Number(t.limit??30)),a=t.storageKey||kl,n=t.persist!==!1,o=t.thumbnailStore||null,r=[];n&&(r=Cl(a).map(x=>{try{let S=Mt(x.scene||x);return{id:x.id||S.id,scene:S,at:x.at||Date.now(),hasThumbnail:!!x.hasThumbnail}}catch{return null}}).filter(Boolean).slice(0,e));function i(){n&&Pl(a,r.map(h=>({id:h.id,scene:h.scene,at:h.at,hasThumbnail:!!h.hasThumbnail})))}function s(){r.length>e&&(r=r.slice(0,e))}function l({withThumbnails:h=!1}={}){return r.map(x=>({id:x.id,scene:N(x.scene),at:x.at,hasThumbnail:!!x.hasThumbnail,thumbnail:h?x.thumbnail||null:void 0}))}function c(h){let x=r.find(S=>S.id===h);return x?{...x,scene:N(x.scene)}:null}function m(h,{thumbnail:x=null,at:S=Date.now()}={}){let w=N(h),E={id:w.id||St("hist"),scene:w,at:S,hasThumbnail:!!x,thumbnail:x};return r.unshift(E),s(),i(),x&&o&&Promise.resolve(o.put(E.id,x,{sceneId:E.id})).catch(()=>{}),{...E,scene:N(E.scene)}}let u=m;async function d(h){let x=r.find(S=>S.id===h);if(x?.thumbnail)return x.thumbnail;if(!o)return null;try{return await o.get(h)}catch{return null}}function p(h,x){let S=r.find(w=>w.id===h);return!S||!x?!1:(S.thumbnail=x,S.hasThumbnail=!0,i(),o&&Promise.resolve(o.put(S.id,x,{sceneId:S.id})).catch(()=>{}),!0)}async function f({limit:h=e}={}){if(!o)return 0;let x=r.slice(0,Math.max(0,Number(h)||0)).filter(w=>w.hasThumbnail&&!w.thumbnail),S=0;return await Promise.all(x.map(async w=>{try{let E=await o.get(w.id);E&&(w.thumbnail=E,S++)}catch{}})),S}function y(h){let x=r.findIndex(S=>S.id===h);return x<0?!1:(r.splice(x,1),i(),o&&Promise.resolve(o.delete(h)).catch(()=>{}),!0)}function g(){r=[],i(),o&&Promise.resolve(o.clear()).catch(()=>{})}function b(h,x){let S=r.find(E=>E.id===h);if(!S)return null;let w=String(x||"").trim();return N({...S.scene,name:w||S.scene.name,updatedAt:new Date().toISOString()})}function A(){return{limit:e,entries:r.length,withThumbnail:r.filter(h=>h.hasThumbnail).length}}return{push:m,capture:u,list:l,get:c,getThumbnail:d,attachThumbnail:p,hydrateThumbnails:f,remove:y,clear:g,promote:b,stats:A,get limit(){return e}}}var Ll="umbral-vision";var je="thumbnails";function Gr(t){return new Promise((e,a)=>{t.onsuccess=()=>e(t.result),t.onerror=()=>a(t.error||new Error("IndexedDB request failed"))})}function Pa(t){return new Promise((e,a)=>{t.oncomplete=()=>e(),t.onerror=()=>a(t.error||new Error("IndexedDB transaction failed")),t.onabort=()=>a(t.error||new Error("IndexedDB transaction aborted"))})}function _l(t){return t==null?0:typeof t=="string"?t.length*2:t.size!=null?Number(t.size)||0:t.byteLength!=null&&Number(t.byteLength)||0}function Hr(t={}){let e=t.indexedDB!==void 0?t.indexedDB:globalThis.indexedDB||null,a=Math.max(0,Number(t.maxBytes??20*1024*1024)),n=Math.max(1,Number(t.maxEntries??120)),o=new Map,r=null,i=!1,s=!!e;async function l(){if(i)return r;if(i=!0,!e)return null;try{return r=await new Promise((b,A)=>{let h=e.open(Ll,1);h.onupgradeneeded=()=>{let x=h.result;x.objectStoreNames.contains(je)||x.createObjectStore(je,{keyPath:"key"}).createIndex("at","at")},h.onsuccess=()=>b(h.result),h.onerror=()=>A(h.error||new Error("IndexedDB open failed"))}),r}catch{return s=!1,r=null,null}}async function c(){if(!s)return[...o.values()];let b=await l();if(!b)return[...o.values()];try{let A=b.transaction(je,"readonly"),h=A.objectStore(je),x=await Gr(h.getAll());return await Pa(A),Array.isArray(x)?x:[]}catch{return s=!1,[...o.values()]}}async function m(){let b=await c();b.sort((x,S)=>Number(S.at||0)-Number(x.at||0));let A=b.reduce((x,S)=>x+Number(S.size||0),0),h=[];for(let x of b)h.length>=n||A>a&&h.length>0?(A-=Number(x.size||0),await p(x.key)):A>a&&h.length===0?await p(x.key):h.push(x);return h.length}async function u(b,A,h={}){if(!b)return!1;let x=_l(A);if(x>a)return!1;let S={key:String(b),data:A,size:x,at:Date.now(),sceneId:h.sceneId||null};if(!s)return o.set(S.key,S),f(),!0;try{let w=await l();if(!w)return o.set(S.key,S),f(),!0;let E=w.transaction(je,"readwrite");return E.objectStore(je).put(S),await Pa(E),await m(),!0}catch{return s=!1,o.set(S.key,S),f(),!0}}async function d(b){if(!b)return null;if(!s)return o.get(String(b))?.data??null;try{let A=await l();if(!A)return o.get(String(b))?.data??null;let h=A.transaction(je,"readonly"),x=await Gr(h.objectStore(je).get(String(b)));return await Pa(h),x?.data??null}catch{return s=!1,o.get(String(b))?.data??null}}async function p(b){if(!b)return!1;if(o.delete(String(b)),!s)return!0;try{let A=await l();if(!A)return!0;let h=A.transaction(je,"readwrite");return h.objectStore(je).delete(String(b)),await Pa(h),!0}catch{return!0}}function f(){let b=[...o.values()].sort((h,x)=>h.at-x.at),A=b.reduce((h,x)=>h+x.size,0);for(;b.length>n||A>a&&b.length>0;){let h=b.shift();A-=h.size,o.delete(h.key)}}async function y(){if(o.clear(),!!s)try{let b=await l();if(!b)return;let A=b.transaction(je,"readwrite");A.objectStore(je).clear(),await Pa(A)}catch{}}async function g(){let b=await c();return{available:s,entries:b.length,bytes:b.reduce((A,h)=>A+Number(h.size||0),0),maxBytes:a,maxEntries:n}}return{put:u,get:d,delete:p,clear:y,prune:m,stats:g,open:l,get available(){return s}}}function Ue(t,e,a,n,o,r){let i=vn(N({id:`cur_${t}`,name:e,origin:"curated",effect:a,variant:n,seed:o,params:r,tags:["nocturne",n]}),"nocturne");return gn(i)}var Lo=Object.freeze([Ue("vortex","V\xF3rtice Nocturne","fluidFields","vortex",7,{density:.95,speed:.9,amplitude:.45,complexity:.55,turbulence:.35,hue:.55,saturation:.7,glow:.75,particleSize:.55,bloom:.85,exposure:.95,audio:1}),Ue("nebula","Nebulosa Nocturne","nebula","nebula",14,{density:.55,scale:1.4,warp:.5,speed:.6,hue:.6,saturation:.75,glow:1.2,bloom:.95,exposure:1,audio:1}),Ue("lattice","Ret\xEDcula Nocturne","lineLattice","lineLattice",3,{pattern:1,layers:4,points:6,density:.92,speed:.8,complexity:.45,lineWidth:1.35,hue:.58,saturation:.55,glow:1.1,bloom:.85,exposure:1,audio:1}),Ue("mandala","M\xE1ndala de l\xEDneas","lineLattice","lineLattice",11,{pattern:2,layers:5,points:9,density:.88,speed:.5,complexity:.7,lineWidth:1.2,hue:.62,saturation:.5,glow:1.2,bloom:.9,exposure:1,audio:1}),Ue("burst","Estallido Nocturne","burst","burst",12,{density:.7,spread:.6,speed:.8,hue:.66,saturation:.7,glow:1.3,bloom:.9,exposure:1,audio:1}),Ue("arcs","Arcos Nocturne","arcs","arcs",13,{density:.7,twist:.8,speed:.7,hue:.66,saturation:.7,glow:1.25,bloom:.9,exposure:1,audio:1}),Ue("lightning","Rel\xE1mpago","lightning","lightning",4,{branches:6,depth:7,spread:.8,complexity:.7,speed:.8,lineWidth:1,hue:.72,saturation:.65,glow:1.2,bloom:.9,exposure:1,audio:1}),Ue("datamosh","Datamosh","temporalVeil","datamosh",5,{speed:.9,decay:.93,zoom:.55,rotation:.45,warp:.65,density:.3,hue:.62,saturation:.9,glow:.9,bloom:.7,exposure:.95,audio:1}),Ue("bioweb","Bioweb","bioweb","bioweb",2,{scale:6.5,warp:.35,filament:.65,speed:.7,hue:.6,saturation:.8,glow:1.15,bloom:.9,exposure:1,audio:1}),Ue("membrane","Membrana Nocturne","fluidFields","membrane",21,{density:.9,speed:.9,amplitude:.55,complexity:.6,turbulence:.45,hue:.56,saturation:.75,glow:.7,particleSize:1,bloom:.85,exposure:.98,audio:1}),Ue("knot","Nudo transl\xFAcido","organicStructures","knot",6,{speed:.8,amplitude:.22,frequency:1.2,twist:.15,hue:.55,saturation:.85,glow:.9,opacity:.8,bloom:.85,exposure:.95,audio:1}),Ue("mandelbulb","Mandelbulb Nocturne","mathematicalForms","mandelbulb",9,{speed:.8,power:7.2,warp:.3,detail:.55,hue:.6,saturation:.75,glow:.9,bloom:.65,exposure:.9,audio:1}),Ue("veil","Velo Nocturne","temporalVeil","veil",8,{speed:.9,decay:.94,zoom:.4,rotation:.35,warp:.5,density:.3,hue:.6,saturation:.85,glow:.9,bloom:.75,exposure:.95,audio:1})]),Ed=Object.freeze(Lo.map(t=>t.id));function Nl(){let t=Array.from(document.querySelectorAll("#generator canvas, main canvas, body > canvas")),e=t.find(a=>a.style.display!=="none"&&!a.hidden)||t[0];return!e||typeof e.toBlob!="function"?null:new Promise(a=>{e.toBlob(n=>a(n),"image/png")})}function qr(){return Nl().then(t=>{if(!t)return!1;let e=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),a=URL.createObjectURL(t),n=document.createElement("a");return n.href=a,n.download=`umbral-vision-${e}.png`,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3),!0})}function Bl({effect:t,interval:e,audio:a,params:n,scene:o}={}){let r=new URLSearchParams;if(t&&r.set("effect",String(t)),e!=null&&r.set("interval",String(e)),r.set("audio",a?"1":"0"),o){let s=N(o);r.set("s",Qi(s)),r.set("effect",s.effect)}else n&&typeof n=="object"&&Object.keys(n).length>0&&r.set("p",JSON.stringify(n));let i=new URL(window.location.href);return i.search=r.toString(),i.hash="",i.toString()}async function jr(t){let e=Bl(t);try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(e),{ok:!0,url:e,method:"clipboard"}}catch{}return{ok:!1,url:e,method:"fallback"}}function $r(t){let e=new URLSearchParams(t),a=null;if(e.has("p"))try{let r=JSON.parse(e.get("p"));r&&typeof r=="object"&&!Array.isArray(r)&&(a=r)}catch{}let n=null;return e.has("s")&&(n=Ji(e.get("s"))),{effect:n?.effect||e.get("effect")||null,interval:e.has("interval")&&Number(e.get("interval"))||null,audio:e.get("audio")==="1",params:n?{...n.params,seed:n.seed}:a,scene:n}}function Il(t,e,a=160,n=100){let o=Math.max(0,Number(t)||0),r=Math.max(0,Number(e)||0);if(!o||!r)return{width:0,height:0};let i=Math.min(1,a/o,n/r);return{width:Math.max(1,Math.round(o*i)),height:Math.max(1,Math.round(r*i))}}function Dl(t=document){if(!t||typeof t.querySelectorAll!="function")return null;let e=t.querySelectorAll("#generator main canvas, main canvas, .uv-engine-canvas, .p5Canvas, body > canvas"),a=new Set,n=[];for(let o of e)!o||a.has(o)||(a.add(o),!o.hidden&&(o.style&&o.style.display==="none"||!o.width||!o.height||o.width<200||o.height<120||n.push(o)));return n.length===0?null:n.find(o=>o.classList?.contains("uv-engine-canvas"))||n.find(o=>o.classList?.contains("p5Canvas"))||n.sort((o,r)=>r.width*r.height-o.width*o.height)[0]}function Ol(t={}){let e=t.canvas;if(!e||!e.width||!e.height)return null;let{width:a,height:n}=Il(e.width,e.height,t.maxWidth??160,t.maxHeight??100);if(!a||!n)return null;let o;try{o=t.createCanvas?t.createCanvas():document.createElement("canvas")}catch{return null}o.width=a,o.height=n;let r;try{r=t.contextFactory?t.contextFactory(o):o.getContext("2d")}catch{r=null}if(!r)return null;try{r.drawImage(e,0,0,a,n);let i=t.type||"image/jpeg",s=Number.isFinite(t.quality)?t.quality:.6;return o.toDataURL(i,s)}catch{return null}}function Wr(t={}){let e=t.canvas||Dl(t.root);return Ol({...t,canvas:e})}var Rt=null,_o=null;function zl(){return Rt||(Rt=document.createElement("div"),Rt.id="toast",Rt.setAttribute("role","status"),Rt.setAttribute("aria-live","polite"),document.body.appendChild(Rt),Rt)}function oe(t,e=2e3){let a=zl();a.textContent=t,a.classList.add("show"),_o&&clearTimeout(_o),_o=setTimeout(()=>{a.classList.remove("show")},e)}function Kr(){window.addEventListener("uv:toast",t=>{oe(t.detail?.text||"",t.detail?.duration??2e3)})}var Ul=new Set(["INPUT","TEXTAREA","SELECT"]);function Yr(t){let e={" ":()=>t.toggleAuto?.(),f:()=>t.toggleFullscreen?.(),F:()=>t.toggleFullscreen?.(),h:()=>t.togglePanel?.(),H:()=>t.togglePanel?.(),m:()=>t.toggleMic?.(),M:()=>t.toggleMic?.(),p:()=>t.togglePause?.(),P:()=>t.togglePause?.(),"?":()=>t.toggleOnboarding?.(),ArrowLeft:()=>t.prevEffect?.(),ArrowRight:()=>t.nextEffect?.()};for(let n=1;n<=9;n++)e[String(n)]=()=>t.selectByIndex?.(n-1);e[0]=()=>t.selectByIndex?.(9),e["-"]=()=>t.selectByIndex?.(10),e["="]=()=>t.selectByIndex?.(11);let a=n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;let o=n.target;if(o&&Ul.has(o.tagName)||o&&o.isContentEditable)return;let r=e[n.key];r&&(n.preventDefault(),r())};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)}var Xr="umbral-vision:onboarded";var Vl=[{keys:["1","\u2013","9"],text:"Cambiar efecto (atajo num\xE9rico)"},{keys:["\u2190","\u2192"],text:"Efecto anterior / siguiente"},{keys:["Espacio"],text:"Auto-transici\xF3n on/off"},{keys:["F"],text:"Pantalla completa"},{keys:["H"],text:"Ocultar / mostrar interfaz"},{keys:["M"],text:"Activar / desactivar micr\xF3fono"}];function Qr({onFirstFrame:t}){let e=document.getElementById("onboarding");e||(e=Hl(),document.body.appendChild(e));let a=null,n=Gl(),o=()=>{n||(e.hidden=!1,a=setTimeout(r,6e3))},r=()=>{if(a&&clearTimeout(a),a=null,e.hidden=!0,!n){n=!0;try{localStorage.setItem(Xr,"1")}catch{}}};return e.addEventListener("click",i=>{i.target===e&&r()}),e.querySelector(".onboarding-dismiss")?.addEventListener("click",r),document.addEventListener("keydown",i=>{e.hidden||(i.key==="Escape"||i.key==="Enter")&&r()}),n||t(()=>setTimeout(o,800)),{show:()=>{n=!1,o()},dismiss:r}}function Gl(){try{return localStorage.getItem(Xr)==="1"}catch{return!1}}function Hl(){let t=document.createElement("div");t.id="onboarding",t.hidden=!0;let e=document.createElement("div");e.className="onboarding-card";let a=document.createElement("h2");a.textContent="Umbral Vision",e.appendChild(a);let n=document.createElement("p");n.style.cssText="margin: 0; font-size: 0.9rem; opacity: 0.75;",n.textContent="Atajos principales:",e.appendChild(n);let o=document.createElement("ul");o.className="onboarding-tips";for(let i of Vl){let s=document.createElement("li");for(let c of i.keys){let m=document.createElement("kbd");m.textContent=c,s.appendChild(m)}let l=document.createElement("span");l.textContent=" "+i.text,s.appendChild(l),o.appendChild(s)}e.appendChild(o);let r=document.createElement("button");return r.className="uv-btn uv-btn-primary onboarding-dismiss",r.textContent="Entendido",e.appendChild(r),t.appendChild(e),t}var Jr=["fluidFields","nebula","organicStructures","mathematicalForms","temporalVeil","tunnel","spiral","mandala","lineLattice","burst","arcs","particles","waves","fractal","lightning","matrix","glitch","melt","fractalGlitch","waveGlitch","sacredGeometry","biomech","bioweb","dune","yinYang"],ql={fluidFields:"Fluid",nebula:"Nebulosa",organicStructures:"Organic",mathematicalForms:"Fractal",temporalVeil:"Temporal",tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",lineLattice:"L\xEDneas",burst:"Estallido",arcs:"Arcos",particles:"Part\xEDculas",waves:"Olas",fractal:"\xC1rbol",lightning:"Rayo",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"\xC1rbol Glitch",waveGlitch:"Olas Glitch",sacredGeometry:"Geometr\xEDa",biomech:"Biomech",bioweb:"Bioweb",dune:"Duna",yinYang:"Yin Yang"},La={fluidFields:["Fluid Fields","Tejido de part\xEDculas sobre una membrana viva.","Fluid Fields"],nebula:["Nebulosa","Nube difusa de gas y part\xEDculas.","Fluid Fields"],organicStructures:["Organic Structures","Membranas topol\xF3gicas transl\xFAcidas.","Organic Structures"],mathematicalForms:["Mathematical Forms","Fractal volum\xE9trico raymarched.","Mathematical Forms"],temporalVeil:["Temporal Veil","Estelas que evolucionan desde su memoria.","Temporal Systems"],tunnel:["T\xFAnel","Elipses conc\xE9ntricas en c\xE1mara infinita.","Cl\xE1sico p5"],spiral:["Espiral","Crom\xE1tica en rotaci\xF3n continua.","Cl\xE1sico p5"],mandala:["M\xE1ndala","Simetr\xEDa radial en capas.","Cl\xE1sico p5"],lineLattice:["Ret\xEDcula de l\xEDneas","M\xE1ndala geom\xE9trica de l\xEDneas finas aditivas.","Kinetic Geometry"],burst:["Estallido","Estallido radial de part\xEDculas y rayos.","Kinetic Geometry"],arcs:["Arcos","Arcos espirales conc\xE9ntricos.","Kinetic Geometry"],particles:["Part\xEDculas","Campo de part\xEDculas reactivas.","Cl\xE1sico p5"],waves:["Olas","Ondas de frecuencia sobre el plano.","Cl\xE1sico p5"],fractal:["\xC1rbol fractal","Recursi\xF3n ramificada.","Cl\xE1sico p5"],lightning:["Rel\xE1mpago","\xC1rbol fractal de ramas el\xE9ctricas con glow.","Fractal Growth"],matrix:["Matrix","Lluvia de caracteres.","Cl\xE1sico p5"],glitch:["Glitch","Ruido, bandas y desplazamiento digital.","Cl\xE1sico p5"],melt:["Melt","Deriva y goteo vertical.","Cl\xE1sico p5"],fractalGlitch:["\xC1rbol Glitch","Fractal con interferencias.","Cl\xE1sico p5"],waveGlitch:["Olas Glitch","Ondas atravesadas por ruido.","Cl\xE1sico p5"],sacredGeometry:["Geometr\xEDa Sagrada","Flor de la vida y patrones.","Cl\xE1sico p5"],biomech:["Biomech","Estructuras org\xE1nicas y mec\xE1nicas.","Cl\xE1sico p5"],bioweb:["Bioweb","Red celular Voronoi con filamentos.","Organic Structures"],dune:["Duna","Dunas suaves en capas.","Cl\xE1sico p5"],yinYang:["Yin Yang","Dualidad en equilibrio.","Cl\xE1sico p5"]},Zr="umbral-vision:transition-interval",es="umbral-vision:playback-mode",ts="umbral-vision:transition-type",xn="umbral-vision:visual-style",as="umbral-vision:nocturne-pack",ns="4";function jl(){let t={};for(let[e,a]of Object.entries(Zt)){let n=()=>({draw:()=>{}});n.preview=a.preview,n.thumbnail=a.thumbnail,n.isEngine=!0,n.label=a.label,t[e]=n}return{...dt,...t}}function os(t){return String(t).padStart(2,"0")}function $l(t){try{return new Date(t).toLocaleDateString("es-AR",{day:"2-digit",month:"short"})}catch{return""}}function Wl(){let t=document.getElementById("panel"),e=document.getElementById("uv-dock");if(!t||!e)return null;Kr();let a=jl(),n=Di(),o=new Set(n.flatMap(v=>Object.values(v.variants).map(T=>T.effect))),r=Jr.filter(v=>a[v]&&o.has(v)).concat(Object.keys(a).filter(v=>!Jr.includes(v)&&o.has(v))),i=document.getElementById("thumbnails"),s=$r(window.location.search),l=a[s.effect]?s.effect:"fluidFields",c="auto";try{c=localStorage.getItem(ts)||"auto"}catch{}let m="nocturne";try{m=localStorage.getItem(xn)||"nocturne"}catch{}let u={current:l,interval:s.interval||Number(localStorage.getItem(Zr))||10,transitionType:c,styleId:m,auto:!1,paused:!1};cn(l,document.querySelector("#generator main"));let d=!ne(l)||!!xo();d||(u.current="tunnel",cn("tunnel",document.querySelector("#generator main")),oe("WebGL 2 no disponible: usando efectos p5")),s.params&&ne(l)&&d&&Ft(s.params);let p=(v,T,I)=>{let U=document.getElementById(v);return U?(U.appendChild(ye(T,18)),U.setAttribute("aria-label",I),U):null};p("fullscreenBtn","expand","Pantalla completa"),p("uv-panel-btn","grid","Mostrar u ocultar panel"),p("uv-prev","prev","Efecto anterior"),p("uv-next","next","Efecto siguiente"),p("uv-play","pause","Pausar"),p("uv-strip-prev","chevron","Desplazar efectos"),p("uv-strip-next","chevron","Desplazar efectos"),document.getElementById("uv-strip-prev")?.classList.add("uv-flip"),p("lite-mode-btn","moon","Modo lite"),p("uv-save-preset","bookmark","Guardar preset"),p("capture-btn","camera","Descargar PNG"),p("share-btn","share","Compartir URL");let f=document.getElementById("uv-explore-btn");f&&!f.querySelector("svg")&&f.appendChild(ye("chevron",14));let y=t.querySelector(".panel-toggle");y&&y.appendChild(ye("chevron",14));let g=document.getElementById("micBtn");g&&!g.querySelector("svg")&&g.prepend(ye("mic",16));let b=document.getElementById("uv-play"),A=[t,e,document.querySelector(".uv-transport"),document.querySelector(".uv-topbar")].filter(Boolean),h=null,x=!1,S=!1,w=new URLSearchParams(window.location.search).has("uihold");function E(){let v=document.activeElement;return v?/^(INPUT|TEXTAREA|SELECT)$/.test(v.tagName)||v.isContentEditable:!1}function M(){return A.some(v=>v.matches(":hover"))}function F(){h&&clearTimeout(h),!(x||E()||w)&&(h=setTimeout(()=>{if(M()||E()){F();return}R(!0,!0)},4200))}function R(v,T=!1){x=!!v,document.body.classList.toggle("uv-immersive",x);for(let U of A)if(U!==t){try{U.inert=x}catch{}U.setAttribute("aria-hidden",String(x))}xe();let I=document.getElementById("uv-panel-btn");I&&I.setAttribute("aria-expanded",String(!x)),x?(h&&clearTimeout(h),ce&&(ce.hidden=!0),T&&!S&&(S=!0,oe("Interfaz oculta \xB7 mov\xE9 el mouse o toc\xE1 para volver",2600))):F()}function _(){x?R(!1):F()}for(let v of A)v.addEventListener("pointerenter",()=>{h&&clearTimeout(h)}),v.addEventListener("pointerleave",()=>F());for(let v of["pointermove","pointerdown","wheel","touchstart"])window.addEventListener(v,_,{passive:!0});window.addEventListener("keydown",v=>{v.key==="h"||v.key==="H"||_()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&F()});let z=document.getElementById("effect-params-host"),$=document.getElementById("uv-params-fallback"),G=yr(z,{emptyText:"Este efecto no expone par\xE1metros en vivo."}),V=xr(document.getElementById("audio-controls")),ie=Hr(),X=Vr({limit:30,thumbnailStore:ie});function B(){try{if(localStorage.getItem(as)===ns)return null;let v=So(),T=v.filter(ee=>{let pe=ee.state?.scene;return pe?.palette?.mode==="nocturne"&&o.has(pe.effect)}),I=v.length-T.length;if(I>0){Er("nocturne-cleanup");let ee=new Set(T.map(pe=>pe.id));Sr(pe=>ee.has(pe.id))}let U=Mr(Lo);return localStorage.setItem(as,ns),{removed:I,added:U.added}}catch{return null}}let O=B(),W="hybrid";try{W=localStorage.getItem(es)||"hybrid"}catch{}let K=Dr({mode:W,scenes:Ra(),noRepeatWindow:10,weights:{curated:.3,generated:.7}}),Z=Or({playlist:K,intervalMs:u.interval*1e3,getAudio:()=>He(),onScene:v=>{v&&le(v,{record:!0,silent:!0})}}),fe=document.createElement("section");fe.id="uv-scene-controls-host",fe.className="uv-scene-controls-host",z?.parentNode?z.parentNode.insertBefore(fe,z):t.querySelector(".panel-body")?.appendChild(fe);let Ce=Ur(fe,{families:n,catalog:ea,isFamilyAvailable:v=>v.renderer!=="webgl"||d,getState:()=>({scene:re(),mode:K.mode,history:X.list({withThumbnails:!0}),transitionType:u.transitionType,styleId:u.styleId,familyId:Ie(re()),variantId:re()?.variant}),onTransitionChange:v=>{u.transitionType=v;try{localStorage.setItem(ts,v)}catch{}oe(v==="auto"?"Transiciones autom\xE1ticas":`Transici\xF3n: ${v}`)},onStyleChange:v=>{u.styleId=v;try{localStorage.setItem(xn,v)}catch{}Pe();let T=re();T&&le(T,{record:!1,styleId:v}),oe(v==="nocturne"?"Estilo Nocturne":"Estilo Natural")},onSelect:({familyId:v,variantId:T})=>{let I=wa(v,T);if(!I)return;if(I.family.renderer==="webgl"&&!d){oe("WebGL 2 no disponible en este navegador");return}let U=re(),ee=U&&U.effect===I.effect?N({...U,variant:T}):N({effect:I.effect,variant:T,seed:U?.seed,palette:U?.palette,post:U?.post});le(ee,{transitionMs:"auto"})},onModeChange:v=>{K.setMode(v);try{localStorage.setItem(es,v)}catch{}u.auto&&lt(),Fe()},onGenerate:()=>{let v=Ce.getSelection(),T=hn({familyId:v.familyId,variantId:v.variantId});le(T,{record:!0}),oe("Escena generada")},onMutate:()=>{let v=re();if(!v)return;let T=bn(v,{allowVariantChange:!0});le(T,{record:!0}),oe("Escena mutada")},onSave:()=>{let v=re();if(!v)return;let T=v.name||`${La[v.effect]?.[0]||v.effect} ${new Date().toLocaleDateString("es-AR")}`,I=(prompt("Nombre de la escena:",T)||"").trim();if(!I)return;pn(I,v);let U=X.push({...v,name:I});L(U.id),Y(),qt(),Fe(),oe(`Escena \u201C${I}\u201D guardada`)},onHistorySelect:v=>{let T=X.get(v);if(T){u.styleId=yn(T.scene);try{localStorage.setItem(xn,u.styleId)}catch{}Pe(),le(T.scene,{silent:!0,applyStyle:!1})}},onHistorySave:v=>{let T=X.get(v);if(!T)return;let I=T.scene.name||`${La[T.scene.effect]?.[0]||T.scene.effect} ${new Date().toLocaleDateString("es-AR")}`,U=(prompt("Nombre del preset:",I)||"").trim();if(!U)return;let ee=X.promote(v,U);ee&&(pn(U,ee),Y(),qt(),oe(`Preset \u201C${U}\u201D guardado`))}});function Ie(v){return wt(v)}function Pe(){document.body.classList.toggle("uv-style-nocturne",u.styleId==="nocturne")}function re(){try{return un()}catch{return null}}function Fe(){let v=re();Ce.refresh({scene:v,mode:K.mode,history:X.list({withThumbnails:!0}),transitionType:u.transitionType,styleId:u.styleId,familyId:Ie(v),variantId:v?.variant})}let rt=0,et=0;function L(v){if(!v||typeof document>"u"||document.visibilityState==="hidden")return;let T=++rt;et&&clearTimeout(et);let I=(ee=0)=>{if(T!==rt)return;let pe=Wr({maxWidth:160,maxHeight:100,quality:.6});if(pe){X.attachThumbnail(v,pe)&&Fe();return}ee<1&&(et=setTimeout(()=>I(ee+1),600))},U=(ee=0)=>{if(T!==rt)return;let pe=ne(u.current),ct=pe?mn():null;if(pe&&ct?.transitioning&&ee<30){et=setTimeout(()=>U(ee+1),150);return}et=setTimeout(()=>{T===rt&&(typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>requestAnimationFrame(()=>I(0))):I(0))},pe?80:900)};U()}function Y(){K.setScenes(Ra()),Fe()}function le(v,T={}){if(!v)return null;if(!d&&ne(v.effect))return oe("WebGL 2 no disponible en este navegador"),null;let I=T.applyStyle===!1?null:T.styleId||u.styleId,U=I?vn(v,I):v,ee={};T.transitionMs!=null&&(ee.transitionMs=T.transitionMs);let pe=T.transitionType||(u.transitionType!=="auto"?u.transitionType:null);pe&&(ee.transitionType=pe);let ct=yo(U,ee);if(!ct)return null;if(u.current=ct.effect,De&&De.highlight(ct.effect),T.record){let gt=X.push(ct);L(gt.id)}return oa(),Fe(),ct}let C=[...t.querySelectorAll("[data-uv-tab]")],P=[...t.querySelectorAll("[data-uv-panel]")];function D(v){for(let T of C){let I=T.dataset.uvTab===v;T.setAttribute("aria-selected",String(I)),T.tabIndex=I?0:-1}for(let T of P)T.hidden=T.dataset.uvPanel!==v;v==="presets"&&qt()}C.forEach(v=>v.addEventListener("click",()=>D(v.dataset.uvTab)));function xe(){let v=x||t.classList.contains("is-hidden");try{t.inert=v}catch{}t.setAttribute("aria-hidden",String(v)),document.body.classList.toggle("uv-panel-open",!v)}function Ae(v){t.classList.toggle("is-hidden",!v);let T=document.getElementById("uv-panel-btn");T&&T.setAttribute("aria-expanded",String(v)),xe()}document.getElementById("uv-panel-btn")?.addEventListener("click",()=>{Ae(t.classList.contains("is-hidden"))}),y?.addEventListener("click",()=>Ae(!1));let ce=document.getElementById("uv-explore-menu"),ht=()=>{if(!ce)return;let v=ce.hidden;ce.hidden=!v,f?.setAttribute("aria-expanded",String(v))};f?.addEventListener("click",v=>{v.stopPropagation(),ht()}),document.addEventListener("click",()=>{ce&&!ce.hidden&&(ce.hidden=!0,f?.setAttribute("aria-expanded","false"))}),document.addEventListener("keydown",v=>{v.key==="Escape"&&ce&&!ce.hidden&&(ce.hidden=!0,f?.setAttribute("aria-expanded","false"))}),ce?.querySelectorAll("[data-uv-tab-target]").forEach(v=>{v.addEventListener("click",()=>{Ae(!0),D(v.dataset.uvTabTarget),ce.hidden=!0})});let tt=Object.fromEntries(r.map(v=>[v,a[v]])),De=i?gr(i,tt,v=>$e(v),{labels:ql,order:r,classicNames:Oi()}):null,at=document.getElementById("uv-effect-count");at&&(at.textContent=String(r.length)),De&&De.highlight(u.current),document.getElementById("uv-strip-prev")?.addEventListener("click",()=>{i?.scrollBy({left:-260,behavior:"smooth"})}),document.getElementById("uv-strip-next")?.addEventListener("click",()=>{i?.scrollBy({left:260,behavior:"smooth"})});function $e(v){if(a[v]){if(!d&&ne(v)){oe("WebGL 2 no disponible en este navegador");return}le(N({effect:v,variant:Oe(v)}),{record:!1}),u.auto&&lt()}}function kt(v){let T=r.indexOf(u.current),I=r[(T+v+r.length)%r.length];$e(I)}function oa(){let v=La[u.current]||[u.current,"","\u2014"],T=r.indexOf(u.current);_e("uv-effect-index",`${os(T+1)} / ${os(r.length)}`),_e("uv-effect-title",v[0]),_e("uv-effect-desc",v[1]),_e("uv-info-family",v[2]),_e("uv-info-renderer",ne(u.current)?"WebGL 2":"p5 \xB7 Canvas 2D"),G&&G.refresh(u.current),$&&($.hidden=ne(u.current)),En()}document.getElementById("uv-prev")?.addEventListener("click",()=>kt(-1)),document.getElementById("uv-next")?.addEventListener("click",()=>kt(1));function _a(){b&&(b.replaceChildren(ye(u.paused?"play":"pause",18)),b.setAttribute("aria-label",u.paused?"Reanudar":"Pausar"),b.classList.toggle("is-paused",u.paused),document.getElementById("uv-live")?.classList.toggle("is-paused",u.paused))}b?.addEventListener("click",()=>{u.paused=lr(!u.paused),_a()});let Re=document.getElementById("autoTransition"),st=document.getElementById("transitionInterval"),Le=document.getElementById("transitionIntervalValue");st&&(st.value=String(u.interval),Le&&(Le.textContent=`${u.interval}s`),st.addEventListener("input",()=>{u.interval=Number(st.value),Le&&(Le.textContent=`${u.interval}s`);try{localStorage.setItem(Zr,String(u.interval))}catch{}Z.setIntervalMs(u.interval*1e3),u.auto&&lt()}));function lt(){if(Z.setIntervalMs(u.interval*1e3),Z.stop(),K.mode==="curated"&&K.getState().scenes===0){fr(u.interval*1e3,r,$e);return}Z.start()}function Ct(v){u.auto=v,Re&&(Re.checked=v),v?lt():(Z.stop(),Ao())}Re?.addEventListener("change",()=>Ct(Re.checked)),Ar(document.getElementById("audio-spectrum")).start();let Pt={on:!1};function An(){if(!g)return;g.classList.toggle("is-on",Pt.on),g.setAttribute("aria-pressed",String(Pt.on)),g.closest(".uv-audio")?.classList.toggle("is-on",Pt.on);let v=g.querySelector("[data-uv-mic-label]");v&&(v.textContent=Pt.on?"Mic ON":"Audio")}g?.addEventListener("click",async()=>{if(Pt.on)await Vo(),Pt.on=!1,An();else try{await Uo(),Pt.on=!0,An(),oe("Micr\xF3fono activo")}catch{g.classList.add("is-error"),setTimeout(()=>g.classList.remove("is-error"),1200),oe("No se pudo acceder al micr\xF3fono")}}),An();function No(){let v=document.getElementById("lite-mode-btn");if(!v)return;let T=Qe();v.classList.toggle("is-on",T),v.setAttribute("aria-pressed",String(T))}document.getElementById("lite-mode-btn")?.addEventListener("click",()=>{Ni(!Qe()),No(),oe(`Modo lite ${Qe()?"activo":"desactivado"}`),setTimeout(En,700)}),No();let Ba=document.getElementById("preset-name"),Lt=document.getElementById("preset-list");function is(){let v=re();return{effect:u.current,interval:u.interval,audioEnabled:he().enabled,params:ne(u.current)?aa():null,scene:v}}function rs(){let v=`${La[u.current]?.[0]||u.current} ${new Date().toLocaleDateString("es-AR")}`,T=(Ba?.value||"").trim()||v,I=Mo(T,is());if(!I){oe("No se pudo guardar el preset");return}Ba&&(Ba.value=""),Y(),qt(),oe(`Preset \u201C${I.name}\u201D guardado`)}document.getElementById("preset-save")?.addEventListener("click",rs),document.getElementById("uv-save-preset")?.addEventListener("click",()=>{Ae(!0),D("presets"),Ba?.focus()});let wn=document.createElement("div");wn.className="uv-preset-pack";let Gt=document.createElement("button");Gt.type="button",Gt.className="uv-btn uv-btn-quiet",Gt.id="uv-pack-export",Gt.textContent="Exportar pack";let Ht=document.createElement("button");Ht.type="button",Ht.className="uv-btn uv-btn-quiet",Ht.id="uv-pack-import",Ht.textContent="Importar pack";let nt=document.createElement("input");nt.type="file",nt.accept="application/json",nt.hidden=!0,nt.id="uv-pack-file",wn.append(Gt,Ht,nt),Lt?.parentNode&&Lt.parentNode.insertBefore(wn,Lt),Gt.addEventListener("click",()=>{let v=Ra();if(v.length===0){oe("Todav\xEDa no hay escenas para exportar");return}let T=kr(v,{name:"Umbral Vision"}),I=new Blob([Cr(T)],{type:"application/json"}),U=URL.createObjectURL(I),ee=document.createElement("a"),pe=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);ee.href=U,ee.download=`umbral-vision-pack-${pe}.json`,document.body.appendChild(ee),ee.click(),ee.remove(),setTimeout(()=>URL.revokeObjectURL(U),1e3),oe(`Pack exportado (${v.length} escenas)`)}),Ht.addEventListener("click",()=>nt.click()),nt.addEventListener("change",async()=>{let v=nt.files&&nt.files[0];if(v)try{let T=await v.text(),I=Pr(T,Ra().map(U=>U.id));I.scenes.forEach((U,ee)=>{pn(U.name||`Importada ${ee+1}`,U)}),Y(),qt(),oe(`Pack: ${I.added} agregadas \xB7 ${I.skipped} omitidas \xB7 ${I.failed} fallidas`)}catch(T){console.error("No se pudo importar el pack:",T),oe("No se pudo importar el pack")}finally{nt.value=""}});function qt(){if(!Lt)return;Lt.replaceChildren();let v=So();if(v.length===0){let T=document.createElement("p");T.className="uv-preset-empty",T.textContent="Todav\xEDa no hay presets. Guard\xE1 la configuraci\xF3n actual.",Lt.appendChild(T);return}for(let T of v){let I=document.createElement("div");I.className="uv-preset-item";let U=document.createElement("button");U.type="button",U.className="uv-preset-load";let ee=document.createElement("b");ee.textContent=T.name;let pe=document.createElement("span"),ct=La[T.state?.effect]?.[0]||T.state?.effect||"\u2014";pe.textContent=`${ct} \xB7 ${$l(T.createdAt)}`,U.append(ee,pe),U.addEventListener("click",()=>ss(T));let gt=document.createElement("button");gt.type="button",gt.className="uv-btn uv-btn-icon uv-preset-delete",gt.setAttribute("aria-label",`Eliminar ${T.name}`),gt.appendChild(ye("trash",14)),gt.addEventListener("click",()=>{Tr(T.id),Y(),qt(),oe("Preset eliminado")}),I.append(U,gt),Lt.appendChild(I)}}function ss(v){if(!(!v||!v.state)){if(v.state.scene){u.styleId=yn(v.state.scene);try{localStorage.setItem(xn,u.styleId)}catch{}Pe(),le(v.state.scene,{silent:!0,applyStyle:!1})}else a[v.state.effect]&&($e(v.state.effect),ne(v.state.effect)&&v.state.params&&(Ft(v.state.params),G?.refresh(v.state.effect)));v.state.interval&&(u.interval=v.state.interval,st&&(st.value=String(u.interval)),Le&&(Le.textContent=`${u.interval}s`)),oe(`Preset \u201C${v.name}\u201D cargado`)}}document.getElementById("capture-btn")?.addEventListener("click",async()=>{let v=await qr();oe(v?"PNG descargado":"No se pudo capturar el frame")}),document.getElementById("share-btn")?.addEventListener("click",async()=>{(await jr({effect:u.current,interval:u.interval,audio:he().enabled,params:ne(u.current)?aa():null,scene:re()})).method==="clipboard"?oe("URL copiada"):oe("No se pudo copiar la URL")}),document.getElementById("fullscreenBtn")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}),document.addEventListener("fullscreenchange",()=>{let v=document.getElementById("fullscreenBtn");v&&(v.replaceChildren(ye(document.fullscreenElement?"collapse":"expand",18)),v.setAttribute("aria-label",document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa"))});function _e(v,T){let I=document.getElementById(v);I&&(I.textContent=T)}function En(){let v=mn(),T=ne(u.current),I=mr(),U=I&&(I.getAvg?.()||I.getInstant?.())||0;_e("uv-fps",`${Math.round(U)} FPS`),_e("uv-backend",T?"GPU":"P5"),_e("uv-info-fps",v?`${v.fps.toFixed(1)}`:Math.round(U).toString()),T&&v?(_e("uv-info-res",`${v.width}\xD7${v.height}`),_e("uv-info-quality",v.quality),_e("uv-info-particles",v.activeParticles>0?v.activeParticles.toLocaleString("es-AR"):"\u2014")):(_e("uv-info-res",`${window.innerWidth}\xD7${window.innerHeight}`),_e("uv-info-quality",Qe()?"lite":"high"),_e("uv-info-particles","\u2014"))}setInterval(En,600),setInterval(()=>V.refresh(),120),Yr({selectByIndex:v=>{r[v]&&$e(r[v])},prevEffect:()=>kt(-1),nextEffect:()=>kt(1),toggleAuto:()=>Ct(!u.auto),toggleFullscreen:()=>document.getElementById("fullscreenBtn")?.click(),toggleMic:()=>g?.click(),togglePanel:()=>R(!x),toggleOnboarding:()=>document.getElementById("onboarding")?.removeAttribute("hidden"),togglePause:()=>b?.click()}),window.matchMedia&&window.matchMedia("(max-width: 720px)").matches&&Ae(!1),Ct(!1),u.paused=cr(),_a(),oa();let Ia=re(),Bo=Ia?yn(Ia):"natural";return Bo!=="natural"?u.styleId=Bo:u.styleId!=="natural"&&Ia&&le(Ia,{record:!1,transitionMs:0}),Pe(),Fe(),X.hydrateThumbnails().then(v=>{v>0&&Fe()}),D("params"),xe(),new URLSearchParams(window.location.search).has("nointro")||Qr({onFirstFrame:v=>requestAnimationFrame(()=>requestAnimationFrame(v))}),F(),typeof window<"u"&&(window.UV_STUDIO={getEngine:xo,getScene:un,setScene:yo,getEngineStats:mn,getState:()=>({...u,immersive:x})}),O&&oe(O.removed>0?`Pack Nocturne \xB7 ${O.removed} presets viejos archivados`:"Pack Nocturne instalado"),{selectEffect:$e,openTab:D,setImmersive:R,getState:()=>({...u,immersive:x}),refresh:oa}}if(typeof window<"u"&&document.getElementById("uv-dock")&&!window.__UV_NO_AUTO_INIT__){let t=()=>{window.__UV_STUDIO_MOUNTED__||(window.__UV_STUDIO_MOUNTED__=!0,Wl())};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t):t()}export{Wl as mountStudioUI};

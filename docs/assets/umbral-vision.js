var Pr=Object.defineProperty;var Lr=(t,e,n)=>e in t?Pr(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var xe=(t,e,n)=>Lr(t,typeof e!="symbol"?e+"":e,n);function an(t,e,n=parseFloat){let a=document.getElementById(t);if(!a)return e;let i=n(a.value);return isNaN(i)?e:i}function vt(t,e=.1){return Math.random()<e?(Math.random()-.5)*2:0}function da(t,e,n,a=.1,i=10){return Math.sin((t+e)*.1+n*a)*i}function fa(t,e,n=1){return Math.sin(t*.05+e*.1)*n*20}function Rn(t,e,n,a=.01){let i=Math.sin(t*a+n)*.5,o=Math.cos(e*a+n*.7)*.5;return(i+o)*50}var ha={sync:{mode:"grid",bpm:"auto",fallbackBpm:128,minBpm:80,maxBpm:180,visualLatencyMs:28},kick:{rangeHz:[35,120],refractoryMs:180,threshold:1.55,minFlux:.006,sensitivity:1,depth:.7,decaySec:1.5,spring:18,damping:4.5,cameraDolly:.03,bloomPulse:.18},bassBody:{attackMs:80,releaseMs:800,scale:.05},midFlow:{attackMs:120,releaseMs:600,twist:.22,waveSpeed:.8,waveAmp:.12},highShimmer:{attackMs:15,releaseMs:180,porosity:.5,microDisplace:.012},volume:{exposure:.2,bloom:.15},dynamics:{autoGain:.6,floor:.04},agc:{autoGain:.6,floor:.03,decay:.996,onsetThreshold:1.6,onsetMinFlux:.0015,refractoryMs:140},feedback:{amount:.25,decay:.92,zoom:.5,rotation:.3,warp:.5,bassZoom:.35,midRotation:.4,kickDecay:.035,highWarp:.25},effects:{fluidFields:{kick:1,body:.7,mid:.9,high:1},organicStructures:{kick:1,body:.8,mid:1,high:1},mathematicalForms:{kick:1,body:.5,mid:.8,high:.8},temporalVeil:{kick:1,body:.6,mid:.9,high:.8}}},vi="umbral-vision:audio-map",ut=pa(ha),$t=bi();function pa(t){return JSON.parse(JSON.stringify(t))}function Pt(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function on(t,e){if(!Pt(e))return t;for(let[n,a]of Object.entries(e))Pt(a)&&Pt(t[n])?on(t[n],a):a!==void 0&&(t[n]=Array.isArray(a)?a.slice():a);return t}function bi(){try{if(typeof localStorage>"u")return{};let t=localStorage.getItem(vi),e=t?JSON.parse(t):{};return Pt(e)?e:{}}catch{return{}}}function yi(){try{if(typeof localStorage>"u")return;localStorage.setItem(vi,JSON.stringify($t))}catch{}}function ga(){return ut=pa(ha),on(ut,$t),ut}ga();async function Br(t=null){let e=null;if(typeof window<"u"&&typeof window.fetch=="function")try{let a=t||new URL("./audio-map.json",import.meta.url).href,i=await window.fetch(a,{cache:"no-cache"});i.ok&&(e=await i.json())}catch{}let n=typeof window<"u"?window.UV_AUDIO_MAP:null;return $t=bi(),ut=pa(ha),Pt(e)&&on(ut,e),Pt(n)&&on(ut,n),on(ut,$t),ut}function Q(){return ut}function Wt(t,e){let n=String(t).split("."),a=$t;for(let i=0;i<n.length-1;i++){let o=n[i];Pt(a[o])||(a[o]={}),a=a[o]}return a[n[n.length-1]]=e,yi(),ga()}function xi(){return $t={},yi(),ga()}typeof window<"u"&&typeof window.fetch=="function"&&Br();var Ke=null,Ee=null,rn=null,kn=null,Ye=null,Xe=null,at=null,cn=0,un=!1,_n=2048,_r=.35,Ir=.045,Nr=.22,va=.012,ba=.09,Dr=.035,Or=.16,Cn=30,Ea=32,De={bass:[20,160],mid:[160,2e3],high:[2e3,12e3]},k={enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,flux:0,bassBody:0,midFlow:0,highShimmer:0,bassFast:0,midFast:0,highFast:0,bassSlow:0,midSlow:0,highSlow:0,waveRms:0,transient:0,bassOnset:!1,midOnset:!1,highOnset:!1,kick:0,kickFlash:0,kickTrigger:!1,kickStrength:0,kickOnset:!1,kickInterval:0,kickFlux:0,kickEnergy:0,bpm:0,beatPhase:0,tempoConfidence:0,syncMode:"grid"},Pn=.12,Qt={bass:.12,mid:.12,high:.12},sn={bass:.001,mid:.001,high:.001},he=0,Ma=new Float32Array(Cn),Ln=0,Lt=0,Kt=0,Sa=-10,Ta=new Float32Array(Ea),Bn=0,Bt=0,bt=-10,ln={bass:-10,mid:-10,high:-10},Fa=0,Ra=0,In=-10,Yt=0,Xt=0,_t=[],It=0,Ca=0,yt=0,xt=[],ka=null;function ya(t,e,n){let a=Math.max(0,Math.floor(e)),i=Math.min(t.length,Math.max(a+1,Math.ceil(n))),o=0;for(let r=a;r<i;r++)o+=t[r];return o/(i-a)/255}function zr(t,e=44100,n=_n){if(!t||t.length===0)return{bass:0,mid:0,high:0,rms:0};let a=t.length,i=e/n,o=l=>l/i,r=0;for(let l=0;l<a;l++){let u=t[l]/255;r+=u*u}let s=Math.min(1,Math.sqrt(r/a)*1.6),c={bass:[o(De.bass[0]),o(De.bass[1])],mid:[o(De.mid[0]),o(De.mid[1])],high:[o(De.high[0]),o(De.high[1])]};return{bass:ya(t,c.bass[0],c.bass[1]),mid:ya(t,c.mid[0],c.mid[1]),high:ya(t,c.high[0],c.high[1]),rms:s}}function Ur(t){if(!t.length)return 0;let e=t.slice().sort((a,i)=>a-i),n=e.length>>1;return e.length%2?e[n]:(e[n-1]+e[n])/2}function Vr(t,e){return t.length?t.reduce((n,a)=>n+Math.abs(a-e),0)/t.length:0}function Ne(t,e,n,a=Ir,i=Nr){let o=e>t?a:i,r=1-Math.exp(-Math.max(0,n)/Math.max(.001,o));return t+(e-t)*r}function jt(t,e){let n=Number(t);return Number.isFinite(n)&&n>0?n/1e3/3:e}function mt(t,e,n){return Math.min(n,Math.max(e,t))}function Gr(t,e,n){let a=Math.pow(.996,Math.max(0,e)*60);Pn=Math.max(t,Pn*a);let i=mt(Number(n.dynamics?.autoGain??.6),0,1),o=Math.max(.01,Number(n.dynamics?.floor??.04));return Math.max(Pn*(1-i*.35),o)}function xa(t,e,n,a){let i=Number(a.agc?.decay??.996),o=Math.pow(i,Math.max(0,n)*60);Qt[t]=Math.max(e,Qt[t]*o);let r=mt(Number(a.agc?.autoGain??a.dynamics?.autoGain??.6),0,1),s=Math.max(.008,Number(a.agc?.floor??a.dynamics?.floor??.03));return Math.max(Qt[t]*(1-r*.35),s)}function Nn(){k.enabled=!1;for(let t of Object.keys(k))t==="syncMode"?k[t]="grid":t==="kickTrigger"||t==="kickOnset"||t==="enabled"||t.endsWith("Onset")?k[t]=!1:k[t]=0;Pn=.12,Qt.bass=.12,Qt.mid=.12,Qt.high=.12,sn.bass=.001,sn.mid=.001,sn.high=.001,cn=0,Xe&&Xe.fill(128),he=0,Ln=0,Lt=0,Ma.fill(0),Kt=0,Sa=-10,Bn=0,Bt=0,Ta.fill(0),bt=-10,ln.bass=-10,ln.mid=-10,ln.high=-10,Fa=0,Ra=0,In=-10,Yt=0,Xt=0,_t.length=0,It=0,Ca=0,yt=0,xt=[],ka=null,at&&at.fill(0)}function Hr(t,e){let n=Q(),a=Number(n.sync?.minBpm??80),i=Number(n.sync?.maxBpm??180),o=60/i,r=60/a;if(e<o||e>r)return;_t.push(e),_t.length>8&&_t.shift();let s=Ur(_t);It=s>0?mt(60/s,a,i):0;let c=s>0?Vr(_t,s)/s:1,l=mt(_t.length/4,0,1);Ca=mt((1-c*7)*l,0,1)}function Aa(t){let e=t.sync?.bpm;return typeof e=="number"&&Number.isFinite(e)?mt(e,Number(t.sync?.minBpm??80),Number(t.sync?.maxBpm??180)):It||Number(t.sync?.fallbackBpm??128)}function wa(t,e,n){let a=Math.max(0,Number(n.sync?.visualLatencyMs??28))/1e3;xt.push({at:e+a,strength:mt(t,0,1)}),xt.length>8&&xt.shift()}function qr(t,e){In=e,Yt=t,Xt=1,k.kick=t,k.kickFlash=1,k.kickTrigger=!0,k.kickStrength=t}function $r(t){if(!xt.length)return;let e=[];if(xt=xt.filter(n=>n.at<=t?(e.push(n),!1):!0),e.length){let n=e.reduce((a,i)=>i.strength>a.strength?i:a);qr(n.strength,t)}}function Wr(t){let e=Q(),n=Ee.context?.sampleRate||44100,a=Ee.fftSize||_n,i=zr(Ye,n,a);k.syncMode=e.sync?.mode||"grid",k.kickTrigger=!1,k.kickOnset=!1,k.syncMode!==ka&&(xt=[],yt=0,ka=k.syncMode);let o=Ye.length,r=n/a,s=(_,K)=>[Math.max(1,Math.floor(_/r)),Math.min(o-1,Math.ceil(K/r))],c=s(De.bass[0],De.bass[1]),l=s(De.mid[0],De.mid[1]),u=s(De.high[0],De.high[1]),d=xa("bass",i.bass,t,e),m=xa("mid",i.mid,t,e),p=xa("high",i.high,t,e),f=Gr(Math.max(i.bass,i.mid,i.high),t,e),y=(_,K)=>Math.min(1.5,_/K*.7+_/f*.3),v=y(i.bass,d),g=y(i.mid,m),x=y(i.high,p);k.rms=Ne(k.rms,Math.min(1.5,i.rms*2.6),t,Dr,Or),k.bass=Ne(k.bass,v,t),k.mid=Ne(k.mid,g,t),k.high=Ne(k.high,x,t),k.bassFast=Ne(k.bassFast,v,t,va,ba),k.midFast=Ne(k.midFast,g,t,va,ba),k.highFast=Ne(k.highFast,x,t,va,ba),k.bassBody=Ne(k.bassBody,v,t,jt(e.bassBody?.attackMs,.06),jt(e.bassBody?.releaseMs,.6)),k.midFlow=Ne(k.midFlow,g,t,jt(e.midFlow?.attackMs,.08),jt(e.midFlow?.releaseMs,.5)),k.highShimmer=Ne(k.highShimmer,x,t,jt(e.highShimmer?.attackMs,.02),jt(e.highShimmer?.releaseMs,.18)),k.bassSlow=k.bassBody,k.midSlow=k.midFlow,k.highSlow=k.highShimmer;let h=0,b=0;if(Xe&&Xe.length){let _=0;for(let K=0;K<Xe.length;K++){let ge=(Xe[K]-128)/128;_+=ge*ge;let C=Math.abs(ge);C>b&&(b=C)}h=Math.sqrt(_/Xe.length)}let M=Math.max(0,h-cn);cn=h,k.waveRms=Ne(k.waveRms,Math.min(1,h*3.5),t,.02,.12),k.transient=Ne(k.transient,Math.min(1,M*18+b*.08),t,.01,.1),k.energy=k.bass*.55+k.mid*.3+k.high*.15,k.level=Math.min(1,k.rms*1.15+k.energy*.22);let w=0,E=0,S=0,R=0,P=0,D=0,z=Number(e.kick?.rangeHz?.[0]??35),W=Number(e.kick?.rangeHz?.[1]??120),H=Math.max(1,Math.floor(z/r)),N=Math.min(o-1,Math.ceil(W/r));if(at&&at.length===o)for(let _=0;_<o;_++){let K=Ye[_]-at[_];K>0&&(w+=K,_>=H&&_<=N&&(E+=K),_>=c[0]&&_<=c[1]?R+=K:_>=l[0]&&_<=l[1]?P+=K:_>=u[0]&&_<=u[1]&&(D+=K)),at[_]=Ye[_]}else{at=new Float32Array(o);for(let _=0;_<o;_++)at[_]=Ye[_]}let B=Math.max(1.25,Number(e.agc?.onsetThreshold??1.6)),L=Math.max(5e-4,Number(e.agc?.onsetMinFlux??.0015)),V=Math.max(.06,Number(e.agc?.refractoryMs??140)/1e3),Y={bass:R/Math.max(1,c[1]-c[0]+1)/255*5.5,mid:P/Math.max(1,l[1]-l[0]+1)/255*4.2,high:D/Math.max(1,u[1]-u[0]+1)/255*4.8};for(let _ of["bass","mid","high"]){let K=Y[_],ge=sn[_],C=K>ge*B&&K>L&&he-ln[_]>V;k[`${_}Onset`]=C,C&&(ln[_]=he),sn[_]=ge*.92+K*.08}for(let _=H;_<=N;_++)S+=Ye[_];S=S/Math.max(1,N-H+1)/255;let re=S-Ra;Ra=S,w=w/o/255*3.2,E=E/Math.max(1,N-H+1)/255*6.5,Ma[Ln]=w,Ln=(Ln+1)%Cn,Lt<Cn&&Lt++;let se=0;for(let _=0;_<Lt;_++)se+=Ma[_];se=Lt>0?se/Lt:0,Kt*=Math.exp(-t/.14),Kt<.001&&(Kt=0),Lt===Cn&&w>se*1.55&&w>.012&&he-Sa>.12&&(Kt=1,Sa=he),k.beat=Kt,Ta[Bn]=E,Bn=(Bn+1)%Ea,Bt<Ea&&Bt++;let ie=0;for(let _=0;_<Bt;_++)ie+=Ta[_];ie=Bt>0?ie/Bt:0;let ee=Math.max(1.05,Number(e.kick?.threshold??1.55)),me=Math.max(.001,Number(e.kick?.minFlux??.006)),de=It>0?60/Aa(e):0,fe=Math.max(Math.max(.05,Number(e.kick?.refractoryMs??180)/1e3),de*.85),st=mt(Number(e.kick?.sensitivity??1),.2,4);if(Bt>=6&&E>ie*ee/st&&E>me&&S>.04&&re>.025&&he-bt>fe){let _=mt(.35+E/Math.max(.001,ie*ee)*.45+S*.5,.35,1),K=he-bt;if(bt>=0){let ge=60/Number(e.sync?.maxBpm??180),C=60/Number(e.sync?.minBpm??80),T=K;for(;T>0&&T<ge;)T*=2;for(;T>C;)T/=2;K=T,k.kickInterval=K,Hr(he,K)}k.kickOnset=!0,bt=he,Fa=_,(e.sync?.mode==="kick"||e.sync?.mode==="grid"&&!It)&&wa(_,he,e)}if(e.sync?.mode==="grid"&&(It>0||typeof e.sync?.bpm=="number")){let _=60/Aa(e);(!yt||yt<he-_*2)&&(yt=(bt>=0?bt:he)+_);let K=0;for(;he>=yt&&K<2;){let ge=he-bt,C=ge<_*1.45?Math.max(.4,Fa*(1-ge/(_*2))):.35;wa(C,yt,e),yt+=_,K++}}let Se=Math.max(.15,Number(e.kick?.decaySec??1.5));Yt*=Math.exp(-t/Se),Yt<.001&&(Yt=0),Xt*=Math.exp(-t/.18),Xt<.001&&(Xt=0),$r(he),k.kick=Yt,k.kickFlash=Xt,k.kickFlux=E,k.kickEnergy=S;let kt=Aa(e);k.bpm=It>0||typeof e.sync?.bpm=="number"?Math.round(kt*10)/10:0,k.tempoConfidence=typeof e.sync?.bpm=="number"?1:Ca,k.beatPhase=k.bpm>0&&In>=0?(he-In)/(60/k.bpm)%1:0,k.flux=w,k.enabled=!0,he+=t}async function Ai(){if(un)return!0;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("getUserMedia no est\xE1 disponible en este navegador");let t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(kn=t,!Ke||Ke.state==="closed"){let e=window.AudioContext||window.webkitAudioContext;Ke=new e}return Ke.state==="suspended"&&await Ke.resume(),Ee=Ke.createAnalyser(),Ee.fftSize=_n,Ee.smoothingTimeConstant=_r,Ye=new Uint8Array(Ee.frequencyBinCount),Xe=new Uint8Array(Ee.fftSize||_n),at=null,cn=0,rn=Ke.createMediaStreamSource(t),rn.connect(Ee),un=!0,Nn(),!0}function Dn(t=1/60){if(!un||!Ee||!Ye){k.enabled&&Nn();return}try{Ee.getByteFrequencyData(Ye),Xe&&typeof Ee.getByteTimeDomainData=="function"&&Ee.getByteTimeDomainData(Xe),Wr(Math.min(.1,Math.max(.001,t)))}catch{Nn()}}async function wi(){if(un=!1,rn){try{rn.disconnect()}catch{}rn=null}if(Ee){try{Ee.disconnect()}catch{}Ee=null}if(kn){try{kn.getTracks().forEach(t=>t.stop())}catch{}kn=null}if(Ke&&Ke.state!=="closed")try{await Ke.close()}catch{}Ke=null,Ye=null,Xe=null,at=null,cn=0,Nn()}function oe(){return{enabled:un,level:k.level,kick:k.kick,bpm:k.bpm,mode:k.syncMode}}function Oe(){return k}function Ei(){return Ye}var dt={tunnel:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=oe(),i=an("ellipseCount",100,parseInt),o=an("ellipseSpacing",10),r=an("angleIncrement",.05),s=an("ellipseSizeFactor",1),c=r,l=s,u=1;n&&a>.01&&(c=r*(1+a*3),l=s*(1+a*2),u=1+a*4),t.strokeWeight(u),t.colorMode(t.HSB,360,100,100);let d=200,m=a*30,p=40+a*30,f=30+a*40;t.stroke((d+m)%360,p,f),t.background(0,8),t.translate(t.width/2,t.height/2);for(let y=0;y<i;y++){let v=y*o,g=e+y*.1,x=v*l;if(n&&a>.01){let h=Math.sin(g+e*2)*a*30;x+=h}t.ellipse(v*Math.cos(g),v*Math.sin(g),x,x)}e+=c}}},spiral:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=oe();t.background(0,5),t.translate(t.width/2,t.height/2);let i=300,o=Math.min(t.width,t.height)*.45,r=n&&a>.01?1+a*1.5:1;for(let s=0;s<i;s++){let c=s/i*Math.PI*12+e*r,l=s/i*o,u=2+Math.sin(c*3+e)*1.5,d=(220+c*20+e*15)%360,m=25+a*25,p=20+a*35;t.stroke(d,m,p),t.strokeWeight(1+a*2),t.noFill(),t.ellipse(l*Math.cos(c),l*Math.sin(c),u,u)}e+=.02*r}}},mandala:t=>{let e=0,n=12,a=6,i=6,o=Math.PI*2,r=o/i,s=new Float32Array(i),c=new Float32Array(i);for(let l=0;l<i;l++)s[l]=Math.cos(r*l),c[l]=Math.sin(r*l);return{draw:l=>{let u=!!(l&&l.isLite),d=l?.variant==="flower",m=d?u?5:9:u?a:n,{enabled:p,level:f}=oe();t.background(0,8),t.push(),t.translate(t.width/2,t.height/2);let y=p&&f>.01?1+f*1.2:1;e+=(d?.01:.008)*y;let v=new Array(m);for(let g=0;g<m;g++)v[g]=d?6+g*2:8+g*3;for(let g=0;g<m;g++){let x=e*(1+g*(d?.12:.08)),h=d?26+g*30:40+g*35,b=v[g],M=o/b;t.push(),t.rotate(x);for(let w=0;w<b;w++){let E=M*w,S=Math.cos(E),R=Math.sin(E),P=h*S,D=h*R,z=(d?15:20)+Math.sin(x*2+w)*(d?7:10),W=f*15,H=(z+W)/2,N=d?(300+g*16+w*12+e*40)%360:(180+g*15+w*10+e*30)%360,B=(d?42:30)+f*20,L=(d?30:25)+f*30;t.fill(N,B,L),t.stroke(N,B+10,L+10),t.strokeWeight(.5),t.push(),t.translate(P,D),t.rotate(E),t.beginShape();for(let V=0;V<i;V++)t.vertex(H*s[V],H*c[V]);t.endShape(t.CLOSE),t.pop()}t.pop()}t.pop()}}},particles:t=>{let e=[],n=!1;return{draw:()=>{let{enabled:a,level:i}=oe();if(!n){for(let s=0;s<150;s++)e.push({x:Math.random()*t.width,y:Math.random()*t.height,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,size:Math.random()*5+2,hue:Math.random()*360});n=!0}t.background(0,12);let o=a&&i>.01?1+i*2:1;for(let r=0;r<e.length;r++){let s=e[r];s.x+=s.vx*o,s.y+=s.vy*o,(s.x<0||s.x>t.width)&&(s.vx*=-1),(s.y<0||s.y>t.height)&&(s.vy*=-1),s.x=t.constrain(s.x,0,t.width),s.y=t.constrain(s.y,0,t.height);let c=s.size*(1+i*1.5);s.hue=(s.hue+1.5*o)%360;let l=(200+s.hue*.3)%360,u=20+i*15,d=15+i*25;t.fill(l,u,d),t.noStroke(),t.ellipse(s.x,s.y,c,c);for(let m=r+1;m<e.length;m++){let p=e[m],f=t.dist(s.x,s.y,p.x,p.y);if(f<80){let y=t.map(f,0,80,60,0);t.stroke(l,u,d,y),t.strokeWeight(.5),t.line(s.x,s.y,p.x,p.y)}}}}}},waves:t=>{let e=0;return{draw:n=>{let a=n?.variant==="interference",{enabled:i,level:o}=oe();t.background(0,6);let r=i&&o>.01?o:.1;e+=.04*(1+r);let s=a?10:6,c=t.height/2;for(let l=0;l<s;l++){let u=(a?22:40)+l*(a?18:25),d=(a?.028:.015)+l*.008,m=.04+l*.015;t.beginShape(),t.noFill();let p=a?(190+l*11+e*7)%360:(35+l*8+e*5)%360,f=(a?38:25)+o*20,y=(a?30:20)+o*35;t.stroke(p,f,y),t.strokeWeight((a?1:1.5)+o*2);for(let v=0;v<t.width;v+=4){let g=c+Math.sin(v*d+e+l)*u*(1+r)+Math.cos(v*d*.7+e*1.3)*u*.4*r;a&&(g+=Math.sin(v*d*1.7-e*.8+l*1.7)*u*.45,g+=Math.sin(v*.09+e*.6)*10*o),t.vertex(v,g)}t.endShape()}}}},fractal:t=>{let e=0,n=6,a=4,i=4,o=3,r=Math.PI*2;return{draw:s=>{let{enabled:c,level:l}=oe();t.background(0,5),t.push(),t.translate(t.width/2,t.height/2);let u=!!(s&&s.isLite),d=c&&l>.01?1+l*1.5:1;e+=.008*d;let m=u?a:n,p=u?o:i,f=r/m,y=90;function v(g,x,h){if(x===0)return;let b=(190+x*12+e*20)%360,M=30+l*15,w=20+l*25;t.stroke(b,M,w),t.strokeWeight(x*1.5+l*2),t.push(),t.rotate(h),t.line(0,0,0,-g),t.translate(0,-g);for(let E=0;E<m;E++){let S=f*E+e*.4,R=g*.72*(1+l*.25);v(R,x-1,S)}t.pop()}for(let g=0;g<m;g++){let x=f*g;v(y*(1+l*.5),p,x+e)}t.pop()}}},matrix:t=>{let e="01\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F2\u30F3",n=[],a=!1,i=20;return{draw:()=>{let{enabled:o,level:r}=oe();if(!a){for(let c=0;c<50;c++)n.push({x:Math.random()*t.width,y:Math.random()*t.height,speed:Math.random()*5+2,length:Math.floor(Math.random()*20)+5});a=!0}t.background(0,20),t.colorMode(t.HSB,360,100,100);let s=o&&r>.01?1+r*1.5:1;t.textSize(i),t.textAlign(t.CENTER);for(let c of n){c.y+=c.speed*s,c.y>t.height+c.length*i&&(c.y=-c.length*i,c.x=Math.random()*t.width);for(let l=0;l<c.length;l++){let u=c.y-l*i;if(u>0&&u<t.height){let d=t.map(l,0,c.length,80,5),m=140,p=30+r*20,f=15+r*25;t.fill(m,p,f,d);let y=e[Math.floor(Math.random()*e.length)];t.text(y,c.x,u)}}}}}},glitch:t=>{let e=0,n=0;return{draw:()=>{let{enabled:a,level:i}=oe();t.background(0,5),e+=.05;let o=a&&i>.01?i:.1;n=i*30;for(let r=0;r<t.height;r+=3){let s=vt(e+r*.01,.03+i*.08),c=s*n,l=(200+s*20)%360,u=15+i*15,d=10+i*20;t.stroke(l,u,d),t.strokeWeight(.5),t.line(0+c,r,t.width+c,r)}for(let r=0;r<4;r++){let s=e+r*.6,c=t.height/2+Math.sin(s)*80,l=da(0,c,s,.15,n*.8),u=(210+r*15)%360,d=20+i*15,m=15+i*25;t.stroke(u,d,m),t.strokeWeight(1.5+i*2),t.noFill(),t.beginShape();for(let p=0;p<t.width;p+=4){let f=c+l+Math.sin(p*.015+s)*25;t.vertex(p,f)}t.endShape()}}}},melt:t=>{let e=0,n=[],a=!1;return{draw:()=>{let{enabled:i,level:o}=oe();if(!a){for(let s=0;s<200;s++)n.push({x:Math.random()*t.width,y:Math.random()*t.height*.3,vx:(Math.random()-.5)*2,vy:Math.random()*2+1,size:Math.random()*8+3,hue:Math.random()*360,melt:0});a=!0}t.background(0,20),e+=.02;let r=i&&o>.01?1+o*2:1;for(let s of n){let c=fa(s.y,e,o+.3);s.x+=s.vx*r+c*.1,s.y+=s.vy*r,s.y>t.height&&(s.y=-10,s.x=Math.random()*t.width,s.melt=0),s.melt+=.05*r;let l=s.size*(1-s.melt*.1)*(1+o);s.hue=(s.hue+2*r)%360;let u=o*20,d=vt(e+s.x*.01,.08)*u,m=vt(e+s.y*.01,.08)*u*.5,p=(220+s.hue*.2)%360,f=20+o*12,y=15+o*20;t.fill(p,f,y),t.stroke(p,f+5,y+5),t.strokeWeight(.3),t.push(),t.translate(s.x+d,s.y+m),t.rotate(s.melt*.4);let v=Math.sin(s.melt*2)*.2;t.ellipse(0,0,l*(1+v),l*(1+s.melt*.25)),t.pop()}}}},fractalGlitch:t=>{let e=0,n=0;return{draw:()=>{let{enabled:a,level:i}=oe();t.background(0,8),t.translate(t.width/2,t.height/2);let o=a&&i>.01?1+i*1.3:1;e+=.008*o,n+=.04*(1+i);let r=5,s=4,c=130,l=i*15;function u(m,p,f,y=0,v=0){if(p===0||m<8)return;let g=Math.sin(n+p*.3)>.8,x=g?vt(n+p,.15)*l:0,h=Rn(y,v,n,.012)*(g?.4:.1),b=(190+p*12+e*10)%360,M=22+i*10,w=16+i*18;t.stroke(b,M,w),t.strokeWeight(p*.7+i*1),t.push(),t.translate(y,v),t.rotate(f+x*.03);let E=h*.03,S=-m+h*.05;t.line(0,0,E,S),t.translate(E,S);let R=Math.PI*2/r;for(let P=0;P<r;P++){let D=R*P+e*.25+x*.01,z=m*.78,W=p-1;W>0&&z>8&&u(z,W,D,0,0)}t.pop()}let d=vt(n,.1)*l*.2;u(c*(1+i*.3),s,e+d*.02)}}},waveGlitch:t=>{let e=0,n=8,a=4,i=3,o=6,r=Math.PI*2,s=[],c=[],l=!1;return{draw:u=>{let d=!!(u&&u.isLite),m=d?a:n,p=d?o:i,{enabled:f,level:y}=oe();if(t.background(0,15),e+=.08,!l){for(let h=0;h<n;h++)s[h]=Math.random()*r,c[h]=Math.random()*r;l=!0}let v=f&&y>.01?y:.1,g=y*40,x=t.height/2;for(let h=0;h<m;h++){let b=(.15+h*.05)*(h%2===0?1:-1),M=40+h*25,w=.015+h*.008,E=.02+h*.01;c[h]+=E*(1+y*.3);let S=(Math.sin(c[h])+1)/2,R=M*.3,P=M*1.5,D=R+S*(P-R);s[h]+=b*(1+y*.5),t.beginShape(),t.noFill();let z=(30+h*6+e*8)%360,W=20+y*15,H=18+y*28;t.stroke(z,W,H),t.strokeWeight(1.2+y*1.5);for(let N=0;N<t.width;N+=p){let B=N*w+s[h]+h*.5,L=x+Math.sin(B)*D*(1+v);L+=Math.sin(e*.3+h*.4)*10*v;let V=vt(e+N*.01+h,.06+y*.04)*g*.7,Y=vt(e+N*.015+h*.5,.08)*g*.4,re=da(N,L,e+h,.12,g*.25),se=fa(L,e+h*.25,y*.4)*.2;L+=Y+re+se;let ie=N+V;t.vertex(ie,L)}t.endShape()}}}},sacredGeometry:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=oe();t.background(0,4),t.translate(t.width/2,t.height/2);let i=n&&a>.01?1+a*1.2:1;e+=.006*i;let o=10,r=60;for(let s=0;s<o;s++){let c=e*(1+s*.05),l=r+s*30,u=6+s*2;t.push(),t.rotate(c);let d=(180+s*8+e*10)%360,m=25+a*12,p=18+a*22;t.stroke(d,m,p),t.strokeWeight(1+s*.1+a*1.5),t.noFill(),t.beginShape();for(let f=0;f<u;f++){let y=Math.PI*2/u*f,v=l*(1+Math.sin(c*2+f)*.1*a);t.vertex(v*Math.cos(y),v*Math.sin(y))}t.endShape(t.CLOSE),t.pop()}}}},biomech:t=>{let e=0,n=[],a=!1,i=null;return{draw:o=>{let r=o?.variant==="coral"||o?.variant==="tendril"?o.variant:"biomech",s=r==="coral",c=r==="tendril",{enabled:l,level:u}=oe();if(!a||i!==r){n.length=0,i=r;let m=s?12:c?6:8;for(let p=0;p<m;p++)n.push({x:t.width/(m+1)*(p+1),y:t.height/2,size:s?28+Math.random()*18:c?62+Math.random()*28:40+Math.random()*30,rotation:Math.random()*Math.PI*2,segments:s?10+Math.floor(Math.random()*7):c?5+Math.floor(Math.random()*3):8+Math.floor(Math.random()*6)});a=!0}t.background(0,6),e+=.02;let d=l&&u>.01?1+u*1.3:1;for(let m of n){m.rotation+=(s?.006:c?.012:.003)*d,t.push(),t.translate(m.x,m.y),t.rotate(m.rotation),c&&t.scale(.55,1.55),s&&t.scale(1.08,1);let p=s?(12+m.x*.05+e*3)%360:c?(285+m.x*.08+e*4)%360:(200+m.x*.1+e*5)%360,f=(s?48:c?35:18)+u*12,y=(s?28:c?24:12)+u*20;t.stroke(p,f,y),t.strokeWeight(1.5+u*2),t.noFill();let v=s?.45:c?.14:.3;t.beginShape();for(let x=0;x<m.segments;x++){let h=Math.PI*2/m.segments*x,b=Rn(m.x,m.y,e+x,.05)*v,M=m.size*(1+b)*(1+u*.3);t.vertex(M*Math.cos(h),M*Math.sin(h))}t.endShape(t.CLOSE);let g=s?4:c?2:3;for(let x=0;x<g;x++){let h=m.size*(c?.2+x*.28:.3+x*.2);t.beginShape();for(let b=0;b<m.segments;b++){let M=Math.PI*2/m.segments*b+e*.1,w=Rn(m.x,m.y,e+b,.08)*(s?.3:.2),E=h*(1+w);t.vertex(E*Math.cos(M),E*Math.sin(M))}t.endShape(t.CLOSE)}t.pop()}}}},dune:t=>{let e=0,n=4,a=2,i=6,o=Math.PI*2/i,r=new Float32Array(i),s=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i);for(let u=0;u<i;u++)r[u]=Math.cos(o*u),s[u]=Math.sin(o*u),c[u]=Math.cos(o*u+Math.PI/6),l[u]=Math.sin(o*u+Math.PI/6);return{draw:u=>{let d=!!(u&&u.isLite),m=d?a:n,{enabled:p,level:f}=oe();t.background(0,5),e+=.03;let y=p&&f>.01?f:.1,v=t.height*.6,g=d?4:2;for(let E=0;E<m;E++){let S=30+E*20,R=.01+E*.005,P=.03+E*.01;t.beginShape(),t.noFill();let D=(25+E*3+e*2)%360,z=20+f*15,W=15+f*25;t.stroke(D,z,W),t.strokeWeight(2+f*2);for(let H=0;H<t.width;H+=g){let N=v+Math.sin(H*R+e*P+E)*S*(1+y)+Math.cos(H*R*.6+e*1.2)*S*.3*y;t.vertex(H,N)}t.endShape()}t.push(),t.translate(t.width/2,t.height*.3);let x=80+f*40,h=e*.02;t.push(),t.rotate(h);let b=(30+e*3)%360,M=15+f*10,w=20+f*20;t.stroke(b,M,w),t.strokeWeight(1.5+f*1.5),t.noFill();for(let E=0;E<i;E++){let S=x*r[E],R=x*s[E],P=x*.6*c[E],D=x*.6*l[E];t.line(S,R,P,D)}t.pop(),t.pop()}}},yinYang:t=>{let e=0,n=.03;return{draw:()=>{let{enabled:a,level:i}=oe(),o=a&&i>.01?1+i*.6:1;t.colorMode(t.RGB),t.background(150,150,150),t.colorMode(t.HSB,360,100,100),t.translate(t.width/2,t.height/2),t.rotate(e);let r=Math.min(t.width,t.height)*.62,s=r/2;t.noStroke(),t.fill(0,0,100),t.circle(0,0,r),t.fill(0,0,0),t.arc(0,0,r,r,t.HALF_PI,t.PI+t.HALF_PI,t.PIE),t.fill(0,0,100),t.circle(0,-s/2,s),t.fill(0,0,0),t.circle(0,s/2,s),t.fill(0,0,0),t.circle(0,-s/2,s/4),t.fill(0,0,100),t.circle(0,s/2,s/4);let c=33e-5*o;n+=c;let l=.84*o;n>l&&(n=l),e+=n*o}}}};console.log("Umbral Vision - Efectos cargados:",Object.keys(dt));var ve=class{constructor(e={}){this.params={},this.time=0,this.elapsed=0,this._resetParams(),e&&this.setParameters(e)}_resetParams(){for(let[e,n]of Object.entries(this.constructor.schema))this.params[e]=n.default}setParameters(e){if(!e)return[];let n=this.constructor.schema,a=[];for(let[i,o]of Object.entries(e)){let r=n[i];if(!r)continue;let s;if(r.type==="boolean")s=!!o;else{if(s=Number(o),!Number.isFinite(s))continue;r.type==="int"&&(s=Math.round(s)),typeof r.min=="number"&&(s=Math.max(r.min,s)),typeof r.max=="number"&&(s=Math.min(r.max,s))}s!==this.params[i]&&(this.params[i]=s,a.push(i))}return a}getParameters(){return{...this.params}}getSchema(){return this.constructor.schema}update(e,n){this.time+=e,this.elapsed+=e}render(e){throw new Error("Effect.render() must be implemented")}onResize(e,n){}initialize(){}dispose(){}};xe(ve,"schema",{});function Mi(t,e,n,a){let i=t.createShader(e);if(t.shaderSource(i,n),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS)){let o=t.getShaderInfoLog(i);throw t.deleteShader(i),new Error(`[${a}] shader compile error:
${o}
${n}`)}return i}var te=class{constructor(e,n,a,i="program"){this.gl=e,this.name=i,this.disposed=!1;let o=Mi(e,e.VERTEX_SHADER,n,`${i}:vs`),r=Mi(e,e.FRAGMENT_SHADER,a,`${i}:fs`),s=e.createProgram();if(e.attachShader(s,o),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){let c=e.getProgramInfoLog(s);throw e.deleteProgram(s),e.deleteShader(o),e.deleteShader(r),new Error(`[${i}] program link error:
${c}`)}e.deleteShader(o),e.deleteShader(r),this.program=s,this.uniforms=new Map,this._introspect()}_introspect(){let e=this.gl,n=e.getProgramParameter(this.program,e.ACTIVE_UNIFORMS);for(let a=0;a<n;a++){let i=e.getActiveUniform(this.program,a);if(!i)continue;let o=i.name.replace(/\[0\]$/,"");this.uniforms.set(o,{location:e.getUniformLocation(this.program,i.name),type:i.type,size:i.size})}}use(){return this.gl.useProgram(this.program),this}has(e){return this.uniforms.has(e)}location(e){let n=this.uniforms.get(e);return n?n.location:null}set(e,n){let a=this.uniforms.get(e);if(!a||a.location===null)return this;let i=this.gl;switch(a.type){case i.FLOAT:i.uniform1f(a.location,n);break;case i.FLOAT_VEC2:i.uniform2fv(a.location,n);break;case i.FLOAT_VEC3:i.uniform3fv(a.location,n);break;case i.FLOAT_VEC4:i.uniform4fv(a.location,n);break;case i.INT:case i.BOOL:case i.SAMPLER_2D:case i.SAMPLER_CUBE:i.uniform1i(a.location,n);break;case i.INT_VEC2:i.uniform2iv(a.location,n);break;case i.INT_VEC3:i.uniform3iv(a.location,n);break;case i.INT_VEC4:i.uniform4iv(a.location,n);break;case i.FLOAT_MAT3:i.uniformMatrix3fv(a.location,!1,n);break;case i.FLOAT_MAT4:i.uniformMatrix4fv(a.location,!1,n);break;default:break}return this}dispose(){this.disposed||(this.disposed=!0,this.uniforms.clear(),this.program&&(this.gl.deleteProgram(this.program),this.program=null))}};var Si={rgba8:{internal:"RGBA8",type:"UNSIGNED_BYTE"},rgba16f:{internal:"RGBA16F",type:"HALF_FLOAT"},rgba32f:{internal:"RGBA32F",type:"FLOAT"}};function pe(t,e){let n=Si[e];if(!n)return!1;let a=t[n.internal],i=t[n.type];if(a==null||i==null)return!1;let o=t.createTexture();t.bindTexture(t.TEXTURE_2D,o),t.texImage2D(t.TEXTURE_2D,0,a,1,1,0,t.RGBA,i,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST);let r=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,r),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o,0);let s=t.checkFramebufferStatus(t.FRAMEBUFFER);return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(r),t.deleteTexture(o),s===t.FRAMEBUFFER_COMPLETE}var ne=class{constructor(e,n){this.gl=e,this.format=n.format||"rgba16f",this.filterMode=n.filter||"linear",this.needsDepth=!!n.depth,this.width=0,this.height=0,this.texture=null,this.fbo=null,this.depthBuffer=null,this.disposed=!1,this.resize(Math.max(1,n.width|0),Math.max(1,n.height|0))}resize(e,n){if(this.disposed||(e=Math.max(1,e|0),n=Math.max(1,n|0),e===this.width&&n===this.height))return;this.width=e,this.height=n;let a=this.gl;this.texture||(this.texture=a.createTexture()),this.fbo||(this.fbo=a.createFramebuffer());let i=Si[this.format],o=a[i.internal],r=a[i.type],c=!(this.format==="rgba16f"||this.format==="rgba32f")||!!(a.getExtension("OES_texture_float_linear")||a.getExtension("OES_texture_half_float_linear")),l=this.filterMode==="nearest"||!c?a.NEAREST:a.LINEAR;a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,o,e,n,0,a.RGBA,r,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,l),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,l),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,this.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,this.texture,0),this.needsDepth&&(this.depthBuffer||(this.depthBuffer=a.createRenderbuffer()),a.bindRenderbuffer(a.RENDERBUFFER,this.depthBuffer),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT24,e,n),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,this.depthBuffer),a.bindRenderbuffer(a.RENDERBUFFER,null)),a.bindFramebuffer(a.FRAMEBUFFER,null)}bind(){let e=this.gl;return e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.viewport(0,0,this.width,this.height),this}dispose(){if(this.disposed)return;this.disposed=!0;let e=this.gl;this.texture&&e.deleteTexture(this.texture),this.fbo&&e.deleteFramebuffer(this.fbo),this.depthBuffer&&e.deleteRenderbuffer(this.depthBuffer),this.texture=null,this.fbo=null,this.depthBuffer=null}};function it(t){let e=t.createVertexArray(),n=t.createBuffer();return t.bindVertexArray(e),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{vao:e,draw(){t.bindVertexArray(e),t.drawArrays(t.TRIANGLE_STRIP,0,4)},dispose(){t.deleteBuffer(n),t.deleteVertexArray(e)}}}function Ti(t){let e=t.createVertexArray(),n=t.createBuffer();return t.bindVertexArray(e),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{vao:e,drawInstanced(a){t.bindVertexArray(e),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,a)},dispose(){t.deleteBuffer(n),t.deleteVertexArray(e)}}}var On=`#version 300 es
precision highp float;
precision highp int;
`,ae=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,ot=`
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
`,ze=`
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
`,Fi=`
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
`;var Ri=`
vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
`;var ki=`${ae}
${ot}
${ze}
${Fi}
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
`,Ci=`#version 300 es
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

${ot}
${ze}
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
`,Pi=`${ae}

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
`;function jr(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function zn(t,e,n=new Float32Array(16)){for(let a=0;a<4;a++){let i=e[a*4],o=e[a*4+1],r=e[a*4+2],s=e[a*4+3];n[a*4]=t[0]*i+t[4]*o+t[8]*r+t[12]*s,n[a*4+1]=t[1]*i+t[5]*o+t[9]*r+t[13]*s,n[a*4+2]=t[2]*i+t[6]*o+t[10]*r+t[14]*s,n[a*4+3]=t[3]*i+t[7]*o+t[11]*r+t[15]*s}return n}function Un(t,e,n,a,i=new Float32Array(16)){let o=1/Math.tan(t/2),r=1/(n-a);return i.fill(0),i[0]=o/e,i[5]=o,i[10]=(a+n)*r,i[11]=-1,i[14]=2*a*n*r,i}function Vn(t,e,n,a=new Float32Array(16)){let i=t[0]-e[0],o=t[1]-e[1],r=t[2]-e[2],s=Math.hypot(i,o,r)||1;i/=s,o/=s,r/=s;let c=n[1]*r-n[2]*o,l=n[2]*i-n[0]*r,u=n[0]*o-n[1]*i;s=Math.hypot(c,l,u)||1,c/=s,l/=s,u/=s;let d=o*u-r*l,m=r*c-i*u,p=i*l-o*c;return a[0]=c,a[1]=d,a[2]=i,a[3]=0,a[4]=l,a[5]=m,a[6]=o,a[7]=0,a[8]=u,a[9]=p,a[10]=r,a[11]=0,a[12]=-(c*t[0]+l*t[1]+u*t[2]),a[13]=-(d*t[0]+m*t[1]+p*t[2]),a[14]=-(i*t[0]+o*t[1]+r*t[2]),a[15]=1,a}function Li(t,e=new Float32Array(16)){let n=Math.cos(t),a=Math.sin(t);return e.set(jr()),e[0]=n,e[2]=-a,e[8]=a,e[10]=n,e}function Re(t){let e=t>>>0;return function(){e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function At(t,e){return Number.isFinite(Number(t))?Number(t):e}var Ae=class{constructor(){this.kickPos=0,this.kickVel=0,this.flowPhase=0}update(e,n,a,i,o=1){let r=a.effects?.[i]||{},s=At(r.kick,1),c=At(r.mid,1),l=a.kick||{};o>0&&n?.kickTrigger&&(this.kickVel+=At(n.kickStrength,1)*At(l.depth,.7)*s*6*o);let u=At(l.spring,18),d=At(l.damping,4.5);this.kickVel+=(-u*this.kickPos-d*this.kickVel)*e,this.kickPos+=this.kickVel*e,this.kickPos=Math.max(-1.2,Math.min(1.2,this.kickPos));let m=At(n?.midFlow,0)*c*o;return this.flowPhase+=e*(.18+m*At(a.midFlow?.waveSpeed,.8)*1.6),this}};var Pa=Math.PI*2,La={density:{type:"number",default:.9,min:.1,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.62,min:0,max:2,label:"Amplitud",group:"Movimiento"},complexity:{type:"number",default:.62,min:0,max:1,label:"Complejidad",group:"Forma"},turbulence:{type:"number",default:.55,min:0,max:1.5,label:"Turbulencia",group:"Movimiento"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.68,min:.2,max:4,label:"Glow",group:"Apariencia"},particleSize:{type:"number",default:1,min:.4,max:3,label:"Tama\xF1o",group:"Forma"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.98,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Hl=Object.freeze(["membrane","torus","ribbon","smoke","swarm","vortex"]),Kr=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function Yr(t,e,n=1){let a=e*e,i=new Float32Array(a*4),o=new Float32Array(a*4),r=new Float32Array(a*4),s=Re(n|0||1),c=t|0;for(let l=0;l<e;l++)for(let u=0;u<e;u++){let d=(l*e+u)*4,m=(u+.5+l*.61803398875)%e/e,p=(l+.5)/e*2-1,f=m*Pa,y=s(),v=s(),g=s(),x,h,b;if(c===1){let w=p*Math.PI,E=1.05+.1*Math.sin(f*3),S=.42,R=E+S*Math.cos(w+Math.sin(f*2)*.18);x=Math.cos(f)*R,h=S*Math.sin(w)+.08*Math.sin(f*4),b=Math.sin(f)*R}else if(c===2){let w=p*1.25,E=f+w,S=1.22+.16*Math.cos(p*Math.PI*2.2);x=Math.cos(E)*S,h=p*1.65+.16*Math.sin(f*2+p*2.4),b=Math.sin(E)*S}else if(c===3){let E=1.08+(Math.sin(f*3+p*5)*.24+Math.sin(f*7-p*2.2)*.12)+.2*Math.cos(p*Math.PI*1.4);x=Math.cos(f)*E+.16*Math.sin(p*8+f*2),h=p*1.75+.22*Math.sin(f*4+p*3),b=Math.sin(f)*E+.12*Math.cos(p*7-f*1.6)}else if(c===4){let w=Math.floor(m*3),E=f*3+p*.9+w*2.1,S=.92+.34*Math.cos(p*Math.PI*2)+w*.1;x=Math.cos(E)*S+.24*Math.sin(w*2.1+p*3),h=p*1.35+.34*Math.sin(m*Pa*5+w)+(w-1)*.35,b=Math.sin(E)*S+.24*Math.cos(w*1.7-p*2.4)}else if(c===5){let E=Math.floor(m*9),S=m*9-E,R=p*.5+.5,P=E*(Pa/9)+R*6.4+(S-.5)*.26,D=.22+R*1.32+(S-.5)*.08+Math.sin(R*12+E)*.025;x=Math.cos(P)*D,h=p*.045+Math.sin(P*2)*.018,b=Math.sin(P)*D}else{let w=Math.sin(f*3+p*2.2)*.2+Math.sin(f*5-p*1.7)*.07,E=1.28+.3*Math.cos(p*Math.PI*.92)+w;x=Math.cos(f)*E+.1*Math.sin(f*4+p*3),h=p*1.95+.2*Math.sin(f*2+p*3.4),b=Math.sin(f)*E}i[d]=x,i[d+1]=h,i[d+2]=b,i[d+3]=(m+p*.08+1)%1;let M=.035;r[d]=x+(s()-.5)*M,r[d+1]=h+(s()-.5)*M,r[d+2]=b+(s()-.5)*M,r[d+3]=s()*.7,o[d]=(y-.5)*.08,o[d+1]=(v-.5)*.08,o[d+2]=(g-.5)*.08,o[d+3]=y}return{home:i,pos:r,vel:o}}var mn=class extends ve{constructor(e,n={}){if(super(n),this.renderer=e,this.particleSize=e.quality.particleSize,this.particleCount=this.particleSize*this.particleSize,this.gl=e.gl,this.sceneFormat=pe(this.gl,"rgba16f")?"rgba16f":"rgba8",this.simFormat=pe(this.gl,"rgba32f")?"rgba32f":pe(this.gl,"rgba16f")?"rgba16f":null,this.programs=[],this.state=null,this.homeTexture=null,this.sceneTarget=null,this.sprite=null,this.fullscreen=null,this.viewProj=new Float32Array(16),this.eye=[0,0,4.8],this.lightPos=[2.2,1.8,2.4],this.lastAudio=null,this.motion=new Ae,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickImpulse:0},!this.simFormat)throw new Error("WebGL 2 sin soporte de render a texturas float (se requiere EXT_color_buffer_float)");this._initialize()}_initialize(){let e=this.gl;this.updateProgram=new te(e,`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,ki,"fluid:update"),this.renderProgram=new te(e,Ci,Pi,"fluid:render"),this.programs.push(this.updateProgram,this.renderProgram),this.sprite=Ti(e),this.fullscreen=it(e),this.sceneTarget=new ne(e,{width:this.renderer.width,height:this.renderer.height,format:this.sceneFormat,filter:"linear"}),this._createHomeAndState()}_createHomeAndState(){let e=this.gl,n=this.particleSize,a=Yr(this.params.variant|0,n,this.params.seed|0||1);this.homeTexture=this._createTexture(n,a.home);let i=this._createTexture(n,a.pos),o=this._createTexture(n,a.vel),r=this._createTexture(n,null),s=this._createTexture(n,null),c=e.createFramebuffer();this.state={fbo:c,posA:i,velA:o,posB:r,velB:s,read:"a"},e.bindFramebuffer(e.FRAMEBUFFER,c),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),e.bindFramebuffer(e.FRAMEBUFFER,null)}_createTexture(e,n){let a=this.gl,i=a.createTexture(),o=a.FLOAT;return a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(a.TEXTURE_2D,0,this.simFormat==="rgba32f"?a.RGBA32F:a.RGBA16F,e,e,0,a.RGBA,o,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),i}initialize(){}setParameters(e){let n=super.setParameters(e);return(n.includes("seed")||n.includes("variant"))&&this.state&&this._rebuildState(),n}_rebuildState(){this._destroyState(),this._createHomeAndState()}_destroyState(){let e=this.gl;this.state&&(e.deleteTexture(this.state.posA),e.deleteTexture(this.state.posB),e.deleteTexture(this.state.velA),e.deleteTexture(this.state.velB),e.deleteFramebuffer(this.state.fbo),this.state=null),this.homeTexture&&(e.deleteTexture(this.homeTexture),this.homeTexture=null)}update(e,n=Kr){super.update(e,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,o=Q(),r=o.effects?.fluidFields||{},s=this.motion.update(e,n,o,"fluidFields",i),c=(n.bassBody||0)*i*Number(r.body??1),l=(n.midFlow||0)*i*Number(r.mid??1),u=(n.highShimmer||0)*i*Number(r.high??1),d=(n.rms||0)*i,m=s.kickPos*Number(r.kick??1),p=n.kickTrigger?(n.kickStrength||1)*Number(r.kick??1):0;this.signals={body:c,mid:l,high:u,rms:d,kickPos:m,kickImpulse:p},this._stepSimulation(Math.min(.033,Math.max(0,e)),n);let f=this.time,y=this.renderer.pointer||{x:0,y:0},v=m*Number(o.kick?.cameraDolly??.03)*8,g=c*Number(o.bassBody?.scale??.05)*2;if((a.variant|0)===5){let M=3.2-v*.6-g*.3,w=f*.22+y.x*.3;this.eye=[Math.sin(w)*M*.2,3.4+Math.sin(f*.07)*.18+y.y*.4,Math.cos(w)*M*.2]}else{let M=4.9-v-g+Math.sin(f*.09)*.35,w=f*.11+s.flowPhase*.12+y.x*.22;this.eye=[Math.sin(w)*M,Math.sin(f*.07)*1.15+y.y*.9+m*.3,Math.cos(w)*M]}let x=(a.variant|0)===5?[0,0,-1]:[0,1,0],h=Vn(this.eye,[0,0,0],x),b=Un(55*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,40);zn(b,h,this.viewProj),this.lightPos=[Math.sin(f*.23)*2.6,1.7+Math.cos(f*.17)*.9,Math.cos(f*.23)*2.8]}_stepSimulation(e,n){let a=this.gl,i=this.state,o=this.params,r=this.signals,s=i.read==="a"?i.posA:i.posB,c=i.read==="a"?i.velA:i.velB,l=i.read==="a"?i.posB:i.posA,u=i.read==="a"?i.velB:i.velA;a.bindFramebuffer(a.FRAMEBUFFER,i.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,l,0),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT1,a.TEXTURE_2D,u,0),a.viewport(0,0,this.particleSize,this.particleSize),a.disable(a.BLEND),a.disable(a.DEPTH_TEST);let d=(o.variant|0)===5;this.updateProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uTime",this.time).set("uDt",e).set("uSpeed",o.speed*(d?.55:1)).set("uAmplitude",o.amplitude*(d?.22:1)).set("uComplexity",o.complexity).set("uTurbulence",o.turbulence*(d?.18:1)).set("uVortex",d?1:0).set("uAudioBass",r.body).set("uAudioMid",r.mid).set("uAudioHigh",r.high).set("uAudioRms",r.rms).set("uKick",r.kickPos).set("uKickImpulse",r.kickImpulse).set("uAudioAmount",1),this._bindTexture(s,0),this._bindTexture(c,1),this._bindTexture(this.homeTexture,2),this.fullscreen.draw(),a.bindFramebuffer(a.FRAMEBUFFER,null),i.read=i.read==="a"?"b":"a"}_bindTexture(e,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,e)}render(e){let n=this.gl,a=this.params,i=this.state,o=this.signals,r=i.read==="a"?i.posA:i.posB,s=i.read==="a"?i.velA:i.velB;this.sceneTarget.bind(),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ONE),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE);let c=Math.max(1,Math.floor(this.particleCount*a.density)),l=[this.sceneTarget.width,this.sceneTarget.height];this.renderProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uViewProj",this.viewProj).set("uResolution",l).set("uTime",this.time).set("uPointSize",a.particleSize*((a.variant|0)===5?.5:1.95)).set("uOpacity",(a.variant|0)===5?.6:.62).set("uGlow",a.glow*((a.variant|0)===5?1.4:1)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uStretch",e.quality.trailLength*((a.variant|0)===5?.25:1)).set("uLightPos",this.lightPos).set("uLightPower",1.35+o.rms*.8).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uVortex",(a.variant|0)===5?1:0).set("uAudioAmount",1),this._bindTexture(r,0),this._bindTexture(s,1),this._bindTexture(this.homeTexture,2),this.sprite.drawInstanced(c),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null)}setAudioFeatures(e){this.lastAudio=e}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.3,bloomKnee:.26,exposure:e.exposure,vignette:.55,grain:.028,aberration:.014,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){for(let e of this.programs)e.dispose();this.programs=[],this.sprite&&this.sprite.dispose(),this.fullscreen&&this.fullscreen.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this._destroyState(),this.sprite=null,this.fullscreen=null,this.sceneTarget=null}};xe(mn,"schema",La);var Gn=class{constructor(e,n){this.gl=e,this.vao=e.createVertexArray(),this.buffers=[],this.vertexCount=n.positions.length/3,this.indexCount=n.indices.length,e.bindVertexArray(this.vao),this.positionBuffer=this._buffer(e.ARRAY_BUFFER,n.positions,3),this.normalBuffer=this._buffer(e.ARRAY_BUFFER,n.normals,3,1),this.uvBuffer=this._buffer(e.ARRAY_BUFFER,n.uvs,2,2),this.indexBuffer=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n.indices,e.STATIC_DRAW),this.buffers.push(this.indexBuffer),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)}_buffer(e,n,a,i=0){let o=this.gl,r=o.createBuffer();return o.bindBuffer(e,r),o.bufferData(e,n,o.STATIC_DRAW),o.enableVertexAttribArray(i),o.vertexAttribPointer(i,a,o.FLOAT,!1,0,0),this.buffers.push(r),r}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawElements(e.TRIANGLES,this.indexCount,e.UNSIGNED_INT,0),e.bindVertexArray(null)}dispose(){let e=this.gl;for(let n of this.buffers)e.deleteBuffer(n);this.buffers=[],e.deleteVertexArray(this.vao),this.vao=null}};var Bi=`#version 300 es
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

${ze}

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
`,_i=`${ae}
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

${ze}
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
`;var Qe=Math.PI*2;function Ba(t,e,n){let a=Math.max(24,t.segmentsU??240),i=Math.max(8,t.segmentsV??56),o=t.twist??0,r=t.seed??1,c=Re(r)()*Qe,l=a*i,u=new Float32Array(l*3),d=new Float32Array(l*3),m=new Float32Array(l*2),p=new Uint32Array(a*i*6),f=.001,y=[0,1,0];for(let g=0;g<i;g++){let x=g/i,h=x*Qe;for(let b=0;b<a;b++){let M=b/a,w=(g*a+b)*3,E=(g*a+b)*2,S=e(M),R=e(M+f),P=R[0]-S[0],D=R[1]-S[1],z=R[2]-S[2],W=Math.hypot(P,D,z)||1;P/=W,D/=W,z/=W;let H=D*y[2]-z*y[1],N=z*y[0]-P*y[2],B=P*y[1]-D*y[0],L=Math.hypot(H,N,B);L<1e-4&&(H=D*0-z*1,N=z*1-P*0,B=P*0-D*1,L=Math.hypot(H,N,B)||1),H/=L,N/=L,B/=L;let V=D*B-z*N,Y=z*H-P*B,re=P*N-D*H,se=h+o*M*Qe,ie=Math.cos(se),ee=Math.sin(se),me=n(M,h,c),de=H*ie+V*ee,fe=N*ie+Y*ee,st=B*ie+re*ee;u[w]=S[0]+de*me,u[w+1]=S[1]+fe*me,u[w+2]=S[2]+st*me,d[w]=de,d[w+1]=fe,d[w+2]=st,m[E]=M,m[E+1]=x}}let v=0;for(let g=0;g<i;g++){let x=(g+1)%i;for(let h=0;h<a;h++){let b=(h+1)%a,M=g*a+h,w=g*a+b,E=x*a+h,S=x*a+b;p[v++]=M,p[v++]=E,p[v++]=w,p[v++]=w,p[v++]=E,p[v++]=S}}return{positions:u,normals:d,uvs:m,indices:p}}function Xr(t){let e=Math.max(24,t.segmentsU??240),n=Math.max(12,t.segmentsV??56),a=t.scale??.95,i=t.seed??1,o=Re(i)()*Qe,r=e*n,s=new Float32Array(r*3),c=new Float32Array(r*3),l=new Float32Array(r*2),u=new Uint32Array(e*(n-1)*6);for(let m=0;m<n;m++){let p=m/(n-1),f=p*Math.PI,y=Math.sin(f),v=Math.cos(f);for(let g=0;g<e;g++){let x=g/e,h=x*Qe,b=1+.16*Math.sin(h*3+o)*Math.sin(f*2)+.1*Math.sin(h*5-f*3+o*.7)+.06*Math.sin(h*8+f*4),M=a*.9*b,w=(m*e+g)*3,E=(m*e+g)*2,S=y*Math.cos(h),R=v,P=y*Math.sin(h);s[w]=S*M,s[w+1]=R*M,s[w+2]=P*M,c[w]=S,c[w+1]=R,c[w+2]=P,l[E]=x,l[E+1]=p}}let d=0;for(let m=0;m<n-1;m++)for(let p=0;p<e;p++){let f=(p+1)%e,y=m*e+p,v=m*e+f,g=(m+1)*e+p,x=(m+1)*e+f;u[d++]=y,u[d++]=g,u[d++]=v,u[d++]=v,u[d++]=g,u[d++]=x}return{positions:s,normals:c,uvs:l,indices:u}}function Ii(t={}){let e=t.variant|0,n=t.scale??.95,a=t.tube??.24;return e===1?Xr(t):e===2?Ba(t,i=>{let o=i*Qe;return[(Math.sin(2*o)+.8*Math.sin(5*o))*n*.72,(Math.cos(3*o)+.5*Math.cos(7*o))*n*.72,Math.sin(4*o)*n*.9]},(i,o,r)=>{let s=i*Qe;return a*1.15*(1+.3*Math.sin(s*9+r)+.18*Math.sin(s*17-o*3))}):e===3?Ba(t,i=>{let o=i*Qe;return[Math.sin(o)*n*1.1,(Math.cos(o)*.45+.25*Math.sin(4*o))*n,Math.cos(2*o)*n*.9]},(i,o,r)=>{let s=i*Qe,c=.5+.5*Math.sin(s*24+r);return a*(.72+.42*c+.12*Math.sin(o*4+r))}):Ba(t,i=>{let o=i*Qe;return[(Math.sin(o)+2*Math.sin(2*o))*n,(Math.cos(o)-2*Math.cos(2*o))*n,-Math.sin(3*o)*n]},(i,o,r)=>{let s=i*Qe;return a*(1+.22*Math.sin(s*3+o*2+r)+.1*Math.sin(s*5-o*3+r*.7))})}var _a={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.26,min:0,max:.9,label:"Deformaci\xF3n",group:"Forma"},frequency:{type:"number",default:1.35,min:.3,max:4,label:"Frecuencia",group:"Forma"},twist:{type:"number",default:0,min:0,max:1,label:"Torsi\xF3n",group:"Forma"},hue:{type:"number",default:.53,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.95,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},opacity:{type:"number",default:.85,min:.05,max:1,label:"Opacidad",group:"Apariencia"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:3,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Hn=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,bassBody:0,midFlow:0,highShimmer:0,kick:0,kickTrigger:!1,kickStrength:0}),Ni={lite:{u:170,v:42},high:{u:260,v:60},ultra:{u:360,v:84}},dn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl,this.sceneFormat=pe(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new ne(this.gl,{width:e.width,height:e.height,format:this.sceneFormat}),this.program=new te(this.gl,Bi,_i,"organic:render"),this.mesh=null,this.model=new Float32Array(16),this.viewProj=new Float32Array(16),this.eye=[0,1.5,7],this.lastAudio=Hn,this.motion=new Ae,this._buildMesh()}_buildMesh(){let e=Ni[this.renderer.quality.name]||Ni.high,n=Ii({segmentsU:e.u,segmentsV:e.v,tube:.26,scale:.95,twist:this.params.twist,seed:this.params.seed|0,variant:this.params.variant|0});this.mesh&&this.mesh.dispose(),this.mesh=new Gn(this.gl,n),this.vertexCount=this.mesh.vertexCount,this.triangleCount=this.mesh.indexCount/3}setParameters(e){let n=super.setParameters(e);return this.mesh&&(n.includes("seed")||n.includes("twist")||n.includes("variant"))&&this._buildMesh(),n}setAudioFeatures(e){this.lastAudio=e||Hn}update(e,n=Hn){super.update(e,n),this.lastAudio=n;let a=this.params,i=this.time,o=Q(),r=a.audio>0&&n.enabled?a.audio:0,s=o.effects?.organicStructures||{},c=(n.bassBody||0)*r*Number(s.body??1),l=this.motion.update(e,n,o,"organicStructures",r),u=l.kickPos*Number(s.kick??1),d=this.renderer.pointer||{x:0,y:0},m=u*Number(o.kick?.cameraDolly??.03)*8,p=c*Number(o.bassBody?.scale??.05)*2,f=7.1+Math.sin(i*.085)*.45-m-p,y=i*.09*a.speed+l.flowPhase*.12+d.x*.2;this.eye=[Math.sin(y)*f,1.35+Math.sin(i*.07)*1.1-d.y*.8,Math.cos(y)*f];let v=Vn(this.eye,[0,0,0],[0,1,0]),g=Un(52*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,60);zn(g,v,this.viewProj);let x=i*.055*a.speed+l.flowPhase*.1+(a.seed|0)*.01;Li(x,this.model)}render(){let e=this.gl,n=this.params,a=this.lastAudio||Hn,i=n.audio>0&&a.enabled?n.audio:0,o=Q(),r=o.effects?.organicStructures||{},s=this.motion,c=(a.bassBody||0)*i*Number(r.body??1),l=(a.midFlow||0)*i*Number(r.mid??1),u=s.kickPos*Number(r.kick??1);this.sceneTarget.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.SRC_ALPHA,e.ONE),this.program.use().set("uViewProj",this.viewProj).set("uModel",this.model).set("uTime",this.time).set("uAmplitude",n.amplitude).set("uFrequency",n.frequency).set("uSeed",(n.seed|0)%997).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uOpacity",n.opacity).set("uCamPos",this.eye).set("uKick",u*i).set("uBody",c).set("uMidFlow",l).set("uHighShimmer",(a.highShimmer||0)*i*Number(r.high??1)*Number(o.highShimmer?.porosity??1)).set("uFlowPhase",s.flowPhase).set("uWaveAmp",Number(o.midFlow?.waveAmp??.12)).set("uTwist",Number(o.midFlow?.twist??.22)*Math.sin(s.flowPhase*.35)).set("uMicroDisplace",Number(o.highShimmer?.microDisplace??.012)).set("uScale",1+u*i*.12+c*Number(o.bassBody?.scale??.05)),this.mesh.draw(),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.3,bloomKnee:.24,exposure:e.exposure,vignette:.5,grain:.022,aberration:.012,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.mesh&&this.mesh.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.mesh=null,this.sceneTarget=null}};xe(dn,"schema",_a);var Pe=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Di=`${ae}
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
`,Oi=`${ae}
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
`,zi=`${ae}
${ot}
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
`,Ui=`${ae}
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
`,Vi=`${ae}
in vec2 vUv;
uniform sampler2D uSource;
out vec4 outColor;
void main() {
  outColor = texture(uSource, vUv);
}
`,Gi=`${ae}
${ot}
${Ri}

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
`;var Hi=Pe,qi=`${ae}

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
`;var Da={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},power:{type:"number",default:7.6,min:3,max:12,label:"Potencia",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.5,label:"Warp",group:"Forma"},detail:{type:"number",default:.55,min:0,max:1,label:"Detalle",group:"Forma"},hue:{type:"number",default:.58,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.85,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.58,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.88,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:5,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Ia=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function Na(t){let e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]}function $i(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}var fn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl,this.sceneFormat=pe(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new ne(this.gl,{width:e.width,height:e.height,format:this.sceneFormat}),this.quad=it(this.gl),this.program=new te(this.gl,Hi,qi,"math:raymarch"),this.lastAudio=Ia,this.motion=new Ae,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this.camera={pos:[0,0,3.4],right:[1,0,0],up:[0,1,0],forward:[0,0,-1]}}setAudioFeatures(e){this.lastAudio=e||Ia}update(e,n=Ia){super.update(e,n),this.lastAudio=n;let a=this.params,i=this.time,o=this.renderer.pointer||{x:0,y:0},r=a.audio>0&&n.enabled?a.audio:0,s=Q(),c=s.effects?.mathematicalForms||{},l=this.motion.update(e,n,s,"mathematicalForms",r),u=(n.bassBody||0)*r*Number(c.body??1),d=(n.midFlow||0)*r*Number(c.mid??1),m=(n.highShimmer||0)*r*Number(c.high??1),p=(n.rms||0)*r,f=l.kickPos*Number(c.kick??1);this.signals={body:u,mid:d,high:m,rms:p,kickPos:f,kickFlash:n.kickFlash||0};let v=3.35-f*Number(s.kick?.cameraDolly??.03)*8-u*.5+Math.sin(i*.1)*.16,g=i*.12*a.speed+l.flowPhase*.16+o.x*.25+(a.seed|0)*.013,x=Math.sin(i*.09)*1.6+o.y*.9+d*.4,h=[Math.cos(g)*v,x,Math.sin(g)*v],b=Na([-h[0],-h[1]*.55,-h[2]]),M=Na($i(b,[0,1,0])),w=Na($i(M,b)),E=d*.42+(n.kickFlash||0)*.12,S=Math.cos(E),R=Math.sin(E),P=[M[0]*S+w[0]*R,M[1]*S+w[1]*R,M[2]*S+w[2]*R],D=[w[0]*S-M[0]*R,w[1]*S-M[1]*R,w[2]*S-M[2]*R];this.camera={pos:h,right:P,up:D,forward:b}}getDetail(){let n=this.renderer.quality.name==="lite"?-16:0,a=Math.round(56+this.params.detail*64)+n,i=4+Math.round(this.params.detail*2);return{steps:Math.max(32,Math.min(120,a)),iterations:Math.max(3,Math.min(6,i))}}render(){let e=this.gl,n=this.params,a=this.signals,i=this.getDetail();this.sceneTarget.bind(),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let o=this.camera;this.program.use().set("uResolution",[this.sceneTarget.width,this.sceneTarget.height]).set("uTime",this.time).set("uSpeed",n.speed).set("uPower",n.power).set("uWarp",n.warp).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3*.01).set("uVariant",n.variant|0).set("uSteps",i.steps).set("uIterations",i.iterations).set("uCamPos",o.pos).set("uCamRight",o.right).set("uCamUp",o.up).set("uCamForward",o.forward).set("uTanHalfFov",Math.tan(48*Math.PI/360)).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.42,bloomKnee:.25,exposure:e.exposure,vignette:.55,grain:.02,aberration:.016,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};xe(fn,"schema",Da);var Wi=Pe,ji=`${ae}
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

${ot}
${ze}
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
`;var za={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},decay:{type:"number",default:.93,min:.7,max:.998,label:"Persistencia",group:"Forma"},zoom:{type:"number",default:.55,min:0,max:1,label:"Zoom",group:"Forma"},rotation:{type:"number",default:.45,min:-1,max:1,label:"Rotaci\xF3n",group:"Forma"},warp:{type:"number",default:.55,min:0,max:1.5,label:"Distorsi\xF3n",group:"Forma"},density:{type:"number",default:.3,min:.05,max:1.5,label:"Densidad",group:"Forma"},hue:{type:"number",default:.62,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.85,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.7,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:9,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Oa=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),hn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=pe(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.targets=[new ne(this.gl,{width:e.width,height:e.height,format:a}),new ne(this.gl,{width:e.width,height:e.height,format:a})],this.index=0,this.quad=it(this.gl),this.program=new te(this.gl,Wi,ji,"temporal:feedback"),this.lastAudio=Oa,this.motion=new Ae,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this._clearTargets()}_clearTargets(){let e=this.gl;for(let n of this.targets)n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null)}setAudioFeatures(e){this.lastAudio=e||Oa}update(e,n=Oa){super.update(e,n),this.lastAudio=n,this.dt=e;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,o=Q(),r=o.effects?.temporalVeil||{},s=this.motion.update(e,n,o,"temporalVeil",i);this.signals={body:(n.bassBody||0)*i*Number(r.body??1),mid:(n.midFlow||0)*i*Number(r.mid??1),high:(n.highShimmer||0)*i*Number(r.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(r.kick??1),kickFlash:(n.kickFlash||0)*Number(r.kick??1)}}render(){let e=this.gl,n=this.params,a=this.signals,i=this.targets[this.index],o=this.targets[1-this.index];o.bind(),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uPrev",0).set("uResolution",[o.width,o.height]).set("uTime",this.time).set("uDt",Math.min(.05,this.dt||1/60)).set("uDecay",n.decay).set("uZoom",n.zoom*n.speed*(1+a.body*.7+a.kickPos*.5)).set("uRotation",n.rotation*n.speed*(1+a.mid*.7+a.kickFlash*.2)).set("uWarp",n.warp).set("uDensity",n.density*(1+a.body*.4+a.kickPos*.3)).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3).set("uVariant",n.variant|0).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i.texture),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null),this.index=1-this.index}getSceneTarget(){return this.targets[this.index]}getPostParams(){let e=this.params,n=(e.variant|0)===4;return{bloomStrength:e.bloom,bloomThreshold:n?.72:.34,bloomKnee:n?.18:.24,exposure:e.exposure,vignette:n?.5:.62,grain:n?.055:.018,aberration:n?.02:.008,time:this.time}}onResize(e,n){for(let a of this.targets)a.resize(e,n);this._clearTargets()}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose();for(let e of this.targets)e.dispose();this.program=null,this.quad=null,this.targets=[]}};xe(hn,"schema",za);var Ki=`${On}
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
`,Yi=`${ae}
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
`;var Xi=Object.freeze(["flower","geometry","mandala"]),rt=Math.PI*2;function Qi(t){return Math.max(36,Math.min(220,Math.round(t*240)))}function Qr(){let t=[],e=[];return{line(n,a,i,o,r=.5){t.push(n,a,i,o),e.push(r)},circle(n,a,i,o=.5,r=Qi(i)){let s=Math.max(3,r|0);for(let c=0;c<s;c++){let l=c/s*rt,u=(c+1)/s*rt;this.line(n+Math.cos(l)*i,a+Math.sin(l)*i,n+Math.cos(u)*i,a+Math.sin(u)*i,o)}},polygon(n,a,i,o,r,s=.5){let c=Math.max(3,o|0),l=[];for(let u=0;u<c;u++){let d=u/c*rt+r;l.push([n+Math.cos(d)*i,a+Math.sin(d)*i])}for(let u=0;u<l.length;u++){let d=l[u],m=l[(u+1)%l.length];this.line(d[0],d[1],m[0],m[1],s)}return l},result(){let n=e.length,a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=n<=1?0:i/(n-1);return{positions:new Float32Array(t),params:new Float32Array(e),orders:a,count:t.length/2,lineCount:n}}}}function Zr(t,{layers:e,points:n,radius:a,phase:i}){t.circle(0,0,a,.12,192);for(let o=0;o<e;o++){let r=a*(.3+o*.16),s=i*.12+o*.11;for(let c=0;c<n;c++){let l=s+c/n*rt;t.circle(Math.cos(l)*r,Math.sin(l)*r,r,.24+o*.035,Qi(r))}}for(let o=0;o<n;o++){let r=i+o/n*rt;t.line(0,0,Math.cos(r)*a,Math.sin(r)*a,.72)}for(let o=0;o<n;o++){let r=i+o/n*rt;t.circle(Math.cos(r)*a,Math.sin(r)*a,a*.075,.82,36)}}function Jr(t,{layers:e,points:n,radius:a,phase:i}){let o=Math.max(3,n),r=Math.max(3,Math.min(6,e+1)),s=[];for(let u=0;u<r;u++){let d=a*(.16+u/(r-1)*.84),m=i+u*(rt/o)*.18;s.push(t.polygon(0,0,d,o,m,.15+u*.03))}s.forEach((u,d)=>{for(let m=0;m<u.length;m++)for(let p=m+1;p<u.length;p++)(d===s.length-1||(p-m)%2===1)&&t.line(u[m][0],u[m][1],u[p][0],u[p][1],.48+d*.045)});for(let u=1;u<s.length;u++){let d=s[u-1],m=s[u];for(let p=0;p<d.length;p++){let f=d[p];for(let y of[-1,0,1]){let v=m[(p+y+m.length)%m.length];t.line(f[0],f[1],v[0],v[1],.58+u*.04)}}}let c=s[s.length-1]||[],l=Math.max(2,Math.floor(o/2));for(let u=0;u<c.length;u++){let d=c[u],m=c[(u+l)%c.length];t.line(0,0,d[0],d[1],.7),t.line(d[0],d[1],m[0],m[1],.62)}t.circle(0,0,a*1.015,.1,192)}function es(t,{layers:e,points:n,radius:a,phase:i}){let o=Math.max(4,n),r=[];for(let c=0;c<e;c++){let l=a*(.24+c*.17),u=i+c*(rt/o)*.34;r.push(t.polygon(0,0,l,o,u,.14+c*.03))}for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],d=Math.min(l.length,u.length);for(let m=0;m<d;m++)t.line(l[m][0],l[m][1],u[m][0],u[m][1],.52+c*.04)}let s=r[r.length-1]||[];for(let c=0;c<s.length;c++)t.line(0,0,s[c][0],s[c][1],.68);for(let c=0;c<s.length;c++){let l=i+c/o*rt+(o%2?0:Math.PI/o);t.circle(Math.cos(l)*a,Math.sin(l)*a,a*.09,.82,40)}t.circle(0,0,a,.1,160)}function Zi(t={}){let e=Math.max(0,Math.min(Xi.length-1,t.pattern|0)),n=Math.max(1,Math.min(6,t.layers|0||3)),a=Math.max(4,Math.min(32,t.points|0||12)),i=Math.max(.2,Number(t.radius)||1),r=((t.seed|0||1)>>>0)%1e3/1e3*rt,s=Qr();return e===0?Zr(s,{layers:n,points:a,radius:i,phase:r}):e===1?Jr(s,{layers:n,points:a,radius:i,phase:r}):es(s,{layers:n,points:a,radius:i,phase:r}),s.result()}var Ua={pattern:{type:"int",default:1,min:0,max:2,label:"Patr\xF3n (flor \xB7 ret\xEDcula \xB7 m\xE1ndala)",group:"Forma"},layers:{type:"int",default:4,min:1,max:6,label:"Capas",group:"Forma"},points:{type:"int",default:6,min:4,max:32,label:"Puntos",group:"Forma"},density:{type:"number",default:.92,min:.2,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},complexity:{type:"number",default:.55,min:0,max:1,label:"Complejidad",group:"Movimiento"},lineWidth:{type:"number",default:1.45,min:.4,max:3,label:"Grosor",group:"Apariencia"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.55,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.25,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.92,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:5,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}};var ts=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),pn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=pe(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new ne(this.gl,{width:e.width,height:e.height,format:a}),this.program=new te(this.gl,Ki,Yi,"lineLattice:render"),this.motion=new Ae,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0},this.rotation=0,this.layerTwist=0,this.reveal=0,this.lineCount=0,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this._buildGeometry(),this.ready=!0}_buildGeometry(){let e=this.gl,n=this.params,a=Zi({pattern:n.pattern,layers:n.layers,points:n.points,seed:n.seed});this.lineCount=a.lineCount;let i=new Float32Array(a.lineCount*6);for(let r=0;r<a.lineCount;r++){let s=r*6;i[s]=a.positions[r*4],i[s+1]=a.positions[r*4+1],i[s+2]=a.positions[r*4+2],i[s+3]=a.positions[r*4+3],i[s+4]=a.params[r],i[s+5]=a.orders[r]}this.vao||(this.vao=e.createVertexArray()),e.bindVertexArray(this.vao),this.cornerBuffer||(this.cornerBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.vertexAttribDivisor(0,0),this.instanceBuffer||(this.instanceBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuffer),e.bufferData(e.ARRAY_BUFFER,i,e.DYNAMIC_DRAW);let o=24;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,o,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,o,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,o,16),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,1,e.FLOAT,!1,o,20),e.vertexAttribDivisor(4,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}setParameters(e){let n=super.setParameters(e);return this.ready&&(n.includes("pattern")||n.includes("layers")||n.includes("points")||n.includes("seed"))&&this._buildGeometry(),n}setAudioFeatures(e){this.lastAudio=e}update(e,n=ts){super.update(e,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,o=Q(),r=o.effects?.lineLattice||{},s=this.motion.update(e,n,o,"lineLattice",i);this.signals={body:(n.bassBody||0)*i*Number(r.body??1),mid:(n.midFlow||0)*i*Number(r.mid??1),high:(n.highShimmer||0)*i*Number(r.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(r.kick??1)};let c=this.signals;this.rotation=this.time*.045*a.speed+c.mid*.28+c.kickPos*.035,this.layerTwist=Math.sin(this.time*.11)*.035*(.35+a.complexity)+c.mid*.09*(.4+a.complexity),this.reveal=Math.min(1,this.time/1.4)}render(){let e=this.gl,n=this.sceneTarget,a=this.params,i=this.signals,o=[n.width,n.height];n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let r=Math.max(1,this.lineCount),s=.96+i.body*.06+i.kickPos*.035,c=a.lineWidth*(1+i.high*.18);this.program.use().set("uResolution",o).set("uAspect",n.width/Math.max(1,n.height)).set("uTime",this.time).set("uRotation",this.rotation).set("uScale",s).set("uLineWidth",c).set("uLayerTwist",this.layerTwist).set("uReveal",this.reveal).set("uDensity",a.density).set("uIntensity",a.glow*(.9+i.rms*.55+i.kickPos*.25)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uAudioAmount",1),e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r),e.bindVertexArray(null),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.52,bloomKnee:.24,exposure:e.exposure,vignette:.6,grain:.02,aberration:.008,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){let e=this.gl;this.program&&this.program.dispose(),this.vao&&e.deleteVertexArray(this.vao),this.cornerBuffer&&e.deleteBuffer(this.cornerBuffer),this.instanceBuffer&&e.deleteBuffer(this.instanceBuffer),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this.sceneTarget=null}};xe(pn,"schema",Ua);var Ji=`${On}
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

${ze}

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
`,eo=`${ae}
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
`;var ns=Math.PI*2;function Zt(t,e,n){return Math.min(n,Math.max(e,t))}function to(t={}){let e=Zt(t.branches|0||5,2,10),n=Zt(t.depth|0||7,2,10),a=Zt(Number(t.spread)||.75,.1,2),i=Zt(Number(t.complexity)||.65,0,1),o=t.seed|0||1,r=Re(o),s=[],c=[],l=[],u=0;function d(v,g,x,h,b,M){s.push(v,g,x,h),c.push(Zt(b,0,1)),l.push(Zt(M,0,1));let w=Math.hypot(v,g),E=Math.hypot(x,h);w>u&&(u=w),E>u&&(u=E)}function m(v,g,x,h,b){let w=v,E=g,S=x,R=(.25+i*.9)*a,P=.35+i*.35;for(let D=0;D<5;D++){let z=h/5;S+=(r()-.5)*R;let W=w+Math.cos(S)*z,H=E+Math.sin(S)*z,N=1-b/n;if(d(w,E,W,H,N,N+(r()-.5)*.05),w=W,E=H,b>2&&r()<P){let B=S+(r()<.5?-1:1)*(.45+r()*.9);m(w,E,B,h*(.42+r()*.22),b-2)}}b<=0||m(w,E,S+(r()-.5)*.5,h*(.76+r()*.08),b-1)}let p=.004;for(let v=0;v<e;v++){let g=(v+.5)/e*ns+(r()-.5)*.95,x=.36*(.8+r()*.45);m(Math.cos(g)*p,Math.sin(g)*p,g,x,n)}let f=.94/Math.max(1e-4,u);for(let v=0;v<s.length;v++)s[v]*=f;let y=c.length;return{positions:new Float32Array(s),params:new Float32Array(c),orders:new Float32Array(l),count:s.length/2,lineCount:y,radius:u*f}}var Va={branches:{type:"int",default:6,min:2,max:8,label:"Ramas",group:"Forma"},depth:{type:"int",default:7,min:2,max:8,label:"Profundidad",group:"Forma"},spread:{type:"number",default:.8,min:.1,max:2,label:"Apertura",group:"Forma"},complexity:{type:"number",default:.7,min:0,max:1,label:"Complejidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},lineWidth:{type:"number",default:1,min:.5,max:3,label:"Grosor",group:"Apariencia"},hue:{type:"number",default:.72,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.65,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.2,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:4,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},as=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),gn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=pe(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new ne(this.gl,{width:e.width,height:e.height,format:a}),this.program=new te(this.gl,Ji,eo,"lightning:render"),this.motion=new Ae,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0},this.rotation=0,this.crackle=.005,this.reveal=0,this.lineCount=0,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this._buildGeometry(),this.ready=!0}_buildGeometry(){let e=this.gl,n=this.params,a=to({branches:n.branches,depth:n.depth,spread:n.spread,complexity:n.complexity,seed:n.seed});this.lineCount=a.lineCount;let i=new Float32Array(a.lineCount*6);for(let r=0;r<a.lineCount;r++){let s=r*6;i[s]=a.positions[r*4],i[s+1]=a.positions[r*4+1],i[s+2]=a.positions[r*4+2],i[s+3]=a.positions[r*4+3],i[s+4]=a.params[r],i[s+5]=a.orders[r]}this.vao||(this.vao=e.createVertexArray()),e.bindVertexArray(this.vao),this.cornerBuffer||(this.cornerBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.vertexAttribDivisor(0,0),this.instanceBuffer||(this.instanceBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuffer),e.bufferData(e.ARRAY_BUFFER,i,e.DYNAMIC_DRAW);let o=24;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,o,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,o,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,o,16),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,1,e.FLOAT,!1,o,20),e.vertexAttribDivisor(4,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}setParameters(e){let n=super.setParameters(e);return this.ready&&(n.includes("branches")||n.includes("depth")||n.includes("spread")||n.includes("complexity")||n.includes("seed"))&&this._buildGeometry(),n}setAudioFeatures(e){this.lastAudio=e}update(e,n=as){super.update(e,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,o=Q(),r=o.effects?.lightning||{},s=this.motion.update(e,n,o,"lightning",i);this.signals={body:(n.bassBody||0)*i*Number(r.body??1),mid:(n.midFlow||0)*i*Number(r.mid??1),high:(n.highShimmer||0)*i*Number(r.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(r.kick??1)};let c=this.signals;this.rotation=Math.sin(this.time*.08*a.speed)*.055+c.mid*.03,this.crackle=.004+c.high*.012+c.kickPos*.012,this.reveal=Math.min(1,this.time/.9)}render(){let e=this.gl,n=this.sceneTarget,a=this.params,i=this.signals,o=[n.width,n.height];n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.MAX),e.blendFunc(e.ONE,e.ONE),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let r=1.08+i.body*.035+i.kickPos*.025,s=a.lineWidth*(1+i.high*.2);this.program.use().set("uResolution",o).set("uTime",this.time).set("uRotation",this.rotation).set("uScale",r).set("uLineWidth",s).set("uCrackle",this.crackle).set("uReveal",this.reveal).set("uIntensity",a.glow*(.95+i.rms*.5+i.kickPos*.3)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uAudioAmount",1),e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,Math.max(1,this.lineCount)),e.bindVertexArray(null),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.78,bloomKnee:.22,exposure:e.exposure,vignette:.62,grain:.02,aberration:.008,feedbackCap:.1,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){let e=this.gl;this.program&&this.program.dispose(),this.vao&&e.deleteVertexArray(this.vao),this.cornerBuffer&&e.deleteBuffer(this.cornerBuffer),this.instanceBuffer&&e.deleteBuffer(this.instanceBuffer),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this.sceneTarget=null}};xe(gn,"schema",Va);var no=Pe,ao=`${ae}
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

${ot}
${ze}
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
`;var Ga={scale:{type:"number",default:6.5,min:2,max:12,label:"Escala",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.2,label:"Distorsi\xF3n",group:"Forma"},filament:{type:"number",default:.65,min:0,max:1,label:"Filamentos",group:"Forma"},speed:{type:"number",default:.8,min:.1,max:3,label:"Velocidad",group:"Movimiento"},hue:{type:"number",default:.6,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.8,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.2,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:4,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},is=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),vn=class extends ve{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=pe(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new ne(this.gl,{width:e.width,height:e.height,format:a}),this.quad=it(this.gl),this.program=new te(this.gl,no,ao,"bioweb:render"),this.motion=new Ae,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0}}setAudioFeatures(e){this.lastAudio=e}update(e,n=is){super.update(e,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,o=Q(),r=o.effects?.bioweb||{},s=this.motion.update(e,n,o,"bioweb",i);this.signals={body:(n.bassBody||0)*i*Number(r.body??1),mid:(n.midFlow||0)*i*Number(r.mid??1),high:(n.highShimmer||0)*i*Number(r.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(r.kick??1)}}render(){let e=this.gl,n=this.sceneTarget,a=this.params,i=this.signals;n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uResolution",[n.width,n.height]).set("uTime",this.time).set("uScale",a.scale*(1+i.body*.05)).set("uWarp",a.warp*(1+i.mid*.3)).set("uFilament",a.filament).set("uSpeed",a.speed).set("uHue",a.hue).set("uSaturation",a.saturation).set("uGlow",a.glow).set("uSeed",(a.seed|0)%997).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.42,bloomKnee:.24,exposure:e.exposure,vignette:.56,grain:.025,aberration:.01,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};xe(vn,"schema",Ga);function os(t,e,n,a){t.fillStyle="#04060a",t.fillRect(0,0,e,n);let i=e/2,o=n/2,r=Math.min(e,n)*.33,s=t.createRadialGradient(i,o,r*.1,i,o,r*1.7);s.addColorStop(0,"rgba(90, 190, 255, 0.30)"),s.addColorStop(1,"rgba(10, 20, 40, 0)"),t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="lighter";let c=56;for(let l=0;l<c;l++){let d=l/c*Math.PI*2,m=Math.sin(d*3+a*1.4)*.18+Math.sin(d*5-a)*.06,p=r*(.85+m),f=i+Math.cos(d)*p,y=o+Math.sin(d)*p*.8+Math.sin(d*2+a*1.1)*r*.18,v=190+Math.sin(d+a)*26,g=1.4+(Math.sin(d*4+a*2)*.5+.5)*2.2;t.fillStyle=`hsla(${v}, 90%, 68%, 0.55)`,t.beginPath(),t.arc(f,y,g,0,Math.PI*2),t.fill()}t.globalCompositeOperation="source-over"}function rs(t,e,n,a){t.fillStyle="#04060a",t.fillRect(0,0,e,n);let i=e/2,o=n/2,r=Math.min(e,n)*.115;t.globalCompositeOperation="lighter";for(let s=0;s<3;s++){t.beginPath();for(let c=0;c<=180;c++){let l=c/180*Math.PI*2,u=1+Math.sin(l*6+a*1.3+s)*.08,d=i+(Math.sin(l)+2*Math.sin(2*l))*r*.62*u,m=o+(Math.cos(l)-2*Math.cos(2*l))*r*.62*u;c===0?t.moveTo(d,m):t.lineTo(d,m)}t.strokeStyle=`hsla(${205+s*18}, 85%, ${60+s*8}%, ${.5-s*.12})`,t.lineWidth=1.2+s*.8,t.stroke()}t.globalCompositeOperation="source-over"}function ss(t,e,n,a){t.fillStyle="#05040a",t.fillRect(0,0,e,n);let i=e/2,o=n/2,r=Math.min(e,n)*.42;t.globalCompositeOperation="lighter";for(let c=0;c<64;c++){let l=c/64*Math.PI*2+a*.15,u=.55+.45*Math.abs(Math.sin(l*4+a)),d=r*u*(.75+.25*Math.sin(l*7-a)),m=i+Math.cos(l)*d,p=o+Math.sin(l)*d*.9;t.fillStyle=`hsla(${250+Math.cos(l*3)*30}, 85%, 62%, 0.45)`,t.beginPath(),t.arc(m,p,1.6+u*2,0,Math.PI*2),t.fill()}let s=t.createRadialGradient(i,o,0,i,o,r);s.addColorStop(0,"rgba(140,120,255,0.28)"),s.addColorStop(1,"rgba(20,10,40,0)"),t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over"}function ls(t,e,n,a){t.fillStyle="#030408",t.fillRect(0,0,e,n);let i=e/2,o=n/2;t.globalCompositeOperation="lighter";for(let r=0;r<12;r++){let s=r/12*Math.min(e,n)*.46;t.beginPath(),t.arc(i,o,s,a*.5+r*.5,a*.5+r*.5+2.2),t.strokeStyle=`hsla(${190+r*9}, 85%, 60%, ${.55-r*.03})`,t.lineWidth=1+r%3*.7,t.stroke()}t.globalCompositeOperation="source-over"}function cs(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let i=e/2,o=n/2,r=Math.min(e,n)*.38;t.globalCompositeOperation="lighter",t.lineWidth=.8,t.strokeStyle="rgba(214, 206, 255, 0.72)",t.beginPath(),t.arc(i,o,r,0,Math.PI*2),t.stroke();for(let s=0;s<3;s++){let c=r*(.32+s*.16);for(let l=0;l<12;l++){let u=l/12*Math.PI*2+s*.11+a*.05;t.beginPath(),t.arc(i+Math.cos(u)*c,o+Math.sin(u)*c,c,0,Math.PI*2),t.strokeStyle=`rgba(190, 176, 255, ${.28+s*.1})`,t.stroke()}}t.strokeStyle="rgba(238, 232, 255, 0.82)";for(let s=0;s<12;s++){let c=s/12*Math.PI*2+a*.05;t.beginPath(),t.moveTo(i,o),t.lineTo(i+Math.cos(c)*r,o+Math.sin(c)*r),t.stroke()}t.globalCompositeOperation="source-over"}function us(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let i=e/2,o=n/2,r=Math.min(e,n)*.44;t.globalCompositeOperation="lighter",t.lineCap="round";let s=(c,l,u,d,m,p,f)=>{let v=c,g=l,x=u;for(let h=0;h<3;h++){let b=Math.sin(f*3.7+h*2.1+a*.4)*.35;x+=b;let M=v+Math.cos(x)*(d/3),w=g+Math.sin(x)*(d/3);t.strokeStyle=`rgba(226, 218, 255, ${.28+m/8*.55})`,t.lineWidth=p,t.beginPath(),t.moveTo(v,g),t.lineTo(M,w),t.stroke(),v=M,g=w}if(!(m<=0))for(let h=-1;h<=1;h+=2)s(v,g,x+h*(.28+Math.abs(Math.sin(f+h))*.2),d*.68,m-1,Math.max(.5,p*.62),f+h*1.7)};for(let c=0;c<4;c++){let l=c/4*Math.PI*2+a*.02;s(i,o,l,r*.45,4,1.6,c+1)}t.globalCompositeOperation="source-over"}function ms(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let i=5,o=4,r=[];for(let s=0;s<o;s++)for(let c=0;c<i;c++){let l=s*i+c,u=Math.sin(l*12.9898+a*.2)*.24,d=Math.cos(l*7.233+a*.17)*.24;r.push({x:(c+.5+u)/i*e,y:(s+.5+d)/o*n})}t.globalCompositeOperation="lighter",t.lineCap="round";for(let s=0;s<r.length;s++){let c=r[s],l=r.map((d,m)=>({q:d,j:m,d:(d.x-c.x)**2+(d.y-c.y)**2})).filter(d=>d.j!==s).sort((d,m)=>d.d-m.d).slice(0,3);for(let{q:d,d:m}of l){let p=.18+.32*Math.max(0,1-Math.sqrt(m)/(e*.45));t.strokeStyle=`rgba(204, 194, 248, ${p})`,t.lineWidth=.8,t.beginPath(),t.moveTo(c.x,c.y),t.lineTo(d.x,d.y),t.stroke()}let u=Math.max(3,Math.min(e,n)*.075);t.strokeStyle="rgba(232, 224, 255, 0.55)",t.lineWidth=1,t.beginPath(),t.arc(c.x,c.y,u,0,Math.PI*2),t.stroke()}t.globalCompositeOperation="source-over"}var Jt={fluidFields:{label:"Fluid Fields",family:"fluid",schema:La,create:(t,e)=>new mn(t,e),preview:os},organicStructures:{label:"Organic Structures",family:"organic",schema:_a,create:(t,e)=>new dn(t,e),preview:rs},mathematicalForms:{label:"Mathematical Forms",family:"mathematical",schema:Da,create:(t,e)=>new fn(t,e),preview:ss},temporalVeil:{label:"Temporal Veil",family:"temporal",schema:za,create:(t,e)=>new hn(t,e),preview:ls},lineLattice:{label:"Line Lattice",family:"kinetic",schema:Ua,create:(t,e)=>new pn(t,e),preview:cs},lightning:{label:"Lightning",family:"fractal",schema:Va,create:(t,e)=>new gn(t,e),preview:us},bioweb:{label:"Bioweb",family:"organic",schema:Ga,create:(t,e)=>new vn(t,e),preview:ms}};function X(t){return Object.prototype.hasOwnProperty.call(Jt,t)}function io(t,e,n){let a=Jt[t];if(!a)throw new Error(`Efecto GPU desconocido: ${t}`);return a.create(e,n)}function oo({targetFps:t=60,fpsCounter:e,onFrame:n}){let a=0,i=0,o=1e3/t,r=!1;function s(c){if(!r)return;let l=document.visibilityState==="visible",u=l?o:200,d=0;if(i>0&&(d=c-i,e&&e.tick(d)),i=c,l){Dn(d>0?d/1e3:1/60);try{n({now:c,fpsCounter:e,audio:oe()})}catch(m){console.error("renderLoop frame error:",m)}}a=requestAnimationFrame(s)}return{start(){r||(r=!0,i=0,a=requestAnimationFrame(s))},stop(){r=!1,a&&cancelAnimationFrame(a),a=0},isRunning(){return r}}}function qn(){let t=new Float32Array(60),e=0,n=0,a=0,i=0;return{tick(o){i=o,a=o>0?1e3/o:0,t[e]=o,e=(e+1)%60,n<60&&n++},getInstant(){return a},getFrameMs(){return i},getAvg(){if(n===0)return 0;let o=0;for(let s=0;s<n;s++)o+=t[s];let r=o/n;return r>0?1e3/r:0},getLow1Percent(){if(n===0)return 0;let o=Array.from(t.subarray(0,n)).sort((c,l)=>l-c),r=Math.max(0,Math.floor(o.length*.01)-1),s=o[r];return s>0?1e3/s:0},reset(){e=0,n=0,a=0,i=0}}}var ds=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i,$n=null;function Ha(){if($n)return $n;let t=navigator.userAgent||"",e=ds.test(t),n="ontouchstart"in window&&window.innerWidth<=1024,a=navigator.hardwareConcurrency||4,i=navigator.deviceMemory||null,o=navigator.connection?.saveData||!1,r=e||n,s;return o?s=!0:typeof i=="number"?s=i<4||a<4:s=a<4||r,$n={hardwareConcurrency:a,deviceMemory:i,isMobile:r,isLiteRecommended:s,saveData:o,dpr:Math.min(window.devicePixelRatio||1,r?1:1.5)},$n}function Ze(){try{let t=localStorage.getItem("umbral-vision:lite-mode");if(t==="on")return!0;if(t==="off")return!1}catch{}return Ha().isLiteRecommended}function ro(t){try{localStorage.setItem("umbral-vision:lite-mode",t?"on":"off")}catch{}try{window.dispatchEvent(new CustomEvent("uv:lite-mode",{detail:{lite:!!t}}))}catch{}}var so={lite:{name:"lite",particleSize:128,maxDpr:1,renderScale:.7,minRenderScale:.5,bloomMips:1,bloomQuality:5,simSteps:1,trailLength:1,targetFrameMs:22,minFrameMs:12},high:{name:"high",particleSize:256,maxDpr:1.5,renderScale:.9,minRenderScale:.55,bloomMips:2,bloomQuality:9,simSteps:1,trailLength:1.35,targetFrameMs:19,minFrameMs:11},ultra:{name:"ultra",particleSize:512,maxDpr:2,renderScale:1,minRenderScale:.6,bloomMips:3,bloomQuality:11,simSteps:1,trailLength:1.6,targetFrameMs:15,minFrameMs:8}};function qa(t){return so[t]||so.high}function $a(t){let e=t.renderScale,n=0,a=0;return{get scale(){return e},reset(){e=t.renderScale,n=0,a=0},sample(i){if(!Number.isFinite(i)||i<=0)return!1;i>t.targetFrameMs?(n++,a=0):i<t.minFrameMs?(a++,n=0):(n=0,a=0);let o=e;return n>=45&&e>t.minRenderScale?(o=Math.max(t.minRenderScale,e-.1),n=0):a>=180&&e<1&&(o=Math.min(1,e+.05),a=0),o!==e?(e=o,!0):!1}}}var Wn=class{constructor(e={}){this.container=e.container||null,this.quality=qa(e.quality||"high"),this.adaptive=$a(this.quality),this.onScaleChange=e.onScaleChange||null,this.pointer={x:0,y:0},this.frameMs=0,this.fps=0,this.cpuMs=0,this.contextLost=!1,this.disposed=!1,this.canvas=e.canvas||document.createElement("canvas"),this.canvas.className="uv-engine-canvas",this.canvas.style.position="absolute",this.canvas.style.inset="0",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.pointerEvents="none",this.canvas.style.zIndex="0",this.canvas.setAttribute("aria-hidden","true"),this.container&&this.canvas.parentNode!==this.container&&this.container.appendChild(this.canvas);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0,desynchronized:!0});if(!n)throw this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),new Error("WebGL 2 no est\xE1 disponible en este navegador");this.gl=n,this.refreshExtensions(),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.clearColor(0,0,0,1),this._onResize=()=>this.resize(),this._onPointer=a=>{this.pointer.x=a.clientX/Math.max(1,window.innerWidth)*2-1,this.pointer.y=-(a.clientY/Math.max(1,window.innerHeight)*2-1)},window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointer,{passive:!0}),this._lastFrameTime=0,this.resize()}refreshExtensions(){let e=this.gl;e&&(this.extFloat=e.getExtension("EXT_color_buffer_float"),this.extHalfFloat=e.getExtension("EXT_color_buffer_half_float"),this.extFloatLinear=e.getExtension("OES_texture_float_linear"),e.getExtension("OES_texture_half_float_linear"))}get width(){return this.canvas.width}get height(){return this.canvas.height}get output(){return{width:this.canvas.width,height:this.canvas.height}}get aspect(){return this.canvas.width/Math.max(1,this.canvas.height)}_cssSize(){if(this.container){let e=this.container.getBoundingClientRect();if(e.width>0&&e.height>0)return{width:e.width,height:e.height};if(this.container.clientWidth>0&&this.container.clientHeight>0)return{width:this.container.clientWidth,height:this.container.clientHeight}}return{width:window.innerWidth||1,height:window.innerHeight||1}}resize(){if(this.disposed)return!1;let{width:e,height:n}=this._cssSize(),i=Math.min(window.devicePixelRatio||1,this.quality.maxDpr)*this.adaptive.scale,o=Math.max(2,Math.round(e*i)),r=Math.max(2,Math.round(n*i));return this.cssWidth=e,this.cssHeight=n,o===this.canvas.width&&r===this.canvas.height?!1:(this.canvas.width=o,this.canvas.height=r,this.gl.viewport(0,0,o,r),this.onScaleChange&&this.onScaleChange(o,r),!0)}setQuality(e){let n=qa(e);return n.name===this.quality.name?!1:(this.quality=n,this.adaptive=$a(n),this.resize(),!0)}sampleFrame(e){return!Number.isFinite(e)||e<=0?!1:(this.frameMs=this.frameMs===0?e:this.frameMs*.9+e*.1,this.fps=1e3/Math.max(1,this.frameMs),this.adaptive.sample(e)?this.resize():!1)}beginFrame(){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clear(e.COLOR_BUFFER_BIT)}getStats(){return{fps:Math.round(this.fps*10)/10,frameMs:Math.round(this.frameMs*100)/100,cpuMs:Math.round(this.cpuMs*100)/100,width:this.canvas.width,height:this.canvas.height,cssWidth:this.cssWidth,cssHeight:this.cssHeight,scale:Math.round(this.adaptive.scale*100)/100,quality:this.quality.name}}dispose(){if(this.disposed)return;this.disposed=!0,window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointer),this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas);let e=this.gl.getExtension("WEBGL_lose_context");e&&e.loseContext(),this.gl=null}};var Lu=Object.freeze(["keep","merge","refactor","retire"]),jn=Object.freeze({fluidFields:{decision:"keep",family:"fluidFields",variant:"membrane",classic:!1,reason:"T\xE9cnica GPU propia y buena base de variantes."},lineLattice:{decision:"keep",family:"kineticGeometry",variant:"lineLattice",classic:!1,reason:"L\xEDneas finas aditivas para mandalas y ret\xEDculas Nocturne."},lightning:{decision:"keep",family:"fractalGrowth",variant:"lightning",classic:!1,reason:"\xC1rbol fractal de ramas el\xE9ctricas para el lenguaje Nocturne."},bioweb:{decision:"keep",family:"organicStructures",variant:"bioweb",classic:!1,reason:"Red celular Voronoi con filamentos finos."},organicStructures:{decision:"keep",family:"organicStructures",variant:"knot",classic:!1,reason:"Mesh 3D con Fresnel y silueta propia."},mathematicalForms:{decision:"keep",family:"mathematicalForms",variant:"mandelbulb",classic:!1,reason:"Raymarch + SDF con alto techo visual."},temporalVeil:{decision:"refactor",family:"temporalSystems",variant:"veil",classic:!1,reason:"Base del feedback global y de la familia temporal."},tunnel:{decision:"refactor",family:"kineticGeometry",variant:"tunnel",classic:!0,reason:"Concepto de t\xFAnel reutilizable como variante geom\xE9trica."},spiral:{decision:"refactor",family:"kineticGeometry",variant:"spiral",classic:!0,reason:"Espiral cl\xE1sica; variante de geometr\xEDa cin\xE9tica."},mandala:{decision:"refactor",family:"kineticGeometry",variant:"mandala",classic:!0,reason:"Simetr\xEDa radial; variante de geometr\xEDa cin\xE9tica."},particles:{decision:"merge",family:"fluidFields",variant:"swarm",classic:!0,reason:"Se solapa con Fluid Fields; queda como variante y cl\xE1sico."},waves:{decision:"refactor",family:"wavesAndFields",variant:"waves",classic:!0,reason:"Base de la familia de ondas y campos."},fractal:{decision:"refactor",family:"fractalGrowth",variant:"tree",classic:!0,reason:"Recursi\xF3n ramificada; base de crecimiento fractal."},matrix:{decision:"retire",family:"classics",variant:"matrix",classic:!0,reason:"Referencia literal; no es una familia visual."},glitch:{decision:"retire",family:"classics",variant:"glitch",classic:!0,reason:"Su valor es post-proceso/transici\xF3n, no una familia."},melt:{decision:"retire",family:"classics",variant:"melt",classic:!0,reason:"Efecto puntual fuera de la taxonom\xEDa principal."},fractalGlitch:{decision:"merge",family:"fractalGrowth",variant:"glitch",classic:!0,reason:"Duplicaba el fractal con interferencias."},waveGlitch:{decision:"merge",family:"wavesAndFields",variant:"glitch",classic:!0,reason:"Duplicaba las ondas con interferencias."},sacredGeometry:{decision:"merge",family:"kineticGeometry",variant:"sacred",classic:!0,reason:"Casi id\xE9ntico a mandala; variante sagrada."},biomech:{decision:"refactor",family:"organicStructures",variant:"biomech",classic:!0,reason:"Estructura org\xE1nica; variante de Organic Structures."},dune:{decision:"merge",family:"wavesAndFields",variant:"dunes",classic:!0,reason:"Ondas + geometr\xEDa; variante de dunas."},yinYang:{decision:"retire",family:"classics",variant:"yinYang",classic:!0,reason:"S\xEDmbolo \xFAnico, no una familia."}});function j(t,e,n,a=!1){return{label:t,effect:e,structural:n,implemented:a}}var ke=Object.freeze({fluidFields:{id:"fluidFields",label:"Fluid Fields",description:"Tejido de part\xEDculas y membranas vivas.",renderer:"webgl",effect:"fluidFields",defaultVariant:"membrane",variants:{membrane:j("Membrana","fluidFields",{topology:"open-cylinder",folds:3},!0),torus:j("Toro","fluidFields",{topology:"torus",folds:0},!0),ribbon:j("Cinta","fluidFields",{topology:"twisted-ribbon",folds:2},!0),smoke:j("Humo","fluidFields",{topology:"volume",folds:5},!0),swarm:j("Enjambre","fluidFields",{topology:"free-swarm",folds:0},!0),vortex:j("V\xF3rtice","fluidFields",{topology:"spiral-disk",folds:2},!0)}},organicStructures:{id:"organicStructures",label:"Organic Structures",description:"Membranas topol\xF3gicas transl\xFAcidas y volumen real.",renderer:"webgl",effect:"organicStructures",defaultVariant:"knot",variants:{knot:j("Nudo","organicStructures",{topology:"torus-knot",shell:"translucent"},!0),cell:j("C\xE9lula","organicStructures",{topology:"cell",shell:"membrane"},!0),coral:j("Coral","organicStructures",{topology:"coral",shell:"branched"},!0),biomech:j("Biomech","organicStructures",{topology:"biomech",shell:"segmented"},!0),bioweb:j("Bioweb","bioweb",{topology:"cellular-web",shell:"filaments"},!0)}},mathematicalForms:{id:"mathematicalForms",label:"Mathematical Forms",description:"Formas matem\xE1ticas volum\xE9tricas por ray marching.",renderer:"webgl",effect:"mathematicalForms",defaultVariant:"mandelbulb",variants:{mandelbulb:j("Mandelbulb","mathematicalForms",{surface:"mandelbulb",symmetry:"radial"},!0),knot:j("Nudo SDF","mathematicalForms",{surface:"torus-knot",symmetry:"none"},!0),lattice:j("Ret\xEDcula","mathematicalForms",{surface:"lattice",symmetry:"cubic"},!0),orb:j("Orbe","mathematicalForms",{surface:"sphere",symmetry:"radial"},!0)}},temporalSystems:{id:"temporalSystems",label:"Temporal Systems",description:"Estelas, acumulaci\xF3n y memoria visual.",renderer:"webgl",effect:"temporalVeil",defaultVariant:"veil",variants:{veil:j("Velo","temporalVeil",{feedback:"warp",emitters:"filaments"},!0),echo:j("Eco","temporalVeil",{feedback:"echo",emitters:"rings"},!0),smear:j("Smear","temporalVeil",{feedback:"directional",emitters:"streaks"},!0),tunnel:j("T\xFAnel temporal","temporalVeil",{feedback:"zoom",emitters:"tunnel"},!0),datamosh:j("Datamosh","temporalVeil",{feedback:"blocks",emitters:"glitch",topology:"block-grid"},!0)}},kineticGeometry:{id:"kineticGeometry",label:"Kinetic Geometry",description:"Geometr\xEDa cin\xE9tica: t\xFAneles, espirales y simetr\xEDas radiales.",renderer:"p5",effect:"tunnel",defaultVariant:"tunnel",variants:{tunnel:j("T\xFAnel","tunnel",{symmetry:"radial",motif:"ellipses"},!0),spiral:j("Espiral","spiral",{symmetry:"spiral",motif:"dots"},!0),mandala:j("M\xE1ndala","mandala",{symmetry:"radial",motif:"petals"},!0),sacred:j("Sagrada","sacredGeometry",{symmetry:"radial",motif:"polygons"},!0),flower:j("Flor","mandala",{symmetry:"radial",motif:"flower"},!0),lineLattice:j("Ret\xEDcula de l\xEDneas","lineLattice",{symmetry:"radial",motif:"line-lattice",topology:"line-segments"},!0)}},wavesAndFields:{id:"wavesAndFields",label:"Waves & Fields",description:"Ondas, dunas e interferencias sobre el plano.",renderer:"p5",effect:"waves",defaultVariant:"waves",variants:{waves:j("Olas","waves",{field:"sine-lines",motif:"layered"},!0),glitch:j("Olas Glitch","waveGlitch",{field:"sine-distorted",motif:"glitch"},!0),dunes:j("Dunas","dune",{field:"dunes",motif:"sand"},!0),interference:j("Interferencia","waves",{field:"interference",motif:"ripples"},!0)}},fractalGrowth:{id:"fractalGrowth",label:"Fractal Growth",description:"Crecimiento recursivo y estructuras ramificadas.",renderer:"p5",effect:"fractal",defaultVariant:"tree",variants:{tree:j("\xC1rbol","fractal",{growth:"recursive-tree",motif:"branches"},!0),glitch:j("\xC1rbol Glitch","fractalGlitch",{growth:"recursive-tree",motif:"glitch"},!0),coral:j("Coral","biomech",{growth:"radial",motif:"coral"},!0),tendril:j("Tendril","biomech",{growth:"radial",motif:"tendrils"},!0),lightning:j("Rel\xE1mpago","lightning",{growth:"recursive-lightning",motif:"branches",topology:"fractal-tree"},!0)}},classics:{id:"classics",label:"Cl\xE1sicos",description:"Efectos hist\xF3ricos conservados fuera de la taxonom\xEDa principal.",renderer:"p5",effect:"matrix",defaultVariant:"matrix",variants:{matrix:j("Matrix","matrix",{motif:"code-rain"},!0),glitch:j("Glitch","glitch",{motif:"scanlines"},!0),melt:j("Melt","melt",{motif:"dripping"},!0),yinYang:j("Yin Yang","yinYang",{motif:"symbol"},!0)}}}),fs=Object.freeze(Object.keys(ke));function en(t){return Object.prototype.hasOwnProperty.call(ke,t)?ke[t]:null}function Wa(t){let e=jn[t];if(e)return e.family;for(let n of Object.values(ke)){if(n.effect===t)return n.id;for(let a of Object.values(n.variants))if(a.effect===t)return n.id}return null}function wt(t){if(!t)return null;for(let e of Object.values(ke))if(e.variants?.[t.variant]?.effect===t.effect)return e.id;return Wa(t.effect)}function Le(t){let e=jn[t];return e?e.variant:"default"}function Nt(t,e){let n=en(t);if(!n)return null;let a=e&&n.variants[e]?e:n.defaultVariant,i=n.variants[a];return{family:n,variantId:a,entry:i,effect:i.effect||n.effect}}function bn({includeClassics:t=!0}={}){return fs.filter(e=>t||e!=="classics").map(e=>ke[e])}function lo(){return Object.keys(jn).filter(t=>jn[t].decision==="retire")}function hs(t,e){let n=en(t);if(!n)return 0;let i=Object.keys(n.variants).indexOf(e);return i<0?0:i}function ps(t,e){let n=en(t);if(!n)return null;let a=Object.keys(n.variants);return a[Math.max(0,Math.min(a.length-1,Number(e)|0))]||n.defaultVariant}function co(t,e){let n=Wa(t);return n?hs(n,e||Le(t)):0}function uo(t,e){let n=Wa(t);return n?ps(n,e):Le(t)}var fo=Object.freeze(["dissolve","luma","zoom","wipe","feedback"]),Nu=Object.freeze(["smooth","cubic","expo","linear"]),ho=Object.freeze({dissolve:"Disolver",luma:"Luz",zoom:"Zoom",wipe:"Barrido",feedback:"Feedback"});function ja(t,e,n){return Math.min(n,Math.max(e,t))}function po(t,e){let n=ja(Number(e)||0,0,1);switch(t){case"linear":return n;case"cubic":return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;case"expo":return n===0?0:n===1?1:n<.5?Math.pow(2,20*n-10)/2:(2-Math.pow(2,-20*n+10))/2;case"smooth":default:return n*n*(3-2*n)}}function go(t){switch(t){case"luma":return 1;case"zoom":return 2;case"wipe":return 3;case"feedback":return 1;default:return 0}}function vo(t){switch(t){case"cubic":return"cubic-bezier(0.22, 0.8, 0.25, 1)";case"expo":return"cubic-bezier(0.16, 1, 0.3, 1)";case"linear":return"linear";case"smooth":default:return"ease-in-out"}}function mo(t){return t?.effect?wt(t):null}function bo(t={}){let e=Number.isFinite(t.seed)?t.seed>>>0:null,n=t.random||(e!=null?Re(e):Math.random),a=mo(t.from),i=mo(t.to),o=!!(a&&i&&a===i),r=t.sameBackend!==!1,s=t.audio||{},c=ja((Number(s.level)||0)*.45+(Number(s.kickFlash)||0)*.35+(Number(s.bassFast)||0)*.2,0,1),l;r?o?l=["dissolve","zoom","luma"]:l=["zoom","wipe","luma","feedback","dissolve"]:l=["luma","dissolve","wipe"];let u=l.filter(x=>x!==t.lastType),d=u.length?u:l,m=d[Math.min(d.length-1,Math.floor(n()*d.length))],p=o?1500:r?2100:1400,f=o?700:r?1400:600,y=p+n()*f;y*=1-c*.24,y=Math.round(ja(y,900,3800));let v=m==="zoom"||m==="feedback"?"cubic":m==="wipe"?"expo":"smooth",g=n()*Math.PI*2;return{type:m,durationMs:y,easing:v,direction:[Math.cos(g),Math.sin(g)],seed:Math.floor(n()*2147483647),sameFamily:o,sameBackend:r,energy:Math.round(c*100)/100}}function yo(t){return t==="feedback"||t==="feedback-smear"?{amount:.2,decay:.025,zoom:.4}:t==="zoom"?{amount:.08,decay:.01,zoom:.2}:null}var xo={1:[1,0,0],2:[.62,.38,0],3:[.5,.3,.2]},Kn=class{constructor(e,n,a={}){this.gl=e,this.quad=n,this.mips=Math.max(1,Math.min(3,a.mips||2)),this.format=a.hdr?"rgba16f":"rgba8",this.bloomQuality=a.bloomQuality||9,this.bright=new te(e,Pe,Di,"post:bright"),this.blur=new te(e,Pe,Oi,"post:blur"),this.copy=new te(e,Pe,Vi,"post:copy"),this.mix=new te(e,Pe,zi,"post:mix"),this.feedback=new te(e,Pe,Ui,"post:feedback"),this.composite=new te(e,Pe,Gi,"post:composite"),this.levels=[],this.mixTarget=null,this.feedbackTargets=[],this.feedbackIndex=0,this.width=0,this.height=0,this.disposed=!1}resize(e,n){if(e=Math.max(1,e|0),n=Math.max(1,n|0),e===this.width&&n===this.height)return;this.width=e,this.height=n;for(let c of this.levels)c.a.dispose(),c.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=new ne(this.gl,{width:e,height:n,format:this.format});for(let c of this.feedbackTargets)c.dispose();let a=Math.max(1,e>>1),i=Math.max(1,n>>1);this.feedbackTargets=[new ne(this.gl,{width:a,height:i,format:this.format}),new ne(this.gl,{width:a,height:i,format:this.format})],this.feedbackIndex=0;let o=this.gl;for(let c of this.feedbackTargets)c.bind(),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT);o.bindFramebuffer(o.FRAMEBUFFER,null);let r=Math.max(1,e>>1),s=Math.max(1,n>>1);for(let c=0;c<this.mips;c++)this.levels.push({a:new ne(this.gl,{width:r,height:s,format:this.format}),b:new ne(this.gl,{width:r,height:s,format:this.format}),width:r,height:s}),r=Math.max(1,r>>1),s=Math.max(1,s>>1)}render(e,n,a={},i=null,o=1){let r=this.gl;if(this.levels.length===0)return;i&&this.mixTarget&&(this.mixTarget.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),this.mix.use().set("uSceneA",0).set("uSceneB",1).set("uMix",Math.max(0,Math.min(1,o))).set("uMode",go(a.transitionType||"dissolve")).set("uDirection",a.transitionDirection||[1,0]).set("uSeed",Number(a.transitionSeed)||0),this._bindTexture(e.texture,0),this._bindTexture(i.texture,1),this.quad.draw(),e=this.mixTarget);let s=Math.max(0,Math.min(1,Number(a.feedback??0)));if(s>0&&this.feedbackTargets.length===2){let p=this.feedbackTargets[this.feedbackIndex],f=this.feedbackTargets[1-this.feedbackIndex];f.bind(),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),this.feedback.use().set("uScene",0).set("uPrev",1).set("uResolution",[f.width,f.height]).set("uTime",a.time??0).set("uFeedback",s).set("uDecay",Math.max(.5,Math.min(.999,Number(a.feedbackDecay??.92)))).set("uZoom",Number(a.feedbackZoom??.5)).set("uRotation",Number(a.feedbackRotation??.3)).set("uWarp",Number(a.feedbackWarp??.5)),this._bindTexture(e.texture,0),this._bindTexture(p.texture,1),this.quad.draw(),e=f,this.feedbackIndex=1-this.feedbackIndex}r.disable(r.DEPTH_TEST),r.disable(r.BLEND),r.disable(r.CULL_FACE),this.levels[0].a.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),this.bright.use().set("uScene",0).set("uThreshold",a.bloomThreshold??.55).set("uKnee",a.bloomKnee??.25).set("uIntensity",1),this._bindTexture(e.texture,0),this.quad.draw();for(let p=0;p<this.levels.length;p++){let f=this.levels[p];if(p>0){let g=this.levels[p-1];f.a.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),this.copy.use().set("uSource",0),this._bindTexture(g.a.texture,0),this.quad.draw()}let y=1/f.width,v=1/f.height;f.b.bind(),r.clear(r.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[y*1.4,0]).set("uQuality",this.bloomQuality),this._bindTexture(f.a.texture,0),this.quad.draw(),f.a.bind(),r.clear(r.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[0,v*1.4]).set("uQuality",this.bloomQuality),this._bindTexture(f.b.texture,0),this.quad.draw()}r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,n.width,n.height),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT);let l=xo[this.levels.length]||xo[1],u=this.levels[0]?.a,d=this.levels[1]?.a||u,m=this.levels[2]?.a||d;this.composite.use().set("uScene",0).set("uBloom0",1).set("uBloom1",2).set("uBloom2",3).set("uBloomWeights",l).set("uBloomStrength",a.bloomStrength??.9).set("uExposure",a.exposure??1).set("uVignette",a.vignette??.55).set("uGrain",a.grain??.035).set("uAberration",a.aberration??.012).set("uDuotone",Math.max(0,Math.min(1,Number(a.duotone??0)))).set("uDuotoneShadow",a.duotoneShadow||[.012,.01,.028]).set("uDuotoneMid",a.duotoneMid||[.32,.2,.62]).set("uDuotoneHighlight",a.duotoneHighlight||[.95,.93,1]).set("uTime",a.time??0).set("uResolution",[n.width,n.height]),this._bindTexture(e.texture,0),this._bindTexture(u?.texture??null,1),this._bindTexture(d?.texture??null,2),this._bindTexture(m?.texture??null,3),this.quad.draw()}_bindTexture(e,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,e)}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.levels)e.a.dispose(),e.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=null;for(let e of this.feedbackTargets)e.dispose();this.feedbackTargets=[],this.bright.dispose(),this.blur.dispose(),this.copy.dispose(),this.mix.dispose(),this.feedback.dispose(),this.composite.dispose()}}};function Ao(t={},e=null){let n={...t,...e||{}};return e&&Number.isFinite(Number(e.bloom))&&(n.bloomStrength=Number(e.bloom)),n}var Qa=2,gs=Object.freeze(["manual","generated","mutated"]),Ka=Object.freeze({mode:"procedural",hue:.56,saturation:.9}),le=Object.freeze({bloom:.85,exposure:.98,vignette:.55,grain:.028,aberration:.014,feedback:.25,feedbackDecay:.92,duotone:0,duotoneShadow:[.012,.01,.028],duotoneMid:[.32,.2,.62],duotoneHighlight:[.95,.93,1]}),vs=Object.freeze({enabled:!0,rates:{hue:.01,warp:.015}}),Ya=0;function Ce(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function bs(t){return t==null?t:JSON.parse(JSON.stringify(t))}function Je(t,e,n){return Math.min(n,Math.max(e,t))}function Be(t,e){let n=Number(t);return Number.isFinite(n)?n:e}function Et(){try{let t=globalThis.crypto;if(t&&typeof t.getRandomValues=="function"){let e=new Uint32Array(1);return t.getRandomValues(e),e[0]>>>0}}catch{}return Math.random()*4294967295>>>0}function Mt(t="sc"){Ya=(Ya+1)%16777215;let e=Math.random().toString(36).slice(2,7);return`${t}_${Date.now().toString(36)}_${Ya.toString(36)}_${e}`}function ys(t){let e=Ce(t)?t:{};return{...Ka,...e,hue:Je(Be(e.hue,Ka.hue),0,1),saturation:Je(Be(e.saturation,Ka.saturation),0,1)}}function Xa(t,e){return!Array.isArray(t)||t.length!==3?e.slice():t.map((n,a)=>Je(Be(n,e[a]),0,1))}function xs(t){let e=Ce(t)?t:{},n={...le,...e};return n.bloom=Je(Be(n.bloom,le.bloom),0,3),n.exposure=Je(Be(n.exposure,le.exposure),.1,3),n.vignette=Je(Be(n.vignette,le.vignette),0,1),n.grain=Je(Be(n.grain,le.grain),0,.2),n.aberration=Je(Be(n.aberration,le.aberration),0,.1),n.feedback=Je(Be(n.feedback,le.feedback),0,1),n.feedbackDecay=Je(Be(n.feedbackDecay,le.feedbackDecay),.5,.999),n.duotone=Je(Be(n.duotone,le.duotone),0,1),n.duotoneShadow=Xa(n.duotoneShadow,le.duotoneShadow),n.duotoneMid=Xa(n.duotoneMid,le.duotoneMid),n.duotoneHighlight=Xa(n.duotoneHighlight,le.duotoneHighlight),n}function As(t){let e=Ce(t)?t:{},n=Ce(e.rates)?e.rates:{};return{enabled:e.enabled!==!1,rates:{...vs.rates,...n}}}function ws(t){if(!t||!Ce(t))return null;let e=Be(t.timeOffset,0);return{timeOffset:Math.max(0,e)}}function I(t={}){let e=String(t.effect||"fluidFields"),n=String(t.variant||Le(e)),a=Math.max(0,Math.floor(Be(t.seed??t.params?.seed,1)))>>>0,i=new Date().toISOString(),o=gs.includes(t.origin)?t.origin:"manual";return{schemaVersion:Qa,id:String(t.id||Mt()),name:String(t.name||""),createdAt:t.createdAt||i,updatedAt:t.updatedAt||i,origin:o,parentId:t.parentId?String(t.parentId):null,effect:e,variant:n,seed:a,params:Ce(t.params)?bs(t.params):{},palette:ys(t.palette),post:xs(t.post),drift:As(t.drift),moment:ws(t.moment),tags:Array.isArray(t.tags)?t.tags.map(String):[],favorite:!!t.favorite}}function St(t){if(!Ce(t))throw new Error("Escena inv\xE1lida: se esperaba un objeto");if(t.scene&&Ce(t.scene))return St(t.scene);if(!t.state&&!t.effect)throw new Error("Escena inv\xE1lida: falta effect");if(t.state&&Ce(t.state))return yn(t.state,{id:t.id,name:t.name,createdAt:t.createdAt});let e=Number(t.schemaVersion??1);if(e>Qa)throw new Error(`schemaVersion ${e} no soportada (m\xE1xima ${Qa})`);return I(t)}function yn(t={},e={}){let n=t.effect||"fluidFields",a=Ce(t.params)?t.params:{},i=t.variant||Ce(t.scene)&&t.scene.variant||Le(n),o=t.seed??a.seed??(Ce(t.scene)?t.scene.seed:void 0),r=Ce(t.scene)?t.scene:{};return I({...r,effect:n,variant:i,seed:o,params:a,id:e.id||r.id,name:e.name||r.name,createdAt:e.createdAt||r.createdAt,origin:r.origin||"manual",parentId:r.parentId||null,palette:r.palette,post:r.post,drift:r.drift,moment:r.moment,tags:r.tags,favorite:r.favorite})}function Yn(t){let e=I(t);return{...e.params,seed:e.seed}}function Es(t){let e=globalThis.TextEncoder,n=new e().encode(t),a="",i=32768;for(let c=0;c<n.length;c+=i)a+=String.fromCharCode(...n.subarray(c,c+i));let o=globalThis.btoa,r=globalThis.Buffer;return(typeof o=="function"?o(a):r.from(a,"binary").toString("base64")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Ms(t){let e=String(t).replace(/-/g,"+").replace(/_/g,"/"),n=e+"=".repeat((4-e.length%4)%4),a=globalThis.atob,i=globalThis.Buffer,o=typeof a=="function"?a(n):i.from(n,"base64").toString("binary"),r=Uint8Array.from(o,c=>c.charCodeAt(0)),s=globalThis.TextDecoder;return new s().decode(r)}function wo(t){let e=I(t),n={e:e.effect,r:e.variant,s:e.seed,p:e.params,l:e.palette,o:e.post,d:e.drift,m:e.moment,n:e.name||void 0};return Es(JSON.stringify(n))}function Eo(t){if(!t)return null;try{let e=JSON.parse(Ms(t));return!Ce(e)||!e.e?null:I({effect:e.e,variant:e.r,seed:e.s,params:e.p,palette:e.l,post:e.o,drift:e.d,moment:e.m,name:e.n})}catch{return null}}var Za="fluidFields";function Ss(t){return!Number.isFinite(t)||t<=0?1/60:Math.min(t,.05)}function Ts(t){return t&&t!=="auto"?t:Ze()?"lite":"high"}function Fs(t,e=Math.random){return t==="auto"?1500+e()*2500:Math.max(0,Number(t)||0)}function Mo(t={}){let{container:e=null,canvas:n=null,autoStart:a=!0,effectName:i=Za,params:o={},onStats:r=null}=t,s=Ts(t.quality),c=qn(),l=null,u=null,d=null,m=null,p=null,f=null,y=null,v=null,g=!1,x=0,h=0,b=!1,M=0,w={},E={};function S(){d&&(d.dispose(),d=null),u||(u=it(l.gl));let C=pe(l.gl,"rgba16f");d=new Kn(l.gl,u,{mips:l.quality.bloomMips,hdr:C,bloomQuality:l.quality.bloomQuality}),d.resize(l.width,l.height)}function R(C,T){let U=io(C,l,T||o);return U.initialize(),U.onResize(l.width,l.height),U}function P(C,T){m&&(m.dispose(),m=null),p&&(p.dispose(),p=null),f=null,S(),y=C,m=R(C,T)}function D(C){if(!g)return;if(x=requestAnimationFrame(D),document.visibilityState==="hidden"){h=C;return}let T=h===0?16.67:C-h;h=C,c.tick(T);let U=Ss(T/1e3);Dn(U);let ce=Oe(),we=typeof performance<"u"?performance.now():Date.now();try{z(U,ce)}catch(_e){console.error("UmbralEngine frame error:",_e),H();return}let ye=typeof performance<"u"?performance.now():Date.now();l.cpuMs=ye-we,l.sampleFrame(T)&&(m.onResize(l.width,l.height),p&&p.onResize(l.width,l.height)),r&&C-M>500&&(M=C,r(fe()))}function z(C,T=Oe()){let U=1;if(p&&f){f.elapsed+=C;let je=Math.min(1,f.elapsed/Math.max(.001,f.duration));U=po(f.easing||"smooth",je),p.setAudioFeatures?.(T),p.update(C,T),p.render(l)}m.setAudioFeatures?.(T),m.update(C,T),m.render(l);let ce=p?p.getSceneTarget():null,we=m.getSceneTarget(),ye=v?.palette?.mode,Ge=ye&&ye!=="procedural"?v.post:null,_e=m.getPostParams(),He=Ao(_e,Ge),Ie=T.enabled?m.params?.audio??1:0,qe=Q(),lt=Number(qe.volume?.exposure??.2),Vt=Number(qe.volume?.bloom??.15),nn=Number(qe.kick?.bloomPulse??.18),$e=qe.feedback||{},tt=je=>Math.min(1,Math.max(0,Number(je)||0)),We={exposure:(He.exposure??1)*(1+(T.rms*lt+T.kickFlash*lt*.6)*Ie),bloomStrength:(He.bloomStrength??1)*(1+(T.high*.3+T.rms*Vt+T.kickFlash*nn)*Ie),feedback:tt((He.feedback??$e.amount??.25)+((T.bassFast||0)*Number($e.bassZoom??.35)*.22+(T.kickFlash||0)*.12)*Ie),feedbackDecay:Math.min(.999,Math.max(.5,(He.feedbackDecay??$e.decay??.92)-(T.kick||0)*Number($e.kickDecay??.035)*Ie)),feedbackZoom:Math.max(0,(He.feedbackZoom??$e.zoom??.5)+(T.bassFast||0)*Number($e.bassZoom??.35)*Ie),feedbackRotation:(He.feedbackRotation??$e.rotation??.3)+(T.midFast||0)*Number($e.midRotation??.4)*Ie,feedbackWarp:Math.max(0,(He.feedbackWarp??$e.warp??.5)+(T.highFast||0)*Number($e.highWarp??.25)*Ie)},Ct=yo(f?.type);Ct&&(We.feedback=tt(We.feedback+Ct.amount),We.feedbackDecay=Math.min(.985,We.feedbackDecay+Ct.decay),We.feedbackZoom=Math.max(0,We.feedbackZoom+Ct.zoom));let pt={...He,...We,...w};Number.isFinite(_e.feedbackCap)&&(pt.feedback=Math.min(pt.feedback??_e.feedbackCap,_e.feedbackCap)),d.render(ce||we,l.output,{...pt,transitionType:f?.type||"dissolve",transitionDirection:f?.direction||[1,0],transitionSeed:f?.seed||0,transitionProgress:U},ce?we:null,U),p&&f&&f.elapsed>=f.duration&&(p.dispose(),p=null,f=null)}function W(){b||g||(g=!0,h=0,D(typeof performance<"u"?performance.now():Date.now()))}function H(){g=!1,x&&cancelAnimationFrame(x),x=0}function N(C){return Fs(C)}function B(C){let T={...C||{}};return delete T.variant,delete T.seed,T}function L(C=null){let T=m?m.getParameters():{},U=uo(y,T.variant??0);return I({...C||v||{},effect:y,variant:U,seed:T.seed??1,params:B(T)})}function V(C,T,U={}){if(!X(C))throw new Error(`Efecto GPU desconocido: ${C}`);if(C===y)return T&&m.setParameters(T),v=U.scene?I({...U.scene,effect:C}):L(),m;y&&m&&(E[y]=m.getParameters());let ce=N(U.transitionMs??0),we=m,ye=y,Ge=R(C,{...o,...E[C]||{},...T||{}});return we&&ce>0?(p&&p.dispose(),p=we,f={from:ye,to:C,elapsed:0,duration:ce/1e3,type:U.transitionType||"dissolve",easing:U.transitionEasing||"smooth",direction:U.transitionDirection||[1,0],seed:U.transitionSeed||0}):we&&(we.dispose(),f=null,p=null),m=Ge,y=C,v=U.scene?I({...U.scene,effect:C}):L(),m}function Y(C,T={}){let U=I(C);if(!X(U.effect))throw new Error(`La escena usa un efecto no-GPU: ${U.effect}`);let ce=co(U.effect,U.variant),we={...Yn(U),variant:ce},ye=N(T.transitionMs??0);if(U.effect===y&&m&&ye>0){E[y]=m.getParameters();let Ge=m,_e=R(U.effect,{...o,...E[U.effect]||{},...we});return p&&p.dispose(),p=Ge,f={from:y,to:U.effect,elapsed:0,duration:ye/1e3,type:T.transitionType||"dissolve",easing:T.transitionEasing||"smooth",direction:T.transitionDirection||[1,0],seed:T.transitionSeed||0},m=_e,v=I({...U,effect:U.effect,variant:U.variant,seed:U.seed}),v}return V(U.effect,we,{...T,scene:U}),v=I({...U,effect:U.effect,variant:U.variant,seed:U.seed}),v}function re(){return m?L():null}function se(C){if(!m)return[];let T=m.setParameters(C);return p&&p.setParameters(C),T.length&&(v=L()),T}function ie(){return m?m.getParameters():{}}function ee(){return m?m.getSchema():{}}function me(C){if(!l.setQuality(C))return;let T=m?m.getParameters():o;P(y,T)}function de(C){Object.assign(w,C||{})}function fe(){return{...l.getStats(),effect:y,particleSize:m?.particleSize||0,particleCount:m?.particleCount||0,activeParticles:m?.particleCount?Math.floor(m.particleCount*(m.params.density??1)):0,transitioning:!!f,transitionFrom:f?.from||null,transitionType:f?.type||null,transitionProgress:f?Math.round(f.elapsed/f.duration*100)/100:1,renderer:"webgl2"}}function st(){l&&(l.canvas.style.display="block",W())}function ht(){l&&(H(),p&&(p.dispose(),p=null),f=null,l.canvas.style.display="none")}function Se(C){C.preventDefault(),H(),l.contextLost=!0,l.canvas.dispatchEvent(new CustomEvent("uv:engine-context-lost"))}function kt(){l.contextLost=!1;let C=y||Za,T=(U=0)=>{if(!b){l.refreshExtensions?.();try{let ce=m?m.getParameters():o;P(C,ce),l.resize(),m.onResize(l.width,l.height),W()}catch(ce){if(U<3){setTimeout(()=>T(U+1),120);return}console.error("No se pudo restaurar el contexto WebGL:",ce),window.dispatchEvent(new CustomEvent("uv:engine-restore-failed",{detail:{error:ce}}))}}};typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>T(0)):T(0)}function _(){b||(b=!0,H(),ge(),m&&m.dispose(),m=null,v=null,p&&p.dispose(),p=null,d&&d.dispose(),d=null,u&&u.dispose(),u=null,l&&(l.canvas.removeEventListener("webglcontextlost",Se),l.canvas.removeEventListener("webglcontextrestored",kt),l.dispose()),l=null)}l=new Wn({container:e,canvas:n,quality:s,onScaleChange:(C,T)=>{d&&d.resize(C,T),m&&m.onResize(C,T),p&&p.onResize(C,T)}}),l.canvas.addEventListener("webglcontextlost",Se,!1),l.canvas.addEventListener("webglcontextrestored",kt,!1);function K(C){let T=C?.detail?.lite??Ze();me(T?"lite":"high")}window.addEventListener("uv:lite-mode",K);let ge=()=>window.removeEventListener("uv:lite-mode",K);try{P(i||Za,o)}catch(C){throw d&&d.dispose(),d=null,u&&u.dispose(),u=null,window.removeEventListener("uv:lite-mode",K),l.dispose(),l=null,C}return a&&W(),{get canvas(){return l?.canvas||null},get gl(){return l?.gl||null},get renderer(){return l},get effect(){return m},get currentEffect(){return y},get currentScene(){return v?I(v):null},get transitioning(){return!!f},get running(){return g},get fpsCounter(){return c},start:W,stop:H,show:st,hide:ht,renderFrame:z,setEffect:V,setScene:Y,getScene:re,setParameters:se,getParameters:ie,getSchema:ee,setQuality:me,setPostParams:de,getStats:fe,dispose:_}}function ei(t,e){return!(t&&e)}function Ja(t){t&&(t.parentNode?t.parentNode.removeChild(t):t.remove?.())}function So(t={}){let e=t.source;if(!e||!e.width||!e.height)return null;let n=t.container||document.body,a=n.ownerDocument||document,i=Math.max(0,Number(t.durationMs)||0),o=t.easing||"ease-in-out",r=t.type||"dissolve",s;try{s=a.createElement("canvas")}catch{return null}s.width=e.width,s.height=e.height,s.className="uv-backend-crossfade",s.setAttribute("aria-hidden","true"),s.style.position="fixed",s.style.inset="0",s.style.width="100%",s.style.height="100%",s.style.zIndex="5",s.style.pointerEvents="none",s.style.opacity="1",s.style.transformOrigin="center",s.style.willChange="opacity, transform, clip-path",s.style.transition=`opacity ${i}ms ${o}, transform ${i}ms ${o}, clip-path ${i}ms ${o}`,r==="wipe"&&(s.style.clipPath="inset(0 0 0 0)");let c;try{c=t.contextFactory?t.contextFactory(s):s.getContext("2d")}catch{c=null}if(!c)return null;try{c.drawImage(e,0,0)}catch{return Ja(s),null}n.appendChild(s);let l=t.requestFrame||(typeof requestAnimationFrame=="function"?requestAnimationFrame:f=>setTimeout(f,16)),u=t.setTimeoutFn||(typeof setTimeout=="function"?setTimeout:f=>f()),d=!1,m=!1;function p(){m||(m=!0,r==="zoom"?(s.style.transform="scale(1.08)",s.style.opacity="0"):r==="wipe"?s.style.clipPath="inset(0 0 0 100%)":s.style.opacity="0")}return{canvas:s,finish(){d||(d=!0,l(()=>l(p)),u(p,80),u(()=>Ja(s),i+160))},cancel(){d||(d=!0,Ja(s))}}}var xn=null,Fo=null,Dt=null,be=null,Ue=null,An=null,q=null,Xn=null,ft=null,et=null,Zn={isLite:!1},Tt=!1,To=null,Ot=null,Rs=Ha();function ti(){Zn={...Zn,isLite:Ze()}}function ks(){ft&&(ft.style.display="none"),Ue&&Ue.stop()}function Ro(){ft&&(ft.style.display="block")}function ko(){return document.querySelector("#generator main")||document.body}function Cs(){return q?.canvas&&q.canvas.style.display!=="none"?q.canvas:ft&&ft.style.display!=="none"?ft:q?.canvas||ft}function Co(t){Ot&&(Ot.cancel(),Ot=null);let e=Cs();e&&(Ot=So({source:e,durationMs:t.transitionMs,easing:vo(t.transitionEasing),type:t.transitionType,container:document.body}))}function Qn(){Ot&&(Ot.finish(),Ot=null)}function Po(t,e={}){if(!be)return{transitionMs:0};if(e.transitionMs===0)return{...e,transitionMs:0};if(e.transitionType&&Number.isFinite(Number(e.transitionMs)))return{...e};let n=X(be),a=X(t),i=ea(),o=I({effect:t,variant:Le(t)}),r=bo({from:i,to:o,audio:Oe(),lastType:To,sameBackend:n===a});return To=r.type,{...r,transitionMs:e.transitionMs==="auto"||e.transitionMs==null?r.durationMs:e.transitionMs,transitionType:e.transitionType||r.type,transitionEasing:e.transitionEasing||r.easing,transitionDirection:e.transitionDirection||r.direction,transitionSeed:e.transitionSeed??r.seed}}function ni(t,e=null,n={}){if(!Jt[t]){console.warn("Efecto GPU no encontrado:",t);return}if(xn&&ks(),Xn=e||Xn||ko(),q){let a=q.currentEffect===t,i=q.running;q.setEffect(t,void 0,{transitionMs:a||!i?0:n.transitionMs??1e3,transitionType:n.transitionType,transitionEasing:n.transitionEasing,transitionDirection:n.transitionDirection,transitionSeed:n.transitionSeed}),q.show(),An=q.fpsCounter}else{try{q=Mo({container:Xn,effectName:t,quality:Ze()?"lite":"auto"})}catch(a){console.error("No se pudo iniciar el motor GPU:",a),q=null,typeof window<"u"&&typeof window.dispatchEvent=="function"&&window.dispatchEvent(new CustomEvent("uv:engine-unavailable",{detail:{effectName:t,error:a}}));return}An=q.fpsCounter}Dt=null,be=t,et=q?.getScene?.()||I({effect:t,variant:Le(t)}),Tt&&q&&q.stop()}function Ps(t,e=null){if(typeof p5>"u"){console.warn("p5.js no est\xE1 cargado \u2014 el visualizador requiere p5");return}if(dt[t]||(console.warn("Efecto no encontrado:",t),t="tunnel"),q&&q.hide(),Ro(),ti(),!xn){xn=new p5(n=>{n.setup=function(){let a=n.createCanvas(window.innerWidth,window.innerHeight),i=ko();a&&a.elt&&i&&a.elt.parentNode!==i&&i.appendChild(a.elt),ft=a&&a.elt?a.elt:null;let o=Rs.isMobile?1:1.5;n.pixelDensity(Math.min(window.devicePixelRatio||1,o)),n.colorMode(n.HSB,360,100,100),n.stroke(255),n.noFill()},n.windowResized=function(){n.resizeCanvas(window.innerWidth,window.innerHeight)},ti(),be=t,et=I({effect:t,variant:Le(t)}),Fo=n,Dt=dt[t](n),An=qn(),Ue=oo({targetFps:60,fpsCounter:An,onFrame:()=>{Dt&&Dt.draw&&(Zn.variant=et?.variant,Dt.draw(Zn))}}),Ue.start(),Tt&&Ue.stop(),n.draw=function(){}},e||Xn||null);return}Lo(t)}function Jn(t="tunnel",e=null){if(X(t)){ni(t,e);return}Ps(t,e)}function Lo(t,e={}){let n=X(t);if(!n&&!dt[t]){console.warn("Efecto no encontrado:",t);return}let a=Po(t,e),i=X(be);if(!!be&&ei(i,n)&&a.transitionMs>0&&Co(a),n){ni(t,null,a),Qn();return}if(!xn){Jn(t),Qn();return}q&&q.hide(),Ro(),ti();let r=Fo||xn;be=t,Dt=dt[t](r),et=I({effect:t,variant:Le(t)}),Ue&&!Ue.isRunning()&&!Tt&&Ue.start(),Tt&&q&&q.stop(),Qn()}function ai(t,e={}){let n=I(t);if(!X(n.effect)&&!dt[n.effect])return console.warn("Efecto no encontrado:",n.effect),null;let a=Po(n.effect,e),i=X(be),o=X(n.effect);return o?(!!be&&ei(i,o)&&a.transitionMs>0&&Co(a),ni(n.effect,null,a),q&&q.setScene(n,a),be=n.effect,Dt=null,et=n,Qn(),n):(Lo(n.effect,a),be=n.effect,et=n,n)}function ea(){return be?X(be)&&q?(et=q.getScene(),et):et&&et.effect===be?I(et):I({effect:be,variant:Le(be)}):null}function Bo(t){return Tt=!!t,Tt?(q&&q.stop(),Ue&&Ue.stop()):X(be)&&q?q.show():Ue&&Ue.start(),Tt}function _o(){return Tt}function Ft(t){return q?q.setParameters(t):[]}function tn(){return q?q.getParameters():{}}function Io(){return q?q.getSchema():{}}function ta(){return q?q.getStats():null}function ii(){return q}function No(){return q?q.fpsCounter:An}var na=null,Do=!1,aa=null;function Oo(t,e,n){if(oi(),!e||e.length===0){console.warn("No hay efectos disponibles para transici\xF3n");return}aa=n,Do=!0;let a=0;na=setInterval(()=>{aa&&(a=(a+1)%e.length,aa(e[a]))},t)}function oi(){na&&(clearInterval(na),na=null),Do=!1,aa=null}var ri=["1","2","3","4","5","6","7","8","9","0","-","="],Ls={tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",particles:"Part\xEDculas",waves:"Olas",fractal:"Fractal",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"Fractal Glitch",waveGlitch:"Wave Glitch",sacredGeometry:"Geometr\xEDa Sagrada",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang",fluidFields:"Fluid Fields",organicStructures:"Organic Structures",mathematicalForms:"Mathematical Forms",temporalVeil:"Temporal Veil"};function Vo(t,e,n,a={}){if(!t||!e)return null;let i={...Ls,...a.labels||{}},o=Object.keys(e),r=Array.isArray(a.order)&&a.order.length>0?a.order.filter(y=>o.includes(y)).concat(o.filter(y=>!a.order.includes(y))):o.sort(),s=_s(),c=new Map,l=new Set(a.classicNames||[]);for(let y of r){let v=document.createElement("button");if(v.className=`thumb${l.has(y)?" is-classic":""}`,v.type="button",v.setAttribute("aria-label",i[y]||y),v.setAttribute("aria-pressed","false"),v.dataset.effectName=y,l.has(y)){let b=document.createElement("span");b.className="thumb-classic-badge",b.textContent="Cl\xE1sico",v.appendChild(b)}let g=ri[c.size];if(g){let b=document.createElement("span");b.className="thumb-key",b.textContent=g,v.appendChild(b)}let x=document.createElement("span");if(x.className="thumb-label",x.textContent=i[y]||y,v.appendChild(x),!s){let b=document.createElement("canvas");b.width=80,b.height=80,v.appendChild(b)}v.addEventListener("click",()=>n?.(y)),t.appendChild(v);let h=v.querySelector("canvas");if(c.set(y,{btn:v,preview:h}),h){let b=e[y],M=h.getContext("2d");if(M&&b)try{if(typeof b.preview=="function")b.preview(M,h.width,h.height,.6);else{let w=zo(h),E=b(w);for(let S=0;S<4;S++)E.draw()}}catch{}}}let u=null,d=null,m=y=>{p(),d=y;let{preview:v}=c.get(y)||{},g=e[y];if(!v||!g)return;if(typeof g.preview=="function"){let S=v.getContext("2d"),R=0,P=D=>{if(d===y){try{g.preview(S,v.width,v.height,D/1e3)}catch{return}R=requestAnimationFrame(P)}};R=requestAnimationFrame(P),u=()=>{d=null,cancelAnimationFrame(R)};return}let x=zo(v),h=g(x),b=0,M=1e3/5,w=0,E=S=>{if(d===y){if(S-b>=M){b=S;try{h.draw()}catch{return}}w=requestAnimationFrame(E)}};w=requestAnimationFrame(E),u=()=>{d=null,cancelAnimationFrame(w)}},p=()=>{u&&u(),u=null};return{highlight:y=>{if(c.has(y)){for(let[v,{btn:g}]of c)g.setAttribute("aria-pressed",v===y?"true":"false");m(y)}},stopPreview:p,getNames:()=>r,getKey:y=>{let v=r.indexOf(y);return v>=0&&v<ri.length?ri[v]:null},destroy:()=>{p(),t.innerHTML=""}}}function zo(t){let e=t.getContext("2d"),n=t.width,a=t.height,i=()=>{},o={mode:"RGB",maxR:255,maxG:255,maxB:255},r={on:!1,r:0,g:0,b:0,a:255};return{width:n,height:a,background:(s,c)=>{let l=typeof c=="number"?c:255;e.fillStyle=`rgba(0, 0, 0, ${l/255})`,e.fillRect(0,0,n,a)},noFill:()=>{r.on=!1,e.fillStyle="transparent"},fill:(s,c,l,u)=>{r.on=!0,r.r=s,r.g=c,r.b=l,r.a=u??255,e.fillStyle=Uo(o,s,c,l,r.a)},stroke:(s,c,l,u)=>{e.strokeStyle=Uo(o,s,c,l,u??255)},strokeWeight:s=>{e.lineWidth=s},colorMode:(s,c,l,u)=>{o.mode=s,o.maxR=c??255,o.maxG=l??c??255,o.maxB=u??c??255},translate:(s,c)=>{e.translate(s,c)},push:()=>{e.save()},pop:()=>{e.restore()},rotate:s=>{e.rotate(s)},ellipse:(s,c,l,u)=>{e.beginPath(),e.ellipse(s,c,l/2,u/2,0,0,Math.PI*2),r.on&&e.fill(),e.stroke()},line:(s,c,l,u)=>{e.beginPath(),e.moveTo(s,c),e.lineTo(l,u),e.stroke()},point:(s,c)=>{e.fillRect(s,c,1,1)},rect:(s,c,l,u)=>{e.strokeRect(s,c,l,u),r.on&&e.fillRect(s,c,l,u)},beginShape:i,endShape:i,vertex:(s,c)=>{e.lineTo(s,c)},PI:Math.PI,TWO_PI:Math.PI*2,HALF_PI:Math.PI/2,HSB:"HSB",RGB:"RGB",DEGREES:"degrees",RADIANS:"radians",createCanvas:i}}function Uo(t,e,n,a,i){let o=(r,s)=>s===255?r:r/s*255;return t.mode==="HSB"?Bs(e,n,a,i):`rgba(${o(e,t.maxR)}, ${o(n,t.maxG)}, ${o(a,t.maxB)}, ${i/255})`}function Bs(t,e,n,a){t=(t%360+360)%360/360,e=Math.min(1,Math.max(0,e/100));let i=Math.min(1,Math.max(0,n/100)),o=Math.floor(t*6),r=t*6-o,s=i*(1-e),c=i*(1-r*e),l=i*(1-(1-r)*e),u,d,m;switch(o%6){case 0:u=i,d=l,m=s;break;case 1:u=c,d=i,m=s;break;case 2:u=s,d=i,m=l;break;case 3:u=s,d=c,m=i;break;case 4:u=l,d=s,m=i;break;case 5:u=i,d=s,m=c;break}return`rgba(${Math.round(u*255)}, ${Math.round(d*255)}, ${Math.round(m*255)}, ${a/255})`}function _s(){try{let t=navigator.deviceMemory;if(typeof t=="number"&&t<4)return!0;let e=navigator.hardwareConcurrency;if(typeof e=="number"&&e<4)return!0;let n=navigator.connection;if(n&&n.saveData)return!0}catch{}return!1}var Go={play:["M8 5.5v13l11-6.5z"],pause:["M8 5v14","M16 5v14"],prev:["M18 6l-9 6 9 6z","M6 6v12"],next:["M6 6l9 6-9 6z","M18 6v12"],mic:["M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3z","M6 11a6 6 0 0 0 12 0","M12 17v4","M9 21h6"],camera:["M4 8h3l2-2h6l2 2h3v11H4z","M12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"],share:["M12 16V4","M7 9l5-5 5 5","M5 14v5h14v-5"],bookmark:["M6 4h12v17l-6-4-6 4z"],expand:["M4 9V4h5","M20 9V4h-5","M4 15v5h5","M20 15v5h-5"],collapse:["M9 4v5H4","M15 4v5h5","M9 20v-5H4","M15 20v-5h5"],chevron:["M8 10l4 4 4-4"],sliders:["M4 7h10","M18 7h2","M4 12h4","M12 12h8","M4 17h12","M20 17h0","M16 5v4","M10 10v4","M16 15v4"],cube:["M12 3l8 4.5v9L12 21l-8-4.5v-9z","M12 12l8-4.5","M12 12L4 7.5","M12 12v9"],wave:["M3 14c3 0 3-6 6-6s3 8 6 8 3-6 6-6"],circle:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],dice:["M5 5h14v14H5z","M9 9h.01","M15 9h.01","M12 12h.01","M9 15h.01","M15 15h.01"],reset:["M4 10a8 8 0 1 1 2 7","M4 4v6h6"],close:["M6 6l12 12","M18 6L6 18"],menu:["M4 7h16","M4 12h16","M4 17h16"],grid:["M4 4h6v6H4z","M14 4h6v6h-6z","M4 14h6v6H4z","M14 14h6v6h-6z"],info:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 11v5","M12 8h.01"],moon:["M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"],trash:["M5 7h14","M9 7V5h6v2","M7 7l1 13h8l1-13"],sparkle:["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"],external:["M14 4h6v6","M20 4l-9 9","M11 5H5v14h14v-6"]};function ue(t,e=16){let n="http://www.w3.org/2000/svg",a=document.createElementNS(n,"svg");a.setAttribute("viewBox","0 0 24 24"),a.setAttribute("width",String(e)),a.setAttribute("height",String(e)),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),a.setAttribute("aria-hidden","true"),a.classList.add("uv-icon");let i=Go[t]||Go.circle;for(let o of i){let r=document.createElementNS(n,"path");r.setAttribute("d",o),a.appendChild(r)}return a}var Is=new Set(["seed"]),Ho=["Forma","Movimiento","Apariencia","Comportamiento"],Ns={Forma:"cube",Movimiento:"wave",Apariencia:"circle",Comportamiento:"sliders"};function qo(t,{onChange:e=null,emptyText:n=null}={}){if(!t)return{refresh(){},destroy(){}};let a=document.createElement("div");a.className="uv-params-list",a.id="effect-params-list";let i=document.createElement("div");i.className="uv-params-actions";let o=document.createElement("button");o.type="button",o.className="uv-btn uv-btn-quiet",o.append(ue("reset",14),document.createTextNode("Reiniciar")),i.appendChild(o),t.append(a,i),t.hidden=!0;let r=null,s={};function c(){e&&e(tn())}function l(f,y,v){let g=document.createElement("div");g.className="uv-param-row";let x=document.createElement("label");x.textContent=y.label||f,x.htmlFor=`uv-param-${f}`;let h=document.createElement("input");h.type="range",h.id=`uv-param-${f}`,h.min=String(y.min??0),h.max=String(y.max??1),h.step=y.type==="int"?"1":"0.01",h.value=String(v),f==="hue"&&(h.dataset.kind="hue");let b=()=>{let w=Number(h.min)||0,E=Number(h.max)||1,S=E===w?0:(Number(h.value)-w)/(E-w)*100;h.style.setProperty("--fill",`${S}%`)};b();let M=document.createElement("span");return M.className="uv-param-value",M.textContent=y.type==="int"?String(v):Number(v).toFixed(2),h.addEventListener("input",()=>{let w=Number(h.value);Ft({[f]:w}),M.textContent=y.type==="int"?String(w):w.toFixed(2),b(),c()}),g.append(x,h,M),g}function u(f,y,v){let g=document.createElement("div");g.className="uv-param-row uv-param-toggle";let x=document.createElement("label");x.textContent=y.label||f,x.htmlFor=`uv-param-${f}`;let h=document.createElement("span");h.className="uv-switch";let b=document.createElement("input");b.type="checkbox",b.id=`uv-param-${f}`,b.checked=!!v;let M=document.createElement("span");return M.className="uv-switch-track",h.append(b,M),b.addEventListener("change",()=>{Ft({[f]:b.checked}),c()}),g.append(x,h),g}function d(f,y){let v=document.createElement("div");v.className="uv-param-row uv-param-seed";let g=document.createElement("label");g.textContent=f.label||"Seed";let x=document.createElement("span");x.className="uv-seed-value",x.textContent=String(y);let h=document.createElement("button");return h.type="button",h.className="uv-btn uv-btn-icon",h.title="Nueva seed",h.setAttribute("aria-label","Nueva seed"),h.appendChild(ue("dice",15)),h.addEventListener("click",()=>{let b=Math.floor(Math.random()*1e5);Ft({seed:b}),x.textContent=String(b),c()}),v.append(g,x,h),v}function m(f,y,v){let g=document.createElement("section");g.className="uv-param-group";let x=document.createElement("button");x.type="button",x.className="uv-param-group-head",x.setAttribute("aria-expanded","true"),x.append(ue(Ns[f]||"sliders",14));let h=document.createElement("span");h.textContent=f,x.appendChild(h),x.appendChild(ue("chevron",14));let b=document.createElement("div");b.className="uv-param-group-body";for(let[M,w]of y)w.type==="boolean"?b.appendChild(u(M,w,v[M]??w.default)):Is.has(M)?b.appendChild(d(w,v[M]??w.default)):b.appendChild(l(M,w,v[M]??w.default));return x.addEventListener("click",()=>{let M=x.getAttribute("aria-expanded")!=="false";x.setAttribute("aria-expanded",String(!M)),b.hidden=M}),g.append(x,b),g}function p(){a.innerHTML="",s=Io();let f=tn(),y=Object.entries(s);if(i.hidden=y.length===0,y.length===0){let x=document.createElement("p");x.className="uv-params-empty",x.textContent=n||"Este efecto no expone par\xE1metros en vivo.",a.appendChild(x);return}let v=new Map;for(let[x,h]of y){let b=h.group||"Par\xE1metros";v.has(b)||v.set(b,[]),v.get(b).push([x,h])}let g=[...v.keys()].sort((x,h)=>{let b=Ho.indexOf(x),M=Ho.indexOf(h);return(b<0?99:b)-(M<0?99:M)});for(let x of g)a.appendChild(m(x,v.get(x),f))}return o.addEventListener("click",()=>{if(!r)return;let f={};for(let[y,v]of Object.entries(s))f[y]=v.default;Ft(f),p(),c()}),{refresh(f){if(r=f,!f||!X(f)){t.hidden=!0,a.innerHTML="",s={};return}t.hidden=!1,p()},getEffectName(){return r},destroy(){t.hidden=!0,a.innerHTML=""}}}var Ds=[{label:"Kick",path:"kick.depth",min:0,max:1.5,step:.01,digits:2},{label:"Retumbe",path:"kick.decaySec",min:.4,max:2.5,step:.05,digits:2},{label:"Sensibilidad",path:"kick.sensitivity",min:.2,max:3,step:.05,digits:2},{label:"Torsi\xF3n",path:"midFlow.twist",min:0,max:.6,step:.01,digits:2},{label:"Shimmer",path:"highShimmer.porosity",min:0,max:1.5,step:.01,digits:2},{label:"Volumen",path:"volume.exposure",min:0,max:.8,step:.01,digits:2},{label:"Din\xE1mica",path:"dynamics.autoGain",min:0,max:1,step:.01,digits:2}];function Os(t,e){return e.split(".").reduce((n,a)=>n==null?n:n[a],t)}function $o(t){if(!t)return{refresh(){}};let e=document.createElement("section");e.className="uv-audio-panel";let n=document.createElement("div");n.className="uv-audio-head",n.append(ue("wave",14));let a=document.createElement("span");a.textContent="Audio reactivo",n.appendChild(a);let i=document.createElement("button");i.type="button",i.className="uv-btn uv-btn-icon",i.title="Reiniciar audio",i.setAttribute("aria-label","Reiniciar audio"),i.appendChild(ue("reset",14)),i.addEventListener("click",()=>{xi(),h()}),n.appendChild(i),e.appendChild(n);let o=document.createElement("div");o.className="uv-audio-body",e.appendChild(o);function r(w,E,S,R){let P=document.createElement("div");P.className="uv-param-row uv-audio-row";let D=document.createElement("label");D.textContent=w;let z=document.createElement("select");z.className="uv-select";for(let[W,H]of E){let N=document.createElement("option");N.value=W,N.textContent=H,W===S&&(N.selected=!0),z.appendChild(N)}return z.addEventListener("change",()=>R(z.value)),P.append(D,z),o.appendChild(P),z}function s(w,E){let S=document.createElement("div");S.className="uv-param-row";let R=document.createElement("label");R.textContent=w.label;let P=document.createElement("input");P.type="range",P.min=String(w.min),P.max=String(w.max),P.step=String(w.step),P.value=String(E);let D=document.createElement("span");D.className="uv-param-value",D.textContent=Number(E).toFixed(w.digits);let z=()=>{let W=(Number(P.value)-w.min)/(w.max-w.min)*100;P.style.setProperty("--fill",`${W}%`)};z(),P.addEventListener("input",()=>{let W=Number(P.value);Wt(w.path,W),D.textContent=W.toFixed(w.digits),z()}),S.append(R,P,D),o.appendChild(S)}let c=document.createElement("div");c.className="uv-param-row uv-audio-row";let l=document.createElement("label");l.textContent="BPM";let u=document.createElement("span");u.className="uv-bpm-wrap";let d=document.createElement("input");d.type="number",d.min="60",d.max="200",d.step="1",d.className="uv-number";let m=document.createElement("button");m.type="button",m.className="uv-btn uv-btn-quiet",m.textContent="Auto",u.append(d,m),c.append(l,u),o.appendChild(c);function p(){let w=Q().sync?.bpm,E=typeof w!="number";d.value=String(E?Q().sync?.fallbackBpm??128:w),d.disabled=E,m.textContent=E?"Auto":"Manual",m.classList.toggle("is-on",E),m.setAttribute("aria-pressed",String(E)),m.title=E?"BPM autom\xE1tico \xB7 click para fijar manual":"BPM manual \xB7 click para volver a autom\xE1tico"}d.addEventListener("change",()=>{let w=Math.max(60,Math.min(200,Number(d.value)||128));Wt("sync.bpm",w),p()}),m.addEventListener("click",()=>{if(typeof Q().sync?.bpm=="number")Wt("sync.bpm","auto");else{let E=Oe().bpm||Q().sync?.fallbackBpm||128;Wt("sync.bpm",Math.round(E))}p()});let f=document.createElement("div");f.className="uv-audio-status";let y=document.createElement("span");y.className="uv-audio-status-text";let v=document.createElement("span");v.className="uv-phase-track";let g=document.createElement("span");g.className="uv-phase-fill",v.appendChild(g);let x=document.createElement("span");x.className="uv-kick-dot",f.append(x,y,v),e.appendChild(f);function h(){o.replaceChildren(),p();let w=Q().sync?.mode||"grid";r("Sincron\xEDa",[["grid","Grilla 4/4"],["kick","Kick real"],["off","Off"]],w,E=>Wt("sync.mode",E)),o.appendChild(c);for(let E of Ds)s(E,Number(Os(Q(),E.path)??E.min));p()}t.appendChild(e),h();let b=0;function M(){let w=performance.now();if(w-b<120)return;b=w;let E=Oe(),S=E.syncMode==="grid"?"4/4":E.syncMode==="kick"?"kick":"off",R=E.bpm?Math.round(E.bpm):"\u2014",P=Math.round((E.tempoConfidence||0)*100);y.textContent=`${S} \xB7 ${R} BPM \xB7 ${P}%`,g.style.width=`${Math.max(0,Math.min(1,E.beatPhase||0))*100}%`,x.style.transform=`scale(${1+Math.min(1.4,E.kick||0)*.9})`,x.classList.toggle("is-hit",(E.kick||0)>.35)}return{refresh:M,rebuild:h}}var wn=42;function Wo(t){if(!t)return{start(){},stop(){}};let e=156,n=34,a=Math.min(window.devicePixelRatio||1,2);t.width=Math.round(e*a),t.height=Math.round(n*a),t.style.width=`${e}px`,t.style.height=`${n}px`;let i=t.getContext("2d");if(!i)return{start(){},stop(){}};i.scale(a,a);let o=new Float32Array(wn),r=0,s=!1,c=0;function l(d){return d<.3?"187, 140, 255":d<.68?"137, 176, 255":"226, 221, 242"}function u(d){if(!s||(r=requestAnimationFrame(u),d-c<24))return;c=d;let m=Ei(),p=Oe(),f=!!m&&p.enabled,y=e,v=n;i.clearRect(0,0,y,v);let g=1.4,x=(y-g*(wn-1))/wn,h=v-1;for(let S=0;S<wn;S++){let R=S/(wn-1),P=Math.pow(R,1.9),D=m?Math.min(m.length-1,Math.floor(P*m.length*.58)+1):0,z=m?m[D]/255:0;f&&(z=Math.pow(z,.78)),o[S]=Math.max(z,o[S]*.9);let W=Math.max(f?1.2:.8,z*(v-4)),H=S*(x+g),N=l(R);if(i.fillStyle=`rgba(${N}, ${f?.78:.22})`,i.fillRect(H,h-W,x,W),f&&o[S]>.04){let B=h-o[S]*(v-4);i.fillStyle=`rgba(${N}, 0.95)`,i.fillRect(H,Math.max(0,B-1),x,1)}}let b=v-4,M=["187, 140, 255","137, 176, 255","226, 221, 242"],w=[p.bass,p.mid,p.high],E=y/3;for(let S=0;S<3;S++){i.fillStyle="rgba(255, 255, 255, 0.08)",i.fillRect(S*E,b,E-2,2);let R=f?Math.min(1,w[S]/1.2):0;i.fillStyle=`rgba(${M[S]}, ${f?.95:.2})`,i.fillRect(S*E,b,Math.max(0,(E-2)*R),2)}}return{start(){s||(s=!0,c=0,r=requestAnimationFrame(u))},stop(){s=!1,r&&cancelAnimationFrame(r),r=0},destroy(){this.stop(),i.clearRect(0,0,e,n)}}}var jo="umbral-vision:presets",zt={data:[],warned:!1};function zs(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function Us(t){if(!t||typeof t!="object")return null;let e=t.state&&typeof t.state=="object"?t.state:{},n;try{n=e.scene?St(e.scene):yn(e,{id:t.id,name:t.name,createdAt:t.createdAt})}catch{return null}let a=t.id||n.id,i=I({...n,id:a,name:t.name||n.name,createdAt:t.createdAt||n.createdAt,updatedAt:n.updatedAt||t.createdAt||new Date().toISOString()});return{...t,id:a,name:t.name||i.name,createdAt:t.createdAt||i.createdAt,state:{...e,effect:e.effect||i.effect,interval:e.interval??null,audioEnabled:!!e.audioEnabled,params:e.params===void 0?null:e.params,scene:i}}}function Ko(){return[...oa()].sort((e,n)=>String(n.createdAt).localeCompare(String(e.createdAt)))}function si(t,e){if(!t||!e)return null;let n=String(t).trim();if(!n)return null;let a=oa(),i=e.presetId||zs(),o=e.scene?St(e.scene):yn(e,{id:i,name:n}),r=I({...o,id:i,name:n,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}),s={id:i,name:n,state:{effect:e.effect||r.effect,interval:e.interval??null,audioEnabled:!!e.audioEnabled,params:e.params===void 0?null:e.params,scene:r},createdAt:r.createdAt},c=a.findIndex(l=>l.id===i);return c>=0?a[c]=s:a.push(s),li(a),s}function ia(t,e,n={}){return e?si(t,{effect:e.effect,interval:n.interval??null,audioEnabled:!!n.audioEnabled,params:Yn(e),scene:e,presetId:e.id}):null}function Yo(t){let e=oa(),n=e.findIndex(a=>a.id===t);return n<0?!1:(e.splice(n,1),li(e),!0)}function En(){return oa().map(t=>t.state?.scene).filter(Boolean)}function oa(){let t=[];try{let n=localStorage.getItem(jo);if(n){let a=JSON.parse(n);Array.isArray(a)&&(t=a)}}catch{return zt.data.slice()}let e=t.map(Us).filter(Boolean);try{let n=JSON.stringify(t),a=JSON.stringify(e);t.length&&n!==a&&li(e)}catch{}return zt.data=e.slice(),e}function li(t){try{localStorage.setItem(jo,JSON.stringify(t)),zt.data=t.slice(),zt.warned=!1}catch{zt.data=t.slice(),zt.warned||(zt.warned=!0,typeof window<"u"&&window.dispatchEvent(new CustomEvent("uv:toast",{detail:{text:"Los presets no persistir\xE1n al cerrar esta ventana",duration:3500}})))}}var Xo="umbral-vision-pack",Qo=1;function Zo(t,{name:e="Umbral Vision",includeThumbnails:n=!1}={}){let a=(t||[]).map(i=>{let o=I(i),r={id:o.id,scene:o};return n&&i.thumbnail&&(r.thumbnail=i.thumbnail),r});return{format:Xo,version:Qo,name:String(e||"Umbral Vision"),createdAt:new Date().toISOString(),count:a.length,scenes:a}}function Jo(t){return JSON.stringify(t,null,2)}function Vs(t){let e=typeof t=="string"?JSON.parse(t):t;if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Pack inv\xE1lido: se esperaba un objeto");if(e.format!==Xo)throw new Error(`Pack inv\xE1lido: formato "${e.format||"desconocido"}"`);if(Number(e.version)>Qo)throw new Error(`Pack con versi\xF3n ${e.version} no soportada`);if(!Array.isArray(e.scenes))throw new Error("Pack inv\xE1lido: falta la lista de escenas");return e}function er(t,e=[]){let n=Vs(t),a=new Set(e.map(String)),i=[],o=[],r=[];for(let s of n.scenes)try{let c=s&&s.scene?s.scene:s,l=St(c),u=l.id||Mt("imp");if(a.has(String(u))){o.push(u);continue}let d=I({...l,id:u,thumbnail:void 0});i.push(d),a.add(String(u))}catch(c){r.push({item:s,error:c.message})}return{pack:{name:n.name,version:n.version},added:i.length,skipped:o.length,failed:r.length,scenes:i,skippedIds:o,errors:r}}var ci=[{name:"abyss",hue:.56,saturation:.9},{name:"ember",hue:.05,saturation:.95},{name:"acid",hue:.22,saturation:.85},{name:"ultraviolet",hue:.78,saturation:.95},{name:"ice",hue:.48,saturation:.7},{name:"blood",hue:.98,saturation:.9},{name:"sand",hue:.11,saturation:.65}],ui=Object.freeze({fluidFields:{variants:["membrane","torus","ribbon","smoke","swarm","vortex"],params:{density:{min:.55,max:1,default:.9,sigma:.09},speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.35,max:1.1,default:.62,sigma:.14},complexity:{min:.3,max:1,default:.62,sigma:.13},turbulence:{min:.2,max:1.2,default:.55,sigma:.16},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.45,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.68,sigma:.22},particleSize:{min:.7,max:1.8,default:1,sigma:.18},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.98,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},organicStructures:{variants:["knot","cell","coral","biomech","bioweb"],params:{speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.08,max:.6,default:.26,sigma:.09},frequency:{min:.6,max:3,default:1.35,sigma:.35},twist:{min:0,max:1,default:.2,sigma:.2},hue:{min:0,max:1,default:.53,sigma:.16},saturation:{min:.45,max:1,default:.95,sigma:.08},glow:{min:.4,max:2,default:.95,sigma:.24},opacity:{min:.35,max:1,default:.85,sigma:.12},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.95,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08},scale:{min:2.5,max:10,default:6.5,sigma:1.6},warp:{min:0,max:1,default:.35,sigma:.16},filament:{min:0,max:1,default:.65,sigma:.18}}},mathematicalForms:{variants:["mandelbulb"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},power:{min:4,max:11,default:7.6,sigma:1.1},warp:{min:0,max:1.2,default:.35,sigma:.2},detail:{min:.25,max:.9,default:.55,sigma:.14},hue:{min:0,max:1,default:.58,sigma:.16},saturation:{min:.4,max:1,default:.85,sigma:.1},glow:{min:.4,max:2,default:.95,sigma:.24},bloom:{min:.2,max:1.6,default:.58,sigma:.2},exposure:{min:.55,max:1.4,default:.88,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},temporalSystems:{variants:["veil","echo","smear","tunnel","datamosh"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},decay:{min:.82,max:.985,default:.93,sigma:.025},zoom:{min:.2,max:.9,default:.55,sigma:.14},rotation:{min:-.8,max:.8,default:.45,sigma:.2},warp:{min:.1,max:1.2,default:.55,sigma:.18},density:{min:.1,max:.9,default:.3,sigma:.12},hue:{min:0,max:1,default:.62,sigma:.16},saturation:{min:.4,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.85,sigma:.22},bloom:{min:.25,max:1.8,default:.7,sigma:.2},exposure:{min:.6,max:1.5,default:.95,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},kineticGeometry:{variants:["tunnel","spiral","mandala","sacred","flower","lineLattice"],params:{pattern:{min:0,max:2,default:1,sigma:.7},layers:{min:1,max:6,default:4,sigma:1.1},points:{min:4,max:32,default:6,sigma:3.5},density:{min:.35,max:1,default:.92,sigma:.12},speed:{min:.3,max:2,default:1,sigma:.22},complexity:{min:0,max:1,default:.55,sigma:.18},lineWidth:{min:.4,max:2.4,default:1.45,sigma:.3},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.2,max:1,default:.55,sigma:.16},glow:{min:.4,max:2.4,default:1.25,sigma:.3},bloom:{min:.3,max:1.8,default:.92,sigma:.24},exposure:{min:.6,max:1.5,default:1,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},fractalGrowth:{variants:["tree","glitch","coral","tendril","lightning"],params:{branches:{min:3,max:8,default:6,sigma:1.4},depth:{min:4,max:8,default:7,sigma:1.2},spread:{min:.3,max:1.4,default:.8,sigma:.2},complexity:{min:.2,max:1,default:.7,sigma:.16},speed:{min:.4,max:2,default:1,sigma:.2},lineWidth:{min:.5,max:2.2,default:1,sigma:.28},hue:{min:0,max:1,default:.72,sigma:.14},saturation:{min:.25,max:1,default:.65,sigma:.14},glow:{min:.5,max:2.4,default:1.2,sigma:.3},bloom:{min:.3,max:1.8,default:.9,sigma:.24},exposure:{min:.6,max:1.5,default:1,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}}}),Gs={bloom:{min:.25,max:1.8,default:.8,sigma:.2},exposure:{min:.65,max:1.4,default:.98,sigma:.14},vignette:{min:.25,max:.8,default:.55,sigma:.1},grain:{min:.008,max:.06,default:.028,sigma:.01},aberration:{min:.002,max:.035,default:.014,sigma:.006},feedback:{min:.08,max:.55,default:.25,sigma:.08},feedbackDecay:{min:.86,max:.975,default:.92,sigma:.02}};function Ut(t,e,n){return Math.min(n,Math.max(e,t))}function tr(t){let e=0,n=0;for(;e===0;)e=t();for(;n===0;)n=t();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*n)}function nr(t,e,n=null){let a=Number.isFinite(n)?n:e.default;return t()<.3?e.min+t()*(e.max-e.min):Ut(a+tr(t)*e.sigma,e.min,e.max)}function Hs(t){let e=ci[Math.floor(t()*ci.length)]||ci[0];return{mode:"named",name:e.name,hue:Ut(e.hue+(t()-.5)*.12,0,1),saturation:Ut(e.saturation+(t()-.5)*.18,.25,1)}}function qs(t){let e={};for(let[n,a]of Object.entries(Gs))e[n]=nr(t,a);return e}function mi(t){return t?Object.entries(t.variants).filter(([,e])=>e.implemented!==!1).map(([e])=>e):[]}function $s(t,e){if(e)return en(e);let a=bn({includeClassics:!1}).filter(i=>mi(i).length>0);return a[Math.floor(t()*a.length)]||a[0]||null}function ra(t={}){let e=Number.isFinite(t.seed)?t.seed>>>0:Et(),n=t.rng||Re(e),a=$s(n,t.familyId);if(!a)throw new Error("No hay familias disponibles para samplear");let i=mi(a),o=t.variantId&&a.variants[t.variantId]?t.variantId:i[Math.floor(n()*i.length)]||a.defaultVariant,r=Nt(a.id,o),s=ui[a.id]||{params:{}},c={};for(let[u,d]of Object.entries(s.params||{}))c[u]=nr(n,d);let l=I({id:Mt("gen"),name:t.name||"",origin:"generated",effect:r.effect,variant:o,seed:e,params:c,palette:Hs(n),post:qs(n),drift:{enabled:!0,rates:{hue:.004+n()*.02,warp:.004+n()*.025}},tags:[a.id,o]});return ar(l)}function ar(t){let e=I(t),n=ir(e),a=ui[n]||{params:{}},i={...e.params};for(let[o,r]of Object.entries(a.params||{}))Number.isFinite(Number(i[o]))?i[o]=Ut(Number(i[o]),r.min,r.max):i[o]=r.default;return Number.isFinite(i.saturation)&&i.saturation<.2&&(i.saturation=.35),Number.isFinite(i.exposure)&&Number.isFinite(i.bloom)&&i.exposure*(1+i.bloom)<.55&&(i.exposure=Math.max(.7,i.exposure),i.bloom=Math.max(.35,i.bloom)),I({...e,params:i})}function ir(t){return wt(t)||t.tags?.[0]||null}function sa(t,e={}){let n=I(t),a=Number.isFinite(e.seed)?e.seed>>>0:Et(),i=e.rng||Re(a),o=ir(n),r=en(o),s=ui[o]||{params:{}},c=Math.max(.05,Math.min(1,Number(e.strength??.35))),l=Object.keys(s.params||{}),u=Array.isArray(e.genes)&&e.genes.length?e.genes.filter(v=>l.includes(v)):[],d=u.length?u:l.filter(()=>i()<.35).slice(0,3),m={...n.params};for(let v of d){let g=s.params[v],x=Number.isFinite(Number(m[v]))?Number(m[v]):g.default;m[v]=Ut(x+tr(i)*g.sigma*c,g.min,g.max)}let p=n.variant;if(e.allowVariantChange&&r){let v=mi(r).filter(g=>g!==n.variant);v.length&&i()<.25&&(p=v[Math.floor(i()*v.length)])}let f=r?Nt(r.id,p):null,y={...n.palette,hue:Ut(n.palette.hue+(i()-.5)*.08,0,1),saturation:Ut(n.palette.saturation+(i()-.5)*.1,.25,1)};return ar(I({...n,id:Mt("mut"),name:e.name||"",origin:"mutated",parentId:n.id,effect:f?f.effect:n.effect,variant:p,seed:a,params:m,palette:y,tags:[o,p].filter(Boolean)}))}var Mn=Object.freeze(["curated","generative","hybrid"]);function or(t){return Mn.includes(t)}function Ws({bpm:t,beatPhase:e,beatsPerBar:n=4,phraseBars:a=1}={}){let i=Number(t);if(!Number.isFinite(i)||i<=0)return null;let o=Number.isFinite(Number(e))?Math.min(.999,Math.max(0,Number(e))):0,r=60/i,s=Math.max(1,Number(n)||4)*Math.max(1,Number(a)||1);return(1-o+(s-1))*r}function rr(t,e=()=>1,n=Math.random){if(!t||t.length===0)return null;let a=0,i=t.map(r=>{let s=Math.max(0,Number(e(r))||0);return a+=s,s});if(a<=0)return t[Math.floor(n()*t.length)];let o=n()*a;for(let r=0;r<t.length;r++)if(o-=i[r],o<=0)return t[r];return t[t.length-1]}function di(t){return t?.id||null}function sr(t={}){let e=t.rng||Re(Et()),n={sampleScene:t.sampler?.sampleScene||ra,mutateScene:t.sampler?.mutateScene||sa},a=or(t.mode)?t.mode:"hybrid",i=(t.scenes||[]).map(f=>I(f)),o=Math.max(0,Number(t.noRepeatWindow??10)),r={curated:Math.max(0,Number(t.weights?.curated??.3)),generated:Math.max(0,Number(t.weights?.generated??.7))},s=[],c=null;function l(f){let y=di(f);for(s.push(y);s.length>o;)s.shift()}function u(){let f=new Set(s),y=i.filter(v=>!f.has(di(v)));return y.length?y:i}function d(){let f=u();return rr(f,y=>y.favorite?2.5:1,e)}function m(){let f=u(),y=f.length&&e()<.45?rr(f,v=>v.favorite?2.5:1,e):c;return y&&e()<.65?n.mutateScene(y,{seed:Et()+Math.floor(e()*1e5)>>>0,allowVariantChange:!0}):n.sampleScene({seed:Et()+Math.floor(e()*1e5)>>>0})}function p(){let f=null;if(a==="curated"?f=d():a==="generative"?f=m():f=i.length>0&&e()<r.curated/Math.max(1e-4,r.curated+r.generated)?d():m(),!f){if(a==="curated")return null;f=n.sampleScene({seed:Et()+Math.floor(e()*1e5)>>>0})}return f=I(f),l(f),c=f,f}return{get mode(){return a},setMode(f){return or(f)&&(a=f),a},get scenes(){return i.slice()},setScenes(f){i=(f||[]).map(y=>I(y))},addScene(f){i.push(I(f))},get noRepeatWindow(){return o},setNoRepeatWindow(f){for(o=Math.max(0,Number(f)||0);s.length>o;)s.shift()},get weights(){return{...r}},setWeights(f){r={curated:Math.max(0,Number(f?.curated??r.curated)),generated:Math.max(0,Number(f?.generated??r.generated))}},get history(){return s.slice()},get last(){return c},next:p,nextDelay(f=null){return f?Ws({bpm:f.bpm,beatPhase:f.beatPhase,beatsPerBar:4,phraseBars:1}):null},getState(){return{mode:a,scenes:i.length,noRepeatWindow:o,weights:{...r},history:s.slice(),lastId:di(c)}}}}function lr({playlist:t,onScene:e,intervalMs:n=1e4,getAudio:a=()=>null,setTimeoutFn:i=typeof setTimeout=="function"?setTimeout:null,clearTimeoutFn:o=typeof clearTimeout=="function"?clearTimeout:null}={}){if(!t||typeof e!="function")throw new Error("createSceneScheduler requiere playlist y onScene");let r=0,s=!1,c=Math.max(0,Number(n)||0);function l(d){!s||!i||(r=i(()=>{if(!s)return;let m=t.next();m&&e(m),u()},Math.max(0,d)))}function u(){if(!s)return;let d=a(),m=d?t.nextDelay(d):null,p=m!=null?m*1e3:c;l(p)}return{start(){s||(s=!0,u())},stop(){s=!1,r&&o&&o(r),r=0},setIntervalMs(d){c=Math.max(0,Number(d)||0),s&&(r&&o&&o(r),u())},get intervalMs(){return c},get running(){return s},tickNow(){let d=t.next();return d&&e(d),d}}}var hi=Object.freeze(["natural","nocturne"]),cr=Object.freeze({natural:"Natural",nocturne:"Nocturne"}),fi=Object.freeze({natural:Object.freeze({id:"natural",palette:{mode:"procedural"},post:Object.freeze({duotone:0,bloom:le.bloom,grain:le.grain,vignette:le.vignette,aberration:le.aberration,feedback:le.feedback,feedbackDecay:le.feedbackDecay})}),nocturne:Object.freeze({id:"nocturne",palette:{mode:"nocturne"},post:Object.freeze({duotone:1,duotoneShadow:[.01,.008,.02],duotoneMid:[.4,.34,.58],duotoneHighlight:[.98,.97,1],bloom:.92,grain:.04,vignette:.66,aberration:.012,feedback:.2,feedbackDecay:.9})})});function js(t){return Object.prototype.hasOwnProperty.call(fi,t)?fi[t]:fi.natural}function Ks(t){return hi.includes(t)}function ur(t,e){let n=I(t),a=js(e);return a.id==="natural"?I({...n,palette:{...n.palette,mode:"procedural"},post:{...le}}):I({...n,palette:{...n.palette,mode:a.id},post:{...n.post,...a.post}})}function la(t){let e=t?.palette?.mode;return Ks(e)?e:"natural"}var Ys={curated:"Curado",generative:"Generativo",hybrid:"H\xEDbrido"};function $(t,e,n){let a=document.createElement(t);return e&&(a.className=e),n!=null&&(a.textContent=n),a}function mr(t,e={}){if(!t)return{refresh(){},destroy(){},setMode(){},get elements(){return{}}};let n=e.isFamilyAvailable||(()=>!0),a=()=>{let B=bn({includeClassics:!0}).find(L=>n(L));return B?B.id:"fluidFields"};t.classList.add("uv-scene-controls"),t.replaceChildren();let i=$("div","uv-scene-head");i.append(ue("grid",14)),i.append($("span",null,"Escena"));let o=$("span","uv-badge uv-badge-classic","Cl\xE1sico");o.hidden=!0,i.append(o),t.append(i);let r=$("label","uv-scene-row");r.append($("span",null,"Modo"));let s=$("select","uv-select");s.id="uv-playback-mode";for(let B of Mn){let L=$("option",null,Ys[B]||B);L.value=B,s.append(L)}r.append(s),t.append(r);let c=$("label","uv-scene-row");c.append($("span",null,"Familia"));let l=$("select","uv-select");l.id="uv-family-select";for(let B of bn({includeClassics:!0})){let L=n(B),V=$("option",null,L?B.label:`${B.label} (requiere WebGL 2)`);V.value=B.id,V.disabled=!L,l.append(V)}c.append(l),t.append(c);let u=$("label","uv-scene-row");u.append($("span",null,"Variante"));let d=$("select","uv-select");d.id="uv-variant-select",u.append(d),t.append(u);let m=$("label","uv-scene-row");m.append($("span",null,"Transici\xF3n"));let p=$("select","uv-select");p.id="uv-transition-type";let f=$("option",null,"Auto");f.value="auto",p.append(f);for(let B of fo){let L=$("option",null,ho[B]||B);L.value=B,p.append(L)}m.append(p),t.append(m);let y=$("label","uv-scene-row");y.append($("span",null,"Estilo"));let v=$("select","uv-select");v.id="uv-style-select";for(let B of hi){let L=$("option",null,cr[B]||B);L.value=B,v.append(L)}y.append(v),t.append(y);let g=$("div","uv-scene-actions"),x=$("button","uv-btn","Generar");x.type="button",x.id="uv-generate";let h=$("button","uv-btn","Mutar");h.type="button",h.id="uv-mutate";let b=$("button","uv-btn uv-btn-quiet","Guardar escena");b.type="button",b.id="uv-save-scene",g.append(x,h,b),t.append(g);let M=$("p","uv-scene-status","");M.id="uv-scene-status",t.append(M);let w=$("div","uv-scene-history-head");w.append($("span",null,"Historial"));let E=$("span","uv-scene-history-count","0");w.append(E),t.append(w);let S=$("div","uv-scene-history");S.id="uv-scene-history",t.append(S);let R={},P=-1;function D(B){let L=ke[B];return L?Object.entries(L.variants).map(([V,Y])=>({id:V,...Y})):[]}function z(B,L){d.replaceChildren();for(let Y of D(B)){let re=$("option",null,Y.implemented===!1?`${Y.label} (pr\xF3x.)`:Y.label);re.value=Y.id,Y.implemented===!1&&(re.disabled=!0),d.append(re)}let V=ke[B]?.defaultVariant;d.value=D(B).some(Y=>Y.id===L)?L:V}function W(){let B=l.value,L=d.value,V=Nt(B,L);return{familyId:B,variantId:L,effect:V?.effect||""}}function H(B){let L=Array.isArray(B)?B:[];if(L.length===P&&L.length>0,P=L.length,E.textContent=String(L.length),S.replaceChildren(),!L.length){S.append($("p","uv-scene-empty","Todav\xEDa no hay escenas en el historial."));return}for(let V of L.slice(0,12)){let Y=$("div","uv-scene-history-row"),re=$("button","uv-scene-history-open");re.type="button",re.dataset.sceneId=V.id;let se=V.scene||{},ie=$("span","uv-scene-history-thumb");if(V.thumbnail){let fe=document.createElement("img");fe.src=V.thumbnail,fe.alt="",fe.loading="lazy",ie.append(fe)}let ee=$("span","uv-scene-history-copy");ee.append($("b",null,se.name||`${se.effect||"escena"} \xB7 ${se.variant||"\u2014"}`));let me=se.origin==="generated"?"generada":se.origin==="mutated"?"mutada":"guardada";ee.append($("span",null,`${me} \xB7 ${new Date(V.at||Date.now()).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})}`)),re.append(ie,ee),re.addEventListener("click",()=>e.onHistorySelect?.(V.id));let de=$("button","uv-btn uv-btn-icon","");de.type="button",de.title="Promover a preset",de.setAttribute("aria-label","Promover a preset"),de.append(ue("bookmark",14)),de.addEventListener("click",()=>e.onHistorySave?.(V.id)),Y.append(re,de),S.append(Y)}}function N(B={}){R=B||{};let L=R.scene||null;R.mode&&Mn.includes(R.mode)&&(s.value=R.mode),p.value=R.transitionType||"auto",v.value=R.styleId||"natural";let V=R.familyId||(L?wt(L):null)||l.value||"fluidFields";(!ke[V]||!n(ke[V]))&&(V=a()),ke[V]&&(l.value=V),z(V,R.variantId||L?.variant||ke[V]?.defaultVariant);let Y=V==="classics";o.hidden=!Y,M.textContent=L?`${L.effect} \xB7 ${L.variant} \xB7 seed ${L.seed}`:"Sin escena activa",R.history&&H(R.history)}return s.addEventListener("change",()=>e.onModeChange?.(s.value)),l.addEventListener("change",()=>{z(l.value,ke[l.value]?.defaultVariant),o.hidden=l.value!=="classics",e.onSelect?.(W())}),d.addEventListener("change",()=>e.onSelect?.(W())),p.addEventListener("change",()=>e.onTransitionChange?.(p.value)),v.addEventListener("change",()=>e.onStyleChange?.(v.value)),x.addEventListener("click",()=>e.onGenerate?.()),h.addEventListener("click",()=>e.onMutate?.()),b.addEventListener("click",()=>e.onSave?.()),N(e.getState?.()||{}),{refresh:N,setMode(B){Mn.includes(B)&&(s.value=B)},renderHistory:H,getSelection:W,get elements(){return{root:t,modeSelect:s,familySelect:l,variantSelect:d,transitionSelect:p,styleSelect:v,generateBtn:x,mutateBtn:h,saveBtn:b,status:M,historyList:S,classicBadge:o}},destroy(){t.replaceChildren(),t.classList.remove("uv-scene-controls")}}}var Xs="umbral-vision:scene-history";function Qs(t){try{if(typeof localStorage>"u")return[];let e=localStorage.getItem(t);if(!e)return[];let n=JSON.parse(e);return Array.isArray(n)?n:[]}catch{return[]}}function Zs(t,e){try{return typeof localStorage>"u"?!1:(localStorage.setItem(t,JSON.stringify(e)),!0)}catch{return!1}}function dr(t={}){let e=Math.max(1,Number(t.limit??30)),n=t.storageKey||Xs,a=t.persist!==!1,i=t.thumbnailStore||null,o=[];a&&(o=Qs(n).map(b=>{try{let M=St(b.scene||b);return{id:b.id||M.id,scene:M,at:b.at||Date.now(),hasThumbnail:!!b.hasThumbnail}}catch{return null}}).filter(Boolean).slice(0,e));function r(){a&&Zs(n,o.map(h=>({id:h.id,scene:h.scene,at:h.at,hasThumbnail:!!h.hasThumbnail})))}function s(){o.length>e&&(o=o.slice(0,e))}function c({withThumbnails:h=!1}={}){return o.map(b=>({id:b.id,scene:I(b.scene),at:b.at,hasThumbnail:!!b.hasThumbnail,thumbnail:h?b.thumbnail||null:void 0}))}function l(h){let b=o.find(M=>M.id===h);return b?{...b,scene:I(b.scene)}:null}function u(h,{thumbnail:b=null,at:M=Date.now()}={}){let w=I(h),E={id:w.id||Mt("hist"),scene:w,at:M,hasThumbnail:!!b,thumbnail:b};return o.unshift(E),s(),r(),b&&i&&Promise.resolve(i.put(E.id,b,{sceneId:E.id})).catch(()=>{}),{...E,scene:I(E.scene)}}let d=u;async function m(h){let b=o.find(M=>M.id===h);if(b?.thumbnail)return b.thumbnail;if(!i)return null;try{return await i.get(h)}catch{return null}}function p(h,b){let M=o.find(w=>w.id===h);return!M||!b?!1:(M.thumbnail=b,M.hasThumbnail=!0,r(),i&&Promise.resolve(i.put(M.id,b,{sceneId:M.id})).catch(()=>{}),!0)}async function f({limit:h=e}={}){if(!i)return 0;let b=o.slice(0,Math.max(0,Number(h)||0)).filter(w=>w.hasThumbnail&&!w.thumbnail),M=0;return await Promise.all(b.map(async w=>{try{let E=await i.get(w.id);E&&(w.thumbnail=E,M++)}catch{}})),M}function y(h){let b=o.findIndex(M=>M.id===h);return b<0?!1:(o.splice(b,1),r(),i&&Promise.resolve(i.delete(h)).catch(()=>{}),!0)}function v(){o=[],r(),i&&Promise.resolve(i.clear()).catch(()=>{})}function g(h,b){let M=o.find(E=>E.id===h);if(!M)return null;let w=String(b||"").trim();return I({...M.scene,name:w||M.scene.name,updatedAt:new Date().toISOString()})}function x(){return{limit:e,entries:o.length,withThumbnail:o.filter(h=>h.hasThumbnail).length}}return{push:u,capture:d,list:c,get:l,getThumbnail:m,attachThumbnail:p,hydrateThumbnails:f,remove:y,clear:v,promote:g,stats:x,get limit(){return e}}}var Js="umbral-vision";var Ve="thumbnails";function fr(t){return new Promise((e,n)=>{t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error||new Error("IndexedDB request failed"))})}function Sn(t){return new Promise((e,n)=>{t.oncomplete=()=>e(),t.onerror=()=>n(t.error||new Error("IndexedDB transaction failed")),t.onabort=()=>n(t.error||new Error("IndexedDB transaction aborted"))})}function el(t){return t==null?0:typeof t=="string"?t.length*2:t.size!=null?Number(t.size)||0:t.byteLength!=null&&Number(t.byteLength)||0}function hr(t={}){let e=t.indexedDB!==void 0?t.indexedDB:globalThis.indexedDB||null,n=Math.max(0,Number(t.maxBytes??20*1024*1024)),a=Math.max(1,Number(t.maxEntries??120)),i=new Map,o=null,r=!1,s=!!e;async function c(){if(r)return o;if(r=!0,!e)return null;try{return o=await new Promise((g,x)=>{let h=e.open(Js,1);h.onupgradeneeded=()=>{let b=h.result;b.objectStoreNames.contains(Ve)||b.createObjectStore(Ve,{keyPath:"key"}).createIndex("at","at")},h.onsuccess=()=>g(h.result),h.onerror=()=>x(h.error||new Error("IndexedDB open failed"))}),o}catch{return s=!1,o=null,null}}async function l(){if(!s)return[...i.values()];let g=await c();if(!g)return[...i.values()];try{let x=g.transaction(Ve,"readonly"),h=x.objectStore(Ve),b=await fr(h.getAll());return await Sn(x),Array.isArray(b)?b:[]}catch{return s=!1,[...i.values()]}}async function u(){let g=await l();g.sort((b,M)=>Number(M.at||0)-Number(b.at||0));let x=g.reduce((b,M)=>b+Number(M.size||0),0),h=[];for(let b of g)h.length>=a||x>n&&h.length>0?(x-=Number(b.size||0),await p(b.key)):x>n&&h.length===0?await p(b.key):h.push(b);return h.length}async function d(g,x,h={}){if(!g)return!1;let b=el(x);if(b>n)return!1;let M={key:String(g),data:x,size:b,at:Date.now(),sceneId:h.sceneId||null};if(!s)return i.set(M.key,M),f(),!0;try{let w=await c();if(!w)return i.set(M.key,M),f(),!0;let E=w.transaction(Ve,"readwrite");return E.objectStore(Ve).put(M),await Sn(E),await u(),!0}catch{return s=!1,i.set(M.key,M),f(),!0}}async function m(g){if(!g)return null;if(!s)return i.get(String(g))?.data??null;try{let x=await c();if(!x)return i.get(String(g))?.data??null;let h=x.transaction(Ve,"readonly"),b=await fr(h.objectStore(Ve).get(String(g)));return await Sn(h),b?.data??null}catch{return s=!1,i.get(String(g))?.data??null}}async function p(g){if(!g)return!1;if(i.delete(String(g)),!s)return!0;try{let x=await c();if(!x)return!0;let h=x.transaction(Ve,"readwrite");return h.objectStore(Ve).delete(String(g)),await Sn(h),!0}catch{return!0}}function f(){let g=[...i.values()].sort((h,b)=>h.at-b.at),x=g.reduce((h,b)=>h+b.size,0);for(;g.length>a||x>n&&g.length>0;){let h=g.shift();x-=h.size,i.delete(h.key)}}async function y(){if(i.clear(),!!s)try{let g=await c();if(!g)return;let x=g.transaction(Ve,"readwrite");x.objectStore(Ve).clear(),await Sn(x)}catch{}}async function v(){let g=await l();return{available:s,entries:g.length,bytes:g.reduce((x,h)=>x+Number(h.size||0),0),maxBytes:n,maxEntries:a}}return{put:d,get:m,delete:p,clear:y,prune:u,stats:v,open:c,get available(){return s}}}function tl(){let t=Array.from(document.querySelectorAll("#generator canvas, main canvas, body > canvas")),e=t.find(n=>n.style.display!=="none"&&!n.hidden)||t[0];return!e||typeof e.toBlob!="function"?null:new Promise(n=>{e.toBlob(a=>n(a),"image/png")})}function pr(){return tl().then(t=>{if(!t)return!1;let e=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),n=URL.createObjectURL(t),a=document.createElement("a");return a.href=n,a.download=`umbral-vision-${e}.png`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3),!0})}function nl({effect:t,interval:e,audio:n,params:a,scene:i}={}){let o=new URLSearchParams;if(t&&o.set("effect",String(t)),e!=null&&o.set("interval",String(e)),o.set("audio",n?"1":"0"),i){let s=I(i);o.set("s",wo(s)),o.set("effect",s.effect)}else a&&typeof a=="object"&&Object.keys(a).length>0&&o.set("p",JSON.stringify(a));let r=new URL(window.location.href);return r.search=o.toString(),r.hash="",r.toString()}async function gr(t){let e=nl(t);try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(e),{ok:!0,url:e,method:"clipboard"}}catch{}return{ok:!1,url:e,method:"fallback"}}function vr(t){let e=new URLSearchParams(t),n=null;if(e.has("p"))try{let o=JSON.parse(e.get("p"));o&&typeof o=="object"&&!Array.isArray(o)&&(n=o)}catch{}let a=null;return e.has("s")&&(a=Eo(e.get("s"))),{effect:a?.effect||e.get("effect")||null,interval:e.has("interval")&&Number(e.get("interval"))||null,audio:e.get("audio")==="1",params:a?{...a.params,seed:a.seed}:n,scene:a}}function al(t,e,n=160,a=100){let i=Math.max(0,Number(t)||0),o=Math.max(0,Number(e)||0);if(!i||!o)return{width:0,height:0};let r=Math.min(1,n/i,a/o);return{width:Math.max(1,Math.round(i*r)),height:Math.max(1,Math.round(o*r))}}function il(t=document){if(!t||typeof t.querySelectorAll!="function")return null;let e=t.querySelectorAll("#generator main canvas, main canvas, .uv-engine-canvas, .p5Canvas, body > canvas"),n=new Set,a=[];for(let i of e)!i||n.has(i)||(n.add(i),!i.hidden&&(i.style&&i.style.display==="none"||!i.width||!i.height||i.width<200||i.height<120||a.push(i)));return a.length===0?null:a.find(i=>i.classList?.contains("uv-engine-canvas"))||a.find(i=>i.classList?.contains("p5Canvas"))||a.sort((i,o)=>o.width*o.height-i.width*i.height)[0]}function ol(t={}){let e=t.canvas;if(!e||!e.width||!e.height)return null;let{width:n,height:a}=al(e.width,e.height,t.maxWidth??160,t.maxHeight??100);if(!n||!a)return null;let i;try{i=t.createCanvas?t.createCanvas():document.createElement("canvas")}catch{return null}i.width=n,i.height=a;let o;try{o=t.contextFactory?t.contextFactory(i):i.getContext("2d")}catch{o=null}if(!o)return null;try{o.drawImage(e,0,0,n,a);let r=t.type||"image/jpeg",s=Number.isFinite(t.quality)?t.quality:.6;return i.toDataURL(r,s)}catch{return null}}function br(t={}){let e=t.canvas||il(t.root);return ol({...t,canvas:e})}var Rt=null,pi=null;function rl(){return Rt||(Rt=document.createElement("div"),Rt.id="toast",Rt.setAttribute("role","status"),Rt.setAttribute("aria-live","polite"),document.body.appendChild(Rt),Rt)}function Z(t,e=2e3){let n=rl();n.textContent=t,n.classList.add("show"),pi&&clearTimeout(pi),pi=setTimeout(()=>{n.classList.remove("show")},e)}function yr(){window.addEventListener("uv:toast",t=>{Z(t.detail?.text||"",t.detail?.duration??2e3)})}var sl=new Set(["INPUT","TEXTAREA","SELECT"]);function xr(t){let e={" ":()=>t.toggleAuto?.(),f:()=>t.toggleFullscreen?.(),F:()=>t.toggleFullscreen?.(),h:()=>t.togglePanel?.(),H:()=>t.togglePanel?.(),m:()=>t.toggleMic?.(),M:()=>t.toggleMic?.(),p:()=>t.togglePause?.(),P:()=>t.togglePause?.(),"?":()=>t.toggleOnboarding?.(),ArrowLeft:()=>t.prevEffect?.(),ArrowRight:()=>t.nextEffect?.()};for(let a=1;a<=9;a++)e[String(a)]=()=>t.selectByIndex?.(a-1);e[0]=()=>t.selectByIndex?.(9),e["-"]=()=>t.selectByIndex?.(10),e["="]=()=>t.selectByIndex?.(11);let n=a=>{if(a.ctrlKey||a.metaKey||a.altKey)return;let i=a.target;if(i&&sl.has(i.tagName)||i&&i.isContentEditable)return;let o=e[a.key];o&&(a.preventDefault(),o())};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)}var Ar="umbral-vision:onboarded";var ll=[{keys:["1","\u2013","9"],text:"Cambiar efecto (atajo num\xE9rico)"},{keys:["\u2190","\u2192"],text:"Efecto anterior / siguiente"},{keys:["Espacio"],text:"Auto-transici\xF3n on/off"},{keys:["F"],text:"Pantalla completa"},{keys:["H"],text:"Ocultar / mostrar interfaz"},{keys:["M"],text:"Activar / desactivar micr\xF3fono"}];function wr({onFirstFrame:t}){let e=document.getElementById("onboarding");e||(e=ul(),document.body.appendChild(e));let n=null,a=cl(),i=()=>{a||(e.hidden=!1,n=setTimeout(o,6e3))},o=()=>{if(n&&clearTimeout(n),n=null,e.hidden=!0,!a){a=!0;try{localStorage.setItem(Ar,"1")}catch{}}};return e.addEventListener("click",r=>{r.target===e&&o()}),e.querySelector(".onboarding-dismiss")?.addEventListener("click",o),document.addEventListener("keydown",r=>{e.hidden||(r.key==="Escape"||r.key==="Enter")&&o()}),a||t(()=>setTimeout(i,800)),{show:()=>{a=!1,i()},dismiss:o}}function cl(){try{return localStorage.getItem(Ar)==="1"}catch{return!1}}function ul(){let t=document.createElement("div");t.id="onboarding",t.hidden=!0;let e=document.createElement("div");e.className="onboarding-card";let n=document.createElement("h2");n.textContent="Umbral Vision",e.appendChild(n);let a=document.createElement("p");a.style.cssText="margin: 0; font-size: 0.9rem; opacity: 0.75;",a.textContent="Atajos principales:",e.appendChild(a);let i=document.createElement("ul");i.className="onboarding-tips";for(let r of ll){let s=document.createElement("li");for(let l of r.keys){let u=document.createElement("kbd");u.textContent=l,s.appendChild(u)}let c=document.createElement("span");c.textContent=" "+r.text,s.appendChild(c),i.appendChild(s)}e.appendChild(i);let o=document.createElement("button");return o.className="uv-btn uv-btn-primary onboarding-dismiss",o.textContent="Entendido",e.appendChild(o),t.appendChild(e),t}var Er=["fluidFields","organicStructures","mathematicalForms","temporalVeil","tunnel","spiral","mandala","lineLattice","particles","waves","fractal","lightning","matrix","glitch","melt","fractalGlitch","waveGlitch","sacredGeometry","biomech","bioweb","dune","yinYang"],ml={fluidFields:"Fluid",organicStructures:"Organic",mathematicalForms:"Fractal",temporalVeil:"Temporal",tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",lineLattice:"L\xEDneas",particles:"Part\xEDculas",waves:"Olas",fractal:"\xC1rbol",lightning:"Rayo",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"\xC1rbol Glitch",waveGlitch:"Olas Glitch",sacredGeometry:"Geometr\xEDa",biomech:"Biomech",bioweb:"Bioweb",dune:"Duna",yinYang:"Yin Yang"},Tn={fluidFields:["Fluid Fields","Tejido de part\xEDculas sobre una membrana viva.","Fluid Fields"],organicStructures:["Organic Structures","Membranas topol\xF3gicas transl\xFAcidas.","Organic Structures"],mathematicalForms:["Mathematical Forms","Fractal volum\xE9trico raymarched.","Mathematical Forms"],temporalVeil:["Temporal Veil","Estelas que evolucionan desde su memoria.","Temporal Systems"],tunnel:["T\xFAnel","Elipses conc\xE9ntricas en c\xE1mara infinita.","Cl\xE1sico p5"],spiral:["Espiral","Crom\xE1tica en rotaci\xF3n continua.","Cl\xE1sico p5"],mandala:["M\xE1ndala","Simetr\xEDa radial en capas.","Cl\xE1sico p5"],lineLattice:["Ret\xEDcula de l\xEDneas","M\xE1ndala geom\xE9trica de l\xEDneas finas aditivas.","Kinetic Geometry"],particles:["Part\xEDculas","Campo de part\xEDculas reactivas.","Cl\xE1sico p5"],waves:["Olas","Ondas de frecuencia sobre el plano.","Cl\xE1sico p5"],fractal:["\xC1rbol fractal","Recursi\xF3n ramificada.","Cl\xE1sico p5"],lightning:["Rel\xE1mpago","\xC1rbol fractal de ramas el\xE9ctricas con glow.","Fractal Growth"],matrix:["Matrix","Lluvia de caracteres.","Cl\xE1sico p5"],glitch:["Glitch","Ruido, bandas y desplazamiento digital.","Cl\xE1sico p5"],melt:["Melt","Deriva y goteo vertical.","Cl\xE1sico p5"],fractalGlitch:["\xC1rbol Glitch","Fractal con interferencias.","Cl\xE1sico p5"],waveGlitch:["Olas Glitch","Ondas atravesadas por ruido.","Cl\xE1sico p5"],sacredGeometry:["Geometr\xEDa Sagrada","Flor de la vida y patrones.","Cl\xE1sico p5"],biomech:["Biomech","Estructuras org\xE1nicas y mec\xE1nicas.","Cl\xE1sico p5"],bioweb:["Bioweb","Red celular Voronoi con filamentos.","Organic Structures"],dune:["Duna","Dunas suaves en capas.","Cl\xE1sico p5"],yinYang:["Yin Yang","Dualidad en equilibrio.","Cl\xE1sico p5"]},Mr="umbral-vision:transition-interval",Sr="umbral-vision:playback-mode",Tr="umbral-vision:transition-type",ca="umbral-vision:visual-style";function dl(){let t={};for(let[e,n]of Object.entries(Jt)){let a=()=>({draw:()=>{}});a.preview=n.preview,a.isEngine=!0,a.label=n.label,t[e]=a}return{...dt,...t}}function Fr(t){return String(t).padStart(2,"0")}function fl(t){try{return new Date(t).toLocaleDateString("es-AR",{day:"2-digit",month:"short"})}catch{return""}}function hl(){let t=document.getElementById("panel"),e=document.getElementById("uv-dock");if(!t||!e)return null;yr();let n=dl(),a=Er.filter(A=>n[A]).concat(Object.keys(n).filter(A=>!Er.includes(A))),i=document.getElementById("thumbnails"),o=vr(window.location.search),r=n[o.effect]?o.effect:"fluidFields",s="auto";try{s=localStorage.getItem(Tr)||"auto"}catch{}let c="natural";try{c=localStorage.getItem(ca)||"natural"}catch{}let l={current:r,interval:o.interval||Number(localStorage.getItem(Mr))||10,transitionType:s,styleId:c,auto:!1,paused:!1};Jn(r,document.querySelector("#generator main"));let u=!X(r)||!!ii();u||(l.current="tunnel",Jn("tunnel",document.querySelector("#generator main")),Z("WebGL 2 no disponible: usando efectos p5")),o.params&&X(r)&&u&&Ft(o.params);let d=(A,F,O)=>{let G=document.getElementById(A);return G?(G.appendChild(ue(F,18)),G.setAttribute("aria-label",O),G):null};d("fullscreenBtn","expand","Pantalla completa"),d("uv-panel-btn","grid","Mostrar u ocultar panel"),d("uv-prev","prev","Efecto anterior"),d("uv-next","next","Efecto siguiente"),d("uv-play","pause","Pausar"),d("uv-strip-prev","chevron","Desplazar efectos"),d("uv-strip-next","chevron","Desplazar efectos"),document.getElementById("uv-strip-prev")?.classList.add("uv-flip"),d("lite-mode-btn","moon","Modo lite"),d("uv-save-preset","bookmark","Guardar preset"),d("capture-btn","camera","Descargar PNG"),d("share-btn","share","Compartir URL");let m=document.getElementById("uv-explore-btn");m&&!m.querySelector("svg")&&m.appendChild(ue("chevron",14));let p=t.querySelector(".panel-toggle");p&&p.appendChild(ue("chevron",14));let f=document.getElementById("micBtn");f&&!f.querySelector("svg")&&f.prepend(ue("mic",16));let y=document.getElementById("uv-play"),v=[t,e,document.querySelector(".uv-transport"),document.querySelector(".uv-topbar")].filter(Boolean),g=null,x=!1,h=!1,b=new URLSearchParams(window.location.search).has("uihold");function M(){let A=document.activeElement;return A?/^(INPUT|TEXTAREA|SELECT)$/.test(A.tagName)||A.isContentEditable:!1}function w(){return v.some(A=>A.matches(":hover"))}function E(){g&&clearTimeout(g),!(x||M()||b)&&(g=setTimeout(()=>{if(w()||M()){E();return}S(!0,!0)},4200))}function S(A,F=!1){x=!!A,document.body.classList.toggle("uv-immersive",x);for(let G of v)if(G!==t){try{G.inert=x}catch{}G.setAttribute("aria-hidden",String(x))}ge();let O=document.getElementById("uv-panel-btn");O&&O.setAttribute("aria-expanded",String(!x)),x?(g&&clearTimeout(g),T&&(T.hidden=!0),F&&!h&&(h=!0,Z("Interfaz oculta \xB7 mov\xE9 el mouse o toc\xE1 para volver",2600))):E()}function R(){x?S(!1):E()}for(let A of v)A.addEventListener("pointerenter",()=>{g&&clearTimeout(g)}),A.addEventListener("pointerleave",()=>E());for(let A of["pointermove","pointerdown","wheel","touchstart"])window.addEventListener(A,R,{passive:!0});window.addEventListener("keydown",A=>{A.key==="h"||A.key==="H"||R()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&E()});let P=document.getElementById("effect-params-host"),D=document.getElementById("uv-params-fallback"),z=qo(P,{emptyText:"Este efecto no expone par\xE1metros en vivo."}),W=$o(document.getElementById("audio-controls")),H=hr(),N=dr({limit:30,thumbnailStore:H}),B="hybrid";try{B=localStorage.getItem(Sr)||"hybrid"}catch{}let L=sr({mode:B,scenes:En(),noRepeatWindow:10,weights:{curated:.3,generated:.7}}),V=lr({playlist:L,intervalMs:l.interval*1e3,getAudio:()=>Oe(),onScene:A=>{A&&Se(A,{record:!0,silent:!0})}}),Y=document.createElement("section");Y.id="uv-scene-controls-host",Y.className="uv-scene-controls-host",P?.parentNode?P.parentNode.insertBefore(Y,P):t.querySelector(".panel-body")?.appendChild(Y);let re=mr(Y,{isFamilyAvailable:A=>A.renderer!=="webgl"||u,getState:()=>({scene:ee(),mode:L.mode,history:N.list({withThumbnails:!0}),transitionType:l.transitionType,styleId:l.styleId,familyId:se(ee()),variantId:ee()?.variant}),onTransitionChange:A=>{l.transitionType=A;try{localStorage.setItem(Tr,A)}catch{}Z(A==="auto"?"Transiciones autom\xE1ticas":`Transici\xF3n: ${A}`)},onStyleChange:A=>{l.styleId=A;try{localStorage.setItem(ca,A)}catch{}ie();let F=ee();F&&Se(F,{record:!1,styleId:A}),Z(A==="nocturne"?"Estilo Nocturne":"Estilo Natural")},onSelect:({familyId:A,variantId:F})=>{let O=Nt(A,F);if(!O)return;if(O.family.renderer==="webgl"&&!u){Z("WebGL 2 no disponible en este navegador");return}let G=ee(),J=G&&G.effect===O.effect?I({...G,variant:F}):I({effect:O.effect,variant:F,seed:G?.seed,palette:G?.palette,post:G?.post});Se(J,{transitionMs:"auto"})},onModeChange:A=>{L.setMode(A);try{localStorage.setItem(Sr,A)}catch{}l.auto&&Vt(),me()},onGenerate:()=>{let A=re.getSelection(),F=ra({familyId:A.familyId,variantId:A.variantId});Se(F,{record:!0}),Z("Escena generada")},onMutate:()=>{let A=ee();if(!A)return;let F=sa(A,{allowVariantChange:!0});Se(F,{record:!0}),Z("Escena mutada")},onSave:()=>{let A=ee();if(!A)return;let F=A.name||`${Tn[A.effect]?.[0]||A.effect} ${new Date().toLocaleDateString("es-AR")}`,O=(prompt("Nombre de la escena:",F)||"").trim();if(!O)return;ia(O,A);let G=N.push({...A,name:O});st(G.id),ht(),qt(),me(),Z(`Escena \u201C${O}\u201D guardada`)},onHistorySelect:A=>{let F=N.get(A);if(F){l.styleId=la(F.scene);try{localStorage.setItem(ca,l.styleId)}catch{}ie(),Se(F.scene,{silent:!0,applyStyle:!1})}},onHistorySave:A=>{let F=N.get(A);if(!F)return;let O=F.scene.name||`${Tn[F.scene.effect]?.[0]||F.scene.effect} ${new Date().toLocaleDateString("es-AR")}`,G=(prompt("Nombre del preset:",O)||"").trim();if(!G)return;let J=N.promote(A,G);J&&(ia(G,J),ht(),qt(),Z(`Preset \u201C${G}\u201D guardado`))}});function se(A){return wt(A)}function ie(){document.body.classList.toggle("uv-style-nocturne",l.styleId==="nocturne")}function ee(){try{return ea()}catch{return null}}function me(){let A=ee();re.refresh({scene:A,mode:L.mode,history:N.list({withThumbnails:!0}),transitionType:l.transitionType,styleId:l.styleId,familyId:se(A),variantId:A?.variant})}let de=0,fe=0;function st(A){if(!A||typeof document>"u"||document.visibilityState==="hidden")return;let F=++de;fe&&clearTimeout(fe);let O=(J=0)=>{if(F!==de)return;let Fe=br({maxWidth:160,maxHeight:100,quality:.6});if(Fe){N.attachThumbnail(A,Fe)&&me();return}J<1&&(fe=setTimeout(()=>O(J+1),600))},G=(J=0)=>{if(F!==de)return;let Fe=X(l.current),ct=Fe?ta():null;if(Fe&&ct?.transitioning&&J<30){fe=setTimeout(()=>G(J+1),150);return}fe=setTimeout(()=>{F===de&&(typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>requestAnimationFrame(()=>O(0))):O(0))},Fe?80:900)};G()}function ht(){L.setScenes(En()),me()}function Se(A,F={}){if(!A)return null;if(!u&&X(A.effect))return Z("WebGL 2 no disponible en este navegador"),null;let O=F.applyStyle===!1?null:F.styleId||l.styleId,G=O?ur(A,O):A,J={};F.transitionMs!=null&&(J.transitionMs=F.transitionMs);let Fe=F.transitionType||(l.transitionType!=="auto"?l.transitionType:null);Fe&&(J.transitionType=Fe);let ct=ai(G,J);if(!ct)return null;if(l.current=ct.effect,ce&&ce.highlight(ct.effect),F.record){let gt=N.push(ct);st(gt.id)}return _e(),me(),ct}let kt=[...t.querySelectorAll("[data-uv-tab]")],_=[...t.querySelectorAll("[data-uv-panel]")];function K(A){for(let F of kt){let O=F.dataset.uvTab===A;F.setAttribute("aria-selected",String(O)),F.tabIndex=O?0:-1}for(let F of _)F.hidden=F.dataset.uvPanel!==A;A==="presets"&&qt()}kt.forEach(A=>A.addEventListener("click",()=>K(A.dataset.uvTab)));function ge(){let A=x||t.classList.contains("is-hidden");try{t.inert=A}catch{}t.setAttribute("aria-hidden",String(A)),document.body.classList.toggle("uv-panel-open",!A)}function C(A){t.classList.toggle("is-hidden",!A);let F=document.getElementById("uv-panel-btn");F&&F.setAttribute("aria-expanded",String(A)),ge()}document.getElementById("uv-panel-btn")?.addEventListener("click",()=>{C(t.classList.contains("is-hidden"))}),p?.addEventListener("click",()=>C(!1));let T=document.getElementById("uv-explore-menu"),U=()=>{if(!T)return;let A=T.hidden;T.hidden=!A,m?.setAttribute("aria-expanded",String(A))};m?.addEventListener("click",A=>{A.stopPropagation(),U()}),document.addEventListener("click",()=>{T&&!T.hidden&&(T.hidden=!0,m?.setAttribute("aria-expanded","false"))}),document.addEventListener("keydown",A=>{A.key==="Escape"&&T&&!T.hidden&&(T.hidden=!0,m?.setAttribute("aria-expanded","false"))}),T?.querySelectorAll("[data-uv-tab-target]").forEach(A=>{A.addEventListener("click",()=>{C(!0),K(A.dataset.uvTabTarget),T.hidden=!0})});let ce=i?Vo(i,n,A=>ye(A),{labels:ml,order:a,classicNames:lo()}):null,we=document.getElementById("uv-effect-count");we&&(we.textContent=String(a.length)),ce&&ce.highlight(l.current),document.getElementById("uv-strip-prev")?.addEventListener("click",()=>{i?.scrollBy({left:-260,behavior:"smooth"})}),document.getElementById("uv-strip-next")?.addEventListener("click",()=>{i?.scrollBy({left:260,behavior:"smooth"})});function ye(A){if(n[A]){if(!u&&X(A)){Z("WebGL 2 no disponible en este navegador");return}Se(I({effect:A,variant:Le(A)}),{record:!1}),l.auto&&Vt()}}function Ge(A){let F=a.indexOf(l.current),O=a[(F+A+a.length)%a.length];ye(O)}function _e(){let A=Tn[l.current]||[l.current,"","\u2014"],F=a.indexOf(l.current);Te("uv-effect-index",`${Fr(F+1)} / ${Fr(a.length)}`),Te("uv-effect-title",A[0]),Te("uv-effect-desc",A[1]),Te("uv-info-family",A[2]),Te("uv-info-renderer",X(l.current)?"WebGL 2":"p5 \xB7 Canvas 2D"),z&&z.refresh(l.current),D&&(D.hidden=X(l.current)),ma()}document.getElementById("uv-prev")?.addEventListener("click",()=>Ge(-1)),document.getElementById("uv-next")?.addEventListener("click",()=>Ge(1));function He(){y&&(y.replaceChildren(ue(l.paused?"play":"pause",18)),y.setAttribute("aria-label",l.paused?"Reanudar":"Pausar"),y.classList.toggle("is-paused",l.paused),document.getElementById("uv-live")?.classList.toggle("is-paused",l.paused))}y?.addEventListener("click",()=>{l.paused=Bo(!l.paused),He()});let Ie=document.getElementById("autoTransition"),qe=document.getElementById("transitionInterval"),lt=document.getElementById("transitionIntervalValue");qe&&(qe.value=String(l.interval),lt&&(lt.textContent=`${l.interval}s`),qe.addEventListener("input",()=>{l.interval=Number(qe.value),lt&&(lt.textContent=`${l.interval}s`);try{localStorage.setItem(Mr,String(l.interval))}catch{}V.setIntervalMs(l.interval*1e3),l.auto&&Vt()}));function Vt(){if(V.setIntervalMs(l.interval*1e3),V.stop(),L.mode==="curated"&&L.getState().scenes===0){Oo(l.interval*1e3,a,ye);return}V.start()}function nn(A){l.auto=A,Ie&&(Ie.checked=A),A?Vt():(V.stop(),oi())}Ie?.addEventListener("change",()=>nn(Ie.checked)),Wo(document.getElementById("audio-spectrum")).start();let tt={on:!1};function We(){if(!f)return;f.classList.toggle("is-on",tt.on),f.setAttribute("aria-pressed",String(tt.on)),f.closest(".uv-audio")?.classList.toggle("is-on",tt.on);let A=f.querySelector("[data-uv-mic-label]");A&&(A.textContent=tt.on?"Mic ON":"Audio")}f?.addEventListener("click",async()=>{if(tt.on)await wi(),tt.on=!1,We();else try{await Ai(),tt.on=!0,We(),Z("Micr\xF3fono activo")}catch{f.classList.add("is-error"),setTimeout(()=>f.classList.remove("is-error"),1200),Z("No se pudo acceder al micr\xF3fono")}}),We();function Ct(){let A=document.getElementById("lite-mode-btn");if(!A)return;let F=Ze();A.classList.toggle("is-on",F),A.setAttribute("aria-pressed",String(F))}document.getElementById("lite-mode-btn")?.addEventListener("click",()=>{ro(!Ze()),Ct(),Z(`Modo lite ${Ze()?"activo":"desactivado"}`),setTimeout(ma,700)}),Ct();let pt=document.getElementById("preset-name"),je=document.getElementById("preset-list");function Rr(){let A=ee();return{effect:l.current,interval:l.interval,audioEnabled:oe().enabled,params:X(l.current)?tn():null,scene:A}}function kr(){let A=`${Tn[l.current]?.[0]||l.current} ${new Date().toLocaleDateString("es-AR")}`,F=(pt?.value||"").trim()||A,O=si(F,Rr());if(!O){Z("No se pudo guardar el preset");return}pt&&(pt.value=""),ht(),qt(),Z(`Preset \u201C${O.name}\u201D guardado`)}document.getElementById("preset-save")?.addEventListener("click",kr),document.getElementById("uv-save-preset")?.addEventListener("click",()=>{C(!0),K("presets"),pt?.focus()});let ua=document.createElement("div");ua.className="uv-preset-pack";let Gt=document.createElement("button");Gt.type="button",Gt.className="uv-btn uv-btn-quiet",Gt.id="uv-pack-export",Gt.textContent="Exportar pack";let Ht=document.createElement("button");Ht.type="button",Ht.className="uv-btn uv-btn-quiet",Ht.id="uv-pack-import",Ht.textContent="Importar pack";let nt=document.createElement("input");nt.type="file",nt.accept="application/json",nt.hidden=!0,nt.id="uv-pack-file",ua.append(Gt,Ht,nt),je?.parentNode&&je.parentNode.insertBefore(ua,je),Gt.addEventListener("click",()=>{let A=En();if(A.length===0){Z("Todav\xEDa no hay escenas para exportar");return}let F=Zo(A,{name:"Umbral Vision"}),O=new Blob([Jo(F)],{type:"application/json"}),G=URL.createObjectURL(O),J=document.createElement("a"),Fe=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);J.href=G,J.download=`umbral-vision-pack-${Fe}.json`,document.body.appendChild(J),J.click(),J.remove(),setTimeout(()=>URL.revokeObjectURL(G),1e3),Z(`Pack exportado (${A.length} escenas)`)}),Ht.addEventListener("click",()=>nt.click()),nt.addEventListener("change",async()=>{let A=nt.files&&nt.files[0];if(A)try{let F=await A.text(),O=er(F,En().map(G=>G.id));O.scenes.forEach((G,J)=>{ia(G.name||`Importada ${J+1}`,G)}),ht(),qt(),Z(`Pack: ${O.added} agregadas \xB7 ${O.skipped} omitidas \xB7 ${O.failed} fallidas`)}catch(F){console.error("No se pudo importar el pack:",F),Z("No se pudo importar el pack")}finally{nt.value=""}});function qt(){if(!je)return;je.replaceChildren();let A=Ko();if(A.length===0){let F=document.createElement("p");F.className="uv-preset-empty",F.textContent="Todav\xEDa no hay presets. Guard\xE1 la configuraci\xF3n actual.",je.appendChild(F);return}for(let F of A){let O=document.createElement("div");O.className="uv-preset-item";let G=document.createElement("button");G.type="button",G.className="uv-preset-load";let J=document.createElement("b");J.textContent=F.name;let Fe=document.createElement("span"),ct=Tn[F.state?.effect]?.[0]||F.state?.effect||"\u2014";Fe.textContent=`${ct} \xB7 ${fl(F.createdAt)}`,G.append(J,Fe),G.addEventListener("click",()=>Cr(F));let gt=document.createElement("button");gt.type="button",gt.className="uv-btn uv-btn-icon uv-preset-delete",gt.setAttribute("aria-label",`Eliminar ${F.name}`),gt.appendChild(ue("trash",14)),gt.addEventListener("click",()=>{Yo(F.id),ht(),qt(),Z("Preset eliminado")}),O.append(G,gt),je.appendChild(O)}}function Cr(A){if(!(!A||!A.state)){if(A.state.scene){l.styleId=la(A.state.scene);try{localStorage.setItem(ca,l.styleId)}catch{}ie(),Se(A.state.scene,{silent:!0,applyStyle:!1})}else n[A.state.effect]&&(ye(A.state.effect),X(A.state.effect)&&A.state.params&&(Ft(A.state.params),z?.refresh(A.state.effect)));A.state.interval&&(l.interval=A.state.interval,qe&&(qe.value=String(l.interval)),lt&&(lt.textContent=`${l.interval}s`)),Z(`Preset \u201C${A.name}\u201D cargado`)}}document.getElementById("capture-btn")?.addEventListener("click",async()=>{let A=await pr();Z(A?"PNG descargado":"No se pudo capturar el frame")}),document.getElementById("share-btn")?.addEventListener("click",async()=>{(await gr({effect:l.current,interval:l.interval,audio:oe().enabled,params:X(l.current)?tn():null,scene:ee()})).method==="clipboard"?Z("URL copiada"):Z("No se pudo copiar la URL")}),document.getElementById("fullscreenBtn")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}),document.addEventListener("fullscreenchange",()=>{let A=document.getElementById("fullscreenBtn");A&&(A.replaceChildren(ue(document.fullscreenElement?"collapse":"expand",18)),A.setAttribute("aria-label",document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa"))});function Te(A,F){let O=document.getElementById(A);O&&(O.textContent=F)}function ma(){let A=ta(),F=X(l.current),O=No(),G=O&&(O.getAvg?.()||O.getInstant?.())||0;Te("uv-fps",`${Math.round(G)} FPS`),Te("uv-backend",F?"GPU":"P5"),Te("uv-info-fps",A?`${A.fps.toFixed(1)}`:Math.round(G).toString()),F&&A?(Te("uv-info-res",`${A.width}\xD7${A.height}`),Te("uv-info-quality",A.quality),Te("uv-info-particles",A.activeParticles>0?A.activeParticles.toLocaleString("es-AR"):"\u2014")):(Te("uv-info-res",`${window.innerWidth}\xD7${window.innerHeight}`),Te("uv-info-quality",Ze()?"lite":"high"),Te("uv-info-particles","\u2014"))}setInterval(ma,600),setInterval(()=>W.refresh(),120),xr({selectByIndex:A=>{a[A]&&ye(a[A])},prevEffect:()=>Ge(-1),nextEffect:()=>Ge(1),toggleAuto:()=>nn(!l.auto),toggleFullscreen:()=>document.getElementById("fullscreenBtn")?.click(),toggleMic:()=>f?.click(),togglePanel:()=>S(!x),toggleOnboarding:()=>document.getElementById("onboarding")?.removeAttribute("hidden"),togglePause:()=>y?.click()}),window.matchMedia&&window.matchMedia("(max-width: 720px)").matches&&C(!1),nn(!1),l.paused=_o(),He(),_e();let Fn=ee(),gi=Fn?la(Fn):"natural";return gi!=="natural"?l.styleId=gi:l.styleId!=="natural"&&Fn&&Se(Fn,{record:!1,transitionMs:0}),ie(),me(),N.hydrateThumbnails().then(A=>{A>0&&me()}),K("params"),ge(),new URLSearchParams(window.location.search).has("nointro")||wr({onFirstFrame:A=>requestAnimationFrame(()=>requestAnimationFrame(A))}),E(),typeof window<"u"&&(window.UV_STUDIO={getEngine:ii,getScene:ea,setScene:ai,getEngineStats:ta,getState:()=>({...l,immersive:x})}),{selectEffect:ye,openTab:K,setImmersive:S,getState:()=>({...l,immersive:x}),refresh:_e}}if(typeof window<"u"&&document.getElementById("uv-dock")&&!window.__UV_NO_AUTO_INIT__){let t=()=>{window.__UV_STUDIO_MOUNTED__||(window.__UV_STUDIO_MOUNTED__=!0,hl())};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t):t()}export{hl as mountStudioUI};

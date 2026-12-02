var uo=Object.defineProperty;var mo=(e,t,n)=>t in e?uo(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Ye=(e,t,n)=>mo(e,typeof t!="symbol"?t+"":t,n);function Jt(e,t,n=parseFloat){let a=document.getElementById(e);if(!a)return t;let r=n(a.value);return isNaN(r)?t:r}function mt(e,t=.1){return Math.random()<t?(Math.random()-.5)*2:0}function oa(e,t,n,a=.1,r=10){return Math.sin((e+t)*.1+n*a)*r}function sa(e,t,n=1){return Math.sin(e*.05+t*.1)*n*20}function wn(e,t,n,a=.01){let r=Math.sin(e*a+n)*.5,i=Math.cos(t*a+n*.7)*.5;return(r+i)*50}var la={sync:{mode:"grid",bpm:"auto",fallbackBpm:128,minBpm:80,maxBpm:180,visualLatencyMs:28},kick:{rangeHz:[35,120],refractoryMs:180,threshold:1.55,minFlux:.006,sensitivity:1,depth:.7,decaySec:1.5,spring:18,damping:4.5,cameraDolly:.03,bloomPulse:.18},bassBody:{attackMs:80,releaseMs:800,scale:.05},midFlow:{attackMs:120,releaseMs:600,twist:.22,waveSpeed:.8,waveAmp:.12},highShimmer:{attackMs:15,releaseMs:180,porosity:.5,microDisplace:.012},volume:{exposure:.2,bloom:.15},dynamics:{autoGain:.6,floor:.04},agc:{autoGain:.6,floor:.03,decay:.996,onsetThreshold:1.6,onsetMinFlux:.0015,refractoryMs:140},feedback:{amount:.25,decay:.92,zoom:.5,rotation:.3,warp:.5,bassZoom:.35,midRotation:.4,kickDecay:.035,highWarp:.25},effects:{fluidFields:{kick:1,body:.7,mid:.9,high:1},organicStructures:{kick:1,body:.8,mid:1,high:1},mathematicalForms:{kick:1,body:.5,mid:.8,high:.8},temporalVeil:{kick:1,body:.6,mid:.9,high:.8}}},lr="umbral-vision:audio-map",nt=ca(la),Gt=cr();function ca(e){return JSON.parse(JSON.stringify(e))}function Ft(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function en(e,t){if(!Ft(t))return e;for(let[n,a]of Object.entries(t))Ft(a)&&Ft(e[n])?en(e[n],a):a!==void 0&&(e[n]=Array.isArray(a)?a.slice():a);return e}function cr(){try{if(typeof localStorage>"u")return{};let e=localStorage.getItem(lr),t=e?JSON.parse(e):{};return Ft(t)?t:{}}catch{return{}}}function ur(){try{if(typeof localStorage>"u")return;localStorage.setItem(lr,JSON.stringify(Gt))}catch{}}function ua(){return nt=ca(la),en(nt,Gt),nt}ua();async function fo(e=null){let t=null;if(typeof window<"u"&&typeof window.fetch=="function")try{let a=e||new URL("./audio-map.json",import.meta.url).href,r=await window.fetch(a,{cache:"no-cache"});r.ok&&(t=await r.json())}catch{}let n=typeof window<"u"?window.UV_AUDIO_MAP:null;return Gt=cr(),nt=ca(la),Ft(t)&&en(nt,t),Ft(n)&&en(nt,n),en(nt,Gt),nt}function te(){return nt}function Ht(e,t){let n=String(e).split("."),a=Gt;for(let r=0;r<n.length-1;r++){let i=n[r];Ft(a[i])||(a[i]={}),a=a[i]}return a[n[n.length-1]]=t,ur(),ua()}function mr(){return Gt={},ur(),ua()}typeof window<"u"&&typeof window.fetch=="function"&&fo();var Oe=null,Ee=null,tn=null,Mn=null,ze=null,Ue=null,Xe=null,rn=0,on=!1,Rn=2048,ho=.35,po=.045,go=.22,ma=.012,da=.09,vo=.035,bo=.16,Sn=30,va=32,Pe={bass:[20,160],mid:[160,2e3],high:[2e3,12e3]},k={enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,flux:0,bassBody:0,midFlow:0,highShimmer:0,bassFast:0,midFast:0,highFast:0,bassSlow:0,midSlow:0,highSlow:0,waveRms:0,transient:0,bassOnset:!1,midOnset:!1,highOnset:!1,kick:0,kickFlash:0,kickTrigger:!1,kickStrength:0,kickOnset:!1,kickInterval:0,kickFlux:0,kickEnergy:0,bpm:0,beatPhase:0,tempoConfidence:0,syncMode:"grid"},An=.12,Kt={bass:.12,mid:.12,high:.12},nn={bass:.001,mid:.001,high:.001},me=0,ba=new Float32Array(Sn),Tn=0,Rt=0,$t=0,ya=-10,xa=new Float32Array(va),Fn=0,kt=0,dt=-10,an={bass:-10,mid:-10,high:-10},Ea=0,wa=0,kn=-10,jt=0,Wt=0,Ct=[],Pt=0,Sa=0,ft=0,ht=[],Ma=null;function fa(e,t,n){let a=Math.max(0,Math.floor(t)),r=Math.min(e.length,Math.max(a+1,Math.ceil(n))),i=0;for(let s=a;s<r;s++)i+=e[s];return i/(r-a)/255}function yo(e,t=44100,n=Rn){if(!e||e.length===0)return{bass:0,mid:0,high:0,rms:0};let a=e.length,r=t/n,i=l=>l/r,s=0;for(let l=0;l<a;l++){let f=e[l]/255;s+=f*f}let o=Math.min(1,Math.sqrt(s/a)*1.6),c={bass:[i(Pe.bass[0]),i(Pe.bass[1])],mid:[i(Pe.mid[0]),i(Pe.mid[1])],high:[i(Pe.high[0]),i(Pe.high[1])]};return{bass:fa(e,c.bass[0],c.bass[1]),mid:fa(e,c.mid[0],c.mid[1]),high:fa(e,c.high[0],c.high[1]),rms:o}}function xo(e){if(!e.length)return 0;let t=e.slice().sort((a,r)=>a-r),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2}function Eo(e,t){return e.length?e.reduce((n,a)=>n+Math.abs(a-t),0)/e.length:0}function Ce(e,t,n,a=po,r=go){let i=t>e?a:r,s=1-Math.exp(-Math.max(0,n)/Math.max(.001,i));return e+(t-e)*s}function qt(e,t){let n=Number(e);return Number.isFinite(n)&&n>0?n/1e3/3:t}function at(e,t,n){return Math.min(n,Math.max(t,e))}function wo(e,t,n){let a=Math.pow(.996,Math.max(0,t)*60);An=Math.max(e,An*a);let r=at(Number(n.dynamics?.autoGain??.6),0,1),i=Math.max(.01,Number(n.dynamics?.floor??.04));return Math.max(An*(1-r*.35),i)}function ha(e,t,n,a){let r=Number(a.agc?.decay??.996),i=Math.pow(r,Math.max(0,n)*60);Kt[e]=Math.max(t,Kt[e]*i);let s=at(Number(a.agc?.autoGain??a.dynamics?.autoGain??.6),0,1),o=Math.max(.008,Number(a.agc?.floor??a.dynamics?.floor??.03));return Math.max(Kt[e]*(1-s*.35),o)}function Cn(){k.enabled=!1;for(let e of Object.keys(k))e==="syncMode"?k[e]="grid":e==="kickTrigger"||e==="kickOnset"||e==="enabled"||e.endsWith("Onset")?k[e]=!1:k[e]=0;An=.12,Kt.bass=.12,Kt.mid=.12,Kt.high=.12,nn.bass=.001,nn.mid=.001,nn.high=.001,rn=0,Ue&&Ue.fill(128),me=0,Tn=0,Rt=0,ba.fill(0),$t=0,ya=-10,Fn=0,kt=0,xa.fill(0),dt=-10,an.bass=-10,an.mid=-10,an.high=-10,Ea=0,wa=0,kn=-10,jt=0,Wt=0,Ct.length=0,Pt=0,Sa=0,ft=0,ht=[],Ma=null,Xe&&Xe.fill(0)}function Mo(e,t){let n=te(),a=Number(n.sync?.minBpm??80),r=Number(n.sync?.maxBpm??180),i=60/r,s=60/a;if(t<i||t>s)return;Ct.push(t),Ct.length>8&&Ct.shift();let o=xo(Ct);Pt=o>0?at(60/o,a,r):0;let c=o>0?Eo(Ct,o)/o:1,l=at(Ct.length/4,0,1);Sa=at((1-c*7)*l,0,1)}function pa(e){let t=e.sync?.bpm;return typeof t=="number"&&Number.isFinite(t)?at(t,Number(e.sync?.minBpm??80),Number(e.sync?.maxBpm??180)):Pt||Number(e.sync?.fallbackBpm??128)}function ga(e,t,n){let a=Math.max(0,Number(n.sync?.visualLatencyMs??28))/1e3;ht.push({at:t+a,strength:at(e,0,1)}),ht.length>8&&ht.shift()}function So(e,t){kn=t,jt=e,Wt=1,k.kick=e,k.kickFlash=1,k.kickTrigger=!0,k.kickStrength=e}function Ao(e){if(!ht.length)return;let t=[];if(ht=ht.filter(n=>n.at<=e?(t.push(n),!1):!0),t.length){let n=t.reduce((a,r)=>r.strength>a.strength?r:a);So(n.strength,e)}}function To(e){let t=te(),n=Ee.context?.sampleRate||44100,a=Ee.fftSize||Rn,r=yo(ze,n,a);k.syncMode=t.sync?.mode||"grid",k.kickTrigger=!1,k.kickOnset=!1,k.syncMode!==Ma&&(ht=[],ft=0,Ma=k.syncMode);let i=ze.length,s=n/a,o=(I,K)=>[Math.max(1,Math.floor(I/s)),Math.min(i-1,Math.ceil(K/s))],c=o(Pe.bass[0],Pe.bass[1]),l=o(Pe.mid[0],Pe.mid[1]),f=o(Pe.high[0],Pe.high[1]),d=ha("bass",r.bass,e,t),m=ha("mid",r.mid,e,t),p=ha("high",r.high,e,t),u=wo(Math.max(r.bass,r.mid,r.high),e,t),g=(I,K)=>Math.min(1.5,I/K*.7+I/u*.3),E=g(r.bass,d),v=g(r.mid,m),x=g(r.high,p);k.rms=Ce(k.rms,Math.min(1.5,r.rms*2.6),e,vo,bo),k.bass=Ce(k.bass,E,e),k.mid=Ce(k.mid,v,e),k.high=Ce(k.high,x,e),k.bassFast=Ce(k.bassFast,E,e,ma,da),k.midFast=Ce(k.midFast,v,e,ma,da),k.highFast=Ce(k.highFast,x,e,ma,da),k.bassBody=Ce(k.bassBody,E,e,qt(t.bassBody?.attackMs,.06),qt(t.bassBody?.releaseMs,.6)),k.midFlow=Ce(k.midFlow,v,e,qt(t.midFlow?.attackMs,.08),qt(t.midFlow?.releaseMs,.5)),k.highShimmer=Ce(k.highShimmer,x,e,qt(t.highShimmer?.attackMs,.02),qt(t.highShimmer?.releaseMs,.18)),k.bassSlow=k.bassBody,k.midSlow=k.midFlow,k.highSlow=k.highShimmer;let h=0,y=0;if(Ue&&Ue.length){let I=0;for(let K=0;K<Ue.length;K++){let fe=(Ue[K]-128)/128;I+=fe*fe;let C=Math.abs(fe);C>y&&(y=C)}h=Math.sqrt(I/Ue.length)}let S=Math.max(0,h-rn);rn=h,k.waveRms=Ce(k.waveRms,Math.min(1,h*3.5),e,.02,.12),k.transient=Ce(k.transient,Math.min(1,S*18+y*.08),e,.01,.1),k.energy=k.bass*.55+k.mid*.3+k.high*.15,k.level=Math.min(1,k.rms*1.15+k.energy*.22);let w=0,M=0,A=0,R=0,L=0,O=0,V=Number(t.kick?.rangeHz?.[0]??35),W=Number(t.kick?.rangeHz?.[1]??120),q=Math.max(1,Math.floor(V/s)),B=Math.min(i-1,Math.ceil(W/s));if(Xe&&Xe.length===i)for(let I=0;I<i;I++){let K=ze[I]-Xe[I];K>0&&(w+=K,I>=q&&I<=B&&(M+=K),I>=c[0]&&I<=c[1]?R+=K:I>=l[0]&&I<=l[1]?L+=K:I>=f[0]&&I<=f[1]&&(O+=K)),Xe[I]=ze[I]}else{Xe=new Float32Array(i);for(let I=0;I<i;I++)Xe[I]=ze[I]}let _=Math.max(1.25,Number(t.agc?.onsetThreshold??1.6)),P=Math.max(5e-4,Number(t.agc?.onsetMinFlux??.0015)),U=Math.max(.06,Number(t.agc?.refractoryMs??140)/1e3),Y={bass:R/Math.max(1,c[1]-c[0]+1)/255*5.5,mid:L/Math.max(1,l[1]-l[0]+1)/255*4.2,high:O/Math.max(1,f[1]-f[0]+1)/255*4.8};for(let I of["bass","mid","high"]){let K=Y[I],fe=nn[I],C=K>fe*_&&K>P&&me-an[I]>U;k[`${I}Onset`]=C,C&&(an[I]=me),nn[I]=fe*.92+K*.08}for(let I=q;I<=B;I++)A+=ze[I];A=A/Math.max(1,B-q+1)/255;let ae=A-wa;wa=A,w=w/i/255*3.2,M=M/Math.max(1,B-q+1)/255*6.5,ba[Tn]=w,Tn=(Tn+1)%Sn,Rt<Sn&&Rt++;let re=0;for(let I=0;I<Rt;I++)re+=ba[I];re=Rt>0?re/Rt:0,$t*=Math.exp(-e/.14),$t<.001&&($t=0),Rt===Sn&&w>re*1.55&&w>.012&&me-ya>.12&&($t=1,ya=me),k.beat=$t,xa[Fn]=M,Fn=(Fn+1)%va,kt<va&&kt++;let ee=0;for(let I=0;I<kt;I++)ee+=xa[I];ee=kt>0?ee/kt:0;let Z=Math.max(1.05,Number(t.kick?.threshold??1.55)),le=Math.max(.001,Number(t.kick?.minFlux??.006)),ce=Pt>0?60/pa(t):0,ue=Math.max(Math.max(.05,Number(t.kick?.refractoryMs??180)/1e3),ce*.85),Ze=at(Number(t.kick?.sensitivity??1),.2,4);if(kt>=6&&M>ee*Z/Ze&&M>le&&A>.04&&ae>.025&&me-dt>ue){let I=at(.35+M/Math.max(.001,ee*Z)*.45+A*.5,.35,1),K=me-dt;if(dt>=0){let fe=60/Number(t.sync?.maxBpm??180),C=60/Number(t.sync?.minBpm??80),T=K;for(;T>0&&T<fe;)T*=2;for(;T>C;)T/=2;K=T,k.kickInterval=K,Mo(me,K)}k.kickOnset=!0,dt=me,Ea=I,(t.sync?.mode==="kick"||t.sync?.mode==="grid"&&!Pt)&&ga(I,me,t)}if(t.sync?.mode==="grid"&&(Pt>0||typeof t.sync?.bpm=="number")){let I=60/pa(t);(!ft||ft<me-I*2)&&(ft=(dt>=0?dt:me)+I);let K=0;for(;me>=ft&&K<2;){let fe=me-dt,C=fe<I*1.45?Math.max(.4,Ea*(1-fe/(I*2))):.35;ga(C,ft,t),ft+=I,K++}}let we=Math.max(.15,Number(t.kick?.decaySec??1.5));jt*=Math.exp(-e/we),jt<.001&&(jt=0),Wt*=Math.exp(-e/.18),Wt<.001&&(Wt=0),Ao(me),k.kick=jt,k.kickFlash=Wt,k.kickFlux=M,k.kickEnergy=A;let At=pa(t);k.bpm=Pt>0||typeof t.sync?.bpm=="number"?Math.round(At*10)/10:0,k.tempoConfidence=typeof t.sync?.bpm=="number"?1:Sa,k.beatPhase=k.bpm>0&&kn>=0?(me-kn)/(60/k.bpm)%1:0,k.flux=w,k.enabled=!0,me+=e}async function dr(){if(on)return!0;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("getUserMedia no est\xE1 disponible en este navegador");let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(Mn=e,!Oe||Oe.state==="closed"){let t=window.AudioContext||window.webkitAudioContext;Oe=new t}return Oe.state==="suspended"&&await Oe.resume(),Ee=Oe.createAnalyser(),Ee.fftSize=Rn,Ee.smoothingTimeConstant=ho,ze=new Uint8Array(Ee.frequencyBinCount),Ue=new Uint8Array(Ee.fftSize||Rn),Xe=null,rn=0,tn=Oe.createMediaStreamSource(e),tn.connect(Ee),on=!0,Cn(),!0}function Pn(e=1/60){if(!on||!Ee||!ze){k.enabled&&Cn();return}try{Ee.getByteFrequencyData(ze),Ue&&typeof Ee.getByteTimeDomainData=="function"&&Ee.getByteTimeDomainData(Ue),To(Math.min(.1,Math.max(.001,e)))}catch{Cn()}}async function fr(){if(on=!1,tn){try{tn.disconnect()}catch{}tn=null}if(Ee){try{Ee.disconnect()}catch{}Ee=null}if(Mn){try{Mn.getTracks().forEach(e=>e.stop())}catch{}Mn=null}if(Oe&&Oe.state!=="closed")try{await Oe.close()}catch{}Oe=null,ze=null,Ue=null,Xe=null,rn=0,Cn()}function ne(){return{enabled:on,level:k.level,kick:k.kick,bpm:k.bpm,mode:k.syncMode}}function Le(){return k}function hr(){return ze}var rt={tunnel:e=>{let t=0;return{draw:()=>{let{enabled:n,level:a}=ne(),r=Jt("ellipseCount",100,parseInt),i=Jt("ellipseSpacing",10),s=Jt("angleIncrement",.05),o=Jt("ellipseSizeFactor",1),c=s,l=o,f=1;n&&a>.01&&(c=s*(1+a*3),l=o*(1+a*2),f=1+a*4),e.strokeWeight(f),e.colorMode(e.HSB,360,100,100);let d=200,m=a*30,p=40+a*30,u=30+a*40;e.stroke((d+m)%360,p,u),e.background(0,8),e.translate(e.width/2,e.height/2);for(let g=0;g<r;g++){let E=g*i,v=t+g*.1,x=E*l;if(n&&a>.01){let h=Math.sin(v+t*2)*a*30;x+=h}e.ellipse(E*Math.cos(v),E*Math.sin(v),x,x)}t+=c}}},spiral:e=>{let t=0;return{draw:()=>{let{enabled:n,level:a}=ne();e.background(0,5),e.translate(e.width/2,e.height/2);let r=300,i=Math.min(e.width,e.height)*.45,s=n&&a>.01?1+a*1.5:1;for(let o=0;o<r;o++){let c=o/r*Math.PI*12+t*s,l=o/r*i,f=2+Math.sin(c*3+t)*1.5,d=(220+c*20+t*15)%360,m=25+a*25,p=20+a*35;e.stroke(d,m,p),e.strokeWeight(1+a*2),e.noFill(),e.ellipse(l*Math.cos(c),l*Math.sin(c),f,f)}t+=.02*s}}},mandala:e=>{let t=0,n=12,a=6,r=6,i=Math.PI*2,s=i/r,o=new Float32Array(r),c=new Float32Array(r);for(let l=0;l<r;l++)o[l]=Math.cos(s*l),c[l]=Math.sin(s*l);return{draw:l=>{let f=!!(l&&l.isLite),d=l?.variant==="flower",m=d?f?5:9:f?a:n,{enabled:p,level:u}=ne();e.background(0,8),e.push(),e.translate(e.width/2,e.height/2);let g=p&&u>.01?1+u*1.2:1;t+=(d?.01:.008)*g;let E=new Array(m);for(let v=0;v<m;v++)E[v]=d?6+v*2:8+v*3;for(let v=0;v<m;v++){let x=t*(1+v*(d?.12:.08)),h=d?26+v*30:40+v*35,y=E[v],S=i/y;e.push(),e.rotate(x);for(let w=0;w<y;w++){let M=S*w,A=Math.cos(M),R=Math.sin(M),L=h*A,O=h*R,V=(d?15:20)+Math.sin(x*2+w)*(d?7:10),W=u*15,q=(V+W)/2,B=d?(300+v*16+w*12+t*40)%360:(180+v*15+w*10+t*30)%360,_=(d?42:30)+u*20,P=(d?30:25)+u*30;e.fill(B,_,P),e.stroke(B,_+10,P+10),e.strokeWeight(.5),e.push(),e.translate(L,O),e.rotate(M),e.beginShape();for(let U=0;U<r;U++)e.vertex(q*o[U],q*c[U]);e.endShape(e.CLOSE),e.pop()}e.pop()}e.pop()}}},particles:e=>{let t=[],n=!1;return{draw:()=>{let{enabled:a,level:r}=ne();if(!n){for(let o=0;o<150;o++)t.push({x:Math.random()*e.width,y:Math.random()*e.height,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,size:Math.random()*5+2,hue:Math.random()*360});n=!0}e.background(0,12);let i=a&&r>.01?1+r*2:1;for(let s=0;s<t.length;s++){let o=t[s];o.x+=o.vx*i,o.y+=o.vy*i,(o.x<0||o.x>e.width)&&(o.vx*=-1),(o.y<0||o.y>e.height)&&(o.vy*=-1),o.x=e.constrain(o.x,0,e.width),o.y=e.constrain(o.y,0,e.height);let c=o.size*(1+r*1.5);o.hue=(o.hue+1.5*i)%360;let l=(200+o.hue*.3)%360,f=20+r*15,d=15+r*25;e.fill(l,f,d),e.noStroke(),e.ellipse(o.x,o.y,c,c);for(let m=s+1;m<t.length;m++){let p=t[m],u=e.dist(o.x,o.y,p.x,p.y);if(u<80){let g=e.map(u,0,80,60,0);e.stroke(l,f,d,g),e.strokeWeight(.5),e.line(o.x,o.y,p.x,p.y)}}}}}},waves:e=>{let t=0;return{draw:n=>{let a=n?.variant==="interference",{enabled:r,level:i}=ne();e.background(0,6);let s=r&&i>.01?i:.1;t+=.04*(1+s);let o=a?10:6,c=e.height/2;for(let l=0;l<o;l++){let f=(a?22:40)+l*(a?18:25),d=(a?.028:.015)+l*.008,m=.04+l*.015;e.beginShape(),e.noFill();let p=a?(190+l*11+t*7)%360:(35+l*8+t*5)%360,u=(a?38:25)+i*20,g=(a?30:20)+i*35;e.stroke(p,u,g),e.strokeWeight((a?1:1.5)+i*2);for(let E=0;E<e.width;E+=4){let v=c+Math.sin(E*d+t+l)*f*(1+s)+Math.cos(E*d*.7+t*1.3)*f*.4*s;a&&(v+=Math.sin(E*d*1.7-t*.8+l*1.7)*f*.45,v+=Math.sin(E*.09+t*.6)*10*i),e.vertex(E,v)}e.endShape()}}}},fractal:e=>{let t=0,n=6,a=4,r=4,i=3,s=Math.PI*2;return{draw:o=>{let{enabled:c,level:l}=ne();e.background(0,5),e.push(),e.translate(e.width/2,e.height/2);let f=!!(o&&o.isLite),d=c&&l>.01?1+l*1.5:1;t+=.008*d;let m=f?a:n,p=f?i:r,u=s/m,g=90;function E(v,x,h){if(x===0)return;let y=(190+x*12+t*20)%360,S=30+l*15,w=20+l*25;e.stroke(y,S,w),e.strokeWeight(x*1.5+l*2),e.push(),e.rotate(h),e.line(0,0,0,-v),e.translate(0,-v);for(let M=0;M<m;M++){let A=u*M+t*.4,R=v*.72*(1+l*.25);E(R,x-1,A)}e.pop()}for(let v=0;v<m;v++){let x=u*v;E(g*(1+l*.5),p,x+t)}e.pop()}}},matrix:e=>{let t="01\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F2\u30F3",n=[],a=!1,r=20;return{draw:()=>{let{enabled:i,level:s}=ne();if(!a){for(let c=0;c<50;c++)n.push({x:Math.random()*e.width,y:Math.random()*e.height,speed:Math.random()*5+2,length:Math.floor(Math.random()*20)+5});a=!0}e.background(0,20),e.colorMode(e.HSB,360,100,100);let o=i&&s>.01?1+s*1.5:1;e.textSize(r),e.textAlign(e.CENTER);for(let c of n){c.y+=c.speed*o,c.y>e.height+c.length*r&&(c.y=-c.length*r,c.x=Math.random()*e.width);for(let l=0;l<c.length;l++){let f=c.y-l*r;if(f>0&&f<e.height){let d=e.map(l,0,c.length,80,5),m=140,p=30+s*20,u=15+s*25;e.fill(m,p,u,d);let g=t[Math.floor(Math.random()*t.length)];e.text(g,c.x,f)}}}}}},glitch:e=>{let t=0,n=0;return{draw:()=>{let{enabled:a,level:r}=ne();e.background(0,5),t+=.05;let i=a&&r>.01?r:.1;n=r*30;for(let s=0;s<e.height;s+=3){let o=mt(t+s*.01,.03+r*.08),c=o*n,l=(200+o*20)%360,f=15+r*15,d=10+r*20;e.stroke(l,f,d),e.strokeWeight(.5),e.line(0+c,s,e.width+c,s)}for(let s=0;s<4;s++){let o=t+s*.6,c=e.height/2+Math.sin(o)*80,l=oa(0,c,o,.15,n*.8),f=(210+s*15)%360,d=20+r*15,m=15+r*25;e.stroke(f,d,m),e.strokeWeight(1.5+r*2),e.noFill(),e.beginShape();for(let p=0;p<e.width;p+=4){let u=c+l+Math.sin(p*.015+o)*25;e.vertex(p,u)}e.endShape()}}}},melt:e=>{let t=0,n=[],a=!1;return{draw:()=>{let{enabled:r,level:i}=ne();if(!a){for(let o=0;o<200;o++)n.push({x:Math.random()*e.width,y:Math.random()*e.height*.3,vx:(Math.random()-.5)*2,vy:Math.random()*2+1,size:Math.random()*8+3,hue:Math.random()*360,melt:0});a=!0}e.background(0,20),t+=.02;let s=r&&i>.01?1+i*2:1;for(let o of n){let c=sa(o.y,t,i+.3);o.x+=o.vx*s+c*.1,o.y+=o.vy*s,o.y>e.height&&(o.y=-10,o.x=Math.random()*e.width,o.melt=0),o.melt+=.05*s;let l=o.size*(1-o.melt*.1)*(1+i);o.hue=(o.hue+2*s)%360;let f=i*20,d=mt(t+o.x*.01,.08)*f,m=mt(t+o.y*.01,.08)*f*.5,p=(220+o.hue*.2)%360,u=20+i*12,g=15+i*20;e.fill(p,u,g),e.stroke(p,u+5,g+5),e.strokeWeight(.3),e.push(),e.translate(o.x+d,o.y+m),e.rotate(o.melt*.4);let E=Math.sin(o.melt*2)*.2;e.ellipse(0,0,l*(1+E),l*(1+o.melt*.25)),e.pop()}}}},fractalGlitch:e=>{let t=0,n=0;return{draw:()=>{let{enabled:a,level:r}=ne();e.background(0,8),e.translate(e.width/2,e.height/2);let i=a&&r>.01?1+r*1.3:1;t+=.008*i,n+=.04*(1+r);let s=5,o=4,c=130,l=r*15;function f(m,p,u,g=0,E=0){if(p===0||m<8)return;let v=Math.sin(n+p*.3)>.8,x=v?mt(n+p,.15)*l:0,h=wn(g,E,n,.012)*(v?.4:.1),y=(190+p*12+t*10)%360,S=22+r*10,w=16+r*18;e.stroke(y,S,w),e.strokeWeight(p*.7+r*1),e.push(),e.translate(g,E),e.rotate(u+x*.03);let M=h*.03,A=-m+h*.05;e.line(0,0,M,A),e.translate(M,A);let R=Math.PI*2/s;for(let L=0;L<s;L++){let O=R*L+t*.25+x*.01,V=m*.78,W=p-1;W>0&&V>8&&f(V,W,O,0,0)}e.pop()}let d=mt(n,.1)*l*.2;f(c*(1+r*.3),o,t+d*.02)}}},waveGlitch:e=>{let t=0,n=8,a=4,r=3,i=6,s=Math.PI*2,o=[],c=[],l=!1;return{draw:f=>{let d=!!(f&&f.isLite),m=d?a:n,p=d?i:r,{enabled:u,level:g}=ne();if(e.background(0,15),t+=.08,!l){for(let h=0;h<n;h++)o[h]=Math.random()*s,c[h]=Math.random()*s;l=!0}let E=u&&g>.01?g:.1,v=g*40,x=e.height/2;for(let h=0;h<m;h++){let y=(.15+h*.05)*(h%2===0?1:-1),S=40+h*25,w=.015+h*.008,M=.02+h*.01;c[h]+=M*(1+g*.3);let A=(Math.sin(c[h])+1)/2,R=S*.3,L=S*1.5,O=R+A*(L-R);o[h]+=y*(1+g*.5),e.beginShape(),e.noFill();let V=(30+h*6+t*8)%360,W=20+g*15,q=18+g*28;e.stroke(V,W,q),e.strokeWeight(1.2+g*1.5);for(let B=0;B<e.width;B+=p){let _=B*w+o[h]+h*.5,P=x+Math.sin(_)*O*(1+E);P+=Math.sin(t*.3+h*.4)*10*E;let U=mt(t+B*.01+h,.06+g*.04)*v*.7,Y=mt(t+B*.015+h*.5,.08)*v*.4,ae=oa(B,P,t+h,.12,v*.25),re=sa(P,t+h*.25,g*.4)*.2;P+=Y+ae+re;let ee=B+U;e.vertex(ee,P)}e.endShape()}}}},sacredGeometry:e=>{let t=0;return{draw:()=>{let{enabled:n,level:a}=ne();e.background(0,4),e.translate(e.width/2,e.height/2);let r=n&&a>.01?1+a*1.2:1;t+=.006*r;let i=10,s=60;for(let o=0;o<i;o++){let c=t*(1+o*.05),l=s+o*30,f=6+o*2;e.push(),e.rotate(c);let d=(180+o*8+t*10)%360,m=25+a*12,p=18+a*22;e.stroke(d,m,p),e.strokeWeight(1+o*.1+a*1.5),e.noFill(),e.beginShape();for(let u=0;u<f;u++){let g=Math.PI*2/f*u,E=l*(1+Math.sin(c*2+u)*.1*a);e.vertex(E*Math.cos(g),E*Math.sin(g))}e.endShape(e.CLOSE),e.pop()}}}},biomech:e=>{let t=0,n=[],a=!1,r=null;return{draw:i=>{let s=i?.variant==="coral"||i?.variant==="tendril"?i.variant:"biomech",o=s==="coral",c=s==="tendril",{enabled:l,level:f}=ne();if(!a||r!==s){n.length=0,r=s;let m=o?12:c?6:8;for(let p=0;p<m;p++)n.push({x:e.width/(m+1)*(p+1),y:e.height/2,size:o?28+Math.random()*18:c?62+Math.random()*28:40+Math.random()*30,rotation:Math.random()*Math.PI*2,segments:o?10+Math.floor(Math.random()*7):c?5+Math.floor(Math.random()*3):8+Math.floor(Math.random()*6)});a=!0}e.background(0,6),t+=.02;let d=l&&f>.01?1+f*1.3:1;for(let m of n){m.rotation+=(o?.006:c?.012:.003)*d,e.push(),e.translate(m.x,m.y),e.rotate(m.rotation),c&&e.scale(.55,1.55),o&&e.scale(1.08,1);let p=o?(12+m.x*.05+t*3)%360:c?(285+m.x*.08+t*4)%360:(200+m.x*.1+t*5)%360,u=(o?48:c?35:18)+f*12,g=(o?28:c?24:12)+f*20;e.stroke(p,u,g),e.strokeWeight(1.5+f*2),e.noFill();let E=o?.45:c?.14:.3;e.beginShape();for(let x=0;x<m.segments;x++){let h=Math.PI*2/m.segments*x,y=wn(m.x,m.y,t+x,.05)*E,S=m.size*(1+y)*(1+f*.3);e.vertex(S*Math.cos(h),S*Math.sin(h))}e.endShape(e.CLOSE);let v=o?4:c?2:3;for(let x=0;x<v;x++){let h=m.size*(c?.2+x*.28:.3+x*.2);e.beginShape();for(let y=0;y<m.segments;y++){let S=Math.PI*2/m.segments*y+t*.1,w=wn(m.x,m.y,t+y,.08)*(o?.3:.2),M=h*(1+w);e.vertex(M*Math.cos(S),M*Math.sin(S))}e.endShape(e.CLOSE)}e.pop()}}}},dune:e=>{let t=0,n=4,a=2,r=6,i=Math.PI*2/r,s=new Float32Array(r),o=new Float32Array(r),c=new Float32Array(r),l=new Float32Array(r);for(let f=0;f<r;f++)s[f]=Math.cos(i*f),o[f]=Math.sin(i*f),c[f]=Math.cos(i*f+Math.PI/6),l[f]=Math.sin(i*f+Math.PI/6);return{draw:f=>{let d=!!(f&&f.isLite),m=d?a:n,{enabled:p,level:u}=ne();e.background(0,5),t+=.03;let g=p&&u>.01?u:.1,E=e.height*.6,v=d?4:2;for(let M=0;M<m;M++){let A=30+M*20,R=.01+M*.005,L=.03+M*.01;e.beginShape(),e.noFill();let O=(25+M*3+t*2)%360,V=20+u*15,W=15+u*25;e.stroke(O,V,W),e.strokeWeight(2+u*2);for(let q=0;q<e.width;q+=v){let B=E+Math.sin(q*R+t*L+M)*A*(1+g)+Math.cos(q*R*.6+t*1.2)*A*.3*g;e.vertex(q,B)}e.endShape()}e.push(),e.translate(e.width/2,e.height*.3);let x=80+u*40,h=t*.02;e.push(),e.rotate(h);let y=(30+t*3)%360,S=15+u*10,w=20+u*20;e.stroke(y,S,w),e.strokeWeight(1.5+u*1.5),e.noFill();for(let M=0;M<r;M++){let A=x*s[M],R=x*o[M],L=x*.6*c[M],O=x*.6*l[M];e.line(A,R,L,O)}e.pop(),e.pop()}}},yinYang:e=>{let t=0,n=.03;return{draw:()=>{let{enabled:a,level:r}=ne(),i=a&&r>.01?1+r*.6:1;e.colorMode(e.RGB),e.background(150,150,150),e.colorMode(e.HSB,360,100,100),e.translate(e.width/2,e.height/2),e.rotate(t);let s=Math.min(e.width,e.height)*.62,o=s/2;e.noStroke(),e.fill(0,0,100),e.circle(0,0,s),e.fill(0,0,0),e.arc(0,0,s,s,e.HALF_PI,e.PI+e.HALF_PI,e.PIE),e.fill(0,0,100),e.circle(0,-o/2,o),e.fill(0,0,0),e.circle(0,o/2,o),e.fill(0,0,0),e.circle(0,-o/2,o/4),e.fill(0,0,100),e.circle(0,o/2,o/4);let c=33e-5*i;n+=c;let l=.84*i;n>l&&(n=l),t+=n*i}}}};console.log("Umbral Vision - Efectos cargados:",Object.keys(rt));var Ve=class{constructor(t={}){this.params={},this.time=0,this.elapsed=0,this._resetParams(),t&&this.setParameters(t)}_resetParams(){for(let[t,n]of Object.entries(this.constructor.schema))this.params[t]=n.default}setParameters(t){if(!t)return[];let n=this.constructor.schema,a=[];for(let[r,i]of Object.entries(t)){let s=n[r];if(!s)continue;let o;if(s.type==="boolean")o=!!i;else{if(o=Number(i),!Number.isFinite(o))continue;s.type==="int"&&(o=Math.round(o)),typeof s.min=="number"&&(o=Math.max(s.min,o)),typeof s.max=="number"&&(o=Math.min(s.max,o))}o!==this.params[r]&&(this.params[r]=o,a.push(r))}return a}getParameters(){return{...this.params}}getSchema(){return this.constructor.schema}update(t,n){this.time+=t,this.elapsed+=t}render(t){throw new Error("Effect.render() must be implemented")}onResize(t,n){}initialize(){}dispose(){}};Ye(Ve,"schema",{});function pr(e,t,n,a){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let i=e.getShaderInfoLog(r);throw e.deleteShader(r),new Error(`[${a}] shader compile error:
${i}
${n}`)}return r}var de=class{constructor(t,n,a,r="program"){this.gl=t,this.name=r,this.disposed=!1;let i=pr(t,t.VERTEX_SHADER,n,`${r}:vs`),s=pr(t,t.FRAGMENT_SHADER,a,`${r}:fs`),o=t.createProgram();if(t.attachShader(o,i),t.attachShader(o,s),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){let c=t.getProgramInfoLog(o);throw t.deleteProgram(o),t.deleteShader(i),t.deleteShader(s),new Error(`[${r}] program link error:
${c}`)}t.deleteShader(i),t.deleteShader(s),this.program=o,this.uniforms=new Map,this._introspect()}_introspect(){let t=this.gl,n=t.getProgramParameter(this.program,t.ACTIVE_UNIFORMS);for(let a=0;a<n;a++){let r=t.getActiveUniform(this.program,a);if(!r)continue;let i=r.name.replace(/\[0\]$/,"");this.uniforms.set(i,{location:t.getUniformLocation(this.program,r.name),type:r.type,size:r.size})}}use(){return this.gl.useProgram(this.program),this}has(t){return this.uniforms.has(t)}location(t){let n=this.uniforms.get(t);return n?n.location:null}set(t,n){let a=this.uniforms.get(t);if(!a||a.location===null)return this;let r=this.gl;switch(a.type){case r.FLOAT:r.uniform1f(a.location,n);break;case r.FLOAT_VEC2:r.uniform2fv(a.location,n);break;case r.FLOAT_VEC3:r.uniform3fv(a.location,n);break;case r.FLOAT_VEC4:r.uniform4fv(a.location,n);break;case r.INT:case r.BOOL:case r.SAMPLER_2D:case r.SAMPLER_CUBE:r.uniform1i(a.location,n);break;case r.INT_VEC2:r.uniform2iv(a.location,n);break;case r.INT_VEC3:r.uniform3iv(a.location,n);break;case r.INT_VEC4:r.uniform4iv(a.location,n);break;case r.FLOAT_MAT3:r.uniformMatrix3fv(a.location,!1,n);break;case r.FLOAT_MAT4:r.uniformMatrix4fv(a.location,!1,n);break;default:break}return this}dispose(){this.disposed||(this.disposed=!0,this.uniforms.clear(),this.program&&(this.gl.deleteProgram(this.program),this.program=null))}};var gr={rgba8:{internal:"RGBA8",type:"UNSIGNED_BYTE"},rgba16f:{internal:"RGBA16F",type:"HALF_FLOAT"},rgba32f:{internal:"RGBA32F",type:"FLOAT"}};function Ie(e,t){let n=gr[t];if(!n)return!1;let a=e[n.internal],r=e[n.type];if(a==null||r==null)return!1;let i=e.createTexture();e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,a,1,1,0,e.RGBA,r,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);let s=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0);let o=e.checkFramebufferStatus(e.FRAMEBUFFER);return e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(s),e.deleteTexture(i),o===e.FRAMEBUFFER_COMPLETE}var he=class{constructor(t,n){this.gl=t,this.format=n.format||"rgba16f",this.filterMode=n.filter||"linear",this.needsDepth=!!n.depth,this.width=0,this.height=0,this.texture=null,this.fbo=null,this.depthBuffer=null,this.disposed=!1,this.resize(Math.max(1,n.width|0),Math.max(1,n.height|0))}resize(t,n){if(this.disposed||(t=Math.max(1,t|0),n=Math.max(1,n|0),t===this.width&&n===this.height))return;this.width=t,this.height=n;let a=this.gl;this.texture||(this.texture=a.createTexture()),this.fbo||(this.fbo=a.createFramebuffer());let r=gr[this.format],i=a[r.internal],s=a[r.type],c=!(this.format==="rgba16f"||this.format==="rgba32f")||!!(a.getExtension("OES_texture_float_linear")||a.getExtension("OES_texture_half_float_linear")),l=this.filterMode==="nearest"||!c?a.NEAREST:a.LINEAR;a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,i,t,n,0,a.RGBA,s,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,l),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,l),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,this.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,this.texture,0),this.needsDepth&&(this.depthBuffer||(this.depthBuffer=a.createRenderbuffer()),a.bindRenderbuffer(a.RENDERBUFFER,this.depthBuffer),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT24,t,n),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,this.depthBuffer),a.bindRenderbuffer(a.RENDERBUFFER,null)),a.bindFramebuffer(a.FRAMEBUFFER,null)}bind(){let t=this.gl;return t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.viewport(0,0,this.width,this.height),this}dispose(){if(this.disposed)return;this.disposed=!0;let t=this.gl;this.texture&&t.deleteTexture(this.texture),this.fbo&&t.deleteFramebuffer(this.fbo),this.depthBuffer&&t.deleteRenderbuffer(this.depthBuffer),this.texture=null,this.fbo=null,this.depthBuffer=null}};function pt(e){let t=e.createVertexArray(),n=e.createBuffer();return e.bindVertexArray(t),e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),{vao:t,draw(){e.bindVertexArray(t),e.drawArrays(e.TRIANGLE_STRIP,0,4)},dispose(){e.deleteBuffer(n),e.deleteVertexArray(t)}}}function vr(e){let t=e.createVertexArray(),n=e.createBuffer();return e.bindVertexArray(t),e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),{vao:t,drawInstanced(a){e.bindVertexArray(t),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,a)},dispose(){e.deleteBuffer(n),e.deleteVertexArray(t)}}}var be=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Yt=`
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
`,gt=`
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
`,br=`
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
`,it=`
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
`;var yr=`
vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
`;var xr=`${be}
${Yt}
${gt}
${br}
${it}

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
`,Er=`#version 300 es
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

${Yt}
${gt}
${it}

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
`,wr=`${be}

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
`;function Fo(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Ln(e,t,n=new Float32Array(16)){for(let a=0;a<4;a++){let r=t[a*4],i=t[a*4+1],s=t[a*4+2],o=t[a*4+3];n[a*4]=e[0]*r+e[4]*i+e[8]*s+e[12]*o,n[a*4+1]=e[1]*r+e[5]*i+e[9]*s+e[13]*o,n[a*4+2]=e[2]*r+e[6]*i+e[10]*s+e[14]*o,n[a*4+3]=e[3]*r+e[7]*i+e[11]*s+e[15]*o}return n}function In(e,t,n,a,r=new Float32Array(16)){let i=1/Math.tan(e/2),s=1/(n-a);return r.fill(0),r[0]=i/t,r[5]=i,r[10]=(a+n)*s,r[11]=-1,r[14]=2*a*n*s,r}function _n(e,t,n,a=new Float32Array(16)){let r=e[0]-t[0],i=e[1]-t[1],s=e[2]-t[2],o=Math.hypot(r,i,s)||1;r/=o,i/=o,s/=o;let c=n[1]*s-n[2]*i,l=n[2]*r-n[0]*s,f=n[0]*i-n[1]*r;o=Math.hypot(c,l,f)||1,c/=o,l/=o,f/=o;let d=i*f-s*l,m=s*c-r*f,p=r*l-i*c;return a[0]=c,a[1]=d,a[2]=r,a[3]=0,a[4]=l,a[5]=m,a[6]=i,a[7]=0,a[8]=f,a[9]=p,a[10]=s,a[11]=0,a[12]=-(c*e[0]+l*e[1]+f*e[2]),a[13]=-(d*e[0]+m*e[1]+p*e[2]),a[14]=-(r*e[0]+i*e[1]+s*e[2]),a[15]=1,a}function Mr(e,t=new Float32Array(16)){let n=Math.cos(e),a=Math.sin(e);return t.set(Fo()),t[0]=n,t[2]=-a,t[8]=a,t[10]=n,t}function _e(e){let t=e>>>0;return function(){t=t+1831565813>>>0;let a=t;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function vt(e,t){return Number.isFinite(Number(e))?Number(e):t}var Qe=class{constructor(){this.kickPos=0,this.kickVel=0,this.flowPhase=0}update(t,n,a,r,i=1){let s=a.effects?.[r]||{},o=vt(s.kick,1),c=vt(s.mid,1),l=a.kick||{};i>0&&n?.kickTrigger&&(this.kickVel+=vt(n.kickStrength,1)*vt(l.depth,.7)*o*6*i);let f=vt(l.spring,18),d=vt(l.damping,4.5);this.kickVel+=(-f*this.kickPos-d*this.kickVel)*t,this.kickPos+=this.kickVel*t,this.kickPos=Math.max(-1.2,Math.min(1.2,this.kickPos));let m=vt(n?.midFlow,0)*c*i;return this.flowPhase+=t*(.18+m*vt(a.midFlow?.waveSpeed,.8)*1.6),this}};var Aa=Math.PI*2,Ta={density:{type:"number",default:.9,min:.1,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.62,min:0,max:2,label:"Amplitud",group:"Movimiento"},complexity:{type:"number",default:.62,min:0,max:1,label:"Complejidad",group:"Forma"},turbulence:{type:"number",default:.55,min:0,max:1.5,label:"Turbulencia",group:"Movimiento"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.68,min:.2,max:4,label:"Glow",group:"Apariencia"},particleSize:{type:"number",default:1,min:.4,max:3,label:"Tama\xF1o",group:"Forma"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.98,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},dl=Object.freeze(["membrane","torus","ribbon","smoke","swarm","vortex"]),Ro=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function ko(e,t,n=1){let a=t*t,r=new Float32Array(a*4),i=new Float32Array(a*4),s=new Float32Array(a*4),o=_e(n|0||1),c=e|0;for(let l=0;l<t;l++)for(let f=0;f<t;f++){let d=(l*t+f)*4,m=(f+.5+l*.61803398875)%t/t,p=(l+.5)/t*2-1,u=m*Aa,g=o(),E=o(),v=o(),x,h,y;if(c===1){let w=p*Math.PI,M=1.05+.1*Math.sin(u*3),A=.42,R=M+A*Math.cos(w+Math.sin(u*2)*.18);x=Math.cos(u)*R,h=A*Math.sin(w)+.08*Math.sin(u*4),y=Math.sin(u)*R}else if(c===2){let w=p*1.25,M=u+w,A=1.22+.16*Math.cos(p*Math.PI*2.2);x=Math.cos(M)*A,h=p*1.65+.16*Math.sin(u*2+p*2.4),y=Math.sin(M)*A}else if(c===3){let M=1.08+(Math.sin(u*3+p*5)*.24+Math.sin(u*7-p*2.2)*.12)+.2*Math.cos(p*Math.PI*1.4);x=Math.cos(u)*M+.16*Math.sin(p*8+u*2),h=p*1.75+.22*Math.sin(u*4+p*3),y=Math.sin(u)*M+.12*Math.cos(p*7-u*1.6)}else if(c===4){let w=Math.floor(m*3),M=u*3+p*.9+w*2.1,A=.92+.34*Math.cos(p*Math.PI*2)+w*.1;x=Math.cos(M)*A+.24*Math.sin(w*2.1+p*3),h=p*1.35+.34*Math.sin(m*Aa*5+w)+(w-1)*.35,y=Math.sin(M)*A+.24*Math.cos(w*1.7-p*2.4)}else if(c===5){let M=Math.floor(m*9),A=m*9-M,R=p*.5+.5,L=M*(Aa/9)+R*6.4+(A-.5)*.26,O=.22+R*1.32+(A-.5)*.08+Math.sin(R*12+M)*.025;x=Math.cos(L)*O,h=p*.045+Math.sin(L*2)*.018,y=Math.sin(L)*O}else{let w=Math.sin(u*3+p*2.2)*.2+Math.sin(u*5-p*1.7)*.07,M=1.28+.3*Math.cos(p*Math.PI*.92)+w;x=Math.cos(u)*M+.1*Math.sin(u*4+p*3),h=p*1.95+.2*Math.sin(u*2+p*3.4),y=Math.sin(u)*M}r[d]=x,r[d+1]=h,r[d+2]=y,r[d+3]=(m+p*.08+1)%1;let S=.035;s[d]=x+(o()-.5)*S,s[d+1]=h+(o()-.5)*S,s[d+2]=y+(o()-.5)*S,s[d+3]=o()*.7,i[d]=(g-.5)*.08,i[d+1]=(E-.5)*.08,i[d+2]=(v-.5)*.08,i[d+3]=g}return{home:r,pos:s,vel:i}}var sn=class extends Ve{constructor(t,n={}){if(super(n),this.renderer=t,this.particleSize=t.quality.particleSize,this.particleCount=this.particleSize*this.particleSize,this.gl=t.gl,this.sceneFormat=Ie(this.gl,"rgba16f")?"rgba16f":"rgba8",this.simFormat=Ie(this.gl,"rgba32f")?"rgba32f":Ie(this.gl,"rgba16f")?"rgba16f":null,this.programs=[],this.state=null,this.homeTexture=null,this.sceneTarget=null,this.sprite=null,this.fullscreen=null,this.viewProj=new Float32Array(16),this.eye=[0,0,4.8],this.lightPos=[2.2,1.8,2.4],this.lastAudio=null,this.motion=new Qe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickImpulse:0},!this.simFormat)throw new Error("WebGL 2 sin soporte de render a texturas float (se requiere EXT_color_buffer_float)");this._initialize()}_initialize(){let t=this.gl;this.updateProgram=new de(t,`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,xr,"fluid:update"),this.renderProgram=new de(t,Er,wr,"fluid:render"),this.programs.push(this.updateProgram,this.renderProgram),this.sprite=vr(t),this.fullscreen=pt(t),this.sceneTarget=new he(t,{width:this.renderer.width,height:this.renderer.height,format:this.sceneFormat,filter:"linear"}),this._createHomeAndState()}_createHomeAndState(){let t=this.gl,n=this.particleSize,a=ko(this.params.variant|0,n,this.params.seed|0||1);this.homeTexture=this._createTexture(n,a.home);let r=this._createTexture(n,a.pos),i=this._createTexture(n,a.vel),s=this._createTexture(n,null),o=this._createTexture(n,null),c=t.createFramebuffer();this.state={fbo:c,posA:r,velA:i,posB:s,velB:o,read:"a"},t.bindFramebuffer(t.FRAMEBUFFER,c),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),t.bindFramebuffer(t.FRAMEBUFFER,null)}_createTexture(t,n){let a=this.gl,r=a.createTexture(),i=a.FLOAT;return a.bindTexture(a.TEXTURE_2D,r),a.texImage2D(a.TEXTURE_2D,0,this.simFormat==="rgba32f"?a.RGBA32F:a.RGBA16F,t,t,0,a.RGBA,i,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),r}initialize(){}setParameters(t){let n=super.setParameters(t);return(n.includes("seed")||n.includes("variant"))&&this.state&&this._rebuildState(),n}_rebuildState(){this._destroyState(),this._createHomeAndState()}_destroyState(){let t=this.gl;this.state&&(t.deleteTexture(this.state.posA),t.deleteTexture(this.state.posB),t.deleteTexture(this.state.velA),t.deleteTexture(this.state.velB),t.deleteFramebuffer(this.state.fbo),this.state=null),this.homeTexture&&(t.deleteTexture(this.homeTexture),this.homeTexture=null)}update(t,n=Ro){super.update(t,n),this.lastAudio=n;let a=this.params,r=a.audio>0&&n.enabled?a.audio:0,i=te(),s=i.effects?.fluidFields||{},o=this.motion.update(t,n,i,"fluidFields",r),c=(n.bassBody||0)*r*Number(s.body??1),l=(n.midFlow||0)*r*Number(s.mid??1),f=(n.highShimmer||0)*r*Number(s.high??1),d=(n.rms||0)*r,m=o.kickPos*Number(s.kick??1),p=n.kickTrigger?(n.kickStrength||1)*Number(s.kick??1):0;this.signals={body:c,mid:l,high:f,rms:d,kickPos:m,kickImpulse:p},this._stepSimulation(Math.min(.033,Math.max(0,t)),n);let u=this.time,g=this.renderer.pointer||{x:0,y:0},E=m*Number(i.kick?.cameraDolly??.03)*8,v=c*Number(i.bassBody?.scale??.05)*2;if((a.variant|0)===5){let S=3.2-E*.6-v*.3,w=u*.22+g.x*.3;this.eye=[Math.sin(w)*S*.2,3.4+Math.sin(u*.07)*.18+g.y*.4,Math.cos(w)*S*.2]}else{let S=4.9-E-v+Math.sin(u*.09)*.35,w=u*.11+o.flowPhase*.12+g.x*.22;this.eye=[Math.sin(w)*S,Math.sin(u*.07)*1.15+g.y*.9+m*.3,Math.cos(w)*S]}let x=(a.variant|0)===5?[0,0,-1]:[0,1,0],h=_n(this.eye,[0,0,0],x),y=In(55*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,40);Ln(y,h,this.viewProj),this.lightPos=[Math.sin(u*.23)*2.6,1.7+Math.cos(u*.17)*.9,Math.cos(u*.23)*2.8]}_stepSimulation(t,n){let a=this.gl,r=this.state,i=this.params,s=this.signals,o=r.read==="a"?r.posA:r.posB,c=r.read==="a"?r.velA:r.velB,l=r.read==="a"?r.posB:r.posA,f=r.read==="a"?r.velB:r.velA;a.bindFramebuffer(a.FRAMEBUFFER,r.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,l,0),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT1,a.TEXTURE_2D,f,0),a.viewport(0,0,this.particleSize,this.particleSize),a.disable(a.BLEND),a.disable(a.DEPTH_TEST);let d=(i.variant|0)===5;this.updateProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uTime",this.time).set("uDt",t).set("uSpeed",i.speed*(d?.55:1)).set("uAmplitude",i.amplitude*(d?.22:1)).set("uComplexity",i.complexity).set("uTurbulence",i.turbulence*(d?.18:1)).set("uVortex",d?1:0).set("uAudioBass",s.body).set("uAudioMid",s.mid).set("uAudioHigh",s.high).set("uAudioRms",s.rms).set("uKick",s.kickPos).set("uKickImpulse",s.kickImpulse).set("uAudioAmount",1),this._bindTexture(o,0),this._bindTexture(c,1),this._bindTexture(this.homeTexture,2),this.fullscreen.draw(),a.bindFramebuffer(a.FRAMEBUFFER,null),r.read=r.read==="a"?"b":"a"}_bindTexture(t,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,t)}render(t){let n=this.gl,a=this.params,r=this.state,i=this.signals,s=r.read==="a"?r.posA:r.posB,o=r.read==="a"?r.velA:r.velB;this.sceneTarget.bind(),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ONE),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE);let c=Math.max(1,Math.floor(this.particleCount*a.density)),l=[this.sceneTarget.width,this.sceneTarget.height];this.renderProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uViewProj",this.viewProj).set("uResolution",l).set("uTime",this.time).set("uPointSize",a.particleSize*((a.variant|0)===5?.5:1.95)).set("uOpacity",(a.variant|0)===5?.6:.62).set("uGlow",a.glow*((a.variant|0)===5?1.4:1)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uStretch",t.quality.trailLength*((a.variant|0)===5?.25:1)).set("uLightPos",this.lightPos).set("uLightPower",1.35+i.rms*.8).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uVortex",(a.variant|0)===5?1:0).set("uAudioAmount",1),this._bindTexture(s,0),this._bindTexture(o,1),this._bindTexture(this.homeTexture,2),this.sprite.drawInstanced(c),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null)}setAudioFeatures(t){this.lastAudio=t}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.3,bloomKnee:.26,exposure:t.exposure,vignette:.55,grain:.028,aberration:.014,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(t,n){this.sceneTarget&&this.sceneTarget.resize(t,n)}dispose(){for(let t of this.programs)t.dispose();this.programs=[],this.sprite&&this.sprite.dispose(),this.fullscreen&&this.fullscreen.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this._destroyState(),this.sprite=null,this.fullscreen=null,this.sceneTarget=null}};Ye(sn,"schema",Ta);var Nn=class{constructor(t,n){this.gl=t,this.vao=t.createVertexArray(),this.buffers=[],this.vertexCount=n.positions.length/3,this.indexCount=n.indices.length,t.bindVertexArray(this.vao),this.positionBuffer=this._buffer(t.ARRAY_BUFFER,n.positions,3),this.normalBuffer=this._buffer(t.ARRAY_BUFFER,n.normals,3,1),this.uvBuffer=this._buffer(t.ARRAY_BUFFER,n.uvs,2,2),this.indexBuffer=t.createBuffer(),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer),t.bufferData(t.ELEMENT_ARRAY_BUFFER,n.indices,t.STATIC_DRAW),this.buffers.push(this.indexBuffer),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)}_buffer(t,n,a,r=0){let i=this.gl,s=i.createBuffer();return i.bindBuffer(t,s),i.bufferData(t,n,i.STATIC_DRAW),i.enableVertexAttribArray(r),i.vertexAttribPointer(r,a,i.FLOAT,!1,0,0),this.buffers.push(s),s}draw(){let t=this.gl;t.bindVertexArray(this.vao),t.drawElements(t.TRIANGLES,this.indexCount,t.UNSIGNED_INT,0),t.bindVertexArray(null)}dispose(){let t=this.gl;for(let n of this.buffers)t.deleteBuffer(n);this.buffers=[],t.deleteVertexArray(this.vao),this.vao=null}};var Sr=`#version 300 es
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

${gt}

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
`,Ar=`${be}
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

${gt}
${it}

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
`;var Ge=Math.PI*2;function Fa(e,t,n){let a=Math.max(24,e.segmentsU??240),r=Math.max(8,e.segmentsV??56),i=e.twist??0,s=e.seed??1,c=_e(s)()*Ge,l=a*r,f=new Float32Array(l*3),d=new Float32Array(l*3),m=new Float32Array(l*2),p=new Uint32Array(a*r*6),u=.001,g=[0,1,0];for(let v=0;v<r;v++){let x=v/r,h=x*Ge;for(let y=0;y<a;y++){let S=y/a,w=(v*a+y)*3,M=(v*a+y)*2,A=t(S),R=t(S+u),L=R[0]-A[0],O=R[1]-A[1],V=R[2]-A[2],W=Math.hypot(L,O,V)||1;L/=W,O/=W,V/=W;let q=O*g[2]-V*g[1],B=V*g[0]-L*g[2],_=L*g[1]-O*g[0],P=Math.hypot(q,B,_);P<1e-4&&(q=O*0-V*1,B=V*1-L*0,_=L*0-O*1,P=Math.hypot(q,B,_)||1),q/=P,B/=P,_/=P;let U=O*_-V*B,Y=V*q-L*_,ae=L*B-O*q,re=h+i*S*Ge,ee=Math.cos(re),Z=Math.sin(re),le=n(S,h,c),ce=q*ee+U*Z,ue=B*ee+Y*Z,Ze=_*ee+ae*Z;f[w]=A[0]+ce*le,f[w+1]=A[1]+ue*le,f[w+2]=A[2]+Ze*le,d[w]=ce,d[w+1]=ue,d[w+2]=Ze,m[M]=S,m[M+1]=x}}let E=0;for(let v=0;v<r;v++){let x=(v+1)%r;for(let h=0;h<a;h++){let y=(h+1)%a,S=v*a+h,w=v*a+y,M=x*a+h,A=x*a+y;p[E++]=S,p[E++]=M,p[E++]=w,p[E++]=w,p[E++]=M,p[E++]=A}}return{positions:f,normals:d,uvs:m,indices:p}}function Co(e){let t=Math.max(24,e.segmentsU??240),n=Math.max(12,e.segmentsV??56),a=e.scale??.95,r=e.seed??1,i=_e(r)()*Ge,s=t*n,o=new Float32Array(s*3),c=new Float32Array(s*3),l=new Float32Array(s*2),f=new Uint32Array(t*(n-1)*6);for(let m=0;m<n;m++){let p=m/(n-1),u=p*Math.PI,g=Math.sin(u),E=Math.cos(u);for(let v=0;v<t;v++){let x=v/t,h=x*Ge,y=1+.16*Math.sin(h*3+i)*Math.sin(u*2)+.1*Math.sin(h*5-u*3+i*.7)+.06*Math.sin(h*8+u*4),S=a*.9*y,w=(m*t+v)*3,M=(m*t+v)*2,A=g*Math.cos(h),R=E,L=g*Math.sin(h);o[w]=A*S,o[w+1]=R*S,o[w+2]=L*S,c[w]=A,c[w+1]=R,c[w+2]=L,l[M]=x,l[M+1]=p}}let d=0;for(let m=0;m<n-1;m++)for(let p=0;p<t;p++){let u=(p+1)%t,g=m*t+p,E=m*t+u,v=(m+1)*t+p,x=(m+1)*t+u;f[d++]=g,f[d++]=v,f[d++]=E,f[d++]=E,f[d++]=v,f[d++]=x}return{positions:o,normals:c,uvs:l,indices:f}}function Tr(e={}){let t=e.variant|0,n=e.scale??.95,a=e.tube??.24;return t===1?Co(e):t===2?Fa(e,r=>{let i=r*Ge;return[(Math.sin(2*i)+.8*Math.sin(5*i))*n*.72,(Math.cos(3*i)+.5*Math.cos(7*i))*n*.72,Math.sin(4*i)*n*.9]},(r,i,s)=>{let o=r*Ge;return a*1.15*(1+.3*Math.sin(o*9+s)+.18*Math.sin(o*17-i*3))}):t===3?Fa(e,r=>{let i=r*Ge;return[Math.sin(i)*n*1.1,(Math.cos(i)*.45+.25*Math.sin(4*i))*n,Math.cos(2*i)*n*.9]},(r,i,s)=>{let o=r*Ge,c=.5+.5*Math.sin(o*24+s);return a*(.72+.42*c+.12*Math.sin(i*4+s))}):Fa(e,r=>{let i=r*Ge;return[(Math.sin(i)+2*Math.sin(2*i))*n,(Math.cos(i)-2*Math.cos(2*i))*n,-Math.sin(3*i)*n]},(r,i,s)=>{let o=r*Ge;return a*(1+.22*Math.sin(o*3+i*2+s)+.1*Math.sin(o*5-i*3+s*.7))})}var Ra={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.26,min:0,max:.9,label:"Deformaci\xF3n",group:"Forma"},frequency:{type:"number",default:1.35,min:.3,max:4,label:"Frecuencia",group:"Forma"},twist:{type:"number",default:0,min:0,max:1,label:"Torsi\xF3n",group:"Forma"},hue:{type:"number",default:.53,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.95,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},opacity:{type:"number",default:.85,min:.05,max:1,label:"Opacidad",group:"Apariencia"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:3,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Bn=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,bassBody:0,midFlow:0,highShimmer:0,kick:0,kickTrigger:!1,kickStrength:0}),Fr={lite:{u:170,v:42},high:{u:260,v:60},ultra:{u:360,v:84}},ln=class extends Ve{constructor(t,n={}){super(n),this.renderer=t,this.gl=t.gl,this.sceneFormat=Ie(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new he(this.gl,{width:t.width,height:t.height,format:this.sceneFormat}),this.program=new de(this.gl,Sr,Ar,"organic:render"),this.mesh=null,this.model=new Float32Array(16),this.viewProj=new Float32Array(16),this.eye=[0,1.5,7],this.lastAudio=Bn,this.motion=new Qe,this._buildMesh()}_buildMesh(){let t=Fr[this.renderer.quality.name]||Fr.high,n=Tr({segmentsU:t.u,segmentsV:t.v,tube:.26,scale:.95,twist:this.params.twist,seed:this.params.seed|0,variant:this.params.variant|0});this.mesh&&this.mesh.dispose(),this.mesh=new Nn(this.gl,n),this.vertexCount=this.mesh.vertexCount,this.triangleCount=this.mesh.indexCount/3}setParameters(t){let n=super.setParameters(t);return this.mesh&&(n.includes("seed")||n.includes("twist")||n.includes("variant"))&&this._buildMesh(),n}setAudioFeatures(t){this.lastAudio=t||Bn}update(t,n=Bn){super.update(t,n),this.lastAudio=n;let a=this.params,r=this.time,i=te(),s=a.audio>0&&n.enabled?a.audio:0,o=i.effects?.organicStructures||{},c=(n.bassBody||0)*s*Number(o.body??1),l=this.motion.update(t,n,i,"organicStructures",s),f=l.kickPos*Number(o.kick??1),d=this.renderer.pointer||{x:0,y:0},m=f*Number(i.kick?.cameraDolly??.03)*8,p=c*Number(i.bassBody?.scale??.05)*2,u=7.1+Math.sin(r*.085)*.45-m-p,g=r*.09*a.speed+l.flowPhase*.12+d.x*.2;this.eye=[Math.sin(g)*u,1.35+Math.sin(r*.07)*1.1-d.y*.8,Math.cos(g)*u];let E=_n(this.eye,[0,0,0],[0,1,0]),v=In(52*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,60);Ln(v,E,this.viewProj);let x=r*.055*a.speed+l.flowPhase*.1+(a.seed|0)*.01;Mr(x,this.model)}render(){let t=this.gl,n=this.params,a=this.lastAudio||Bn,r=n.audio>0&&a.enabled?n.audio:0,i=te(),s=i.effects?.organicStructures||{},o=this.motion,c=(a.bassBody||0)*r*Number(s.body??1),l=(a.midFlow||0)*r*Number(s.mid??1),f=o.kickPos*Number(s.kick??1);this.sceneTarget.bind(),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.enable(t.BLEND),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.SRC_ALPHA,t.ONE),this.program.use().set("uViewProj",this.viewProj).set("uModel",this.model).set("uTime",this.time).set("uAmplitude",n.amplitude).set("uFrequency",n.frequency).set("uSeed",(n.seed|0)%997).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uOpacity",n.opacity).set("uCamPos",this.eye).set("uKick",f*r).set("uBody",c).set("uMidFlow",l).set("uHighShimmer",(a.highShimmer||0)*r*Number(s.high??1)*Number(i.highShimmer?.porosity??1)).set("uFlowPhase",o.flowPhase).set("uWaveAmp",Number(i.midFlow?.waveAmp??.12)).set("uTwist",Number(i.midFlow?.twist??.22)*Math.sin(o.flowPhase*.35)).set("uMicroDisplace",Number(i.highShimmer?.microDisplace??.012)).set("uScale",1+f*r*.12+c*Number(i.bassBody?.scale??.05)),this.mesh.draw(),t.disable(t.BLEND),t.bindFramebuffer(t.FRAMEBUFFER,null)}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.3,bloomKnee:.24,exposure:t.exposure,vignette:.5,grain:.022,aberration:.012,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(t,n){this.sceneTarget&&this.sceneTarget.resize(t,n)}dispose(){this.program&&this.program.dispose(),this.mesh&&this.mesh.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.mesh=null,this.sceneTarget=null}};Ye(ln,"schema",Ra);var He=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Rr=`${be}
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
`,kr=`${be}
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
`,Cr=`${be}
${Yt}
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
`,Pr=`${be}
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
`,Lr=`${be}
in vec2 vUv;
uniform sampler2D uSource;
out vec4 outColor;
void main() {
  outColor = texture(uSource, vUv);
}
`,Ir=`${be}
${Yt}
${yr}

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
`;var _r=He,Nr=`${be}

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

${it}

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
`;var Pa={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},power:{type:"number",default:7.6,min:3,max:12,label:"Potencia",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.5,label:"Warp",group:"Forma"},detail:{type:"number",default:.55,min:0,max:1,label:"Detalle",group:"Forma"},hue:{type:"number",default:.58,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.85,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.58,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.88,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:5,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},ka=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function Ca(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}function Br(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}var cn=class extends Ve{constructor(t,n={}){super(n),this.renderer=t,this.gl=t.gl,this.sceneFormat=Ie(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new he(this.gl,{width:t.width,height:t.height,format:this.sceneFormat}),this.quad=pt(this.gl),this.program=new de(this.gl,_r,Nr,"math:raymarch"),this.lastAudio=ka,this.motion=new Qe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this.camera={pos:[0,0,3.4],right:[1,0,0],up:[0,1,0],forward:[0,0,-1]}}setAudioFeatures(t){this.lastAudio=t||ka}update(t,n=ka){super.update(t,n),this.lastAudio=n;let a=this.params,r=this.time,i=this.renderer.pointer||{x:0,y:0},s=a.audio>0&&n.enabled?a.audio:0,o=te(),c=o.effects?.mathematicalForms||{},l=this.motion.update(t,n,o,"mathematicalForms",s),f=(n.bassBody||0)*s*Number(c.body??1),d=(n.midFlow||0)*s*Number(c.mid??1),m=(n.highShimmer||0)*s*Number(c.high??1),p=(n.rms||0)*s,u=l.kickPos*Number(c.kick??1);this.signals={body:f,mid:d,high:m,rms:p,kickPos:u,kickFlash:n.kickFlash||0};let E=3.35-u*Number(o.kick?.cameraDolly??.03)*8-f*.5+Math.sin(r*.1)*.16,v=r*.12*a.speed+l.flowPhase*.16+i.x*.25+(a.seed|0)*.013,x=Math.sin(r*.09)*1.6+i.y*.9+d*.4,h=[Math.cos(v)*E,x,Math.sin(v)*E],y=Ca([-h[0],-h[1]*.55,-h[2]]),S=Ca(Br(y,[0,1,0])),w=Ca(Br(S,y)),M=d*.42+(n.kickFlash||0)*.12,A=Math.cos(M),R=Math.sin(M),L=[S[0]*A+w[0]*R,S[1]*A+w[1]*R,S[2]*A+w[2]*R],O=[w[0]*A-S[0]*R,w[1]*A-S[1]*R,w[2]*A-S[2]*R];this.camera={pos:h,right:L,up:O,forward:y}}getDetail(){let n=this.renderer.quality.name==="lite"?-16:0,a=Math.round(56+this.params.detail*64)+n,r=4+Math.round(this.params.detail*2);return{steps:Math.max(32,Math.min(120,a)),iterations:Math.max(3,Math.min(6,r))}}render(){let t=this.gl,n=this.params,a=this.signals,r=this.getDetail();this.sceneTarget.bind(),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE);let i=this.camera;this.program.use().set("uResolution",[this.sceneTarget.width,this.sceneTarget.height]).set("uTime",this.time).set("uSpeed",n.speed).set("uPower",n.power).set("uWarp",n.warp).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3*.01).set("uVariant",n.variant|0).set("uSteps",r.steps).set("uIterations",r.iterations).set("uCamPos",i.pos).set("uCamRight",i.right).set("uCamUp",i.up).set("uCamForward",i.forward).set("uTanHalfFov",Math.tan(48*Math.PI/360)).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),this.quad.draw(),t.bindFramebuffer(t.FRAMEBUFFER,null)}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.42,bloomKnee:.25,exposure:t.exposure,vignette:.55,grain:.02,aberration:.016,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(t,n){this.sceneTarget&&this.sceneTarget.resize(t,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};Ye(cn,"schema",Pa);var Dr=He,Or=`${be}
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

${gt}
${it}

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
`;var Ia={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},decay:{type:"number",default:.93,min:.7,max:.998,label:"Persistencia",group:"Forma"},zoom:{type:"number",default:.55,min:0,max:1,label:"Zoom",group:"Forma"},rotation:{type:"number",default:.45,min:-1,max:1,label:"Rotaci\xF3n",group:"Forma"},warp:{type:"number",default:.55,min:0,max:1.5,label:"Distorsi\xF3n",group:"Forma"},density:{type:"number",default:.3,min:.05,max:1.5,label:"Densidad",group:"Forma"},hue:{type:"number",default:.62,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.85,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.7,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:9,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},La=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),un=class extends Ve{constructor(t,n={}){super(n),this.renderer=t,this.gl=t.gl;let a=Ie(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.targets=[new he(this.gl,{width:t.width,height:t.height,format:a}),new he(this.gl,{width:t.width,height:t.height,format:a})],this.index=0,this.quad=pt(this.gl),this.program=new de(this.gl,Dr,Or,"temporal:feedback"),this.lastAudio=La,this.motion=new Qe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this._clearTargets()}_clearTargets(){let t=this.gl;for(let n of this.targets)n.bind(),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT);t.bindFramebuffer(t.FRAMEBUFFER,null)}setAudioFeatures(t){this.lastAudio=t||La}update(t,n=La){super.update(t,n),this.lastAudio=n,this.dt=t;let a=this.params,r=a.audio>0&&n.enabled?a.audio:0,i=te(),s=i.effects?.temporalVeil||{},o=this.motion.update(t,n,i,"temporalVeil",r);this.signals={body:(n.bassBody||0)*r*Number(s.body??1),mid:(n.midFlow||0)*r*Number(s.mid??1),high:(n.highShimmer||0)*r*Number(s.high??1),rms:(n.rms||0)*r,kickPos:o.kickPos*Number(s.kick??1),kickFlash:(n.kickFlash||0)*Number(s.kick??1)}}render(){let t=this.gl,n=this.params,a=this.signals,r=this.targets[this.index],i=this.targets[1-this.index];i.bind(),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),this.program.use().set("uPrev",0).set("uResolution",[i.width,i.height]).set("uTime",this.time).set("uDt",Math.min(.05,this.dt||1/60)).set("uDecay",n.decay).set("uZoom",n.zoom*n.speed*(1+a.body*.7+a.kickPos*.5)).set("uRotation",n.rotation*n.speed*(1+a.mid*.7+a.kickFlash*.2)).set("uWarp",n.warp).set("uDensity",n.density*(1+a.body*.4+a.kickPos*.3)).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3).set("uVariant",n.variant|0).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,r.texture),this.quad.draw(),t.bindFramebuffer(t.FRAMEBUFFER,null),this.index=1-this.index}getSceneTarget(){return this.targets[this.index]}getPostParams(){let t=this.params;return{bloomStrength:t.bloom,bloomThreshold:.34,bloomKnee:.24,exposure:t.exposure,vignette:.62,grain:.018,aberration:.008,time:this.time}}onResize(t,n){for(let a of this.targets)a.resize(t,n);this._clearTargets()}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose();for(let t of this.targets)t.dispose();this.program=null,this.quad=null,this.targets=[]}};Ye(un,"schema",Ia);function Po(e,t,n,a){e.fillStyle="#04060a",e.fillRect(0,0,t,n);let r=t/2,i=n/2,s=Math.min(t,n)*.33,o=e.createRadialGradient(r,i,s*.1,r,i,s*1.7);o.addColorStop(0,"rgba(90, 190, 255, 0.30)"),o.addColorStop(1,"rgba(10, 20, 40, 0)"),e.fillStyle=o,e.fillRect(0,0,t,n),e.globalCompositeOperation="lighter";let c=56;for(let l=0;l<c;l++){let d=l/c*Math.PI*2,m=Math.sin(d*3+a*1.4)*.18+Math.sin(d*5-a)*.06,p=s*(.85+m),u=r+Math.cos(d)*p,g=i+Math.sin(d)*p*.8+Math.sin(d*2+a*1.1)*s*.18,E=190+Math.sin(d+a)*26,v=1.4+(Math.sin(d*4+a*2)*.5+.5)*2.2;e.fillStyle=`hsla(${E}, 90%, 68%, 0.55)`,e.beginPath(),e.arc(u,g,v,0,Math.PI*2),e.fill()}e.globalCompositeOperation="source-over"}function Lo(e,t,n,a){e.fillStyle="#04060a",e.fillRect(0,0,t,n);let r=t/2,i=n/2,s=Math.min(t,n)*.115;e.globalCompositeOperation="lighter";for(let o=0;o<3;o++){e.beginPath();for(let c=0;c<=180;c++){let l=c/180*Math.PI*2,f=1+Math.sin(l*6+a*1.3+o)*.08,d=r+(Math.sin(l)+2*Math.sin(2*l))*s*.62*f,m=i+(Math.cos(l)-2*Math.cos(2*l))*s*.62*f;c===0?e.moveTo(d,m):e.lineTo(d,m)}e.strokeStyle=`hsla(${205+o*18}, 85%, ${60+o*8}%, ${.5-o*.12})`,e.lineWidth=1.2+o*.8,e.stroke()}e.globalCompositeOperation="source-over"}function Io(e,t,n,a){e.fillStyle="#05040a",e.fillRect(0,0,t,n);let r=t/2,i=n/2,s=Math.min(t,n)*.42;e.globalCompositeOperation="lighter";for(let c=0;c<64;c++){let l=c/64*Math.PI*2+a*.15,f=.55+.45*Math.abs(Math.sin(l*4+a)),d=s*f*(.75+.25*Math.sin(l*7-a)),m=r+Math.cos(l)*d,p=i+Math.sin(l)*d*.9;e.fillStyle=`hsla(${250+Math.cos(l*3)*30}, 85%, 62%, 0.45)`,e.beginPath(),e.arc(m,p,1.6+f*2,0,Math.PI*2),e.fill()}let o=e.createRadialGradient(r,i,0,r,i,s);o.addColorStop(0,"rgba(140,120,255,0.28)"),o.addColorStop(1,"rgba(20,10,40,0)"),e.fillStyle=o,e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function _o(e,t,n,a){e.fillStyle="#030408",e.fillRect(0,0,t,n);let r=t/2,i=n/2;e.globalCompositeOperation="lighter";for(let s=0;s<12;s++){let o=s/12*Math.min(t,n)*.46;e.beginPath(),e.arc(r,i,o,a*.5+s*.5,a*.5+s*.5+2.2),e.strokeStyle=`hsla(${190+s*9}, 85%, 60%, ${.55-s*.03})`,e.lineWidth=1+s%3*.7,e.stroke()}e.globalCompositeOperation="source-over"}var Xt={fluidFields:{label:"Fluid Fields",family:"fluid",schema:Ta,create:(e,t)=>new sn(e,t),preview:Po},organicStructures:{label:"Organic Structures",family:"organic",schema:Ra,create:(e,t)=>new ln(e,t),preview:Lo},mathematicalForms:{label:"Mathematical Forms",family:"mathematical",schema:Pa,create:(e,t)=>new cn(e,t),preview:Io},temporalVeil:{label:"Temporal Veil",family:"temporal",schema:Ia,create:(e,t)=>new un(e,t),preview:_o}};function X(e){return Object.prototype.hasOwnProperty.call(Xt,e)}function zr(e,t,n){let a=Xt[e];if(!a)throw new Error(`Efecto GPU desconocido: ${e}`);return a.create(t,n)}function Ur({targetFps:e=60,fpsCounter:t,onFrame:n}){let a=0,r=0,i=1e3/e,s=!1;function o(c){if(!s)return;let l=document.visibilityState==="visible",f=l?i:200,d=0;if(r>0&&(d=c-r,t&&t.tick(d)),r=c,l){Pn(d>0?d/1e3:1/60);try{n({now:c,fpsCounter:t,audio:ne()})}catch(m){console.error("renderLoop frame error:",m)}}a=requestAnimationFrame(o)}return{start(){s||(s=!0,r=0,a=requestAnimationFrame(o))},stop(){s=!1,a&&cancelAnimationFrame(a),a=0},isRunning(){return s}}}function Dn(){let e=new Float32Array(60),t=0,n=0,a=0,r=0;return{tick(i){r=i,a=i>0?1e3/i:0,e[t]=i,t=(t+1)%60,n<60&&n++},getInstant(){return a},getFrameMs(){return r},getAvg(){if(n===0)return 0;let i=0;for(let o=0;o<n;o++)i+=e[o];let s=i/n;return s>0?1e3/s:0},getLow1Percent(){if(n===0)return 0;let i=Array.from(e.subarray(0,n)).sort((c,l)=>l-c),s=Math.max(0,Math.floor(i.length*.01)-1),o=i[s];return o>0?1e3/o:0},reset(){t=0,n=0,a=0,r=0}}}var No=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i,On=null;function _a(){if(On)return On;let e=navigator.userAgent||"",t=No.test(e),n="ontouchstart"in window&&window.innerWidth<=1024,a=navigator.hardwareConcurrency||4,r=navigator.deviceMemory||null,i=navigator.connection?.saveData||!1,s=t||n,o;return i?o=!0:typeof r=="number"?o=r<4||a<4:o=a<4||s,On={hardwareConcurrency:a,deviceMemory:r,isMobile:s,isLiteRecommended:o,saveData:i,dpr:Math.min(window.devicePixelRatio||1,s?1:1.5)},On}function qe(){try{let e=localStorage.getItem("umbral-vision:lite-mode");if(e==="on")return!0;if(e==="off")return!1}catch{}return _a().isLiteRecommended}function Vr(e){try{localStorage.setItem("umbral-vision:lite-mode",e?"on":"off")}catch{}try{window.dispatchEvent(new CustomEvent("uv:lite-mode",{detail:{lite:!!e}}))}catch{}}var Gr={lite:{name:"lite",particleSize:128,maxDpr:1,renderScale:.7,minRenderScale:.5,bloomMips:1,bloomQuality:5,simSteps:1,trailLength:1,targetFrameMs:22,minFrameMs:12},high:{name:"high",particleSize:256,maxDpr:1.5,renderScale:.9,minRenderScale:.55,bloomMips:2,bloomQuality:9,simSteps:1,trailLength:1.35,targetFrameMs:19,minFrameMs:11},ultra:{name:"ultra",particleSize:512,maxDpr:2,renderScale:1,minRenderScale:.6,bloomMips:3,bloomQuality:11,simSteps:1,trailLength:1.6,targetFrameMs:15,minFrameMs:8}};function Na(e){return Gr[e]||Gr.high}function Ba(e){let t=e.renderScale,n=0,a=0;return{get scale(){return t},reset(){t=e.renderScale,n=0,a=0},sample(r){if(!Number.isFinite(r)||r<=0)return!1;r>e.targetFrameMs?(n++,a=0):r<e.minFrameMs?(a++,n=0):(n=0,a=0);let i=t;return n>=45&&t>e.minRenderScale?(i=Math.max(e.minRenderScale,t-.1),n=0):a>=180&&t<1&&(i=Math.min(1,t+.05),a=0),i!==t?(t=i,!0):!1}}}var zn=class{constructor(t={}){this.container=t.container||null,this.quality=Na(t.quality||"high"),this.adaptive=Ba(this.quality),this.onScaleChange=t.onScaleChange||null,this.pointer={x:0,y:0},this.frameMs=0,this.fps=0,this.cpuMs=0,this.contextLost=!1,this.disposed=!1,this.canvas=t.canvas||document.createElement("canvas"),this.canvas.className="uv-engine-canvas",this.canvas.style.position="absolute",this.canvas.style.inset="0",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.pointerEvents="none",this.canvas.style.zIndex="0",this.canvas.setAttribute("aria-hidden","true"),this.container&&this.canvas.parentNode!==this.container&&this.container.appendChild(this.canvas);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0,desynchronized:!0});if(!n)throw this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),new Error("WebGL 2 no est\xE1 disponible en este navegador");this.gl=n,this.refreshExtensions(),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.clearColor(0,0,0,1),this._onResize=()=>this.resize(),this._onPointer=a=>{this.pointer.x=a.clientX/Math.max(1,window.innerWidth)*2-1,this.pointer.y=-(a.clientY/Math.max(1,window.innerHeight)*2-1)},window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointer,{passive:!0}),this._lastFrameTime=0,this.resize()}refreshExtensions(){let t=this.gl;t&&(this.extFloat=t.getExtension("EXT_color_buffer_float"),this.extHalfFloat=t.getExtension("EXT_color_buffer_half_float"),this.extFloatLinear=t.getExtension("OES_texture_float_linear"),t.getExtension("OES_texture_half_float_linear"))}get width(){return this.canvas.width}get height(){return this.canvas.height}get output(){return{width:this.canvas.width,height:this.canvas.height}}get aspect(){return this.canvas.width/Math.max(1,this.canvas.height)}_cssSize(){if(this.container){let t=this.container.getBoundingClientRect();if(t.width>0&&t.height>0)return{width:t.width,height:t.height};if(this.container.clientWidth>0&&this.container.clientHeight>0)return{width:this.container.clientWidth,height:this.container.clientHeight}}return{width:window.innerWidth||1,height:window.innerHeight||1}}resize(){if(this.disposed)return!1;let{width:t,height:n}=this._cssSize(),r=Math.min(window.devicePixelRatio||1,this.quality.maxDpr)*this.adaptive.scale,i=Math.max(2,Math.round(t*r)),s=Math.max(2,Math.round(n*r));return this.cssWidth=t,this.cssHeight=n,i===this.canvas.width&&s===this.canvas.height?!1:(this.canvas.width=i,this.canvas.height=s,this.gl.viewport(0,0,i,s),this.onScaleChange&&this.onScaleChange(i,s),!0)}setQuality(t){let n=Na(t);return n.name===this.quality.name?!1:(this.quality=n,this.adaptive=Ba(n),this.resize(),!0)}sampleFrame(t){return!Number.isFinite(t)||t<=0?!1:(this.frameMs=this.frameMs===0?t:this.frameMs*.9+t*.1,this.fps=1e3/Math.max(1,this.frameMs),this.adaptive.sample(t)?this.resize():!1)}beginFrame(){let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clear(t.COLOR_BUFFER_BIT)}getStats(){return{fps:Math.round(this.fps*10)/10,frameMs:Math.round(this.frameMs*100)/100,cpuMs:Math.round(this.cpuMs*100)/100,width:this.canvas.width,height:this.canvas.height,cssWidth:this.cssWidth,cssHeight:this.cssHeight,scale:Math.round(this.adaptive.scale*100)/100,quality:this.quality.name}}dispose(){if(this.disposed)return;this.disposed=!0,window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointer),this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas);let t=this.gl.getExtension("WEBGL_lose_context");t&&t.loseContext(),this.gl=null}};var pc=Object.freeze(["keep","merge","refactor","retire"]),Un=Object.freeze({fluidFields:{decision:"keep",family:"fluidFields",variant:"membrane",classic:!1,reason:"T\xE9cnica GPU propia y buena base de variantes."},organicStructures:{decision:"keep",family:"organicStructures",variant:"knot",classic:!1,reason:"Mesh 3D con Fresnel y silueta propia."},mathematicalForms:{decision:"keep",family:"mathematicalForms",variant:"mandelbulb",classic:!1,reason:"Raymarch + SDF con alto techo visual."},temporalVeil:{decision:"refactor",family:"temporalSystems",variant:"veil",classic:!1,reason:"Base del feedback global y de la familia temporal."},tunnel:{decision:"refactor",family:"kineticGeometry",variant:"tunnel",classic:!0,reason:"Concepto de t\xFAnel reutilizable como variante geom\xE9trica."},spiral:{decision:"refactor",family:"kineticGeometry",variant:"spiral",classic:!0,reason:"Espiral cl\xE1sica; variante de geometr\xEDa cin\xE9tica."},mandala:{decision:"refactor",family:"kineticGeometry",variant:"mandala",classic:!0,reason:"Simetr\xEDa radial; variante de geometr\xEDa cin\xE9tica."},particles:{decision:"merge",family:"fluidFields",variant:"swarm",classic:!0,reason:"Se solapa con Fluid Fields; queda como variante y cl\xE1sico."},waves:{decision:"refactor",family:"wavesAndFields",variant:"waves",classic:!0,reason:"Base de la familia de ondas y campos."},fractal:{decision:"refactor",family:"fractalGrowth",variant:"tree",classic:!0,reason:"Recursi\xF3n ramificada; base de crecimiento fractal."},matrix:{decision:"retire",family:"classics",variant:"matrix",classic:!0,reason:"Referencia literal; no es una familia visual."},glitch:{decision:"retire",family:"classics",variant:"glitch",classic:!0,reason:"Su valor es post-proceso/transici\xF3n, no una familia."},melt:{decision:"retire",family:"classics",variant:"melt",classic:!0,reason:"Efecto puntual fuera de la taxonom\xEDa principal."},fractalGlitch:{decision:"merge",family:"fractalGrowth",variant:"glitch",classic:!0,reason:"Duplicaba el fractal con interferencias."},waveGlitch:{decision:"merge",family:"wavesAndFields",variant:"glitch",classic:!0,reason:"Duplicaba las ondas con interferencias."},sacredGeometry:{decision:"merge",family:"kineticGeometry",variant:"sacred",classic:!0,reason:"Casi id\xE9ntico a mandala; variante sagrada."},biomech:{decision:"refactor",family:"organicStructures",variant:"biomech",classic:!0,reason:"Estructura org\xE1nica; variante de Organic Structures."},dune:{decision:"merge",family:"wavesAndFields",variant:"dunes",classic:!0,reason:"Ondas + geometr\xEDa; variante de dunas."},yinYang:{decision:"retire",family:"classics",variant:"yinYang",classic:!0,reason:"S\xEDmbolo \xFAnico, no una familia."}});function j(e,t,n,a=!1){return{label:e,effect:t,structural:n,implemented:a}}var Te=Object.freeze({fluidFields:{id:"fluidFields",label:"Fluid Fields",description:"Tejido de part\xEDculas y membranas vivas.",renderer:"webgl",effect:"fluidFields",defaultVariant:"membrane",variants:{membrane:j("Membrana","fluidFields",{topology:"open-cylinder",folds:3},!0),torus:j("Toro","fluidFields",{topology:"torus",folds:0},!0),ribbon:j("Cinta","fluidFields",{topology:"twisted-ribbon",folds:2},!0),smoke:j("Humo","fluidFields",{topology:"volume",folds:5},!0),swarm:j("Enjambre","fluidFields",{topology:"free-swarm",folds:0},!0),vortex:j("V\xF3rtice","fluidFields",{topology:"spiral-disk",folds:2},!0)}},organicStructures:{id:"organicStructures",label:"Organic Structures",description:"Membranas topol\xF3gicas transl\xFAcidas y volumen real.",renderer:"webgl",effect:"organicStructures",defaultVariant:"knot",variants:{knot:j("Nudo","organicStructures",{topology:"torus-knot",shell:"translucent"},!0),cell:j("C\xE9lula","organicStructures",{topology:"cell",shell:"membrane"},!0),coral:j("Coral","organicStructures",{topology:"coral",shell:"branched"},!0),biomech:j("Biomech","organicStructures",{topology:"biomech",shell:"segmented"},!0),bioweb:j("Bioweb","organicStructures",{topology:"cellular-web",shell:"filaments"})}},mathematicalForms:{id:"mathematicalForms",label:"Mathematical Forms",description:"Formas matem\xE1ticas volum\xE9tricas por ray marching.",renderer:"webgl",effect:"mathematicalForms",defaultVariant:"mandelbulb",variants:{mandelbulb:j("Mandelbulb","mathematicalForms",{surface:"mandelbulb",symmetry:"radial"},!0),knot:j("Nudo SDF","mathematicalForms",{surface:"torus-knot",symmetry:"none"},!0),lattice:j("Ret\xEDcula","mathematicalForms",{surface:"lattice",symmetry:"cubic"},!0),orb:j("Orbe","mathematicalForms",{surface:"sphere",symmetry:"radial"},!0)}},temporalSystems:{id:"temporalSystems",label:"Temporal Systems",description:"Estelas, acumulaci\xF3n y memoria visual.",renderer:"webgl",effect:"temporalVeil",defaultVariant:"veil",variants:{veil:j("Velo","temporalVeil",{feedback:"warp",emitters:"filaments"},!0),echo:j("Eco","temporalVeil",{feedback:"echo",emitters:"rings"},!0),smear:j("Smear","temporalVeil",{feedback:"directional",emitters:"streaks"},!0),tunnel:j("T\xFAnel temporal","temporalVeil",{feedback:"zoom",emitters:"tunnel"},!0),datamosh:j("Datamosh","temporalVeil",{feedback:"blocks",emitters:"glitch"})}},kineticGeometry:{id:"kineticGeometry",label:"Kinetic Geometry",description:"Geometr\xEDa cin\xE9tica: t\xFAneles, espirales y simetr\xEDas radiales.",renderer:"p5",effect:"tunnel",defaultVariant:"tunnel",variants:{tunnel:j("T\xFAnel","tunnel",{symmetry:"radial",motif:"ellipses"},!0),spiral:j("Espiral","spiral",{symmetry:"spiral",motif:"dots"},!0),mandala:j("M\xE1ndala","mandala",{symmetry:"radial",motif:"petals"},!0),sacred:j("Sagrada","sacredGeometry",{symmetry:"radial",motif:"polygons"},!0),flower:j("Flor","mandala",{symmetry:"radial",motif:"flower"},!0),lineLattice:j("Ret\xEDcula de l\xEDneas","mandala",{symmetry:"radial",motif:"line-lattice"})}},wavesAndFields:{id:"wavesAndFields",label:"Waves & Fields",description:"Ondas, dunas e interferencias sobre el plano.",renderer:"p5",effect:"waves",defaultVariant:"waves",variants:{waves:j("Olas","waves",{field:"sine-lines",motif:"layered"},!0),glitch:j("Olas Glitch","waveGlitch",{field:"sine-distorted",motif:"glitch"},!0),dunes:j("Dunas","dune",{field:"dunes",motif:"sand"},!0),interference:j("Interferencia","waves",{field:"interference",motif:"ripples"},!0)}},fractalGrowth:{id:"fractalGrowth",label:"Fractal Growth",description:"Crecimiento recursivo y estructuras ramificadas.",renderer:"p5",effect:"fractal",defaultVariant:"tree",variants:{tree:j("\xC1rbol","fractal",{growth:"recursive-tree",motif:"branches"},!0),glitch:j("\xC1rbol Glitch","fractalGlitch",{growth:"recursive-tree",motif:"glitch"},!0),coral:j("Coral","biomech",{growth:"radial",motif:"coral"},!0),tendril:j("Tendril","biomech",{growth:"radial",motif:"tendrils"},!0),lightning:j("Rel\xE1mpago","fractal",{growth:"recursive-lightning",motif:"branches"})}},classics:{id:"classics",label:"Cl\xE1sicos",description:"Efectos hist\xF3ricos conservados fuera de la taxonom\xEDa principal.",renderer:"p5",effect:"matrix",defaultVariant:"matrix",variants:{matrix:j("Matrix","matrix",{motif:"code-rain"},!0),glitch:j("Glitch","glitch",{motif:"scanlines"},!0),melt:j("Melt","melt",{motif:"dripping"},!0),yinYang:j("Yin Yang","yinYang",{motif:"symbol"},!0)}}}),Bo=Object.freeze(Object.keys(Te));function Qt(e){return Object.prototype.hasOwnProperty.call(Te,e)?Te[e]:null}function Da(e){let t=Un[e];if(t)return t.family;for(let n of Object.values(Te)){if(n.effect===e)return n.id;for(let a of Object.values(n.variants))if(a.effect===e)return n.id}return null}function bt(e){if(!e)return null;for(let t of Object.values(Te))if(t.variants?.[e.variant]?.effect===e.effect)return t.id;return Da(e.effect)}function Re(e){let t=Un[e];return t?t.variant:"default"}function Lt(e,t){let n=Qt(e);if(!n)return null;let a=t&&n.variants[t]?t:n.defaultVariant,r=n.variants[a];return{family:n,variantId:a,entry:r,effect:r.effect||n.effect}}function mn({includeClassics:e=!0}={}){return Bo.filter(t=>e||t!=="classics").map(t=>Te[t])}function Hr(){return Object.keys(Un).filter(e=>Un[e].decision==="retire")}function Do(e,t){let n=Qt(e);if(!n)return 0;let r=Object.keys(n.variants).indexOf(t);return r<0?0:r}function Oo(e,t){let n=Qt(e);if(!n)return null;let a=Object.keys(n.variants);return a[Math.max(0,Math.min(a.length-1,Number(t)|0))]||n.defaultVariant}function qr(e,t){let n=Da(e);return n?Do(n,t||Re(e)):0}function $r(e,t){let n=Da(e);return n?Oo(n,t):Re(e)}var Wr=Object.freeze(["dissolve","luma","zoom","wipe","feedback"]),yc=Object.freeze(["smooth","cubic","expo","linear"]),Kr=Object.freeze({dissolve:"Disolver",luma:"Luz",zoom:"Zoom",wipe:"Barrido",feedback:"Feedback"});function Oa(e,t,n){return Math.min(n,Math.max(t,e))}function Yr(e,t){let n=Oa(Number(t)||0,0,1);switch(e){case"linear":return n;case"cubic":return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;case"expo":return n===0?0:n===1?1:n<.5?Math.pow(2,20*n-10)/2:(2-Math.pow(2,-20*n+10))/2;case"smooth":default:return n*n*(3-2*n)}}function Xr(e){switch(e){case"luma":return 1;case"zoom":return 2;case"wipe":return 3;case"feedback":return 1;default:return 0}}function Qr(e){switch(e){case"cubic":return"cubic-bezier(0.22, 0.8, 0.25, 1)";case"expo":return"cubic-bezier(0.16, 1, 0.3, 1)";case"linear":return"linear";case"smooth":default:return"ease-in-out"}}function jr(e){return e?.effect?bt(e):null}function Zr(e={}){let t=Number.isFinite(e.seed)?e.seed>>>0:null,n=e.random||(t!=null?_e(t):Math.random),a=jr(e.from),r=jr(e.to),i=!!(a&&r&&a===r),s=e.sameBackend!==!1,o=e.audio||{},c=Oa((Number(o.level)||0)*.45+(Number(o.kickFlash)||0)*.35+(Number(o.bassFast)||0)*.2,0,1),l;s?i?l=["dissolve","zoom","luma"]:l=["zoom","wipe","luma","feedback","dissolve"]:l=["luma","dissolve","wipe"];let f=l.filter(x=>x!==e.lastType),d=f.length?f:l,m=d[Math.min(d.length-1,Math.floor(n()*d.length))],p=i?1500:s?2100:1400,u=i?700:s?1400:600,g=p+n()*u;g*=1-c*.24,g=Math.round(Oa(g,900,3800));let E=m==="zoom"||m==="feedback"?"cubic":m==="wipe"?"expo":"smooth",v=n()*Math.PI*2;return{type:m,durationMs:g,easing:E,direction:[Math.cos(v),Math.sin(v)],seed:Math.floor(n()*2147483647),sameFamily:i,sameBackend:s,energy:Math.round(c*100)/100}}function Jr(e){return e==="feedback"||e==="feedback-smear"?{amount:.2,decay:.025,zoom:.4}:e==="zoom"?{amount:.08,decay:.01,zoom:.2}:null}var ei={1:[1,0,0],2:[.62,.38,0],3:[.5,.3,.2]},Vn=class{constructor(t,n,a={}){this.gl=t,this.quad=n,this.mips=Math.max(1,Math.min(3,a.mips||2)),this.format=a.hdr?"rgba16f":"rgba8",this.bloomQuality=a.bloomQuality||9,this.bright=new de(t,He,Rr,"post:bright"),this.blur=new de(t,He,kr,"post:blur"),this.copy=new de(t,He,Lr,"post:copy"),this.mix=new de(t,He,Cr,"post:mix"),this.feedback=new de(t,He,Pr,"post:feedback"),this.composite=new de(t,He,Ir,"post:composite"),this.levels=[],this.mixTarget=null,this.feedbackTargets=[],this.feedbackIndex=0,this.width=0,this.height=0,this.disposed=!1}resize(t,n){if(t=Math.max(1,t|0),n=Math.max(1,n|0),t===this.width&&n===this.height)return;this.width=t,this.height=n;for(let c of this.levels)c.a.dispose(),c.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=new he(this.gl,{width:t,height:n,format:this.format});for(let c of this.feedbackTargets)c.dispose();let a=Math.max(1,t>>1),r=Math.max(1,n>>1);this.feedbackTargets=[new he(this.gl,{width:a,height:r,format:this.format}),new he(this.gl,{width:a,height:r,format:this.format})],this.feedbackIndex=0;let i=this.gl;for(let c of this.feedbackTargets)c.bind(),i.clearColor(0,0,0,1),i.clear(i.COLOR_BUFFER_BIT);i.bindFramebuffer(i.FRAMEBUFFER,null);let s=Math.max(1,t>>1),o=Math.max(1,n>>1);for(let c=0;c<this.mips;c++)this.levels.push({a:new he(this.gl,{width:s,height:o,format:this.format}),b:new he(this.gl,{width:s,height:o,format:this.format}),width:s,height:o}),s=Math.max(1,s>>1),o=Math.max(1,o>>1)}render(t,n,a={},r=null,i=1){let s=this.gl;if(this.levels.length===0)return;r&&this.mixTarget&&(this.mixTarget.bind(),s.clearColor(0,0,0,1),s.clear(s.COLOR_BUFFER_BIT),this.mix.use().set("uSceneA",0).set("uSceneB",1).set("uMix",Math.max(0,Math.min(1,i))).set("uMode",Xr(a.transitionType||"dissolve")).set("uDirection",a.transitionDirection||[1,0]).set("uSeed",Number(a.transitionSeed)||0),this._bindTexture(t.texture,0),this._bindTexture(r.texture,1),this.quad.draw(),t=this.mixTarget);let o=Math.max(0,Math.min(1,Number(a.feedback??0)));if(o>0&&this.feedbackTargets.length===2){let p=this.feedbackTargets[this.feedbackIndex],u=this.feedbackTargets[1-this.feedbackIndex];u.bind(),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),this.feedback.use().set("uScene",0).set("uPrev",1).set("uResolution",[u.width,u.height]).set("uTime",a.time??0).set("uFeedback",o).set("uDecay",Math.max(.5,Math.min(.999,Number(a.feedbackDecay??.92)))).set("uZoom",Number(a.feedbackZoom??.5)).set("uRotation",Number(a.feedbackRotation??.3)).set("uWarp",Number(a.feedbackWarp??.5)),this._bindTexture(t.texture,0),this._bindTexture(p.texture,1),this.quad.draw(),t=u,this.feedbackIndex=1-this.feedbackIndex}s.disable(s.DEPTH_TEST),s.disable(s.BLEND),s.disable(s.CULL_FACE),this.levels[0].a.bind(),s.clearColor(0,0,0,1),s.clear(s.COLOR_BUFFER_BIT),this.bright.use().set("uScene",0).set("uThreshold",a.bloomThreshold??.55).set("uKnee",a.bloomKnee??.25).set("uIntensity",1),this._bindTexture(t.texture,0),this.quad.draw();for(let p=0;p<this.levels.length;p++){let u=this.levels[p];if(p>0){let v=this.levels[p-1];u.a.bind(),s.clearColor(0,0,0,1),s.clear(s.COLOR_BUFFER_BIT),this.copy.use().set("uSource",0),this._bindTexture(v.a.texture,0),this.quad.draw()}let g=1/u.width,E=1/u.height;u.b.bind(),s.clear(s.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[g*1.4,0]).set("uQuality",this.bloomQuality),this._bindTexture(u.a.texture,0),this.quad.draw(),u.a.bind(),s.clear(s.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[0,E*1.4]).set("uQuality",this.bloomQuality),this._bindTexture(u.b.texture,0),this.quad.draw()}s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,n.width,n.height),s.clearColor(0,0,0,1),s.clear(s.COLOR_BUFFER_BIT);let l=ei[this.levels.length]||ei[1],f=this.levels[0]?.a,d=this.levels[1]?.a||f,m=this.levels[2]?.a||d;this.composite.use().set("uScene",0).set("uBloom0",1).set("uBloom1",2).set("uBloom2",3).set("uBloomWeights",l).set("uBloomStrength",a.bloomStrength??.9).set("uExposure",a.exposure??1).set("uVignette",a.vignette??.55).set("uGrain",a.grain??.035).set("uAberration",a.aberration??.012).set("uDuotone",Math.max(0,Math.min(1,Number(a.duotone??0)))).set("uDuotoneShadow",a.duotoneShadow||[.012,.01,.028]).set("uDuotoneMid",a.duotoneMid||[.32,.2,.62]).set("uDuotoneHighlight",a.duotoneHighlight||[.95,.93,1]).set("uTime",a.time??0).set("uResolution",[n.width,n.height]),this._bindTexture(t.texture,0),this._bindTexture(f?.texture??null,1),this._bindTexture(d?.texture??null,2),this._bindTexture(m?.texture??null,3),this.quad.draw()}_bindTexture(t,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,t)}dispose(){if(!this.disposed){this.disposed=!0;for(let t of this.levels)t.a.dispose(),t.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=null;for(let t of this.feedbackTargets)t.dispose();this.feedbackTargets=[],this.bright.dispose(),this.blur.dispose(),this.copy.dispose(),this.mix.dispose(),this.feedback.dispose(),this.composite.dispose()}}};var Ga=2,zo=Object.freeze(["manual","generated","mutated"]),za=Object.freeze({mode:"procedural",hue:.56,saturation:.9}),ie=Object.freeze({bloom:.85,exposure:.98,vignette:.55,grain:.028,aberration:.014,feedback:.25,feedbackDecay:.92,duotone:0,duotoneShadow:[.012,.01,.028],duotoneMid:[.32,.2,.62],duotoneHighlight:[.95,.93,1]}),Uo=Object.freeze({enabled:!0,rates:{hue:.01,warp:.015}}),Ua=0;function Fe(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Vo(e){return e==null?e:JSON.parse(JSON.stringify(e))}function $e(e,t,n){return Math.min(n,Math.max(t,e))}function ke(e,t){let n=Number(e);return Number.isFinite(n)?n:t}function yt(){try{let e=globalThis.crypto;if(e&&typeof e.getRandomValues=="function"){let t=new Uint32Array(1);return e.getRandomValues(t),t[0]>>>0}}catch{}return Math.random()*4294967295>>>0}function xt(e="sc"){Ua=(Ua+1)%16777215;let t=Math.random().toString(36).slice(2,7);return`${e}_${Date.now().toString(36)}_${Ua.toString(36)}_${t}`}function Go(e){let t=Fe(e)?e:{};return{...za,...t,hue:$e(ke(t.hue,za.hue),0,1),saturation:$e(ke(t.saturation,za.saturation),0,1)}}function Va(e,t){return!Array.isArray(e)||e.length!==3?t.slice():e.map((n,a)=>$e(ke(n,t[a]),0,1))}function Ho(e){let t=Fe(e)?e:{},n={...ie,...t};return n.bloom=$e(ke(n.bloom,ie.bloom),0,3),n.exposure=$e(ke(n.exposure,ie.exposure),.1,3),n.vignette=$e(ke(n.vignette,ie.vignette),0,1),n.grain=$e(ke(n.grain,ie.grain),0,.2),n.aberration=$e(ke(n.aberration,ie.aberration),0,.1),n.feedback=$e(ke(n.feedback,ie.feedback),0,1),n.feedbackDecay=$e(ke(n.feedbackDecay,ie.feedbackDecay),.5,.999),n.duotone=$e(ke(n.duotone,ie.duotone),0,1),n.duotoneShadow=Va(n.duotoneShadow,ie.duotoneShadow),n.duotoneMid=Va(n.duotoneMid,ie.duotoneMid),n.duotoneHighlight=Va(n.duotoneHighlight,ie.duotoneHighlight),n}function qo(e){let t=Fe(e)?e:{},n=Fe(t.rates)?t.rates:{};return{enabled:t.enabled!==!1,rates:{...Uo.rates,...n}}}function $o(e){if(!e||!Fe(e))return null;let t=ke(e.timeOffset,0);return{timeOffset:Math.max(0,t)}}function N(e={}){let t=String(e.effect||"fluidFields"),n=String(e.variant||Re(t)),a=Math.max(0,Math.floor(ke(e.seed??e.params?.seed,1)))>>>0,r=new Date().toISOString(),i=zo.includes(e.origin)?e.origin:"manual";return{schemaVersion:Ga,id:String(e.id||xt()),name:String(e.name||""),createdAt:e.createdAt||r,updatedAt:e.updatedAt||r,origin:i,parentId:e.parentId?String(e.parentId):null,effect:t,variant:n,seed:a,params:Fe(e.params)?Vo(e.params):{},palette:Go(e.palette),post:Ho(e.post),drift:qo(e.drift),moment:$o(e.moment),tags:Array.isArray(e.tags)?e.tags.map(String):[],favorite:!!e.favorite}}function Et(e){if(!Fe(e))throw new Error("Escena inv\xE1lida: se esperaba un objeto");if(e.scene&&Fe(e.scene))return Et(e.scene);if(!e.state&&!e.effect)throw new Error("Escena inv\xE1lida: falta effect");if(e.state&&Fe(e.state))return dn(e.state,{id:e.id,name:e.name,createdAt:e.createdAt});let t=Number(e.schemaVersion??1);if(t>Ga)throw new Error(`schemaVersion ${t} no soportada (m\xE1xima ${Ga})`);return N(e)}function dn(e={},t={}){let n=e.effect||"fluidFields",a=Fe(e.params)?e.params:{},r=e.variant||Fe(e.scene)&&e.scene.variant||Re(n),i=e.seed??a.seed??(Fe(e.scene)?e.scene.seed:void 0),s=Fe(e.scene)?e.scene:{};return N({...s,effect:n,variant:r,seed:i,params:a,id:t.id||s.id,name:t.name||s.name,createdAt:t.createdAt||s.createdAt,origin:s.origin||"manual",parentId:s.parentId||null,palette:s.palette,post:s.post,drift:s.drift,moment:s.moment,tags:s.tags,favorite:s.favorite})}function Gn(e){let t=N(e);return{...t.params,seed:t.seed}}function jo(e){let t=globalThis.TextEncoder,n=new t().encode(e),a="",r=32768;for(let c=0;c<n.length;c+=r)a+=String.fromCharCode(...n.subarray(c,c+r));let i=globalThis.btoa,s=globalThis.Buffer;return(typeof i=="function"?i(a):s.from(a,"binary").toString("base64")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Wo(e){let t=String(e).replace(/-/g,"+").replace(/_/g,"/"),n=t+"=".repeat((4-t.length%4)%4),a=globalThis.atob,r=globalThis.Buffer,i=typeof a=="function"?a(n):r.from(n,"base64").toString("binary"),s=Uint8Array.from(i,c=>c.charCodeAt(0)),o=globalThis.TextDecoder;return new o().decode(s)}function ti(e){let t=N(e),n={e:t.effect,r:t.variant,s:t.seed,p:t.params,l:t.palette,o:t.post,d:t.drift,m:t.moment,n:t.name||void 0};return jo(JSON.stringify(n))}function ni(e){if(!e)return null;try{let t=JSON.parse(Wo(e));return!Fe(t)||!t.e?null:N({effect:t.e,variant:t.r,seed:t.s,params:t.p,palette:t.l,post:t.o,drift:t.d,moment:t.m,name:t.n})}catch{return null}}var Ha="fluidFields";function Ko(e){return!Number.isFinite(e)||e<=0?1/60:Math.min(e,.05)}function Yo(e){return e&&e!=="auto"?e:qe()?"lite":"high"}function Xo(e,t=Math.random){return e==="auto"?1500+t()*2500:Math.max(0,Number(e)||0)}function ai(e={}){let{container:t=null,canvas:n=null,autoStart:a=!0,effectName:r=Ha,params:i={},onStats:s=null}=e,o=Yo(e.quality),c=Dn(),l=null,f=null,d=null,m=null,p=null,u=null,g=null,E=null,v=!1,x=0,h=0,y=!1,S=0,w={},M={};function A(){d&&(d.dispose(),d=null),f||(f=pt(l.gl));let C=Ie(l.gl,"rgba16f");d=new Vn(l.gl,f,{mips:l.quality.bloomMips,hdr:C,bloomQuality:l.quality.bloomQuality}),d.resize(l.width,l.height)}function R(C,T){let z=zr(C,l,T||i);return z.initialize(),z.onResize(l.width,l.height),z}function L(C,T){m&&(m.dispose(),m=null),p&&(p.dispose(),p=null),u=null,A(),g=C,m=R(C,T)}function O(C){if(!v)return;if(x=requestAnimationFrame(O),document.visibilityState==="hidden"){h=C;return}let T=h===0?16.67:C-h;h=C,c.tick(T);let z=Ko(T/1e3);Pn(z);let oe=Le(),ye=typeof performance<"u"?performance.now():Date.now();try{V(z,oe)}catch(ve){console.error("UmbralEngine frame error:",ve),q();return}let ge=typeof performance<"u"?performance.now():Date.now();l.cpuMs=ge-ye,l.sampleFrame(T)&&(m.onResize(l.width,l.height),p&&p.onResize(l.width,l.height)),s&&C-S>500&&(S=C,s(ue()))}function V(C,T=Le()){let z=1;if(p&&u){u.elapsed+=C;let Ot=Math.min(1,u.elapsed/Math.max(.001,u.duration));z=Yr(u.easing||"smooth",Ot),p.setAudioFeatures?.(T),p.update(C,T),p.render(l)}m.setAudioFeatures?.(T),m.update(C,T),m.render(l);let oe=p?p.getSceneTarget():null,ye=m.getSceneTarget(),ge=E?.palette?.mode,De=ge&&ge!=="procedural"?E.post:null,ve={...m.getPostParams(),...De||{}},We=T.enabled?m.params?.audio??1:0,Je=te(),et=Number(Je.volume?.exposure??.2),lt=Number(Je.volume?.bloom??.15),Dt=Number(Je.kick?.bloomPulse??.18),Me=Je.feedback||{},aa=Ot=>Math.min(1,Math.max(0,Number(Ot)||0)),xe={exposure:(ve.exposure??1)*(1+(T.rms*et+T.kickFlash*et*.6)*We),bloomStrength:(ve.bloomStrength??1)*(1+(T.high*.3+T.rms*lt+T.kickFlash*Dt)*We),feedback:aa((ve.feedback??Me.amount??.25)+((T.bassFast||0)*Number(Me.bassZoom??.35)*.22+(T.kickFlash||0)*.12)*We),feedbackDecay:Math.min(.999,Math.max(.5,(ve.feedbackDecay??Me.decay??.92)-(T.kick||0)*Number(Me.kickDecay??.035)*We)),feedbackZoom:Math.max(0,(ve.feedbackZoom??Me.zoom??.5)+(T.bassFast||0)*Number(Me.bassZoom??.35)*We),feedbackRotation:(ve.feedbackRotation??Me.rotation??.3)+(T.midFast||0)*Number(Me.midRotation??.4)*We,feedbackWarp:Math.max(0,(ve.feedbackWarp??Me.warp??.5)+(T.highFast||0)*Number(Me.highWarp??.25)*We)},ct=Jr(u?.type);ct&&(xe.feedback=aa(xe.feedback+ct.amount),xe.feedbackDecay=Math.min(.985,xe.feedbackDecay+ct.decay),xe.feedbackZoom=Math.max(0,xe.feedbackZoom+ct.zoom)),d.render(oe||ye,l.output,{...ve,...xe,...w,transitionType:u?.type||"dissolve",transitionDirection:u?.direction||[1,0],transitionSeed:u?.seed||0,transitionProgress:z},oe?ye:null,z),p&&u&&u.elapsed>=u.duration&&(p.dispose(),p=null,u=null)}function W(){y||v||(v=!0,h=0,O(typeof performance<"u"?performance.now():Date.now()))}function q(){v=!1,x&&cancelAnimationFrame(x),x=0}function B(C){return Xo(C)}function _(C){let T={...C||{}};return delete T.variant,delete T.seed,T}function P(C=null){let T=m?m.getParameters():{},z=$r(g,T.variant??0);return N({...C||E||{},effect:g,variant:z,seed:T.seed??1,params:_(T)})}function U(C,T,z={}){if(!X(C))throw new Error(`Efecto GPU desconocido: ${C}`);if(C===g)return T&&m.setParameters(T),E=z.scene?N({...z.scene,effect:C}):P(),m;g&&m&&(M[g]=m.getParameters());let oe=B(z.transitionMs??0),ye=m,ge=g,De=R(C,{...i,...M[C]||{},...T||{}});return ye&&oe>0?(p&&p.dispose(),p=ye,u={from:ge,to:C,elapsed:0,duration:oe/1e3,type:z.transitionType||"dissolve",easing:z.transitionEasing||"smooth",direction:z.transitionDirection||[1,0],seed:z.transitionSeed||0}):ye&&(ye.dispose(),u=null,p=null),m=De,g=C,E=z.scene?N({...z.scene,effect:C}):P(),m}function Y(C,T={}){let z=N(C);if(!X(z.effect))throw new Error(`La escena usa un efecto no-GPU: ${z.effect}`);let oe=qr(z.effect,z.variant),ye={...Gn(z),variant:oe},ge=B(T.transitionMs??0);if(z.effect===g&&m&&ge>0){M[g]=m.getParameters();let De=m,ve=R(z.effect,{...i,...M[z.effect]||{},...ye});return p&&p.dispose(),p=De,u={from:g,to:z.effect,elapsed:0,duration:ge/1e3,type:T.transitionType||"dissolve",easing:T.transitionEasing||"smooth",direction:T.transitionDirection||[1,0],seed:T.transitionSeed||0},m=ve,E=N({...z,effect:z.effect,variant:z.variant,seed:z.seed}),E}return U(z.effect,ye,{...T,scene:z}),E=N({...z,effect:z.effect,variant:z.variant,seed:z.seed}),E}function ae(){return m?P():null}function re(C){if(!m)return[];let T=m.setParameters(C);return p&&p.setParameters(C),T.length&&(E=P()),T}function ee(){return m?m.getParameters():{}}function Z(){return m?m.getSchema():{}}function le(C){if(!l.setQuality(C))return;let T=m?m.getParameters():i;L(g,T)}function ce(C){Object.assign(w,C||{})}function ue(){return{...l.getStats(),effect:g,particleSize:m?.particleSize||0,particleCount:m?.particleCount||0,activeParticles:m?.particleCount?Math.floor(m.particleCount*(m.params.density??1)):0,transitioning:!!u,transitionFrom:u?.from||null,transitionType:u?.type||null,transitionProgress:u?Math.round(u.elapsed/u.duration*100)/100:1,renderer:"webgl2"}}function Ze(){l&&(l.canvas.style.display="block",W())}function st(){l&&(q(),p&&(p.dispose(),p=null),u=null,l.canvas.style.display="none")}function we(C){C.preventDefault(),q(),l.contextLost=!0,l.canvas.dispatchEvent(new CustomEvent("uv:engine-context-lost"))}function At(){l.contextLost=!1;let C=g||Ha,T=(z=0)=>{if(!y){l.refreshExtensions?.();try{let oe=m?m.getParameters():i;L(C,oe),l.resize(),m.onResize(l.width,l.height),W()}catch(oe){if(z<3){setTimeout(()=>T(z+1),120);return}console.error("No se pudo restaurar el contexto WebGL:",oe),window.dispatchEvent(new CustomEvent("uv:engine-restore-failed",{detail:{error:oe}}))}}};typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>T(0)):T(0)}function I(){y||(y=!0,q(),fe(),m&&m.dispose(),m=null,E=null,p&&p.dispose(),p=null,d&&d.dispose(),d=null,f&&f.dispose(),f=null,l&&(l.canvas.removeEventListener("webglcontextlost",we),l.canvas.removeEventListener("webglcontextrestored",At),l.dispose()),l=null)}l=new zn({container:t,canvas:n,quality:o,onScaleChange:(C,T)=>{d&&d.resize(C,T),m&&m.onResize(C,T),p&&p.onResize(C,T)}}),l.canvas.addEventListener("webglcontextlost",we,!1),l.canvas.addEventListener("webglcontextrestored",At,!1);function K(C){let T=C?.detail?.lite??qe();le(T?"lite":"high")}window.addEventListener("uv:lite-mode",K);let fe=()=>window.removeEventListener("uv:lite-mode",K);try{L(r||Ha,i)}catch(C){throw d&&d.dispose(),d=null,f&&f.dispose(),f=null,window.removeEventListener("uv:lite-mode",K),l.dispose(),l=null,C}return a&&W(),{get canvas(){return l?.canvas||null},get gl(){return l?.gl||null},get renderer(){return l},get effect(){return m},get currentEffect(){return g},get currentScene(){return E?N(E):null},get transitioning(){return!!u},get running(){return v},get fpsCounter(){return c},start:W,stop:q,show:Ze,hide:st,renderFrame:V,setEffect:U,setScene:Y,getScene:ae,setParameters:re,getParameters:ee,getSchema:Z,setQuality:le,setPostParams:ce,getStats:ue,dispose:I}}function $a(e,t){return!(e&&t)}function qa(e){e&&(e.parentNode?e.parentNode.removeChild(e):e.remove?.())}function ri(e={}){let t=e.source;if(!t||!t.width||!t.height)return null;let n=e.container||document.body,a=n.ownerDocument||document,r=Math.max(0,Number(e.durationMs)||0),i=e.easing||"ease-in-out",s=e.type||"dissolve",o;try{o=a.createElement("canvas")}catch{return null}o.width=t.width,o.height=t.height,o.className="uv-backend-crossfade",o.setAttribute("aria-hidden","true"),o.style.position="fixed",o.style.inset="0",o.style.width="100%",o.style.height="100%",o.style.zIndex="5",o.style.pointerEvents="none",o.style.opacity="1",o.style.transformOrigin="center",o.style.willChange="opacity, transform, clip-path",o.style.transition=`opacity ${r}ms ${i}, transform ${r}ms ${i}, clip-path ${r}ms ${i}`,s==="wipe"&&(o.style.clipPath="inset(0 0 0 0)");let c;try{c=e.contextFactory?e.contextFactory(o):o.getContext("2d")}catch{c=null}if(!c)return null;try{c.drawImage(t,0,0)}catch{return qa(o),null}n.appendChild(o);let l=e.requestFrame||(typeof requestAnimationFrame=="function"?requestAnimationFrame:u=>setTimeout(u,16)),f=e.setTimeoutFn||(typeof setTimeout=="function"?setTimeout:u=>u()),d=!1,m=!1;function p(){m||(m=!0,s==="zoom"?(o.style.transform="scale(1.08)",o.style.opacity="0"):s==="wipe"?o.style.clipPath="inset(0 0 0 100%)":o.style.opacity="0")}return{canvas:o,finish(){d||(d=!0,l(()=>l(p)),f(p,80),f(()=>qa(o),r+160))},cancel(){d||(d=!0,qa(o))}}}var fn=null,oi=null,It=null,pe=null,Ne=null,hn=null,G=null,Hn=null,ot=null,je=null,$n={isLite:!1},wt=!1,ii=null,_t=null,Qo=_a();function ja(){$n={...$n,isLite:qe()}}function Zo(){ot&&(ot.style.display="none"),Ne&&Ne.stop()}function si(){ot&&(ot.style.display="block")}function li(){return document.querySelector("#generator main")||document.body}function Jo(){return G?.canvas&&G.canvas.style.display!=="none"?G.canvas:ot&&ot.style.display!=="none"?ot:G?.canvas||ot}function ci(e){_t&&(_t.cancel(),_t=null);let t=Jo();t&&(_t=ri({source:t,durationMs:e.transitionMs,easing:Qr(e.transitionEasing),type:e.transitionType,container:document.body}))}function qn(){_t&&(_t.finish(),_t=null)}function ui(e,t={}){if(!pe)return{transitionMs:0};if(t.transitionMs===0)return{...t,transitionMs:0};if(t.transitionType&&Number.isFinite(Number(t.transitionMs)))return{...t};let n=X(pe),a=X(e),r=Wn(),i=N({effect:e,variant:Re(e)}),s=Zr({from:r,to:i,audio:Le(),lastType:ii,sameBackend:n===a});return ii=s.type,{...s,transitionMs:t.transitionMs==="auto"||t.transitionMs==null?s.durationMs:t.transitionMs,transitionType:t.transitionType||s.type,transitionEasing:t.transitionEasing||s.easing,transitionDirection:t.transitionDirection||s.direction,transitionSeed:t.transitionSeed??s.seed}}function Wa(e,t=null,n={}){if(!Xt[e]){console.warn("Efecto GPU no encontrado:",e);return}if(fn&&Zo(),Hn=t||Hn||li(),G){let a=G.currentEffect===e,r=G.running;G.setEffect(e,void 0,{transitionMs:a||!r?0:n.transitionMs??1e3,transitionType:n.transitionType,transitionEasing:n.transitionEasing,transitionDirection:n.transitionDirection,transitionSeed:n.transitionSeed}),G.show(),hn=G.fpsCounter}else{try{G=ai({container:Hn,effectName:e,quality:qe()?"lite":"auto"})}catch(a){console.error("No se pudo iniciar el motor GPU:",a),G=null,typeof window<"u"&&typeof window.dispatchEvent=="function"&&window.dispatchEvent(new CustomEvent("uv:engine-unavailable",{detail:{effectName:e,error:a}}));return}hn=G.fpsCounter}It=null,pe=e,je=G?.getScene?.()||N({effect:e,variant:Re(e)}),wt&&G&&G.stop()}function es(e,t=null){if(typeof p5>"u"){console.warn("p5.js no est\xE1 cargado \u2014 el visualizador requiere p5");return}if(rt[e]||(console.warn("Efecto no encontrado:",e),e="tunnel"),G&&G.hide(),si(),ja(),!fn){fn=new p5(n=>{n.setup=function(){let a=n.createCanvas(window.innerWidth,window.innerHeight),r=li();a&&a.elt&&r&&a.elt.parentNode!==r&&r.appendChild(a.elt),ot=a&&a.elt?a.elt:null;let i=Qo.isMobile?1:1.5;n.pixelDensity(Math.min(window.devicePixelRatio||1,i)),n.colorMode(n.HSB,360,100,100),n.stroke(255),n.noFill()},n.windowResized=function(){n.resizeCanvas(window.innerWidth,window.innerHeight)},ja(),pe=e,je=N({effect:e,variant:Re(e)}),oi=n,It=rt[e](n),hn=Dn(),Ne=Ur({targetFps:60,fpsCounter:hn,onFrame:()=>{It&&It.draw&&($n.variant=je?.variant,It.draw($n))}}),Ne.start(),wt&&Ne.stop(),n.draw=function(){}},t||Hn||null);return}mi(e)}function jn(e="tunnel",t=null){if(X(e)){Wa(e,t);return}es(e,t)}function mi(e,t={}){let n=X(e);if(!n&&!rt[e]){console.warn("Efecto no encontrado:",e);return}let a=ui(e,t),r=X(pe);if(!!pe&&$a(r,n)&&a.transitionMs>0&&ci(a),n){Wa(e,null,a),qn();return}if(!fn){jn(e),qn();return}G&&G.hide(),si(),ja();let s=oi||fn;pe=e,It=rt[e](s),je=N({effect:e,variant:Re(e)}),Ne&&!Ne.isRunning()&&!wt&&Ne.start(),wt&&G&&G.stop(),qn()}function Ka(e,t={}){let n=N(e);if(!X(n.effect)&&!rt[n.effect])return console.warn("Efecto no encontrado:",n.effect),null;let a=ui(n.effect,t),r=X(pe),i=X(n.effect);return i?(!!pe&&$a(r,i)&&a.transitionMs>0&&ci(a),Wa(n.effect,null,a),G&&G.setScene(n,a),pe=n.effect,It=null,je=n,qn(),n):(mi(n.effect,a),pe=n.effect,je=n,n)}function Wn(){return pe?X(pe)&&G?(je=G.getScene(),je):je&&je.effect===pe?N(je):N({effect:pe,variant:Re(pe)}):null}function di(e){return wt=!!e,wt?(G&&G.stop(),Ne&&Ne.stop()):X(pe)&&G?G.show():Ne&&Ne.start(),wt}function fi(){return wt}function Mt(e){return G?G.setParameters(e):[]}function Zt(){return G?G.getParameters():{}}function hi(){return G?G.getSchema():{}}function Kn(){return G?G.getStats():null}function Ya(){return G}function pi(){return G?G.fpsCounter:hn}var Yn=null,gi=!1,Xn=null;function vi(e,t,n){if(Xa(),!t||t.length===0){console.warn("No hay efectos disponibles para transici\xF3n");return}Xn=n,gi=!0;let a=0;Yn=setInterval(()=>{Xn&&(a=(a+1)%t.length,Xn(t[a]))},e)}function Xa(){Yn&&(clearInterval(Yn),Yn=null),gi=!1,Xn=null}var Qa=["1","2","3","4","5","6","7","8","9","0","-","="],ts={tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",particles:"Part\xEDculas",waves:"Olas",fractal:"Fractal",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"Fractal Glitch",waveGlitch:"Wave Glitch",sacredGeometry:"Geometr\xEDa Sagrada",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang",fluidFields:"Fluid Fields",organicStructures:"Organic Structures",mathematicalForms:"Mathematical Forms",temporalVeil:"Temporal Veil"};function xi(e,t,n,a={}){if(!e||!t)return null;let r={...ts,...a.labels||{}},i=Object.keys(t),s=Array.isArray(a.order)&&a.order.length>0?a.order.filter(g=>i.includes(g)).concat(i.filter(g=>!a.order.includes(g))):i.sort(),o=as(),c=new Map,l=new Set(a.classicNames||[]);for(let g of s){let E=document.createElement("button");if(E.className=`thumb${l.has(g)?" is-classic":""}`,E.type="button",E.setAttribute("aria-label",r[g]||g),E.setAttribute("aria-pressed","false"),E.dataset.effectName=g,l.has(g)){let y=document.createElement("span");y.className="thumb-classic-badge",y.textContent="Cl\xE1sico",E.appendChild(y)}let v=Qa[c.size];if(v){let y=document.createElement("span");y.className="thumb-key",y.textContent=v,E.appendChild(y)}let x=document.createElement("span");if(x.className="thumb-label",x.textContent=r[g]||g,E.appendChild(x),!o){let y=document.createElement("canvas");y.width=80,y.height=80,E.appendChild(y)}E.addEventListener("click",()=>n?.(g)),e.appendChild(E);let h=E.querySelector("canvas");if(c.set(g,{btn:E,preview:h}),h){let y=t[g],S=h.getContext("2d");if(S&&y)try{if(typeof y.preview=="function")y.preview(S,h.width,h.height,.6);else{let w=bi(h),M=y(w);for(let A=0;A<4;A++)M.draw()}}catch{}}}let f=null,d=null,m=g=>{p(),d=g;let{preview:E}=c.get(g)||{},v=t[g];if(!E||!v)return;if(typeof v.preview=="function"){let A=E.getContext("2d"),R=0,L=O=>{if(d===g){try{v.preview(A,E.width,E.height,O/1e3)}catch{return}R=requestAnimationFrame(L)}};R=requestAnimationFrame(L),f=()=>{d=null,cancelAnimationFrame(R)};return}let x=bi(E),h=v(x),y=0,S=1e3/5,w=0,M=A=>{if(d===g){if(A-y>=S){y=A;try{h.draw()}catch{return}}w=requestAnimationFrame(M)}};w=requestAnimationFrame(M),f=()=>{d=null,cancelAnimationFrame(w)}},p=()=>{f&&f(),f=null};return{highlight:g=>{if(c.has(g)){for(let[E,{btn:v}]of c)v.setAttribute("aria-pressed",E===g?"true":"false");m(g)}},stopPreview:p,getNames:()=>s,getKey:g=>{let E=s.indexOf(g);return E>=0&&E<Qa.length?Qa[E]:null},destroy:()=>{p(),e.innerHTML=""}}}function bi(e){let t=e.getContext("2d"),n=e.width,a=e.height,r=()=>{},i={mode:"RGB",maxR:255,maxG:255,maxB:255},s={on:!1,r:0,g:0,b:0,a:255};return{width:n,height:a,background:(o,c)=>{let l=typeof c=="number"?c:255;t.fillStyle=`rgba(0, 0, 0, ${l/255})`,t.fillRect(0,0,n,a)},noFill:()=>{s.on=!1,t.fillStyle="transparent"},fill:(o,c,l,f)=>{s.on=!0,s.r=o,s.g=c,s.b=l,s.a=f??255,t.fillStyle=yi(i,o,c,l,s.a)},stroke:(o,c,l,f)=>{t.strokeStyle=yi(i,o,c,l,f??255)},strokeWeight:o=>{t.lineWidth=o},colorMode:(o,c,l,f)=>{i.mode=o,i.maxR=c??255,i.maxG=l??c??255,i.maxB=f??c??255},translate:(o,c)=>{t.translate(o,c)},push:()=>{t.save()},pop:()=>{t.restore()},rotate:o=>{t.rotate(o)},ellipse:(o,c,l,f)=>{t.beginPath(),t.ellipse(o,c,l/2,f/2,0,0,Math.PI*2),s.on&&t.fill(),t.stroke()},line:(o,c,l,f)=>{t.beginPath(),t.moveTo(o,c),t.lineTo(l,f),t.stroke()},point:(o,c)=>{t.fillRect(o,c,1,1)},rect:(o,c,l,f)=>{t.strokeRect(o,c,l,f),s.on&&t.fillRect(o,c,l,f)},beginShape:r,endShape:r,vertex:(o,c)=>{t.lineTo(o,c)},PI:Math.PI,TWO_PI:Math.PI*2,HALF_PI:Math.PI/2,HSB:"HSB",RGB:"RGB",DEGREES:"degrees",RADIANS:"radians",createCanvas:r}}function yi(e,t,n,a,r){let i=(s,o)=>o===255?s:s/o*255;return e.mode==="HSB"?ns(t,n,a,r):`rgba(${i(t,e.maxR)}, ${i(n,e.maxG)}, ${i(a,e.maxB)}, ${r/255})`}function ns(e,t,n,a){e=(e%360+360)%360/360,t=Math.min(1,Math.max(0,t/100));let r=Math.min(1,Math.max(0,n/100)),i=Math.floor(e*6),s=e*6-i,o=r*(1-t),c=r*(1-s*t),l=r*(1-(1-s)*t),f,d,m;switch(i%6){case 0:f=r,d=l,m=o;break;case 1:f=c,d=r,m=o;break;case 2:f=o,d=r,m=l;break;case 3:f=o,d=c,m=r;break;case 4:f=l,d=o,m=r;break;case 5:f=r,d=o,m=c;break}return`rgba(${Math.round(f*255)}, ${Math.round(d*255)}, ${Math.round(m*255)}, ${a/255})`}function as(){try{let e=navigator.deviceMemory;if(typeof e=="number"&&e<4)return!0;let t=navigator.hardwareConcurrency;if(typeof t=="number"&&t<4)return!0;let n=navigator.connection;if(n&&n.saveData)return!0}catch{}return!1}var Ei={play:["M8 5.5v13l11-6.5z"],pause:["M8 5v14","M16 5v14"],prev:["M18 6l-9 6 9 6z","M6 6v12"],next:["M6 6l9 6-9 6z","M18 6v12"],mic:["M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3z","M6 11a6 6 0 0 0 12 0","M12 17v4","M9 21h6"],camera:["M4 8h3l2-2h6l2 2h3v11H4z","M12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"],share:["M12 16V4","M7 9l5-5 5 5","M5 14v5h14v-5"],bookmark:["M6 4h12v17l-6-4-6 4z"],expand:["M4 9V4h5","M20 9V4h-5","M4 15v5h5","M20 15v5h-5"],collapse:["M9 4v5H4","M15 4v5h5","M9 20v-5H4","M15 20v-5h5"],chevron:["M8 10l4 4 4-4"],sliders:["M4 7h10","M18 7h2","M4 12h4","M12 12h8","M4 17h12","M20 17h0","M16 5v4","M10 10v4","M16 15v4"],cube:["M12 3l8 4.5v9L12 21l-8-4.5v-9z","M12 12l8-4.5","M12 12L4 7.5","M12 12v9"],wave:["M3 14c3 0 3-6 6-6s3 8 6 8 3-6 6-6"],circle:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],dice:["M5 5h14v14H5z","M9 9h.01","M15 9h.01","M12 12h.01","M9 15h.01","M15 15h.01"],reset:["M4 10a8 8 0 1 1 2 7","M4 4v6h6"],close:["M6 6l12 12","M18 6L6 18"],menu:["M4 7h16","M4 12h16","M4 17h16"],grid:["M4 4h6v6H4z","M14 4h6v6h-6z","M4 14h6v6H4z","M14 14h6v6h-6z"],info:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 11v5","M12 8h.01"],moon:["M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"],trash:["M5 7h14","M9 7V5h6v2","M7 7l1 13h8l1-13"],sparkle:["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"],external:["M14 4h6v6","M20 4l-9 9","M11 5H5v14h14v-6"]};function se(e,t=16){let n="http://www.w3.org/2000/svg",a=document.createElementNS(n,"svg");a.setAttribute("viewBox","0 0 24 24"),a.setAttribute("width",String(t)),a.setAttribute("height",String(t)),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),a.setAttribute("aria-hidden","true"),a.classList.add("uv-icon");let r=Ei[e]||Ei.circle;for(let i of r){let s=document.createElementNS(n,"path");s.setAttribute("d",i),a.appendChild(s)}return a}var rs=new Set(["seed"]),wi=["Forma","Movimiento","Apariencia","Comportamiento"],is={Forma:"cube",Movimiento:"wave",Apariencia:"circle",Comportamiento:"sliders"};function Mi(e,{onChange:t=null,emptyText:n=null}={}){if(!e)return{refresh(){},destroy(){}};let a=document.createElement("div");a.className="uv-params-list",a.id="effect-params-list";let r=document.createElement("div");r.className="uv-params-actions";let i=document.createElement("button");i.type="button",i.className="uv-btn uv-btn-quiet",i.append(se("reset",14),document.createTextNode("Reiniciar")),r.appendChild(i),e.append(a,r),e.hidden=!0;let s=null,o={};function c(){t&&t(Zt())}function l(u,g,E){let v=document.createElement("div");v.className="uv-param-row";let x=document.createElement("label");x.textContent=g.label||u,x.htmlFor=`uv-param-${u}`;let h=document.createElement("input");h.type="range",h.id=`uv-param-${u}`,h.min=String(g.min??0),h.max=String(g.max??1),h.step=g.type==="int"?"1":"0.01",h.value=String(E),u==="hue"&&(h.dataset.kind="hue");let y=()=>{let w=Number(h.min)||0,M=Number(h.max)||1,A=M===w?0:(Number(h.value)-w)/(M-w)*100;h.style.setProperty("--fill",`${A}%`)};y();let S=document.createElement("span");return S.className="uv-param-value",S.textContent=g.type==="int"?String(E):Number(E).toFixed(2),h.addEventListener("input",()=>{let w=Number(h.value);Mt({[u]:w}),S.textContent=g.type==="int"?String(w):w.toFixed(2),y(),c()}),v.append(x,h,S),v}function f(u,g,E){let v=document.createElement("div");v.className="uv-param-row uv-param-toggle";let x=document.createElement("label");x.textContent=g.label||u,x.htmlFor=`uv-param-${u}`;let h=document.createElement("span");h.className="uv-switch";let y=document.createElement("input");y.type="checkbox",y.id=`uv-param-${u}`,y.checked=!!E;let S=document.createElement("span");return S.className="uv-switch-track",h.append(y,S),y.addEventListener("change",()=>{Mt({[u]:y.checked}),c()}),v.append(x,h),v}function d(u,g){let E=document.createElement("div");E.className="uv-param-row uv-param-seed";let v=document.createElement("label");v.textContent=u.label||"Seed";let x=document.createElement("span");x.className="uv-seed-value",x.textContent=String(g);let h=document.createElement("button");return h.type="button",h.className="uv-btn uv-btn-icon",h.title="Nueva seed",h.setAttribute("aria-label","Nueva seed"),h.appendChild(se("dice",15)),h.addEventListener("click",()=>{let y=Math.floor(Math.random()*1e5);Mt({seed:y}),x.textContent=String(y),c()}),E.append(v,x,h),E}function m(u,g,E){let v=document.createElement("section");v.className="uv-param-group";let x=document.createElement("button");x.type="button",x.className="uv-param-group-head",x.setAttribute("aria-expanded","true"),x.append(se(is[u]||"sliders",14));let h=document.createElement("span");h.textContent=u,x.appendChild(h),x.appendChild(se("chevron",14));let y=document.createElement("div");y.className="uv-param-group-body";for(let[S,w]of g)w.type==="boolean"?y.appendChild(f(S,w,E[S]??w.default)):rs.has(S)?y.appendChild(d(w,E[S]??w.default)):y.appendChild(l(S,w,E[S]??w.default));return x.addEventListener("click",()=>{let S=x.getAttribute("aria-expanded")!=="false";x.setAttribute("aria-expanded",String(!S)),y.hidden=S}),v.append(x,y),v}function p(){a.innerHTML="",o=hi();let u=Zt(),g=Object.entries(o);if(r.hidden=g.length===0,g.length===0){let x=document.createElement("p");x.className="uv-params-empty",x.textContent=n||"Este efecto no expone par\xE1metros en vivo.",a.appendChild(x);return}let E=new Map;for(let[x,h]of g){let y=h.group||"Par\xE1metros";E.has(y)||E.set(y,[]),E.get(y).push([x,h])}let v=[...E.keys()].sort((x,h)=>{let y=wi.indexOf(x),S=wi.indexOf(h);return(y<0?99:y)-(S<0?99:S)});for(let x of v)a.appendChild(m(x,E.get(x),u))}return i.addEventListener("click",()=>{if(!s)return;let u={};for(let[g,E]of Object.entries(o))u[g]=E.default;Mt(u),p(),c()}),{refresh(u){if(s=u,!u||!X(u)){e.hidden=!0,a.innerHTML="",o={};return}e.hidden=!1,p()},getEffectName(){return s},destroy(){e.hidden=!0,a.innerHTML=""}}}var os=[{label:"Kick",path:"kick.depth",min:0,max:1.5,step:.01,digits:2},{label:"Retumbe",path:"kick.decaySec",min:.4,max:2.5,step:.05,digits:2},{label:"Sensibilidad",path:"kick.sensitivity",min:.2,max:3,step:.05,digits:2},{label:"Torsi\xF3n",path:"midFlow.twist",min:0,max:.6,step:.01,digits:2},{label:"Shimmer",path:"highShimmer.porosity",min:0,max:1.5,step:.01,digits:2},{label:"Volumen",path:"volume.exposure",min:0,max:.8,step:.01,digits:2},{label:"Din\xE1mica",path:"dynamics.autoGain",min:0,max:1,step:.01,digits:2}];function ss(e,t){return t.split(".").reduce((n,a)=>n==null?n:n[a],e)}function Si(e){if(!e)return{refresh(){}};let t=document.createElement("section");t.className="uv-audio-panel";let n=document.createElement("div");n.className="uv-audio-head",n.append(se("wave",14));let a=document.createElement("span");a.textContent="Audio reactivo",n.appendChild(a);let r=document.createElement("button");r.type="button",r.className="uv-btn uv-btn-icon",r.title="Reiniciar audio",r.setAttribute("aria-label","Reiniciar audio"),r.appendChild(se("reset",14)),r.addEventListener("click",()=>{mr(),h()}),n.appendChild(r),t.appendChild(n);let i=document.createElement("div");i.className="uv-audio-body",t.appendChild(i);function s(w,M,A,R){let L=document.createElement("div");L.className="uv-param-row uv-audio-row";let O=document.createElement("label");O.textContent=w;let V=document.createElement("select");V.className="uv-select";for(let[W,q]of M){let B=document.createElement("option");B.value=W,B.textContent=q,W===A&&(B.selected=!0),V.appendChild(B)}return V.addEventListener("change",()=>R(V.value)),L.append(O,V),i.appendChild(L),V}function o(w,M){let A=document.createElement("div");A.className="uv-param-row";let R=document.createElement("label");R.textContent=w.label;let L=document.createElement("input");L.type="range",L.min=String(w.min),L.max=String(w.max),L.step=String(w.step),L.value=String(M);let O=document.createElement("span");O.className="uv-param-value",O.textContent=Number(M).toFixed(w.digits);let V=()=>{let W=(Number(L.value)-w.min)/(w.max-w.min)*100;L.style.setProperty("--fill",`${W}%`)};V(),L.addEventListener("input",()=>{let W=Number(L.value);Ht(w.path,W),O.textContent=W.toFixed(w.digits),V()}),A.append(R,L,O),i.appendChild(A)}let c=document.createElement("div");c.className="uv-param-row uv-audio-row";let l=document.createElement("label");l.textContent="BPM";let f=document.createElement("span");f.className="uv-bpm-wrap";let d=document.createElement("input");d.type="number",d.min="60",d.max="200",d.step="1",d.className="uv-number";let m=document.createElement("button");m.type="button",m.className="uv-btn uv-btn-quiet",m.textContent="Auto",f.append(d,m),c.append(l,f),i.appendChild(c);function p(){let w=te().sync?.bpm,M=typeof w!="number";d.value=String(M?te().sync?.fallbackBpm??128:w),d.disabled=M,m.textContent=M?"Auto":"Manual",m.classList.toggle("is-on",M),m.setAttribute("aria-pressed",String(M)),m.title=M?"BPM autom\xE1tico \xB7 click para fijar manual":"BPM manual \xB7 click para volver a autom\xE1tico"}d.addEventListener("change",()=>{let w=Math.max(60,Math.min(200,Number(d.value)||128));Ht("sync.bpm",w),p()}),m.addEventListener("click",()=>{if(typeof te().sync?.bpm=="number")Ht("sync.bpm","auto");else{let M=Le().bpm||te().sync?.fallbackBpm||128;Ht("sync.bpm",Math.round(M))}p()});let u=document.createElement("div");u.className="uv-audio-status";let g=document.createElement("span");g.className="uv-audio-status-text";let E=document.createElement("span");E.className="uv-phase-track";let v=document.createElement("span");v.className="uv-phase-fill",E.appendChild(v);let x=document.createElement("span");x.className="uv-kick-dot",u.append(x,g,E),t.appendChild(u);function h(){i.replaceChildren(),p();let w=te().sync?.mode||"grid";s("Sincron\xEDa",[["grid","Grilla 4/4"],["kick","Kick real"],["off","Off"]],w,M=>Ht("sync.mode",M)),i.appendChild(c);for(let M of os)o(M,Number(ss(te(),M.path)??M.min));p()}e.appendChild(t),h();let y=0;function S(){let w=performance.now();if(w-y<120)return;y=w;let M=Le(),A=M.syncMode==="grid"?"4/4":M.syncMode==="kick"?"kick":"off",R=M.bpm?Math.round(M.bpm):"\u2014",L=Math.round((M.tempoConfidence||0)*100);g.textContent=`${A} \xB7 ${R} BPM \xB7 ${L}%`,v.style.width=`${Math.max(0,Math.min(1,M.beatPhase||0))*100}%`,x.style.transform=`scale(${1+Math.min(1.4,M.kick||0)*.9})`,x.classList.toggle("is-hit",(M.kick||0)>.35)}return{refresh:S,rebuild:h}}var pn=42;function Ai(e){if(!e)return{start(){},stop(){}};let t=156,n=34,a=Math.min(window.devicePixelRatio||1,2);e.width=Math.round(t*a),e.height=Math.round(n*a),e.style.width=`${t}px`,e.style.height=`${n}px`;let r=e.getContext("2d");if(!r)return{start(){},stop(){}};r.scale(a,a);let i=new Float32Array(pn),s=0,o=!1,c=0;function l(d){return d<.3?"187, 140, 255":d<.68?"137, 176, 255":"226, 221, 242"}function f(d){if(!o||(s=requestAnimationFrame(f),d-c<24))return;c=d;let m=hr(),p=Le(),u=!!m&&p.enabled,g=t,E=n;r.clearRect(0,0,g,E);let v=1.4,x=(g-v*(pn-1))/pn,h=E-1;for(let A=0;A<pn;A++){let R=A/(pn-1),L=Math.pow(R,1.9),O=m?Math.min(m.length-1,Math.floor(L*m.length*.58)+1):0,V=m?m[O]/255:0;u&&(V=Math.pow(V,.78)),i[A]=Math.max(V,i[A]*.9);let W=Math.max(u?1.2:.8,V*(E-4)),q=A*(x+v),B=l(R);if(r.fillStyle=`rgba(${B}, ${u?.78:.22})`,r.fillRect(q,h-W,x,W),u&&i[A]>.04){let _=h-i[A]*(E-4);r.fillStyle=`rgba(${B}, 0.95)`,r.fillRect(q,Math.max(0,_-1),x,1)}}let y=E-4,S=["187, 140, 255","137, 176, 255","226, 221, 242"],w=[p.bass,p.mid,p.high],M=g/3;for(let A=0;A<3;A++){r.fillStyle="rgba(255, 255, 255, 0.08)",r.fillRect(A*M,y,M-2,2);let R=u?Math.min(1,w[A]/1.2):0;r.fillStyle=`rgba(${S[A]}, ${u?.95:.2})`,r.fillRect(A*M,y,Math.max(0,(M-2)*R),2)}}return{start(){o||(o=!0,c=0,s=requestAnimationFrame(f))},stop(){o=!1,s&&cancelAnimationFrame(s),s=0},destroy(){this.stop(),r.clearRect(0,0,t,n)}}}var Ti="umbral-vision:presets",Nt={data:[],warned:!1};function ls(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function cs(e){if(!e||typeof e!="object")return null;let t=e.state&&typeof e.state=="object"?e.state:{},n;try{n=t.scene?Et(t.scene):dn(t,{id:e.id,name:e.name,createdAt:e.createdAt})}catch{return null}let a=e.id||n.id,r=N({...n,id:a,name:e.name||n.name,createdAt:e.createdAt||n.createdAt,updatedAt:n.updatedAt||e.createdAt||new Date().toISOString()});return{...e,id:a,name:e.name||r.name,createdAt:e.createdAt||r.createdAt,state:{...t,effect:t.effect||r.effect,interval:t.interval??null,audioEnabled:!!t.audioEnabled,params:t.params===void 0?null:t.params,scene:r}}}function Fi(){return[...Zn()].sort((t,n)=>String(n.createdAt).localeCompare(String(t.createdAt)))}function Za(e,t){if(!e||!t)return null;let n=String(e).trim();if(!n)return null;let a=Zn(),r=t.presetId||ls(),i=t.scene?Et(t.scene):dn(t,{id:r,name:n}),s=N({...i,id:r,name:n,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}),o={id:r,name:n,state:{effect:t.effect||s.effect,interval:t.interval??null,audioEnabled:!!t.audioEnabled,params:t.params===void 0?null:t.params,scene:s},createdAt:s.createdAt},c=a.findIndex(l=>l.id===r);return c>=0?a[c]=o:a.push(o),Ja(a),o}function Qn(e,t,n={}){return t?Za(e,{effect:t.effect,interval:n.interval??null,audioEnabled:!!n.audioEnabled,params:Gn(t),scene:t,presetId:t.id}):null}function Ri(e){let t=Zn(),n=t.findIndex(a=>a.id===e);return n<0?!1:(t.splice(n,1),Ja(t),!0)}function gn(){return Zn().map(e=>e.state?.scene).filter(Boolean)}function Zn(){let e=[];try{let n=localStorage.getItem(Ti);if(n){let a=JSON.parse(n);Array.isArray(a)&&(e=a)}}catch{return Nt.data.slice()}let t=e.map(cs).filter(Boolean);try{let n=JSON.stringify(e),a=JSON.stringify(t);e.length&&n!==a&&Ja(t)}catch{}return Nt.data=t.slice(),t}function Ja(e){try{localStorage.setItem(Ti,JSON.stringify(e)),Nt.data=e.slice(),Nt.warned=!1}catch{Nt.data=e.slice(),Nt.warned||(Nt.warned=!0,typeof window<"u"&&window.dispatchEvent(new CustomEvent("uv:toast",{detail:{text:"Los presets no persistir\xE1n al cerrar esta ventana",duration:3500}})))}}var ki="umbral-vision-pack",Ci=1;function Pi(e,{name:t="Umbral Vision",includeThumbnails:n=!1}={}){let a=(e||[]).map(r=>{let i=N(r),s={id:i.id,scene:i};return n&&r.thumbnail&&(s.thumbnail=r.thumbnail),s});return{format:ki,version:Ci,name:String(t||"Umbral Vision"),createdAt:new Date().toISOString(),count:a.length,scenes:a}}function Li(e){return JSON.stringify(e,null,2)}function us(e){let t=typeof e=="string"?JSON.parse(e):e;if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Pack inv\xE1lido: se esperaba un objeto");if(t.format!==ki)throw new Error(`Pack inv\xE1lido: formato "${t.format||"desconocido"}"`);if(Number(t.version)>Ci)throw new Error(`Pack con versi\xF3n ${t.version} no soportada`);if(!Array.isArray(t.scenes))throw new Error("Pack inv\xE1lido: falta la lista de escenas");return t}function Ii(e,t=[]){let n=us(e),a=new Set(t.map(String)),r=[],i=[],s=[];for(let o of n.scenes)try{let c=o&&o.scene?o.scene:o,l=Et(c),f=l.id||xt("imp");if(a.has(String(f))){i.push(f);continue}let d=N({...l,id:f,thumbnail:void 0});r.push(d),a.add(String(f))}catch(c){s.push({item:o,error:c.message})}return{pack:{name:n.name,version:n.version},added:r.length,skipped:i.length,failed:s.length,scenes:r,skippedIds:i,errors:s}}var er=[{name:"abyss",hue:.56,saturation:.9},{name:"ember",hue:.05,saturation:.95},{name:"acid",hue:.22,saturation:.85},{name:"ultraviolet",hue:.78,saturation:.95},{name:"ice",hue:.48,saturation:.7},{name:"blood",hue:.98,saturation:.9},{name:"sand",hue:.11,saturation:.65}],tr=Object.freeze({fluidFields:{variants:["membrane","torus","ribbon","smoke","swarm","vortex"],params:{density:{min:.55,max:1,default:.9,sigma:.09},speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.35,max:1.1,default:.62,sigma:.14},complexity:{min:.3,max:1,default:.62,sigma:.13},turbulence:{min:.2,max:1.2,default:.55,sigma:.16},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.45,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.68,sigma:.22},particleSize:{min:.7,max:1.8,default:1,sigma:.18},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.98,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},organicStructures:{variants:["knot"],params:{speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.08,max:.6,default:.26,sigma:.09},frequency:{min:.6,max:3,default:1.35,sigma:.35},twist:{min:0,max:1,default:.2,sigma:.2},hue:{min:0,max:1,default:.53,sigma:.16},saturation:{min:.45,max:1,default:.95,sigma:.08},glow:{min:.4,max:2,default:.95,sigma:.24},opacity:{min:.35,max:1,default:.85,sigma:.12},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.95,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},mathematicalForms:{variants:["mandelbulb"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},power:{min:4,max:11,default:7.6,sigma:1.1},warp:{min:0,max:1.2,default:.35,sigma:.2},detail:{min:.25,max:.9,default:.55,sigma:.14},hue:{min:0,max:1,default:.58,sigma:.16},saturation:{min:.4,max:1,default:.85,sigma:.1},glow:{min:.4,max:2,default:.95,sigma:.24},bloom:{min:.2,max:1.6,default:.58,sigma:.2},exposure:{min:.55,max:1.4,default:.88,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},temporalSystems:{variants:["veil"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},decay:{min:.82,max:.985,default:.93,sigma:.025},zoom:{min:.2,max:.9,default:.55,sigma:.14},rotation:{min:-.8,max:.8,default:.45,sigma:.2},warp:{min:.1,max:1.2,default:.55,sigma:.18},density:{min:.1,max:.9,default:.3,sigma:.12},hue:{min:0,max:1,default:.62,sigma:.16},saturation:{min:.4,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.85,sigma:.22},bloom:{min:.25,max:1.8,default:.7,sigma:.2},exposure:{min:.6,max:1.5,default:.95,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}}}),ms={bloom:{min:.25,max:1.8,default:.8,sigma:.2},exposure:{min:.65,max:1.4,default:.98,sigma:.14},vignette:{min:.25,max:.8,default:.55,sigma:.1},grain:{min:.008,max:.06,default:.028,sigma:.01},aberration:{min:.002,max:.035,default:.014,sigma:.006},feedback:{min:.08,max:.55,default:.25,sigma:.08},feedbackDecay:{min:.86,max:.975,default:.92,sigma:.02}};function Bt(e,t,n){return Math.min(n,Math.max(t,e))}function _i(e){let t=0,n=0;for(;t===0;)t=e();for(;n===0;)n=e();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n)}function Ni(e,t,n=null){let a=Number.isFinite(n)?n:t.default;return e()<.3?t.min+e()*(t.max-t.min):Bt(a+_i(e)*t.sigma,t.min,t.max)}function ds(e){let t=er[Math.floor(e()*er.length)]||er[0];return{mode:"named",name:t.name,hue:Bt(t.hue+(e()-.5)*.12,0,1),saturation:Bt(t.saturation+(e()-.5)*.18,.25,1)}}function fs(e){let t={};for(let[n,a]of Object.entries(ms))t[n]=Ni(e,a);return t}function nr(e){return e?Object.entries(e.variants).filter(([,t])=>t.implemented!==!1).map(([t])=>t):[]}function hs(e,t){if(t)return Qt(t);let a=mn({includeClassics:!1}).filter(r=>nr(r).length>0);return a[Math.floor(e()*a.length)]||a[0]||null}function Jn(e={}){let t=Number.isFinite(e.seed)?e.seed>>>0:yt(),n=e.rng||_e(t),a=hs(n,e.familyId);if(!a)throw new Error("No hay familias disponibles para samplear");let r=nr(a),i=e.variantId&&a.variants[e.variantId]?e.variantId:r[Math.floor(n()*r.length)]||a.defaultVariant,s=Lt(a.id,i),o=tr[a.id]||{params:{}},c={};for(let[f,d]of Object.entries(o.params||{}))c[f]=Ni(n,d);let l=N({id:xt("gen"),name:e.name||"",origin:"generated",effect:s.effect,variant:i,seed:t,params:c,palette:ds(n),post:fs(n),drift:{enabled:!0,rates:{hue:.004+n()*.02,warp:.004+n()*.025}},tags:[a.id,i]});return Bi(l)}function Bi(e){let t=N(e),n=Di(t),a=tr[n]||{params:{}},r={...t.params};for(let[i,s]of Object.entries(a.params||{}))Number.isFinite(Number(r[i]))?r[i]=Bt(Number(r[i]),s.min,s.max):r[i]=s.default;return Number.isFinite(r.saturation)&&r.saturation<.2&&(r.saturation=.35),Number.isFinite(r.exposure)&&Number.isFinite(r.bloom)&&r.exposure*(1+r.bloom)<.55&&(r.exposure=Math.max(.7,r.exposure),r.bloom=Math.max(.35,r.bloom)),N({...t,params:r})}function Di(e){return bt(e)||e.tags?.[0]||null}function ea(e,t={}){let n=N(e),a=Number.isFinite(t.seed)?t.seed>>>0:yt(),r=t.rng||_e(a),i=Di(n),s=Qt(i),o=tr[i]||{params:{}},c=Math.max(.05,Math.min(1,Number(t.strength??.35))),l=Object.keys(o.params||{}),f=Array.isArray(t.genes)&&t.genes.length?t.genes.filter(E=>l.includes(E)):[],d=f.length?f:l.filter(()=>r()<.35).slice(0,3),m={...n.params};for(let E of d){let v=o.params[E],x=Number.isFinite(Number(m[E]))?Number(m[E]):v.default;m[E]=Bt(x+_i(r)*v.sigma*c,v.min,v.max)}let p=n.variant;if(t.allowVariantChange&&s){let E=nr(s).filter(v=>v!==n.variant);E.length&&r()<.25&&(p=E[Math.floor(r()*E.length)])}let u=s?Lt(s.id,p):null,g={...n.palette,hue:Bt(n.palette.hue+(r()-.5)*.08,0,1),saturation:Bt(n.palette.saturation+(r()-.5)*.1,.25,1)};return Bi(N({...n,id:xt("mut"),name:t.name||"",origin:"mutated",parentId:n.id,effect:u?u.effect:n.effect,variant:p,seed:a,params:m,palette:g,tags:[i,p].filter(Boolean)}))}var vn=Object.freeze(["curated","generative","hybrid"]);function Oi(e){return vn.includes(e)}function ps({bpm:e,beatPhase:t,beatsPerBar:n=4,phraseBars:a=1}={}){let r=Number(e);if(!Number.isFinite(r)||r<=0)return null;let i=Number.isFinite(Number(t))?Math.min(.999,Math.max(0,Number(t))):0,s=60/r,o=Math.max(1,Number(n)||4)*Math.max(1,Number(a)||1);return(1-i+(o-1))*s}function zi(e,t=()=>1,n=Math.random){if(!e||e.length===0)return null;let a=0,r=e.map(s=>{let o=Math.max(0,Number(t(s))||0);return a+=o,o});if(a<=0)return e[Math.floor(n()*e.length)];let i=n()*a;for(let s=0;s<e.length;s++)if(i-=r[s],i<=0)return e[s];return e[e.length-1]}function ar(e){return e?.id||null}function Ui(e={}){let t=e.rng||_e(yt()),n={sampleScene:e.sampler?.sampleScene||Jn,mutateScene:e.sampler?.mutateScene||ea},a=Oi(e.mode)?e.mode:"hybrid",r=(e.scenes||[]).map(u=>N(u)),i=Math.max(0,Number(e.noRepeatWindow??10)),s={curated:Math.max(0,Number(e.weights?.curated??.3)),generated:Math.max(0,Number(e.weights?.generated??.7))},o=[],c=null;function l(u){let g=ar(u);for(o.push(g);o.length>i;)o.shift()}function f(){let u=new Set(o),g=r.filter(E=>!u.has(ar(E)));return g.length?g:r}function d(){let u=f();return zi(u,g=>g.favorite?2.5:1,t)}function m(){let u=f(),g=u.length&&t()<.45?zi(u,E=>E.favorite?2.5:1,t):c;return g&&t()<.65?n.mutateScene(g,{seed:yt()+Math.floor(t()*1e5)>>>0,allowVariantChange:!0}):n.sampleScene({seed:yt()+Math.floor(t()*1e5)>>>0})}function p(){let u=null;if(a==="curated"?u=d():a==="generative"?u=m():u=r.length>0&&t()<s.curated/Math.max(1e-4,s.curated+s.generated)?d():m(),!u){if(a==="curated")return null;u=n.sampleScene({seed:yt()+Math.floor(t()*1e5)>>>0})}return u=N(u),l(u),c=u,u}return{get mode(){return a},setMode(u){return Oi(u)&&(a=u),a},get scenes(){return r.slice()},setScenes(u){r=(u||[]).map(g=>N(g))},addScene(u){r.push(N(u))},get noRepeatWindow(){return i},setNoRepeatWindow(u){for(i=Math.max(0,Number(u)||0);o.length>i;)o.shift()},get weights(){return{...s}},setWeights(u){s={curated:Math.max(0,Number(u?.curated??s.curated)),generated:Math.max(0,Number(u?.generated??s.generated))}},get history(){return o.slice()},get last(){return c},next:p,nextDelay(u=null){return u?ps({bpm:u.bpm,beatPhase:u.beatPhase,beatsPerBar:4,phraseBars:1}):null},getState(){return{mode:a,scenes:r.length,noRepeatWindow:i,weights:{...s},history:o.slice(),lastId:ar(c)}}}}function Vi({playlist:e,onScene:t,intervalMs:n=1e4,getAudio:a=()=>null,setTimeoutFn:r=typeof setTimeout=="function"?setTimeout:null,clearTimeoutFn:i=typeof clearTimeout=="function"?clearTimeout:null}={}){if(!e||typeof t!="function")throw new Error("createSceneScheduler requiere playlist y onScene");let s=0,o=!1,c=Math.max(0,Number(n)||0);function l(d){!o||!r||(s=r(()=>{if(!o)return;let m=e.next();m&&t(m),f()},Math.max(0,d)))}function f(){if(!o)return;let d=a(),m=d?e.nextDelay(d):null,p=m!=null?m*1e3:c;l(p)}return{start(){o||(o=!0,f())},stop(){o=!1,s&&i&&i(s),s=0},setIntervalMs(d){c=Math.max(0,Number(d)||0),o&&(s&&i&&i(s),f())},get intervalMs(){return c},get running(){return o},tickNow(){let d=e.next();return d&&t(d),d}}}var ir=Object.freeze(["natural","nocturne"]),Gi=Object.freeze({natural:"Natural",nocturne:"Nocturne"}),rr=Object.freeze({natural:Object.freeze({id:"natural",palette:{mode:"procedural"},post:Object.freeze({duotone:0,bloom:ie.bloom,grain:ie.grain,vignette:ie.vignette,aberration:ie.aberration,feedback:ie.feedback,feedbackDecay:ie.feedbackDecay})}),nocturne:Object.freeze({id:"nocturne",palette:{mode:"nocturne"},post:Object.freeze({duotone:1,duotoneShadow:[.01,.008,.02],duotoneMid:[.4,.34,.58],duotoneHighlight:[.98,.97,1],bloom:1.15,grain:.04,vignette:.66,aberration:.012,feedback:.38,feedbackDecay:.94})})});function gs(e){return Object.prototype.hasOwnProperty.call(rr,e)?rr[e]:rr.natural}function vs(e){return ir.includes(e)}function Hi(e,t){let n=N(e),a=gs(t);return a.id==="natural"?N({...n,palette:{...n.palette,mode:"procedural"},post:{...ie}}):N({...n,palette:{...n.palette,mode:a.id},post:{...n.post,...a.post}})}function ta(e){let t=e?.palette?.mode;return vs(t)?t:"natural"}var bs={curated:"Curado",generative:"Generativo",hybrid:"H\xEDbrido"};function H(e,t,n){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function qi(e,t={}){if(!e)return{refresh(){},destroy(){},setMode(){},get elements(){return{}}};let n=t.isFamilyAvailable||(()=>!0),a=()=>{let _=mn({includeClassics:!0}).find(P=>n(P));return _?_.id:"fluidFields"};e.classList.add("uv-scene-controls"),e.replaceChildren();let r=H("div","uv-scene-head");r.append(se("grid",14)),r.append(H("span",null,"Escena"));let i=H("span","uv-badge uv-badge-classic","Cl\xE1sico");i.hidden=!0,r.append(i),e.append(r);let s=H("label","uv-scene-row");s.append(H("span",null,"Modo"));let o=H("select","uv-select");o.id="uv-playback-mode";for(let _ of vn){let P=H("option",null,bs[_]||_);P.value=_,o.append(P)}s.append(o),e.append(s);let c=H("label","uv-scene-row");c.append(H("span",null,"Familia"));let l=H("select","uv-select");l.id="uv-family-select";for(let _ of mn({includeClassics:!0})){let P=n(_),U=H("option",null,P?_.label:`${_.label} (requiere WebGL 2)`);U.value=_.id,U.disabled=!P,l.append(U)}c.append(l),e.append(c);let f=H("label","uv-scene-row");f.append(H("span",null,"Variante"));let d=H("select","uv-select");d.id="uv-variant-select",f.append(d),e.append(f);let m=H("label","uv-scene-row");m.append(H("span",null,"Transici\xF3n"));let p=H("select","uv-select");p.id="uv-transition-type";let u=H("option",null,"Auto");u.value="auto",p.append(u);for(let _ of Wr){let P=H("option",null,Kr[_]||_);P.value=_,p.append(P)}m.append(p),e.append(m);let g=H("label","uv-scene-row");g.append(H("span",null,"Estilo"));let E=H("select","uv-select");E.id="uv-style-select";for(let _ of ir){let P=H("option",null,Gi[_]||_);P.value=_,E.append(P)}g.append(E),e.append(g);let v=H("div","uv-scene-actions"),x=H("button","uv-btn","Generar");x.type="button",x.id="uv-generate";let h=H("button","uv-btn","Mutar");h.type="button",h.id="uv-mutate";let y=H("button","uv-btn uv-btn-quiet","Guardar escena");y.type="button",y.id="uv-save-scene",v.append(x,h,y),e.append(v);let S=H("p","uv-scene-status","");S.id="uv-scene-status",e.append(S);let w=H("div","uv-scene-history-head");w.append(H("span",null,"Historial"));let M=H("span","uv-scene-history-count","0");w.append(M),e.append(w);let A=H("div","uv-scene-history");A.id="uv-scene-history",e.append(A);let R={},L=-1;function O(_){let P=Te[_];return P?Object.entries(P.variants).map(([U,Y])=>({id:U,...Y})):[]}function V(_,P){d.replaceChildren();for(let Y of O(_)){let ae=H("option",null,Y.implemented===!1?`${Y.label} (pr\xF3x.)`:Y.label);ae.value=Y.id,Y.implemented===!1&&(ae.disabled=!0),d.append(ae)}let U=Te[_]?.defaultVariant;d.value=O(_).some(Y=>Y.id===P)?P:U}function W(){let _=l.value,P=d.value,U=Lt(_,P);return{familyId:_,variantId:P,effect:U?.effect||""}}function q(_){let P=Array.isArray(_)?_:[];if(P.length===L&&P.length>0,L=P.length,M.textContent=String(P.length),A.replaceChildren(),!P.length){A.append(H("p","uv-scene-empty","Todav\xEDa no hay escenas en el historial."));return}for(let U of P.slice(0,12)){let Y=H("div","uv-scene-history-row"),ae=H("button","uv-scene-history-open");ae.type="button",ae.dataset.sceneId=U.id;let re=U.scene||{},ee=H("span","uv-scene-history-thumb");if(U.thumbnail){let ue=document.createElement("img");ue.src=U.thumbnail,ue.alt="",ue.loading="lazy",ee.append(ue)}let Z=H("span","uv-scene-history-copy");Z.append(H("b",null,re.name||`${re.effect||"escena"} \xB7 ${re.variant||"\u2014"}`));let le=re.origin==="generated"?"generada":re.origin==="mutated"?"mutada":"guardada";Z.append(H("span",null,`${le} \xB7 ${new Date(U.at||Date.now()).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})}`)),ae.append(ee,Z),ae.addEventListener("click",()=>t.onHistorySelect?.(U.id));let ce=H("button","uv-btn uv-btn-icon","");ce.type="button",ce.title="Promover a preset",ce.setAttribute("aria-label","Promover a preset"),ce.append(se("bookmark",14)),ce.addEventListener("click",()=>t.onHistorySave?.(U.id)),Y.append(ae,ce),A.append(Y)}}function B(_={}){R=_||{};let P=R.scene||null;R.mode&&vn.includes(R.mode)&&(o.value=R.mode),p.value=R.transitionType||"auto",E.value=R.styleId||"natural";let U=R.familyId||(P?bt(P):null)||l.value||"fluidFields";(!Te[U]||!n(Te[U]))&&(U=a()),Te[U]&&(l.value=U),V(U,R.variantId||P?.variant||Te[U]?.defaultVariant);let Y=U==="classics";i.hidden=!Y,S.textContent=P?`${P.effect} \xB7 ${P.variant} \xB7 seed ${P.seed}`:"Sin escena activa",R.history&&q(R.history)}return o.addEventListener("change",()=>t.onModeChange?.(o.value)),l.addEventListener("change",()=>{V(l.value,Te[l.value]?.defaultVariant),i.hidden=l.value!=="classics",t.onSelect?.(W())}),d.addEventListener("change",()=>t.onSelect?.(W())),p.addEventListener("change",()=>t.onTransitionChange?.(p.value)),E.addEventListener("change",()=>t.onStyleChange?.(E.value)),x.addEventListener("click",()=>t.onGenerate?.()),h.addEventListener("click",()=>t.onMutate?.()),y.addEventListener("click",()=>t.onSave?.()),B(t.getState?.()||{}),{refresh:B,setMode(_){vn.includes(_)&&(o.value=_)},renderHistory:q,getSelection:W,get elements(){return{root:e,modeSelect:o,familySelect:l,variantSelect:d,transitionSelect:p,styleSelect:E,generateBtn:x,mutateBtn:h,saveBtn:y,status:S,historyList:A,classicBadge:i}},destroy(){e.replaceChildren(),e.classList.remove("uv-scene-controls")}}}var ys="umbral-vision:scene-history";function xs(e){try{if(typeof localStorage>"u")return[];let t=localStorage.getItem(e);if(!t)return[];let n=JSON.parse(t);return Array.isArray(n)?n:[]}catch{return[]}}function Es(e,t){try{return typeof localStorage>"u"?!1:(localStorage.setItem(e,JSON.stringify(t)),!0)}catch{return!1}}function $i(e={}){let t=Math.max(1,Number(e.limit??30)),n=e.storageKey||ys,a=e.persist!==!1,r=e.thumbnailStore||null,i=[];a&&(i=xs(n).map(y=>{try{let S=Et(y.scene||y);return{id:y.id||S.id,scene:S,at:y.at||Date.now(),hasThumbnail:!!y.hasThumbnail}}catch{return null}}).filter(Boolean).slice(0,t));function s(){a&&Es(n,i.map(h=>({id:h.id,scene:h.scene,at:h.at,hasThumbnail:!!h.hasThumbnail})))}function o(){i.length>t&&(i=i.slice(0,t))}function c({withThumbnails:h=!1}={}){return i.map(y=>({id:y.id,scene:N(y.scene),at:y.at,hasThumbnail:!!y.hasThumbnail,thumbnail:h?y.thumbnail||null:void 0}))}function l(h){let y=i.find(S=>S.id===h);return y?{...y,scene:N(y.scene)}:null}function f(h,{thumbnail:y=null,at:S=Date.now()}={}){let w=N(h),M={id:w.id||xt("hist"),scene:w,at:S,hasThumbnail:!!y,thumbnail:y};return i.unshift(M),o(),s(),y&&r&&Promise.resolve(r.put(M.id,y,{sceneId:M.id})).catch(()=>{}),{...M,scene:N(M.scene)}}let d=f;async function m(h){let y=i.find(S=>S.id===h);if(y?.thumbnail)return y.thumbnail;if(!r)return null;try{return await r.get(h)}catch{return null}}function p(h,y){let S=i.find(w=>w.id===h);return!S||!y?!1:(S.thumbnail=y,S.hasThumbnail=!0,s(),r&&Promise.resolve(r.put(S.id,y,{sceneId:S.id})).catch(()=>{}),!0)}async function u({limit:h=t}={}){if(!r)return 0;let y=i.slice(0,Math.max(0,Number(h)||0)).filter(w=>w.hasThumbnail&&!w.thumbnail),S=0;return await Promise.all(y.map(async w=>{try{let M=await r.get(w.id);M&&(w.thumbnail=M,S++)}catch{}})),S}function g(h){let y=i.findIndex(S=>S.id===h);return y<0?!1:(i.splice(y,1),s(),r&&Promise.resolve(r.delete(h)).catch(()=>{}),!0)}function E(){i=[],s(),r&&Promise.resolve(r.clear()).catch(()=>{})}function v(h,y){let S=i.find(M=>M.id===h);if(!S)return null;let w=String(y||"").trim();return N({...S.scene,name:w||S.scene.name,updatedAt:new Date().toISOString()})}function x(){return{limit:t,entries:i.length,withThumbnail:i.filter(h=>h.hasThumbnail).length}}return{push:f,capture:d,list:c,get:l,getThumbnail:m,attachThumbnail:p,hydrateThumbnails:u,remove:g,clear:E,promote:v,stats:x,get limit(){return t}}}var ws="umbral-vision";var Be="thumbnails";function ji(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error||new Error("IndexedDB request failed"))})}function bn(e){return new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=()=>n(e.error||new Error("IndexedDB transaction failed")),e.onabort=()=>n(e.error||new Error("IndexedDB transaction aborted"))})}function Ms(e){return e==null?0:typeof e=="string"?e.length*2:e.size!=null?Number(e.size)||0:e.byteLength!=null&&Number(e.byteLength)||0}function Wi(e={}){let t=e.indexedDB!==void 0?e.indexedDB:globalThis.indexedDB||null,n=Math.max(0,Number(e.maxBytes??20*1024*1024)),a=Math.max(1,Number(e.maxEntries??120)),r=new Map,i=null,s=!1,o=!!t;async function c(){if(s)return i;if(s=!0,!t)return null;try{return i=await new Promise((v,x)=>{let h=t.open(ws,1);h.onupgradeneeded=()=>{let y=h.result;y.objectStoreNames.contains(Be)||y.createObjectStore(Be,{keyPath:"key"}).createIndex("at","at")},h.onsuccess=()=>v(h.result),h.onerror=()=>x(h.error||new Error("IndexedDB open failed"))}),i}catch{return o=!1,i=null,null}}async function l(){if(!o)return[...r.values()];let v=await c();if(!v)return[...r.values()];try{let x=v.transaction(Be,"readonly"),h=x.objectStore(Be),y=await ji(h.getAll());return await bn(x),Array.isArray(y)?y:[]}catch{return o=!1,[...r.values()]}}async function f(){let v=await l();v.sort((y,S)=>Number(S.at||0)-Number(y.at||0));let x=v.reduce((y,S)=>y+Number(S.size||0),0),h=[];for(let y of v)h.length>=a||x>n&&h.length>0?(x-=Number(y.size||0),await p(y.key)):x>n&&h.length===0?await p(y.key):h.push(y);return h.length}async function d(v,x,h={}){if(!v)return!1;let y=Ms(x);if(y>n)return!1;let S={key:String(v),data:x,size:y,at:Date.now(),sceneId:h.sceneId||null};if(!o)return r.set(S.key,S),u(),!0;try{let w=await c();if(!w)return r.set(S.key,S),u(),!0;let M=w.transaction(Be,"readwrite");return M.objectStore(Be).put(S),await bn(M),await f(),!0}catch{return o=!1,r.set(S.key,S),u(),!0}}async function m(v){if(!v)return null;if(!o)return r.get(String(v))?.data??null;try{let x=await c();if(!x)return r.get(String(v))?.data??null;let h=x.transaction(Be,"readonly"),y=await ji(h.objectStore(Be).get(String(v)));return await bn(h),y?.data??null}catch{return o=!1,r.get(String(v))?.data??null}}async function p(v){if(!v)return!1;if(r.delete(String(v)),!o)return!0;try{let x=await c();if(!x)return!0;let h=x.transaction(Be,"readwrite");return h.objectStore(Be).delete(String(v)),await bn(h),!0}catch{return!0}}function u(){let v=[...r.values()].sort((h,y)=>h.at-y.at),x=v.reduce((h,y)=>h+y.size,0);for(;v.length>a||x>n&&v.length>0;){let h=v.shift();x-=h.size,r.delete(h.key)}}async function g(){if(r.clear(),!!o)try{let v=await c();if(!v)return;let x=v.transaction(Be,"readwrite");x.objectStore(Be).clear(),await bn(x)}catch{}}async function E(){let v=await l();return{available:o,entries:v.length,bytes:v.reduce((x,h)=>x+Number(h.size||0),0),maxBytes:n,maxEntries:a}}return{put:d,get:m,delete:p,clear:g,prune:f,stats:E,open:c,get available(){return o}}}function Ss(){let e=Array.from(document.querySelectorAll("#generator canvas, main canvas, body > canvas")),t=e.find(n=>n.style.display!=="none"&&!n.hidden)||e[0];return!t||typeof t.toBlob!="function"?null:new Promise(n=>{t.toBlob(a=>n(a),"image/png")})}function Ki(){return Ss().then(e=>{if(!e)return!1;let t=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),n=URL.createObjectURL(e),a=document.createElement("a");return a.href=n,a.download=`umbral-vision-${t}.png`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3),!0})}function As({effect:e,interval:t,audio:n,params:a,scene:r}={}){let i=new URLSearchParams;if(e&&i.set("effect",String(e)),t!=null&&i.set("interval",String(t)),i.set("audio",n?"1":"0"),r){let o=N(r);i.set("s",ti(o)),i.set("effect",o.effect)}else a&&typeof a=="object"&&Object.keys(a).length>0&&i.set("p",JSON.stringify(a));let s=new URL(window.location.href);return s.search=i.toString(),s.hash="",s.toString()}async function Yi(e){let t=As(e);try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(t),{ok:!0,url:t,method:"clipboard"}}catch{}return{ok:!1,url:t,method:"fallback"}}function Xi(e){let t=new URLSearchParams(e),n=null;if(t.has("p"))try{let i=JSON.parse(t.get("p"));i&&typeof i=="object"&&!Array.isArray(i)&&(n=i)}catch{}let a=null;return t.has("s")&&(a=ni(t.get("s"))),{effect:a?.effect||t.get("effect")||null,interval:t.has("interval")&&Number(t.get("interval"))||null,audio:t.get("audio")==="1",params:a?{...a.params,seed:a.seed}:n,scene:a}}function Ts(e,t,n=160,a=100){let r=Math.max(0,Number(e)||0),i=Math.max(0,Number(t)||0);if(!r||!i)return{width:0,height:0};let s=Math.min(1,n/r,a/i);return{width:Math.max(1,Math.round(r*s)),height:Math.max(1,Math.round(i*s))}}function Fs(e=document){if(!e||typeof e.querySelectorAll!="function")return null;let t=e.querySelectorAll("#generator main canvas, main canvas, .uv-engine-canvas, .p5Canvas, body > canvas"),n=new Set,a=[];for(let r of t)!r||n.has(r)||(n.add(r),!r.hidden&&(r.style&&r.style.display==="none"||!r.width||!r.height||r.width<200||r.height<120||a.push(r)));return a.length===0?null:a.find(r=>r.classList?.contains("uv-engine-canvas"))||a.find(r=>r.classList?.contains("p5Canvas"))||a.sort((r,i)=>i.width*i.height-r.width*r.height)[0]}function Rs(e={}){let t=e.canvas;if(!t||!t.width||!t.height)return null;let{width:n,height:a}=Ts(t.width,t.height,e.maxWidth??160,e.maxHeight??100);if(!n||!a)return null;let r;try{r=e.createCanvas?e.createCanvas():document.createElement("canvas")}catch{return null}r.width=n,r.height=a;let i;try{i=e.contextFactory?e.contextFactory(r):r.getContext("2d")}catch{i=null}if(!i)return null;try{i.drawImage(t,0,0,n,a);let s=e.type||"image/jpeg",o=Number.isFinite(e.quality)?e.quality:.6;return r.toDataURL(s,o)}catch{return null}}function Qi(e={}){let t=e.canvas||Fs(e.root);return Rs({...e,canvas:t})}var St=null,or=null;function ks(){return St||(St=document.createElement("div"),St.id="toast",St.setAttribute("role","status"),St.setAttribute("aria-live","polite"),document.body.appendChild(St),St)}function Q(e,t=2e3){let n=ks();n.textContent=e,n.classList.add("show"),or&&clearTimeout(or),or=setTimeout(()=>{n.classList.remove("show")},t)}function Zi(){window.addEventListener("uv:toast",e=>{Q(e.detail?.text||"",e.detail?.duration??2e3)})}var Cs=new Set(["INPUT","TEXTAREA","SELECT"]);function Ji(e){let t={" ":()=>e.toggleAuto?.(),f:()=>e.toggleFullscreen?.(),F:()=>e.toggleFullscreen?.(),h:()=>e.togglePanel?.(),H:()=>e.togglePanel?.(),m:()=>e.toggleMic?.(),M:()=>e.toggleMic?.(),p:()=>e.togglePause?.(),P:()=>e.togglePause?.(),"?":()=>e.toggleOnboarding?.(),ArrowLeft:()=>e.prevEffect?.(),ArrowRight:()=>e.nextEffect?.()};for(let a=1;a<=9;a++)t[String(a)]=()=>e.selectByIndex?.(a-1);t[0]=()=>e.selectByIndex?.(9),t["-"]=()=>e.selectByIndex?.(10),t["="]=()=>e.selectByIndex?.(11);let n=a=>{if(a.ctrlKey||a.metaKey||a.altKey)return;let r=a.target;if(r&&Cs.has(r.tagName)||r&&r.isContentEditable)return;let i=t[a.key];i&&(a.preventDefault(),i())};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)}var eo="umbral-vision:onboarded";var Ps=[{keys:["1","\u2013","9"],text:"Cambiar efecto (atajo num\xE9rico)"},{keys:["\u2190","\u2192"],text:"Efecto anterior / siguiente"},{keys:["Espacio"],text:"Auto-transici\xF3n on/off"},{keys:["F"],text:"Pantalla completa"},{keys:["H"],text:"Ocultar / mostrar interfaz"},{keys:["M"],text:"Activar / desactivar micr\xF3fono"}];function to({onFirstFrame:e}){let t=document.getElementById("onboarding");t||(t=Is(),document.body.appendChild(t));let n=null,a=Ls(),r=()=>{a||(t.hidden=!1,n=setTimeout(i,6e3))},i=()=>{if(n&&clearTimeout(n),n=null,t.hidden=!0,!a){a=!0;try{localStorage.setItem(eo,"1")}catch{}}};return t.addEventListener("click",s=>{s.target===t&&i()}),t.querySelector(".onboarding-dismiss")?.addEventListener("click",i),document.addEventListener("keydown",s=>{t.hidden||(s.key==="Escape"||s.key==="Enter")&&i()}),a||e(()=>setTimeout(r,800)),{show:()=>{a=!1,r()},dismiss:i}}function Ls(){try{return localStorage.getItem(eo)==="1"}catch{return!1}}function Is(){let e=document.createElement("div");e.id="onboarding",e.hidden=!0;let t=document.createElement("div");t.className="onboarding-card";let n=document.createElement("h2");n.textContent="Umbral Vision",t.appendChild(n);let a=document.createElement("p");a.style.cssText="margin: 0; font-size: 0.9rem; opacity: 0.75;",a.textContent="Atajos principales:",t.appendChild(a);let r=document.createElement("ul");r.className="onboarding-tips";for(let s of Ps){let o=document.createElement("li");for(let l of s.keys){let f=document.createElement("kbd");f.textContent=l,o.appendChild(f)}let c=document.createElement("span");c.textContent=" "+s.text,o.appendChild(c),r.appendChild(o)}t.appendChild(r);let i=document.createElement("button");return i.className="uv-btn uv-btn-primary onboarding-dismiss",i.textContent="Entendido",t.appendChild(i),e.appendChild(t),e}var no=["fluidFields","organicStructures","mathematicalForms","temporalVeil","tunnel","spiral","mandala","particles","waves","fractal","matrix","glitch","melt","fractalGlitch","waveGlitch","sacredGeometry","biomech","dune","yinYang"],_s={fluidFields:"Fluid",organicStructures:"Organic",mathematicalForms:"Fractal",temporalVeil:"Temporal",tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",particles:"Part\xEDculas",waves:"Olas",fractal:"\xC1rbol",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"\xC1rbol Glitch",waveGlitch:"Olas Glitch",sacredGeometry:"Geometr\xEDa",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang"},yn={fluidFields:["Fluid Fields","Tejido de part\xEDculas sobre una membrana viva.","Fluid Fields"],organicStructures:["Organic Structures","Membranas topol\xF3gicas transl\xFAcidas.","Organic Structures"],mathematicalForms:["Mathematical Forms","Fractal volum\xE9trico raymarched.","Mathematical Forms"],temporalVeil:["Temporal Veil","Estelas que evolucionan desde su memoria.","Temporal Systems"],tunnel:["T\xFAnel","Elipses conc\xE9ntricas en c\xE1mara infinita.","Cl\xE1sico p5"],spiral:["Espiral","Crom\xE1tica en rotaci\xF3n continua.","Cl\xE1sico p5"],mandala:["M\xE1ndala","Simetr\xEDa radial en capas.","Cl\xE1sico p5"],particles:["Part\xEDculas","Campo de part\xEDculas reactivas.","Cl\xE1sico p5"],waves:["Olas","Ondas de frecuencia sobre el plano.","Cl\xE1sico p5"],fractal:["\xC1rbol fractal","Recursi\xF3n ramificada.","Cl\xE1sico p5"],matrix:["Matrix","Lluvia de caracteres.","Cl\xE1sico p5"],glitch:["Glitch","Ruido, bandas y desplazamiento digital.","Cl\xE1sico p5"],melt:["Melt","Deriva y goteo vertical.","Cl\xE1sico p5"],fractalGlitch:["\xC1rbol Glitch","Fractal con interferencias.","Cl\xE1sico p5"],waveGlitch:["Olas Glitch","Ondas atravesadas por ruido.","Cl\xE1sico p5"],sacredGeometry:["Geometr\xEDa Sagrada","Flor de la vida y patrones.","Cl\xE1sico p5"],biomech:["Biomech","Estructuras org\xE1nicas y mec\xE1nicas.","Cl\xE1sico p5"],dune:["Duna","Dunas suaves en capas.","Cl\xE1sico p5"],yinYang:["Yin Yang","Dualidad en equilibrio.","Cl\xE1sico p5"]},ao="umbral-vision:transition-interval",ro="umbral-vision:playback-mode",io="umbral-vision:transition-type",na="umbral-vision:visual-style";function Ns(){let e={};for(let[t,n]of Object.entries(Xt)){let a=()=>({draw:()=>{}});a.preview=n.preview,a.isEngine=!0,a.label=n.label,e[t]=a}return{...rt,...e}}function oo(e){return String(e).padStart(2,"0")}function Bs(e){try{return new Date(e).toLocaleDateString("es-AR",{day:"2-digit",month:"short"})}catch{return""}}function Ds(){let e=document.getElementById("panel"),t=document.getElementById("uv-dock");if(!e||!t)return null;Zi();let n=Ns(),a=no.filter(b=>n[b]).concat(Object.keys(n).filter(b=>!no.includes(b))),r=document.getElementById("thumbnails"),i=Xi(window.location.search),s=n[i.effect]?i.effect:"fluidFields",o="auto";try{o=localStorage.getItem(io)||"auto"}catch{}let c="natural";try{c=localStorage.getItem(na)||"natural"}catch{}let l={current:s,interval:i.interval||Number(localStorage.getItem(ao))||10,transitionType:o,styleId:c,auto:!1,paused:!1};jn(s,document.querySelector("#generator main"));let f=!X(s)||!!Ya();f||(l.current="tunnel",jn("tunnel",document.querySelector("#generator main")),Q("WebGL 2 no disponible: usando efectos p5")),i.params&&X(s)&&f&&Mt(i.params);let d=(b,F,D)=>{let $=document.getElementById(b);return $?($.appendChild(se(F,18)),$.setAttribute("aria-label",D),$):null};d("fullscreenBtn","expand","Pantalla completa"),d("uv-panel-btn","grid","Mostrar u ocultar panel"),d("uv-prev","prev","Efecto anterior"),d("uv-next","next","Efecto siguiente"),d("uv-play","pause","Pausar"),d("uv-strip-prev","chevron","Desplazar efectos"),d("uv-strip-next","chevron","Desplazar efectos"),document.getElementById("uv-strip-prev")?.classList.add("uv-flip"),d("lite-mode-btn","moon","Modo lite"),d("uv-save-preset","bookmark","Guardar preset"),d("capture-btn","camera","Descargar PNG"),d("share-btn","share","Compartir URL");let m=document.getElementById("uv-explore-btn");m&&!m.querySelector("svg")&&m.appendChild(se("chevron",14));let p=e.querySelector(".panel-toggle");p&&p.appendChild(se("chevron",14));let u=document.getElementById("micBtn");u&&!u.querySelector("svg")&&u.prepend(se("mic",16));let g=document.getElementById("uv-play"),E=[e,t,document.querySelector(".uv-transport"),document.querySelector(".uv-topbar")].filter(Boolean),v=null,x=!1,h=!1,y=new URLSearchParams(window.location.search).has("uihold");function S(){let b=document.activeElement;return b?/^(INPUT|TEXTAREA|SELECT)$/.test(b.tagName)||b.isContentEditable:!1}function w(){return E.some(b=>b.matches(":hover"))}function M(){v&&clearTimeout(v),!(x||S()||y)&&(v=setTimeout(()=>{if(w()||S()){M();return}A(!0,!0)},4200))}function A(b,F=!1){x=!!b,document.body.classList.toggle("uv-immersive",x);for(let $ of E)if($!==e){try{$.inert=x}catch{}$.setAttribute("aria-hidden",String(x))}fe();let D=document.getElementById("uv-panel-btn");D&&D.setAttribute("aria-expanded",String(!x)),x?(v&&clearTimeout(v),T&&(T.hidden=!0),F&&!h&&(h=!0,Q("Interfaz oculta \xB7 mov\xE9 el mouse o toc\xE1 para volver",2600))):M()}function R(){x?A(!1):M()}for(let b of E)b.addEventListener("pointerenter",()=>{v&&clearTimeout(v)}),b.addEventListener("pointerleave",()=>M());for(let b of["pointermove","pointerdown","wheel","touchstart"])window.addEventListener(b,R,{passive:!0});window.addEventListener("keydown",b=>{b.key==="h"||b.key==="H"||R()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&M()});let L=document.getElementById("effect-params-host"),O=document.getElementById("uv-params-fallback"),V=Mi(L,{emptyText:"Este efecto no expone par\xE1metros en vivo."}),W=Si(document.getElementById("audio-controls")),q=Wi(),B=$i({limit:30,thumbnailStore:q}),_="hybrid";try{_=localStorage.getItem(ro)||"hybrid"}catch{}let P=Ui({mode:_,scenes:gn(),noRepeatWindow:10,weights:{curated:.3,generated:.7}}),U=Vi({playlist:P,intervalMs:l.interval*1e3,getAudio:()=>Le(),onScene:b=>{b&&we(b,{record:!0,silent:!0})}}),Y=document.createElement("section");Y.id="uv-scene-controls-host",Y.className="uv-scene-controls-host",L?.parentNode?L.parentNode.insertBefore(Y,L):e.querySelector(".panel-body")?.appendChild(Y);let ae=qi(Y,{isFamilyAvailable:b=>b.renderer!=="webgl"||f,getState:()=>({scene:Z(),mode:P.mode,history:B.list({withThumbnails:!0}),transitionType:l.transitionType,styleId:l.styleId,familyId:re(Z()),variantId:Z()?.variant}),onTransitionChange:b=>{l.transitionType=b;try{localStorage.setItem(io,b)}catch{}Q(b==="auto"?"Transiciones autom\xE1ticas":`Transici\xF3n: ${b}`)},onStyleChange:b=>{l.styleId=b;try{localStorage.setItem(na,b)}catch{}ee();let F=Z();F&&we(F,{record:!1,styleId:b}),Q(b==="nocturne"?"Estilo Nocturne":"Estilo Natural")},onSelect:({familyId:b,variantId:F})=>{let D=Lt(b,F);if(!D)return;if(D.family.renderer==="webgl"&&!f){Q("WebGL 2 no disponible en este navegador");return}let $=Z();we(N({...$||{},effect:D.effect,variant:F}),{transitionMs:"auto"})},onModeChange:b=>{P.setMode(b);try{localStorage.setItem(ro,b)}catch{}l.auto&&Dt(),le()},onGenerate:()=>{let b=ae.getSelection(),F=Jn({familyId:b.familyId,variantId:b.variantId});we(F,{record:!0}),Q("Escena generada")},onMutate:()=>{let b=Z();if(!b)return;let F=ea(b,{allowVariantChange:!0});we(F,{record:!0}),Q("Escena mutada")},onSave:()=>{let b=Z();if(!b)return;let F=b.name||`${yn[b.effect]?.[0]||b.effect} ${new Date().toLocaleDateString("es-AR")}`,D=(prompt("Nombre de la escena:",F)||"").trim();if(!D)return;Qn(D,b);let $=B.push({...b,name:D});Ze($.id),st(),Vt(),le(),Q(`Escena \u201C${D}\u201D guardada`)},onHistorySelect:b=>{let F=B.get(b);if(F){l.styleId=ta(F.scene);try{localStorage.setItem(na,l.styleId)}catch{}ee(),we(F.scene,{silent:!0,applyStyle:!1})}},onHistorySave:b=>{let F=B.get(b);if(!F)return;let D=F.scene.name||`${yn[F.scene.effect]?.[0]||F.scene.effect} ${new Date().toLocaleDateString("es-AR")}`,$=(prompt("Nombre del preset:",D)||"").trim();if(!$)return;let J=B.promote(b,$);J&&(Qn($,J),st(),Vt(),Q(`Preset \u201C${$}\u201D guardado`))}});function re(b){return bt(b)}function ee(){document.body.classList.toggle("uv-style-nocturne",l.styleId==="nocturne")}function Z(){try{return Wn()}catch{return null}}function le(){let b=Z();ae.refresh({scene:b,mode:P.mode,history:B.list({withThumbnails:!0}),transitionType:l.transitionType,styleId:l.styleId,familyId:re(b),variantId:b?.variant})}let ce=0,ue=0;function Ze(b){if(!b||typeof document>"u"||document.visibilityState==="hidden")return;let F=++ce;ue&&clearTimeout(ue);let D=(J=0)=>{if(F!==ce)return;let Ae=Qi({maxWidth:160,maxHeight:100,quality:.6});if(Ae){B.attachThumbnail(b,Ae)&&le();return}J<1&&(ue=setTimeout(()=>D(J+1),600))},$=(J=0)=>{if(F!==ce)return;let Ae=X(l.current),tt=Ae?Kn():null;if(Ae&&tt?.transitioning&&J<30){ue=setTimeout(()=>$(J+1),150);return}ue=setTimeout(()=>{F===ce&&(typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>requestAnimationFrame(()=>D(0))):D(0))},Ae?80:900)};$()}function st(){P.setScenes(gn()),le()}function we(b,F={}){if(!b)return null;if(!f&&X(b.effect))return Q("WebGL 2 no disponible en este navegador"),null;let D=F.applyStyle===!1?null:F.styleId||l.styleId,$=D?Hi(b,D):b,J={};F.transitionMs!=null&&(J.transitionMs=F.transitionMs);let Ae=F.transitionType||(l.transitionType!=="auto"?l.transitionType:null);Ae&&(J.transitionType=Ae);let tt=Ka($,J);if(!tt)return null;if(l.current=tt.effect,oe&&oe.highlight(tt.effect),F.record){let ut=B.push(tt);Ze(ut.id)}return ve(),le(),tt}let At=[...e.querySelectorAll("[data-uv-tab]")],I=[...e.querySelectorAll("[data-uv-panel]")];function K(b){for(let F of At){let D=F.dataset.uvTab===b;F.setAttribute("aria-selected",String(D)),F.tabIndex=D?0:-1}for(let F of I)F.hidden=F.dataset.uvPanel!==b;b==="presets"&&Vt()}At.forEach(b=>b.addEventListener("click",()=>K(b.dataset.uvTab)));function fe(){let b=x||e.classList.contains("is-hidden");try{e.inert=b}catch{}e.setAttribute("aria-hidden",String(b)),document.body.classList.toggle("uv-panel-open",!b)}function C(b){e.classList.toggle("is-hidden",!b);let F=document.getElementById("uv-panel-btn");F&&F.setAttribute("aria-expanded",String(b)),fe()}document.getElementById("uv-panel-btn")?.addEventListener("click",()=>{C(e.classList.contains("is-hidden"))}),p?.addEventListener("click",()=>C(!1));let T=document.getElementById("uv-explore-menu"),z=()=>{if(!T)return;let b=T.hidden;T.hidden=!b,m?.setAttribute("aria-expanded",String(b))};m?.addEventListener("click",b=>{b.stopPropagation(),z()}),document.addEventListener("click",()=>{T&&!T.hidden&&(T.hidden=!0,m?.setAttribute("aria-expanded","false"))}),document.addEventListener("keydown",b=>{b.key==="Escape"&&T&&!T.hidden&&(T.hidden=!0,m?.setAttribute("aria-expanded","false"))}),T?.querySelectorAll("[data-uv-tab-target]").forEach(b=>{b.addEventListener("click",()=>{C(!0),K(b.dataset.uvTabTarget),T.hidden=!0})});let oe=r?xi(r,n,b=>ge(b),{labels:_s,order:a,classicNames:Hr()}):null,ye=document.getElementById("uv-effect-count");ye&&(ye.textContent=String(a.length)),oe&&oe.highlight(l.current),document.getElementById("uv-strip-prev")?.addEventListener("click",()=>{r?.scrollBy({left:-260,behavior:"smooth"})}),document.getElementById("uv-strip-next")?.addEventListener("click",()=>{r?.scrollBy({left:260,behavior:"smooth"})});function ge(b){if(n[b]){if(!f&&X(b)){Q("WebGL 2 no disponible en este navegador");return}we(N({effect:b,variant:Re(b)}),{record:!1}),l.auto&&Dt()}}function De(b){let F=a.indexOf(l.current),D=a[(F+b+a.length)%a.length];ge(D)}function ve(){let b=yn[l.current]||[l.current,"","\u2014"],F=a.indexOf(l.current);Se("uv-effect-index",`${oo(F+1)} / ${oo(a.length)}`),Se("uv-effect-title",b[0]),Se("uv-effect-desc",b[1]),Se("uv-info-family",b[2]),Se("uv-info-renderer",X(l.current)?"WebGL 2":"p5 \xB7 Canvas 2D"),V&&V.refresh(l.current),O&&(O.hidden=X(l.current)),ia()}document.getElementById("uv-prev")?.addEventListener("click",()=>De(-1)),document.getElementById("uv-next")?.addEventListener("click",()=>De(1));function We(){g&&(g.replaceChildren(se(l.paused?"play":"pause",18)),g.setAttribute("aria-label",l.paused?"Reanudar":"Pausar"),g.classList.toggle("is-paused",l.paused),document.getElementById("uv-live")?.classList.toggle("is-paused",l.paused))}g?.addEventListener("click",()=>{l.paused=di(!l.paused),We()});let Je=document.getElementById("autoTransition"),et=document.getElementById("transitionInterval"),lt=document.getElementById("transitionIntervalValue");et&&(et.value=String(l.interval),lt&&(lt.textContent=`${l.interval}s`),et.addEventListener("input",()=>{l.interval=Number(et.value),lt&&(lt.textContent=`${l.interval}s`);try{localStorage.setItem(ao,String(l.interval))}catch{}U.setIntervalMs(l.interval*1e3),l.auto&&Dt()}));function Dt(){if(U.setIntervalMs(l.interval*1e3),U.stop(),P.mode==="curated"&&P.getState().scenes===0){vi(l.interval*1e3,a,ge);return}U.start()}function Me(b){l.auto=b,Je&&(Je.checked=b),b?Dt():(U.stop(),Xa())}Je?.addEventListener("change",()=>Me(Je.checked)),Ai(document.getElementById("audio-spectrum")).start();let xe={on:!1};function ct(){if(!u)return;u.classList.toggle("is-on",xe.on),u.setAttribute("aria-pressed",String(xe.on)),u.closest(".uv-audio")?.classList.toggle("is-on",xe.on);let b=u.querySelector("[data-uv-mic-label]");b&&(b.textContent=xe.on?"Mic ON":"Audio")}u?.addEventListener("click",async()=>{if(xe.on)await fr(),xe.on=!1,ct();else try{await dr(),xe.on=!0,ct(),Q("Micr\xF3fono activo")}catch{u.classList.add("is-error"),setTimeout(()=>u.classList.remove("is-error"),1200),Q("No se pudo acceder al micr\xF3fono")}}),ct();function Ot(){let b=document.getElementById("lite-mode-btn");if(!b)return;let F=qe();b.classList.toggle("is-on",F),b.setAttribute("aria-pressed",String(F))}document.getElementById("lite-mode-btn")?.addEventListener("click",()=>{Vr(!qe()),Ot(),Q(`Modo lite ${qe()?"activo":"desactivado"}`),setTimeout(ia,700)}),Ot();let xn=document.getElementById("preset-name"),Tt=document.getElementById("preset-list");function so(){let b=Z();return{effect:l.current,interval:l.interval,audioEnabled:ne().enabled,params:X(l.current)?Zt():null,scene:b}}function lo(){let b=`${yn[l.current]?.[0]||l.current} ${new Date().toLocaleDateString("es-AR")}`,F=(xn?.value||"").trim()||b,D=Za(F,so());if(!D){Q("No se pudo guardar el preset");return}xn&&(xn.value=""),st(),Vt(),Q(`Preset \u201C${D.name}\u201D guardado`)}document.getElementById("preset-save")?.addEventListener("click",lo),document.getElementById("uv-save-preset")?.addEventListener("click",()=>{C(!0),K("presets"),xn?.focus()});let ra=document.createElement("div");ra.className="uv-preset-pack";let zt=document.createElement("button");zt.type="button",zt.className="uv-btn uv-btn-quiet",zt.id="uv-pack-export",zt.textContent="Exportar pack";let Ut=document.createElement("button");Ut.type="button",Ut.className="uv-btn uv-btn-quiet",Ut.id="uv-pack-import",Ut.textContent="Importar pack";let Ke=document.createElement("input");Ke.type="file",Ke.accept="application/json",Ke.hidden=!0,Ke.id="uv-pack-file",ra.append(zt,Ut,Ke),Tt?.parentNode&&Tt.parentNode.insertBefore(ra,Tt),zt.addEventListener("click",()=>{let b=gn();if(b.length===0){Q("Todav\xEDa no hay escenas para exportar");return}let F=Pi(b,{name:"Umbral Vision"}),D=new Blob([Li(F)],{type:"application/json"}),$=URL.createObjectURL(D),J=document.createElement("a"),Ae=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);J.href=$,J.download=`umbral-vision-pack-${Ae}.json`,document.body.appendChild(J),J.click(),J.remove(),setTimeout(()=>URL.revokeObjectURL($),1e3),Q(`Pack exportado (${b.length} escenas)`)}),Ut.addEventListener("click",()=>Ke.click()),Ke.addEventListener("change",async()=>{let b=Ke.files&&Ke.files[0];if(b)try{let F=await b.text(),D=Ii(F,gn().map($=>$.id));D.scenes.forEach(($,J)=>{Qn($.name||`Importada ${J+1}`,$)}),st(),Vt(),Q(`Pack: ${D.added} agregadas \xB7 ${D.skipped} omitidas \xB7 ${D.failed} fallidas`)}catch(F){console.error("No se pudo importar el pack:",F),Q("No se pudo importar el pack")}finally{Ke.value=""}});function Vt(){if(!Tt)return;Tt.replaceChildren();let b=Fi();if(b.length===0){let F=document.createElement("p");F.className="uv-preset-empty",F.textContent="Todav\xEDa no hay presets. Guard\xE1 la configuraci\xF3n actual.",Tt.appendChild(F);return}for(let F of b){let D=document.createElement("div");D.className="uv-preset-item";let $=document.createElement("button");$.type="button",$.className="uv-preset-load";let J=document.createElement("b");J.textContent=F.name;let Ae=document.createElement("span"),tt=yn[F.state?.effect]?.[0]||F.state?.effect||"\u2014";Ae.textContent=`${tt} \xB7 ${Bs(F.createdAt)}`,$.append(J,Ae),$.addEventListener("click",()=>co(F));let ut=document.createElement("button");ut.type="button",ut.className="uv-btn uv-btn-icon uv-preset-delete",ut.setAttribute("aria-label",`Eliminar ${F.name}`),ut.appendChild(se("trash",14)),ut.addEventListener("click",()=>{Ri(F.id),st(),Vt(),Q("Preset eliminado")}),D.append($,ut),Tt.appendChild(D)}}function co(b){if(!(!b||!b.state)){if(b.state.scene){l.styleId=ta(b.state.scene);try{localStorage.setItem(na,l.styleId)}catch{}ee(),we(b.state.scene,{silent:!0,applyStyle:!1})}else n[b.state.effect]&&(ge(b.state.effect),X(b.state.effect)&&b.state.params&&(Mt(b.state.params),V?.refresh(b.state.effect)));b.state.interval&&(l.interval=b.state.interval,et&&(et.value=String(l.interval)),lt&&(lt.textContent=`${l.interval}s`)),Q(`Preset \u201C${b.name}\u201D cargado`)}}document.getElementById("capture-btn")?.addEventListener("click",async()=>{let b=await Ki();Q(b?"PNG descargado":"No se pudo capturar el frame")}),document.getElementById("share-btn")?.addEventListener("click",async()=>{(await Yi({effect:l.current,interval:l.interval,audio:ne().enabled,params:X(l.current)?Zt():null,scene:Z()})).method==="clipboard"?Q("URL copiada"):Q("No se pudo copiar la URL")}),document.getElementById("fullscreenBtn")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}),document.addEventListener("fullscreenchange",()=>{let b=document.getElementById("fullscreenBtn");b&&(b.replaceChildren(se(document.fullscreenElement?"collapse":"expand",18)),b.setAttribute("aria-label",document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa"))});function Se(b,F){let D=document.getElementById(b);D&&(D.textContent=F)}function ia(){let b=Kn(),F=X(l.current),D=pi(),$=D&&(D.getAvg?.()||D.getInstant?.())||0;Se("uv-fps",`${Math.round($)} FPS`),Se("uv-backend",F?"GPU":"P5"),Se("uv-info-fps",b?`${b.fps.toFixed(1)}`:Math.round($).toString()),F&&b?(Se("uv-info-res",`${b.width}\xD7${b.height}`),Se("uv-info-quality",b.quality),Se("uv-info-particles",b.activeParticles>0?b.activeParticles.toLocaleString("es-AR"):"\u2014")):(Se("uv-info-res",`${window.innerWidth}\xD7${window.innerHeight}`),Se("uv-info-quality",qe()?"lite":"high"),Se("uv-info-particles","\u2014"))}setInterval(ia,600),setInterval(()=>W.refresh(),120),Ji({selectByIndex:b=>{a[b]&&ge(a[b])},prevEffect:()=>De(-1),nextEffect:()=>De(1),toggleAuto:()=>Me(!l.auto),toggleFullscreen:()=>document.getElementById("fullscreenBtn")?.click(),toggleMic:()=>u?.click(),togglePanel:()=>A(!x),toggleOnboarding:()=>document.getElementById("onboarding")?.removeAttribute("hidden"),togglePause:()=>g?.click()}),window.matchMedia&&window.matchMedia("(max-width: 720px)").matches&&C(!1),Me(!1),l.paused=fi(),We(),ve();let En=Z(),sr=En?ta(En):"natural";return sr!=="natural"?l.styleId=sr:l.styleId!=="natural"&&En&&we(En,{record:!1,transitionMs:0}),ee(),le(),B.hydrateThumbnails().then(b=>{b>0&&le()}),K("params"),fe(),new URLSearchParams(window.location.search).has("nointro")||to({onFirstFrame:b=>requestAnimationFrame(()=>requestAnimationFrame(b))}),M(),typeof window<"u"&&(window.UV_STUDIO={getEngine:Ya,getScene:Wn,setScene:Ka,getEngineStats:Kn,getState:()=>({...l,immersive:x})}),{selectEffect:ge,openTab:K,setImmersive:A,getState:()=>({...l,immersive:x}),refresh:ve}}if(typeof window<"u"&&document.getElementById("uv-dock")&&!window.__UV_NO_AUTO_INIT__){let e=()=>{window.__UV_STUDIO_MOUNTED__||(window.__UV_STUDIO_MOUNTED__=!0,Ds())};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e):e()}export{Ds as mountStudioUI};

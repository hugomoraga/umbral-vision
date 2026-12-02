var Fo=Object.defineProperty;var Ro=(t,e,n)=>e in t?Fo(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Se=(t,e,n)=>Ro(t,typeof e!="symbol"?e+"":e,n);function an(t,e,n=parseFloat){let a=document.getElementById(t);if(!a)return e;let i=n(a.value);return isNaN(i)?e:i}function pt(t,e=.1){return Math.random()<e?(Math.random()-.5)*2:0}function ma(t,e,n,a=.1,i=10){return Math.sin((t+e)*.1+n*a)*i}function da(t,e,n=1){return Math.sin(t*.05+e*.1)*n*20}function Fn(t,e,n,a=.01){let i=Math.sin(t*a+n)*.5,r=Math.cos(e*a+n*.7)*.5;return(i+r)*50}var fa={sync:{mode:"grid",bpm:"auto",fallbackBpm:128,minBpm:80,maxBpm:180,visualLatencyMs:28},kick:{rangeHz:[35,120],refractoryMs:180,threshold:1.55,minFlux:.006,sensitivity:1,depth:.7,decaySec:1.5,spring:18,damping:4.5,cameraDolly:.03,bloomPulse:.18},bassBody:{attackMs:80,releaseMs:800,scale:.05},midFlow:{attackMs:120,releaseMs:600,twist:.22,waveSpeed:.8,waveAmp:.12},highShimmer:{attackMs:15,releaseMs:180,porosity:.5,microDisplace:.012},volume:{exposure:.2,bloom:.15},dynamics:{autoGain:.6,floor:.04},agc:{autoGain:.6,floor:.03,decay:.996,onsetThreshold:1.6,onsetMinFlux:.0015,refractoryMs:140},feedback:{amount:.25,decay:.92,zoom:.5,rotation:.3,warp:.5,bassZoom:.35,midRotation:.4,kickDecay:.035,highWarp:.25},effects:{fluidFields:{kick:1,body:.7,mid:.9,high:1},organicStructures:{kick:1,body:.8,mid:1,high:1},mathematicalForms:{kick:1,body:.5,mid:.8,high:.8},temporalVeil:{kick:1,body:.6,mid:.9,high:.8}}},pi="umbral-vision:audio-map",lt=ha(fa),$t=gi();function ha(t){return JSON.parse(JSON.stringify(t))}function Pt(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function rn(t,e){if(!Pt(e))return t;for(let[n,a]of Object.entries(e))Pt(a)&&Pt(t[n])?rn(t[n],a):a!==void 0&&(t[n]=Array.isArray(a)?a.slice():a);return t}function gi(){try{if(typeof localStorage>"u")return{};let t=localStorage.getItem(pi),e=t?JSON.parse(t):{};return Pt(e)?e:{}}catch{return{}}}function vi(){try{if(typeof localStorage>"u")return;localStorage.setItem(pi,JSON.stringify($t))}catch{}}function pa(){return lt=ha(fa),rn(lt,$t),lt}pa();async function ko(t=null){let e=null;if(typeof window<"u"&&typeof window.fetch=="function")try{let a=t||new URL("./audio-map.json",import.meta.url).href,i=await window.fetch(a,{cache:"no-cache"});i.ok&&(e=await i.json())}catch{}let n=typeof window<"u"?window.UV_AUDIO_MAP:null;return $t=gi(),lt=ha(fa),Pt(e)&&rn(lt,e),Pt(n)&&rn(lt,n),rn(lt,$t),lt}function J(){return lt}function jt(t,e){let n=String(t).split("."),a=$t;for(let i=0;i<n.length-1;i++){let r=n[i];Pt(a[r])||(a[r]={}),a=a[r]}return a[n[n.length-1]]=e,vi(),pa()}function bi(){return $t={},vi(),pa()}typeof window<"u"&&typeof window.fetch=="function"&&ko();var je=null,xe=null,on=null,Rn=null,We=null,Ke=null,nt=null,cn=0,un=!1,_n=2048,Co=.35,Po=.045,Lo=.22,ga=.012,va=.09,_o=.035,Io=.16,kn=30,wa=32,Ne={bass:[20,160],mid:[160,2e3],high:[2e3,12e3]},k={enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,flux:0,bassBody:0,midFlow:0,highShimmer:0,bassFast:0,midFast:0,highFast:0,bassSlow:0,midSlow:0,highSlow:0,waveRms:0,transient:0,bassOnset:!1,midOnset:!1,highOnset:!1,kick:0,kickFlash:0,kickTrigger:!1,kickStrength:0,kickOnset:!1,kickInterval:0,kickFlux:0,kickEnergy:0,bpm:0,beatPhase:0,tempoConfidence:0,syncMode:"grid"},Cn=.12,Qt={bass:.12,mid:.12,high:.12},sn={bass:.001,mid:.001,high:.001},he=0,Aa=new Float32Array(kn),Pn=0,Lt=0,Kt=0,Ma=-10,Sa=new Float32Array(wa),Ln=0,_t=0,gt=-10,ln={bass:-10,mid:-10,high:-10},Ta=0,Fa=0,In=-10,Yt=0,Xt=0,It=[],Bt=0,ka=0,vt=0,bt=[],Ra=null;function ba(t,e,n){let a=Math.max(0,Math.floor(e)),i=Math.min(t.length,Math.max(a+1,Math.ceil(n))),r=0;for(let o=a;o<i;o++)r+=t[o];return r/(i-a)/255}function Bo(t,e=44100,n=_n){if(!t||t.length===0)return{bass:0,mid:0,high:0,rms:0};let a=t.length,i=e/n,r=l=>l/i,o=0;for(let l=0;l<a;l++){let u=t[l]/255;o+=u*u}let s=Math.min(1,Math.sqrt(o/a)*1.6),c={bass:[r(Ne.bass[0]),r(Ne.bass[1])],mid:[r(Ne.mid[0]),r(Ne.mid[1])],high:[r(Ne.high[0]),r(Ne.high[1])]};return{bass:ba(t,c.bass[0],c.bass[1]),mid:ba(t,c.mid[0],c.mid[1]),high:ba(t,c.high[0],c.high[1]),rms:s}}function No(t){if(!t.length)return 0;let e=t.slice().sort((a,i)=>a-i),n=e.length>>1;return e.length%2?e[n]:(e[n-1]+e[n])/2}function Do(t,e){return t.length?t.reduce((n,a)=>n+Math.abs(a-e),0)/t.length:0}function Be(t,e,n,a=Po,i=Lo){let r=e>t?a:i,o=1-Math.exp(-Math.max(0,n)/Math.max(.001,r));return t+(e-t)*o}function Wt(t,e){let n=Number(t);return Number.isFinite(n)&&n>0?n/1e3/3:e}function ct(t,e,n){return Math.min(n,Math.max(e,t))}function Oo(t,e,n){let a=Math.pow(.996,Math.max(0,e)*60);Cn=Math.max(t,Cn*a);let i=ct(Number(n.dynamics?.autoGain??.6),0,1),r=Math.max(.01,Number(n.dynamics?.floor??.04));return Math.max(Cn*(1-i*.35),r)}function ya(t,e,n,a){let i=Number(a.agc?.decay??.996),r=Math.pow(i,Math.max(0,n)*60);Qt[t]=Math.max(e,Qt[t]*r);let o=ct(Number(a.agc?.autoGain??a.dynamics?.autoGain??.6),0,1),s=Math.max(.008,Number(a.agc?.floor??a.dynamics?.floor??.03));return Math.max(Qt[t]*(1-o*.35),s)}function Bn(){k.enabled=!1;for(let t of Object.keys(k))t==="syncMode"?k[t]="grid":t==="kickTrigger"||t==="kickOnset"||t==="enabled"||t.endsWith("Onset")?k[t]=!1:k[t]=0;Cn=.12,Qt.bass=.12,Qt.mid=.12,Qt.high=.12,sn.bass=.001,sn.mid=.001,sn.high=.001,cn=0,Ke&&Ke.fill(128),he=0,Pn=0,Lt=0,Aa.fill(0),Kt=0,Ma=-10,Ln=0,_t=0,Sa.fill(0),gt=-10,ln.bass=-10,ln.mid=-10,ln.high=-10,Ta=0,Fa=0,In=-10,Yt=0,Xt=0,It.length=0,Bt=0,ka=0,vt=0,bt=[],Ra=null,nt&&nt.fill(0)}function zo(t,e){let n=J(),a=Number(n.sync?.minBpm??80),i=Number(n.sync?.maxBpm??180),r=60/i,o=60/a;if(e<r||e>o)return;It.push(e),It.length>8&&It.shift();let s=No(It);Bt=s>0?ct(60/s,a,i):0;let c=s>0?Do(It,s)/s:1,l=ct(It.length/4,0,1);ka=ct((1-c*7)*l,0,1)}function xa(t){let e=t.sync?.bpm;return typeof e=="number"&&Number.isFinite(e)?ct(e,Number(t.sync?.minBpm??80),Number(t.sync?.maxBpm??180)):Bt||Number(t.sync?.fallbackBpm??128)}function Ea(t,e,n){let a=Math.max(0,Number(n.sync?.visualLatencyMs??28))/1e3;bt.push({at:e+a,strength:ct(t,0,1)}),bt.length>8&&bt.shift()}function Uo(t,e){In=e,Yt=t,Xt=1,k.kick=t,k.kickFlash=1,k.kickTrigger=!0,k.kickStrength=t}function Vo(t){if(!bt.length)return;let e=[];if(bt=bt.filter(n=>n.at<=t?(e.push(n),!1):!0),e.length){let n=e.reduce((a,i)=>i.strength>a.strength?i:a);Uo(n.strength,t)}}function Go(t){let e=J(),n=xe.context?.sampleRate||44100,a=xe.fftSize||_n,i=Bo(We,n,a);k.syncMode=e.sync?.mode||"grid",k.kickTrigger=!1,k.kickOnset=!1,k.syncMode!==Ra&&(bt=[],vt=0,Ra=k.syncMode);let r=We.length,o=n/a,s=(I,K)=>[Math.max(1,Math.floor(I/o)),Math.min(r-1,Math.ceil(K/o))],c=s(Ne.bass[0],Ne.bass[1]),l=s(Ne.mid[0],Ne.mid[1]),u=s(Ne.high[0],Ne.high[1]),f=ya("bass",i.bass,t,e),m=ya("mid",i.mid,t,e),p=ya("high",i.high,t,e),d=Oo(Math.max(i.bass,i.mid,i.high),t,e),y=(I,K)=>Math.min(1.5,I/K*.7+I/d*.3),v=y(i.bass,f),g=y(i.mid,m),x=y(i.high,p);k.rms=Be(k.rms,Math.min(1.5,i.rms*2.6),t,_o,Io),k.bass=Be(k.bass,v,t),k.mid=Be(k.mid,g,t),k.high=Be(k.high,x,t),k.bassFast=Be(k.bassFast,v,t,ga,va),k.midFast=Be(k.midFast,g,t,ga,va),k.highFast=Be(k.highFast,x,t,ga,va),k.bassBody=Be(k.bassBody,v,t,Wt(e.bassBody?.attackMs,.06),Wt(e.bassBody?.releaseMs,.6)),k.midFlow=Be(k.midFlow,g,t,Wt(e.midFlow?.attackMs,.08),Wt(e.midFlow?.releaseMs,.5)),k.highShimmer=Be(k.highShimmer,x,t,Wt(e.highShimmer?.attackMs,.02),Wt(e.highShimmer?.releaseMs,.18)),k.bassSlow=k.bassBody,k.midSlow=k.midFlow,k.highSlow=k.highShimmer;let h=0,b=0;if(Ke&&Ke.length){let I=0;for(let K=0;K<Ke.length;K++){let pe=(Ke[K]-128)/128;I+=pe*pe;let C=Math.abs(pe);C>b&&(b=C)}h=Math.sqrt(I/Ke.length)}let M=Math.max(0,h-cn);cn=h,k.waveRms=Be(k.waveRms,Math.min(1,h*3.5),t,.02,.12),k.transient=Be(k.transient,Math.min(1,M*18+b*.08),t,.01,.1),k.energy=k.bass*.55+k.mid*.3+k.high*.15,k.level=Math.min(1,k.rms*1.15+k.energy*.22);let w=0,A=0,S=0,R=0,P=0,D=0,z=Number(e.kick?.rangeHz?.[0]??35),j=Number(e.kick?.rangeHz?.[1]??120),H=Math.max(1,Math.floor(z/o)),N=Math.min(r-1,Math.ceil(j/o));if(nt&&nt.length===r)for(let I=0;I<r;I++){let K=We[I]-nt[I];K>0&&(w+=K,I>=H&&I<=N&&(A+=K),I>=c[0]&&I<=c[1]?R+=K:I>=l[0]&&I<=l[1]?P+=K:I>=u[0]&&I<=u[1]&&(D+=K)),nt[I]=We[I]}else{nt=new Float32Array(r);for(let I=0;I<r;I++)nt[I]=We[I]}let _=Math.max(1.25,Number(e.agc?.onsetThreshold??1.6)),L=Math.max(5e-4,Number(e.agc?.onsetMinFlux??.0015)),V=Math.max(.06,Number(e.agc?.refractoryMs??140)/1e3),Y={bass:R/Math.max(1,c[1]-c[0]+1)/255*5.5,mid:P/Math.max(1,l[1]-l[0]+1)/255*4.2,high:D/Math.max(1,u[1]-u[0]+1)/255*4.8};for(let I of["bass","mid","high"]){let K=Y[I],pe=sn[I],C=K>pe*_&&K>L&&he-ln[I]>V;k[`${I}Onset`]=C,C&&(ln[I]=he),sn[I]=pe*.92+K*.08}for(let I=H;I<=N;I++)S+=We[I];S=S/Math.max(1,N-H+1)/255;let re=S-Fa;Fa=S,w=w/r/255*3.2,A=A/Math.max(1,N-H+1)/255*6.5,Aa[Pn]=w,Pn=(Pn+1)%kn,Lt<kn&&Lt++;let oe=0;for(let I=0;I<Lt;I++)oe+=Aa[I];oe=Lt>0?oe/Lt:0,Kt*=Math.exp(-t/.14),Kt<.001&&(Kt=0),Lt===kn&&w>oe*1.55&&w>.012&&he-Ma>.12&&(Kt=1,Ma=he),k.beat=Kt,Sa[Ln]=A,Ln=(Ln+1)%wa,_t<wa&&_t++;let ne=0;for(let I=0;I<_t;I++)ne+=Sa[I];ne=_t>0?ne/_t:0;let ee=Math.max(1.05,Number(e.kick?.threshold??1.55)),me=Math.max(.001,Number(e.kick?.minFlux??.006)),de=Bt>0?60/xa(e):0,fe=Math.max(Math.max(.05,Number(e.kick?.refractoryMs??180)/1e3),de*.85),rt=ct(Number(e.kick?.sensitivity??1),.2,4);if(_t>=6&&A>ne*ee/rt&&A>me&&S>.04&&re>.025&&he-gt>fe){let I=ct(.35+A/Math.max(.001,ne*ee)*.45+S*.5,.35,1),K=he-gt;if(gt>=0){let pe=60/Number(e.sync?.maxBpm??180),C=60/Number(e.sync?.minBpm??80),T=K;for(;T>0&&T<pe;)T*=2;for(;T>C;)T/=2;K=T,k.kickInterval=K,zo(he,K)}k.kickOnset=!0,gt=he,Ta=I,(e.sync?.mode==="kick"||e.sync?.mode==="grid"&&!Bt)&&Ea(I,he,e)}if(e.sync?.mode==="grid"&&(Bt>0||typeof e.sync?.bpm=="number")){let I=60/xa(e);(!vt||vt<he-I*2)&&(vt=(gt>=0?gt:he)+I);let K=0;for(;he>=vt&&K<2;){let pe=he-gt,C=pe<I*1.45?Math.max(.4,Ta*(1-pe/(I*2))):.35;Ea(C,vt,e),vt+=I,K++}}let we=Math.max(.15,Number(e.kick?.decaySec??1.5));Yt*=Math.exp(-t/we),Yt<.001&&(Yt=0),Xt*=Math.exp(-t/.18),Xt<.001&&(Xt=0),Vo(he),k.kick=Yt,k.kickFlash=Xt,k.kickFlux=A,k.kickEnergy=S;let kt=xa(e);k.bpm=Bt>0||typeof e.sync?.bpm=="number"?Math.round(kt*10)/10:0,k.tempoConfidence=typeof e.sync?.bpm=="number"?1:ka,k.beatPhase=k.bpm>0&&In>=0?(he-In)/(60/k.bpm)%1:0,k.flux=w,k.enabled=!0,he+=t}async function yi(){if(un)return!0;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("getUserMedia no est\xE1 disponible en este navegador");let t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(Rn=t,!je||je.state==="closed"){let e=window.AudioContext||window.webkitAudioContext;je=new e}return je.state==="suspended"&&await je.resume(),xe=je.createAnalyser(),xe.fftSize=_n,xe.smoothingTimeConstant=Co,We=new Uint8Array(xe.frequencyBinCount),Ke=new Uint8Array(xe.fftSize||_n),nt=null,cn=0,on=je.createMediaStreamSource(t),on.connect(xe),un=!0,Bn(),!0}function Nn(t=1/60){if(!un||!xe||!We){k.enabled&&Bn();return}try{xe.getByteFrequencyData(We),Ke&&typeof xe.getByteTimeDomainData=="function"&&xe.getByteTimeDomainData(Ke),Go(Math.min(.1,Math.max(.001,t)))}catch{Bn()}}async function xi(){if(un=!1,on){try{on.disconnect()}catch{}on=null}if(xe){try{xe.disconnect()}catch{}xe=null}if(Rn){try{Rn.getTracks().forEach(t=>t.stop())}catch{}Rn=null}if(je&&je.state!=="closed")try{await je.close()}catch{}je=null,We=null,Ke=null,nt=null,cn=0,Bn()}function ae(){return{enabled:un,level:k.level,kick:k.kick,bpm:k.bpm,mode:k.syncMode}}function De(){return k}function Ei(){return We}var ut={tunnel:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=ae(),i=an("ellipseCount",100,parseInt),r=an("ellipseSpacing",10),o=an("angleIncrement",.05),s=an("ellipseSizeFactor",1),c=o,l=s,u=1;n&&a>.01&&(c=o*(1+a*3),l=s*(1+a*2),u=1+a*4),t.strokeWeight(u),t.colorMode(t.HSB,360,100,100);let f=200,m=a*30,p=40+a*30,d=30+a*40;t.stroke((f+m)%360,p,d),t.background(0,8),t.translate(t.width/2,t.height/2);for(let y=0;y<i;y++){let v=y*r,g=e+y*.1,x=v*l;if(n&&a>.01){let h=Math.sin(g+e*2)*a*30;x+=h}t.ellipse(v*Math.cos(g),v*Math.sin(g),x,x)}e+=c}}},spiral:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=ae();t.background(0,5),t.translate(t.width/2,t.height/2);let i=300,r=Math.min(t.width,t.height)*.45,o=n&&a>.01?1+a*1.5:1;for(let s=0;s<i;s++){let c=s/i*Math.PI*12+e*o,l=s/i*r,u=2+Math.sin(c*3+e)*1.5,f=(220+c*20+e*15)%360,m=25+a*25,p=20+a*35;t.stroke(f,m,p),t.strokeWeight(1+a*2),t.noFill(),t.ellipse(l*Math.cos(c),l*Math.sin(c),u,u)}e+=.02*o}}},mandala:t=>{let e=0,n=12,a=6,i=6,r=Math.PI*2,o=r/i,s=new Float32Array(i),c=new Float32Array(i);for(let l=0;l<i;l++)s[l]=Math.cos(o*l),c[l]=Math.sin(o*l);return{draw:l=>{let u=!!(l&&l.isLite),f=l?.variant==="flower",m=f?u?5:9:u?a:n,{enabled:p,level:d}=ae();t.background(0,8),t.push(),t.translate(t.width/2,t.height/2);let y=p&&d>.01?1+d*1.2:1;e+=(f?.01:.008)*y;let v=new Array(m);for(let g=0;g<m;g++)v[g]=f?6+g*2:8+g*3;for(let g=0;g<m;g++){let x=e*(1+g*(f?.12:.08)),h=f?26+g*30:40+g*35,b=v[g],M=r/b;t.push(),t.rotate(x);for(let w=0;w<b;w++){let A=M*w,S=Math.cos(A),R=Math.sin(A),P=h*S,D=h*R,z=(f?15:20)+Math.sin(x*2+w)*(f?7:10),j=d*15,H=(z+j)/2,N=f?(300+g*16+w*12+e*40)%360:(180+g*15+w*10+e*30)%360,_=(f?42:30)+d*20,L=(f?30:25)+d*30;t.fill(N,_,L),t.stroke(N,_+10,L+10),t.strokeWeight(.5),t.push(),t.translate(P,D),t.rotate(A),t.beginShape();for(let V=0;V<i;V++)t.vertex(H*s[V],H*c[V]);t.endShape(t.CLOSE),t.pop()}t.pop()}t.pop()}}},particles:t=>{let e=[],n=!1;return{draw:()=>{let{enabled:a,level:i}=ae();if(!n){for(let s=0;s<150;s++)e.push({x:Math.random()*t.width,y:Math.random()*t.height,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,size:Math.random()*5+2,hue:Math.random()*360});n=!0}t.background(0,12);let r=a&&i>.01?1+i*2:1;for(let o=0;o<e.length;o++){let s=e[o];s.x+=s.vx*r,s.y+=s.vy*r,(s.x<0||s.x>t.width)&&(s.vx*=-1),(s.y<0||s.y>t.height)&&(s.vy*=-1),s.x=t.constrain(s.x,0,t.width),s.y=t.constrain(s.y,0,t.height);let c=s.size*(1+i*1.5);s.hue=(s.hue+1.5*r)%360;let l=(200+s.hue*.3)%360,u=20+i*15,f=15+i*25;t.fill(l,u,f),t.noStroke(),t.ellipse(s.x,s.y,c,c);for(let m=o+1;m<e.length;m++){let p=e[m],d=t.dist(s.x,s.y,p.x,p.y);if(d<80){let y=t.map(d,0,80,60,0);t.stroke(l,u,f,y),t.strokeWeight(.5),t.line(s.x,s.y,p.x,p.y)}}}}}},waves:t=>{let e=0;return{draw:n=>{let a=n?.variant==="interference",{enabled:i,level:r}=ae();t.background(0,6);let o=i&&r>.01?r:.1;e+=.04*(1+o);let s=a?10:6,c=t.height/2;for(let l=0;l<s;l++){let u=(a?22:40)+l*(a?18:25),f=(a?.028:.015)+l*.008,m=.04+l*.015;t.beginShape(),t.noFill();let p=a?(190+l*11+e*7)%360:(35+l*8+e*5)%360,d=(a?38:25)+r*20,y=(a?30:20)+r*35;t.stroke(p,d,y),t.strokeWeight((a?1:1.5)+r*2);for(let v=0;v<t.width;v+=4){let g=c+Math.sin(v*f+e+l)*u*(1+o)+Math.cos(v*f*.7+e*1.3)*u*.4*o;a&&(g+=Math.sin(v*f*1.7-e*.8+l*1.7)*u*.45,g+=Math.sin(v*.09+e*.6)*10*r),t.vertex(v,g)}t.endShape()}}}},fractal:t=>{let e=0,n=6,a=4,i=4,r=3,o=Math.PI*2;return{draw:s=>{let{enabled:c,level:l}=ae();t.background(0,5),t.push(),t.translate(t.width/2,t.height/2);let u=!!(s&&s.isLite),f=c&&l>.01?1+l*1.5:1;e+=.008*f;let m=u?a:n,p=u?r:i,d=o/m,y=90;function v(g,x,h){if(x===0)return;let b=(190+x*12+e*20)%360,M=30+l*15,w=20+l*25;t.stroke(b,M,w),t.strokeWeight(x*1.5+l*2),t.push(),t.rotate(h),t.line(0,0,0,-g),t.translate(0,-g);for(let A=0;A<m;A++){let S=d*A+e*.4,R=g*.72*(1+l*.25);v(R,x-1,S)}t.pop()}for(let g=0;g<m;g++){let x=d*g;v(y*(1+l*.5),p,x+e)}t.pop()}}},matrix:t=>{let e="01\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F2\u30F3",n=[],a=!1,i=20;return{draw:()=>{let{enabled:r,level:o}=ae();if(!a){for(let c=0;c<50;c++)n.push({x:Math.random()*t.width,y:Math.random()*t.height,speed:Math.random()*5+2,length:Math.floor(Math.random()*20)+5});a=!0}t.background(0,20),t.colorMode(t.HSB,360,100,100);let s=r&&o>.01?1+o*1.5:1;t.textSize(i),t.textAlign(t.CENTER);for(let c of n){c.y+=c.speed*s,c.y>t.height+c.length*i&&(c.y=-c.length*i,c.x=Math.random()*t.width);for(let l=0;l<c.length;l++){let u=c.y-l*i;if(u>0&&u<t.height){let f=t.map(l,0,c.length,80,5),m=140,p=30+o*20,d=15+o*25;t.fill(m,p,d,f);let y=e[Math.floor(Math.random()*e.length)];t.text(y,c.x,u)}}}}}},glitch:t=>{let e=0,n=0;return{draw:()=>{let{enabled:a,level:i}=ae();t.background(0,5),e+=.05;let r=a&&i>.01?i:.1;n=i*30;for(let o=0;o<t.height;o+=3){let s=pt(e+o*.01,.03+i*.08),c=s*n,l=(200+s*20)%360,u=15+i*15,f=10+i*20;t.stroke(l,u,f),t.strokeWeight(.5),t.line(0+c,o,t.width+c,o)}for(let o=0;o<4;o++){let s=e+o*.6,c=t.height/2+Math.sin(s)*80,l=ma(0,c,s,.15,n*.8),u=(210+o*15)%360,f=20+i*15,m=15+i*25;t.stroke(u,f,m),t.strokeWeight(1.5+i*2),t.noFill(),t.beginShape();for(let p=0;p<t.width;p+=4){let d=c+l+Math.sin(p*.015+s)*25;t.vertex(p,d)}t.endShape()}}}},melt:t=>{let e=0,n=[],a=!1;return{draw:()=>{let{enabled:i,level:r}=ae();if(!a){for(let s=0;s<200;s++)n.push({x:Math.random()*t.width,y:Math.random()*t.height*.3,vx:(Math.random()-.5)*2,vy:Math.random()*2+1,size:Math.random()*8+3,hue:Math.random()*360,melt:0});a=!0}t.background(0,20),e+=.02;let o=i&&r>.01?1+r*2:1;for(let s of n){let c=da(s.y,e,r+.3);s.x+=s.vx*o+c*.1,s.y+=s.vy*o,s.y>t.height&&(s.y=-10,s.x=Math.random()*t.width,s.melt=0),s.melt+=.05*o;let l=s.size*(1-s.melt*.1)*(1+r);s.hue=(s.hue+2*o)%360;let u=r*20,f=pt(e+s.x*.01,.08)*u,m=pt(e+s.y*.01,.08)*u*.5,p=(220+s.hue*.2)%360,d=20+r*12,y=15+r*20;t.fill(p,d,y),t.stroke(p,d+5,y+5),t.strokeWeight(.3),t.push(),t.translate(s.x+f,s.y+m),t.rotate(s.melt*.4);let v=Math.sin(s.melt*2)*.2;t.ellipse(0,0,l*(1+v),l*(1+s.melt*.25)),t.pop()}}}},fractalGlitch:t=>{let e=0,n=0;return{draw:()=>{let{enabled:a,level:i}=ae();t.background(0,8),t.translate(t.width/2,t.height/2);let r=a&&i>.01?1+i*1.3:1;e+=.008*r,n+=.04*(1+i);let o=5,s=4,c=130,l=i*15;function u(m,p,d,y=0,v=0){if(p===0||m<8)return;let g=Math.sin(n+p*.3)>.8,x=g?pt(n+p,.15)*l:0,h=Fn(y,v,n,.012)*(g?.4:.1),b=(190+p*12+e*10)%360,M=22+i*10,w=16+i*18;t.stroke(b,M,w),t.strokeWeight(p*.7+i*1),t.push(),t.translate(y,v),t.rotate(d+x*.03);let A=h*.03,S=-m+h*.05;t.line(0,0,A,S),t.translate(A,S);let R=Math.PI*2/o;for(let P=0;P<o;P++){let D=R*P+e*.25+x*.01,z=m*.78,j=p-1;j>0&&z>8&&u(z,j,D,0,0)}t.pop()}let f=pt(n,.1)*l*.2;u(c*(1+i*.3),s,e+f*.02)}}},waveGlitch:t=>{let e=0,n=8,a=4,i=3,r=6,o=Math.PI*2,s=[],c=[],l=!1;return{draw:u=>{let f=!!(u&&u.isLite),m=f?a:n,p=f?r:i,{enabled:d,level:y}=ae();if(t.background(0,15),e+=.08,!l){for(let h=0;h<n;h++)s[h]=Math.random()*o,c[h]=Math.random()*o;l=!0}let v=d&&y>.01?y:.1,g=y*40,x=t.height/2;for(let h=0;h<m;h++){let b=(.15+h*.05)*(h%2===0?1:-1),M=40+h*25,w=.015+h*.008,A=.02+h*.01;c[h]+=A*(1+y*.3);let S=(Math.sin(c[h])+1)/2,R=M*.3,P=M*1.5,D=R+S*(P-R);s[h]+=b*(1+y*.5),t.beginShape(),t.noFill();let z=(30+h*6+e*8)%360,j=20+y*15,H=18+y*28;t.stroke(z,j,H),t.strokeWeight(1.2+y*1.5);for(let N=0;N<t.width;N+=p){let _=N*w+s[h]+h*.5,L=x+Math.sin(_)*D*(1+v);L+=Math.sin(e*.3+h*.4)*10*v;let V=pt(e+N*.01+h,.06+y*.04)*g*.7,Y=pt(e+N*.015+h*.5,.08)*g*.4,re=ma(N,L,e+h,.12,g*.25),oe=da(L,e+h*.25,y*.4)*.2;L+=Y+re+oe;let ne=N+V;t.vertex(ne,L)}t.endShape()}}}},sacredGeometry:t=>{let e=0;return{draw:()=>{let{enabled:n,level:a}=ae();t.background(0,4),t.translate(t.width/2,t.height/2);let i=n&&a>.01?1+a*1.2:1;e+=.006*i;let r=10,o=60;for(let s=0;s<r;s++){let c=e*(1+s*.05),l=o+s*30,u=6+s*2;t.push(),t.rotate(c);let f=(180+s*8+e*10)%360,m=25+a*12,p=18+a*22;t.stroke(f,m,p),t.strokeWeight(1+s*.1+a*1.5),t.noFill(),t.beginShape();for(let d=0;d<u;d++){let y=Math.PI*2/u*d,v=l*(1+Math.sin(c*2+d)*.1*a);t.vertex(v*Math.cos(y),v*Math.sin(y))}t.endShape(t.CLOSE),t.pop()}}}},biomech:t=>{let e=0,n=[],a=!1,i=null;return{draw:r=>{let o=r?.variant==="coral"||r?.variant==="tendril"?r.variant:"biomech",s=o==="coral",c=o==="tendril",{enabled:l,level:u}=ae();if(!a||i!==o){n.length=0,i=o;let m=s?12:c?6:8;for(let p=0;p<m;p++)n.push({x:t.width/(m+1)*(p+1),y:t.height/2,size:s?28+Math.random()*18:c?62+Math.random()*28:40+Math.random()*30,rotation:Math.random()*Math.PI*2,segments:s?10+Math.floor(Math.random()*7):c?5+Math.floor(Math.random()*3):8+Math.floor(Math.random()*6)});a=!0}t.background(0,6),e+=.02;let f=l&&u>.01?1+u*1.3:1;for(let m of n){m.rotation+=(s?.006:c?.012:.003)*f,t.push(),t.translate(m.x,m.y),t.rotate(m.rotation),c&&t.scale(.55,1.55),s&&t.scale(1.08,1);let p=s?(12+m.x*.05+e*3)%360:c?(285+m.x*.08+e*4)%360:(200+m.x*.1+e*5)%360,d=(s?48:c?35:18)+u*12,y=(s?28:c?24:12)+u*20;t.stroke(p,d,y),t.strokeWeight(1.5+u*2),t.noFill();let v=s?.45:c?.14:.3;t.beginShape();for(let x=0;x<m.segments;x++){let h=Math.PI*2/m.segments*x,b=Fn(m.x,m.y,e+x,.05)*v,M=m.size*(1+b)*(1+u*.3);t.vertex(M*Math.cos(h),M*Math.sin(h))}t.endShape(t.CLOSE);let g=s?4:c?2:3;for(let x=0;x<g;x++){let h=m.size*(c?.2+x*.28:.3+x*.2);t.beginShape();for(let b=0;b<m.segments;b++){let M=Math.PI*2/m.segments*b+e*.1,w=Fn(m.x,m.y,e+b,.08)*(s?.3:.2),A=h*(1+w);t.vertex(A*Math.cos(M),A*Math.sin(M))}t.endShape(t.CLOSE)}t.pop()}}}},dune:t=>{let e=0,n=4,a=2,i=6,r=Math.PI*2/i,o=new Float32Array(i),s=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i);for(let u=0;u<i;u++)o[u]=Math.cos(r*u),s[u]=Math.sin(r*u),c[u]=Math.cos(r*u+Math.PI/6),l[u]=Math.sin(r*u+Math.PI/6);return{draw:u=>{let f=!!(u&&u.isLite),m=f?a:n,{enabled:p,level:d}=ae();t.background(0,5),e+=.03;let y=p&&d>.01?d:.1,v=t.height*.6,g=f?4:2;for(let A=0;A<m;A++){let S=30+A*20,R=.01+A*.005,P=.03+A*.01;t.beginShape(),t.noFill();let D=(25+A*3+e*2)%360,z=20+d*15,j=15+d*25;t.stroke(D,z,j),t.strokeWeight(2+d*2);for(let H=0;H<t.width;H+=g){let N=v+Math.sin(H*R+e*P+A)*S*(1+y)+Math.cos(H*R*.6+e*1.2)*S*.3*y;t.vertex(H,N)}t.endShape()}t.push(),t.translate(t.width/2,t.height*.3);let x=80+d*40,h=e*.02;t.push(),t.rotate(h);let b=(30+e*3)%360,M=15+d*10,w=20+d*20;t.stroke(b,M,w),t.strokeWeight(1.5+d*1.5),t.noFill();for(let A=0;A<i;A++){let S=x*o[A],R=x*s[A],P=x*.6*c[A],D=x*.6*l[A];t.line(S,R,P,D)}t.pop(),t.pop()}}},yinYang:t=>{let e=0,n=.03;return{draw:()=>{let{enabled:a,level:i}=ae(),r=a&&i>.01?1+i*.6:1;t.colorMode(t.RGB),t.background(150,150,150),t.colorMode(t.HSB,360,100,100),t.translate(t.width/2,t.height/2),t.rotate(e);let o=Math.min(t.width,t.height)*.62,s=o/2;t.noStroke(),t.fill(0,0,100),t.circle(0,0,o),t.fill(0,0,0),t.arc(0,0,o,o,t.HALF_PI,t.PI+t.HALF_PI,t.PIE),t.fill(0,0,100),t.circle(0,-s/2,s),t.fill(0,0,0),t.circle(0,s/2,s),t.fill(0,0,0),t.circle(0,-s/2,s/4),t.fill(0,0,100),t.circle(0,s/2,s/4);let c=33e-5*r;n+=c;let l=.84*r;n>l&&(n=l),e+=n*r}}}};console.log("Umbral Vision - Efectos cargados:",Object.keys(ut));var Ee=class{constructor(e={}){this.params={},this.time=0,this.elapsed=0,this._resetParams(),e&&this.setParameters(e)}_resetParams(){for(let[e,n]of Object.entries(this.constructor.schema))this.params[e]=n.default}setParameters(e){if(!e)return[];let n=this.constructor.schema,a=[];for(let[i,r]of Object.entries(e)){let o=n[i];if(!o)continue;let s;if(o.type==="boolean")s=!!r;else{if(s=Number(r),!Number.isFinite(s))continue;o.type==="int"&&(s=Math.round(s)),typeof o.min=="number"&&(s=Math.max(o.min,s)),typeof o.max=="number"&&(s=Math.min(o.max,s))}s!==this.params[i]&&(this.params[i]=s,a.push(i))}return a}getParameters(){return{...this.params}}getSchema(){return this.constructor.schema}update(e,n){this.time+=e,this.elapsed+=e}render(e){throw new Error("Effect.render() must be implemented")}onResize(e,n){}initialize(){}dispose(){}};Se(Ee,"schema",{});function wi(t,e,n,a){let i=t.createShader(e);if(t.shaderSource(i,n),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS)){let r=t.getShaderInfoLog(i);throw t.deleteShader(i),new Error(`[${a}] shader compile error:
${r}
${n}`)}return i}var te=class{constructor(e,n,a,i="program"){this.gl=e,this.name=i,this.disposed=!1;let r=wi(e,e.VERTEX_SHADER,n,`${i}:vs`),o=wi(e,e.FRAGMENT_SHADER,a,`${i}:fs`),s=e.createProgram();if(e.attachShader(s,r),e.attachShader(s,o),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){let c=e.getProgramInfoLog(s);throw e.deleteProgram(s),e.deleteShader(r),e.deleteShader(o),new Error(`[${i}] program link error:
${c}`)}e.deleteShader(r),e.deleteShader(o),this.program=s,this.uniforms=new Map,this._introspect()}_introspect(){let e=this.gl,n=e.getProgramParameter(this.program,e.ACTIVE_UNIFORMS);for(let a=0;a<n;a++){let i=e.getActiveUniform(this.program,a);if(!i)continue;let r=i.name.replace(/\[0\]$/,"");this.uniforms.set(r,{location:e.getUniformLocation(this.program,i.name),type:i.type,size:i.size})}}use(){return this.gl.useProgram(this.program),this}has(e){return this.uniforms.has(e)}location(e){let n=this.uniforms.get(e);return n?n.location:null}set(e,n){let a=this.uniforms.get(e);if(!a||a.location===null)return this;let i=this.gl;switch(a.type){case i.FLOAT:i.uniform1f(a.location,n);break;case i.FLOAT_VEC2:i.uniform2fv(a.location,n);break;case i.FLOAT_VEC3:i.uniform3fv(a.location,n);break;case i.FLOAT_VEC4:i.uniform4fv(a.location,n);break;case i.INT:case i.BOOL:case i.SAMPLER_2D:case i.SAMPLER_CUBE:i.uniform1i(a.location,n);break;case i.INT_VEC2:i.uniform2iv(a.location,n);break;case i.INT_VEC3:i.uniform3iv(a.location,n);break;case i.INT_VEC4:i.uniform4iv(a.location,n);break;case i.FLOAT_MAT3:i.uniformMatrix3fv(a.location,!1,n);break;case i.FLOAT_MAT4:i.uniformMatrix4fv(a.location,!1,n);break;default:break}return this}dispose(){this.disposed||(this.disposed=!0,this.uniforms.clear(),this.program&&(this.gl.deleteProgram(this.program),this.program=null))}};var Ai={rgba8:{internal:"RGBA8",type:"UNSIGNED_BYTE"},rgba16f:{internal:"RGBA16F",type:"HALF_FLOAT"},rgba32f:{internal:"RGBA32F",type:"FLOAT"}};function be(t,e){let n=Ai[e];if(!n)return!1;let a=t[n.internal],i=t[n.type];if(a==null||i==null)return!1;let r=t.createTexture();t.bindTexture(t.TEXTURE_2D,r),t.texImage2D(t.TEXTURE_2D,0,a,1,1,0,t.RGBA,i,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST);let o=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,o),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0);let s=t.checkFramebufferStatus(t.FRAMEBUFFER);return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(o),t.deleteTexture(r),s===t.FRAMEBUFFER_COMPLETE}var ie=class{constructor(e,n){this.gl=e,this.format=n.format||"rgba16f",this.filterMode=n.filter||"linear",this.needsDepth=!!n.depth,this.width=0,this.height=0,this.texture=null,this.fbo=null,this.depthBuffer=null,this.disposed=!1,this.resize(Math.max(1,n.width|0),Math.max(1,n.height|0))}resize(e,n){if(this.disposed||(e=Math.max(1,e|0),n=Math.max(1,n|0),e===this.width&&n===this.height))return;this.width=e,this.height=n;let a=this.gl;this.texture||(this.texture=a.createTexture()),this.fbo||(this.fbo=a.createFramebuffer());let i=Ai[this.format],r=a[i.internal],o=a[i.type],c=!(this.format==="rgba16f"||this.format==="rgba32f")||!!(a.getExtension("OES_texture_float_linear")||a.getExtension("OES_texture_half_float_linear")),l=this.filterMode==="nearest"||!c?a.NEAREST:a.LINEAR;a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,r,e,n,0,a.RGBA,o,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,l),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,l),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,this.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,this.texture,0),this.needsDepth&&(this.depthBuffer||(this.depthBuffer=a.createRenderbuffer()),a.bindRenderbuffer(a.RENDERBUFFER,this.depthBuffer),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT24,e,n),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,this.depthBuffer),a.bindRenderbuffer(a.RENDERBUFFER,null)),a.bindFramebuffer(a.FRAMEBUFFER,null)}bind(){let e=this.gl;return e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.viewport(0,0,this.width,this.height),this}dispose(){if(this.disposed)return;this.disposed=!0;let e=this.gl;this.texture&&e.deleteTexture(this.texture),this.fbo&&e.deleteFramebuffer(this.fbo),this.depthBuffer&&e.deleteRenderbuffer(this.depthBuffer),this.texture=null,this.fbo=null,this.depthBuffer=null}};function yt(t){let e=t.createVertexArray(),n=t.createBuffer();return t.bindVertexArray(e),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{vao:e,draw(){t.bindVertexArray(e),t.drawArrays(t.TRIANGLE_STRIP,0,4)},dispose(){t.deleteBuffer(n),t.deleteVertexArray(e)}}}function Mi(t){let e=t.createVertexArray(),n=t.createBuffer();return t.bindVertexArray(e),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{vao:e,drawInstanced(a){t.bindVertexArray(e),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,a)},dispose(){t.deleteBuffer(n),t.deleteVertexArray(e)}}}var Dn=`#version 300 es
precision highp float;
precision highp int;
`,se=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,xt=`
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
`,at=`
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
`,Si=`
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
`,Ce=`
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
`;var Ti=`
vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
`;var Fi=`${se}
${xt}
${at}
${Si}
${Ce}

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
`,Ri=`#version 300 es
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

${xt}
${at}
${Ce}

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
`,ki=`${se}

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
`;function Ho(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function On(t,e,n=new Float32Array(16)){for(let a=0;a<4;a++){let i=e[a*4],r=e[a*4+1],o=e[a*4+2],s=e[a*4+3];n[a*4]=t[0]*i+t[4]*r+t[8]*o+t[12]*s,n[a*4+1]=t[1]*i+t[5]*r+t[9]*o+t[13]*s,n[a*4+2]=t[2]*i+t[6]*r+t[10]*o+t[14]*s,n[a*4+3]=t[3]*i+t[7]*r+t[11]*o+t[15]*s}return n}function zn(t,e,n,a,i=new Float32Array(16)){let r=1/Math.tan(t/2),o=1/(n-a);return i.fill(0),i[0]=r/e,i[5]=r,i[10]=(a+n)*o,i[11]=-1,i[14]=2*a*n*o,i}function Un(t,e,n,a=new Float32Array(16)){let i=t[0]-e[0],r=t[1]-e[1],o=t[2]-e[2],s=Math.hypot(i,r,o)||1;i/=s,r/=s,o/=s;let c=n[1]*o-n[2]*r,l=n[2]*i-n[0]*o,u=n[0]*r-n[1]*i;s=Math.hypot(c,l,u)||1,c/=s,l/=s,u/=s;let f=r*u-o*l,m=o*c-i*u,p=i*l-r*c;return a[0]=c,a[1]=f,a[2]=i,a[3]=0,a[4]=l,a[5]=m,a[6]=r,a[7]=0,a[8]=u,a[9]=p,a[10]=o,a[11]=0,a[12]=-(c*t[0]+l*t[1]+u*t[2]),a[13]=-(f*t[0]+m*t[1]+p*t[2]),a[14]=-(i*t[0]+r*t[1]+o*t[2]),a[15]=1,a}function Ci(t,e=new Float32Array(16)){let n=Math.cos(t),a=Math.sin(t);return e.set(Ho()),e[0]=n,e[2]=-a,e[8]=a,e[10]=n,e}function Te(t){let e=t>>>0;return function(){e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function Et(t,e){return Number.isFinite(Number(t))?Number(t):e}var Fe=class{constructor(){this.kickPos=0,this.kickVel=0,this.flowPhase=0}update(e,n,a,i,r=1){let o=a.effects?.[i]||{},s=Et(o.kick,1),c=Et(o.mid,1),l=a.kick||{};r>0&&n?.kickTrigger&&(this.kickVel+=Et(n.kickStrength,1)*Et(l.depth,.7)*s*6*r);let u=Et(l.spring,18),f=Et(l.damping,4.5);this.kickVel+=(-u*this.kickPos-f*this.kickVel)*e,this.kickPos+=this.kickVel*e,this.kickPos=Math.max(-1.2,Math.min(1.2,this.kickPos));let m=Et(n?.midFlow,0)*c*r;return this.flowPhase+=e*(.18+m*Et(a.midFlow?.waveSpeed,.8)*1.6),this}};var Ca=Math.PI*2,Pa={density:{type:"number",default:.9,min:.1,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.62,min:0,max:2,label:"Amplitud",group:"Movimiento"},complexity:{type:"number",default:.62,min:0,max:1,label:"Complejidad",group:"Forma"},turbulence:{type:"number",default:.55,min:0,max:1.5,label:"Turbulencia",group:"Movimiento"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.68,min:.2,max:4,label:"Glow",group:"Apariencia"},particleSize:{type:"number",default:1,min:.4,max:3,label:"Tama\xF1o",group:"Forma"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.98,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Dl=Object.freeze(["membrane","torus","ribbon","smoke","swarm","vortex"]),qo=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function $o(t,e,n=1){let a=e*e,i=new Float32Array(a*4),r=new Float32Array(a*4),o=new Float32Array(a*4),s=Te(n|0||1),c=t|0;for(let l=0;l<e;l++)for(let u=0;u<e;u++){let f=(l*e+u)*4,m=(u+.5+l*.61803398875)%e/e,p=(l+.5)/e*2-1,d=m*Ca,y=s(),v=s(),g=s(),x,h,b;if(c===1){let w=p*Math.PI,A=1.05+.1*Math.sin(d*3),S=.42,R=A+S*Math.cos(w+Math.sin(d*2)*.18);x=Math.cos(d)*R,h=S*Math.sin(w)+.08*Math.sin(d*4),b=Math.sin(d)*R}else if(c===2){let w=p*1.25,A=d+w,S=1.22+.16*Math.cos(p*Math.PI*2.2);x=Math.cos(A)*S,h=p*1.65+.16*Math.sin(d*2+p*2.4),b=Math.sin(A)*S}else if(c===3){let A=1.08+(Math.sin(d*3+p*5)*.24+Math.sin(d*7-p*2.2)*.12)+.2*Math.cos(p*Math.PI*1.4);x=Math.cos(d)*A+.16*Math.sin(p*8+d*2),h=p*1.75+.22*Math.sin(d*4+p*3),b=Math.sin(d)*A+.12*Math.cos(p*7-d*1.6)}else if(c===4){let w=Math.floor(m*3),A=d*3+p*.9+w*2.1,S=.92+.34*Math.cos(p*Math.PI*2)+w*.1;x=Math.cos(A)*S+.24*Math.sin(w*2.1+p*3),h=p*1.35+.34*Math.sin(m*Ca*5+w)+(w-1)*.35,b=Math.sin(A)*S+.24*Math.cos(w*1.7-p*2.4)}else if(c===5){let A=Math.floor(m*9),S=m*9-A,R=p*.5+.5,P=A*(Ca/9)+R*6.4+(S-.5)*.26,D=.22+R*1.32+(S-.5)*.08+Math.sin(R*12+A)*.025;x=Math.cos(P)*D,h=p*.045+Math.sin(P*2)*.018,b=Math.sin(P)*D}else{let w=Math.sin(d*3+p*2.2)*.2+Math.sin(d*5-p*1.7)*.07,A=1.28+.3*Math.cos(p*Math.PI*.92)+w;x=Math.cos(d)*A+.1*Math.sin(d*4+p*3),h=p*1.95+.2*Math.sin(d*2+p*3.4),b=Math.sin(d)*A}i[f]=x,i[f+1]=h,i[f+2]=b,i[f+3]=(m+p*.08+1)%1;let M=.035;o[f]=x+(s()-.5)*M,o[f+1]=h+(s()-.5)*M,o[f+2]=b+(s()-.5)*M,o[f+3]=s()*.7,r[f]=(y-.5)*.08,r[f+1]=(v-.5)*.08,r[f+2]=(g-.5)*.08,r[f+3]=y}return{home:i,pos:o,vel:r}}var mn=class extends Ee{constructor(e,n={}){if(super(n),this.renderer=e,this.particleSize=e.quality.particleSize,this.particleCount=this.particleSize*this.particleSize,this.gl=e.gl,this.sceneFormat=be(this.gl,"rgba16f")?"rgba16f":"rgba8",this.simFormat=be(this.gl,"rgba32f")?"rgba32f":be(this.gl,"rgba16f")?"rgba16f":null,this.programs=[],this.state=null,this.homeTexture=null,this.sceneTarget=null,this.sprite=null,this.fullscreen=null,this.viewProj=new Float32Array(16),this.eye=[0,0,4.8],this.lightPos=[2.2,1.8,2.4],this.lastAudio=null,this.motion=new Fe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickImpulse:0},!this.simFormat)throw new Error("WebGL 2 sin soporte de render a texturas float (se requiere EXT_color_buffer_float)");this._initialize()}_initialize(){let e=this.gl;this.updateProgram=new te(e,`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,Fi,"fluid:update"),this.renderProgram=new te(e,Ri,ki,"fluid:render"),this.programs.push(this.updateProgram,this.renderProgram),this.sprite=Mi(e),this.fullscreen=yt(e),this.sceneTarget=new ie(e,{width:this.renderer.width,height:this.renderer.height,format:this.sceneFormat,filter:"linear"}),this._createHomeAndState()}_createHomeAndState(){let e=this.gl,n=this.particleSize,a=$o(this.params.variant|0,n,this.params.seed|0||1);this.homeTexture=this._createTexture(n,a.home);let i=this._createTexture(n,a.pos),r=this._createTexture(n,a.vel),o=this._createTexture(n,null),s=this._createTexture(n,null),c=e.createFramebuffer();this.state={fbo:c,posA:i,velA:r,posB:o,velB:s,read:"a"},e.bindFramebuffer(e.FRAMEBUFFER,c),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),e.bindFramebuffer(e.FRAMEBUFFER,null)}_createTexture(e,n){let a=this.gl,i=a.createTexture(),r=a.FLOAT;return a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(a.TEXTURE_2D,0,this.simFormat==="rgba32f"?a.RGBA32F:a.RGBA16F,e,e,0,a.RGBA,r,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null),i}initialize(){}setParameters(e){let n=super.setParameters(e);return(n.includes("seed")||n.includes("variant"))&&this.state&&this._rebuildState(),n}_rebuildState(){this._destroyState(),this._createHomeAndState()}_destroyState(){let e=this.gl;this.state&&(e.deleteTexture(this.state.posA),e.deleteTexture(this.state.posB),e.deleteTexture(this.state.velA),e.deleteTexture(this.state.velB),e.deleteFramebuffer(this.state.fbo),this.state=null),this.homeTexture&&(e.deleteTexture(this.homeTexture),this.homeTexture=null)}update(e,n=qo){super.update(e,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,r=J(),o=r.effects?.fluidFields||{},s=this.motion.update(e,n,r,"fluidFields",i),c=(n.bassBody||0)*i*Number(o.body??1),l=(n.midFlow||0)*i*Number(o.mid??1),u=(n.highShimmer||0)*i*Number(o.high??1),f=(n.rms||0)*i,m=s.kickPos*Number(o.kick??1),p=n.kickTrigger?(n.kickStrength||1)*Number(o.kick??1):0;this.signals={body:c,mid:l,high:u,rms:f,kickPos:m,kickImpulse:p},this._stepSimulation(Math.min(.033,Math.max(0,e)),n);let d=this.time,y=this.renderer.pointer||{x:0,y:0},v=m*Number(r.kick?.cameraDolly??.03)*8,g=c*Number(r.bassBody?.scale??.05)*2;if((a.variant|0)===5){let M=3.2-v*.6-g*.3,w=d*.22+y.x*.3;this.eye=[Math.sin(w)*M*.2,3.4+Math.sin(d*.07)*.18+y.y*.4,Math.cos(w)*M*.2]}else{let M=4.9-v-g+Math.sin(d*.09)*.35,w=d*.11+s.flowPhase*.12+y.x*.22;this.eye=[Math.sin(w)*M,Math.sin(d*.07)*1.15+y.y*.9+m*.3,Math.cos(w)*M]}let x=(a.variant|0)===5?[0,0,-1]:[0,1,0],h=Un(this.eye,[0,0,0],x),b=zn(55*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,40);On(b,h,this.viewProj),this.lightPos=[Math.sin(d*.23)*2.6,1.7+Math.cos(d*.17)*.9,Math.cos(d*.23)*2.8]}_stepSimulation(e,n){let a=this.gl,i=this.state,r=this.params,o=this.signals,s=i.read==="a"?i.posA:i.posB,c=i.read==="a"?i.velA:i.velB,l=i.read==="a"?i.posB:i.posA,u=i.read==="a"?i.velB:i.velA;a.bindFramebuffer(a.FRAMEBUFFER,i.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,l,0),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT1,a.TEXTURE_2D,u,0),a.viewport(0,0,this.particleSize,this.particleSize),a.disable(a.BLEND),a.disable(a.DEPTH_TEST);let f=(r.variant|0)===5;this.updateProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uTime",this.time).set("uDt",e).set("uSpeed",r.speed*(f?.55:1)).set("uAmplitude",r.amplitude*(f?.22:1)).set("uComplexity",r.complexity).set("uTurbulence",r.turbulence*(f?.18:1)).set("uVortex",f?1:0).set("uAudioBass",o.body).set("uAudioMid",o.mid).set("uAudioHigh",o.high).set("uAudioRms",o.rms).set("uKick",o.kickPos).set("uKickImpulse",o.kickImpulse).set("uAudioAmount",1),this._bindTexture(s,0),this._bindTexture(c,1),this._bindTexture(this.homeTexture,2),this.fullscreen.draw(),a.bindFramebuffer(a.FRAMEBUFFER,null),i.read=i.read==="a"?"b":"a"}_bindTexture(e,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,e)}render(e){let n=this.gl,a=this.params,i=this.state,r=this.signals,o=i.read==="a"?i.posA:i.posB,s=i.read==="a"?i.velA:i.velB;this.sceneTarget.bind(),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ONE),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE);let c=Math.max(1,Math.floor(this.particleCount*a.density)),l=[this.sceneTarget.width,this.sceneTarget.height];this.renderProgram.use().set("uPos",0).set("uVel",1).set("uHome",2).set("uViewProj",this.viewProj).set("uResolution",l).set("uTime",this.time).set("uPointSize",a.particleSize*((a.variant|0)===5?.5:1.95)).set("uOpacity",(a.variant|0)===5?.6:.62).set("uGlow",a.glow*((a.variant|0)===5?1.4:1)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uStretch",e.quality.trailLength*((a.variant|0)===5?.25:1)).set("uLightPos",this.lightPos).set("uLightPower",1.35+r.rms*.8).set("uAudioHigh",r.high).set("uAudioRms",r.rms).set("uKick",r.kickPos).set("uVortex",(a.variant|0)===5?1:0).set("uAudioAmount",1),this._bindTexture(o,0),this._bindTexture(s,1),this._bindTexture(this.homeTexture,2),this.sprite.drawInstanced(c),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null)}setAudioFeatures(e){this.lastAudio=e}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.3,bloomKnee:.26,exposure:e.exposure,vignette:.55,grain:.028,aberration:.014,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){for(let e of this.programs)e.dispose();this.programs=[],this.sprite&&this.sprite.dispose(),this.fullscreen&&this.fullscreen.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this._destroyState(),this.sprite=null,this.fullscreen=null,this.sceneTarget=null}};Se(mn,"schema",Pa);var Vn=class{constructor(e,n){this.gl=e,this.vao=e.createVertexArray(),this.buffers=[],this.vertexCount=n.positions.length/3,this.indexCount=n.indices.length,e.bindVertexArray(this.vao),this.positionBuffer=this._buffer(e.ARRAY_BUFFER,n.positions,3),this.normalBuffer=this._buffer(e.ARRAY_BUFFER,n.normals,3,1),this.uvBuffer=this._buffer(e.ARRAY_BUFFER,n.uvs,2,2),this.indexBuffer=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n.indices,e.STATIC_DRAW),this.buffers.push(this.indexBuffer),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)}_buffer(e,n,a,i=0){let r=this.gl,o=r.createBuffer();return r.bindBuffer(e,o),r.bufferData(e,n,r.STATIC_DRAW),r.enableVertexAttribArray(i),r.vertexAttribPointer(i,a,r.FLOAT,!1,0,0),this.buffers.push(o),o}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawElements(e.TRIANGLES,this.indexCount,e.UNSIGNED_INT,0),e.bindVertexArray(null)}dispose(){let e=this.gl;for(let n of this.buffers)e.deleteBuffer(n);this.buffers=[],e.deleteVertexArray(this.vao),this.vao=null}};var Pi=`#version 300 es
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

${at}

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
`,Li=`${se}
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

${at}
${Ce}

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
`;var Ye=Math.PI*2;function La(t,e,n){let a=Math.max(24,t.segmentsU??240),i=Math.max(8,t.segmentsV??56),r=t.twist??0,o=t.seed??1,c=Te(o)()*Ye,l=a*i,u=new Float32Array(l*3),f=new Float32Array(l*3),m=new Float32Array(l*2),p=new Uint32Array(a*i*6),d=.001,y=[0,1,0];for(let g=0;g<i;g++){let x=g/i,h=x*Ye;for(let b=0;b<a;b++){let M=b/a,w=(g*a+b)*3,A=(g*a+b)*2,S=e(M),R=e(M+d),P=R[0]-S[0],D=R[1]-S[1],z=R[2]-S[2],j=Math.hypot(P,D,z)||1;P/=j,D/=j,z/=j;let H=D*y[2]-z*y[1],N=z*y[0]-P*y[2],_=P*y[1]-D*y[0],L=Math.hypot(H,N,_);L<1e-4&&(H=D*0-z*1,N=z*1-P*0,_=P*0-D*1,L=Math.hypot(H,N,_)||1),H/=L,N/=L,_/=L;let V=D*_-z*N,Y=z*H-P*_,re=P*N-D*H,oe=h+r*M*Ye,ne=Math.cos(oe),ee=Math.sin(oe),me=n(M,h,c),de=H*ne+V*ee,fe=N*ne+Y*ee,rt=_*ne+re*ee;u[w]=S[0]+de*me,u[w+1]=S[1]+fe*me,u[w+2]=S[2]+rt*me,f[w]=de,f[w+1]=fe,f[w+2]=rt,m[A]=M,m[A+1]=x}}let v=0;for(let g=0;g<i;g++){let x=(g+1)%i;for(let h=0;h<a;h++){let b=(h+1)%a,M=g*a+h,w=g*a+b,A=x*a+h,S=x*a+b;p[v++]=M,p[v++]=A,p[v++]=w,p[v++]=w,p[v++]=A,p[v++]=S}}return{positions:u,normals:f,uvs:m,indices:p}}function jo(t){let e=Math.max(24,t.segmentsU??240),n=Math.max(12,t.segmentsV??56),a=t.scale??.95,i=t.seed??1,r=Te(i)()*Ye,o=e*n,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o*2),u=new Uint32Array(e*(n-1)*6);for(let m=0;m<n;m++){let p=m/(n-1),d=p*Math.PI,y=Math.sin(d),v=Math.cos(d);for(let g=0;g<e;g++){let x=g/e,h=x*Ye,b=1+.16*Math.sin(h*3+r)*Math.sin(d*2)+.1*Math.sin(h*5-d*3+r*.7)+.06*Math.sin(h*8+d*4),M=a*.9*b,w=(m*e+g)*3,A=(m*e+g)*2,S=y*Math.cos(h),R=v,P=y*Math.sin(h);s[w]=S*M,s[w+1]=R*M,s[w+2]=P*M,c[w]=S,c[w+1]=R,c[w+2]=P,l[A]=x,l[A+1]=p}}let f=0;for(let m=0;m<n-1;m++)for(let p=0;p<e;p++){let d=(p+1)%e,y=m*e+p,v=m*e+d,g=(m+1)*e+p,x=(m+1)*e+d;u[f++]=y,u[f++]=g,u[f++]=v,u[f++]=v,u[f++]=g,u[f++]=x}return{positions:s,normals:c,uvs:l,indices:u}}function _i(t={}){let e=t.variant|0,n=t.scale??.95,a=t.tube??.24;return e===1?jo(t):e===2?La(t,i=>{let r=i*Ye;return[(Math.sin(2*r)+.8*Math.sin(5*r))*n*.72,(Math.cos(3*r)+.5*Math.cos(7*r))*n*.72,Math.sin(4*r)*n*.9]},(i,r,o)=>{let s=i*Ye;return a*1.15*(1+.3*Math.sin(s*9+o)+.18*Math.sin(s*17-r*3))}):e===3?La(t,i=>{let r=i*Ye;return[Math.sin(r)*n*1.1,(Math.cos(r)*.45+.25*Math.sin(4*r))*n,Math.cos(2*r)*n*.9]},(i,r,o)=>{let s=i*Ye,c=.5+.5*Math.sin(s*24+o);return a*(.72+.42*c+.12*Math.sin(r*4+o))}):La(t,i=>{let r=i*Ye;return[(Math.sin(r)+2*Math.sin(2*r))*n,(Math.cos(r)-2*Math.cos(2*r))*n,-Math.sin(3*r)*n]},(i,r,o)=>{let s=i*Ye;return a*(1+.22*Math.sin(s*3+r*2+o)+.1*Math.sin(s*5-r*3+o*.7))})}var _a={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},amplitude:{type:"number",default:.26,min:0,max:.9,label:"Deformaci\xF3n",group:"Forma"},frequency:{type:"number",default:1.35,min:.3,max:4,label:"Frecuencia",group:"Forma"},twist:{type:"number",default:0,min:0,max:1,label:"Torsi\xF3n",group:"Forma"},hue:{type:"number",default:.53,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.95,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},opacity:{type:"number",default:.85,min:.05,max:1,label:"Opacidad",group:"Apariencia"},bloom:{type:"number",default:.85,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:3,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Gn=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0,bassBody:0,midFlow:0,highShimmer:0,kick:0,kickTrigger:!1,kickStrength:0}),Ii={lite:{u:170,v:42},high:{u:260,v:60},ultra:{u:360,v:84}},dn=class extends Ee{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl,this.sceneFormat=be(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new ie(this.gl,{width:e.width,height:e.height,format:this.sceneFormat}),this.program=new te(this.gl,Pi,Li,"organic:render"),this.mesh=null,this.model=new Float32Array(16),this.viewProj=new Float32Array(16),this.eye=[0,1.5,7],this.lastAudio=Gn,this.motion=new Fe,this._buildMesh()}_buildMesh(){let e=Ii[this.renderer.quality.name]||Ii.high,n=_i({segmentsU:e.u,segmentsV:e.v,tube:.26,scale:.95,twist:this.params.twist,seed:this.params.seed|0,variant:this.params.variant|0});this.mesh&&this.mesh.dispose(),this.mesh=new Vn(this.gl,n),this.vertexCount=this.mesh.vertexCount,this.triangleCount=this.mesh.indexCount/3}setParameters(e){let n=super.setParameters(e);return this.mesh&&(n.includes("seed")||n.includes("twist")||n.includes("variant"))&&this._buildMesh(),n}setAudioFeatures(e){this.lastAudio=e||Gn}update(e,n=Gn){super.update(e,n),this.lastAudio=n;let a=this.params,i=this.time,r=J(),o=a.audio>0&&n.enabled?a.audio:0,s=r.effects?.organicStructures||{},c=(n.bassBody||0)*o*Number(s.body??1),l=this.motion.update(e,n,r,"organicStructures",o),u=l.kickPos*Number(s.kick??1),f=this.renderer.pointer||{x:0,y:0},m=u*Number(r.kick?.cameraDolly??.03)*8,p=c*Number(r.bassBody?.scale??.05)*2,d=7.1+Math.sin(i*.085)*.45-m-p,y=i*.09*a.speed+l.flowPhase*.12+f.x*.2;this.eye=[Math.sin(y)*d,1.35+Math.sin(i*.07)*1.1-f.y*.8,Math.cos(y)*d];let v=Un(this.eye,[0,0,0],[0,1,0]),g=zn(52*Math.PI/180,this.renderer.width/Math.max(1,this.renderer.height),.1,60);On(g,v,this.viewProj);let x=i*.055*a.speed+l.flowPhase*.1+(a.seed|0)*.01;Ci(x,this.model)}render(){let e=this.gl,n=this.params,a=this.lastAudio||Gn,i=n.audio>0&&a.enabled?n.audio:0,r=J(),o=r.effects?.organicStructures||{},s=this.motion,c=(a.bassBody||0)*i*Number(o.body??1),l=(a.midFlow||0)*i*Number(o.mid??1),u=s.kickPos*Number(o.kick??1);this.sceneTarget.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.SRC_ALPHA,e.ONE),this.program.use().set("uViewProj",this.viewProj).set("uModel",this.model).set("uTime",this.time).set("uAmplitude",n.amplitude).set("uFrequency",n.frequency).set("uSeed",(n.seed|0)%997).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uOpacity",n.opacity).set("uCamPos",this.eye).set("uKick",u*i).set("uBody",c).set("uMidFlow",l).set("uHighShimmer",(a.highShimmer||0)*i*Number(o.high??1)*Number(r.highShimmer?.porosity??1)).set("uFlowPhase",s.flowPhase).set("uWaveAmp",Number(r.midFlow?.waveAmp??.12)).set("uTwist",Number(r.midFlow?.twist??.22)*Math.sin(s.flowPhase*.35)).set("uMicroDisplace",Number(r.highShimmer?.microDisplace??.012)).set("uScale",1+u*i*.12+c*Number(r.bassBody?.scale??.05)),this.mesh.draw(),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.3,bloomKnee:.24,exposure:e.exposure,vignette:.5,grain:.022,aberration:.012,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.mesh&&this.mesh.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.mesh=null,this.sceneTarget=null}};Se(dn,"schema",_a);var Xe=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Bi=`${se}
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
`,Ni=`${se}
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
`,Di=`${se}
${xt}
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
`,Oi=`${se}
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
`,zi=`${se}
in vec2 vUv;
uniform sampler2D uSource;
out vec4 outColor;
void main() {
  outColor = texture(uSource, vUv);
}
`,Ui=`${se}
${xt}
${Ti}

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
`;var Vi=Xe,Gi=`${se}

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

${Ce}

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
`;var Na={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},power:{type:"number",default:7.6,min:3,max:12,label:"Potencia",group:"Forma"},warp:{type:"number",default:.35,min:0,max:1.5,label:"Warp",group:"Forma"},detail:{type:"number",default:.55,min:0,max:1,label:"Detalle",group:"Forma"},hue:{type:"number",default:.58,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.85,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.95,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.58,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.88,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:3,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:5,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Ia=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0});function Ba(t){let e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]}function Hi(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}var fn=class extends Ee{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl,this.sceneFormat=be(this.gl,"rgba16f")?"rgba16f":"rgba8",this.sceneTarget=new ie(this.gl,{width:e.width,height:e.height,format:this.sceneFormat}),this.quad=yt(this.gl),this.program=new te(this.gl,Vi,Gi,"math:raymarch"),this.lastAudio=Ia,this.motion=new Fe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this.camera={pos:[0,0,3.4],right:[1,0,0],up:[0,1,0],forward:[0,0,-1]}}setAudioFeatures(e){this.lastAudio=e||Ia}update(e,n=Ia){super.update(e,n),this.lastAudio=n;let a=this.params,i=this.time,r=this.renderer.pointer||{x:0,y:0},o=a.audio>0&&n.enabled?a.audio:0,s=J(),c=s.effects?.mathematicalForms||{},l=this.motion.update(e,n,s,"mathematicalForms",o),u=(n.bassBody||0)*o*Number(c.body??1),f=(n.midFlow||0)*o*Number(c.mid??1),m=(n.highShimmer||0)*o*Number(c.high??1),p=(n.rms||0)*o,d=l.kickPos*Number(c.kick??1);this.signals={body:u,mid:f,high:m,rms:p,kickPos:d,kickFlash:n.kickFlash||0};let v=3.35-d*Number(s.kick?.cameraDolly??.03)*8-u*.5+Math.sin(i*.1)*.16,g=i*.12*a.speed+l.flowPhase*.16+r.x*.25+(a.seed|0)*.013,x=Math.sin(i*.09)*1.6+r.y*.9+f*.4,h=[Math.cos(g)*v,x,Math.sin(g)*v],b=Ba([-h[0],-h[1]*.55,-h[2]]),M=Ba(Hi(b,[0,1,0])),w=Ba(Hi(M,b)),A=f*.42+(n.kickFlash||0)*.12,S=Math.cos(A),R=Math.sin(A),P=[M[0]*S+w[0]*R,M[1]*S+w[1]*R,M[2]*S+w[2]*R],D=[w[0]*S-M[0]*R,w[1]*S-M[1]*R,w[2]*S-M[2]*R];this.camera={pos:h,right:P,up:D,forward:b}}getDetail(){let n=this.renderer.quality.name==="lite"?-16:0,a=Math.round(56+this.params.detail*64)+n,i=4+Math.round(this.params.detail*2);return{steps:Math.max(32,Math.min(120,a)),iterations:Math.max(3,Math.min(6,i))}}render(){let e=this.gl,n=this.params,a=this.signals,i=this.getDetail();this.sceneTarget.bind(),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let r=this.camera;this.program.use().set("uResolution",[this.sceneTarget.width,this.sceneTarget.height]).set("uTime",this.time).set("uSpeed",n.speed).set("uPower",n.power).set("uWarp",n.warp).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3*.01).set("uVariant",n.variant|0).set("uSteps",i.steps).set("uIterations",i.iterations).set("uCamPos",r.pos).set("uCamRight",r.right).set("uCamUp",r.up).set("uCamForward",r.forward).set("uTanHalfFov",Math.tan(48*Math.PI/360)).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.42,bloomKnee:.25,exposure:e.exposure,vignette:.55,grain:.02,aberration:.016,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose(),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.quad=null,this.sceneTarget=null}};Se(fn,"schema",Na);var qi=Xe,$i=`${se}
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

${xt}
${at}
${Ce}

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
`;var Oa={speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},decay:{type:"number",default:.93,min:.7,max:.998,label:"Persistencia",group:"Forma"},zoom:{type:"number",default:.55,min:0,max:1,label:"Zoom",group:"Forma"},rotation:{type:"number",default:.45,min:-1,max:1,label:"Rotaci\xF3n",group:"Forma"},warp:{type:"number",default:.55,min:0,max:1.5,label:"Distorsi\xF3n",group:"Forma"},density:{type:"number",default:.3,min:.05,max:1.5,label:"Densidad",group:"Forma"},hue:{type:"number",default:.62,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.9,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:.85,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.7,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:.95,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:0,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:9,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Da=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),hn=class extends Ee{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=be(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.targets=[new ie(this.gl,{width:e.width,height:e.height,format:a}),new ie(this.gl,{width:e.width,height:e.height,format:a})],this.index=0,this.quad=yt(this.gl),this.program=new te(this.gl,qi,$i,"temporal:feedback"),this.lastAudio=Da,this.motion=new Fe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0,kickFlash:0},this._clearTargets()}_clearTargets(){let e=this.gl;for(let n of this.targets)n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null)}setAudioFeatures(e){this.lastAudio=e||Da}update(e,n=Da){super.update(e,n),this.lastAudio=n,this.dt=e;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,r=J(),o=r.effects?.temporalVeil||{},s=this.motion.update(e,n,r,"temporalVeil",i);this.signals={body:(n.bassBody||0)*i*Number(o.body??1),mid:(n.midFlow||0)*i*Number(o.mid??1),high:(n.highShimmer||0)*i*Number(o.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(o.kick??1),kickFlash:(n.kickFlash||0)*Number(o.kick??1)}}render(){let e=this.gl,n=this.params,a=this.signals,i=this.targets[this.index],r=this.targets[1-this.index];r.bind(),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this.program.use().set("uPrev",0).set("uResolution",[r.width,r.height]).set("uTime",this.time).set("uDt",Math.min(.05,this.dt||1/60)).set("uDecay",n.decay).set("uZoom",n.zoom*n.speed*(1+a.body*.7+a.kickPos*.5)).set("uRotation",n.rotation*n.speed*(1+a.mid*.7+a.kickFlash*.2)).set("uWarp",n.warp).set("uDensity",n.density*(1+a.body*.4+a.kickPos*.3)).set("uHue",n.hue).set("uSaturation",n.saturation).set("uGlow",n.glow).set("uSeed",(n.seed|0)%1e3).set("uVariant",n.variant|0).set("uAudioBass",a.body).set("uAudioMid",a.mid).set("uAudioHigh",a.high).set("uAudioRms",a.rms).set("uKick",a.kickPos).set("uAudioAmount",1),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i.texture),this.quad.draw(),e.bindFramebuffer(e.FRAMEBUFFER,null),this.index=1-this.index}getSceneTarget(){return this.targets[this.index]}getPostParams(){let e=this.params,n=(e.variant|0)===4;return{bloomStrength:e.bloom,bloomThreshold:n?.72:.34,bloomKnee:n?.18:.24,exposure:e.exposure,vignette:n?.5:.62,grain:n?.055:.018,aberration:n?.02:.008,time:this.time}}onResize(e,n){for(let a of this.targets)a.resize(e,n);this._clearTargets()}dispose(){this.program&&this.program.dispose(),this.quad&&this.quad.dispose();for(let e of this.targets)e.dispose();this.program=null,this.quad=null,this.targets=[]}};Se(hn,"schema",Oa);var ji=`${Dn}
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
`,Wi=`${se}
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

${Ce}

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
`;var Ki=Object.freeze(["flower","geometry","mandala"]),it=Math.PI*2;function Yi(t){return Math.max(36,Math.min(220,Math.round(t*240)))}function Wo(){let t=[],e=[];return{line(n,a,i,r,o=.5){t.push(n,a,i,r),e.push(o)},circle(n,a,i,r=.5,o=Yi(i)){let s=Math.max(3,o|0);for(let c=0;c<s;c++){let l=c/s*it,u=(c+1)/s*it;this.line(n+Math.cos(l)*i,a+Math.sin(l)*i,n+Math.cos(u)*i,a+Math.sin(u)*i,r)}},polygon(n,a,i,r,o,s=.5){let c=Math.max(3,r|0),l=[];for(let u=0;u<c;u++){let f=u/c*it+o;l.push([n+Math.cos(f)*i,a+Math.sin(f)*i])}for(let u=0;u<l.length;u++){let f=l[u],m=l[(u+1)%l.length];this.line(f[0],f[1],m[0],m[1],s)}return l},result(){let n=e.length,a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=n<=1?0:i/(n-1);return{positions:new Float32Array(t),params:new Float32Array(e),orders:a,count:t.length/2,lineCount:n}}}}function Ko(t,{layers:e,points:n,radius:a,phase:i}){t.circle(0,0,a,.12,192);for(let r=0;r<e;r++){let o=a*(.3+r*.16),s=i*.12+r*.11;for(let c=0;c<n;c++){let l=s+c/n*it;t.circle(Math.cos(l)*o,Math.sin(l)*o,o,.24+r*.035,Yi(o))}}for(let r=0;r<n;r++){let o=i+r/n*it;t.line(0,0,Math.cos(o)*a,Math.sin(o)*a,.72)}for(let r=0;r<n;r++){let o=i+r/n*it;t.circle(Math.cos(o)*a,Math.sin(o)*a,a*.075,.82,36)}}function Yo(t,{layers:e,points:n,radius:a,phase:i}){let r=Math.max(3,n),o=Math.max(3,Math.min(6,e+1)),s=[];for(let u=0;u<o;u++){let f=a*(.16+u/(o-1)*.84),m=i+u*(it/r)*.18;s.push(t.polygon(0,0,f,r,m,.15+u*.03))}s.forEach((u,f)=>{for(let m=0;m<u.length;m++)for(let p=m+1;p<u.length;p++)(f===s.length-1||(p-m)%2===1)&&t.line(u[m][0],u[m][1],u[p][0],u[p][1],.48+f*.045)});for(let u=1;u<s.length;u++){let f=s[u-1],m=s[u];for(let p=0;p<f.length;p++){let d=f[p];for(let y of[-1,0,1]){let v=m[(p+y+m.length)%m.length];t.line(d[0],d[1],v[0],v[1],.58+u*.04)}}}let c=s[s.length-1]||[],l=Math.max(2,Math.floor(r/2));for(let u=0;u<c.length;u++){let f=c[u],m=c[(u+l)%c.length];t.line(0,0,f[0],f[1],.7),t.line(f[0],f[1],m[0],m[1],.62)}t.circle(0,0,a*1.015,.1,192)}function Xo(t,{layers:e,points:n,radius:a,phase:i}){let r=Math.max(4,n),o=[];for(let c=0;c<e;c++){let l=a*(.24+c*.17),u=i+c*(it/r)*.34;o.push(t.polygon(0,0,l,r,u,.14+c*.03))}for(let c=1;c<o.length;c++){let l=o[c-1],u=o[c],f=Math.min(l.length,u.length);for(let m=0;m<f;m++)t.line(l[m][0],l[m][1],u[m][0],u[m][1],.52+c*.04)}let s=o[o.length-1]||[];for(let c=0;c<s.length;c++)t.line(0,0,s[c][0],s[c][1],.68);for(let c=0;c<s.length;c++){let l=i+c/r*it+(r%2?0:Math.PI/r);t.circle(Math.cos(l)*a,Math.sin(l)*a,a*.09,.82,40)}t.circle(0,0,a,.1,160)}function Xi(t={}){let e=Math.max(0,Math.min(Ki.length-1,t.pattern|0)),n=Math.max(1,Math.min(6,t.layers|0||3)),a=Math.max(4,Math.min(32,t.points|0||12)),i=Math.max(.2,Number(t.radius)||1),o=((t.seed|0||1)>>>0)%1e3/1e3*it,s=Wo();return e===0?Ko(s,{layers:n,points:a,radius:i,phase:o}):e===1?Yo(s,{layers:n,points:a,radius:i,phase:o}):Xo(s,{layers:n,points:a,radius:i,phase:o}),s.result()}var za={pattern:{type:"int",default:1,min:0,max:2,label:"Patr\xF3n (flor \xB7 ret\xEDcula \xB7 m\xE1ndala)",group:"Forma"},layers:{type:"int",default:4,min:1,max:6,label:"Capas",group:"Forma"},points:{type:"int",default:6,min:4,max:32,label:"Puntos",group:"Forma"},density:{type:"number",default:.92,min:.2,max:1,label:"Densidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},complexity:{type:"number",default:.55,min:0,max:1,label:"Complejidad",group:"Movimiento"},lineWidth:{type:"number",default:1.45,min:.4,max:3,label:"Grosor",group:"Apariencia"},hue:{type:"number",default:.56,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.55,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.25,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.92,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:5,min:0,max:5,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}};var Qo=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),pn=class extends Ee{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=be(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new ie(this.gl,{width:e.width,height:e.height,format:a}),this.program=new te(this.gl,ji,Wi,"lineLattice:render"),this.motion=new Fe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0},this.rotation=0,this.layerTwist=0,this.reveal=0,this.lineCount=0,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this._buildGeometry(),this.ready=!0}_buildGeometry(){let e=this.gl,n=this.params,a=Xi({pattern:n.pattern,layers:n.layers,points:n.points,seed:n.seed});this.lineCount=a.lineCount;let i=new Float32Array(a.lineCount*6);for(let o=0;o<a.lineCount;o++){let s=o*6;i[s]=a.positions[o*4],i[s+1]=a.positions[o*4+1],i[s+2]=a.positions[o*4+2],i[s+3]=a.positions[o*4+3],i[s+4]=a.params[o],i[s+5]=a.orders[o]}this.vao||(this.vao=e.createVertexArray()),e.bindVertexArray(this.vao),this.cornerBuffer||(this.cornerBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.vertexAttribDivisor(0,0),this.instanceBuffer||(this.instanceBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuffer),e.bufferData(e.ARRAY_BUFFER,i,e.DYNAMIC_DRAW);let r=24;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,r,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,r,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,r,16),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,1,e.FLOAT,!1,r,20),e.vertexAttribDivisor(4,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}setParameters(e){let n=super.setParameters(e);return this.ready&&(n.includes("pattern")||n.includes("layers")||n.includes("points")||n.includes("seed"))&&this._buildGeometry(),n}setAudioFeatures(e){this.lastAudio=e}update(e,n=Qo){super.update(e,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,r=J(),o=r.effects?.lineLattice||{},s=this.motion.update(e,n,r,"lineLattice",i);this.signals={body:(n.bassBody||0)*i*Number(o.body??1),mid:(n.midFlow||0)*i*Number(o.mid??1),high:(n.highShimmer||0)*i*Number(o.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(o.kick??1)};let c=this.signals;this.rotation=this.time*.045*a.speed+c.mid*.28+c.kickPos*.035,this.layerTwist=Math.sin(this.time*.11)*.035*(.35+a.complexity)+c.mid*.09*(.4+a.complexity),this.reveal=Math.min(1,this.time/1.4)}render(){let e=this.gl,n=this.sceneTarget,a=this.params,i=this.signals,r=[n.width,n.height];n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let o=Math.max(1,this.lineCount),s=.96+i.body*.06+i.kickPos*.035,c=a.lineWidth*(1+i.high*.18);this.program.use().set("uResolution",r).set("uAspect",n.width/Math.max(1,n.height)).set("uTime",this.time).set("uRotation",this.rotation).set("uScale",s).set("uLineWidth",c).set("uLayerTwist",this.layerTwist).set("uReveal",this.reveal).set("uDensity",a.density).set("uIntensity",a.glow*(.9+i.rms*.55+i.kickPos*.25)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uAudioAmount",1),e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,o),e.bindVertexArray(null),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.52,bloomKnee:.24,exposure:e.exposure,vignette:.6,grain:.02,aberration:.008,feedbackCap:.12,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){let e=this.gl;this.program&&this.program.dispose(),this.vao&&e.deleteVertexArray(this.vao),this.cornerBuffer&&e.deleteBuffer(this.cornerBuffer),this.instanceBuffer&&e.deleteBuffer(this.instanceBuffer),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this.sceneTarget=null}};Se(pn,"schema",za);var Qi=`${Dn}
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

${at}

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
`,Zi=`${se}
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

${Ce}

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
`;var Zo=Math.PI*2;function Zt(t,e,n){return Math.min(n,Math.max(e,t))}function Ji(t={}){let e=Zt(t.branches|0||5,2,10),n=Zt(t.depth|0||7,2,10),a=Zt(Number(t.spread)||.75,.1,2),i=Zt(Number(t.complexity)||.65,0,1),r=t.seed|0||1,o=Te(r),s=[],c=[],l=[],u=0;function f(v,g,x,h,b,M){s.push(v,g,x,h),c.push(Zt(b,0,1)),l.push(Zt(M,0,1));let w=Math.hypot(v,g),A=Math.hypot(x,h);w>u&&(u=w),A>u&&(u=A)}function m(v,g,x,h,b){let w=v,A=g,S=x,R=(.25+i*.9)*a,P=.35+i*.35;for(let D=0;D<5;D++){let z=h/5;S+=(o()-.5)*R;let j=w+Math.cos(S)*z,H=A+Math.sin(S)*z,N=1-b/n;if(f(w,A,j,H,N,N+(o()-.5)*.05),w=j,A=H,b>2&&o()<P){let _=S+(o()<.5?-1:1)*(.45+o()*.9);m(w,A,_,h*(.42+o()*.22),b-2)}}b<=0||m(w,A,S+(o()-.5)*.5,h*(.76+o()*.08),b-1)}let p=.004;for(let v=0;v<e;v++){let g=(v+.5)/e*Zo+(o()-.5)*.95,x=.36*(.8+o()*.45);m(Math.cos(g)*p,Math.sin(g)*p,g,x,n)}let d=.94/Math.max(1e-4,u);for(let v=0;v<s.length;v++)s[v]*=d;let y=c.length;return{positions:new Float32Array(s),params:new Float32Array(c),orders:new Float32Array(l),count:s.length/2,lineCount:y,radius:u*d}}var Ua={branches:{type:"int",default:6,min:2,max:8,label:"Ramas",group:"Forma"},depth:{type:"int",default:7,min:2,max:8,label:"Profundidad",group:"Forma"},spread:{type:"number",default:.8,min:.1,max:2,label:"Apertura",group:"Forma"},complexity:{type:"number",default:.7,min:0,max:1,label:"Complejidad",group:"Forma"},speed:{type:"number",default:1,min:.1,max:3,label:"Velocidad",group:"Movimiento"},lineWidth:{type:"number",default:1,min:.5,max:3,label:"Grosor",group:"Apariencia"},hue:{type:"number",default:.72,min:0,max:1,label:"Tono",group:"Apariencia"},saturation:{type:"number",default:.65,min:0,max:1,label:"Saturaci\xF3n",group:"Apariencia"},glow:{type:"number",default:1.2,min:.2,max:4,label:"Glow",group:"Apariencia"},bloom:{type:"number",default:.9,min:0,max:3,label:"Bloom",group:"Apariencia"},exposure:{type:"number",default:1,min:.2,max:3,label:"Exposici\xF3n",group:"Apariencia"},audio:{type:"number",default:1,min:0,max:1,label:"Audio",group:"Comportamiento"},variant:{type:"int",default:4,min:0,max:4,label:"Variante",group:"Comportamiento"},seed:{type:"int",default:1,min:0,max:2147483647,label:"Seed",group:"Comportamiento"}},Jo=Object.freeze({enabled:!1,level:0,rms:0,bass:0,mid:0,high:0,beat:0,energy:0}),gn=class extends Ee{constructor(e,n={}){super(n),this.renderer=e,this.gl=e.gl;let a=be(this.gl,"rgba16f")?"rgba16f":"rgba8";this.format=a,this.sceneTarget=new ie(this.gl,{width:e.width,height:e.height,format:a}),this.program=new te(this.gl,Qi,Zi,"lightning:render"),this.motion=new Fe,this.signals={body:0,mid:0,high:0,rms:0,kickPos:0},this.rotation=0,this.crackle=.005,this.reveal=0,this.lineCount=0,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this._buildGeometry(),this.ready=!0}_buildGeometry(){let e=this.gl,n=this.params,a=Ji({branches:n.branches,depth:n.depth,spread:n.spread,complexity:n.complexity,seed:n.seed});this.lineCount=a.lineCount;let i=new Float32Array(a.lineCount*6);for(let o=0;o<a.lineCount;o++){let s=o*6;i[s]=a.positions[o*4],i[s+1]=a.positions[o*4+1],i[s+2]=a.positions[o*4+2],i[s+3]=a.positions[o*4+3],i[s+4]=a.params[o],i[s+5]=a.orders[o]}this.vao||(this.vao=e.createVertexArray()),e.bindVertexArray(this.vao),this.cornerBuffer||(this.cornerBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.vertexAttribDivisor(0,0),this.instanceBuffer||(this.instanceBuffer=e.createBuffer()),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuffer),e.bufferData(e.ARRAY_BUFFER,i,e.DYNAMIC_DRAW);let r=24;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,r,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,r,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,r,16),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,1,e.FLOAT,!1,r,20),e.vertexAttribDivisor(4,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}setParameters(e){let n=super.setParameters(e);return this.ready&&(n.includes("branches")||n.includes("depth")||n.includes("spread")||n.includes("complexity")||n.includes("seed"))&&this._buildGeometry(),n}setAudioFeatures(e){this.lastAudio=e}update(e,n=Jo){super.update(e,n),this.lastAudio=n;let a=this.params,i=a.audio>0&&n.enabled?a.audio:0,r=J(),o=r.effects?.lightning||{},s=this.motion.update(e,n,r,"lightning",i);this.signals={body:(n.bassBody||0)*i*Number(o.body??1),mid:(n.midFlow||0)*i*Number(o.mid??1),high:(n.highShimmer||0)*i*Number(o.high??1),rms:(n.rms||0)*i,kickPos:s.kickPos*Number(o.kick??1)};let c=this.signals;this.rotation=Math.sin(this.time*.08*a.speed)*.055+c.mid*.03,this.crackle=.004+c.high*.012+c.kickPos*.012,this.reveal=Math.min(1,this.time/.9)}render(){let e=this.gl,n=this.sceneTarget,a=this.params,i=this.signals,r=[n.width,n.height];n.bind(),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.MAX),e.blendFunc(e.ONE,e.ONE),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);let o=1.08+i.body*.035+i.kickPos*.025,s=a.lineWidth*(1+i.high*.2);this.program.use().set("uResolution",r).set("uTime",this.time).set("uRotation",this.rotation).set("uScale",o).set("uLineWidth",s).set("uCrackle",this.crackle).set("uReveal",this.reveal).set("uIntensity",a.glow*(.95+i.rms*.5+i.kickPos*.3)).set("uHue",a.hue).set("uSaturation",a.saturation).set("uAudioHigh",i.high).set("uAudioRms",i.rms).set("uKick",i.kickPos).set("uAudioAmount",1),e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,Math.max(1,this.lineCount)),e.bindVertexArray(null),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null)}getPostParams(){let e=this.params;return{bloomStrength:e.bloom,bloomThreshold:.78,bloomKnee:.22,exposure:e.exposure,vignette:.62,grain:.02,aberration:.008,feedbackCap:.1,time:this.time}}getSceneTarget(){return this.sceneTarget}onResize(e,n){this.sceneTarget&&this.sceneTarget.resize(e,n)}dispose(){let e=this.gl;this.program&&this.program.dispose(),this.vao&&e.deleteVertexArray(this.vao),this.cornerBuffer&&e.deleteBuffer(this.cornerBuffer),this.instanceBuffer&&e.deleteBuffer(this.instanceBuffer),this.sceneTarget&&this.sceneTarget.dispose(),this.program=null,this.vao=null,this.cornerBuffer=null,this.instanceBuffer=null,this.sceneTarget=null}};Se(gn,"schema",Ua);function es(t,e,n,a){t.fillStyle="#04060a",t.fillRect(0,0,e,n);let i=e/2,r=n/2,o=Math.min(e,n)*.33,s=t.createRadialGradient(i,r,o*.1,i,r,o*1.7);s.addColorStop(0,"rgba(90, 190, 255, 0.30)"),s.addColorStop(1,"rgba(10, 20, 40, 0)"),t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="lighter";let c=56;for(let l=0;l<c;l++){let f=l/c*Math.PI*2,m=Math.sin(f*3+a*1.4)*.18+Math.sin(f*5-a)*.06,p=o*(.85+m),d=i+Math.cos(f)*p,y=r+Math.sin(f)*p*.8+Math.sin(f*2+a*1.1)*o*.18,v=190+Math.sin(f+a)*26,g=1.4+(Math.sin(f*4+a*2)*.5+.5)*2.2;t.fillStyle=`hsla(${v}, 90%, 68%, 0.55)`,t.beginPath(),t.arc(d,y,g,0,Math.PI*2),t.fill()}t.globalCompositeOperation="source-over"}function ts(t,e,n,a){t.fillStyle="#04060a",t.fillRect(0,0,e,n);let i=e/2,r=n/2,o=Math.min(e,n)*.115;t.globalCompositeOperation="lighter";for(let s=0;s<3;s++){t.beginPath();for(let c=0;c<=180;c++){let l=c/180*Math.PI*2,u=1+Math.sin(l*6+a*1.3+s)*.08,f=i+(Math.sin(l)+2*Math.sin(2*l))*o*.62*u,m=r+(Math.cos(l)-2*Math.cos(2*l))*o*.62*u;c===0?t.moveTo(f,m):t.lineTo(f,m)}t.strokeStyle=`hsla(${205+s*18}, 85%, ${60+s*8}%, ${.5-s*.12})`,t.lineWidth=1.2+s*.8,t.stroke()}t.globalCompositeOperation="source-over"}function ns(t,e,n,a){t.fillStyle="#05040a",t.fillRect(0,0,e,n);let i=e/2,r=n/2,o=Math.min(e,n)*.42;t.globalCompositeOperation="lighter";for(let c=0;c<64;c++){let l=c/64*Math.PI*2+a*.15,u=.55+.45*Math.abs(Math.sin(l*4+a)),f=o*u*(.75+.25*Math.sin(l*7-a)),m=i+Math.cos(l)*f,p=r+Math.sin(l)*f*.9;t.fillStyle=`hsla(${250+Math.cos(l*3)*30}, 85%, 62%, 0.45)`,t.beginPath(),t.arc(m,p,1.6+u*2,0,Math.PI*2),t.fill()}let s=t.createRadialGradient(i,r,0,i,r,o);s.addColorStop(0,"rgba(140,120,255,0.28)"),s.addColorStop(1,"rgba(20,10,40,0)"),t.fillStyle=s,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over"}function as(t,e,n,a){t.fillStyle="#030408",t.fillRect(0,0,e,n);let i=e/2,r=n/2;t.globalCompositeOperation="lighter";for(let o=0;o<12;o++){let s=o/12*Math.min(e,n)*.46;t.beginPath(),t.arc(i,r,s,a*.5+o*.5,a*.5+o*.5+2.2),t.strokeStyle=`hsla(${190+o*9}, 85%, 60%, ${.55-o*.03})`,t.lineWidth=1+o%3*.7,t.stroke()}t.globalCompositeOperation="source-over"}function is(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let i=e/2,r=n/2,o=Math.min(e,n)*.38;t.globalCompositeOperation="lighter",t.lineWidth=.8,t.strokeStyle="rgba(214, 206, 255, 0.72)",t.beginPath(),t.arc(i,r,o,0,Math.PI*2),t.stroke();for(let s=0;s<3;s++){let c=o*(.32+s*.16);for(let l=0;l<12;l++){let u=l/12*Math.PI*2+s*.11+a*.05;t.beginPath(),t.arc(i+Math.cos(u)*c,r+Math.sin(u)*c,c,0,Math.PI*2),t.strokeStyle=`rgba(190, 176, 255, ${.28+s*.1})`,t.stroke()}}t.strokeStyle="rgba(238, 232, 255, 0.82)";for(let s=0;s<12;s++){let c=s/12*Math.PI*2+a*.05;t.beginPath(),t.moveTo(i,r),t.lineTo(i+Math.cos(c)*o,r+Math.sin(c)*o),t.stroke()}t.globalCompositeOperation="source-over"}function rs(t,e,n,a){t.fillStyle="#04040a",t.fillRect(0,0,e,n);let i=e/2,r=n/2,o=Math.min(e,n)*.44;t.globalCompositeOperation="lighter",t.lineCap="round";let s=(c,l,u,f,m,p,d)=>{let v=c,g=l,x=u;for(let h=0;h<3;h++){let b=Math.sin(d*3.7+h*2.1+a*.4)*.35;x+=b;let M=v+Math.cos(x)*(f/3),w=g+Math.sin(x)*(f/3);t.strokeStyle=`rgba(226, 218, 255, ${.28+m/8*.55})`,t.lineWidth=p,t.beginPath(),t.moveTo(v,g),t.lineTo(M,w),t.stroke(),v=M,g=w}if(!(m<=0))for(let h=-1;h<=1;h+=2)s(v,g,x+h*(.28+Math.abs(Math.sin(d+h))*.2),f*.68,m-1,Math.max(.5,p*.62),d+h*1.7)};for(let c=0;c<4;c++){let l=c/4*Math.PI*2+a*.02;s(i,r,l,o*.45,4,1.6,c+1)}t.globalCompositeOperation="source-over"}var Jt={fluidFields:{label:"Fluid Fields",family:"fluid",schema:Pa,create:(t,e)=>new mn(t,e),preview:es},organicStructures:{label:"Organic Structures",family:"organic",schema:_a,create:(t,e)=>new dn(t,e),preview:ts},mathematicalForms:{label:"Mathematical Forms",family:"mathematical",schema:Na,create:(t,e)=>new fn(t,e),preview:ns},temporalVeil:{label:"Temporal Veil",family:"temporal",schema:Oa,create:(t,e)=>new hn(t,e),preview:as},lineLattice:{label:"Line Lattice",family:"kinetic",schema:za,create:(t,e)=>new pn(t,e),preview:is},lightning:{label:"Lightning",family:"fractal",schema:Ua,create:(t,e)=>new gn(t,e),preview:rs}};function X(t){return Object.prototype.hasOwnProperty.call(Jt,t)}function er(t,e,n){let a=Jt[t];if(!a)throw new Error(`Efecto GPU desconocido: ${t}`);return a.create(e,n)}function tr({targetFps:t=60,fpsCounter:e,onFrame:n}){let a=0,i=0,r=1e3/t,o=!1;function s(c){if(!o)return;let l=document.visibilityState==="visible",u=l?r:200,f=0;if(i>0&&(f=c-i,e&&e.tick(f)),i=c,l){Nn(f>0?f/1e3:1/60);try{n({now:c,fpsCounter:e,audio:ae()})}catch(m){console.error("renderLoop frame error:",m)}}a=requestAnimationFrame(s)}return{start(){o||(o=!0,i=0,a=requestAnimationFrame(s))},stop(){o=!1,a&&cancelAnimationFrame(a),a=0},isRunning(){return o}}}function Hn(){let t=new Float32Array(60),e=0,n=0,a=0,i=0;return{tick(r){i=r,a=r>0?1e3/r:0,t[e]=r,e=(e+1)%60,n<60&&n++},getInstant(){return a},getFrameMs(){return i},getAvg(){if(n===0)return 0;let r=0;for(let s=0;s<n;s++)r+=t[s];let o=r/n;return o>0?1e3/o:0},getLow1Percent(){if(n===0)return 0;let r=Array.from(t.subarray(0,n)).sort((c,l)=>l-c),o=Math.max(0,Math.floor(r.length*.01)-1),s=r[o];return s>0?1e3/s:0},reset(){e=0,n=0,a=0,i=0}}}var os=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i,qn=null;function Va(){if(qn)return qn;let t=navigator.userAgent||"",e=os.test(t),n="ontouchstart"in window&&window.innerWidth<=1024,a=navigator.hardwareConcurrency||4,i=navigator.deviceMemory||null,r=navigator.connection?.saveData||!1,o=e||n,s;return r?s=!0:typeof i=="number"?s=i<4||a<4:s=a<4||o,qn={hardwareConcurrency:a,deviceMemory:i,isMobile:o,isLiteRecommended:s,saveData:r,dpr:Math.min(window.devicePixelRatio||1,o?1:1.5)},qn}function Qe(){try{let t=localStorage.getItem("umbral-vision:lite-mode");if(t==="on")return!0;if(t==="off")return!1}catch{}return Va().isLiteRecommended}function nr(t){try{localStorage.setItem("umbral-vision:lite-mode",t?"on":"off")}catch{}try{window.dispatchEvent(new CustomEvent("uv:lite-mode",{detail:{lite:!!t}}))}catch{}}var ar={lite:{name:"lite",particleSize:128,maxDpr:1,renderScale:.7,minRenderScale:.5,bloomMips:1,bloomQuality:5,simSteps:1,trailLength:1,targetFrameMs:22,minFrameMs:12},high:{name:"high",particleSize:256,maxDpr:1.5,renderScale:.9,minRenderScale:.55,bloomMips:2,bloomQuality:9,simSteps:1,trailLength:1.35,targetFrameMs:19,minFrameMs:11},ultra:{name:"ultra",particleSize:512,maxDpr:2,renderScale:1,minRenderScale:.6,bloomMips:3,bloomQuality:11,simSteps:1,trailLength:1.6,targetFrameMs:15,minFrameMs:8}};function Ga(t){return ar[t]||ar.high}function Ha(t){let e=t.renderScale,n=0,a=0;return{get scale(){return e},reset(){e=t.renderScale,n=0,a=0},sample(i){if(!Number.isFinite(i)||i<=0)return!1;i>t.targetFrameMs?(n++,a=0):i<t.minFrameMs?(a++,n=0):(n=0,a=0);let r=e;return n>=45&&e>t.minRenderScale?(r=Math.max(t.minRenderScale,e-.1),n=0):a>=180&&e<1&&(r=Math.min(1,e+.05),a=0),r!==e?(e=r,!0):!1}}}var $n=class{constructor(e={}){this.container=e.container||null,this.quality=Ga(e.quality||"high"),this.adaptive=Ha(this.quality),this.onScaleChange=e.onScaleChange||null,this.pointer={x:0,y:0},this.frameMs=0,this.fps=0,this.cpuMs=0,this.contextLost=!1,this.disposed=!1,this.canvas=e.canvas||document.createElement("canvas"),this.canvas.className="uv-engine-canvas",this.canvas.style.position="absolute",this.canvas.style.inset="0",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.pointerEvents="none",this.canvas.style.zIndex="0",this.canvas.setAttribute("aria-hidden","true"),this.container&&this.canvas.parentNode!==this.container&&this.container.appendChild(this.canvas);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0,desynchronized:!0});if(!n)throw this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),new Error("WebGL 2 no est\xE1 disponible en este navegador");this.gl=n,this.refreshExtensions(),n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.clearColor(0,0,0,1),this._onResize=()=>this.resize(),this._onPointer=a=>{this.pointer.x=a.clientX/Math.max(1,window.innerWidth)*2-1,this.pointer.y=-(a.clientY/Math.max(1,window.innerHeight)*2-1)},window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointer,{passive:!0}),this._lastFrameTime=0,this.resize()}refreshExtensions(){let e=this.gl;e&&(this.extFloat=e.getExtension("EXT_color_buffer_float"),this.extHalfFloat=e.getExtension("EXT_color_buffer_half_float"),this.extFloatLinear=e.getExtension("OES_texture_float_linear"),e.getExtension("OES_texture_half_float_linear"))}get width(){return this.canvas.width}get height(){return this.canvas.height}get output(){return{width:this.canvas.width,height:this.canvas.height}}get aspect(){return this.canvas.width/Math.max(1,this.canvas.height)}_cssSize(){if(this.container){let e=this.container.getBoundingClientRect();if(e.width>0&&e.height>0)return{width:e.width,height:e.height};if(this.container.clientWidth>0&&this.container.clientHeight>0)return{width:this.container.clientWidth,height:this.container.clientHeight}}return{width:window.innerWidth||1,height:window.innerHeight||1}}resize(){if(this.disposed)return!1;let{width:e,height:n}=this._cssSize(),i=Math.min(window.devicePixelRatio||1,this.quality.maxDpr)*this.adaptive.scale,r=Math.max(2,Math.round(e*i)),o=Math.max(2,Math.round(n*i));return this.cssWidth=e,this.cssHeight=n,r===this.canvas.width&&o===this.canvas.height?!1:(this.canvas.width=r,this.canvas.height=o,this.gl.viewport(0,0,r,o),this.onScaleChange&&this.onScaleChange(r,o),!0)}setQuality(e){let n=Ga(e);return n.name===this.quality.name?!1:(this.quality=n,this.adaptive=Ha(n),this.resize(),!0)}sampleFrame(e){return!Number.isFinite(e)||e<=0?!1:(this.frameMs=this.frameMs===0?e:this.frameMs*.9+e*.1,this.fps=1e3/Math.max(1,this.frameMs),this.adaptive.sample(e)?this.resize():!1)}beginFrame(){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clear(e.COLOR_BUFFER_BIT)}getStats(){return{fps:Math.round(this.fps*10)/10,frameMs:Math.round(this.frameMs*100)/100,cpuMs:Math.round(this.cpuMs*100)/100,width:this.canvas.width,height:this.canvas.height,cssWidth:this.cssWidth,cssHeight:this.cssHeight,scale:Math.round(this.adaptive.scale*100)/100,quality:this.quality.name}}dispose(){if(this.disposed)return;this.disposed=!0,window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointer),this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas);let e=this.gl.getExtension("WEBGL_lose_context");e&&e.loseContext(),this.gl=null}};var fu=Object.freeze(["keep","merge","refactor","retire"]),jn=Object.freeze({fluidFields:{decision:"keep",family:"fluidFields",variant:"membrane",classic:!1,reason:"T\xE9cnica GPU propia y buena base de variantes."},lineLattice:{decision:"keep",family:"kineticGeometry",variant:"lineLattice",classic:!1,reason:"L\xEDneas finas aditivas para mandalas y ret\xEDculas Nocturne."},lightning:{decision:"keep",family:"fractalGrowth",variant:"lightning",classic:!1,reason:"\xC1rbol fractal de ramas el\xE9ctricas para el lenguaje Nocturne."},organicStructures:{decision:"keep",family:"organicStructures",variant:"knot",classic:!1,reason:"Mesh 3D con Fresnel y silueta propia."},mathematicalForms:{decision:"keep",family:"mathematicalForms",variant:"mandelbulb",classic:!1,reason:"Raymarch + SDF con alto techo visual."},temporalVeil:{decision:"refactor",family:"temporalSystems",variant:"veil",classic:!1,reason:"Base del feedback global y de la familia temporal."},tunnel:{decision:"refactor",family:"kineticGeometry",variant:"tunnel",classic:!0,reason:"Concepto de t\xFAnel reutilizable como variante geom\xE9trica."},spiral:{decision:"refactor",family:"kineticGeometry",variant:"spiral",classic:!0,reason:"Espiral cl\xE1sica; variante de geometr\xEDa cin\xE9tica."},mandala:{decision:"refactor",family:"kineticGeometry",variant:"mandala",classic:!0,reason:"Simetr\xEDa radial; variante de geometr\xEDa cin\xE9tica."},particles:{decision:"merge",family:"fluidFields",variant:"swarm",classic:!0,reason:"Se solapa con Fluid Fields; queda como variante y cl\xE1sico."},waves:{decision:"refactor",family:"wavesAndFields",variant:"waves",classic:!0,reason:"Base de la familia de ondas y campos."},fractal:{decision:"refactor",family:"fractalGrowth",variant:"tree",classic:!0,reason:"Recursi\xF3n ramificada; base de crecimiento fractal."},matrix:{decision:"retire",family:"classics",variant:"matrix",classic:!0,reason:"Referencia literal; no es una familia visual."},glitch:{decision:"retire",family:"classics",variant:"glitch",classic:!0,reason:"Su valor es post-proceso/transici\xF3n, no una familia."},melt:{decision:"retire",family:"classics",variant:"melt",classic:!0,reason:"Efecto puntual fuera de la taxonom\xEDa principal."},fractalGlitch:{decision:"merge",family:"fractalGrowth",variant:"glitch",classic:!0,reason:"Duplicaba el fractal con interferencias."},waveGlitch:{decision:"merge",family:"wavesAndFields",variant:"glitch",classic:!0,reason:"Duplicaba las ondas con interferencias."},sacredGeometry:{decision:"merge",family:"kineticGeometry",variant:"sacred",classic:!0,reason:"Casi id\xE9ntico a mandala; variante sagrada."},biomech:{decision:"refactor",family:"organicStructures",variant:"biomech",classic:!0,reason:"Estructura org\xE1nica; variante de Organic Structures."},dune:{decision:"merge",family:"wavesAndFields",variant:"dunes",classic:!0,reason:"Ondas + geometr\xEDa; variante de dunas."},yinYang:{decision:"retire",family:"classics",variant:"yinYang",classic:!0,reason:"S\xEDmbolo \xFAnico, no una familia."}});function W(t,e,n,a=!1){return{label:t,effect:e,structural:n,implemented:a}}var Re=Object.freeze({fluidFields:{id:"fluidFields",label:"Fluid Fields",description:"Tejido de part\xEDculas y membranas vivas.",renderer:"webgl",effect:"fluidFields",defaultVariant:"membrane",variants:{membrane:W("Membrana","fluidFields",{topology:"open-cylinder",folds:3},!0),torus:W("Toro","fluidFields",{topology:"torus",folds:0},!0),ribbon:W("Cinta","fluidFields",{topology:"twisted-ribbon",folds:2},!0),smoke:W("Humo","fluidFields",{topology:"volume",folds:5},!0),swarm:W("Enjambre","fluidFields",{topology:"free-swarm",folds:0},!0),vortex:W("V\xF3rtice","fluidFields",{topology:"spiral-disk",folds:2},!0)}},organicStructures:{id:"organicStructures",label:"Organic Structures",description:"Membranas topol\xF3gicas transl\xFAcidas y volumen real.",renderer:"webgl",effect:"organicStructures",defaultVariant:"knot",variants:{knot:W("Nudo","organicStructures",{topology:"torus-knot",shell:"translucent"},!0),cell:W("C\xE9lula","organicStructures",{topology:"cell",shell:"membrane"},!0),coral:W("Coral","organicStructures",{topology:"coral",shell:"branched"},!0),biomech:W("Biomech","organicStructures",{topology:"biomech",shell:"segmented"},!0),bioweb:W("Bioweb","organicStructures",{topology:"cellular-web",shell:"filaments"})}},mathematicalForms:{id:"mathematicalForms",label:"Mathematical Forms",description:"Formas matem\xE1ticas volum\xE9tricas por ray marching.",renderer:"webgl",effect:"mathematicalForms",defaultVariant:"mandelbulb",variants:{mandelbulb:W("Mandelbulb","mathematicalForms",{surface:"mandelbulb",symmetry:"radial"},!0),knot:W("Nudo SDF","mathematicalForms",{surface:"torus-knot",symmetry:"none"},!0),lattice:W("Ret\xEDcula","mathematicalForms",{surface:"lattice",symmetry:"cubic"},!0),orb:W("Orbe","mathematicalForms",{surface:"sphere",symmetry:"radial"},!0)}},temporalSystems:{id:"temporalSystems",label:"Temporal Systems",description:"Estelas, acumulaci\xF3n y memoria visual.",renderer:"webgl",effect:"temporalVeil",defaultVariant:"veil",variants:{veil:W("Velo","temporalVeil",{feedback:"warp",emitters:"filaments"},!0),echo:W("Eco","temporalVeil",{feedback:"echo",emitters:"rings"},!0),smear:W("Smear","temporalVeil",{feedback:"directional",emitters:"streaks"},!0),tunnel:W("T\xFAnel temporal","temporalVeil",{feedback:"zoom",emitters:"tunnel"},!0),datamosh:W("Datamosh","temporalVeil",{feedback:"blocks",emitters:"glitch",topology:"block-grid"},!0)}},kineticGeometry:{id:"kineticGeometry",label:"Kinetic Geometry",description:"Geometr\xEDa cin\xE9tica: t\xFAneles, espirales y simetr\xEDas radiales.",renderer:"p5",effect:"tunnel",defaultVariant:"tunnel",variants:{tunnel:W("T\xFAnel","tunnel",{symmetry:"radial",motif:"ellipses"},!0),spiral:W("Espiral","spiral",{symmetry:"spiral",motif:"dots"},!0),mandala:W("M\xE1ndala","mandala",{symmetry:"radial",motif:"petals"},!0),sacred:W("Sagrada","sacredGeometry",{symmetry:"radial",motif:"polygons"},!0),flower:W("Flor","mandala",{symmetry:"radial",motif:"flower"},!0),lineLattice:W("Ret\xEDcula de l\xEDneas","lineLattice",{symmetry:"radial",motif:"line-lattice",topology:"line-segments"},!0)}},wavesAndFields:{id:"wavesAndFields",label:"Waves & Fields",description:"Ondas, dunas e interferencias sobre el plano.",renderer:"p5",effect:"waves",defaultVariant:"waves",variants:{waves:W("Olas","waves",{field:"sine-lines",motif:"layered"},!0),glitch:W("Olas Glitch","waveGlitch",{field:"sine-distorted",motif:"glitch"},!0),dunes:W("Dunas","dune",{field:"dunes",motif:"sand"},!0),interference:W("Interferencia","waves",{field:"interference",motif:"ripples"},!0)}},fractalGrowth:{id:"fractalGrowth",label:"Fractal Growth",description:"Crecimiento recursivo y estructuras ramificadas.",renderer:"p5",effect:"fractal",defaultVariant:"tree",variants:{tree:W("\xC1rbol","fractal",{growth:"recursive-tree",motif:"branches"},!0),glitch:W("\xC1rbol Glitch","fractalGlitch",{growth:"recursive-tree",motif:"glitch"},!0),coral:W("Coral","biomech",{growth:"radial",motif:"coral"},!0),tendril:W("Tendril","biomech",{growth:"radial",motif:"tendrils"},!0),lightning:W("Rel\xE1mpago","lightning",{growth:"recursive-lightning",motif:"branches",topology:"fractal-tree"},!0)}},classics:{id:"classics",label:"Cl\xE1sicos",description:"Efectos hist\xF3ricos conservados fuera de la taxonom\xEDa principal.",renderer:"p5",effect:"matrix",defaultVariant:"matrix",variants:{matrix:W("Matrix","matrix",{motif:"code-rain"},!0),glitch:W("Glitch","glitch",{motif:"scanlines"},!0),melt:W("Melt","melt",{motif:"dripping"},!0),yinYang:W("Yin Yang","yinYang",{motif:"symbol"},!0)}}}),ss=Object.freeze(Object.keys(Re));function en(t){return Object.prototype.hasOwnProperty.call(Re,t)?Re[t]:null}function qa(t){let e=jn[t];if(e)return e.family;for(let n of Object.values(Re)){if(n.effect===t)return n.id;for(let a of Object.values(n.variants))if(a.effect===t)return n.id}return null}function wt(t){if(!t)return null;for(let e of Object.values(Re))if(e.variants?.[t.variant]?.effect===t.effect)return e.id;return qa(t.effect)}function Pe(t){let e=jn[t];return e?e.variant:"default"}function Nt(t,e){let n=en(t);if(!n)return null;let a=e&&n.variants[e]?e:n.defaultVariant,i=n.variants[a];return{family:n,variantId:a,entry:i,effect:i.effect||n.effect}}function vn({includeClassics:t=!0}={}){return ss.filter(e=>t||e!=="classics").map(e=>Re[e])}function ir(){return Object.keys(jn).filter(t=>jn[t].decision==="retire")}function ls(t,e){let n=en(t);if(!n)return 0;let i=Object.keys(n.variants).indexOf(e);return i<0?0:i}function cs(t,e){let n=en(t);if(!n)return null;let a=Object.keys(n.variants);return a[Math.max(0,Math.min(a.length-1,Number(e)|0))]||n.defaultVariant}function rr(t,e){let n=qa(t);return n?ls(n,e||Pe(t)):0}function or(t,e){let n=qa(t);return n?cs(n,e):Pe(t)}var lr=Object.freeze(["dissolve","luma","zoom","wipe","feedback"]),vu=Object.freeze(["smooth","cubic","expo","linear"]),cr=Object.freeze({dissolve:"Disolver",luma:"Luz",zoom:"Zoom",wipe:"Barrido",feedback:"Feedback"});function $a(t,e,n){return Math.min(n,Math.max(e,t))}function ur(t,e){let n=$a(Number(e)||0,0,1);switch(t){case"linear":return n;case"cubic":return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;case"expo":return n===0?0:n===1?1:n<.5?Math.pow(2,20*n-10)/2:(2-Math.pow(2,-20*n+10))/2;case"smooth":default:return n*n*(3-2*n)}}function mr(t){switch(t){case"luma":return 1;case"zoom":return 2;case"wipe":return 3;case"feedback":return 1;default:return 0}}function dr(t){switch(t){case"cubic":return"cubic-bezier(0.22, 0.8, 0.25, 1)";case"expo":return"cubic-bezier(0.16, 1, 0.3, 1)";case"linear":return"linear";case"smooth":default:return"ease-in-out"}}function sr(t){return t?.effect?wt(t):null}function fr(t={}){let e=Number.isFinite(t.seed)?t.seed>>>0:null,n=t.random||(e!=null?Te(e):Math.random),a=sr(t.from),i=sr(t.to),r=!!(a&&i&&a===i),o=t.sameBackend!==!1,s=t.audio||{},c=$a((Number(s.level)||0)*.45+(Number(s.kickFlash)||0)*.35+(Number(s.bassFast)||0)*.2,0,1),l;o?r?l=["dissolve","zoom","luma"]:l=["zoom","wipe","luma","feedback","dissolve"]:l=["luma","dissolve","wipe"];let u=l.filter(x=>x!==t.lastType),f=u.length?u:l,m=f[Math.min(f.length-1,Math.floor(n()*f.length))],p=r?1500:o?2100:1400,d=r?700:o?1400:600,y=p+n()*d;y*=1-c*.24,y=Math.round($a(y,900,3800));let v=m==="zoom"||m==="feedback"?"cubic":m==="wipe"?"expo":"smooth",g=n()*Math.PI*2;return{type:m,durationMs:y,easing:v,direction:[Math.cos(g),Math.sin(g)],seed:Math.floor(n()*2147483647),sameFamily:r,sameBackend:o,energy:Math.round(c*100)/100}}function hr(t){return t==="feedback"||t==="feedback-smear"?{amount:.2,decay:.025,zoom:.4}:t==="zoom"?{amount:.08,decay:.01,zoom:.2}:null}var pr={1:[1,0,0],2:[.62,.38,0],3:[.5,.3,.2]},Wn=class{constructor(e,n,a={}){this.gl=e,this.quad=n,this.mips=Math.max(1,Math.min(3,a.mips||2)),this.format=a.hdr?"rgba16f":"rgba8",this.bloomQuality=a.bloomQuality||9,this.bright=new te(e,Xe,Bi,"post:bright"),this.blur=new te(e,Xe,Ni,"post:blur"),this.copy=new te(e,Xe,zi,"post:copy"),this.mix=new te(e,Xe,Di,"post:mix"),this.feedback=new te(e,Xe,Oi,"post:feedback"),this.composite=new te(e,Xe,Ui,"post:composite"),this.levels=[],this.mixTarget=null,this.feedbackTargets=[],this.feedbackIndex=0,this.width=0,this.height=0,this.disposed=!1}resize(e,n){if(e=Math.max(1,e|0),n=Math.max(1,n|0),e===this.width&&n===this.height)return;this.width=e,this.height=n;for(let c of this.levels)c.a.dispose(),c.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=new ie(this.gl,{width:e,height:n,format:this.format});for(let c of this.feedbackTargets)c.dispose();let a=Math.max(1,e>>1),i=Math.max(1,n>>1);this.feedbackTargets=[new ie(this.gl,{width:a,height:i,format:this.format}),new ie(this.gl,{width:a,height:i,format:this.format})],this.feedbackIndex=0;let r=this.gl;for(let c of this.feedbackTargets)c.bind(),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT);r.bindFramebuffer(r.FRAMEBUFFER,null);let o=Math.max(1,e>>1),s=Math.max(1,n>>1);for(let c=0;c<this.mips;c++)this.levels.push({a:new ie(this.gl,{width:o,height:s,format:this.format}),b:new ie(this.gl,{width:o,height:s,format:this.format}),width:o,height:s}),o=Math.max(1,o>>1),s=Math.max(1,s>>1)}render(e,n,a={},i=null,r=1){let o=this.gl;if(this.levels.length===0)return;i&&this.mixTarget&&(this.mixTarget.bind(),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.mix.use().set("uSceneA",0).set("uSceneB",1).set("uMix",Math.max(0,Math.min(1,r))).set("uMode",mr(a.transitionType||"dissolve")).set("uDirection",a.transitionDirection||[1,0]).set("uSeed",Number(a.transitionSeed)||0),this._bindTexture(e.texture,0),this._bindTexture(i.texture,1),this.quad.draw(),e=this.mixTarget);let s=Math.max(0,Math.min(1,Number(a.feedback??0)));if(s>0&&this.feedbackTargets.length===2){let p=this.feedbackTargets[this.feedbackIndex],d=this.feedbackTargets[1-this.feedbackIndex];d.bind(),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),this.feedback.use().set("uScene",0).set("uPrev",1).set("uResolution",[d.width,d.height]).set("uTime",a.time??0).set("uFeedback",s).set("uDecay",Math.max(.5,Math.min(.999,Number(a.feedbackDecay??.92)))).set("uZoom",Number(a.feedbackZoom??.5)).set("uRotation",Number(a.feedbackRotation??.3)).set("uWarp",Number(a.feedbackWarp??.5)),this._bindTexture(e.texture,0),this._bindTexture(p.texture,1),this.quad.draw(),e=d,this.feedbackIndex=1-this.feedbackIndex}o.disable(o.DEPTH_TEST),o.disable(o.BLEND),o.disable(o.CULL_FACE),this.levels[0].a.bind(),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.bright.use().set("uScene",0).set("uThreshold",a.bloomThreshold??.55).set("uKnee",a.bloomKnee??.25).set("uIntensity",1),this._bindTexture(e.texture,0),this.quad.draw();for(let p=0;p<this.levels.length;p++){let d=this.levels[p];if(p>0){let g=this.levels[p-1];d.a.bind(),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.copy.use().set("uSource",0),this._bindTexture(g.a.texture,0),this.quad.draw()}let y=1/d.width,v=1/d.height;d.b.bind(),o.clear(o.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[y*1.4,0]).set("uQuality",this.bloomQuality),this._bindTexture(d.a.texture,0),this.quad.draw(),d.a.bind(),o.clear(o.COLOR_BUFFER_BIT),this.blur.use().set("uSource",0).set("uDirection",[0,v*1.4]).set("uQuality",this.bloomQuality),this._bindTexture(d.b.texture,0),this.quad.draw()}o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width,n.height),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT);let l=pr[this.levels.length]||pr[1],u=this.levels[0]?.a,f=this.levels[1]?.a||u,m=this.levels[2]?.a||f;this.composite.use().set("uScene",0).set("uBloom0",1).set("uBloom1",2).set("uBloom2",3).set("uBloomWeights",l).set("uBloomStrength",a.bloomStrength??.9).set("uExposure",a.exposure??1).set("uVignette",a.vignette??.55).set("uGrain",a.grain??.035).set("uAberration",a.aberration??.012).set("uDuotone",Math.max(0,Math.min(1,Number(a.duotone??0)))).set("uDuotoneShadow",a.duotoneShadow||[.012,.01,.028]).set("uDuotoneMid",a.duotoneMid||[.32,.2,.62]).set("uDuotoneHighlight",a.duotoneHighlight||[.95,.93,1]).set("uTime",a.time??0).set("uResolution",[n.width,n.height]),this._bindTexture(e.texture,0),this._bindTexture(u?.texture??null,1),this._bindTexture(f?.texture??null,2),this._bindTexture(m?.texture??null,3),this.quad.draw()}_bindTexture(e,n){let a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,e)}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.levels)e.a.dispose(),e.b.dispose();this.levels=[],this.mixTarget&&this.mixTarget.dispose(),this.mixTarget=null;for(let e of this.feedbackTargets)e.dispose();this.feedbackTargets=[],this.bright.dispose(),this.blur.dispose(),this.copy.dispose(),this.mix.dispose(),this.feedback.dispose(),this.composite.dispose()}}};function gr(t={},e=null){let n={...t,...e||{}};return e&&Number.isFinite(Number(e.bloom))&&(n.bloomStrength=Number(e.bloom)),n}var Ya=2,us=Object.freeze(["manual","generated","mutated"]),ja=Object.freeze({mode:"procedural",hue:.56,saturation:.9}),le=Object.freeze({bloom:.85,exposure:.98,vignette:.55,grain:.028,aberration:.014,feedback:.25,feedbackDecay:.92,duotone:0,duotoneShadow:[.012,.01,.028],duotoneMid:[.32,.2,.62],duotoneHighlight:[.95,.93,1]}),ms=Object.freeze({enabled:!0,rates:{hue:.01,warp:.015}}),Wa=0;function ke(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function ds(t){return t==null?t:JSON.parse(JSON.stringify(t))}function Ze(t,e,n){return Math.min(n,Math.max(e,t))}function Le(t,e){let n=Number(t);return Number.isFinite(n)?n:e}function At(){try{let t=globalThis.crypto;if(t&&typeof t.getRandomValues=="function"){let e=new Uint32Array(1);return t.getRandomValues(e),e[0]>>>0}}catch{}return Math.random()*4294967295>>>0}function Mt(t="sc"){Wa=(Wa+1)%16777215;let e=Math.random().toString(36).slice(2,7);return`${t}_${Date.now().toString(36)}_${Wa.toString(36)}_${e}`}function fs(t){let e=ke(t)?t:{};return{...ja,...e,hue:Ze(Le(e.hue,ja.hue),0,1),saturation:Ze(Le(e.saturation,ja.saturation),0,1)}}function Ka(t,e){return!Array.isArray(t)||t.length!==3?e.slice():t.map((n,a)=>Ze(Le(n,e[a]),0,1))}function hs(t){let e=ke(t)?t:{},n={...le,...e};return n.bloom=Ze(Le(n.bloom,le.bloom),0,3),n.exposure=Ze(Le(n.exposure,le.exposure),.1,3),n.vignette=Ze(Le(n.vignette,le.vignette),0,1),n.grain=Ze(Le(n.grain,le.grain),0,.2),n.aberration=Ze(Le(n.aberration,le.aberration),0,.1),n.feedback=Ze(Le(n.feedback,le.feedback),0,1),n.feedbackDecay=Ze(Le(n.feedbackDecay,le.feedbackDecay),.5,.999),n.duotone=Ze(Le(n.duotone,le.duotone),0,1),n.duotoneShadow=Ka(n.duotoneShadow,le.duotoneShadow),n.duotoneMid=Ka(n.duotoneMid,le.duotoneMid),n.duotoneHighlight=Ka(n.duotoneHighlight,le.duotoneHighlight),n}function ps(t){let e=ke(t)?t:{},n=ke(e.rates)?e.rates:{};return{enabled:e.enabled!==!1,rates:{...ms.rates,...n}}}function gs(t){if(!t||!ke(t))return null;let e=Le(t.timeOffset,0);return{timeOffset:Math.max(0,e)}}function B(t={}){let e=String(t.effect||"fluidFields"),n=String(t.variant||Pe(e)),a=Math.max(0,Math.floor(Le(t.seed??t.params?.seed,1)))>>>0,i=new Date().toISOString(),r=us.includes(t.origin)?t.origin:"manual";return{schemaVersion:Ya,id:String(t.id||Mt()),name:String(t.name||""),createdAt:t.createdAt||i,updatedAt:t.updatedAt||i,origin:r,parentId:t.parentId?String(t.parentId):null,effect:e,variant:n,seed:a,params:ke(t.params)?ds(t.params):{},palette:fs(t.palette),post:hs(t.post),drift:ps(t.drift),moment:gs(t.moment),tags:Array.isArray(t.tags)?t.tags.map(String):[],favorite:!!t.favorite}}function St(t){if(!ke(t))throw new Error("Escena inv\xE1lida: se esperaba un objeto");if(t.scene&&ke(t.scene))return St(t.scene);if(!t.state&&!t.effect)throw new Error("Escena inv\xE1lida: falta effect");if(t.state&&ke(t.state))return bn(t.state,{id:t.id,name:t.name,createdAt:t.createdAt});let e=Number(t.schemaVersion??1);if(e>Ya)throw new Error(`schemaVersion ${e} no soportada (m\xE1xima ${Ya})`);return B(t)}function bn(t={},e={}){let n=t.effect||"fluidFields",a=ke(t.params)?t.params:{},i=t.variant||ke(t.scene)&&t.scene.variant||Pe(n),r=t.seed??a.seed??(ke(t.scene)?t.scene.seed:void 0),o=ke(t.scene)?t.scene:{};return B({...o,effect:n,variant:i,seed:r,params:a,id:e.id||o.id,name:e.name||o.name,createdAt:e.createdAt||o.createdAt,origin:o.origin||"manual",parentId:o.parentId||null,palette:o.palette,post:o.post,drift:o.drift,moment:o.moment,tags:o.tags,favorite:o.favorite})}function Kn(t){let e=B(t);return{...e.params,seed:e.seed}}function vs(t){let e=globalThis.TextEncoder,n=new e().encode(t),a="",i=32768;for(let c=0;c<n.length;c+=i)a+=String.fromCharCode(...n.subarray(c,c+i));let r=globalThis.btoa,o=globalThis.Buffer;return(typeof r=="function"?r(a):o.from(a,"binary").toString("base64")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function bs(t){let e=String(t).replace(/-/g,"+").replace(/_/g,"/"),n=e+"=".repeat((4-e.length%4)%4),a=globalThis.atob,i=globalThis.Buffer,r=typeof a=="function"?a(n):i.from(n,"base64").toString("binary"),o=Uint8Array.from(r,c=>c.charCodeAt(0)),s=globalThis.TextDecoder;return new s().decode(o)}function vr(t){let e=B(t),n={e:e.effect,r:e.variant,s:e.seed,p:e.params,l:e.palette,o:e.post,d:e.drift,m:e.moment,n:e.name||void 0};return vs(JSON.stringify(n))}function br(t){if(!t)return null;try{let e=JSON.parse(bs(t));return!ke(e)||!e.e?null:B({effect:e.e,variant:e.r,seed:e.s,params:e.p,palette:e.l,post:e.o,drift:e.d,moment:e.m,name:e.n})}catch{return null}}var Xa="fluidFields";function ys(t){return!Number.isFinite(t)||t<=0?1/60:Math.min(t,.05)}function xs(t){return t&&t!=="auto"?t:Qe()?"lite":"high"}function Es(t,e=Math.random){return t==="auto"?1500+e()*2500:Math.max(0,Number(t)||0)}function yr(t={}){let{container:e=null,canvas:n=null,autoStart:a=!0,effectName:i=Xa,params:r={},onStats:o=null}=t,s=xs(t.quality),c=Hn(),l=null,u=null,f=null,m=null,p=null,d=null,y=null,v=null,g=!1,x=0,h=0,b=!1,M=0,w={},A={};function S(){f&&(f.dispose(),f=null),u||(u=yt(l.gl));let C=be(l.gl,"rgba16f");f=new Wn(l.gl,u,{mips:l.quality.bloomMips,hdr:C,bloomQuality:l.quality.bloomQuality}),f.resize(l.width,l.height)}function R(C,T){let U=er(C,l,T||r);return U.initialize(),U.onResize(l.width,l.height),U}function P(C,T){m&&(m.dispose(),m=null),p&&(p.dispose(),p=null),d=null,S(),y=C,m=R(C,T)}function D(C){if(!g)return;if(x=requestAnimationFrame(D),document.visibilityState==="hidden"){h=C;return}let T=h===0?16.67:C-h;h=C,c.tick(T);let U=ys(T/1e3);Nn(U);let ce=De(),ye=typeof performance<"u"?performance.now():Date.now();try{z(U,ce)}catch(_e){console.error("UmbralEngine frame error:",_e),H();return}let ve=typeof performance<"u"?performance.now():Date.now();l.cpuMs=ve-ye,l.sampleFrame(T)&&(m.onResize(l.width,l.height),p&&p.onResize(l.width,l.height)),o&&C-M>500&&(M=C,o(fe()))}function z(C,T=De()){let U=1;if(p&&d){d.elapsed+=C;let $e=Math.min(1,d.elapsed/Math.max(.001,d.duration));U=ur(d.easing||"smooth",$e),p.setAudioFeatures?.(T),p.update(C,T),p.render(l)}m.setAudioFeatures?.(T),m.update(C,T),m.render(l);let ce=p?p.getSceneTarget():null,ye=m.getSceneTarget(),ve=v?.palette?.mode,Ue=ve&&ve!=="procedural"?v.post:null,_e=m.getPostParams(),Ve=gr(_e,Ue),Ie=T.enabled?m.params?.audio??1:0,Ge=J(),ot=Number(Ge.volume?.exposure??.2),Vt=Number(Ge.volume?.bloom??.15),nn=Number(Ge.kick?.bloomPulse??.18),He=Ge.feedback||{},et=$e=>Math.min(1,Math.max(0,Number($e)||0)),qe={exposure:(Ve.exposure??1)*(1+(T.rms*ot+T.kickFlash*ot*.6)*Ie),bloomStrength:(Ve.bloomStrength??1)*(1+(T.high*.3+T.rms*Vt+T.kickFlash*nn)*Ie),feedback:et((Ve.feedback??He.amount??.25)+((T.bassFast||0)*Number(He.bassZoom??.35)*.22+(T.kickFlash||0)*.12)*Ie),feedbackDecay:Math.min(.999,Math.max(.5,(Ve.feedbackDecay??He.decay??.92)-(T.kick||0)*Number(He.kickDecay??.035)*Ie)),feedbackZoom:Math.max(0,(Ve.feedbackZoom??He.zoom??.5)+(T.bassFast||0)*Number(He.bassZoom??.35)*Ie),feedbackRotation:(Ve.feedbackRotation??He.rotation??.3)+(T.midFast||0)*Number(He.midRotation??.4)*Ie,feedbackWarp:Math.max(0,(Ve.feedbackWarp??He.warp??.5)+(T.highFast||0)*Number(He.highWarp??.25)*Ie)},Ct=hr(d?.type);Ct&&(qe.feedback=et(qe.feedback+Ct.amount),qe.feedbackDecay=Math.min(.985,qe.feedbackDecay+Ct.decay),qe.feedbackZoom=Math.max(0,qe.feedbackZoom+Ct.zoom));let ft={...Ve,...qe,...w};Number.isFinite(_e.feedbackCap)&&(ft.feedback=Math.min(ft.feedback??_e.feedbackCap,_e.feedbackCap)),f.render(ce||ye,l.output,{...ft,transitionType:d?.type||"dissolve",transitionDirection:d?.direction||[1,0],transitionSeed:d?.seed||0,transitionProgress:U},ce?ye:null,U),p&&d&&d.elapsed>=d.duration&&(p.dispose(),p=null,d=null)}function j(){b||g||(g=!0,h=0,D(typeof performance<"u"?performance.now():Date.now()))}function H(){g=!1,x&&cancelAnimationFrame(x),x=0}function N(C){return Es(C)}function _(C){let T={...C||{}};return delete T.variant,delete T.seed,T}function L(C=null){let T=m?m.getParameters():{},U=or(y,T.variant??0);return B({...C||v||{},effect:y,variant:U,seed:T.seed??1,params:_(T)})}function V(C,T,U={}){if(!X(C))throw new Error(`Efecto GPU desconocido: ${C}`);if(C===y)return T&&m.setParameters(T),v=U.scene?B({...U.scene,effect:C}):L(),m;y&&m&&(A[y]=m.getParameters());let ce=N(U.transitionMs??0),ye=m,ve=y,Ue=R(C,{...r,...A[C]||{},...T||{}});return ye&&ce>0?(p&&p.dispose(),p=ye,d={from:ve,to:C,elapsed:0,duration:ce/1e3,type:U.transitionType||"dissolve",easing:U.transitionEasing||"smooth",direction:U.transitionDirection||[1,0],seed:U.transitionSeed||0}):ye&&(ye.dispose(),d=null,p=null),m=Ue,y=C,v=U.scene?B({...U.scene,effect:C}):L(),m}function Y(C,T={}){let U=B(C);if(!X(U.effect))throw new Error(`La escena usa un efecto no-GPU: ${U.effect}`);let ce=rr(U.effect,U.variant),ye={...Kn(U),variant:ce},ve=N(T.transitionMs??0);if(U.effect===y&&m&&ve>0){A[y]=m.getParameters();let Ue=m,_e=R(U.effect,{...r,...A[U.effect]||{},...ye});return p&&p.dispose(),p=Ue,d={from:y,to:U.effect,elapsed:0,duration:ve/1e3,type:T.transitionType||"dissolve",easing:T.transitionEasing||"smooth",direction:T.transitionDirection||[1,0],seed:T.transitionSeed||0},m=_e,v=B({...U,effect:U.effect,variant:U.variant,seed:U.seed}),v}return V(U.effect,ye,{...T,scene:U}),v=B({...U,effect:U.effect,variant:U.variant,seed:U.seed}),v}function re(){return m?L():null}function oe(C){if(!m)return[];let T=m.setParameters(C);return p&&p.setParameters(C),T.length&&(v=L()),T}function ne(){return m?m.getParameters():{}}function ee(){return m?m.getSchema():{}}function me(C){if(!l.setQuality(C))return;let T=m?m.getParameters():r;P(y,T)}function de(C){Object.assign(w,C||{})}function fe(){return{...l.getStats(),effect:y,particleSize:m?.particleSize||0,particleCount:m?.particleCount||0,activeParticles:m?.particleCount?Math.floor(m.particleCount*(m.params.density??1)):0,transitioning:!!d,transitionFrom:d?.from||null,transitionType:d?.type||null,transitionProgress:d?Math.round(d.elapsed/d.duration*100)/100:1,renderer:"webgl2"}}function rt(){l&&(l.canvas.style.display="block",j())}function dt(){l&&(H(),p&&(p.dispose(),p=null),d=null,l.canvas.style.display="none")}function we(C){C.preventDefault(),H(),l.contextLost=!0,l.canvas.dispatchEvent(new CustomEvent("uv:engine-context-lost"))}function kt(){l.contextLost=!1;let C=y||Xa,T=(U=0)=>{if(!b){l.refreshExtensions?.();try{let ce=m?m.getParameters():r;P(C,ce),l.resize(),m.onResize(l.width,l.height),j()}catch(ce){if(U<3){setTimeout(()=>T(U+1),120);return}console.error("No se pudo restaurar el contexto WebGL:",ce),window.dispatchEvent(new CustomEvent("uv:engine-restore-failed",{detail:{error:ce}}))}}};typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>T(0)):T(0)}function I(){b||(b=!0,H(),pe(),m&&m.dispose(),m=null,v=null,p&&p.dispose(),p=null,f&&f.dispose(),f=null,u&&u.dispose(),u=null,l&&(l.canvas.removeEventListener("webglcontextlost",we),l.canvas.removeEventListener("webglcontextrestored",kt),l.dispose()),l=null)}l=new $n({container:e,canvas:n,quality:s,onScaleChange:(C,T)=>{f&&f.resize(C,T),m&&m.onResize(C,T),p&&p.onResize(C,T)}}),l.canvas.addEventListener("webglcontextlost",we,!1),l.canvas.addEventListener("webglcontextrestored",kt,!1);function K(C){let T=C?.detail?.lite??Qe();me(T?"lite":"high")}window.addEventListener("uv:lite-mode",K);let pe=()=>window.removeEventListener("uv:lite-mode",K);try{P(i||Xa,r)}catch(C){throw f&&f.dispose(),f=null,u&&u.dispose(),u=null,window.removeEventListener("uv:lite-mode",K),l.dispose(),l=null,C}return a&&j(),{get canvas(){return l?.canvas||null},get gl(){return l?.gl||null},get renderer(){return l},get effect(){return m},get currentEffect(){return y},get currentScene(){return v?B(v):null},get transitioning(){return!!d},get running(){return g},get fpsCounter(){return c},start:j,stop:H,show:rt,hide:dt,renderFrame:z,setEffect:V,setScene:Y,getScene:re,setParameters:oe,getParameters:ne,getSchema:ee,setQuality:me,setPostParams:de,getStats:fe,dispose:I}}function Za(t,e){return!(t&&e)}function Qa(t){t&&(t.parentNode?t.parentNode.removeChild(t):t.remove?.())}function xr(t={}){let e=t.source;if(!e||!e.width||!e.height)return null;let n=t.container||document.body,a=n.ownerDocument||document,i=Math.max(0,Number(t.durationMs)||0),r=t.easing||"ease-in-out",o=t.type||"dissolve",s;try{s=a.createElement("canvas")}catch{return null}s.width=e.width,s.height=e.height,s.className="uv-backend-crossfade",s.setAttribute("aria-hidden","true"),s.style.position="fixed",s.style.inset="0",s.style.width="100%",s.style.height="100%",s.style.zIndex="5",s.style.pointerEvents="none",s.style.opacity="1",s.style.transformOrigin="center",s.style.willChange="opacity, transform, clip-path",s.style.transition=`opacity ${i}ms ${r}, transform ${i}ms ${r}, clip-path ${i}ms ${r}`,o==="wipe"&&(s.style.clipPath="inset(0 0 0 0)");let c;try{c=t.contextFactory?t.contextFactory(s):s.getContext("2d")}catch{c=null}if(!c)return null;try{c.drawImage(e,0,0)}catch{return Qa(s),null}n.appendChild(s);let l=t.requestFrame||(typeof requestAnimationFrame=="function"?requestAnimationFrame:d=>setTimeout(d,16)),u=t.setTimeoutFn||(typeof setTimeout=="function"?setTimeout:d=>d()),f=!1,m=!1;function p(){m||(m=!0,o==="zoom"?(s.style.transform="scale(1.08)",s.style.opacity="0"):o==="wipe"?s.style.clipPath="inset(0 0 0 100%)":s.style.opacity="0")}return{canvas:s,finish(){f||(f=!0,l(()=>l(p)),u(p,80),u(()=>Qa(s),i+160))},cancel(){f||(f=!0,Qa(s))}}}var yn=null,wr=null,Dt=null,ge=null,Oe=null,xn=null,q=null,Yn=null,mt=null,Je=null,Qn={isLite:!1},Tt=!1,Er=null,Ot=null,ws=Va();function Ja(){Qn={...Qn,isLite:Qe()}}function As(){mt&&(mt.style.display="none"),Oe&&Oe.stop()}function Ar(){mt&&(mt.style.display="block")}function Mr(){return document.querySelector("#generator main")||document.body}function Ms(){return q?.canvas&&q.canvas.style.display!=="none"?q.canvas:mt&&mt.style.display!=="none"?mt:q?.canvas||mt}function Sr(t){Ot&&(Ot.cancel(),Ot=null);let e=Ms();e&&(Ot=xr({source:e,durationMs:t.transitionMs,easing:dr(t.transitionEasing),type:t.transitionType,container:document.body}))}function Xn(){Ot&&(Ot.finish(),Ot=null)}function Tr(t,e={}){if(!ge)return{transitionMs:0};if(e.transitionMs===0)return{...e,transitionMs:0};if(e.transitionType&&Number.isFinite(Number(e.transitionMs)))return{...e};let n=X(ge),a=X(t),i=Jn(),r=B({effect:t,variant:Pe(t)}),o=fr({from:i,to:r,audio:De(),lastType:Er,sameBackend:n===a});return Er=o.type,{...o,transitionMs:e.transitionMs==="auto"||e.transitionMs==null?o.durationMs:e.transitionMs,transitionType:e.transitionType||o.type,transitionEasing:e.transitionEasing||o.easing,transitionDirection:e.transitionDirection||o.direction,transitionSeed:e.transitionSeed??o.seed}}function ei(t,e=null,n={}){if(!Jt[t]){console.warn("Efecto GPU no encontrado:",t);return}if(yn&&As(),Yn=e||Yn||Mr(),q){let a=q.currentEffect===t,i=q.running;q.setEffect(t,void 0,{transitionMs:a||!i?0:n.transitionMs??1e3,transitionType:n.transitionType,transitionEasing:n.transitionEasing,transitionDirection:n.transitionDirection,transitionSeed:n.transitionSeed}),q.show(),xn=q.fpsCounter}else{try{q=yr({container:Yn,effectName:t,quality:Qe()?"lite":"auto"})}catch(a){console.error("No se pudo iniciar el motor GPU:",a),q=null,typeof window<"u"&&typeof window.dispatchEvent=="function"&&window.dispatchEvent(new CustomEvent("uv:engine-unavailable",{detail:{effectName:t,error:a}}));return}xn=q.fpsCounter}Dt=null,ge=t,Je=q?.getScene?.()||B({effect:t,variant:Pe(t)}),Tt&&q&&q.stop()}function Ss(t,e=null){if(typeof p5>"u"){console.warn("p5.js no est\xE1 cargado \u2014 el visualizador requiere p5");return}if(ut[t]||(console.warn("Efecto no encontrado:",t),t="tunnel"),q&&q.hide(),Ar(),Ja(),!yn){yn=new p5(n=>{n.setup=function(){let a=n.createCanvas(window.innerWidth,window.innerHeight),i=Mr();a&&a.elt&&i&&a.elt.parentNode!==i&&i.appendChild(a.elt),mt=a&&a.elt?a.elt:null;let r=ws.isMobile?1:1.5;n.pixelDensity(Math.min(window.devicePixelRatio||1,r)),n.colorMode(n.HSB,360,100,100),n.stroke(255),n.noFill()},n.windowResized=function(){n.resizeCanvas(window.innerWidth,window.innerHeight)},Ja(),ge=t,Je=B({effect:t,variant:Pe(t)}),wr=n,Dt=ut[t](n),xn=Hn(),Oe=tr({targetFps:60,fpsCounter:xn,onFrame:()=>{Dt&&Dt.draw&&(Qn.variant=Je?.variant,Dt.draw(Qn))}}),Oe.start(),Tt&&Oe.stop(),n.draw=function(){}},e||Yn||null);return}Fr(t)}function Zn(t="tunnel",e=null){if(X(t)){ei(t,e);return}Ss(t,e)}function Fr(t,e={}){let n=X(t);if(!n&&!ut[t]){console.warn("Efecto no encontrado:",t);return}let a=Tr(t,e),i=X(ge);if(!!ge&&Za(i,n)&&a.transitionMs>0&&Sr(a),n){ei(t,null,a),Xn();return}if(!yn){Zn(t),Xn();return}q&&q.hide(),Ar(),Ja();let o=wr||yn;ge=t,Dt=ut[t](o),Je=B({effect:t,variant:Pe(t)}),Oe&&!Oe.isRunning()&&!Tt&&Oe.start(),Tt&&q&&q.stop(),Xn()}function ti(t,e={}){let n=B(t);if(!X(n.effect)&&!ut[n.effect])return console.warn("Efecto no encontrado:",n.effect),null;let a=Tr(n.effect,e),i=X(ge),r=X(n.effect);return r?(!!ge&&Za(i,r)&&a.transitionMs>0&&Sr(a),ei(n.effect,null,a),q&&q.setScene(n,a),ge=n.effect,Dt=null,Je=n,Xn(),n):(Fr(n.effect,a),ge=n.effect,Je=n,n)}function Jn(){return ge?X(ge)&&q?(Je=q.getScene(),Je):Je&&Je.effect===ge?B(Je):B({effect:ge,variant:Pe(ge)}):null}function Rr(t){return Tt=!!t,Tt?(q&&q.stop(),Oe&&Oe.stop()):X(ge)&&q?q.show():Oe&&Oe.start(),Tt}function kr(){return Tt}function Ft(t){return q?q.setParameters(t):[]}function tn(){return q?q.getParameters():{}}function Cr(){return q?q.getSchema():{}}function ea(){return q?q.getStats():null}function ni(){return q}function Pr(){return q?q.fpsCounter:xn}var ta=null,Lr=!1,na=null;function _r(t,e,n){if(ai(),!e||e.length===0){console.warn("No hay efectos disponibles para transici\xF3n");return}na=n,Lr=!0;let a=0;ta=setInterval(()=>{na&&(a=(a+1)%e.length,na(e[a]))},t)}function ai(){ta&&(clearInterval(ta),ta=null),Lr=!1,na=null}var ii=["1","2","3","4","5","6","7","8","9","0","-","="],Ts={tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",particles:"Part\xEDculas",waves:"Olas",fractal:"Fractal",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"Fractal Glitch",waveGlitch:"Wave Glitch",sacredGeometry:"Geometr\xEDa Sagrada",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang",fluidFields:"Fluid Fields",organicStructures:"Organic Structures",mathematicalForms:"Mathematical Forms",temporalVeil:"Temporal Veil"};function Nr(t,e,n,a={}){if(!t||!e)return null;let i={...Ts,...a.labels||{}},r=Object.keys(e),o=Array.isArray(a.order)&&a.order.length>0?a.order.filter(y=>r.includes(y)).concat(r.filter(y=>!a.order.includes(y))):r.sort(),s=Rs(),c=new Map,l=new Set(a.classicNames||[]);for(let y of o){let v=document.createElement("button");if(v.className=`thumb${l.has(y)?" is-classic":""}`,v.type="button",v.setAttribute("aria-label",i[y]||y),v.setAttribute("aria-pressed","false"),v.dataset.effectName=y,l.has(y)){let b=document.createElement("span");b.className="thumb-classic-badge",b.textContent="Cl\xE1sico",v.appendChild(b)}let g=ii[c.size];if(g){let b=document.createElement("span");b.className="thumb-key",b.textContent=g,v.appendChild(b)}let x=document.createElement("span");if(x.className="thumb-label",x.textContent=i[y]||y,v.appendChild(x),!s){let b=document.createElement("canvas");b.width=80,b.height=80,v.appendChild(b)}v.addEventListener("click",()=>n?.(y)),t.appendChild(v);let h=v.querySelector("canvas");if(c.set(y,{btn:v,preview:h}),h){let b=e[y],M=h.getContext("2d");if(M&&b)try{if(typeof b.preview=="function")b.preview(M,h.width,h.height,.6);else{let w=Ir(h),A=b(w);for(let S=0;S<4;S++)A.draw()}}catch{}}}let u=null,f=null,m=y=>{p(),f=y;let{preview:v}=c.get(y)||{},g=e[y];if(!v||!g)return;if(typeof g.preview=="function"){let S=v.getContext("2d"),R=0,P=D=>{if(f===y){try{g.preview(S,v.width,v.height,D/1e3)}catch{return}R=requestAnimationFrame(P)}};R=requestAnimationFrame(P),u=()=>{f=null,cancelAnimationFrame(R)};return}let x=Ir(v),h=g(x),b=0,M=1e3/5,w=0,A=S=>{if(f===y){if(S-b>=M){b=S;try{h.draw()}catch{return}}w=requestAnimationFrame(A)}};w=requestAnimationFrame(A),u=()=>{f=null,cancelAnimationFrame(w)}},p=()=>{u&&u(),u=null};return{highlight:y=>{if(c.has(y)){for(let[v,{btn:g}]of c)g.setAttribute("aria-pressed",v===y?"true":"false");m(y)}},stopPreview:p,getNames:()=>o,getKey:y=>{let v=o.indexOf(y);return v>=0&&v<ii.length?ii[v]:null},destroy:()=>{p(),t.innerHTML=""}}}function Ir(t){let e=t.getContext("2d"),n=t.width,a=t.height,i=()=>{},r={mode:"RGB",maxR:255,maxG:255,maxB:255},o={on:!1,r:0,g:0,b:0,a:255};return{width:n,height:a,background:(s,c)=>{let l=typeof c=="number"?c:255;e.fillStyle=`rgba(0, 0, 0, ${l/255})`,e.fillRect(0,0,n,a)},noFill:()=>{o.on=!1,e.fillStyle="transparent"},fill:(s,c,l,u)=>{o.on=!0,o.r=s,o.g=c,o.b=l,o.a=u??255,e.fillStyle=Br(r,s,c,l,o.a)},stroke:(s,c,l,u)=>{e.strokeStyle=Br(r,s,c,l,u??255)},strokeWeight:s=>{e.lineWidth=s},colorMode:(s,c,l,u)=>{r.mode=s,r.maxR=c??255,r.maxG=l??c??255,r.maxB=u??c??255},translate:(s,c)=>{e.translate(s,c)},push:()=>{e.save()},pop:()=>{e.restore()},rotate:s=>{e.rotate(s)},ellipse:(s,c,l,u)=>{e.beginPath(),e.ellipse(s,c,l/2,u/2,0,0,Math.PI*2),o.on&&e.fill(),e.stroke()},line:(s,c,l,u)=>{e.beginPath(),e.moveTo(s,c),e.lineTo(l,u),e.stroke()},point:(s,c)=>{e.fillRect(s,c,1,1)},rect:(s,c,l,u)=>{e.strokeRect(s,c,l,u),o.on&&e.fillRect(s,c,l,u)},beginShape:i,endShape:i,vertex:(s,c)=>{e.lineTo(s,c)},PI:Math.PI,TWO_PI:Math.PI*2,HALF_PI:Math.PI/2,HSB:"HSB",RGB:"RGB",DEGREES:"degrees",RADIANS:"radians",createCanvas:i}}function Br(t,e,n,a,i){let r=(o,s)=>s===255?o:o/s*255;return t.mode==="HSB"?Fs(e,n,a,i):`rgba(${r(e,t.maxR)}, ${r(n,t.maxG)}, ${r(a,t.maxB)}, ${i/255})`}function Fs(t,e,n,a){t=(t%360+360)%360/360,e=Math.min(1,Math.max(0,e/100));let i=Math.min(1,Math.max(0,n/100)),r=Math.floor(t*6),o=t*6-r,s=i*(1-e),c=i*(1-o*e),l=i*(1-(1-o)*e),u,f,m;switch(r%6){case 0:u=i,f=l,m=s;break;case 1:u=c,f=i,m=s;break;case 2:u=s,f=i,m=l;break;case 3:u=s,f=c,m=i;break;case 4:u=l,f=s,m=i;break;case 5:u=i,f=s,m=c;break}return`rgba(${Math.round(u*255)}, ${Math.round(f*255)}, ${Math.round(m*255)}, ${a/255})`}function Rs(){try{let t=navigator.deviceMemory;if(typeof t=="number"&&t<4)return!0;let e=navigator.hardwareConcurrency;if(typeof e=="number"&&e<4)return!0;let n=navigator.connection;if(n&&n.saveData)return!0}catch{}return!1}var Dr={play:["M8 5.5v13l11-6.5z"],pause:["M8 5v14","M16 5v14"],prev:["M18 6l-9 6 9 6z","M6 6v12"],next:["M6 6l9 6-9 6z","M18 6v12"],mic:["M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3z","M6 11a6 6 0 0 0 12 0","M12 17v4","M9 21h6"],camera:["M4 8h3l2-2h6l2 2h3v11H4z","M12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"],share:["M12 16V4","M7 9l5-5 5 5","M5 14v5h14v-5"],bookmark:["M6 4h12v17l-6-4-6 4z"],expand:["M4 9V4h5","M20 9V4h-5","M4 15v5h5","M20 15v5h-5"],collapse:["M9 4v5H4","M15 4v5h5","M9 20v-5H4","M15 20v-5h5"],chevron:["M8 10l4 4 4-4"],sliders:["M4 7h10","M18 7h2","M4 12h4","M12 12h8","M4 17h12","M20 17h0","M16 5v4","M10 10v4","M16 15v4"],cube:["M12 3l8 4.5v9L12 21l-8-4.5v-9z","M12 12l8-4.5","M12 12L4 7.5","M12 12v9"],wave:["M3 14c3 0 3-6 6-6s3 8 6 8 3-6 6-6"],circle:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],dice:["M5 5h14v14H5z","M9 9h.01","M15 9h.01","M12 12h.01","M9 15h.01","M15 15h.01"],reset:["M4 10a8 8 0 1 1 2 7","M4 4v6h6"],close:["M6 6l12 12","M18 6L6 18"],menu:["M4 7h16","M4 12h16","M4 17h16"],grid:["M4 4h6v6H4z","M14 4h6v6h-6z","M4 14h6v6H4z","M14 14h6v6h-6z"],info:["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z","M12 11v5","M12 8h.01"],moon:["M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"],trash:["M5 7h14","M9 7V5h6v2","M7 7l1 13h8l1-13"],sparkle:["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"],external:["M14 4h6v6","M20 4l-9 9","M11 5H5v14h14v-6"]};function ue(t,e=16){let n="http://www.w3.org/2000/svg",a=document.createElementNS(n,"svg");a.setAttribute("viewBox","0 0 24 24"),a.setAttribute("width",String(e)),a.setAttribute("height",String(e)),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),a.setAttribute("aria-hidden","true"),a.classList.add("uv-icon");let i=Dr[t]||Dr.circle;for(let r of i){let o=document.createElementNS(n,"path");o.setAttribute("d",r),a.appendChild(o)}return a}var ks=new Set(["seed"]),Or=["Forma","Movimiento","Apariencia","Comportamiento"],Cs={Forma:"cube",Movimiento:"wave",Apariencia:"circle",Comportamiento:"sliders"};function zr(t,{onChange:e=null,emptyText:n=null}={}){if(!t)return{refresh(){},destroy(){}};let a=document.createElement("div");a.className="uv-params-list",a.id="effect-params-list";let i=document.createElement("div");i.className="uv-params-actions";let r=document.createElement("button");r.type="button",r.className="uv-btn uv-btn-quiet",r.append(ue("reset",14),document.createTextNode("Reiniciar")),i.appendChild(r),t.append(a,i),t.hidden=!0;let o=null,s={};function c(){e&&e(tn())}function l(d,y,v){let g=document.createElement("div");g.className="uv-param-row";let x=document.createElement("label");x.textContent=y.label||d,x.htmlFor=`uv-param-${d}`;let h=document.createElement("input");h.type="range",h.id=`uv-param-${d}`,h.min=String(y.min??0),h.max=String(y.max??1),h.step=y.type==="int"?"1":"0.01",h.value=String(v),d==="hue"&&(h.dataset.kind="hue");let b=()=>{let w=Number(h.min)||0,A=Number(h.max)||1,S=A===w?0:(Number(h.value)-w)/(A-w)*100;h.style.setProperty("--fill",`${S}%`)};b();let M=document.createElement("span");return M.className="uv-param-value",M.textContent=y.type==="int"?String(v):Number(v).toFixed(2),h.addEventListener("input",()=>{let w=Number(h.value);Ft({[d]:w}),M.textContent=y.type==="int"?String(w):w.toFixed(2),b(),c()}),g.append(x,h,M),g}function u(d,y,v){let g=document.createElement("div");g.className="uv-param-row uv-param-toggle";let x=document.createElement("label");x.textContent=y.label||d,x.htmlFor=`uv-param-${d}`;let h=document.createElement("span");h.className="uv-switch";let b=document.createElement("input");b.type="checkbox",b.id=`uv-param-${d}`,b.checked=!!v;let M=document.createElement("span");return M.className="uv-switch-track",h.append(b,M),b.addEventListener("change",()=>{Ft({[d]:b.checked}),c()}),g.append(x,h),g}function f(d,y){let v=document.createElement("div");v.className="uv-param-row uv-param-seed";let g=document.createElement("label");g.textContent=d.label||"Seed";let x=document.createElement("span");x.className="uv-seed-value",x.textContent=String(y);let h=document.createElement("button");return h.type="button",h.className="uv-btn uv-btn-icon",h.title="Nueva seed",h.setAttribute("aria-label","Nueva seed"),h.appendChild(ue("dice",15)),h.addEventListener("click",()=>{let b=Math.floor(Math.random()*1e5);Ft({seed:b}),x.textContent=String(b),c()}),v.append(g,x,h),v}function m(d,y,v){let g=document.createElement("section");g.className="uv-param-group";let x=document.createElement("button");x.type="button",x.className="uv-param-group-head",x.setAttribute("aria-expanded","true"),x.append(ue(Cs[d]||"sliders",14));let h=document.createElement("span");h.textContent=d,x.appendChild(h),x.appendChild(ue("chevron",14));let b=document.createElement("div");b.className="uv-param-group-body";for(let[M,w]of y)w.type==="boolean"?b.appendChild(u(M,w,v[M]??w.default)):ks.has(M)?b.appendChild(f(w,v[M]??w.default)):b.appendChild(l(M,w,v[M]??w.default));return x.addEventListener("click",()=>{let M=x.getAttribute("aria-expanded")!=="false";x.setAttribute("aria-expanded",String(!M)),b.hidden=M}),g.append(x,b),g}function p(){a.innerHTML="",s=Cr();let d=tn(),y=Object.entries(s);if(i.hidden=y.length===0,y.length===0){let x=document.createElement("p");x.className="uv-params-empty",x.textContent=n||"Este efecto no expone par\xE1metros en vivo.",a.appendChild(x);return}let v=new Map;for(let[x,h]of y){let b=h.group||"Par\xE1metros";v.has(b)||v.set(b,[]),v.get(b).push([x,h])}let g=[...v.keys()].sort((x,h)=>{let b=Or.indexOf(x),M=Or.indexOf(h);return(b<0?99:b)-(M<0?99:M)});for(let x of g)a.appendChild(m(x,v.get(x),d))}return r.addEventListener("click",()=>{if(!o)return;let d={};for(let[y,v]of Object.entries(s))d[y]=v.default;Ft(d),p(),c()}),{refresh(d){if(o=d,!d||!X(d)){t.hidden=!0,a.innerHTML="",s={};return}t.hidden=!1,p()},getEffectName(){return o},destroy(){t.hidden=!0,a.innerHTML=""}}}var Ps=[{label:"Kick",path:"kick.depth",min:0,max:1.5,step:.01,digits:2},{label:"Retumbe",path:"kick.decaySec",min:.4,max:2.5,step:.05,digits:2},{label:"Sensibilidad",path:"kick.sensitivity",min:.2,max:3,step:.05,digits:2},{label:"Torsi\xF3n",path:"midFlow.twist",min:0,max:.6,step:.01,digits:2},{label:"Shimmer",path:"highShimmer.porosity",min:0,max:1.5,step:.01,digits:2},{label:"Volumen",path:"volume.exposure",min:0,max:.8,step:.01,digits:2},{label:"Din\xE1mica",path:"dynamics.autoGain",min:0,max:1,step:.01,digits:2}];function Ls(t,e){return e.split(".").reduce((n,a)=>n==null?n:n[a],t)}function Ur(t){if(!t)return{refresh(){}};let e=document.createElement("section");e.className="uv-audio-panel";let n=document.createElement("div");n.className="uv-audio-head",n.append(ue("wave",14));let a=document.createElement("span");a.textContent="Audio reactivo",n.appendChild(a);let i=document.createElement("button");i.type="button",i.className="uv-btn uv-btn-icon",i.title="Reiniciar audio",i.setAttribute("aria-label","Reiniciar audio"),i.appendChild(ue("reset",14)),i.addEventListener("click",()=>{bi(),h()}),n.appendChild(i),e.appendChild(n);let r=document.createElement("div");r.className="uv-audio-body",e.appendChild(r);function o(w,A,S,R){let P=document.createElement("div");P.className="uv-param-row uv-audio-row";let D=document.createElement("label");D.textContent=w;let z=document.createElement("select");z.className="uv-select";for(let[j,H]of A){let N=document.createElement("option");N.value=j,N.textContent=H,j===S&&(N.selected=!0),z.appendChild(N)}return z.addEventListener("change",()=>R(z.value)),P.append(D,z),r.appendChild(P),z}function s(w,A){let S=document.createElement("div");S.className="uv-param-row";let R=document.createElement("label");R.textContent=w.label;let P=document.createElement("input");P.type="range",P.min=String(w.min),P.max=String(w.max),P.step=String(w.step),P.value=String(A);let D=document.createElement("span");D.className="uv-param-value",D.textContent=Number(A).toFixed(w.digits);let z=()=>{let j=(Number(P.value)-w.min)/(w.max-w.min)*100;P.style.setProperty("--fill",`${j}%`)};z(),P.addEventListener("input",()=>{let j=Number(P.value);jt(w.path,j),D.textContent=j.toFixed(w.digits),z()}),S.append(R,P,D),r.appendChild(S)}let c=document.createElement("div");c.className="uv-param-row uv-audio-row";let l=document.createElement("label");l.textContent="BPM";let u=document.createElement("span");u.className="uv-bpm-wrap";let f=document.createElement("input");f.type="number",f.min="60",f.max="200",f.step="1",f.className="uv-number";let m=document.createElement("button");m.type="button",m.className="uv-btn uv-btn-quiet",m.textContent="Auto",u.append(f,m),c.append(l,u),r.appendChild(c);function p(){let w=J().sync?.bpm,A=typeof w!="number";f.value=String(A?J().sync?.fallbackBpm??128:w),f.disabled=A,m.textContent=A?"Auto":"Manual",m.classList.toggle("is-on",A),m.setAttribute("aria-pressed",String(A)),m.title=A?"BPM autom\xE1tico \xB7 click para fijar manual":"BPM manual \xB7 click para volver a autom\xE1tico"}f.addEventListener("change",()=>{let w=Math.max(60,Math.min(200,Number(f.value)||128));jt("sync.bpm",w),p()}),m.addEventListener("click",()=>{if(typeof J().sync?.bpm=="number")jt("sync.bpm","auto");else{let A=De().bpm||J().sync?.fallbackBpm||128;jt("sync.bpm",Math.round(A))}p()});let d=document.createElement("div");d.className="uv-audio-status";let y=document.createElement("span");y.className="uv-audio-status-text";let v=document.createElement("span");v.className="uv-phase-track";let g=document.createElement("span");g.className="uv-phase-fill",v.appendChild(g);let x=document.createElement("span");x.className="uv-kick-dot",d.append(x,y,v),e.appendChild(d);function h(){r.replaceChildren(),p();let w=J().sync?.mode||"grid";o("Sincron\xEDa",[["grid","Grilla 4/4"],["kick","Kick real"],["off","Off"]],w,A=>jt("sync.mode",A)),r.appendChild(c);for(let A of Ps)s(A,Number(Ls(J(),A.path)??A.min));p()}t.appendChild(e),h();let b=0;function M(){let w=performance.now();if(w-b<120)return;b=w;let A=De(),S=A.syncMode==="grid"?"4/4":A.syncMode==="kick"?"kick":"off",R=A.bpm?Math.round(A.bpm):"\u2014",P=Math.round((A.tempoConfidence||0)*100);y.textContent=`${S} \xB7 ${R} BPM \xB7 ${P}%`,g.style.width=`${Math.max(0,Math.min(1,A.beatPhase||0))*100}%`,x.style.transform=`scale(${1+Math.min(1.4,A.kick||0)*.9})`,x.classList.toggle("is-hit",(A.kick||0)>.35)}return{refresh:M,rebuild:h}}var En=42;function Vr(t){if(!t)return{start(){},stop(){}};let e=156,n=34,a=Math.min(window.devicePixelRatio||1,2);t.width=Math.round(e*a),t.height=Math.round(n*a),t.style.width=`${e}px`,t.style.height=`${n}px`;let i=t.getContext("2d");if(!i)return{start(){},stop(){}};i.scale(a,a);let r=new Float32Array(En),o=0,s=!1,c=0;function l(f){return f<.3?"187, 140, 255":f<.68?"137, 176, 255":"226, 221, 242"}function u(f){if(!s||(o=requestAnimationFrame(u),f-c<24))return;c=f;let m=Ei(),p=De(),d=!!m&&p.enabled,y=e,v=n;i.clearRect(0,0,y,v);let g=1.4,x=(y-g*(En-1))/En,h=v-1;for(let S=0;S<En;S++){let R=S/(En-1),P=Math.pow(R,1.9),D=m?Math.min(m.length-1,Math.floor(P*m.length*.58)+1):0,z=m?m[D]/255:0;d&&(z=Math.pow(z,.78)),r[S]=Math.max(z,r[S]*.9);let j=Math.max(d?1.2:.8,z*(v-4)),H=S*(x+g),N=l(R);if(i.fillStyle=`rgba(${N}, ${d?.78:.22})`,i.fillRect(H,h-j,x,j),d&&r[S]>.04){let _=h-r[S]*(v-4);i.fillStyle=`rgba(${N}, 0.95)`,i.fillRect(H,Math.max(0,_-1),x,1)}}let b=v-4,M=["187, 140, 255","137, 176, 255","226, 221, 242"],w=[p.bass,p.mid,p.high],A=y/3;for(let S=0;S<3;S++){i.fillStyle="rgba(255, 255, 255, 0.08)",i.fillRect(S*A,b,A-2,2);let R=d?Math.min(1,w[S]/1.2):0;i.fillStyle=`rgba(${M[S]}, ${d?.95:.2})`,i.fillRect(S*A,b,Math.max(0,(A-2)*R),2)}}return{start(){s||(s=!0,c=0,o=requestAnimationFrame(u))},stop(){s=!1,o&&cancelAnimationFrame(o),o=0},destroy(){this.stop(),i.clearRect(0,0,e,n)}}}var Gr="umbral-vision:presets",zt={data:[],warned:!1};function _s(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function Is(t){if(!t||typeof t!="object")return null;let e=t.state&&typeof t.state=="object"?t.state:{},n;try{n=e.scene?St(e.scene):bn(e,{id:t.id,name:t.name,createdAt:t.createdAt})}catch{return null}let a=t.id||n.id,i=B({...n,id:a,name:t.name||n.name,createdAt:t.createdAt||n.createdAt,updatedAt:n.updatedAt||t.createdAt||new Date().toISOString()});return{...t,id:a,name:t.name||i.name,createdAt:t.createdAt||i.createdAt,state:{...e,effect:e.effect||i.effect,interval:e.interval??null,audioEnabled:!!e.audioEnabled,params:e.params===void 0?null:e.params,scene:i}}}function Hr(){return[...ia()].sort((e,n)=>String(n.createdAt).localeCompare(String(e.createdAt)))}function ri(t,e){if(!t||!e)return null;let n=String(t).trim();if(!n)return null;let a=ia(),i=e.presetId||_s(),r=e.scene?St(e.scene):bn(e,{id:i,name:n}),o=B({...r,id:i,name:n,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}),s={id:i,name:n,state:{effect:e.effect||o.effect,interval:e.interval??null,audioEnabled:!!e.audioEnabled,params:e.params===void 0?null:e.params,scene:o},createdAt:o.createdAt},c=a.findIndex(l=>l.id===i);return c>=0?a[c]=s:a.push(s),oi(a),s}function aa(t,e,n={}){return e?ri(t,{effect:e.effect,interval:n.interval??null,audioEnabled:!!n.audioEnabled,params:Kn(e),scene:e,presetId:e.id}):null}function qr(t){let e=ia(),n=e.findIndex(a=>a.id===t);return n<0?!1:(e.splice(n,1),oi(e),!0)}function wn(){return ia().map(t=>t.state?.scene).filter(Boolean)}function ia(){let t=[];try{let n=localStorage.getItem(Gr);if(n){let a=JSON.parse(n);Array.isArray(a)&&(t=a)}}catch{return zt.data.slice()}let e=t.map(Is).filter(Boolean);try{let n=JSON.stringify(t),a=JSON.stringify(e);t.length&&n!==a&&oi(e)}catch{}return zt.data=e.slice(),e}function oi(t){try{localStorage.setItem(Gr,JSON.stringify(t)),zt.data=t.slice(),zt.warned=!1}catch{zt.data=t.slice(),zt.warned||(zt.warned=!0,typeof window<"u"&&window.dispatchEvent(new CustomEvent("uv:toast",{detail:{text:"Los presets no persistir\xE1n al cerrar esta ventana",duration:3500}})))}}var $r="umbral-vision-pack",jr=1;function Wr(t,{name:e="Umbral Vision",includeThumbnails:n=!1}={}){let a=(t||[]).map(i=>{let r=B(i),o={id:r.id,scene:r};return n&&i.thumbnail&&(o.thumbnail=i.thumbnail),o});return{format:$r,version:jr,name:String(e||"Umbral Vision"),createdAt:new Date().toISOString(),count:a.length,scenes:a}}function Kr(t){return JSON.stringify(t,null,2)}function Bs(t){let e=typeof t=="string"?JSON.parse(t):t;if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Pack inv\xE1lido: se esperaba un objeto");if(e.format!==$r)throw new Error(`Pack inv\xE1lido: formato "${e.format||"desconocido"}"`);if(Number(e.version)>jr)throw new Error(`Pack con versi\xF3n ${e.version} no soportada`);if(!Array.isArray(e.scenes))throw new Error("Pack inv\xE1lido: falta la lista de escenas");return e}function Yr(t,e=[]){let n=Bs(t),a=new Set(e.map(String)),i=[],r=[],o=[];for(let s of n.scenes)try{let c=s&&s.scene?s.scene:s,l=St(c),u=l.id||Mt("imp");if(a.has(String(u))){r.push(u);continue}let f=B({...l,id:u,thumbnail:void 0});i.push(f),a.add(String(u))}catch(c){o.push({item:s,error:c.message})}return{pack:{name:n.name,version:n.version},added:i.length,skipped:r.length,failed:o.length,scenes:i,skippedIds:r,errors:o}}var si=[{name:"abyss",hue:.56,saturation:.9},{name:"ember",hue:.05,saturation:.95},{name:"acid",hue:.22,saturation:.85},{name:"ultraviolet",hue:.78,saturation:.95},{name:"ice",hue:.48,saturation:.7},{name:"blood",hue:.98,saturation:.9},{name:"sand",hue:.11,saturation:.65}],li=Object.freeze({fluidFields:{variants:["membrane","torus","ribbon","smoke","swarm","vortex"],params:{density:{min:.55,max:1,default:.9,sigma:.09},speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.35,max:1.1,default:.62,sigma:.14},complexity:{min:.3,max:1,default:.62,sigma:.13},turbulence:{min:.2,max:1.2,default:.55,sigma:.16},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.45,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.68,sigma:.22},particleSize:{min:.7,max:1.8,default:1,sigma:.18},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.98,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},organicStructures:{variants:["knot"],params:{speed:{min:.6,max:1.8,default:1,sigma:.16},amplitude:{min:.08,max:.6,default:.26,sigma:.09},frequency:{min:.6,max:3,default:1.35,sigma:.35},twist:{min:0,max:1,default:.2,sigma:.2},hue:{min:0,max:1,default:.53,sigma:.16},saturation:{min:.45,max:1,default:.95,sigma:.08},glow:{min:.4,max:2,default:.95,sigma:.24},opacity:{min:.35,max:1,default:.85,sigma:.12},bloom:{min:.3,max:1.8,default:.85,sigma:.22},exposure:{min:.6,max:1.5,default:.95,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},mathematicalForms:{variants:["mandelbulb"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},power:{min:4,max:11,default:7.6,sigma:1.1},warp:{min:0,max:1.2,default:.35,sigma:.2},detail:{min:.25,max:.9,default:.55,sigma:.14},hue:{min:0,max:1,default:.58,sigma:.16},saturation:{min:.4,max:1,default:.85,sigma:.1},glow:{min:.4,max:2,default:.95,sigma:.24},bloom:{min:.2,max:1.6,default:.58,sigma:.2},exposure:{min:.55,max:1.4,default:.88,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},temporalSystems:{variants:["veil","echo","smear","tunnel","datamosh"],params:{speed:{min:.5,max:1.8,default:1,sigma:.16},decay:{min:.82,max:.985,default:.93,sigma:.025},zoom:{min:.2,max:.9,default:.55,sigma:.14},rotation:{min:-.8,max:.8,default:.45,sigma:.2},warp:{min:.1,max:1.2,default:.55,sigma:.18},density:{min:.1,max:.9,default:.3,sigma:.12},hue:{min:0,max:1,default:.62,sigma:.16},saturation:{min:.4,max:1,default:.9,sigma:.1},glow:{min:.4,max:2,default:.85,sigma:.22},bloom:{min:.25,max:1.8,default:.7,sigma:.2},exposure:{min:.6,max:1.5,default:.95,sigma:.15},audio:{min:.6,max:1,default:1,sigma:.08}}},kineticGeometry:{variants:["tunnel","spiral","mandala","sacred","flower","lineLattice"],params:{pattern:{min:0,max:2,default:1,sigma:.7},layers:{min:1,max:6,default:4,sigma:1.1},points:{min:4,max:32,default:6,sigma:3.5},density:{min:.35,max:1,default:.92,sigma:.12},speed:{min:.3,max:2,default:1,sigma:.22},complexity:{min:0,max:1,default:.55,sigma:.18},lineWidth:{min:.4,max:2.4,default:1.45,sigma:.3},hue:{min:0,max:1,default:.56,sigma:.16},saturation:{min:.2,max:1,default:.55,sigma:.16},glow:{min:.4,max:2.4,default:1.25,sigma:.3},bloom:{min:.3,max:1.8,default:.92,sigma:.24},exposure:{min:.6,max:1.5,default:1,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}},fractalGrowth:{variants:["tree","glitch","coral","tendril","lightning"],params:{branches:{min:3,max:8,default:6,sigma:1.4},depth:{min:4,max:8,default:7,sigma:1.2},spread:{min:.3,max:1.4,default:.8,sigma:.2},complexity:{min:.2,max:1,default:.7,sigma:.16},speed:{min:.4,max:2,default:1,sigma:.2},lineWidth:{min:.5,max:2.2,default:1,sigma:.28},hue:{min:0,max:1,default:.72,sigma:.14},saturation:{min:.25,max:1,default:.65,sigma:.14},glow:{min:.5,max:2.4,default:1.2,sigma:.3},bloom:{min:.3,max:1.8,default:.9,sigma:.24},exposure:{min:.6,max:1.5,default:1,sigma:.16},audio:{min:.6,max:1,default:1,sigma:.08}}}}),Ns={bloom:{min:.25,max:1.8,default:.8,sigma:.2},exposure:{min:.65,max:1.4,default:.98,sigma:.14},vignette:{min:.25,max:.8,default:.55,sigma:.1},grain:{min:.008,max:.06,default:.028,sigma:.01},aberration:{min:.002,max:.035,default:.014,sigma:.006},feedback:{min:.08,max:.55,default:.25,sigma:.08},feedbackDecay:{min:.86,max:.975,default:.92,sigma:.02}};function Ut(t,e,n){return Math.min(n,Math.max(e,t))}function Xr(t){let e=0,n=0;for(;e===0;)e=t();for(;n===0;)n=t();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*n)}function Qr(t,e,n=null){let a=Number.isFinite(n)?n:e.default;return t()<.3?e.min+t()*(e.max-e.min):Ut(a+Xr(t)*e.sigma,e.min,e.max)}function Ds(t){let e=si[Math.floor(t()*si.length)]||si[0];return{mode:"named",name:e.name,hue:Ut(e.hue+(t()-.5)*.12,0,1),saturation:Ut(e.saturation+(t()-.5)*.18,.25,1)}}function Os(t){let e={};for(let[n,a]of Object.entries(Ns))e[n]=Qr(t,a);return e}function ci(t){return t?Object.entries(t.variants).filter(([,e])=>e.implemented!==!1).map(([e])=>e):[]}function zs(t,e){if(e)return en(e);let a=vn({includeClassics:!1}).filter(i=>ci(i).length>0);return a[Math.floor(t()*a.length)]||a[0]||null}function ra(t={}){let e=Number.isFinite(t.seed)?t.seed>>>0:At(),n=t.rng||Te(e),a=zs(n,t.familyId);if(!a)throw new Error("No hay familias disponibles para samplear");let i=ci(a),r=t.variantId&&a.variants[t.variantId]?t.variantId:i[Math.floor(n()*i.length)]||a.defaultVariant,o=Nt(a.id,r),s=li[a.id]||{params:{}},c={};for(let[u,f]of Object.entries(s.params||{}))c[u]=Qr(n,f);let l=B({id:Mt("gen"),name:t.name||"",origin:"generated",effect:o.effect,variant:r,seed:e,params:c,palette:Ds(n),post:Os(n),drift:{enabled:!0,rates:{hue:.004+n()*.02,warp:.004+n()*.025}},tags:[a.id,r]});return Zr(l)}function Zr(t){let e=B(t),n=Jr(e),a=li[n]||{params:{}},i={...e.params};for(let[r,o]of Object.entries(a.params||{}))Number.isFinite(Number(i[r]))?i[r]=Ut(Number(i[r]),o.min,o.max):i[r]=o.default;return Number.isFinite(i.saturation)&&i.saturation<.2&&(i.saturation=.35),Number.isFinite(i.exposure)&&Number.isFinite(i.bloom)&&i.exposure*(1+i.bloom)<.55&&(i.exposure=Math.max(.7,i.exposure),i.bloom=Math.max(.35,i.bloom)),B({...e,params:i})}function Jr(t){return wt(t)||t.tags?.[0]||null}function oa(t,e={}){let n=B(t),a=Number.isFinite(e.seed)?e.seed>>>0:At(),i=e.rng||Te(a),r=Jr(n),o=en(r),s=li[r]||{params:{}},c=Math.max(.05,Math.min(1,Number(e.strength??.35))),l=Object.keys(s.params||{}),u=Array.isArray(e.genes)&&e.genes.length?e.genes.filter(v=>l.includes(v)):[],f=u.length?u:l.filter(()=>i()<.35).slice(0,3),m={...n.params};for(let v of f){let g=s.params[v],x=Number.isFinite(Number(m[v]))?Number(m[v]):g.default;m[v]=Ut(x+Xr(i)*g.sigma*c,g.min,g.max)}let p=n.variant;if(e.allowVariantChange&&o){let v=ci(o).filter(g=>g!==n.variant);v.length&&i()<.25&&(p=v[Math.floor(i()*v.length)])}let d=o?Nt(o.id,p):null,y={...n.palette,hue:Ut(n.palette.hue+(i()-.5)*.08,0,1),saturation:Ut(n.palette.saturation+(i()-.5)*.1,.25,1)};return Zr(B({...n,id:Mt("mut"),name:e.name||"",origin:"mutated",parentId:n.id,effect:d?d.effect:n.effect,variant:p,seed:a,params:m,palette:y,tags:[r,p].filter(Boolean)}))}var An=Object.freeze(["curated","generative","hybrid"]);function eo(t){return An.includes(t)}function Us({bpm:t,beatPhase:e,beatsPerBar:n=4,phraseBars:a=1}={}){let i=Number(t);if(!Number.isFinite(i)||i<=0)return null;let r=Number.isFinite(Number(e))?Math.min(.999,Math.max(0,Number(e))):0,o=60/i,s=Math.max(1,Number(n)||4)*Math.max(1,Number(a)||1);return(1-r+(s-1))*o}function to(t,e=()=>1,n=Math.random){if(!t||t.length===0)return null;let a=0,i=t.map(o=>{let s=Math.max(0,Number(e(o))||0);return a+=s,s});if(a<=0)return t[Math.floor(n()*t.length)];let r=n()*a;for(let o=0;o<t.length;o++)if(r-=i[o],r<=0)return t[o];return t[t.length-1]}function ui(t){return t?.id||null}function no(t={}){let e=t.rng||Te(At()),n={sampleScene:t.sampler?.sampleScene||ra,mutateScene:t.sampler?.mutateScene||oa},a=eo(t.mode)?t.mode:"hybrid",i=(t.scenes||[]).map(d=>B(d)),r=Math.max(0,Number(t.noRepeatWindow??10)),o={curated:Math.max(0,Number(t.weights?.curated??.3)),generated:Math.max(0,Number(t.weights?.generated??.7))},s=[],c=null;function l(d){let y=ui(d);for(s.push(y);s.length>r;)s.shift()}function u(){let d=new Set(s),y=i.filter(v=>!d.has(ui(v)));return y.length?y:i}function f(){let d=u();return to(d,y=>y.favorite?2.5:1,e)}function m(){let d=u(),y=d.length&&e()<.45?to(d,v=>v.favorite?2.5:1,e):c;return y&&e()<.65?n.mutateScene(y,{seed:At()+Math.floor(e()*1e5)>>>0,allowVariantChange:!0}):n.sampleScene({seed:At()+Math.floor(e()*1e5)>>>0})}function p(){let d=null;if(a==="curated"?d=f():a==="generative"?d=m():d=i.length>0&&e()<o.curated/Math.max(1e-4,o.curated+o.generated)?f():m(),!d){if(a==="curated")return null;d=n.sampleScene({seed:At()+Math.floor(e()*1e5)>>>0})}return d=B(d),l(d),c=d,d}return{get mode(){return a},setMode(d){return eo(d)&&(a=d),a},get scenes(){return i.slice()},setScenes(d){i=(d||[]).map(y=>B(y))},addScene(d){i.push(B(d))},get noRepeatWindow(){return r},setNoRepeatWindow(d){for(r=Math.max(0,Number(d)||0);s.length>r;)s.shift()},get weights(){return{...o}},setWeights(d){o={curated:Math.max(0,Number(d?.curated??o.curated)),generated:Math.max(0,Number(d?.generated??o.generated))}},get history(){return s.slice()},get last(){return c},next:p,nextDelay(d=null){return d?Us({bpm:d.bpm,beatPhase:d.beatPhase,beatsPerBar:4,phraseBars:1}):null},getState(){return{mode:a,scenes:i.length,noRepeatWindow:r,weights:{...o},history:s.slice(),lastId:ui(c)}}}}function ao({playlist:t,onScene:e,intervalMs:n=1e4,getAudio:a=()=>null,setTimeoutFn:i=typeof setTimeout=="function"?setTimeout:null,clearTimeoutFn:r=typeof clearTimeout=="function"?clearTimeout:null}={}){if(!t||typeof e!="function")throw new Error("createSceneScheduler requiere playlist y onScene");let o=0,s=!1,c=Math.max(0,Number(n)||0);function l(f){!s||!i||(o=i(()=>{if(!s)return;let m=t.next();m&&e(m),u()},Math.max(0,f)))}function u(){if(!s)return;let f=a(),m=f?t.nextDelay(f):null,p=m!=null?m*1e3:c;l(p)}return{start(){s||(s=!0,u())},stop(){s=!1,o&&r&&r(o),o=0},setIntervalMs(f){c=Math.max(0,Number(f)||0),s&&(o&&r&&r(o),u())},get intervalMs(){return c},get running(){return s},tickNow(){let f=t.next();return f&&e(f),f}}}var di=Object.freeze(["natural","nocturne"]),io=Object.freeze({natural:"Natural",nocturne:"Nocturne"}),mi=Object.freeze({natural:Object.freeze({id:"natural",palette:{mode:"procedural"},post:Object.freeze({duotone:0,bloom:le.bloom,grain:le.grain,vignette:le.vignette,aberration:le.aberration,feedback:le.feedback,feedbackDecay:le.feedbackDecay})}),nocturne:Object.freeze({id:"nocturne",palette:{mode:"nocturne"},post:Object.freeze({duotone:1,duotoneShadow:[.01,.008,.02],duotoneMid:[.4,.34,.58],duotoneHighlight:[.98,.97,1],bloom:.92,grain:.04,vignette:.66,aberration:.012,feedback:.2,feedbackDecay:.9})})});function Vs(t){return Object.prototype.hasOwnProperty.call(mi,t)?mi[t]:mi.natural}function Gs(t){return di.includes(t)}function ro(t,e){let n=B(t),a=Vs(e);return a.id==="natural"?B({...n,palette:{...n.palette,mode:"procedural"},post:{...le}}):B({...n,palette:{...n.palette,mode:a.id},post:{...n.post,...a.post}})}function sa(t){let e=t?.palette?.mode;return Gs(e)?e:"natural"}var Hs={curated:"Curado",generative:"Generativo",hybrid:"H\xEDbrido"};function $(t,e,n){let a=document.createElement(t);return e&&(a.className=e),n!=null&&(a.textContent=n),a}function oo(t,e={}){if(!t)return{refresh(){},destroy(){},setMode(){},get elements(){return{}}};let n=e.isFamilyAvailable||(()=>!0),a=()=>{let _=vn({includeClassics:!0}).find(L=>n(L));return _?_.id:"fluidFields"};t.classList.add("uv-scene-controls"),t.replaceChildren();let i=$("div","uv-scene-head");i.append(ue("grid",14)),i.append($("span",null,"Escena"));let r=$("span","uv-badge uv-badge-classic","Cl\xE1sico");r.hidden=!0,i.append(r),t.append(i);let o=$("label","uv-scene-row");o.append($("span",null,"Modo"));let s=$("select","uv-select");s.id="uv-playback-mode";for(let _ of An){let L=$("option",null,Hs[_]||_);L.value=_,s.append(L)}o.append(s),t.append(o);let c=$("label","uv-scene-row");c.append($("span",null,"Familia"));let l=$("select","uv-select");l.id="uv-family-select";for(let _ of vn({includeClassics:!0})){let L=n(_),V=$("option",null,L?_.label:`${_.label} (requiere WebGL 2)`);V.value=_.id,V.disabled=!L,l.append(V)}c.append(l),t.append(c);let u=$("label","uv-scene-row");u.append($("span",null,"Variante"));let f=$("select","uv-select");f.id="uv-variant-select",u.append(f),t.append(u);let m=$("label","uv-scene-row");m.append($("span",null,"Transici\xF3n"));let p=$("select","uv-select");p.id="uv-transition-type";let d=$("option",null,"Auto");d.value="auto",p.append(d);for(let _ of lr){let L=$("option",null,cr[_]||_);L.value=_,p.append(L)}m.append(p),t.append(m);let y=$("label","uv-scene-row");y.append($("span",null,"Estilo"));let v=$("select","uv-select");v.id="uv-style-select";for(let _ of di){let L=$("option",null,io[_]||_);L.value=_,v.append(L)}y.append(v),t.append(y);let g=$("div","uv-scene-actions"),x=$("button","uv-btn","Generar");x.type="button",x.id="uv-generate";let h=$("button","uv-btn","Mutar");h.type="button",h.id="uv-mutate";let b=$("button","uv-btn uv-btn-quiet","Guardar escena");b.type="button",b.id="uv-save-scene",g.append(x,h,b),t.append(g);let M=$("p","uv-scene-status","");M.id="uv-scene-status",t.append(M);let w=$("div","uv-scene-history-head");w.append($("span",null,"Historial"));let A=$("span","uv-scene-history-count","0");w.append(A),t.append(w);let S=$("div","uv-scene-history");S.id="uv-scene-history",t.append(S);let R={},P=-1;function D(_){let L=Re[_];return L?Object.entries(L.variants).map(([V,Y])=>({id:V,...Y})):[]}function z(_,L){f.replaceChildren();for(let Y of D(_)){let re=$("option",null,Y.implemented===!1?`${Y.label} (pr\xF3x.)`:Y.label);re.value=Y.id,Y.implemented===!1&&(re.disabled=!0),f.append(re)}let V=Re[_]?.defaultVariant;f.value=D(_).some(Y=>Y.id===L)?L:V}function j(){let _=l.value,L=f.value,V=Nt(_,L);return{familyId:_,variantId:L,effect:V?.effect||""}}function H(_){let L=Array.isArray(_)?_:[];if(L.length===P&&L.length>0,P=L.length,A.textContent=String(L.length),S.replaceChildren(),!L.length){S.append($("p","uv-scene-empty","Todav\xEDa no hay escenas en el historial."));return}for(let V of L.slice(0,12)){let Y=$("div","uv-scene-history-row"),re=$("button","uv-scene-history-open");re.type="button",re.dataset.sceneId=V.id;let oe=V.scene||{},ne=$("span","uv-scene-history-thumb");if(V.thumbnail){let fe=document.createElement("img");fe.src=V.thumbnail,fe.alt="",fe.loading="lazy",ne.append(fe)}let ee=$("span","uv-scene-history-copy");ee.append($("b",null,oe.name||`${oe.effect||"escena"} \xB7 ${oe.variant||"\u2014"}`));let me=oe.origin==="generated"?"generada":oe.origin==="mutated"?"mutada":"guardada";ee.append($("span",null,`${me} \xB7 ${new Date(V.at||Date.now()).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})}`)),re.append(ne,ee),re.addEventListener("click",()=>e.onHistorySelect?.(V.id));let de=$("button","uv-btn uv-btn-icon","");de.type="button",de.title="Promover a preset",de.setAttribute("aria-label","Promover a preset"),de.append(ue("bookmark",14)),de.addEventListener("click",()=>e.onHistorySave?.(V.id)),Y.append(re,de),S.append(Y)}}function N(_={}){R=_||{};let L=R.scene||null;R.mode&&An.includes(R.mode)&&(s.value=R.mode),p.value=R.transitionType||"auto",v.value=R.styleId||"natural";let V=R.familyId||(L?wt(L):null)||l.value||"fluidFields";(!Re[V]||!n(Re[V]))&&(V=a()),Re[V]&&(l.value=V),z(V,R.variantId||L?.variant||Re[V]?.defaultVariant);let Y=V==="classics";r.hidden=!Y,M.textContent=L?`${L.effect} \xB7 ${L.variant} \xB7 seed ${L.seed}`:"Sin escena activa",R.history&&H(R.history)}return s.addEventListener("change",()=>e.onModeChange?.(s.value)),l.addEventListener("change",()=>{z(l.value,Re[l.value]?.defaultVariant),r.hidden=l.value!=="classics",e.onSelect?.(j())}),f.addEventListener("change",()=>e.onSelect?.(j())),p.addEventListener("change",()=>e.onTransitionChange?.(p.value)),v.addEventListener("change",()=>e.onStyleChange?.(v.value)),x.addEventListener("click",()=>e.onGenerate?.()),h.addEventListener("click",()=>e.onMutate?.()),b.addEventListener("click",()=>e.onSave?.()),N(e.getState?.()||{}),{refresh:N,setMode(_){An.includes(_)&&(s.value=_)},renderHistory:H,getSelection:j,get elements(){return{root:t,modeSelect:s,familySelect:l,variantSelect:f,transitionSelect:p,styleSelect:v,generateBtn:x,mutateBtn:h,saveBtn:b,status:M,historyList:S,classicBadge:r}},destroy(){t.replaceChildren(),t.classList.remove("uv-scene-controls")}}}var qs="umbral-vision:scene-history";function $s(t){try{if(typeof localStorage>"u")return[];let e=localStorage.getItem(t);if(!e)return[];let n=JSON.parse(e);return Array.isArray(n)?n:[]}catch{return[]}}function js(t,e){try{return typeof localStorage>"u"?!1:(localStorage.setItem(t,JSON.stringify(e)),!0)}catch{return!1}}function so(t={}){let e=Math.max(1,Number(t.limit??30)),n=t.storageKey||qs,a=t.persist!==!1,i=t.thumbnailStore||null,r=[];a&&(r=$s(n).map(b=>{try{let M=St(b.scene||b);return{id:b.id||M.id,scene:M,at:b.at||Date.now(),hasThumbnail:!!b.hasThumbnail}}catch{return null}}).filter(Boolean).slice(0,e));function o(){a&&js(n,r.map(h=>({id:h.id,scene:h.scene,at:h.at,hasThumbnail:!!h.hasThumbnail})))}function s(){r.length>e&&(r=r.slice(0,e))}function c({withThumbnails:h=!1}={}){return r.map(b=>({id:b.id,scene:B(b.scene),at:b.at,hasThumbnail:!!b.hasThumbnail,thumbnail:h?b.thumbnail||null:void 0}))}function l(h){let b=r.find(M=>M.id===h);return b?{...b,scene:B(b.scene)}:null}function u(h,{thumbnail:b=null,at:M=Date.now()}={}){let w=B(h),A={id:w.id||Mt("hist"),scene:w,at:M,hasThumbnail:!!b,thumbnail:b};return r.unshift(A),s(),o(),b&&i&&Promise.resolve(i.put(A.id,b,{sceneId:A.id})).catch(()=>{}),{...A,scene:B(A.scene)}}let f=u;async function m(h){let b=r.find(M=>M.id===h);if(b?.thumbnail)return b.thumbnail;if(!i)return null;try{return await i.get(h)}catch{return null}}function p(h,b){let M=r.find(w=>w.id===h);return!M||!b?!1:(M.thumbnail=b,M.hasThumbnail=!0,o(),i&&Promise.resolve(i.put(M.id,b,{sceneId:M.id})).catch(()=>{}),!0)}async function d({limit:h=e}={}){if(!i)return 0;let b=r.slice(0,Math.max(0,Number(h)||0)).filter(w=>w.hasThumbnail&&!w.thumbnail),M=0;return await Promise.all(b.map(async w=>{try{let A=await i.get(w.id);A&&(w.thumbnail=A,M++)}catch{}})),M}function y(h){let b=r.findIndex(M=>M.id===h);return b<0?!1:(r.splice(b,1),o(),i&&Promise.resolve(i.delete(h)).catch(()=>{}),!0)}function v(){r=[],o(),i&&Promise.resolve(i.clear()).catch(()=>{})}function g(h,b){let M=r.find(A=>A.id===h);if(!M)return null;let w=String(b||"").trim();return B({...M.scene,name:w||M.scene.name,updatedAt:new Date().toISOString()})}function x(){return{limit:e,entries:r.length,withThumbnail:r.filter(h=>h.hasThumbnail).length}}return{push:u,capture:f,list:c,get:l,getThumbnail:m,attachThumbnail:p,hydrateThumbnails:d,remove:y,clear:v,promote:g,stats:x,get limit(){return e}}}var Ws="umbral-vision";var ze="thumbnails";function lo(t){return new Promise((e,n)=>{t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error||new Error("IndexedDB request failed"))})}function Mn(t){return new Promise((e,n)=>{t.oncomplete=()=>e(),t.onerror=()=>n(t.error||new Error("IndexedDB transaction failed")),t.onabort=()=>n(t.error||new Error("IndexedDB transaction aborted"))})}function Ks(t){return t==null?0:typeof t=="string"?t.length*2:t.size!=null?Number(t.size)||0:t.byteLength!=null&&Number(t.byteLength)||0}function co(t={}){let e=t.indexedDB!==void 0?t.indexedDB:globalThis.indexedDB||null,n=Math.max(0,Number(t.maxBytes??20*1024*1024)),a=Math.max(1,Number(t.maxEntries??120)),i=new Map,r=null,o=!1,s=!!e;async function c(){if(o)return r;if(o=!0,!e)return null;try{return r=await new Promise((g,x)=>{let h=e.open(Ws,1);h.onupgradeneeded=()=>{let b=h.result;b.objectStoreNames.contains(ze)||b.createObjectStore(ze,{keyPath:"key"}).createIndex("at","at")},h.onsuccess=()=>g(h.result),h.onerror=()=>x(h.error||new Error("IndexedDB open failed"))}),r}catch{return s=!1,r=null,null}}async function l(){if(!s)return[...i.values()];let g=await c();if(!g)return[...i.values()];try{let x=g.transaction(ze,"readonly"),h=x.objectStore(ze),b=await lo(h.getAll());return await Mn(x),Array.isArray(b)?b:[]}catch{return s=!1,[...i.values()]}}async function u(){let g=await l();g.sort((b,M)=>Number(M.at||0)-Number(b.at||0));let x=g.reduce((b,M)=>b+Number(M.size||0),0),h=[];for(let b of g)h.length>=a||x>n&&h.length>0?(x-=Number(b.size||0),await p(b.key)):x>n&&h.length===0?await p(b.key):h.push(b);return h.length}async function f(g,x,h={}){if(!g)return!1;let b=Ks(x);if(b>n)return!1;let M={key:String(g),data:x,size:b,at:Date.now(),sceneId:h.sceneId||null};if(!s)return i.set(M.key,M),d(),!0;try{let w=await c();if(!w)return i.set(M.key,M),d(),!0;let A=w.transaction(ze,"readwrite");return A.objectStore(ze).put(M),await Mn(A),await u(),!0}catch{return s=!1,i.set(M.key,M),d(),!0}}async function m(g){if(!g)return null;if(!s)return i.get(String(g))?.data??null;try{let x=await c();if(!x)return i.get(String(g))?.data??null;let h=x.transaction(ze,"readonly"),b=await lo(h.objectStore(ze).get(String(g)));return await Mn(h),b?.data??null}catch{return s=!1,i.get(String(g))?.data??null}}async function p(g){if(!g)return!1;if(i.delete(String(g)),!s)return!0;try{let x=await c();if(!x)return!0;let h=x.transaction(ze,"readwrite");return h.objectStore(ze).delete(String(g)),await Mn(h),!0}catch{return!0}}function d(){let g=[...i.values()].sort((h,b)=>h.at-b.at),x=g.reduce((h,b)=>h+b.size,0);for(;g.length>a||x>n&&g.length>0;){let h=g.shift();x-=h.size,i.delete(h.key)}}async function y(){if(i.clear(),!!s)try{let g=await c();if(!g)return;let x=g.transaction(ze,"readwrite");x.objectStore(ze).clear(),await Mn(x)}catch{}}async function v(){let g=await l();return{available:s,entries:g.length,bytes:g.reduce((x,h)=>x+Number(h.size||0),0),maxBytes:n,maxEntries:a}}return{put:f,get:m,delete:p,clear:y,prune:u,stats:v,open:c,get available(){return s}}}function Ys(){let t=Array.from(document.querySelectorAll("#generator canvas, main canvas, body > canvas")),e=t.find(n=>n.style.display!=="none"&&!n.hidden)||t[0];return!e||typeof e.toBlob!="function"?null:new Promise(n=>{e.toBlob(a=>n(a),"image/png")})}function uo(){return Ys().then(t=>{if(!t)return!1;let e=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),n=URL.createObjectURL(t),a=document.createElement("a");return a.href=n,a.download=`umbral-vision-${e}.png`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3),!0})}function Xs({effect:t,interval:e,audio:n,params:a,scene:i}={}){let r=new URLSearchParams;if(t&&r.set("effect",String(t)),e!=null&&r.set("interval",String(e)),r.set("audio",n?"1":"0"),i){let s=B(i);r.set("s",vr(s)),r.set("effect",s.effect)}else a&&typeof a=="object"&&Object.keys(a).length>0&&r.set("p",JSON.stringify(a));let o=new URL(window.location.href);return o.search=r.toString(),o.hash="",o.toString()}async function mo(t){let e=Xs(t);try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(e),{ok:!0,url:e,method:"clipboard"}}catch{}return{ok:!1,url:e,method:"fallback"}}function fo(t){let e=new URLSearchParams(t),n=null;if(e.has("p"))try{let r=JSON.parse(e.get("p"));r&&typeof r=="object"&&!Array.isArray(r)&&(n=r)}catch{}let a=null;return e.has("s")&&(a=br(e.get("s"))),{effect:a?.effect||e.get("effect")||null,interval:e.has("interval")&&Number(e.get("interval"))||null,audio:e.get("audio")==="1",params:a?{...a.params,seed:a.seed}:n,scene:a}}function Qs(t,e,n=160,a=100){let i=Math.max(0,Number(t)||0),r=Math.max(0,Number(e)||0);if(!i||!r)return{width:0,height:0};let o=Math.min(1,n/i,a/r);return{width:Math.max(1,Math.round(i*o)),height:Math.max(1,Math.round(r*o))}}function Zs(t=document){if(!t||typeof t.querySelectorAll!="function")return null;let e=t.querySelectorAll("#generator main canvas, main canvas, .uv-engine-canvas, .p5Canvas, body > canvas"),n=new Set,a=[];for(let i of e)!i||n.has(i)||(n.add(i),!i.hidden&&(i.style&&i.style.display==="none"||!i.width||!i.height||i.width<200||i.height<120||a.push(i)));return a.length===0?null:a.find(i=>i.classList?.contains("uv-engine-canvas"))||a.find(i=>i.classList?.contains("p5Canvas"))||a.sort((i,r)=>r.width*r.height-i.width*i.height)[0]}function Js(t={}){let e=t.canvas;if(!e||!e.width||!e.height)return null;let{width:n,height:a}=Qs(e.width,e.height,t.maxWidth??160,t.maxHeight??100);if(!n||!a)return null;let i;try{i=t.createCanvas?t.createCanvas():document.createElement("canvas")}catch{return null}i.width=n,i.height=a;let r;try{r=t.contextFactory?t.contextFactory(i):i.getContext("2d")}catch{r=null}if(!r)return null;try{r.drawImage(e,0,0,n,a);let o=t.type||"image/jpeg",s=Number.isFinite(t.quality)?t.quality:.6;return i.toDataURL(o,s)}catch{return null}}function ho(t={}){let e=t.canvas||Zs(t.root);return Js({...t,canvas:e})}var Rt=null,fi=null;function el(){return Rt||(Rt=document.createElement("div"),Rt.id="toast",Rt.setAttribute("role","status"),Rt.setAttribute("aria-live","polite"),document.body.appendChild(Rt),Rt)}function Q(t,e=2e3){let n=el();n.textContent=t,n.classList.add("show"),fi&&clearTimeout(fi),fi=setTimeout(()=>{n.classList.remove("show")},e)}function po(){window.addEventListener("uv:toast",t=>{Q(t.detail?.text||"",t.detail?.duration??2e3)})}var tl=new Set(["INPUT","TEXTAREA","SELECT"]);function go(t){let e={" ":()=>t.toggleAuto?.(),f:()=>t.toggleFullscreen?.(),F:()=>t.toggleFullscreen?.(),h:()=>t.togglePanel?.(),H:()=>t.togglePanel?.(),m:()=>t.toggleMic?.(),M:()=>t.toggleMic?.(),p:()=>t.togglePause?.(),P:()=>t.togglePause?.(),"?":()=>t.toggleOnboarding?.(),ArrowLeft:()=>t.prevEffect?.(),ArrowRight:()=>t.nextEffect?.()};for(let a=1;a<=9;a++)e[String(a)]=()=>t.selectByIndex?.(a-1);e[0]=()=>t.selectByIndex?.(9),e["-"]=()=>t.selectByIndex?.(10),e["="]=()=>t.selectByIndex?.(11);let n=a=>{if(a.ctrlKey||a.metaKey||a.altKey)return;let i=a.target;if(i&&tl.has(i.tagName)||i&&i.isContentEditable)return;let r=e[a.key];r&&(a.preventDefault(),r())};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)}var vo="umbral-vision:onboarded";var nl=[{keys:["1","\u2013","9"],text:"Cambiar efecto (atajo num\xE9rico)"},{keys:["\u2190","\u2192"],text:"Efecto anterior / siguiente"},{keys:["Espacio"],text:"Auto-transici\xF3n on/off"},{keys:["F"],text:"Pantalla completa"},{keys:["H"],text:"Ocultar / mostrar interfaz"},{keys:["M"],text:"Activar / desactivar micr\xF3fono"}];function bo({onFirstFrame:t}){let e=document.getElementById("onboarding");e||(e=il(),document.body.appendChild(e));let n=null,a=al(),i=()=>{a||(e.hidden=!1,n=setTimeout(r,6e3))},r=()=>{if(n&&clearTimeout(n),n=null,e.hidden=!0,!a){a=!0;try{localStorage.setItem(vo,"1")}catch{}}};return e.addEventListener("click",o=>{o.target===e&&r()}),e.querySelector(".onboarding-dismiss")?.addEventListener("click",r),document.addEventListener("keydown",o=>{e.hidden||(o.key==="Escape"||o.key==="Enter")&&r()}),a||t(()=>setTimeout(i,800)),{show:()=>{a=!1,i()},dismiss:r}}function al(){try{return localStorage.getItem(vo)==="1"}catch{return!1}}function il(){let t=document.createElement("div");t.id="onboarding",t.hidden=!0;let e=document.createElement("div");e.className="onboarding-card";let n=document.createElement("h2");n.textContent="Umbral Vision",e.appendChild(n);let a=document.createElement("p");a.style.cssText="margin: 0; font-size: 0.9rem; opacity: 0.75;",a.textContent="Atajos principales:",e.appendChild(a);let i=document.createElement("ul");i.className="onboarding-tips";for(let o of nl){let s=document.createElement("li");for(let l of o.keys){let u=document.createElement("kbd");u.textContent=l,s.appendChild(u)}let c=document.createElement("span");c.textContent=" "+o.text,s.appendChild(c),i.appendChild(s)}e.appendChild(i);let r=document.createElement("button");return r.className="uv-btn uv-btn-primary onboarding-dismiss",r.textContent="Entendido",e.appendChild(r),t.appendChild(e),t}var yo=["fluidFields","organicStructures","mathematicalForms","temporalVeil","tunnel","spiral","mandala","lineLattice","particles","waves","fractal","lightning","matrix","glitch","melt","fractalGlitch","waveGlitch","sacredGeometry","biomech","dune","yinYang"],rl={fluidFields:"Fluid",organicStructures:"Organic",mathematicalForms:"Fractal",temporalVeil:"Temporal",tunnel:"T\xFAnel",spiral:"Espiral",mandala:"M\xE1ndala",lineLattice:"L\xEDneas",particles:"Part\xEDculas",waves:"Olas",fractal:"\xC1rbol",lightning:"Rayo",matrix:"Matrix",glitch:"Glitch",melt:"Melt",fractalGlitch:"\xC1rbol Glitch",waveGlitch:"Olas Glitch",sacredGeometry:"Geometr\xEDa",biomech:"Biomech",dune:"Duna",yinYang:"Yin Yang"},Sn={fluidFields:["Fluid Fields","Tejido de part\xEDculas sobre una membrana viva.","Fluid Fields"],organicStructures:["Organic Structures","Membranas topol\xF3gicas transl\xFAcidas.","Organic Structures"],mathematicalForms:["Mathematical Forms","Fractal volum\xE9trico raymarched.","Mathematical Forms"],temporalVeil:["Temporal Veil","Estelas que evolucionan desde su memoria.","Temporal Systems"],tunnel:["T\xFAnel","Elipses conc\xE9ntricas en c\xE1mara infinita.","Cl\xE1sico p5"],spiral:["Espiral","Crom\xE1tica en rotaci\xF3n continua.","Cl\xE1sico p5"],mandala:["M\xE1ndala","Simetr\xEDa radial en capas.","Cl\xE1sico p5"],lineLattice:["Ret\xEDcula de l\xEDneas","M\xE1ndala geom\xE9trica de l\xEDneas finas aditivas.","Kinetic Geometry"],particles:["Part\xEDculas","Campo de part\xEDculas reactivas.","Cl\xE1sico p5"],waves:["Olas","Ondas de frecuencia sobre el plano.","Cl\xE1sico p5"],fractal:["\xC1rbol fractal","Recursi\xF3n ramificada.","Cl\xE1sico p5"],lightning:["Rel\xE1mpago","\xC1rbol fractal de ramas el\xE9ctricas con glow.","Fractal Growth"],matrix:["Matrix","Lluvia de caracteres.","Cl\xE1sico p5"],glitch:["Glitch","Ruido, bandas y desplazamiento digital.","Cl\xE1sico p5"],melt:["Melt","Deriva y goteo vertical.","Cl\xE1sico p5"],fractalGlitch:["\xC1rbol Glitch","Fractal con interferencias.","Cl\xE1sico p5"],waveGlitch:["Olas Glitch","Ondas atravesadas por ruido.","Cl\xE1sico p5"],sacredGeometry:["Geometr\xEDa Sagrada","Flor de la vida y patrones.","Cl\xE1sico p5"],biomech:["Biomech","Estructuras org\xE1nicas y mec\xE1nicas.","Cl\xE1sico p5"],dune:["Duna","Dunas suaves en capas.","Cl\xE1sico p5"],yinYang:["Yin Yang","Dualidad en equilibrio.","Cl\xE1sico p5"]},xo="umbral-vision:transition-interval",Eo="umbral-vision:playback-mode",wo="umbral-vision:transition-type",la="umbral-vision:visual-style";function ol(){let t={};for(let[e,n]of Object.entries(Jt)){let a=()=>({draw:()=>{}});a.preview=n.preview,a.isEngine=!0,a.label=n.label,t[e]=a}return{...ut,...t}}function Ao(t){return String(t).padStart(2,"0")}function sl(t){try{return new Date(t).toLocaleDateString("es-AR",{day:"2-digit",month:"short"})}catch{return""}}function ll(){let t=document.getElementById("panel"),e=document.getElementById("uv-dock");if(!t||!e)return null;po();let n=ol(),a=yo.filter(E=>n[E]).concat(Object.keys(n).filter(E=>!yo.includes(E))),i=document.getElementById("thumbnails"),r=fo(window.location.search),o=n[r.effect]?r.effect:"fluidFields",s="auto";try{s=localStorage.getItem(wo)||"auto"}catch{}let c="natural";try{c=localStorage.getItem(la)||"natural"}catch{}let l={current:o,interval:r.interval||Number(localStorage.getItem(xo))||10,transitionType:s,styleId:c,auto:!1,paused:!1};Zn(o,document.querySelector("#generator main"));let u=!X(o)||!!ni();u||(l.current="tunnel",Zn("tunnel",document.querySelector("#generator main")),Q("WebGL 2 no disponible: usando efectos p5")),r.params&&X(o)&&u&&Ft(r.params);let f=(E,F,O)=>{let G=document.getElementById(E);return G?(G.appendChild(ue(F,18)),G.setAttribute("aria-label",O),G):null};f("fullscreenBtn","expand","Pantalla completa"),f("uv-panel-btn","grid","Mostrar u ocultar panel"),f("uv-prev","prev","Efecto anterior"),f("uv-next","next","Efecto siguiente"),f("uv-play","pause","Pausar"),f("uv-strip-prev","chevron","Desplazar efectos"),f("uv-strip-next","chevron","Desplazar efectos"),document.getElementById("uv-strip-prev")?.classList.add("uv-flip"),f("lite-mode-btn","moon","Modo lite"),f("uv-save-preset","bookmark","Guardar preset"),f("capture-btn","camera","Descargar PNG"),f("share-btn","share","Compartir URL");let m=document.getElementById("uv-explore-btn");m&&!m.querySelector("svg")&&m.appendChild(ue("chevron",14));let p=t.querySelector(".panel-toggle");p&&p.appendChild(ue("chevron",14));let d=document.getElementById("micBtn");d&&!d.querySelector("svg")&&d.prepend(ue("mic",16));let y=document.getElementById("uv-play"),v=[t,e,document.querySelector(".uv-transport"),document.querySelector(".uv-topbar")].filter(Boolean),g=null,x=!1,h=!1,b=new URLSearchParams(window.location.search).has("uihold");function M(){let E=document.activeElement;return E?/^(INPUT|TEXTAREA|SELECT)$/.test(E.tagName)||E.isContentEditable:!1}function w(){return v.some(E=>E.matches(":hover"))}function A(){g&&clearTimeout(g),!(x||M()||b)&&(g=setTimeout(()=>{if(w()||M()){A();return}S(!0,!0)},4200))}function S(E,F=!1){x=!!E,document.body.classList.toggle("uv-immersive",x);for(let G of v)if(G!==t){try{G.inert=x}catch{}G.setAttribute("aria-hidden",String(x))}pe();let O=document.getElementById("uv-panel-btn");O&&O.setAttribute("aria-expanded",String(!x)),x?(g&&clearTimeout(g),T&&(T.hidden=!0),F&&!h&&(h=!0,Q("Interfaz oculta \xB7 mov\xE9 el mouse o toc\xE1 para volver",2600))):A()}function R(){x?S(!1):A()}for(let E of v)E.addEventListener("pointerenter",()=>{g&&clearTimeout(g)}),E.addEventListener("pointerleave",()=>A());for(let E of["pointermove","pointerdown","wheel","touchstart"])window.addEventListener(E,R,{passive:!0});window.addEventListener("keydown",E=>{E.key==="h"||E.key==="H"||R()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&A()});let P=document.getElementById("effect-params-host"),D=document.getElementById("uv-params-fallback"),z=zr(P,{emptyText:"Este efecto no expone par\xE1metros en vivo."}),j=Ur(document.getElementById("audio-controls")),H=co(),N=so({limit:30,thumbnailStore:H}),_="hybrid";try{_=localStorage.getItem(Eo)||"hybrid"}catch{}let L=no({mode:_,scenes:wn(),noRepeatWindow:10,weights:{curated:.3,generated:.7}}),V=ao({playlist:L,intervalMs:l.interval*1e3,getAudio:()=>De(),onScene:E=>{E&&we(E,{record:!0,silent:!0})}}),Y=document.createElement("section");Y.id="uv-scene-controls-host",Y.className="uv-scene-controls-host",P?.parentNode?P.parentNode.insertBefore(Y,P):t.querySelector(".panel-body")?.appendChild(Y);let re=oo(Y,{isFamilyAvailable:E=>E.renderer!=="webgl"||u,getState:()=>({scene:ee(),mode:L.mode,history:N.list({withThumbnails:!0}),transitionType:l.transitionType,styleId:l.styleId,familyId:oe(ee()),variantId:ee()?.variant}),onTransitionChange:E=>{l.transitionType=E;try{localStorage.setItem(wo,E)}catch{}Q(E==="auto"?"Transiciones autom\xE1ticas":`Transici\xF3n: ${E}`)},onStyleChange:E=>{l.styleId=E;try{localStorage.setItem(la,E)}catch{}ne();let F=ee();F&&we(F,{record:!1,styleId:E}),Q(E==="nocturne"?"Estilo Nocturne":"Estilo Natural")},onSelect:({familyId:E,variantId:F})=>{let O=Nt(E,F);if(!O)return;if(O.family.renderer==="webgl"&&!u){Q("WebGL 2 no disponible en este navegador");return}let G=ee(),Z=G&&G.effect===O.effect?B({...G,variant:F}):B({effect:O.effect,variant:F,seed:G?.seed,palette:G?.palette,post:G?.post});we(Z,{transitionMs:"auto"})},onModeChange:E=>{L.setMode(E);try{localStorage.setItem(Eo,E)}catch{}l.auto&&Vt(),me()},onGenerate:()=>{let E=re.getSelection(),F=ra({familyId:E.familyId,variantId:E.variantId});we(F,{record:!0}),Q("Escena generada")},onMutate:()=>{let E=ee();if(!E)return;let F=oa(E,{allowVariantChange:!0});we(F,{record:!0}),Q("Escena mutada")},onSave:()=>{let E=ee();if(!E)return;let F=E.name||`${Sn[E.effect]?.[0]||E.effect} ${new Date().toLocaleDateString("es-AR")}`,O=(prompt("Nombre de la escena:",F)||"").trim();if(!O)return;aa(O,E);let G=N.push({...E,name:O});rt(G.id),dt(),qt(),me(),Q(`Escena \u201C${O}\u201D guardada`)},onHistorySelect:E=>{let F=N.get(E);if(F){l.styleId=sa(F.scene);try{localStorage.setItem(la,l.styleId)}catch{}ne(),we(F.scene,{silent:!0,applyStyle:!1})}},onHistorySave:E=>{let F=N.get(E);if(!F)return;let O=F.scene.name||`${Sn[F.scene.effect]?.[0]||F.scene.effect} ${new Date().toLocaleDateString("es-AR")}`,G=(prompt("Nombre del preset:",O)||"").trim();if(!G)return;let Z=N.promote(E,G);Z&&(aa(G,Z),dt(),qt(),Q(`Preset \u201C${G}\u201D guardado`))}});function oe(E){return wt(E)}function ne(){document.body.classList.toggle("uv-style-nocturne",l.styleId==="nocturne")}function ee(){try{return Jn()}catch{return null}}function me(){let E=ee();re.refresh({scene:E,mode:L.mode,history:N.list({withThumbnails:!0}),transitionType:l.transitionType,styleId:l.styleId,familyId:oe(E),variantId:E?.variant})}let de=0,fe=0;function rt(E){if(!E||typeof document>"u"||document.visibilityState==="hidden")return;let F=++de;fe&&clearTimeout(fe);let O=(Z=0)=>{if(F!==de)return;let Me=ho({maxWidth:160,maxHeight:100,quality:.6});if(Me){N.attachThumbnail(E,Me)&&me();return}Z<1&&(fe=setTimeout(()=>O(Z+1),600))},G=(Z=0)=>{if(F!==de)return;let Me=X(l.current),st=Me?ea():null;if(Me&&st?.transitioning&&Z<30){fe=setTimeout(()=>G(Z+1),150);return}fe=setTimeout(()=>{F===de&&(typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>requestAnimationFrame(()=>O(0))):O(0))},Me?80:900)};G()}function dt(){L.setScenes(wn()),me()}function we(E,F={}){if(!E)return null;if(!u&&X(E.effect))return Q("WebGL 2 no disponible en este navegador"),null;let O=F.applyStyle===!1?null:F.styleId||l.styleId,G=O?ro(E,O):E,Z={};F.transitionMs!=null&&(Z.transitionMs=F.transitionMs);let Me=F.transitionType||(l.transitionType!=="auto"?l.transitionType:null);Me&&(Z.transitionType=Me);let st=ti(G,Z);if(!st)return null;if(l.current=st.effect,ce&&ce.highlight(st.effect),F.record){let ht=N.push(st);rt(ht.id)}return _e(),me(),st}let kt=[...t.querySelectorAll("[data-uv-tab]")],I=[...t.querySelectorAll("[data-uv-panel]")];function K(E){for(let F of kt){let O=F.dataset.uvTab===E;F.setAttribute("aria-selected",String(O)),F.tabIndex=O?0:-1}for(let F of I)F.hidden=F.dataset.uvPanel!==E;E==="presets"&&qt()}kt.forEach(E=>E.addEventListener("click",()=>K(E.dataset.uvTab)));function pe(){let E=x||t.classList.contains("is-hidden");try{t.inert=E}catch{}t.setAttribute("aria-hidden",String(E)),document.body.classList.toggle("uv-panel-open",!E)}function C(E){t.classList.toggle("is-hidden",!E);let F=document.getElementById("uv-panel-btn");F&&F.setAttribute("aria-expanded",String(E)),pe()}document.getElementById("uv-panel-btn")?.addEventListener("click",()=>{C(t.classList.contains("is-hidden"))}),p?.addEventListener("click",()=>C(!1));let T=document.getElementById("uv-explore-menu"),U=()=>{if(!T)return;let E=T.hidden;T.hidden=!E,m?.setAttribute("aria-expanded",String(E))};m?.addEventListener("click",E=>{E.stopPropagation(),U()}),document.addEventListener("click",()=>{T&&!T.hidden&&(T.hidden=!0,m?.setAttribute("aria-expanded","false"))}),document.addEventListener("keydown",E=>{E.key==="Escape"&&T&&!T.hidden&&(T.hidden=!0,m?.setAttribute("aria-expanded","false"))}),T?.querySelectorAll("[data-uv-tab-target]").forEach(E=>{E.addEventListener("click",()=>{C(!0),K(E.dataset.uvTabTarget),T.hidden=!0})});let ce=i?Nr(i,n,E=>ve(E),{labels:rl,order:a,classicNames:ir()}):null,ye=document.getElementById("uv-effect-count");ye&&(ye.textContent=String(a.length)),ce&&ce.highlight(l.current),document.getElementById("uv-strip-prev")?.addEventListener("click",()=>{i?.scrollBy({left:-260,behavior:"smooth"})}),document.getElementById("uv-strip-next")?.addEventListener("click",()=>{i?.scrollBy({left:260,behavior:"smooth"})});function ve(E){if(n[E]){if(!u&&X(E)){Q("WebGL 2 no disponible en este navegador");return}we(B({effect:E,variant:Pe(E)}),{record:!1}),l.auto&&Vt()}}function Ue(E){let F=a.indexOf(l.current),O=a[(F+E+a.length)%a.length];ve(O)}function _e(){let E=Sn[l.current]||[l.current,"","\u2014"],F=a.indexOf(l.current);Ae("uv-effect-index",`${Ao(F+1)} / ${Ao(a.length)}`),Ae("uv-effect-title",E[0]),Ae("uv-effect-desc",E[1]),Ae("uv-info-family",E[2]),Ae("uv-info-renderer",X(l.current)?"WebGL 2":"p5 \xB7 Canvas 2D"),z&&z.refresh(l.current),D&&(D.hidden=X(l.current)),ua()}document.getElementById("uv-prev")?.addEventListener("click",()=>Ue(-1)),document.getElementById("uv-next")?.addEventListener("click",()=>Ue(1));function Ve(){y&&(y.replaceChildren(ue(l.paused?"play":"pause",18)),y.setAttribute("aria-label",l.paused?"Reanudar":"Pausar"),y.classList.toggle("is-paused",l.paused),document.getElementById("uv-live")?.classList.toggle("is-paused",l.paused))}y?.addEventListener("click",()=>{l.paused=Rr(!l.paused),Ve()});let Ie=document.getElementById("autoTransition"),Ge=document.getElementById("transitionInterval"),ot=document.getElementById("transitionIntervalValue");Ge&&(Ge.value=String(l.interval),ot&&(ot.textContent=`${l.interval}s`),Ge.addEventListener("input",()=>{l.interval=Number(Ge.value),ot&&(ot.textContent=`${l.interval}s`);try{localStorage.setItem(xo,String(l.interval))}catch{}V.setIntervalMs(l.interval*1e3),l.auto&&Vt()}));function Vt(){if(V.setIntervalMs(l.interval*1e3),V.stop(),L.mode==="curated"&&L.getState().scenes===0){_r(l.interval*1e3,a,ve);return}V.start()}function nn(E){l.auto=E,Ie&&(Ie.checked=E),E?Vt():(V.stop(),ai())}Ie?.addEventListener("change",()=>nn(Ie.checked)),Vr(document.getElementById("audio-spectrum")).start();let et={on:!1};function qe(){if(!d)return;d.classList.toggle("is-on",et.on),d.setAttribute("aria-pressed",String(et.on)),d.closest(".uv-audio")?.classList.toggle("is-on",et.on);let E=d.querySelector("[data-uv-mic-label]");E&&(E.textContent=et.on?"Mic ON":"Audio")}d?.addEventListener("click",async()=>{if(et.on)await xi(),et.on=!1,qe();else try{await yi(),et.on=!0,qe(),Q("Micr\xF3fono activo")}catch{d.classList.add("is-error"),setTimeout(()=>d.classList.remove("is-error"),1200),Q("No se pudo acceder al micr\xF3fono")}}),qe();function Ct(){let E=document.getElementById("lite-mode-btn");if(!E)return;let F=Qe();E.classList.toggle("is-on",F),E.setAttribute("aria-pressed",String(F))}document.getElementById("lite-mode-btn")?.addEventListener("click",()=>{nr(!Qe()),Ct(),Q(`Modo lite ${Qe()?"activo":"desactivado"}`),setTimeout(ua,700)}),Ct();let ft=document.getElementById("preset-name"),$e=document.getElementById("preset-list");function Mo(){let E=ee();return{effect:l.current,interval:l.interval,audioEnabled:ae().enabled,params:X(l.current)?tn():null,scene:E}}function So(){let E=`${Sn[l.current]?.[0]||l.current} ${new Date().toLocaleDateString("es-AR")}`,F=(ft?.value||"").trim()||E,O=ri(F,Mo());if(!O){Q("No se pudo guardar el preset");return}ft&&(ft.value=""),dt(),qt(),Q(`Preset \u201C${O.name}\u201D guardado`)}document.getElementById("preset-save")?.addEventListener("click",So),document.getElementById("uv-save-preset")?.addEventListener("click",()=>{C(!0),K("presets"),ft?.focus()});let ca=document.createElement("div");ca.className="uv-preset-pack";let Gt=document.createElement("button");Gt.type="button",Gt.className="uv-btn uv-btn-quiet",Gt.id="uv-pack-export",Gt.textContent="Exportar pack";let Ht=document.createElement("button");Ht.type="button",Ht.className="uv-btn uv-btn-quiet",Ht.id="uv-pack-import",Ht.textContent="Importar pack";let tt=document.createElement("input");tt.type="file",tt.accept="application/json",tt.hidden=!0,tt.id="uv-pack-file",ca.append(Gt,Ht,tt),$e?.parentNode&&$e.parentNode.insertBefore(ca,$e),Gt.addEventListener("click",()=>{let E=wn();if(E.length===0){Q("Todav\xEDa no hay escenas para exportar");return}let F=Wr(E,{name:"Umbral Vision"}),O=new Blob([Kr(F)],{type:"application/json"}),G=URL.createObjectURL(O),Z=document.createElement("a"),Me=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);Z.href=G,Z.download=`umbral-vision-pack-${Me}.json`,document.body.appendChild(Z),Z.click(),Z.remove(),setTimeout(()=>URL.revokeObjectURL(G),1e3),Q(`Pack exportado (${E.length} escenas)`)}),Ht.addEventListener("click",()=>tt.click()),tt.addEventListener("change",async()=>{let E=tt.files&&tt.files[0];if(E)try{let F=await E.text(),O=Yr(F,wn().map(G=>G.id));O.scenes.forEach((G,Z)=>{aa(G.name||`Importada ${Z+1}`,G)}),dt(),qt(),Q(`Pack: ${O.added} agregadas \xB7 ${O.skipped} omitidas \xB7 ${O.failed} fallidas`)}catch(F){console.error("No se pudo importar el pack:",F),Q("No se pudo importar el pack")}finally{tt.value=""}});function qt(){if(!$e)return;$e.replaceChildren();let E=Hr();if(E.length===0){let F=document.createElement("p");F.className="uv-preset-empty",F.textContent="Todav\xEDa no hay presets. Guard\xE1 la configuraci\xF3n actual.",$e.appendChild(F);return}for(let F of E){let O=document.createElement("div");O.className="uv-preset-item";let G=document.createElement("button");G.type="button",G.className="uv-preset-load";let Z=document.createElement("b");Z.textContent=F.name;let Me=document.createElement("span"),st=Sn[F.state?.effect]?.[0]||F.state?.effect||"\u2014";Me.textContent=`${st} \xB7 ${sl(F.createdAt)}`,G.append(Z,Me),G.addEventListener("click",()=>To(F));let ht=document.createElement("button");ht.type="button",ht.className="uv-btn uv-btn-icon uv-preset-delete",ht.setAttribute("aria-label",`Eliminar ${F.name}`),ht.appendChild(ue("trash",14)),ht.addEventListener("click",()=>{qr(F.id),dt(),qt(),Q("Preset eliminado")}),O.append(G,ht),$e.appendChild(O)}}function To(E){if(!(!E||!E.state)){if(E.state.scene){l.styleId=sa(E.state.scene);try{localStorage.setItem(la,l.styleId)}catch{}ne(),we(E.state.scene,{silent:!0,applyStyle:!1})}else n[E.state.effect]&&(ve(E.state.effect),X(E.state.effect)&&E.state.params&&(Ft(E.state.params),z?.refresh(E.state.effect)));E.state.interval&&(l.interval=E.state.interval,Ge&&(Ge.value=String(l.interval)),ot&&(ot.textContent=`${l.interval}s`)),Q(`Preset \u201C${E.name}\u201D cargado`)}}document.getElementById("capture-btn")?.addEventListener("click",async()=>{let E=await uo();Q(E?"PNG descargado":"No se pudo capturar el frame")}),document.getElementById("share-btn")?.addEventListener("click",async()=>{(await mo({effect:l.current,interval:l.interval,audio:ae().enabled,params:X(l.current)?tn():null,scene:ee()})).method==="clipboard"?Q("URL copiada"):Q("No se pudo copiar la URL")}),document.getElementById("fullscreenBtn")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}),document.addEventListener("fullscreenchange",()=>{let E=document.getElementById("fullscreenBtn");E&&(E.replaceChildren(ue(document.fullscreenElement?"collapse":"expand",18)),E.setAttribute("aria-label",document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa"))});function Ae(E,F){let O=document.getElementById(E);O&&(O.textContent=F)}function ua(){let E=ea(),F=X(l.current),O=Pr(),G=O&&(O.getAvg?.()||O.getInstant?.())||0;Ae("uv-fps",`${Math.round(G)} FPS`),Ae("uv-backend",F?"GPU":"P5"),Ae("uv-info-fps",E?`${E.fps.toFixed(1)}`:Math.round(G).toString()),F&&E?(Ae("uv-info-res",`${E.width}\xD7${E.height}`),Ae("uv-info-quality",E.quality),Ae("uv-info-particles",E.activeParticles>0?E.activeParticles.toLocaleString("es-AR"):"\u2014")):(Ae("uv-info-res",`${window.innerWidth}\xD7${window.innerHeight}`),Ae("uv-info-quality",Qe()?"lite":"high"),Ae("uv-info-particles","\u2014"))}setInterval(ua,600),setInterval(()=>j.refresh(),120),go({selectByIndex:E=>{a[E]&&ve(a[E])},prevEffect:()=>Ue(-1),nextEffect:()=>Ue(1),toggleAuto:()=>nn(!l.auto),toggleFullscreen:()=>document.getElementById("fullscreenBtn")?.click(),toggleMic:()=>d?.click(),togglePanel:()=>S(!x),toggleOnboarding:()=>document.getElementById("onboarding")?.removeAttribute("hidden"),togglePause:()=>y?.click()}),window.matchMedia&&window.matchMedia("(max-width: 720px)").matches&&C(!1),nn(!1),l.paused=kr(),Ve(),_e();let Tn=ee(),hi=Tn?sa(Tn):"natural";return hi!=="natural"?l.styleId=hi:l.styleId!=="natural"&&Tn&&we(Tn,{record:!1,transitionMs:0}),ne(),me(),N.hydrateThumbnails().then(E=>{E>0&&me()}),K("params"),pe(),new URLSearchParams(window.location.search).has("nointro")||bo({onFirstFrame:E=>requestAnimationFrame(()=>requestAnimationFrame(E))}),A(),typeof window<"u"&&(window.UV_STUDIO={getEngine:ni,getScene:Jn,setScene:ti,getEngineStats:ea,getState:()=>({...l,immersive:x})}),{selectEffect:ve,openTab:K,setImmersive:S,getState:()=>({...l,immersive:x}),refresh:_e}}if(typeof window<"u"&&document.getElementById("uv-dock")&&!window.__UV_NO_AUTO_INIT__){let t=()=>{window.__UV_STUDIO_MOUNTED__||(window.__UV_STUDIO_MOUNTED__=!0,ll())};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t):t()}export{ll as mountStudioUI};

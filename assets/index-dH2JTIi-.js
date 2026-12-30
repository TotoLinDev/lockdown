var Tf=Object.defineProperty;var Af=(i,t,e)=>t in i?Tf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ot=(i,t,e)=>Af(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const gn=1/60,be={wall:{name:"Wall",cost:[10],air:!1,blurb:"Blocks the road so they go another way",levels:[{range:0,cooldown:0,damage:0}]},bolt:{name:"Ballista",cost:[50,45,80],air:!0,blurb:"Quick shots at one target",levels:[{range:2.9,cooldown:.55,damage:10},{range:3.2,cooldown:.48,damage:16},{range:3.6,cooldown:.4,damage:25}]},mortar:{name:"Mortar",cost:[90,80,140],air:!1,blurb:"Hits groups. Cannot reach flyers",levels:[{range:3.6,cooldown:1.8,damage:26,splash:1.1},{range:3.9,cooldown:1.6,damage:46,splash:1.25},{range:4.3,cooldown:1.4,damage:78,splash:1.4}]},arc:{name:"Arc Spire",cost:[110,95,165],air:!0,blurb:"Jumps between targets. Ignores armor",levels:[{range:2.6,cooldown:1,damage:14,chain:3},{range:2.8,cooldown:.9,damage:23,chain:4},{range:3.1,cooldown:.8,damage:36,chain:5}]},frost:{name:"Rime Obelisk",cost:[70,60,100],air:!0,blurb:"Slows everything around it",levels:[{range:2,cooldown:.8,damage:3,slow:.4},{range:2.3,cooldown:.8,damage:6,slow:.5},{range:2.6,cooldown:.8,damage:10,slow:.6}]}},ge={drifter:{name:"Drifter",hp:46,speed:1.3,armor:0,bounty:5,leak:1,trait:"Walks the safest road"},skitter:{name:"Skitter",hp:30,speed:2.3,armor:0,bounty:4,leak:1,trait:"Fast. Slow them with a Rime Obelisk"},bulwark:{name:"Bulwark",hp:170,speed:.85,armor:4,bounty:12,leak:2,trait:"Armored. An Arc Spire cuts through"},splitter:{name:"Splitter",hp:95,speed:1.1,armor:0,bounty:8,leak:2,splits:3,trait:"Breaks into motes. A Mortar hits them all"},mote:{name:"Mote",hp:18,speed:1.8,armor:0,bounty:2,leak:1,trait:"Small and quick"},gale:{name:"Gale Ray",hp:55,speed:1.4,armor:0,bounty:7,leak:1,flies:!0,trait:"Flies over walls. Mortars cannot reach it"},mender:{name:"Mender",hp:90,speed:1.1,armor:0,bounty:11,leak:1,heals:9,trait:"Heals the creatures around it"},tempest:{name:"Tempest",hp:720,speed:.65,armor:4,bounty:90,leak:10,boss:!0,trait:"Boss. Costs 10 health if it gets in"}},kn=[[{kind:"drifter",count:8,gap:.9}],[{kind:"drifter",count:8,gap:.8},{kind:"skitter",count:6,gap:.5,delay:4}],[{kind:"bulwark",count:3,gap:2.2},{kind:"drifter",count:10,gap:.7,delay:2},{kind:"gale",count:3,gap:1.2,delay:6}],[{kind:"skitter",count:10,gap:.4},{kind:"tempest",count:1,gap:1,delay:5}],[{kind:"splitter",count:6,gap:1.3},{kind:"gale",count:7,gap:.8,delay:4}],[{kind:"bulwark",count:6,gap:1.5},{kind:"mender",count:3,gap:2.5,delay:2},{kind:"skitter",count:12,gap:.35,delay:8}],[{kind:"drifter",count:18,gap:.4},{kind:"splitter",count:6,gap:1.2,delay:3},{kind:"gale",count:8,gap:.7,delay:7},{kind:"mender",count:3,gap:2,delay:5}],[{kind:"bulwark",count:6,gap:1.2},{kind:"mender",count:4,gap:1.6,delay:3},{kind:"tempest",count:2,gap:9,delay:5},{kind:"gale",count:8,gap:.6,delay:10}]],ls=[{name:"Dawn Reach",biome:"dawn",hpMul:.6,gold:240,map:["    ....TT....   ","  T.....##.....  "," ..........T.... ","...##...........T","....#....##.....#","S........##.....C","....T...........T","..........#....T "," ...##.....T.... ","  T.....T......  ","    ..TT.....    "]},{name:"Amber Shelf",biome:"amber",hpMul:.95,gold:260,map:["..T......        ","S.........T      ","....##.......    ","..T..#....##...  "," ........T...... "," ##....#......T. ","  .....#...##....","   T.......T.....","     ..##.......C","       T.......T ","         ..T...  "]},{name:"Storm Crown",biome:"storm",hpMul:1.1,gold:280,map:["  .....T.....    ","S.......#......  ","....#...#...T... "," ..T#........... ","  .......##.....T","    T....##.....C","  .......##.....T"," ..T#........... ","....#...#...T... ","S.......#......  ","  .....T.....    "]}],Cf=20,Rf=30,Pf=16,Xs=(i,t)=>t%i.w+.5,qs=(i,t)=>Math.floor(t/i.w)+.5;function Df(i=0){const t=ls[i],e=t.map.length,n=Math.max(...t.map.map(l=>l.length)),r=new Uint8Array(n*e),s=[];let o=-1;t.map.forEach((l,c)=>{for(let h=0;h<n;h++){const u=l[h]??" ",f=c*n+h;r[f]=u===" "?0:u==="#"?2:u==="T"?3:1,u==="S"&&s.push(f),u==="C"&&(o=f)}});const a={islandIndex:i,island:t,w:n,h:e,tiles:r,spawns:s,core:o,towers:[],at:new Array(n*e).fill(null),enemies:[],shots:[],queue:[],noBonus:!1,gold:t.gold,lives:Cf,wave:0,phase:"build",timer:Rf,waveTime:0,tick:0,kills:0,field:new Float64Array(n*e),events:[],nextId:1};return po(a),a}function wl(i,t){const e=t%i.w,n=Math.floor(t/i.w),r=[];return e+1<i.w&&r.push(t+1),n+1<i.h&&r.push(t+i.w),n>0&&r.push(t-i.w),e>0&&r.push(t-1),r}const bl=(i,t)=>i.tiles[t]===1&&!i.at[t];function fo(i,t=i.towers){const e=new Float64Array(i.w*i.h);for(const n of t){if(n.kind==="wall")continue;const r=be[n.kind].levels[n.level],s=r.damage/r.cooldown*(n.kind==="mortar"||n.kind==="arc"?2:1)+(r.slow?10:0),o=Math.ceil(r.range);for(let a=Math.max(0,n.r-o);a<=Math.min(i.h-1,n.r+o);a++)for(let l=Math.max(0,n.c-o);l<=Math.min(i.w-1,n.c+o);l++)Math.hypot(l-n.c,a-n.r)<=r.range&&(e[a*i.w+l]+=s)}return e}const su=(i,t)=>1+Math.min(i[t]/40,2.5);function ou(i,t=fo(i),e=-1){const n=i.w*i.h,r=new Float64Array(n).fill(1/0),s=new Uint8Array(n);for(r[i.core]=0;;){let o=-1;for(let l=0;l<n;l++)!s[l]&&r[l]<1/0&&(o<0||r[l]<r[o])&&(o=l);if(o<0)return r;s[o]=1;const a=r[o]+su(t,o);for(const l of wl(i,o))s[l]||l===e||!bl(i,l)||a<r[l]&&(r[l]=a)}}function au(i,t,e,n,r=-1){let s=-1,o=1/0;for(const a of wl(i,n)){if(a===r||!bl(i,a)||t[a]===1/0)continue;const l=t[a]+su(e,a);l<o-1e-9&&(o=l,s=a)}return s}function po(i){i.field=ou(i)}function gr(i,t,e){const n=e?e.r*i.w+e.c:-1,r=e?[...i.towers,{...e,level:0}]:i.towers,s=fo(i,r),o=e?ou(i,s,n):i.field,a=[t];let l=t;for(;l!==i.core&&a.length<=i.w*i.h;){if(l=au(i,o,s,l,n),l<0)return[];a.push(l)}return a}function mo(i,t,e,n,r=!1){if(i.phase==="won"||i.phase==="lost")return"Battle is over";if(e<0||n<0||e>=i.w||n>=i.h)return"Off the island";const s=n*i.w+e;if(i.tiles[s]!==1||s===i.core||i.spawns.includes(s))return"Cannot build here";if(i.at[s])return"Occupied";const o=i.enemies.filter(c=>!ge[c.kind].flies);if(o.some(c=>c.next===s||Math.floor(c.x)===e&&Math.floor(c.y)===n))return"Enemy in the way";const a=new Uint8Array(i.w*i.h),l=[i.core];for(a[i.core]=1;l.length;)for(const c of wl(i,l.pop()))a[c]||c===s||!bl(i,c)||(a[c]=1,l.push(c));return i.spawns.some(c=>!a[c])||o.some(c=>!a[c.next])?"The road must stay open":!r&&i.gold<be[t].cost[0]?"Not enough gold":null}function xa(i,t,e,n){const r=mo(i,t,e,n);if(r)return r;const s=be[t].cost[0],o={id:i.nextId++,kind:t,c:e,r:n,level:0,cd:.2,spent:s,fresh:i.phase==="build",aim:Math.PI};return i.gold-=s,i.towers.push(o),i.at[n*i.w+e]=o,po(i),i.events.push({type:"build",tower:o}),null}const El=i=>be[i.kind].cost[i.level+1]??null,Tl=i=>i.fresh?i.spent:Math.floor(i.spent*.7);function Ma(i,t){if(i.phase==="won"||i.phase==="lost")return"Battle is over";const e=El(t);return e===null?"Fully upgraded":i.gold<e?"Not enough gold":(i.gold-=e,t.spent+=e,t.level++,po(i),i.events.push({type:"upgrade",tower:t}),null)}function lu(i,t){if(i.phase==="won"||i.phase==="lost"||!i.towers.includes(t))return"Battle is over";if(t.kind==="wall"&&i.phase==="wave")return"Walls are locked during a wave";const e=Tl(t);return i.gold+=e,i.towers.splice(i.towers.indexOf(t),1),i.at[t.r*i.w+t.c]=null,po(i),i.events.push({type:"sell",tower:t,refund:e}),null}const cu=i=>i.phase==="build"&&i.wave>0&&!i.noBonus?Math.ceil(i.timer)*2:0;function hu(i){if(i.phase!=="build")return;const t=cu(i);i.gold+=t;const e=kn[i.wave];i.queue=[],e.forEach(n=>{for(let r=0;r<n.count;r++)i.queue.push({t:(n.delay??0)+r*n.gap,kind:n.kind,spawn:i.spawns[r%i.spawns.length]})}),i.queue.sort((n,r)=>n.t-r.t),i.wave++,i.phase="wave",i.waveTime=0,i.towers.forEach(n=>{n.fresh=!1}),i.events.push({type:"waveStart",wave:i.wave,bonus:t})}function uu(i,t,e,n,r){const s=ge[t],o=Math.round(s.hp*i.island.hpMul*(1+.17*(i.wave-1))),a={id:i.nextId++,kind:t,x:e,y:n,hp:o,maxHp:o,next:r,slow:0,slowT:0,remaining:999,heading:0};return i.enemies.push(a),i.events.push({type:"spawn",enemy:a}),a}function no(i,t,e,n=!1){if(t.hp<=0)return;const r=ge[t.kind];if(t.hp-=n?e:Math.max(1,e-r.armor),!(t.hp>0)&&(i.kills++,i.gold+=r.bounty,i.enemies.splice(i.enemies.indexOf(t),1),i.events.push({type:"death",enemy:t,bounty:r.bounty}),r.splits))for(let s=0;s<r.splits;s++){const o=(s-(r.splits-1)/2)*.18;uu(i,"mote",t.x+o,t.y-o,t.next)}}function Lf(i,t,e){const n=ge[t.kind];let r=n.speed*(t.slowT>0?1-t.slow*(n.boss?.5:1):1)*gn;const s=Xs(i,i.core),o=qs(i,i.core);if(n.flies){const a=Math.hypot(s-t.x,o-t.y);return t.heading=Math.atan2(o-t.y,s-t.x),a<=r?!0:(t.x+=(s-t.x)/a*r,t.y+=(o-t.y)/a*r,t.remaining=a*1.2,!1)}for(;r>0;){const a=Xs(i,t.next),l=qs(i,t.next),c=Math.hypot(a-t.x,l-t.y);if(c>1e-6&&(t.heading=Math.atan2(l-t.y,a-t.x)),c<=r){if(t.x=a,t.y=l,r-=c,t.next===i.core)return!0;const h=au(i,i.field,e,t.next);if(h<0)break;t.next=h}else t.x+=(a-t.x)/c*r,t.y+=(l-t.y)/c*r,r=0}return t.remaining=i.field[t.next]+Math.hypot(Xs(i,t.next)-t.x,qs(i,t.next)-t.y),!1}function Uf(i,t,e){const n=t.c+.5,r=t.r+.5,s=be[t.kind].air;return i.enemies.filter(o=>(s||!ge[o.kind].flies)&&Math.hypot(o.x-n,o.y-r)<=e.range).sort((o,a)=>o.remaining-a.remaining||o.id-a.id)}function If(i,t){const e=be[t.kind].levels[t.level],n=Uf(i,t,e);if(!n.length)return;const r=t.c+.5,s=t.r+.5,o=n[0];if(t.cd=e.cooldown,t.aim=Math.atan2(o.y-s,o.x-r),t.kind==="frost"){for(const a of n)a.slow=a.slowT>0?Math.max(a.slow,e.slow):e.slow,a.slowT=e.cooldown+.15,no(i,a,e.damage,!0);i.events.push({type:"pulse",tower:t})}else if(t.kind==="arc"){const a=[o];for(;a.length<e.chain;){const l=a[a.length-1];let c=null,h=1.7;for(const u of i.enemies){if(a.includes(u))continue;const f=Math.hypot(u.x-l.x,u.y-l.y);f<h&&(h=f,c=u)}if(!c)break;a.push(c)}i.events.push({type:"arc",tower:t,points:a.map(l=>({x:l.x,y:l.y,flies:!!ge[l.kind].flies}))}),a.forEach((l,c)=>no(i,l,e.damage*Math.pow(.82,c),!0))}else{const a=t.kind==="mortar",l=a?.7:Math.hypot(o.x-r,o.y-s)/14;i.shots.push({id:i.nextId++,kind:a?"mortar":"bolt",x0:r,y0:s,x1:o.x,y1:o.y,t:0,dur:Math.max(l,gn),damage:e.damage,splash:e.splash??0,target:o.id}),i.events.push({type:"shot",tower:t,x:o.x,y:o.y})}}function Nf(i){if(i.phase==="won"||i.phase==="lost")return;if(i.tick++,i.phase==="build"){i.timer-=gn,i.timer<=0&&hu(i);return}for(i.waveTime+=gn;i.queue.length&&i.queue[0].t<=i.waveTime;){const e=i.queue.shift();uu(i,e.kind,Xs(i,e.spawn),qs(i,e.spawn),e.spawn)}const t=fo(i);for(const e of[...i.enemies])e.slowT>0&&(e.slowT-=gn),Lf(i,e,t)&&(i.enemies.splice(i.enemies.indexOf(e),1),i.lives=Math.max(0,i.lives-ge[e.kind].leak),i.events.push({type:"leak",enemy:e}));if(i.lives<=0){i.phase="lost",i.events.push({type:"lost"});return}for(const e of i.enemies){const n=ge[e.kind].heals;if(n)for(const r of i.enemies)r!==e&&Math.hypot(r.x-e.x,r.y-e.y)<1.7&&(r.hp=Math.min(r.maxHp,r.hp+n*i.island.hpMul*gn))}for(const e of i.towers)e.kind!=="wall"&&(e.cd-=gn,e.cd<=0&&If(i,e));for(const e of[...i.shots]){e.t+=gn;const n=i.enemies.find(r=>r.id===e.target);if(e.kind==="bolt"&&n&&(e.x1=n.x,e.y1=n.y),!(e.t<e.dur))if(i.shots.splice(i.shots.indexOf(e),1),e.kind==="mortar"){i.events.push({type:"explode",x:e.x1,y:e.y1,radius:e.splash});for(const r of[...i.enemies])!ge[r.kind].flies&&Math.hypot(r.x-e.x1,r.y-e.y1)<=e.splash&&no(i,r,e.damage)}else n&&(i.events.push({type:"hit",x:n.x,y:n.y,flies:!!ge[n.kind].flies}),no(i,n,e.damage))}if(!i.queue.length&&!i.enemies.length){const e=30+i.wave*8;i.gold+=e,i.shots=[],i.events.push({type:"waveEnd",wave:i.wave,bonus:e}),i.wave>=kn.length?(i.phase="won",i.events.push({type:"won"})):(i.phase="build",i.timer=Pf,i.noBonus=!1)}}function Ff(i){const t=i.kills*10,e=i.towers.reduce((n,r)=>n+Tl(r),i.gold);return i.phase==="won"?t+i.lives*150+e*2+1e3*(i.islandIndex+1):t}const To=["bolt","bolt","mortar","frost","arc","bolt","arc","mortar","bolt","arc","frost","mortar"];function fu(i){const t=new Map;for(const e of i.spawns){for(const l of gr(i,e))t.set(l,(t.get(l)??0)+1);const n=e%i.w,r=Math.floor(e/i.w),s=i.core%i.w,o=Math.floor(i.core/i.w),a=Math.max(Math.abs(s-n),Math.abs(o-r));for(let l=0;l<=a;l++){const c=Math.round(r+(o-r)*l/a)*i.w+Math.round(n+(s-n)*l/a);t.set(c,(t.get(c)??0)+.3)}}return t}function du(i,t,e,n,r){let s=0;for(const[o,a]of t)Math.hypot(o%i.w-e,Math.floor(o/i.w)-n)<=r&&(s+=a);return s}function ya(i,t){const e=fo(i,t?[...i.towers,{...t,level:0}]:i.towers);let n=0;for(const r of i.spawns)for(const s of gr(i,r,t))n+=Math.min(e[s],160);return n}function Of(i,t){const e=fu(i),n=be[t].levels[0].range,r=[];for(let l=0;l<i.h;l++)for(let c=0;c<i.w;c++){if(i.tiles[l*i.w+c]!==1||i.at[l*i.w+c])continue;let h=du(i,e,c,l,n+1);h&&(h-=Math.hypot(c-i.core%i.w,l-Math.floor(i.core/i.w))*.5,r.push({c,r:l,score:h}))}r.sort((l,c)=>c.score-l.score||l.r-c.r||l.c-c.c);let s=null,o=-1/0,a=0;for(const l of r){if(a>=36)break;if(mo(i,t,l.c,l.r,!0)!==null)continue;a++;let c=ya(i,{kind:t,c:l.c,r:l.r})+l.score*4;for(const h of i.towers)h.kind!=="wall"&&Math.hypot(h.c-l.c,h.r-l.r)<2.5&&(c+=25);c>o&&(o=c,s={c:l.c,r:l.r})}return s}function Bf(i){const t=a=>i.spawns.reduce((l,c)=>l+gr(i,c,a).length,0),e=t(),n=ya(i);let r=null,s=60;const o=new Set(i.spawns.flatMap(a=>gr(i,a)));for(const a of o){const l=a%i.w,c=Math.floor(a/i.w);if(mo(i,"wall",l,c,!0)!==null)continue;const h={kind:"wall",c:l,r:c},u=(t(h)-e)*30+ya(i,h)-n;u>s&&(s=u,r={c:l,r:c})}return r}function zf(i){if(i.phase==="won"||i.phase==="lost")return;const t=i.towers.filter(a=>a.kind!=="wall"),e=i.towers.length-t.length;if(t.length>=3&&e<2+i.wave*2&&i.gold>=60&&i.phase==="build"){const a=Bf(i);if(a){xa(i,"wall",a.c,a.r);return}}const n=t.filter(a=>El(a)!==null).sort((a,l)=>a.level-l.level||oc(i,l)-oc(i,a));if(t.length>=5&&n.length>0&&(t.length>=To.length||kf(t)<t.length*1.1)){Ma(i,n[0]);return}const s=To[t.length%To.length];if(i.gold<be[s].cost[0])return;const o=Of(i,s);if(o)xa(i,s,o.c,o.r);else if(n.length)Ma(i,n[0]);else{const a=i.towers.find(l=>l.kind==="wall");a&&lu(i,a)}}const kf=i=>i.reduce((t,e)=>t+e.level,0);function oc(i,t){return du(i,fu(i),t.c,t.r,be[t.kind].levels[t.level].range)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Al="170",Hf=0,ac=1,Gf=2,pu=1,mu=2,On=3,pi=0,Ge=1,we=2,Vn=0,dr=1,vr=2,lc=3,cc=4,Vf=5,Ri=100,Wf=101,Xf=102,qf=103,Yf=104,$f=200,jf=201,Kf=202,Zf=203,Sa=204,wa=205,Jf=206,Qf=207,td=208,ed=209,nd=210,id=211,rd=212,sd=213,od=214,ba=0,Ea=1,Ta=2,_r=3,Aa=4,Ca=5,Ra=6,Pa=7,gu=0,ad=1,ld=2,fi=0,cd=1,hd=2,ud=3,vu=4,fd=5,dd=6,pd=7,_u=300,xr=301,Mr=302,Da=303,La=304,go=306,is=1e3,Ui=1001,Ua=1002,en=1003,md=1004,xs=1005,ln=1006,Ao=1007,ui=1008,qn=1009,xu=1010,Mu=1011,rs=1012,Cl=1013,Fi=1014,Tn=1015,Sn=1016,Rl=1017,Pl=1018,yr=1020,yu=35902,Su=1021,wu=1022,Mn=1023,bu=1024,Eu=1025,pr=1026,Sr=1027,Dl=1028,Ll=1029,Tu=1030,Ul=1031,Il=1033,Ys=33776,$s=33777,js=33778,Ks=33779,Ia=35840,Na=35841,Fa=35842,Oa=35843,Ba=36196,za=37492,ka=37496,Ha=37808,Ga=37809,Va=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,$a=37815,ja=37816,Ka=37817,Za=37818,Ja=37819,Qa=37820,tl=37821,Zs=36492,el=36494,nl=36495,Au=36283,il=36284,rl=36285,sl=36286,gd=3200,vd=3201,Cu=0,_d=1,hi="",Je="srgb",Ar="srgb-linear",vo="linear",re="srgb",Hi=7680,hc=519,xd=512,Md=513,yd=514,Ru=515,Sd=516,wd=517,bd=518,Ed=519,uc=35044,fc="300 es",Hn=2e3,io=2001;class Cr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Co=Math.PI/180,ol=180/Math.PI;function cs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function Ro(i,t,e){return(1-e)*i+e*t}function Nr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function We(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,r,s,o,a,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=r[0],m=r[3],d=r[6],S=r[1],b=r[4],M=r[7],U=r[2],T=r[5],A=r[8];return s[0]=o*v+a*S+l*U,s[3]=o*m+a*b+l*T,s[6]=o*d+a*M+l*A,s[1]=c*v+h*S+u*U,s[4]=c*m+h*b+u*T,s[7]=c*d+h*M+u*A,s[2]=f*v+p*S+g*U,s[5]=f*m+p*b+g*T,s[8]=f*d+p*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,p=c*s-o*l,g=e*u+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(r*c-h*n)*v,t[2]=(a*n-r*o)*v,t[3]=f*v,t[4]=(h*e-r*l)*v,t[5]=(r*s-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Po.makeScale(t,e)),this}rotate(t){return this.premultiply(Po.makeRotation(-t)),this}translate(t,e){return this.premultiply(Po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Po=new kt;function Pu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){const i=ro("canvas");return i.style.display="block",i}const dc={};function Xr(i){i in dc||(dc[i]=!0,console.warn(i))}function Cd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Rd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(i.r=mr(i.r),i.g=mr(i.g),i.b=mr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?vo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const pc=[.64,.33,.3,.6,.15,.06],mc=[.2126,.7152,.0722],gc=[.3127,.329],vc=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Ar]:{primaries:pc,whitePoint:gc,transfer:vo,toXYZ:vc,fromXYZ:_c,luminanceCoefficients:mc,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:pc,whitePoint:gc,transfer:re,toXYZ:vc,fromXYZ:_c,luminanceCoefficients:mc,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});let Gi;class Dd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gi===void 0&&(Gi=ro("canvas")),Gi.width=t.width,Gi.height=t.height;const n=Gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ro("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Wn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ld=0;class Du{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Do(r[o].image)):s.push(Do(r[o]))}else s=Do(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Do(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ud=0;class Ne extends Cr{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=Ui,r=Ui,s=ln,o=ui,a=Mn,l=qn,c=Ne.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=cs(),this.name="",this.source=new Du(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=_u;Ne.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,r=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(p+1)/2,U=(d+1)/2,T=(h+f)/4,A=(u+v)/4,L=(g+m)/4;return b>M&&b>U?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=T/n,s=A/n):M>U?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=T/r,s=L/r):U<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),n=A/s,r=L/s),this.set(n,r,s,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Id extends Cr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ne(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Du(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qe extends Id{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Lu extends Ne{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nd extends Ne{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ye{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3];const f=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-a;const d=l*f+c*p+h*g+u*v,S=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const U=Math.sqrt(b),T=Math.atan2(U,d*S);m=Math.sin(m*T)/U,a=Math.sin(a*T)/U}const M=a*S;if(l=l*m+f*M,c=c*m+p*M,h=h*m+g*M,u=u*m+v*M,m===1-a){const U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lo.copy(this).projectOnVector(t),this.sub(Lo)}reflect(t){return this.sub(Lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lo=new R,xc=new Ye;class gi{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(s,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ms.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ms.copy(n.boundingBox)),Ms.applyMatrix4(t.matrixWorld),this.union(Ms)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),ys.subVectors(this.max,Fr),Vi.subVectors(t.a,Fr),Wi.subVectors(t.b,Fr),Xi.subVectors(t.c,Fr),Zn.subVectors(Wi,Vi),Jn.subVectors(Xi,Wi),_i.subVectors(Vi,Xi);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-_i.z,_i.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,_i.z,0,-_i.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-_i.y,_i.x,0];return!Uo(e,Vi,Wi,Xi,ys)||(e=[1,0,0,0,1,0,0,0,1],!Uo(e,Vi,Wi,Xi,ys))?!1:(Ss.crossVectors(Zn,Jn),e=[Ss.x,Ss.y,Ss.z],Uo(e,Vi,Wi,Xi,ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ln=[new R,new R,new R,new R,new R,new R,new R,new R],dn=new R,Ms=new gi,Vi=new R,Wi=new R,Xi=new R,Zn=new R,Jn=new R,_i=new R,Fr=new R,ys=new R,Ss=new R,xi=new R;function Uo(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){xi.fromArray(i,s);const a=r.x*Math.abs(xi.x)+r.y*Math.abs(xi.y)+r.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Fd=new gi,Or=new R,Io=new R;class Rr{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);const e=Or.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Or,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Io)),this.expandByPoint(Or.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new R,No=new R,ws=new R,Qn=new R,Fo=new R,bs=new R,Oo=new R;class Nl{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){No.copy(t).add(e).multiplyScalar(.5),ws.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(No);const s=t.distanceTo(e)*.5,o=-this.direction.dot(ws),a=Qn.dot(this.direction),l=-Qn.dot(ws),c=Qn.lengthSq(),h=Math.abs(1-o*o);let u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(No).addScaledVector(ws,f),p}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),r=Un.dot(Un)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,r,s){Fo.subVectors(e,t),bs.subVectors(n,t),Oo.crossVectors(Fo,bs);let o=this.direction.dot(Oo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,t);const l=a*this.direction.dot(bs.crossVectors(Qn,bs));if(l<0)return null;const c=a*this.direction.dot(Fo.cross(Qn));if(c<0||l+c>o)return null;const h=-a*Qn.dot(Oo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(t,e,n,r,s,o,a,l,c,h,u,f,p,g,v,m){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,h,u,f,p,g,v,m)}set(t,e,n,r,s,o,a,l,c,h,u,f,p,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/qi.setFromMatrixColumn(t,0).length(),s=1/qi.setFromMatrixColumn(t,1).length(),o=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,Bd)}lookAt(t,e,n){const r=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),ti.crossVectors(n,je),ti.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),ti.crossVectors(n,je)),ti.normalize(),Es.crossVectors(je,ti),r[0]=ti.x,r[4]=Es.x,r[8]=je.x,r[1]=ti.y,r[5]=Es.y,r[9]=je.y,r[2]=ti.z,r[6]=Es.z,r[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],S=n[3],b=n[7],M=n[11],U=n[15],T=r[0],A=r[4],L=r[8],w=r[12],x=r[1],D=r[5],C=r[9],P=r[13],z=r[2],X=r[6],H=r[10],$=r[14],V=r[3],at=r[7],q=r[11],Z=r[15];return s[0]=o*T+a*x+l*z+c*V,s[4]=o*A+a*D+l*X+c*at,s[8]=o*L+a*C+l*H+c*q,s[12]=o*w+a*P+l*$+c*Z,s[1]=h*T+u*x+f*z+p*V,s[5]=h*A+u*D+f*X+p*at,s[9]=h*L+u*C+f*H+p*q,s[13]=h*w+u*P+f*$+p*Z,s[2]=g*T+v*x+m*z+d*V,s[6]=g*A+v*D+m*X+d*at,s[10]=g*L+v*C+m*H+d*q,s[14]=g*w+v*P+m*$+d*Z,s[3]=S*T+b*x+M*z+U*V,s[7]=S*A+b*D+M*X+U*at,s[11]=S*L+b*C+M*H+U*q,s[15]=S*w+b*P+M*$+U*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+s*l*u-r*c*u-s*a*f+n*c*f+r*a*p-n*l*p)+v*(+e*l*p-e*c*f+s*o*f-r*o*p+r*c*h-s*l*h)+m*(+e*c*u-e*a*p-s*o*u+n*o*p+s*a*h-n*c*h)+d*(-r*a*h-e*l*u+e*a*f+r*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],S=u*m*c-v*f*c+v*l*p-a*m*p-u*l*d+a*f*d,b=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,M=h*v*c-g*u*c+g*a*p-o*v*p-h*a*d+o*u*d,U=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,T=e*S+n*b+r*M+s*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=S*A,t[1]=(v*f*s-u*m*s-v*r*p+n*m*p+u*r*d-n*f*d)*A,t[2]=(a*m*s-v*l*s+v*r*c-n*m*c-a*r*d+n*l*d)*A,t[3]=(u*l*s-a*f*s-u*r*c+n*f*c+a*r*p-n*l*p)*A,t[4]=b*A,t[5]=(h*m*s-g*f*s+g*r*p-e*m*p-h*r*d+e*f*d)*A,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*d-e*l*d)*A,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*p+e*l*p)*A,t[8]=M*A,t[9]=(g*u*s-h*v*s-g*n*p+e*v*p+h*n*d-e*u*d)*A,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*d+e*a*d)*A,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*p-e*a*p)*A,t[12]=U*A,t[13]=(h*v*r-g*u*r+g*n*f-e*v*f-h*n*m+e*u*m)*A,t[14]=(g*a*r-o*v*r-g*n*l+e*v*l+o*n*m-e*a*m)*A,t[15]=(o*u*r-h*a*r+h*n*l-e*u*l-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,p=s*h,g=s*u,v=o*h,m=o*u,d=a*u,S=l*c,b=l*h,M=l*u,U=n.x,T=n.y,A=n.z;return r[0]=(1-(v+d))*U,r[1]=(p+M)*U,r[2]=(g-b)*U,r[3]=0,r[4]=(p-M)*T,r[5]=(1-(f+d))*T,r[6]=(m+S)*T,r[7]=0,r[8]=(g+b)*A,r[9]=(m-S)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=qi.set(r[0],r[1],r[2]).length();const o=qi.set(r[4],r[5],r[6]).length(),a=qi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],pn.copy(this);const c=1/s,h=1/o,u=1/a;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Hn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-r),u=(e+t)/(e-t),f=(n+r)/(n-r);let p,g;if(a===Hn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===io)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Hn){const l=this.elements,c=1/(e-t),h=1/(n-r),u=1/(o-s),f=(e+t)*c,p=(n+r)*h;let g,v;if(a===Hn)g=(o+s)*u,v=-2*u;else if(a===io)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qi=new R,pn=new qt,Od=new R(0,0,0),Bd=new R(1,1,1),ti=new R,Es=new R,je=new R,Mc=new qt,yc=new Ye;class Fe{constructor(t=0,e=0,n=0,r=Fe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yc.setFromEuler(this),this.setFromQuaternion(yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fe.DEFAULT_ORDER="XYZ";class Fl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zd=0;const Sc=new R,Yi=new Ye,In=new qt,Ts=new R,Br=new R,kd=new R,Hd=new Ye,wc=new R(1,0,0),bc=new R(0,1,0),Ec=new R(0,0,1),Tc={type:"added"},Gd={type:"removed"},$i={type:"childadded",child:null},Bo={type:"childremoved",child:null};class Re extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new R,e=new Fe,n=new Ye,r=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qt},normalMatrix:{value:new kt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(wc,t)}rotateY(t){return this.rotateOnAxis(bc,t)}rotateZ(t){return this.rotateOnAxis(Ec,t)}translateOnAxis(t,e){return Sc.copy(t).applyQuaternion(this.quaternion),this.position.add(Sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wc,t)}translateY(t){return this.translateOnAxis(bc,t)}translateZ(t){return this.translateOnAxis(Ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ts.copy(t):Ts.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Br,Ts,this.up):In.lookAt(Ts,Br,this.up),this.quaternion.setFromRotationMatrix(In),r&&(In.extractRotation(r.matrixWorld),Yi.setFromRotationMatrix(In),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gd),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Re.DEFAULT_UP=new R(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new R,Nn=new R,zo=new R,Fn=new R,ji=new R,Ki=new R,Ac=new R,ko=new R,Ho=new R,Go=new R,Vo=new ie,Wo=new ie,Xo=new ie;class xn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),mn.subVectors(t,e),r.cross(mn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){mn.subVectors(r,e),Nn.subVectors(n,e),zo.subVectors(t,e);const o=mn.dot(mn),a=mn.dot(Nn),l=mn.dot(zo),c=Nn.dot(Nn),h=Nn.dot(zo),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fn.x),l.addScaledVector(o,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Vo.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Vo.fromBufferAttribute(t,e),Wo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Vo,s.x),o.addScaledVector(Wo,s.y),o.addScaledVector(Xo,s.z),o}static isFrontFacing(t,e,n,r){return mn.subVectors(n,e),Nn.subVectors(t,e),mn.cross(Nn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),mn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;ji.subVectors(r,n),Ki.subVectors(s,n),ko.subVectors(t,n);const l=ji.dot(ko),c=Ki.dot(ko);if(l<=0&&c<=0)return e.copy(n);Ho.subVectors(t,r);const h=ji.dot(Ho),u=Ki.dot(Ho);if(h>=0&&u<=h)return e.copy(r);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ji,o);Go.subVectors(t,s);const p=ji.dot(Go),g=Ki.dot(Go);if(g>=0&&p<=g)return e.copy(s);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ki,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ac.subVectors(s,r),a=(u-h)/(u-h+(p-g)),e.copy(r).addScaledVector(Ac,a);const d=1/(m+v+f);return o=v*d,a=f*d,e.copy(n).addScaledVector(ji,o).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},As={h:0,s:0,l:0};function qo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Jt.workingColorSpace){if(t=Td(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=qo(o,s,t+1/3),this.g=qo(o,s,t),this.b=qo(o,s,t-1/3)}return Jt.toWorkingColorSpace(this,r),this}setStyle(t,e=Je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const n=Uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Jt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Xe(Ie.r*255,0,255))*65536+Math.round(Xe(Ie.g*255,0,255))*256+Math.round(Xe(Ie.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,r=Ie.g,s=Ie.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Je){Jt.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,r=Ie.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(As);const n=Ro(ei.h,As.h,e),r=Ro(ei.s,As.s,e),s=Ro(ei.l,As.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new ft;ft.NAMES=Uu;let Vd=0;class Pr extends Cr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=cs(),this.name="",this.blending=dr,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=wa,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==wa&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qe extends Pr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new R,Cs=new Pt;class ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cs.fromBufferAttribute(this,e),Cs.applyMatrix3(t),this.setXY(e,Cs.x,Cs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),r=We(r,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uc&&(t.usage=this.usage),t}}class Iu extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nu extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Wd=0;const sn=new qt,Yo=new Re,Zi=new R,Ke=new gi,zr=new gi,Ae=new R;class de extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pu(t)?Nu:Iu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{for(let n=0,r=e.count;n<r;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Ke.setFromBufferAttribute(s),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(Ke.min,zr.min),Ke.expandByPoint(Ae),Ae.addVectors(Ke.max,zr.max),Ke.expandByPoint(Ae)):(Ke.expandByPoint(zr.min),Ke.expandByPoint(zr.max))}Ke.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ae.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ae));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ae.fromBufferAttribute(a,c),l&&(Zi.fromBufferAttribute(t,c),Ae.add(Zi)),r=Math.max(r,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new R,l[L]=new R;const c=new R,h=new R,u=new R,f=new Pt,p=new Pt,g=new Pt,v=new R,m=new R;function d(L,w,x){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,x),f.fromBufferAttribute(s,L),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,x),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),a[L].add(v),a[w].add(v),a[x].add(v),l[L].add(m),l[w].add(m),l[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,w=S.length;L<w;++L){const x=S[L],D=x.start,C=x.count;for(let P=D,z=D+C;P<z;P+=3)d(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const b=new R,M=new R,U=new R,T=new R;function A(L){U.fromBufferAttribute(r,L),T.copy(U);const w=a[L];b.copy(w),b.sub(U.multiplyScalar(U.dot(w))).normalize(),M.crossVectors(T,w);const D=M.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,D)}for(let L=0,w=S.length;L<w;++L){const x=S[L],D=x.start,C=x.count;for(let P=D,z=D+C;P<z;P+=3)A(t.getX(P+0)),A(t.getX(P+1)),A(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const r=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new de,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cc=new qt,Mi=new Nl,Rs=new Rr,Rc=new R,Ps=new R,Ds=new R,Ls=new R,$o=new R,Us=new R,Pc=new R,Is=new R;class Vt extends Re{constructor(t=new de,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Us.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&($o.fromBufferAttribute(u,t),o?Us.addScaledVector($o,h):Us.addScaledVector($o.sub(e),h))}e.add(Us)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(s),Mi.copy(t.ray).recast(t.near),!(Rs.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Rs,Rc)===null||Mi.origin.distanceToSquared(Rc)>(t.far-t.near)**2))&&(Cc.copy(s).invert(),Mi.copy(t.ray).applyMatrix4(Cc),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=o[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,U=b;M<U;M+=3){const T=a.getX(M),A=a.getX(M+1),L=a.getX(M+2);r=Ns(this,d,t,n,c,h,u,T,A,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const S=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);r=Ns(this,o,t,n,c,h,u,S,b,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=o[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,U=b;M<U;M+=3){const T=M,A=M+1,L=M+2;r=Ns(this,d,t,n,c,h,u,T,A,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const S=m,b=m+1,M=m+2;r=Ns(this,o,t,n,c,h,u,S,b,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Xd(i,t,e,n,r,s,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===pi,a),l===null)return null;Is.copy(a),Is.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Is);return c<e.near||c>e.far?null:{distance:c,point:Is.clone(),object:i}}function Ns(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,Ps),i.getVertexPosition(l,Ds),i.getVertexPosition(c,Ls);const h=Xd(i,t,e,n,Ps,Ds,Ls,Pc);if(h){const u=new R;xn.getBarycoord(Pc,Ps,Ds,Ls,u),r&&(h.uv=xn.getInterpolatedAttribute(r,a,l,c,u,new Pt)),s&&(h.uv1=xn.getInterpolatedAttribute(s,a,l,c,u,new Pt)),o&&(h.normal=xn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new R,materialIndex:0};xn.getNormal(Ps,Ds,Ls,f.normal),h.face=f,h.barycoord=u}return h}class Rn extends de{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(v,m,d,S,b,M,U,T,A,L,w){const x=M/A,D=U/L,C=M/2,P=U/2,z=T/2,X=A+1,H=L+1;let $=0,V=0;const at=new R;for(let q=0;q<H;q++){const Z=q*D-P;for(let _t=0;_t<X;_t++){const ht=_t*x-C;at[v]=ht*S,at[m]=Z*b,at[d]=z,c.push(at.x,at.y,at.z),at[v]=0,at[m]=0,at[d]=T>0?1:-1,h.push(at.x,at.y,at.z),u.push(_t/A),u.push(1-q/L),$+=1}}for(let q=0;q<L;q++)for(let Z=0;Z<A;Z++){const _t=f+Z+X*q,ht=f+Z+X*(q+1),B=f+(Z+1)+X*(q+1),j=f+(Z+1)+X*q;l.push(_t,ht,j),l.push(ht,B,j),V+=6}a.addGroup(p,V,w),p+=V,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function wr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=wr(i[e]);for(const r in n)t[r]=n[r]}return t}function qd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const so={clone:wr,merge:Be};var Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xe extends Pr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wr(t.uniforms),this.uniformsGroups=qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ou extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new R,Dc=new Pt,Lc=new Pt;class on extends Ou{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,Dc,Lc),e.subVectors(Lc,Dc)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Co*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ji=-90,Qi=1;class jd extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new on(Ji,Qi,t,e);r.layers=this.layers,this.add(r);const s=new on(Ji,Qi,t,e);s.layers=this.layers,this.add(s);const o=new on(Ji,Qi,t,e);o.layers=this.layers,this.add(o);const a=new on(Ji,Qi,t,e);a.layers=this.layers,this.add(a);const l=new on(Ji,Qi,t,e);l.layers=this.layers,this.add(l);const c=new on(Ji,Qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bu extends Ne{constructor(t,e,n,r,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:xr,super(t,e,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kd extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Bu(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Rn(5,5,5),s=new xe({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Vn});s.uniforms.tEquirect.value=e;const o=new Vt(r,s),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=ln),new jd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}const jo=new R,Zd=new R,Jd=new kt;class ai{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=jo.subVectors(n,e).cross(Zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Jd.getNormalMatrix(t),r=this.coplanarPoint(jo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new Rr,Fs=new R;class Ol{constructor(t=new ai,e=new ai,n=new ai,r=new ai,s=new ai,o=new ai){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){const n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],f=r[7],p=r[8],g=r[9],v=r[10],m=r[11],d=r[12],S=r[13],b=r[14],M=r[15];if(n[0].setComponents(l-s,f-c,m-p,M-d).normalize(),n[1].setComponents(l+s,f+c,m+p,M+d).normalize(),n[2].setComponents(l+o,f+h,m+g,M+S).normalize(),n[3].setComponents(l-o,f-h,m-g,M-S).normalize(),n[4].setComponents(l-a,f-u,m-v,M-b).normalize(),e===Hn)n[5].setComponents(l+a,f+u,m+v,M+b).normalize();else if(e===io)n[5].setComponents(a,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Fs.x=r.normal.x>0?t.max.x:t.min.x,Fs.y=r.normal.y>0?t.max.y:t.min.y,Fs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Fs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zu(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Qd(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class hn extends de{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const S=d*f-o;for(let b=0;b<c;b++){const M=b*u-s;g.push(M,-S,0),v.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<a;S++){const b=S+c*d,M=S+c*(d+1),U=S+1+c*(d+1),T=S+1+c*d;p.push(b,M,T),p.push(M,U,T)}this.setIndex(p),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,wp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ep=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$m=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,o0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,a0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,l0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,f0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,d0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,p0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,M0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,y0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,S0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,b0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,C0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,D0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,L0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gt={alphahash_fragment:tp,alphahash_pars_fragment:ep,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:rp,alphatest_pars_fragment:sp,aomap_fragment:op,aomap_pars_fragment:ap,batching_pars_vertex:lp,batching_vertex:cp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:fp,iridescence_fragment:dp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:vp,clipping_planes_vertex:_p,color_fragment:xp,color_pars_fragment:Mp,color_pars_vertex:yp,color_vertex:Sp,common:wp,cube_uv_reflection_fragment:bp,defaultnormal_vertex:Ep,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ap,emissivemap_fragment:Cp,emissivemap_pars_fragment:Rp,colorspace_fragment:Pp,colorspace_pars_fragment:Dp,envmap_fragment:Lp,envmap_common_pars_fragment:Up,envmap_pars_fragment:Ip,envmap_pars_vertex:Np,envmap_physical_pars_fragment:qp,envmap_vertex:Fp,fog_vertex:Op,fog_pars_vertex:Bp,fog_fragment:zp,fog_pars_fragment:kp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Xp,lights_toon_fragment:Yp,lights_toon_pars_fragment:$p,lights_phong_fragment:jp,lights_phong_pars_fragment:Kp,lights_physical_fragment:Zp,lights_physical_pars_fragment:Jp,lights_fragment_begin:Qp,lights_fragment_maps:tm,lights_fragment_end:em,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:sm,map_fragment:om,map_pars_fragment:am,map_particle_fragment:lm,map_particle_pars_fragment:cm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:um,morphinstance_vertex:fm,morphcolor_vertex:dm,morphnormal_vertex:pm,morphtarget_pars_vertex:mm,morphtarget_vertex:gm,normal_fragment_begin:vm,normal_fragment_maps:_m,normal_pars_fragment:xm,normal_pars_vertex:Mm,normal_vertex:ym,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Em,iridescence_pars_fragment:Tm,opaque_fragment:Am,packing:Cm,premultiplied_alpha_fragment:Rm,project_vertex:Pm,dithering_fragment:Dm,dithering_pars_fragment:Lm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:zm,skinning_pars_vertex:km,skinning_vertex:Hm,skinnormal_vertex:Gm,specularmap_fragment:Vm,specularmap_pars_fragment:Wm,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:Ym,transmission_pars_fragment:$m,uv_pars_fragment:jm,uv_pars_vertex:Km,uv_vertex:Zm,worldpos_vertex:Jm,background_vert:Qm,background_frag:t0,backgroundCube_vert:e0,backgroundCube_frag:n0,cube_vert:i0,cube_frag:r0,depth_vert:s0,depth_frag:o0,distanceRGBA_vert:a0,distanceRGBA_frag:l0,equirect_vert:c0,equirect_frag:h0,linedashed_vert:u0,linedashed_frag:f0,meshbasic_vert:d0,meshbasic_frag:p0,meshlambert_vert:m0,meshlambert_frag:g0,meshmatcap_vert:v0,meshmatcap_frag:_0,meshnormal_vert:x0,meshnormal_frag:M0,meshphong_vert:y0,meshphong_frag:S0,meshphysical_vert:w0,meshphysical_frag:b0,meshtoon_vert:E0,meshtoon_frag:T0,points_vert:A0,points_frag:C0,shadow_vert:R0,shadow_frag:P0,sprite_vert:D0,sprite_frag:L0},lt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},En={basic:{uniforms:Be([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Be([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Be([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Be([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Be([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Be([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Be([lt.points,lt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Be([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Be([lt.common,lt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Be([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Be([lt.sprite,lt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Be([lt.common,lt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Be([lt.lights,lt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};En.physical={uniforms:Be([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const Os={r:0,b:0,g:0},Si=new Fe,U0=new qt;function I0(i,t,e,n,r,s,o){const a=new ft(0);let l=s===!0?0:1,c,h,u=null,f=0,p=null;function g(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?e:t).get(b)),b}function v(S){let b=!1;const M=g(S);M===null?d(a,l):M&&M.isColor&&(d(M,1),b=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,b){const M=g(b);M&&(M.isCubeTexture||M.mapping===go)?(h===void 0&&(h=new Vt(new Rn(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:wr(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Si.copy(b.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U0.makeRotationFromEuler(Si)),h.material.toneMapped=Jt.getTransfer(M.colorSpace)!==re,(u!==M||f!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Vt(new hn(2,2),new xe({name:"BackgroundMaterial",uniforms:wr(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(M.colorSpace)!==re,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,b){S.getRGB(Os,Fu(i)),n.buffers.color.setClear(Os.r,Os.g,Os.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:v,addToRenderList:m}}function N0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(x,D,C,P,z){let X=!1;const H=u(P,C,D);s!==H&&(s=H,c(s.object)),X=p(x,P,C,z),X&&g(x,P,C,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(x,D,C,P),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,D,C){const P=C.wireframe===!0;let z=n[x.id];z===void 0&&(z={},n[x.id]=z);let X=z[D.id];X===void 0&&(X={},z[D.id]=X);let H=X[P];return H===void 0&&(H=f(l()),X[P]=H),H}function f(x){const D=[],C=[],P=[];for(let z=0;z<e;z++)D[z]=0,C[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:P,object:x,attributes:{},index:null}}function p(x,D,C,P){const z=s.attributes,X=D.attributes;let H=0;const $=C.getAttributes();for(const V in $)if($[V].location>=0){const q=z[V];let Z=X[V];if(Z===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor)),q===void 0||q.attribute!==Z||Z&&q.data!==Z.data)return!0;H++}return s.attributesNum!==H||s.index!==P}function g(x,D,C,P){const z={},X=D.attributes;let H=0;const $=C.getAttributes();for(const V in $)if($[V].location>=0){let q=X[V];q===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(q=x.instanceColor));const Z={};Z.attribute=q,q&&q.data&&(Z.data=q.data),z[V]=Z,H++}s.attributes=z,s.attributesNum=H,s.index=P}function v(){const x=s.newAttributes;for(let D=0,C=x.length;D<C;D++)x[D]=0}function m(x){d(x,0)}function d(x,D){const C=s.newAttributes,P=s.enabledAttributes,z=s.attributeDivisors;C[x]=1,P[x]===0&&(i.enableVertexAttribArray(x),P[x]=1),z[x]!==D&&(i.vertexAttribDivisor(x,D),z[x]=D)}function S(){const x=s.newAttributes,D=s.enabledAttributes;for(let C=0,P=D.length;C<P;C++)D[C]!==x[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function b(x,D,C,P,z,X,H){H===!0?i.vertexAttribIPointer(x,D,C,z,X):i.vertexAttribPointer(x,D,C,P,z,X)}function M(x,D,C,P){v();const z=P.attributes,X=C.getAttributes(),H=D.defaultAttributeValues;for(const $ in X){const V=X[$];if(V.location>=0){let at=z[$];if(at===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(at=x.instanceColor)),at!==void 0){const q=at.normalized,Z=at.itemSize,_t=t.get(at);if(_t===void 0)continue;const ht=_t.buffer,B=_t.type,j=_t.bytesPerElement,st=B===i.INT||B===i.UNSIGNED_INT||at.gpuType===Cl;if(at.isInterleavedBufferAttribute){const et=at.data,Rt=et.stride,Ut=at.offset;if(et.isInstancedInterleavedBuffer){for(let Wt=0;Wt<V.locationSize;Wt++)d(V.location+Wt,et.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Wt=0;Wt<V.locationSize;Wt++)m(V.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Wt=0;Wt<V.locationSize;Wt++)b(V.location+Wt,Z/V.locationSize,B,q,Rt*j,(Ut+Z/V.locationSize*Wt)*j,st)}else{if(at.isInstancedBufferAttribute){for(let et=0;et<V.locationSize;et++)d(V.location+et,at.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let et=0;et<V.locationSize;et++)m(V.location+et);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let et=0;et<V.locationSize;et++)b(V.location+et,Z/V.locationSize,B,q,Z*j,Z/V.locationSize*et*j,st)}}else if(H!==void 0){const q=H[$];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(V.location,q);break;case 3:i.vertexAttrib3fv(V.location,q);break;case 4:i.vertexAttrib4fv(V.location,q);break;default:i.vertexAttrib1fv(V.location,q)}}}}S()}function U(){L();for(const x in n){const D=n[x];for(const C in D){const P=D[C];for(const z in P)h(P[z].object),delete P[z];delete D[C]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const D=n[x.id];for(const C in D){const P=D[C];for(const z in P)h(P[z].object),delete P[z];delete D[C]}delete n[x.id]}function A(x){for(const D in n){const C=n[D];if(C[x.id]===void 0)continue;const P=C[x.id];for(const z in P)h(P[z].object),delete P[z];delete C[x.id]}}function L(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function F0(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function O0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==qn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Tn&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:U,maxSamples:T}}function B0(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new ai,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const S=s?0:n,b=S*4;let M=d.clippingState||null;l.value=M,M=h(g,f,b,p);for(let U=0;U!==b;++U)M[U]=e[U];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=p+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,M=p;b!==v;++b,M+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function z0(i){let t=new WeakMap;function e(o,a){return a===Da?o.mapping=xr:a===La&&(o.mapping=Mr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Da||a===La)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Kd(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class hs extends Ou{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const lr=4,Uc=[.125,.215,.35,.446,.526,.582],Pi=20,Ko=new hs,Ic=new ft;let Zo=null,Jo=0,Qo=0,ta=!1;const Ai=(1+Math.sqrt(5))/2,tr=1/Ai,Nc=[new R(-Ai,tr,0),new R(Ai,tr,0),new R(-tr,0,Ai),new R(tr,0,Ai),new R(0,Ai,-tr),new R(0,Ai,tr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zo,Jo,Qo),this._renderer.xr.enabled=ta,t.scissorTest=!1,Bs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===Mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Sn,format:Mn,colorSpace:Ar,depthBuffer:!1},r=Fc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k0(s)),this._blurMaterial=H0(s,t,e)}return r}_compileMaterial(t){const e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,Ko)}_sceneToCubeUV(t,e,n,r){const a=new on(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ic),h.toneMapping=fi,h.autoClear=!1;const p=new Qe({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new Vt(new Rn,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Ic),v=!0);for(let d=0;d<6;d++){const S=d%3;S===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):S===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const b=this._cubeSize;Bs(r,S*b,d>2?b:0,b,b),h.setRenderTarget(r),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===xr||t.mapping===Mr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Bs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ko)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Nc[(r-s-1)%Nc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Vt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Pi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Pi;m>Pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);const d=[];let S=0;for(let A=0;A<Pi;++A){const L=A/v,w=Math.exp(-L*L/2);d.push(w),A===0?S+=w:A<m&&(S+=2*w)}for(let A=0;A<d.length;A++)d[A]=d[A]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;const M=this._sizeLods[r],U=3*M*(r>b-lr?r-b+lr:0),T=4*(this._cubeSize-M);Bs(e,U,T,3*M,2*M),l.setRenderTarget(e),l.render(u,Ko)}}function k0(i){const t=[],e=[],n=[];let r=i;const s=i-lr+1+Uc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>i-lr?l=Uc[o-i+lr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,S=new Float32Array(v*g*p),b=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,L=T>2?0:-1,w=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];S.set(w,v*g*T),b.set(f,m*g*T);const x=[T,T,T,T,T,T];M.set(x,d*g*T)}const U=new de;U.setAttribute("position",new ye(S,v)),U.setAttribute("uv",new ye(b,m)),U.setAttribute("faceIndex",new ye(M,d)),t.push(U),r>lr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fc(i,t,e){const n=new qe(i,t,e);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bs(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function H0(i,t,e){const n=new Float32Array(Pi),r=new R(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Oc(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Bc(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Bl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function G0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Da||l===La,h=l===xr||l===Mr;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new al(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(e===null&&(e=new al(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function V0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Xr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function W0(i,t,e,n){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}f.removeEventListener("dispose",o),delete r[f.id];const p=s.get(f);p&&(t.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const v=p[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){const f=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const S=p.array;v=p.version;for(let b=0,M=S.length;b<M;b+=3){const U=S[b+0],T=S[b+1],A=S[b+2];f.push(U,T,T,A,A,U)}}else if(g!==void 0){const S=g.array;v=g.version;for(let b=0,M=S.length/3-1;b<M;b+=3){const U=b+0,T=b+1,A=b+2;f.push(U,T,T,A,A,U)}}else return;const m=new(Pu(f)?Nu:Iu)(f,1);m.version=v;const d=s.get(u);d&&t.remove(d),s.set(u,m)}function h(u){const f=s.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function X0(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,v,0,g);let d=0;for(let S=0;S<g;S++)d+=p[S]*v[S];e.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function q0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Y0(i,t,e){const n=new WeakMap,r=new ie;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let x=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var p=x;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let U=a.attributes.position.count*M,T=1;U>t.maxTextureSize&&(T=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const A=new Float32Array(U*T*4*u),L=new Lu(A,U,T,u);L.type=Tn,L.needsUpdate=!0;const w=M*4;for(let D=0;D<u;D++){const C=d[D],P=S[D],z=b[D],X=U*T*4*D;for(let H=0;H<C.count;H++){const $=H*w;g===!0&&(r.fromBufferAttribute(C,H),A[X+$+0]=r.x,A[X+$+1]=r.y,A[X+$+2]=r.z,A[X+$+3]=0),v===!0&&(r.fromBufferAttribute(P,H),A[X+$+4]=r.x,A[X+$+5]=r.y,A[X+$+6]=r.z,A[X+$+7]=0),m===!0&&(r.fromBufferAttribute(z,H),A[X+$+8]=r.x,A[X+$+9]=r.y,A[X+$+10]=r.z,A[X+$+11]=z.itemSize===4?r.w:1)}}f={count:u,texture:L,size:new Pt(U,T)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function $0(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class ku extends Ne{constructor(t,e,n,r,s,o,a,l,c,h=pr){if(h!==pr&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===pr&&(n=Fi),n===void 0&&h===Sr&&(n=yr),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Hu=new Ne,zc=new ku(1,1),Gu=new Lu,Vu=new Nd,Wu=new Bu,kc=[],Hc=[],Gc=new Float32Array(16),Vc=new Float32Array(9),Wc=new Float32Array(4);function Dr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=kc[r];if(s===void 0&&(s=new Float32Array(r),kc[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _o(i,t){let e=Hc[t];e===void 0&&(e=new Int32Array(t),Hc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function Q0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Wc.set(n),i.uniformMatrix2fv(this.addr,!1,Wc),Te(e,n)}}function tg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Vc.set(n),i.uniformMatrix3fv(this.addr,!1,Vc),Te(e,n)}}function eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Gc.set(n),i.uniformMatrix4fv(this.addr,!1,Gc),Te(e,n)}}function ng(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function og(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function hg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(zc.compareFunction=Ru,s=zc):s=Hu,e.setTexture2D(t||s,r)}function ug(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Vu,r)}function fg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Wu,r)}function dg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Gu,r)}function pg(i){switch(i){case 5126:return j0;case 35664:return K0;case 35665:return Z0;case 35666:return J0;case 35674:return Q0;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return rg;case 35669:case 35673:return sg;case 5125:return og;case 36294:return ag;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}function mg(i,t){i.uniform1fv(this.addr,t)}function gg(i,t){const e=Dr(t,this.size,2);i.uniform2fv(this.addr,e)}function vg(i,t){const e=Dr(t,this.size,3);i.uniform3fv(this.addr,e)}function _g(i,t){const e=Dr(t,this.size,4);i.uniform4fv(this.addr,e)}function xg(i,t){const e=Dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mg(i,t){const e=Dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yg(i,t){const e=Dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sg(i,t){i.uniform1iv(this.addr,t)}function wg(i,t){i.uniform2iv(this.addr,t)}function bg(i,t){i.uniform3iv(this.addr,t)}function Eg(i,t){i.uniform4iv(this.addr,t)}function Tg(i,t){i.uniform1uiv(this.addr,t)}function Ag(i,t){i.uniform2uiv(this.addr,t)}function Cg(i,t){i.uniform3uiv(this.addr,t)}function Rg(i,t){i.uniform4uiv(this.addr,t)}function Pg(i,t,e){const n=this.cache,r=t.length,s=_o(e,r);Ee(n,s)||(i.uniform1iv(this.addr,s),Te(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Hu,s[o])}function Dg(i,t,e){const n=this.cache,r=t.length,s=_o(e,r);Ee(n,s)||(i.uniform1iv(this.addr,s),Te(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Vu,s[o])}function Lg(i,t,e){const n=this.cache,r=t.length,s=_o(e,r);Ee(n,s)||(i.uniform1iv(this.addr,s),Te(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Wu,s[o])}function Ug(i,t,e){const n=this.cache,r=t.length,s=_o(e,r);Ee(n,s)||(i.uniform1iv(this.addr,s),Te(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Gu,s[o])}function Ig(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return vg;case 35666:return _g;case 35674:return xg;case 35675:return Mg;case 35676:return yg;case 5124:case 35670:return Sg;case 35667:case 35671:return wg;case 35668:case 35672:return bg;case 35669:case 35673:return Eg;case 5125:return Tg;case 36294:return Ag;case 36295:return Cg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ug}}class Ng{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pg(e.type)}}class Fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}}class Og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const ea=/(\w+)(\])?(\[|\.)?/g;function Xc(i,t){i.seq.push(t),i.map[t.id]=t}function Bg(i,t,e){const n=i.name,r=n.length;for(ea.lastIndex=0;;){const s=ea.exec(n),o=ea.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Xc(e,c===void 0?new Ng(a,i,t):new Fg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Og(a),Xc(e,u)),e=u}}}class Js{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Bg(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function qc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const zg=37297;let kg=0;function Hg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Yc=new kt;function Gg(i){Jt._getMatrix(Yc,Jt.workingColorSpace,i);const t=`mat3( ${Yc.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case vo:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $c(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+Hg(i.getShaderSource(t),o)}else return r}function Vg(i,t){const e=Gg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wg(i,t){let e;switch(t){case cd:e="Linear";break;case hd:e="Reinhard";break;case ud:e="Cineon";break;case vu:e="ACESFilmic";break;case dd:e="AgX";break;case pd:e="Neutral";break;case fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const zs=new R;function Xg(){Jt.getLuminanceCoefficients(zs);const i=zs.x.toFixed(4),t=zs.y.toFixed(4),e=zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function Yg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $g(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qr(i){return i!==""}function jc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i){return i.replace(jg,Zg)}const Kg=new Map;function Zg(i,t){let e=Gt[t];if(e===void 0){const n=Kg.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ll(e)}const Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(Jg,Qg)}function Qg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function tv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===mu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function ev(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case Mr:t="ENVMAP_TYPE_CUBE";break;case go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Mr:t="ENVMAP_MODE_REFRACTION";break}return t}function iv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gu:t="ENVMAP_BLENDING_MULTIPLY";break;case ad:t="ENVMAP_BLENDING_MIX";break;case ld:t="ENVMAP_BLENDING_ADD";break}return t}function rv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sv(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=tv(e),c=ev(e),h=nv(e),u=iv(e),f=rv(e),p=qg(e),g=Yg(s),v=r.createProgram();let m,d,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qr).join(`
`),d.length>0&&(d+=`
`)):(m=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),d=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==fi?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Vg("linearToOutputTexel",e.outputColorSpace),Xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),o=ll(o),o=jc(o,e),o=Kc(o,e),a=ll(a),a=jc(a,e),a=Kc(a,e),o=Zc(o),a=Zc(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=S+m+o,M=S+d+a,U=qc(r,r.VERTEX_SHADER,b),T=qc(r,r.FRAGMENT_SHADER,M);r.attachShader(v,U),r.attachShader(v,T),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(D){if(i.debug.checkShaderErrors){const C=r.getProgramInfoLog(v).trim(),P=r.getShaderInfoLog(U).trim(),z=r.getShaderInfoLog(T).trim();let X=!0,H=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,U,T);else{const $=$c(r,U,"vertex"),V=$c(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+C+`
`+$+`
`+V)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(P===""||z==="")&&(H=!1);H&&(D.diagnostics={runnable:X,programLog:C,vertexShader:{log:P,prefix:m},fragmentShader:{log:z,prefix:d}})}r.deleteShader(U),r.deleteShader(T),L=new Js(r,v),w=$g(r,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(v,zg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=T,this}let ov=0;class av{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new lv(t),e.set(t,n)),n}}class lv{constructor(t){this.id=ov++,this.code=t,this.usedTimes=0}}function cv(i,t,e,n,r,s,o){const a=new Fl,l=new av,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,x,D,C,P){const z=C.fog,X=P.geometry,H=w.isMeshStandardMaterial?C.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),V=$&&$.mapping===go?$.image.height:null,at=g[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Z=q!==void 0?q.length:0;let _t=0;X.morphAttributes.position!==void 0&&(_t=1),X.morphAttributes.normal!==void 0&&(_t=2),X.morphAttributes.color!==void 0&&(_t=3);let ht,B,j,st;if(at){const ne=En[at];ht=ne.vertexShader,B=ne.fragmentShader}else ht=w.vertexShader,B=w.fragmentShader,l.update(w),j=l.getVertexShaderID(w),st=l.getFragmentShaderID(w);const et=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Ut=P.isInstancedMesh===!0,Wt=P.isBatchedMesh===!0,pe=!!w.map,Kt=!!w.matcap,Me=!!$,O=!!w.aoMap,nn=!!w.lightMap,Yt=!!w.bumpMap,$t=!!w.normalMap,Lt=!!w.displacementMap,le=!!w.emissiveMap,Dt=!!w.metalnessMap,E=!!w.roughnessMap,_=w.anisotropy>0,k=w.clearcoat>0,J=w.dispersion>0,tt=w.iridescence>0,K=w.sheen>0,Tt=w.transmission>0,ut=_&&!!w.anisotropyMap,xt=k&&!!w.clearcoatMap,Zt=k&&!!w.clearcoatNormalMap,nt=k&&!!w.clearcoatRoughnessMap,Mt=tt&&!!w.iridescenceMap,It=tt&&!!w.iridescenceThicknessMap,Nt=K&&!!w.sheenColorMap,yt=K&&!!w.sheenRoughnessMap,jt=!!w.specularMap,Ht=!!w.specularColorMap,se=!!w.specularIntensityMap,I=Tt&&!!w.transmissionMap,ct=Tt&&!!w.thicknessMap,Y=!!w.gradientMap,Q=!!w.alphaMap,mt=w.alphaTest>0,dt=!!w.alphaHash,Bt=!!w.extensions;let ve=fi;w.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ve=i.toneMapping);const Le={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:ht,fragmentShader:B,defines:w.defines,customVertexShaderID:j,customFragmentShaderID:st,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Wt,batchingColor:Wt&&P._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&P.instanceColor!==null,instancingMorph:Ut&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ar,alphaToCoverage:!!w.alphaToCoverage,map:pe,matcap:Kt,envMap:Me,envMapMode:Me&&$.mapping,envMapCubeUVHeight:V,aoMap:O,lightMap:nn,bumpMap:Yt,normalMap:$t,displacementMap:f&&Lt,emissiveMap:le,normalMapObjectSpace:$t&&w.normalMapType===_d,normalMapTangentSpace:$t&&w.normalMapType===Cu,metalnessMap:Dt,roughnessMap:E,anisotropy:_,anisotropyMap:ut,clearcoat:k,clearcoatMap:xt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:tt,iridescenceMap:Mt,iridescenceThicknessMap:It,sheen:K,sheenColorMap:Nt,sheenRoughnessMap:yt,specularMap:jt,specularColorMap:Ht,specularIntensityMap:se,transmission:Tt,transmissionMap:I,thicknessMap:ct,gradientMap:Y,opaque:w.transparent===!1&&w.blending===dr&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:mt,alphaHash:dt,combine:w.combine,mapUv:pe&&v(w.map.channel),aoMapUv:O&&v(w.aoMap.channel),lightMapUv:nn&&v(w.lightMap.channel),bumpMapUv:Yt&&v(w.bumpMap.channel),normalMapUv:$t&&v(w.normalMap.channel),displacementMapUv:Lt&&v(w.displacementMap.channel),emissiveMapUv:le&&v(w.emissiveMap.channel),metalnessMapUv:Dt&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:ut&&v(w.anisotropyMap.channel),clearcoatMapUv:xt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:It&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:yt&&v(w.sheenRoughnessMap.channel),specularMapUv:jt&&v(w.specularMap.channel),specularColorMapUv:Ht&&v(w.specularColorMap.channel),specularIntensityMapUv:se&&v(w.specularIntensityMap.channel),transmissionMapUv:I&&v(w.transmissionMap.channel),thicknessMapUv:ct&&v(w.thicknessMap.channel),alphaMapUv:Q&&v(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&($t||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!X.attributes.uv&&(pe||Q),fog:!!z,useFog:w.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:P.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:_t,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:pe&&w.map.isVideoTexture===!0&&Jt.getTransfer(w.map.colorSpace)===re,decodeVideoTextureEmissive:le&&w.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(w.emissiveMap.colorSpace)===re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===we,flipSided:w.side===Ge,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function d(w){const x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)x.push(D),x.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(S(x,w),b(x,w),x.push(i.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function S(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function b(w,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),w.push(a.mask)}function M(w){const x=g[w.type];let D;if(x){const C=En[x];D=so.clone(C.uniforms)}else D=w.uniforms;return D}function U(w,x){let D;for(let C=0,P=h.length;C<P;C++){const z=h[C];if(z.cacheKey===x){D=z,++D.usedTimes;break}}return D===void 0&&(D=new sv(i,x,w,s),h.push(D)),D}function T(w){if(--w.usedTimes===0){const x=h.indexOf(w);h[x]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:U,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:L}}function hv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function uv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function th(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(u,f,p,g,v,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function a(u,f,p,g,v,m){const d=o(u,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):e.push(d)}function l(u,f,p,g,v,m){const d=o(u,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||uv),n.length>1&&n.sort(f||Qc),r.length>1&&r.sort(f||Qc)}function h(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function fv(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new th,i.set(n,[o])):r>=s.length?(o=new th,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new ft};break;case"SpotLight":e={position:new R,direction:new R,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function pv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let mv=0;function gv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vv(i){const t=new dv,e=pv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const r=new R,s=new qt,o=new qt;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,S=0,b=0,M=0,U=0,T=0,A=0;c.sort(gv);for(let w=0,x=c.length;w<x;w++){const D=c[w],C=D.color,P=D.intensity,z=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=C.r*P,u+=C.g*P,f+=C.b*P;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],P);A++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,V=e.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=D.shadow.matrix,S++}n.directional[p]=H,p++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(C).multiplyScalar(P),H.distance=z,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[v]=H;const $=D.shadow;if(D.map&&(n.spotLightMap[U]=D.map,U++,$.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[v]=$.matrix,D.castShadow){const V=e.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=X,M++}v++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(C).multiplyScalar(P),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=H,m++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const $=D.shadow,V=e.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=H,g++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(P),H.groundColor.copy(D.groundColor).multiplyScalar(P),n.hemi[d]=H,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==S||L.numPointShadows!==b||L.numSpotShadows!==M||L.numSpotMaps!==U||L.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+U-T,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=S,L.numPointShadows=b,L.numSpotShadows=M,L.numSpotMaps=U,L.numLightProbes=A,n.version=mv++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){const b=c[d];if(b.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(b.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function eh(i){const t=new vv(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function _v(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new eh(i),t.set(r,[a])):s>=o.length?(a=new eh(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class xv extends Pr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mv extends Pr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function wv(i,t,e){let n=new Ol;const r=new Pt,s=new Pt,o=new ie,a=new xv({depthPacking:vd}),l=new Mv,c={},h=e.maxTextureSize,u={[pi]:Ge,[Ge]:pi,[we]:we},f=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:yv,fragmentShader:Sv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new de;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Vt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pu;let d=this.type;this.render=function(T,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),x=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Vn),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const P=d!==On&&this.type===On,z=d===On&&this.type!==On;for(let X=0,H=T.length;X<H;X++){const $=T[X],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const at=V.getFrameExtents();if(r.multiply(at),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/at.x),r.x=s.x*at.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/at.y),r.y=s.y*at.y,V.mapSize.y=s.y)),V.map===null||P===!0||z===!0){const Z=this.type!==On?{minFilter:en,magFilter:en}:{};V.map!==null&&V.map.dispose(),V.map=new qe(r.x,r.y,Z),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const q=V.getViewportCount();for(let Z=0;Z<q;Z++){const _t=V.getViewport(Z);o.set(s.x*_t.x,s.y*_t.y,s.x*_t.z,s.y*_t.w),C.viewport(o),V.updateMatrices($,Z),n=V.getFrustum(),M(A,L,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===On&&S(V,L),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,x,D)};function S(T,A){const L=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new qe(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,L,p,v,null)}function b(T,A,L,w){let x=null;const D=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)x=D;else if(x=L.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const C=x.uuid,P=A.uuid;let z=c[C];z===void 0&&(z={},c[C]=z);let X=z[P];X===void 0&&(X=x.clone(),z[P]=X,A.addEventListener("dispose",U)),x=X}if(x.visible=A.visible,x.wireframe=A.wireframe,w===On?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const C=i.properties.get(x);C.light=L}return x}function M(T,A,L,w,x){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===On)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const P=t.update(T),z=T.material;if(Array.isArray(z)){const X=P.groups;for(let H=0,$=X.length;H<$;H++){const V=X[H],at=z[V.materialIndex];if(at&&at.visible){const q=b(T,at,w,x);T.onBeforeShadow(i,T,A,L,P,q,V),i.renderBufferDirect(L,null,P,q,T,V),T.onAfterShadow(i,T,A,L,P,q,V)}}}else if(z.visible){const X=b(T,z,w,x);T.onBeforeShadow(i,T,A,L,P,X,null),i.renderBufferDirect(L,null,P,X,T,null),T.onAfterShadow(i,T,A,L,P,X,null)}}const C=T.children;for(let P=0,z=C.length;P<z;P++)M(C[P],A,L,w,x)}function U(T){T.target.removeEventListener("dispose",U);for(const L in c){const w=c[L],x=T.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}const bv={[ba]:Ea,[Ta]:Ra,[Aa]:Pa,[_r]:Ca,[Ea]:ba,[Ra]:Ta,[Pa]:Aa,[Ca]:_r};function Ev(i,t){function e(){let I=!1;const ct=new ie;let Y=null;const Q=new ie(0,0,0,0);return{setMask:function(mt){Y!==mt&&!I&&(i.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){I=mt},setClear:function(mt,dt,Bt,ve,Le){Le===!0&&(mt*=ve,dt*=ve,Bt*=ve),ct.set(mt,dt,Bt,ve),Q.equals(ct)===!1&&(i.clearColor(mt,dt,Bt,ve),Q.copy(ct))},reset:function(){I=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let I=!1,ct=!1,Y=null,Q=null,mt=null;return{setReversed:function(dt){if(ct!==dt){const Bt=t.get("EXT_clip_control");ct?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const ve=mt;mt=null,this.setClear(ve)}ct=dt},getReversed:function(){return ct},setTest:function(dt){dt?et(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(dt){Y!==dt&&!I&&(i.depthMask(dt),Y=dt)},setFunc:function(dt){if(ct&&(dt=bv[dt]),Q!==dt){switch(dt){case ba:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=dt}},setLocked:function(dt){I=dt},setClear:function(dt){mt!==dt&&(ct&&(dt=1-dt),i.clearDepth(dt),mt=dt)},reset:function(){I=!1,Y=null,Q=null,mt=null,ct=!1}}}function r(){let I=!1,ct=null,Y=null,Q=null,mt=null,dt=null,Bt=null,ve=null,Le=null;return{setTest:function(ne){I||(ne?et(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(ne){ct!==ne&&!I&&(i.stencilMask(ne),ct=ne)},setFunc:function(ne,un,Pn){(Y!==ne||Q!==un||mt!==Pn)&&(i.stencilFunc(ne,un,Pn),Y=ne,Q=un,mt=Pn)},setOp:function(ne,un,Pn){(dt!==ne||Bt!==un||ve!==Pn)&&(i.stencilOp(ne,un,Pn),dt=ne,Bt=un,ve=Pn)},setLocked:function(ne){I=ne},setClear:function(ne){Le!==ne&&(i.clearStencil(ne),Le=ne)},reset:function(){I=!1,ct=null,Y=null,Q=null,mt=null,dt=null,Bt=null,ve=null,Le=null}}}const s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,S=null,b=null,M=null,U=null,T=null,A=new ft(0,0,0),L=0,w=!1,x=null,D=null,C=null,P=null,z=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=$>=2);let at=null,q={};const Z=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),ht=new ie().fromArray(Z),B=new ie().fromArray(_t);function j(I,ct,Y,Q){const mt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(I,dt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<Y;Bt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ct+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return dt}const st={};st[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(_r),Yt(!1),$t(ac),et(i.CULL_FACE),O(Vn);function et(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Rt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ut(I,ct){return u[I]!==ct?(i.bindFramebuffer(I,ct),u[I]=ct,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Wt(I,ct){let Y=p,Q=!1;if(I){Y=f.get(ct),Y===void 0&&(Y=[],f.set(ct,Y));const mt=I.textures;if(Y.length!==mt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Bt=mt.length;dt<Bt;dt++)Y[dt]=i.COLOR_ATTACHMENT0+dt;Y.length=mt.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function pe(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const Kt={[Ri]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[Xf]:i.FUNC_REVERSE_SUBTRACT};Kt[qf]=i.MIN,Kt[Yf]=i.MAX;const Me={[$f]:i.ZERO,[jf]:i.ONE,[Kf]:i.SRC_COLOR,[Sa]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[td]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[wa]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Qf]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function O(I,ct,Y,Q,mt,dt,Bt,ve,Le,ne){if(I===Vn){v===!0&&(Rt(i.BLEND),v=!1);return}if(v===!1&&(et(i.BLEND),v=!0),I!==Vf){if(I!==m||ne!==w){if((d!==Ri||M!==Ri)&&(i.blendEquation(i.FUNC_ADD),d=Ri,M=Ri),ne)switch(I){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vr:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}S=null,b=null,U=null,T=null,A.set(0,0,0),L=0,m=I,w=ne}return}mt=mt||ct,dt=dt||Y,Bt=Bt||Q,(ct!==d||mt!==M)&&(i.blendEquationSeparate(Kt[ct],Kt[mt]),d=ct,M=mt),(Y!==S||Q!==b||dt!==U||Bt!==T)&&(i.blendFuncSeparate(Me[Y],Me[Q],Me[dt],Me[Bt]),S=Y,b=Q,U=dt,T=Bt),(ve.equals(A)===!1||Le!==L)&&(i.blendColor(ve.r,ve.g,ve.b,Le),A.copy(ve),L=Le),m=I,w=!1}function nn(I,ct){I.side===we?Rt(i.CULL_FACE):et(i.CULL_FACE);let Y=I.side===Ge;ct&&(Y=!Y),Yt(Y),I.blending===dr&&I.transparent===!1?O(Vn):O(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const Q=I.stencilWrite;a.setTest(Q),Q&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),le(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(I){x!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),x=I)}function $t(I){I!==Hf?(et(i.CULL_FACE),I!==D&&(I===ac?i.cullFace(i.BACK):I===Gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),D=I}function Lt(I){I!==C&&(H&&i.lineWidth(I),C=I)}function le(I,ct,Y){I?(et(i.POLYGON_OFFSET_FILL),(P!==ct||z!==Y)&&(i.polygonOffset(ct,Y),P=ct,z=Y)):Rt(i.POLYGON_OFFSET_FILL)}function Dt(I){I?et(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function E(I){I===void 0&&(I=i.TEXTURE0+X-1),at!==I&&(i.activeTexture(I),at=I)}function _(I,ct,Y){Y===void 0&&(at===null?Y=i.TEXTURE0+X-1:Y=at);let Q=q[Y];Q===void 0&&(Q={type:void 0,texture:void 0},q[Y]=Q),(Q.type!==I||Q.texture!==ct)&&(at!==Y&&(i.activeTexture(Y),at=Y),i.bindTexture(I,ct||st[I]),Q.type=I,Q.texture=ct)}function k(){const I=q[at];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Nt(I){ht.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ht.copy(I))}function yt(I){B.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),B.copy(I))}function jt(I,ct){let Y=c.get(ct);Y===void 0&&(Y=new WeakMap,c.set(ct,Y));let Q=Y.get(I);Q===void 0&&(Q=i.getUniformBlockIndex(ct,I.name),Y.set(I,Q))}function Ht(I,ct){const Q=c.get(ct).get(I);l.get(ct)!==Q&&(i.uniformBlockBinding(ct,Q,I.__bindingPointIndex),l.set(ct,Q))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,q={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,S=null,b=null,M=null,U=null,T=null,A=new ft(0,0,0),L=0,w=!1,x=null,D=null,C=null,P=null,z=null,ht.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:et,disable:Rt,bindFramebuffer:Ut,drawBuffers:Wt,useProgram:pe,setBlending:O,setMaterial:nn,setFlipSided:Yt,setCullFace:$t,setLineWidth:Lt,setPolygonOffset:le,setScissorTest:Dt,activeTexture:E,bindTexture:_,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:Mt,texImage3D:It,updateUBOMapping:jt,uniformBlockBinding:Ht,texStorage2D:Zt,texStorage3D:nt,texSubImage2D:K,texSubImage3D:Tt,compressedTexSubImage2D:ut,compressedTexSubImage3D:xt,scissor:Nt,viewport:yt,reset:se}}function nh(i,t,e,n){const r=Tv(n);switch(e){case Su:return i*t;case bu:return i*t;case Eu:return i*t*2;case Dl:return i*t/r.components*r.byteLength;case Ll:return i*t/r.components*r.byteLength;case Tu:return i*t*2/r.components*r.byteLength;case Ul:return i*t*2/r.components*r.byteLength;case wu:return i*t*3/r.components*r.byteLength;case Mn:return i*t*4/r.components*r.byteLength;case Il:return i*t*4/r.components*r.byteLength;case Ys:case $s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case js:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:case Oa:return Math.max(i,16)*Math.max(t,8)/4;case Ia:case Fa:return Math.max(i,8)*Math.max(t,8)/2;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zs:case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Au:case il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rl:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tv(i){switch(i){case qn:case xu:return{byteLength:1,components:1};case rs:case Mu:case Sn:return{byteLength:2,components:1};case Rl:case Pl:return{byteLength:2,components:4};case Fi:case Cl:case Tn:return{byteLength:4,components:1};case yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Av(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return p?new OffscreenCanvas(E,_):ro("canvas")}function v(E,_,k){let J=1;const tt=Dt(E);if((tt.width>k||tt.height>k)&&(J=k/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(J*tt.width),Tt=Math.floor(J*tt.height);u===void 0&&(u=g(K,Tt));const ut=_?g(K,Tt):u;return ut.width=K,ut.height=Tt,ut.getContext("2d").drawImage(E,0,0,K,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Tt+")."),ut}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,_,k,J,tt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=_;if(_===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8)),_===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),_===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8)),_===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),_===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),_===i.RGBA){const Tt=tt?vo:Jt.getTransfer(J);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=Tt===re?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(E,_){let k;return E?_===null||_===Fi||_===yr?k=i.DEPTH24_STENCIL8:_===Tn?k=i.DEPTH32F_STENCIL8:_===rs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Fi||_===yr?k=i.DEPTH_COMPONENT24:_===Tn?k=i.DEPTH_COMPONENT32F:_===rs&&(k=i.DEPTH_COMPONENT16),k}function U(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==en&&E.minFilter!==ln?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function T(E){const _=E.target;_.removeEventListener("dispose",T),L(_),_.isVideoTexture&&h.delete(_)}function A(E){const _=E.target;_.removeEventListener("dispose",A),x(_)}function L(E){const _=n.get(E);if(_.__webglInit===void 0)return;const k=E.source,J=f.get(k);if(J){const tt=J[_.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(E),Object.keys(J).length===0&&f.delete(k)}n.remove(E)}function w(E){const _=n.get(E);i.deleteTexture(_.__webglTexture);const k=E.source,J=f.get(k);delete J[_.__cacheKey],o.memory.textures--}function x(E){const _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let tt=0;tt<_.__webglFramebuffer[J].length;tt++)i.deleteFramebuffer(_.__webglFramebuffer[J][tt]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const k=E.textures;for(let J=0,tt=k.length;J<tt;J++){const K=n.get(k[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(k[J])}n.remove(E)}let D=0;function C(){D=0}function P(){const E=D;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),D+=1,E}function z(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function X(E,_){const k=n.get(E);if(E.isVideoTexture&&Lt(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){const J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(k,E,_);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+_)}function H(E,_){const k=n.get(E);if(E.version>0&&k.__version!==E.version){B(k,E,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+_)}function $(E,_){const k=n.get(E);if(E.version>0&&k.__version!==E.version){B(k,E,_);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+_)}function V(E,_){const k=n.get(E);if(E.version>0&&k.__version!==E.version){j(k,E,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+_)}const at={[is]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},q={[en]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[xs]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Z={[xd]:i.NEVER,[Ed]:i.ALWAYS,[Md]:i.LESS,[Ru]:i.LEQUAL,[yd]:i.EQUAL,[bd]:i.GEQUAL,[Sd]:i.GREATER,[wd]:i.NOTEQUAL};function _t(E,_){if(_.type===Tn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===ln||_.magFilter===Ao||_.magFilter===xs||_.magFilter===ui||_.minFilter===ln||_.minFilter===Ao||_.minFilter===xs||_.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,at[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,at[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,at[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,q[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,q[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Z[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===en||_.minFilter!==xs&&_.minFilter!==ui||_.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ht(E,_){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",T));const J=_.source;let tt=f.get(J);tt===void 0&&(tt={},f.set(J,tt));const K=z(_);if(K!==E.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[K].usedTimes++;const Tt=tt[E.__cacheKey];Tt!==void 0&&(tt[E.__cacheKey].usedTimes--,Tt.usedTimes===0&&w(_)),E.__cacheKey=K,E.__webglTexture=tt[K].texture}return k}function B(E,_,k){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);const tt=ht(E,_),K=_.source;e.bindTexture(J,E.__webglTexture,i.TEXTURE0+k);const Tt=n.get(K);if(K.version!==Tt.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);const ut=Jt.getPrimaries(Jt.workingColorSpace),xt=_.colorSpace===hi?null:Jt.getPrimaries(_.colorSpace),Zt=_.colorSpace===hi||ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let nt=v(_.image,!1,r.maxTextureSize);nt=le(_,nt);const Mt=s.convert(_.format,_.colorSpace),It=s.convert(_.type);let Nt=b(_.internalFormat,Mt,It,_.colorSpace,_.isVideoTexture);_t(J,_);let yt;const jt=_.mipmaps,Ht=_.isVideoTexture!==!0,se=Tt.__version===void 0||tt===!0,I=K.dataReady,ct=U(_,nt);if(_.isDepthTexture)Nt=M(_.format===Sr,_.type),se&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Nt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,Mt,It,null));else if(_.isDataTexture)if(jt.length>0){Ht&&se&&e.texStorage2D(i.TEXTURE_2D,ct,Nt,jt[0].width,jt[0].height);for(let Y=0,Q=jt.length;Y<Q;Y++)yt=jt[Y],Ht?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,Mt,It,yt.data):e.texImage2D(i.TEXTURE_2D,Y,Nt,yt.width,yt.height,0,Mt,It,yt.data);_.generateMipmaps=!1}else Ht?(se&&e.texStorage2D(i.TEXTURE_2D,ct,Nt,nt.width,nt.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,Mt,It,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,Mt,It,nt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ht&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Nt,jt[0].width,jt[0].height,nt.depth);for(let Y=0,Q=jt.length;Y<Q;Y++)if(yt=jt[Y],_.format!==Mn)if(Mt!==null)if(Ht){if(I)if(_.layerUpdates.size>0){const mt=nh(yt.width,yt.height,_.format,_.type);for(const dt of _.layerUpdates){const Bt=yt.data.subarray(dt*mt/yt.data.BYTES_PER_ELEMENT,(dt+1)*mt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,dt,yt.width,yt.height,1,Mt,Bt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,nt.depth,Mt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Nt,yt.width,yt.height,nt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,nt.depth,Mt,It,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Nt,yt.width,yt.height,nt.depth,0,Mt,It,yt.data)}else{Ht&&se&&e.texStorage2D(i.TEXTURE_2D,ct,Nt,jt[0].width,jt[0].height);for(let Y=0,Q=jt.length;Y<Q;Y++)yt=jt[Y],_.format!==Mn?Mt!==null?Ht?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,Mt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Nt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,Mt,It,yt.data):e.texImage2D(i.TEXTURE_2D,Y,Nt,yt.width,yt.height,0,Mt,It,yt.data)}else if(_.isDataArrayTexture)if(Ht){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Nt,nt.width,nt.height,nt.depth),I)if(_.layerUpdates.size>0){const Y=nh(nt.width,nt.height,_.format,_.type);for(const Q of _.layerUpdates){const mt=nt.data.subarray(Q*Y/nt.data.BYTES_PER_ELEMENT,(Q+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,Mt,It,mt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Mt,It,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,nt.width,nt.height,nt.depth,0,Mt,It,nt.data);else if(_.isData3DTexture)Ht?(se&&e.texStorage3D(i.TEXTURE_3D,ct,Nt,nt.width,nt.height,nt.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Mt,It,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,nt.width,nt.height,nt.depth,0,Mt,It,nt.data);else if(_.isFramebufferTexture){if(se)if(Ht)e.texStorage2D(i.TEXTURE_2D,ct,Nt,nt.width,nt.height);else{let Y=nt.width,Q=nt.height;for(let mt=0;mt<ct;mt++)e.texImage2D(i.TEXTURE_2D,mt,Nt,Y,Q,0,Mt,It,null),Y>>=1,Q>>=1}}else if(jt.length>0){if(Ht&&se){const Y=Dt(jt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Nt,Y.width,Y.height)}for(let Y=0,Q=jt.length;Y<Q;Y++)yt=jt[Y],Ht?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Mt,It,yt):e.texImage2D(i.TEXTURE_2D,Y,Nt,Mt,It,yt);_.generateMipmaps=!1}else if(Ht){if(se){const Y=Dt(nt);e.texStorage2D(i.TEXTURE_2D,ct,Nt,Y.width,Y.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,It,nt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Mt,It,nt);m(_)&&d(J),Tt.__version=K.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function j(E,_,k){if(_.image.length!==6)return;const J=ht(E,_),tt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);const K=n.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+k);const Tt=Jt.getPrimaries(Jt.workingColorSpace),ut=_.colorSpace===hi?null:Jt.getPrimaries(_.colorSpace),xt=_.colorSpace===hi||Tt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Zt=_.isCompressedTexture||_.image[0].isCompressedTexture,nt=_.image[0]&&_.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!Zt&&!nt?Mt[Q]=v(_.image[Q],!0,r.maxCubemapSize):Mt[Q]=nt?_.image[Q].image:_.image[Q],Mt[Q]=le(_,Mt[Q]);const It=Mt[0],Nt=s.convert(_.format,_.colorSpace),yt=s.convert(_.type),jt=b(_.internalFormat,Nt,yt,_.colorSpace),Ht=_.isVideoTexture!==!0,se=K.__version===void 0||J===!0,I=tt.dataReady;let ct=U(_,It);_t(i.TEXTURE_CUBE_MAP,_);let Y;if(Zt){Ht&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,jt,It.width,It.height);for(let Q=0;Q<6;Q++){Y=Mt[Q].mipmaps;for(let mt=0;mt<Y.length;mt++){const dt=Y[mt];_.format!==Mn?Nt!==null?Ht?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,dt.width,dt.height,Nt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,jt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,dt.width,dt.height,Nt,yt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,jt,dt.width,dt.height,0,Nt,yt,dt.data)}}}else{if(Y=_.mipmaps,Ht&&se){Y.length>0&&ct++;const Q=Dt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,Nt,yt,Mt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,Mt[Q].width,Mt[Q].height,0,Nt,yt,Mt[Q].data);for(let mt=0;mt<Y.length;mt++){const Bt=Y[mt].image[Q].image;Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Bt.width,Bt.height,Nt,yt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,jt,Bt.width,Bt.height,0,Nt,yt,Bt.data)}}else{Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Nt,yt,Mt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,Nt,yt,Mt[Q]);for(let mt=0;mt<Y.length;mt++){const dt=Y[mt];Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Nt,yt,dt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,jt,Nt,yt,dt.image[Q])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),K.__version=tt.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function st(E,_,k,J,tt,K){const Tt=s.convert(k.format,k.colorSpace),ut=s.convert(k.type),xt=b(k.internalFormat,Tt,ut,k.colorSpace),Zt=n.get(_),nt=n.get(k);if(nt.__renderTarget=_,!Zt.__hasExternalTextures){const Mt=Math.max(1,_.width>>K),It=Math.max(1,_.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,xt,Mt,It,_.depth,0,Tt,ut,null):e.texImage2D(tt,K,xt,Mt,It,0,Tt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),$t(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,tt,nt.__webglTexture,0,Yt(_)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,tt,nt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(E,_,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){const J=_.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=M(_.stencilBuffer,tt),Tt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Yt(_);$t(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,K,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,E)}else{const J=_.textures;for(let tt=0;tt<J.length;tt++){const K=J[tt],Tt=s.convert(K.format,K.colorSpace),ut=s.convert(K.type),xt=b(K.internalFormat,Tt,ut,K.colorSpace),Zt=Yt(_);k&&$t(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,xt,_.width,_.height):$t(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,xt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,xt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);const tt=J.__webglTexture,K=Yt(_);if(_.depthTexture.format===pr)$t(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(_.depthTexture.format===Sr)$t(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ut(E){const _=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const J=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){const tt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),_.__depthDisposeCallback=tt}_.__boundDepthTexture=J}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Rt(_.__webglFramebuffer,E)}else if(k){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=i.createRenderbuffer(),et(_.__webglDepthbuffer[J],E,!1);else{const tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),et(_.__webglDepthbuffer,E,!1);else{const J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(E,_,k){const J=n.get(E);_!==void 0&&st(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ut(E)}function pe(E){const _=E.texture,k=n.get(E),J=n.get(_);E.addEventListener("dispose",A);const tt=E.textures,K=E.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,o.memory.textures++),K){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let xt=0;xt<_.mipmaps.length;xt++)k.__webglFramebuffer[ut][xt]=i.createFramebuffer()}else k.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<_.mipmaps.length;ut++)k.__webglFramebuffer[ut]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ut=0,xt=tt.length;ut<xt;ut++){const Zt=n.get(tt[ut]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&$t(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){const xt=tt[ut];k.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ut]);const Zt=s.convert(xt.format,xt.colorSpace),nt=s.convert(xt.type),Mt=b(xt.internalFormat,Zt,nt,xt.colorSpace,E.isXRRenderTarget===!0),It=Yt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,k.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),et(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),_t(i.TEXTURE_CUBE_MAP,_);for(let ut=0;ut<6;ut++)if(_.mipmaps&&_.mipmaps.length>0)for(let xt=0;xt<_.mipmaps.length;xt++)st(k.__webglFramebuffer[ut][xt],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,xt);else st(k.__webglFramebuffer[ut],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(_)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ut=0,xt=tt.length;ut<xt;ut++){const Zt=tt[ut],nt=n.get(Zt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),_t(i.TEXTURE_2D,Zt),st(k.__webglFramebuffer,E,Zt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(Zt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ut=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),_t(ut,_),_.mipmaps&&_.mipmaps.length>0)for(let xt=0;xt<_.mipmaps.length;xt++)st(k.__webglFramebuffer[xt],E,_,i.COLOR_ATTACHMENT0,ut,xt);else st(k.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,ut,0);m(_)&&d(ut),e.unbindTexture()}E.depthBuffer&&Ut(E)}function Kt(E){const _=E.textures;for(let k=0,J=_.length;k<J;k++){const tt=_[k];if(m(tt)){const K=S(E),Tt=n.get(tt).__webglTexture;e.bindTexture(K,Tt),d(K),e.unbindTexture()}}}const Me=[],O=[];function nn(E){if(E.samples>0){if($t(E)===!1){const _=E.textures,k=E.width,J=E.height;let tt=i.COLOR_BUFFER_BIT;const K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(E),ut=_.length>1;if(ut)for(let xt=0;xt<_.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let xt=0;xt<_.length;xt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[xt]);const Zt=n.get(_[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,tt,i.NEAREST),l===!0&&(Me.length=0,O.length=0,Me.push(i.COLOR_ATTACHMENT0+xt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Me.push(K),O.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let xt=0;xt<_.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[xt]);const Zt=n.get(_[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Yt(E){return Math.min(r.maxSamples,E.samples)}function $t(E){const _=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Lt(E){const _=o.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function le(E,_){const k=E.colorSpace,J=E.format,tt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Ar&&k!==hi&&(Jt.getTransfer(k)===re?(J!==Mn||tt!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function Dt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=Wt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=st,this.useMultisampledRTT=$t}function Cv(i,t){function e(n,r=hi){let s;const o=Jt.getTransfer(r);if(n===qn)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.BYTE;if(n===Mu)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===wu)return i.RGB;if(n===Mn)return i.RGBA;if(n===bu)return i.LUMINANCE;if(n===Eu)return i.LUMINANCE_ALPHA;if(n===pr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===Tu)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===Ys||n===$s||n===js||n===Ks)if(o===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ys)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ys)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===Na||n===Fa||n===Oa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ia)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===za||n===ka)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ba||n===za)return o===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ka)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===ja||n===Ka||n===Za||n===Ja||n===Qa||n===tl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ha)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zs||n===el||n===nl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Zs)return o===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Au||n===il||n===rl||n===sl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===il)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Rv extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class fe extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pv={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Uv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Ne,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xe({vertexShader:Dv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iv extends Cr{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const v=new Uv,m=e.getContextAttributes();let d=null,S=null;const b=[],M=[],U=new Pt;let T=null;const A=new on;A.viewport=new ie;const L=new on;L.viewport=new ie;const w=[A,L],x=new Rv;let D=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let j=b[B];return j===void 0&&(j=new na,b[B]=j),j.getTargetRaySpace()},this.getControllerGrip=function(B){let j=b[B];return j===void 0&&(j=new na,b[B]=j),j.getGripSpace()},this.getHand=function(B){let j=b[B];return j===void 0&&(j=new na,b[B]=j),j.getHandSpace()};function P(B){const j=M.indexOf(B.inputSource);if(j===-1)return;const st=b[j];st!==void 0&&(st.update(B.inputSource,B.frame,c||o),st.dispatchEvent({type:B.type,data:B.inputSource}))}function z(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",X);for(let B=0;B<b.length;B++){const j=M[B];j!==null&&(M[B]=null,b[B].disconnect(j))}D=null,C=null,v.reset(),t.setRenderTarget(d),p=null,f=null,u=null,r=null,S=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",z),r.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(U),r.renderState.layers===void 0){const j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,j),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new qe(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,st=null,et=null;m.depth&&(et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?Sr:pr,st=m.stencil?yr:Fi);const Rt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:s};u=new XRWebGLBinding(r,e),f=u.createProjectionLayer(Rt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new qe(f.textureWidth,f.textureHeight,{format:Mn,type:qn,depthTexture:new ku(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ht.setContext(r),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(B){for(let j=0;j<B.removed.length;j++){const st=B.removed[j],et=M.indexOf(st);et>=0&&(M[et]=null,b[et].disconnect(st))}for(let j=0;j<B.added.length;j++){const st=B.added[j];let et=M.indexOf(st);if(et===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=M.length){M.push(st),et=Ut;break}else if(M[Ut]===null){M[Ut]=st,et=Ut;break}if(et===-1)break}const Rt=b[et];Rt&&Rt.connect(st)}}const H=new R,$=new R;function V(B,j,st){H.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(st.matrixWorld);const et=H.distanceTo($),Rt=j.projectionMatrix.elements,Ut=st.projectionMatrix.elements,Wt=Rt[14]/(Rt[10]-1),pe=Rt[14]/(Rt[10]+1),Kt=(Rt[9]+1)/Rt[5],Me=(Rt[9]-1)/Rt[5],O=(Rt[8]-1)/Rt[0],nn=(Ut[8]+1)/Ut[0],Yt=Wt*O,$t=Wt*nn,Lt=et/(-O+nn),le=Lt*-O;if(j.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(le),B.translateZ(Lt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),Rt[10]===-1)B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Dt=Wt+Lt,E=pe+Lt,_=Yt-le,k=$t+(et-le),J=Kt*pe/E*Dt,tt=Me*pe/E*Dt;B.projectionMatrix.makePerspective(_,k,J,tt,Dt,E),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function at(B,j){j===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(j.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let j=B.near,st=B.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(st=v.depthFar)),x.near=L.near=A.near=j,x.far=L.far=A.far=st,(D!==x.near||C!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),D=x.near,C=x.far),A.layers.mask=B.layers.mask|2,L.layers.mask=B.layers.mask|4,x.layers.mask=A.layers.mask|L.layers.mask;const et=B.parent,Rt=x.cameras;at(x,et);for(let Ut=0;Ut<Rt.length;Ut++)at(Rt[Ut],et);Rt.length===2?V(x,A,L):x.projectionMatrix.copy(A.projectionMatrix),q(B,x,et)};function q(B,j,st){st===null?B.matrix.copy(j.matrixWorld):(B.matrix.copy(st.matrixWorld),B.matrix.invert(),B.matrix.multiply(j.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ol*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Z=null;function _t(B,j){if(h=j.getViewerPose(c||o),g=j,h!==null){const st=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let et=!1;st.length!==x.cameras.length&&(x.cameras.length=0,et=!0);for(let Ut=0;Ut<st.length;Ut++){const Wt=st[Ut];let pe=null;if(p!==null)pe=p.getViewport(Wt);else{const Me=u.getViewSubImage(f,Wt);pe=Me.viewport,Ut===0&&(t.setRenderTargetTextures(S,Me.colorTexture,f.ignoreDepthValues?void 0:Me.depthStencilTexture),t.setRenderTarget(S))}let Kt=w[Ut];Kt===void 0&&(Kt=new on,Kt.layers.enable(Ut),Kt.viewport=new ie,w[Ut]=Kt),Kt.matrix.fromArray(Wt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Wt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(pe.x,pe.y,pe.width,pe.height),Ut===0&&(x.matrix.copy(Kt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),et===!0&&x.cameras.push(Kt)}const Rt=r.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Ut=u.getDepthInformation(st[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(t,Ut,r.renderState)}}for(let st=0;st<b.length;st++){const et=M[st],Rt=b[st];et!==null&&Rt!==void 0&&Rt.update(et,j,c||o)}Z&&Z(B,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const ht=new zu;ht.setAnimationLoop(_t),this.setAnimationLoop=function(B){Z=B},this.dispose=function(){}}}const wi=new Fe,Nv=new qt;function Fv(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Fu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,S,b,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),v(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,S,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ge&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ge&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const S=t.get(d),b=S.envMap,M=S.envMapRotation;b&&(m.envMap.value=b,wi.copy(M),wi.x*=-1,wi.y*=-1,wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(wi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ge&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const S=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ov(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){const M=b.program;n.uniformBlockBinding(S,M)}function c(S,b){let M=r[S.id];M===void 0&&(g(S),M=h(S),r[S.id]=M,S.addEventListener("dispose",m));const U=b.program;n.updateUBOMapping(S,U);const T=t.render.frame;s[S.id]!==T&&(f(S),s[S.id]=T)}function h(S){const b=u();S.__bindingPointIndex=b;const M=i.createBuffer(),U=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,U,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const b=r[S.id],M=S.uniforms,U=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,A=M.length;T<A;T++){const L=Array.isArray(M[T])?M[T]:[M[T]];for(let w=0,x=L.length;w<x;w++){const D=L[w];if(p(D,T,w,U)===!0){const C=D.__offset,P=Array.isArray(D.value)?D.value:[D.value];let z=0;for(let X=0;X<P.length;X++){const H=P[X],$=v(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,C+z,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,z),z+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,b,M,U){const T=S.value,A=b+"_"+M;if(U[A]===void 0)return typeof T=="number"||typeof T=="boolean"?U[A]=T:U[A]=T.clone(),!0;{const L=U[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return U[A]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(S){const b=S.uniforms;let M=0;const U=16;for(let A=0,L=b.length;A<L;A++){const w=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,D=w.length;x<D;x++){const C=w[x],P=Array.isArray(C.value)?C.value:[C.value];for(let z=0,X=P.length;z<X;z++){const H=P[z],$=v(H),V=M%U,at=V%$.boundary,q=V+at;M+=at,q!==0&&U-q<$.storage&&(M+=U-q),C.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=$.storage}}}const T=M%U;return T>0&&(M+=U-T),S.__size=M,S.__cache={},this}function v(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){const b=S.target;b.removeEventListener("dispose",m);const M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function d(){for(const S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}class Bv{constructor(t={}){const{canvas:e=Ad(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=fi,this.toneMappingExposure=1;const M=this;let U=!1,T=0,A=0,L=null,w=-1,x=null;const D=new ie,C=new ie;let P=null;const z=new ft(0);let X=0,H=e.width,$=e.height,V=1,at=null,q=null;const Z=new ie(0,0,H,$),_t=new ie(0,0,H,$);let ht=!1;const B=new Ol;let j=!1,st=!1;const et=new qt,Rt=new qt,Ut=new R,Wt=new ie,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function Me(){return L===null?V:1}let O=n;function nn(y,N){return e.getContext(y,N)}try{const y={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Al}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),O===null){const N="webgl2";if(O=nn(N,y),O===null)throw nn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Yt,$t,Lt,le,Dt,E,_,k,J,tt,K,Tt,ut,xt,Zt,nt,Mt,It,Nt,yt,jt,Ht,se,I;function ct(){Yt=new V0(O),Yt.init(),Ht=new Cv(O,Yt),$t=new O0(O,Yt,t,Ht),Lt=new Ev(O,Yt),$t.reverseDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),le=new q0(O),Dt=new hv,E=new Av(O,Yt,Lt,Dt,$t,Ht,le),_=new z0(M),k=new G0(M),J=new Qd(O),se=new N0(O,J),tt=new W0(O,J,le,se),K=new $0(O,tt,J,le),Nt=new Y0(O,$t,E),nt=new B0(Dt),Tt=new cv(M,_,k,Yt,$t,se,nt),ut=new Fv(M,Dt),xt=new fv,Zt=new _v(Yt),It=new I0(M,_,k,Lt,K,p,l),Mt=new wv(M,K,$t),I=new Ov(O,le,$t,Lt),yt=new F0(O,Yt,le),jt=new X0(O,Yt,le),le.programs=Tt.programs,M.capabilities=$t,M.extensions=Yt,M.properties=Dt,M.renderLists=xt,M.shadowMap=Mt,M.state=Lt,M.info=le}ct();const Y=new Iv(M,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const y=Yt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Yt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(H,$,!1))},this.getSize=function(y){return y.set(H,$)},this.setSize=function(y,N,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=y,$=N,e.width=Math.floor(y*V),e.height=Math.floor(N*V),G===!0&&(e.style.width=y+"px",e.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(H*V,$*V).floor()},this.setDrawingBufferSize=function(y,N,G){H=y,$=N,V=G,e.width=Math.floor(y*G),e.height=Math.floor(N*G),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(D)},this.getViewport=function(y){return y.copy(Z)},this.setViewport=function(y,N,G,W){y.isVector4?Z.set(y.x,y.y,y.z,y.w):Z.set(y,N,G,W),Lt.viewport(D.copy(Z).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(_t)},this.setScissor=function(y,N,G,W){y.isVector4?_t.set(y.x,y.y,y.z,y.w):_t.set(y,N,G,W),Lt.scissor(C.copy(_t).multiplyScalar(V).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(y){Lt.setScissorTest(ht=y)},this.setOpaqueSort=function(y){at=y},this.setTransparentSort=function(y){q=y},this.getClearColor=function(y){return y.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(y=!0,N=!0,G=!0){let W=0;if(y){let F=!1;if(L!==null){const it=L.texture.format;F=it===Il||it===Ul||it===Ll}if(F){const it=L.texture.type,pt=it===qn||it===Fi||it===rs||it===yr||it===Rl||it===Pl,St=It.getClearColor(),wt=It.getClearAlpha(),Ft=St.r,zt=St.g,bt=St.b;pt?(g[0]=Ft,g[1]=zt,g[2]=bt,g[3]=wt,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Ft,v[1]=zt,v[2]=bt,v[3]=wt,O.clearBufferiv(O.COLOR,0,v))}else W|=O.COLOR_BUFFER_BIT}N&&(W|=O.DEPTH_BUFFER_BIT),G&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),xt.dispose(),Zt.dispose(),Dt.dispose(),_.dispose(),k.dispose(),K.dispose(),se.dispose(),I.dispose(),Tt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Jl),Y.removeEventListener("sessionend",Ql),vi.stop()};function Q(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const y=le.autoReset,N=Mt.enabled,G=Mt.autoUpdate,W=Mt.needsUpdate,F=Mt.type;ct(),le.autoReset=y,Mt.enabled=N,Mt.autoUpdate=G,Mt.needsUpdate=W,Mt.type=F}function dt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Bt(y){const N=y.target;N.removeEventListener("dispose",Bt),ve(N)}function ve(y){Le(y),Dt.remove(y)}function Le(y){const N=Dt.get(y).programs;N!==void 0&&(N.forEach(function(G){Tt.releaseProgram(G)}),y.isShaderMaterial&&Tt.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,G,W,F,it){N===null&&(N=pe);const pt=F.isMesh&&F.matrixWorld.determinant()<0,St=wf(y,N,G,W,F);Lt.setMaterial(W,pt);let wt=G.index,Ft=1;if(W.wireframe===!0){if(wt=tt.getWireframeAttribute(G),wt===void 0)return;Ft=2}const zt=G.drawRange,bt=G.attributes.position;let Qt=zt.start*Ft,oe=(zt.start+zt.count)*Ft;it!==null&&(Qt=Math.max(Qt,it.start*Ft),oe=Math.min(oe,(it.start+it.count)*Ft)),wt!==null?(Qt=Math.max(Qt,0),oe=Math.min(oe,wt.count)):bt!=null&&(Qt=Math.max(Qt,0),oe=Math.min(oe,bt.count));const ce=oe-Qt;if(ce<0||ce===1/0)return;se.setup(F,W,St,G,wt);let Ve,te=yt;if(wt!==null&&(Ve=J.get(wt),te=jt,te.setIndex(Ve)),F.isMesh)W.wireframe===!0?(Lt.setLineWidth(W.wireframeLinewidth*Me()),te.setMode(O.LINES)):te.setMode(O.TRIANGLES);else if(F.isLine){let At=W.linewidth;At===void 0&&(At=1),Lt.setLineWidth(At*Me()),F.isLineSegments?te.setMode(O.LINES):F.isLineLoop?te.setMode(O.LINE_LOOP):te.setMode(O.LINE_STRIP)}else F.isPoints?te.setMode(O.POINTS):F.isSprite&&te.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)te.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))te.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const At=F._multiDrawStarts,Dn=F._multiDrawCounts,ee=F._multiDrawCount,fn=wt?J.get(wt).bytesPerElement:1,ki=Dt.get(W).currentProgram.getUniforms();for(let $e=0;$e<ee;$e++)ki.setValue(O,"_gl_DrawID",$e),te.render(At[$e]/fn,Dn[$e])}else if(F.isInstancedMesh)te.renderInstances(Qt,ce,F.count);else if(G.isInstancedBufferGeometry){const At=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Dn=Math.min(G.instanceCount,At);te.renderInstances(Qt,ce,Dn)}else te.render(Qt,ce)};function ne(y,N,G){y.transparent===!0&&y.side===we&&y.forceSinglePass===!1?(y.side=Ge,y.needsUpdate=!0,_s(y,N,G),y.side=pi,y.needsUpdate=!0,_s(y,N,G),y.side=we):_s(y,N,G)}this.compile=function(y,N,G=null){G===null&&(G=y),d=Zt.get(G),d.init(N),b.push(d),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),y!==G&&y.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const W=new Set;return y.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const it=F.material;if(it)if(Array.isArray(it))for(let pt=0;pt<it.length;pt++){const St=it[pt];ne(St,G,F),W.add(St)}else ne(it,G,F),W.add(it)}),b.pop(),d=null,W},this.compileAsync=function(y,N,G=null){const W=this.compile(y,N,G);return new Promise(F=>{function it(){if(W.forEach(function(pt){Dt.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){F(y);return}setTimeout(it,10)}Yt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let un=null;function Pn(y){un&&un(y)}function Jl(){vi.stop()}function Ql(){vi.start()}const vi=new zu;vi.setAnimationLoop(Pn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(y){un=y,Y.setAnimationLoop(y),y===null?vi.stop():vi.start()},Y.addEventListener("sessionstart",Jl),Y.addEventListener("sessionend",Ql),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,N,L),d=Zt.get(y,b.length),d.init(N),b.push(d),Rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),B.setFromProjectionMatrix(Rt),st=this.localClippingEnabled,j=nt.init(this.clippingPlanes,st),m=xt.get(y,S.length),m.init(),S.push(m),Y.enabled===!0&&Y.isPresenting===!0){const it=M.xr.getDepthSensingMesh();it!==null&&Eo(it,N,-1/0,M.sortObjects)}Eo(y,N,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(at,q),Kt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Kt&&It.addToRenderList(m,y),this.info.render.frame++,j===!0&&nt.beginShadows();const G=d.state.shadowsArray;Mt.render(G,y,N),j===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,F=m.transmissive;if(d.setupLights(),N.isArrayCamera){const it=N.cameras;if(F.length>0)for(let pt=0,St=it.length;pt<St;pt++){const wt=it[pt];ec(W,F,y,wt)}Kt&&It.render(y);for(let pt=0,St=it.length;pt<St;pt++){const wt=it[pt];tc(m,y,wt,wt.viewport)}}else F.length>0&&ec(W,F,y,N),Kt&&It.render(y),tc(m,y,N);L!==null&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),y.isScene===!0&&y.onAfterRender(M,y,N),se.resetDefaultState(),w=-1,x=null,b.pop(),b.length>0?(d=b[b.length-1],j===!0&&nt.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Eo(y,N,G,W){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||B.intersectsSprite(y)){W&&Wt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Rt);const pt=K.update(y),St=y.material;St.visible&&m.push(y,pt,St,G,Wt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||B.intersectsObject(y))){const pt=K.update(y),St=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Wt.copy(y.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Wt.copy(pt.boundingSphere.center)),Wt.applyMatrix4(y.matrixWorld).applyMatrix4(Rt)),Array.isArray(St)){const wt=pt.groups;for(let Ft=0,zt=wt.length;Ft<zt;Ft++){const bt=wt[Ft],Qt=St[bt.materialIndex];Qt&&Qt.visible&&m.push(y,pt,Qt,G,Wt.z,bt)}}else St.visible&&m.push(y,pt,St,G,Wt.z,null)}}const it=y.children;for(let pt=0,St=it.length;pt<St;pt++)Eo(it[pt],N,G,W)}function tc(y,N,G,W){const F=y.opaque,it=y.transmissive,pt=y.transparent;d.setupLightsView(G),j===!0&&nt.setGlobalState(M.clippingPlanes,G),W&&Lt.viewport(D.copy(W)),F.length>0&&vs(F,N,G),it.length>0&&vs(it,N,G),pt.length>0&&vs(pt,N,G),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function ec(y,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new qe(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Sn:qn,minFilter:ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const it=d.state.transmissionRenderTarget[W.id],pt=W.viewport||D;it.setSize(pt.z,pt.w);const St=M.getRenderTarget();M.setRenderTarget(it),M.getClearColor(z),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),Kt&&It.render(G);const wt=M.toneMapping;M.toneMapping=fi;const Ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),j===!0&&nt.setGlobalState(M.clippingPlanes,W),vs(y,G,W),E.updateMultisampleRenderTarget(it),E.updateRenderTargetMipmap(it),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let bt=0,Qt=N.length;bt<Qt;bt++){const oe=N[bt],ce=oe.object,Ve=oe.geometry,te=oe.material,At=oe.group;if(te.side===we&&ce.layers.test(W.layers)){const Dn=te.side;te.side=Ge,te.needsUpdate=!0,nc(ce,G,W,Ve,te,At),te.side=Dn,te.needsUpdate=!0,zt=!0}}zt===!0&&(E.updateMultisampleRenderTarget(it),E.updateRenderTargetMipmap(it))}M.setRenderTarget(St),M.setClearColor(z,X),Ft!==void 0&&(W.viewport=Ft),M.toneMapping=wt}function vs(y,N,G){const W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,it=y.length;F<it;F++){const pt=y[F],St=pt.object,wt=pt.geometry,Ft=W===null?pt.material:W,zt=pt.group;St.layers.test(G.layers)&&nc(St,N,G,wt,Ft,zt)}}function nc(y,N,G,W,F,it){y.onBeforeRender(M,N,G,W,F,it),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(M,N,G,W,y,it),F.transparent===!0&&F.side===we&&F.forceSinglePass===!1?(F.side=Ge,F.needsUpdate=!0,M.renderBufferDirect(G,N,W,F,y,it),F.side=pi,F.needsUpdate=!0,M.renderBufferDirect(G,N,W,F,y,it),F.side=we):M.renderBufferDirect(G,N,W,F,y,it),y.onAfterRender(M,N,G,W,F,it)}function _s(y,N,G){N.isScene!==!0&&(N=pe);const W=Dt.get(y),F=d.state.lights,it=d.state.shadowsArray,pt=F.state.version,St=Tt.getParameters(y,F.state,it,N,G),wt=Tt.getProgramCacheKey(St);let Ft=W.programs;W.environment=y.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(y.isMeshStandardMaterial?k:_).get(y.envMap||W.environment),W.envMapRotation=W.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Ft===void 0&&(y.addEventListener("dispose",Bt),Ft=new Map,W.programs=Ft);let zt=Ft.get(wt);if(zt!==void 0){if(W.currentProgram===zt&&W.lightsStateVersion===pt)return rc(y,St),zt}else St.uniforms=Tt.getUniforms(y),y.onBeforeCompile(St,M),zt=Tt.acquireProgram(St,wt),Ft.set(wt,zt),W.uniforms=St.uniforms;const bt=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(bt.clippingPlanes=nt.uniform),rc(y,St),W.needsLights=Ef(y),W.lightsStateVersion=pt,W.needsLights&&(bt.ambientLightColor.value=F.state.ambient,bt.lightProbe.value=F.state.probe,bt.directionalLights.value=F.state.directional,bt.directionalLightShadows.value=F.state.directionalShadow,bt.spotLights.value=F.state.spot,bt.spotLightShadows.value=F.state.spotShadow,bt.rectAreaLights.value=F.state.rectArea,bt.ltc_1.value=F.state.rectAreaLTC1,bt.ltc_2.value=F.state.rectAreaLTC2,bt.pointLights.value=F.state.point,bt.pointLightShadows.value=F.state.pointShadow,bt.hemisphereLights.value=F.state.hemi,bt.directionalShadowMap.value=F.state.directionalShadowMap,bt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,bt.spotShadowMap.value=F.state.spotShadowMap,bt.spotLightMatrix.value=F.state.spotLightMatrix,bt.spotLightMap.value=F.state.spotLightMap,bt.pointShadowMap.value=F.state.pointShadowMap,bt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=zt,W.uniformsList=null,zt}function ic(y){if(y.uniformsList===null){const N=y.currentProgram.getUniforms();y.uniformsList=Js.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function rc(y,N){const G=Dt.get(y);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function wf(y,N,G,W,F){N.isScene!==!0&&(N=pe),E.resetTextureUnits();const it=N.fog,pt=W.isMeshStandardMaterial?N.environment:null,St=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ar,wt=(W.isMeshStandardMaterial?k:_).get(W.envMap||pt),Ft=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),bt=!!G.morphAttributes.position,Qt=!!G.morphAttributes.normal,oe=!!G.morphAttributes.color;let ce=fi;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ce=M.toneMapping);const Ve=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,te=Ve!==void 0?Ve.length:0,At=Dt.get(W),Dn=d.state.lights;if(j===!0&&(st===!0||y!==x)){const rn=y===x&&W.id===w;nt.setState(W,y,rn)}let ee=!1;W.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Dn.state.version||At.outputColorSpace!==St||F.isBatchedMesh&&At.batching===!1||!F.isBatchedMesh&&At.batching===!0||F.isBatchedMesh&&At.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&At.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&At.instancing===!1||!F.isInstancedMesh&&At.instancing===!0||F.isSkinnedMesh&&At.skinning===!1||!F.isSkinnedMesh&&At.skinning===!0||F.isInstancedMesh&&At.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&At.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&At.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&At.instancingMorph===!1&&F.morphTexture!==null||At.envMap!==wt||W.fog===!0&&At.fog!==it||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==nt.numPlanes||At.numIntersection!==nt.numIntersection)||At.vertexAlphas!==Ft||At.vertexTangents!==zt||At.morphTargets!==bt||At.morphNormals!==Qt||At.morphColors!==oe||At.toneMapping!==ce||At.morphTargetsCount!==te)&&(ee=!0):(ee=!0,At.__version=W.version);let fn=At.currentProgram;ee===!0&&(fn=_s(W,N,F));let ki=!1,$e=!1,Ur=!1;const he=fn.getUniforms(),bn=At.uniforms;if(Lt.useProgram(fn.program)&&(ki=!0,$e=!0,Ur=!0),W.id!==w&&(w=W.id,$e=!0),ki||x!==y){Lt.buffers.depth.getReversed()?(et.copy(y.projectionMatrix),Rd(et),Pd(et),he.setValue(O,"projectionMatrix",et)):he.setValue(O,"projectionMatrix",y.projectionMatrix),he.setValue(O,"viewMatrix",y.matrixWorldInverse);const jn=he.map.cameraPosition;jn!==void 0&&jn.setValue(O,Ut.setFromMatrixPosition(y.matrixWorld)),$t.logarithmicDepthBuffer&&he.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),x!==y&&(x=y,$e=!0,Ur=!0)}if(F.isSkinnedMesh){he.setOptional(O,F,"bindMatrix"),he.setOptional(O,F,"bindMatrixInverse");const rn=F.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),he.setValue(O,"boneTexture",rn.boneTexture,E))}F.isBatchedMesh&&(he.setOptional(O,F,"batchingTexture"),he.setValue(O,"batchingTexture",F._matricesTexture,E),he.setOptional(O,F,"batchingIdTexture"),he.setValue(O,"batchingIdTexture",F._indirectTexture,E),he.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&he.setValue(O,"batchingColorTexture",F._colorsTexture,E));const Ir=G.morphAttributes;if((Ir.position!==void 0||Ir.normal!==void 0||Ir.color!==void 0)&&Nt.update(F,G,fn),($e||At.receiveShadow!==F.receiveShadow)&&(At.receiveShadow=F.receiveShadow,he.setValue(O,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(bn.envMap.value=wt,bn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(bn.envMapIntensity.value=N.environmentIntensity),$e&&(he.setValue(O,"toneMappingExposure",M.toneMappingExposure),At.needsLights&&bf(bn,Ur),it&&W.fog===!0&&ut.refreshFogUniforms(bn,it),ut.refreshMaterialUniforms(bn,W,V,$,d.state.transmissionRenderTarget[y.id]),Js.upload(O,ic(At),bn,E)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Js.upload(O,ic(At),bn,E),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(O,"center",F.center),he.setValue(O,"modelViewMatrix",F.modelViewMatrix),he.setValue(O,"normalMatrix",F.normalMatrix),he.setValue(O,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const rn=W.uniformsGroups;for(let jn=0,Kn=rn.length;jn<Kn;jn++){const sc=rn[jn];I.update(sc,fn),I.bind(sc,fn)}}return fn}function bf(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Ef(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(y,N,G){Dt.get(y.texture).__webglTexture=N,Dt.get(y.depthTexture).__webglTexture=G;const W=Dt.get(y);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,N){const G=Dt.get(y);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,G=0){L=y,T=N,A=G;let W=!0,F=null,it=!1,pt=!1;if(y){const wt=Dt.get(y);if(wt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(O.FRAMEBUFFER,null),W=!1;else if(wt.__webglFramebuffer===void 0)E.setupRenderTarget(y);else if(wt.__hasExternalTextures)E.rebindTextures(y,Dt.get(y.texture).__webglTexture,Dt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const bt=y.depthTexture;if(wt.__boundDepthTexture!==bt){if(bt!==null&&Dt.has(bt)&&(y.width!==bt.image.width||y.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(y)}}const Ft=y.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(pt=!0);const zt=Dt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?F=zt[N][G]:F=zt[N],it=!0):y.samples>0&&E.useMultisampledRTT(y)===!1?F=Dt.get(y).__webglMultisampledFramebuffer:Array.isArray(zt)?F=zt[G]:F=zt,D.copy(y.viewport),C.copy(y.scissor),P=y.scissorTest}else D.copy(Z).multiplyScalar(V).floor(),C.copy(_t).multiplyScalar(V).floor(),P=ht;if(Lt.bindFramebuffer(O.FRAMEBUFFER,F)&&W&&Lt.drawBuffers(y,F),Lt.viewport(D),Lt.scissor(C),Lt.setScissorTest(P),it){const wt=Dt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,wt.__webglTexture,G)}else if(pt){const wt=Dt.get(y.texture),Ft=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.__webglTexture,G||0,Ft)}w=-1},this.readRenderTargetPixels=function(y,N,G,W,F,it,pt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Dt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){Lt.bindFramebuffer(O.FRAMEBUFFER,St);try{const wt=y.texture,Ft=wt.format,zt=wt.type;if(!$t.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-W&&G>=0&&G<=y.height-F&&O.readPixels(N,G,W,F,Ht.convert(Ft),Ht.convert(zt),it)}finally{const wt=L!==null?Dt.get(L).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(y,N,G,W,F,it,pt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Dt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){const wt=y.texture,Ft=wt.format,zt=wt.type;if(!$t.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=y.width-W&&G>=0&&G<=y.height-F){Lt.bindFramebuffer(O.FRAMEBUFFER,St);const bt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,bt),O.bufferData(O.PIXEL_PACK_BUFFER,it.byteLength,O.STREAM_READ),O.readPixels(N,G,W,F,Ht.convert(Ft),Ht.convert(zt),0);const Qt=L!==null?Dt.get(L).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,Qt);const oe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Cd(O,oe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,bt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,it),O.deleteBuffer(bt),O.deleteSync(oe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,N=null,G=0){y.isTexture!==!0&&(Xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,y=arguments[1]);const W=Math.pow(2,-G),F=Math.floor(y.image.width*W),it=Math.floor(y.image.height*W),pt=N!==null?N.x:0,St=N!==null?N.y:0;E.setTexture2D(y,0),O.copyTexSubImage2D(O.TEXTURE_2D,G,0,0,pt,St,F,it),Lt.unbindTexture()},this.copyTextureToTexture=function(y,N,G=null,W=null,F=0){y.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,y=arguments[1],N=arguments[2],F=arguments[3]||0,G=null);let it,pt,St,wt,Ft,zt,bt,Qt,oe;const ce=y.isCompressedTexture?y.mipmaps[F]:y.image;G!==null?(it=G.max.x-G.min.x,pt=G.max.y-G.min.y,St=G.isBox3?G.max.z-G.min.z:1,wt=G.min.x,Ft=G.min.y,zt=G.isBox3?G.min.z:0):(it=ce.width,pt=ce.height,St=ce.depth||1,wt=0,Ft=0,zt=0),W!==null?(bt=W.x,Qt=W.y,oe=W.z):(bt=0,Qt=0,oe=0);const Ve=Ht.convert(N.format),te=Ht.convert(N.type);let At;N.isData3DTexture?(E.setTexture3D(N,0),At=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),At=O.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),At=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const Dn=O.getParameter(O.UNPACK_ROW_LENGTH),ee=O.getParameter(O.UNPACK_IMAGE_HEIGHT),fn=O.getParameter(O.UNPACK_SKIP_PIXELS),ki=O.getParameter(O.UNPACK_SKIP_ROWS),$e=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ce.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ce.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,wt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),O.pixelStorei(O.UNPACK_SKIP_IMAGES,zt);const Ur=y.isDataArrayTexture||y.isData3DTexture,he=N.isDataArrayTexture||N.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){const bn=Dt.get(y),Ir=Dt.get(N),rn=Dt.get(bn.__renderTarget),jn=Dt.get(Ir.__renderTarget);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,rn.__webglFramebuffer),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Kn=0;Kn<St;Kn++)Ur&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(y).__webglTexture,F,zt+Kn),y.isDepthTexture?(he&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,F,oe+Kn),O.blitFramebuffer(wt,Ft,it,pt,bt,Qt,it,pt,O.DEPTH_BUFFER_BIT,O.NEAREST)):he?O.copyTexSubImage3D(At,F,bt,Qt,oe+Kn,wt,Ft,it,pt):O.copyTexSubImage2D(At,F,bt,Qt,oe+Kn,wt,Ft,it,pt);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else he?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(At,F,bt,Qt,oe,it,pt,St,Ve,te,ce.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(At,F,bt,Qt,oe,it,pt,St,Ve,ce.data):O.texSubImage3D(At,F,bt,Qt,oe,it,pt,St,Ve,te,ce):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,bt,Qt,it,pt,Ve,te,ce.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,bt,Qt,ce.width,ce.height,Ve,ce.data):O.texSubImage2D(O.TEXTURE_2D,F,bt,Qt,it,pt,Ve,te,ce);O.pixelStorei(O.UNPACK_ROW_LENGTH,Dn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ee),O.pixelStorei(O.UNPACK_SKIP_PIXELS,fn),O.pixelStorei(O.UNPACK_SKIP_ROWS,ki),O.pixelStorei(O.UNPACK_SKIP_IMAGES,$e),F===0&&N.generateMipmaps&&O.generateMipmap(At),Lt.unbindTexture()},this.copyTextureToTexture3D=function(y,N,G=null,W=null,F=0){return y.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,y=arguments[2],N=arguments[3],F=arguments[4]||0),Xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,G,W,F)},this.initRenderTarget=function(y){Dt.get(y).__webglFramebuffer===void 0&&E.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?E.setTextureCube(y,0):y.isData3DTexture?E.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?E.setTexture2DArray(y,0):E.setTexture2D(y,0),Lt.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,Lt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class Xu extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fe,this.environmentIntensity=1,this.environmentRotation=new Fe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zv extends Ne{constructor(t=null,e=1,n=1,r,s,o,a,l,c=en,h=en,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ih extends ye{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const er=new qt,rh=new qt,ks=[],sh=new gi,kv=new qt,kr=new Vt,Hr=new Rr;class zl extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ih(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,kv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),sh.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(sh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Hr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,er),rh.multiplyMatrices(n,er),kr.matrixWorld=rh,kr.raycast(t,ks);for(let o=0,a=ks.length;o<a;o++){const l=ks[o];l.instanceId=s,l.object=this,e.push(l)}ks.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ih(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new zv(new Float32Array(r*this.count),r,this.count,Dl,Tn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Hv extends Pr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const oh=new qt,cl=new Nl,Hs=new Rr,Gs=new R;class ia extends Re{constructor(t=new de,e=new Hv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(r),Hs.radius+=s,t.ray.intersectsSphere(Hs)===!1)return;oh.copy(r).invert(),cl.copy(t.ray).applyMatrix4(oh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,v=p;g<v;g++){const m=c.getX(g);Gs.fromBufferAttribute(u,m),ah(Gs,m,l,r,t,e,this)}}else{const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,v=p;g<v;g++)Gs.fromBufferAttribute(u,g),ah(Gs,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ah(i,t,e,n,r,s,o){const a=cl.distanceSqToPoint(i);if(a<e){const l=new R;cl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class qu extends Ne{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class us extends de{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new R,h=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=n+u/e*r;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new us(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Yn extends de{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],p=[];let g=0;const v=[],m=n/2;let d=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(p,2));function S(){const M=new R,U=new R;let T=0;const A=(e-t)/n;for(let L=0;L<=s;L++){const w=[],x=L/s,D=x*(e-t)+t;for(let C=0;C<=r;C++){const P=C/r,z=P*l+a,X=Math.sin(z),H=Math.cos(z);U.x=D*X,U.y=-x*n+m,U.z=D*H,u.push(U.x,U.y,U.z),M.set(X,A,H).normalize(),f.push(M.x,M.y,M.z),p.push(P,1-x),w.push(g++)}v.push(w)}for(let L=0;L<r;L++)for(let w=0;w<s;w++){const x=v[w][L],D=v[w+1][L],C=v[w+1][L+1],P=v[w][L+1];(t>0||w!==0)&&(h.push(x,D,P),T+=3),(e>0||w!==s-1)&&(h.push(D,C,P),T+=3)}c.addGroup(d,T,0),d+=T}function b(M){const U=g,T=new Pt,A=new R;let L=0;const w=M===!0?t:e,x=M===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;const D=g;for(let C=0;C<=r;C++){const z=C/r*l+a,X=Math.cos(z),H=Math.sin(z);A.x=w*H,A.y=m*x,A.z=w*X,u.push(A.x,A.y,A.z),f.push(0,x,0),T.x=X*.5+.5,T.y=H*.5*x+.5,p.push(T.x,T.y),g++}for(let C=0;C<r;C++){const P=U+C,z=D+C;M===!0?h.push(z,z+1,P):h.push(z+1,z,P),L+=3}c.addGroup(d,L,M===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xo extends Yn{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new xo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fs extends de{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new R,M=new R,U=new R;for(let T=0;T<e.length;T+=3)p(e[T+0],b),p(e[T+1],M),p(e[T+2],U),l(b,M,U,S)}function l(S,b,M,U){const T=U+1,A=[];for(let L=0;L<=T;L++){A[L]=[];const w=S.clone().lerp(M,L/T),x=b.clone().lerp(M,L/T),D=T-L;for(let C=0;C<=D;C++)C===0&&L===T?A[L][C]=w:A[L][C]=w.clone().lerp(x,C/D)}for(let L=0;L<T;L++)for(let w=0;w<2*(T-L)-1;w++){const x=Math.floor(w/2);w%2===0?(f(A[L][x+1]),f(A[L+1][x]),f(A[L][x])):(f(A[L][x+1]),f(A[L+1][x+1]),f(A[L+1][x]))}}function c(S){const b=new R;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(S),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function h(){const S=new R;for(let b=0;b<s.length;b+=3){S.x=s[b+0],S.y=s[b+1],S.z=s[b+2];const M=m(S)/2/Math.PI+.5,U=d(S)/Math.PI+.5;o.push(M,1-U)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const b=o[S+0],M=o[S+2],U=o[S+4],T=Math.max(b,M,U),A=Math.min(b,M,U);T>.9&&A<.1&&(b<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),U<.2&&(o[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function p(S,b){const M=S*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function g(){const S=new R,b=new R,M=new R,U=new R,T=new Pt,A=new Pt,L=new Pt;for(let w=0,x=0;w<s.length;w+=9,x+=6){S.set(s[w+0],s[w+1],s[w+2]),b.set(s[w+3],s[w+4],s[w+5]),M.set(s[w+6],s[w+7],s[w+8]),T.set(o[x+0],o[x+1]),A.set(o[x+2],o[x+3]),L.set(o[x+4],o[x+5]),U.copy(S).add(b).add(M).divideScalar(3);const D=m(U);v(T,x+0,S,D),v(A,x+2,b,D),v(L,x+4,M,D)}}function v(S,b,M,U){U<0&&S.x===1&&(o[b]=S.x-1),M.x===0&&M.z===0&&(o[b]=U/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.vertices,t.indices,t.radius,t.details)}}class Mo extends fs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Mo(t.radius,t.detail)}}class yo extends fs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yo(t.radius,t.detail)}}class kl extends fs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new kl(t.radius,t.detail)}}class So extends de{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/r,p=new R,g=new Pt;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){const d=s+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<r;v++){const m=v*(n+1);for(let d=0;d<n;d++){const S=d+m,b=S,M=S+n+1,U=S+n+2,T=S+1;a.push(b,M,T),a.push(M,U,T)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Hl extends de{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,f=new R,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const S=[],b=d/n;let M=0;d===0&&o===0?M=.5/e:d===n&&l===Math.PI&&(M=-.5/e);for(let U=0;U<=e;U++){const T=U/e;u.x=-t*Math.cos(r+T*s)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(r+T*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(T+M,1-b),S.push(c++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<e;S++){const b=h[d][S+1],M=h[d][S],U=h[d+1][S],T=h[d+1][S+1];(d!==0||o>0)&&p.push(b,M,T),(d!==n-1||l<Math.PI)&&p.push(M,U,T)}this.setIndex(p),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Gl extends de{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new R,u=new R,f=new R;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){const v=g/r*s,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){const v=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,S=(r+1)*p+g;o.push(v,m,S),o.push(m,d,S)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class cn extends Pr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vl extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gv extends Vl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ra=new qt,lh=new R,ch=new R;class Yu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(lh),ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ch),e.updateMatrixWorld(),ra.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ra),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ra)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const hh=new qt,Gr=new R,sa=new R;class Vv extends Yu{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gr),sa.copy(n.position),sa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(sa),n.updateMatrixWorld(),r.makeTranslation(-Gr.x,-Gr.y,-Gr.z),hh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh)}}class uh extends Vl{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Vv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wv extends Yu{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xv extends Vl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Wv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class qv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=fh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function fh(){return performance.now()}const dh=new qt;class Yv{constructor(t,e,n=0,r=1/0){this.ray=new Nl(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Fl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return dh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dh),this}intersectObject(t,e=!0,n=[]){return hl(t,this,n,e),n.sort(ph),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)hl(t[r],this,n,e);return n.sort(ph),n}}function ph(i,t){return i.distance-t.distance}function hl(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)hl(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Al);const $u={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ds{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $v=new hs(-1,1,1,-1,0,1);class jv extends de{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const Kv=new jv;class Wl{constructor(t){this._mesh=new Vt(Kv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$v)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ju extends ds{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=so.clone(t.uniforms),this.material=new xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Wl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class mh extends ds{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Zv extends ds{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Jv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Pt);this._width=n.width,this._height=n.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ju($u),this.copyPass.material.blending=Vn,this.clock=new qv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}mh!==void 0&&(o instanceof mh?n=!0:o instanceof Zv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Qv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class br extends ds{constructor(t,e,n,r){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=r,this.resolution=t!==void 0?new Pt(t.x,t.y):new Pt(256,256),this.clearColor=new ft(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qe(s,o,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new qe(s,o,{type:Sn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new qe(s,o,{type:Sn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),o=Math.round(o/2)}const a=Qv;this.highPassUniforms=so.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Pt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=$u;this.copyUniforms=so.clone(h.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:vr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ft,this.oldClearAlpha=1,this.basic=new Qe,this.fsQuad=new Wl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Pt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,e,n,r,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=br.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=br.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Pt(.5,.5)},direction:{value:new Pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}br.BlurDirectionX=new Pt(1,0);br.BlurDirectionY=new Pt(0,1);function Ku(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new de;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=gh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][f]);const g=gh(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function gh(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new ye(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}const vh=6,Xl=`
  precision highp float;
  varying vec2 vUv;
  float rnd(ivec2 p, int per, int seed) {
    p = ((p % per) + per) % per;
    uint n = uint(p.x) * 1597334677u ^ uint(p.y) * 3812015801u ^ uint(seed + 7) * 2654435769u;
    n ^= n >> 15; n *= 2246822519u; n ^= n >> 13; n *= 3266489917u; n ^= n >> 16;
    return float(n) / 4294967295.0;
  }
  float vnoise(vec2 uv, int per, int seed) {
    vec2 p = uv * float(per); ivec2 i = ivec2(floor(p)); vec2 f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(rnd(i, per, seed), rnd(i + ivec2(1, 0), per, seed), f.x),
               mix(rnd(i + ivec2(0, 1), per, seed), rnd(i + ivec2(1, 1), per, seed), f.x), f.y);
  }
  float fbm(vec2 uv, int per, int oct, int seed) {
    float s = 0.0, a = 0.5, t = 0.0;
    for (int k = 0; k < oct; k++) { s += a * vnoise(uv, per, seed + k); t += a; a *= 0.5; per *= 2; }
    return s / t;
  }
  // nearest and second nearest point, and the id of the nearest
  vec3 cells(vec2 uv, int per, int seed) {
    vec2 p = uv * float(per); ivec2 i = ivec2(floor(p)); vec2 f = fract(p);
    float a = 9.0, b = 9.0, id = 0.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      ivec2 q = i + ivec2(x, y);
      vec2 o = vec2(rnd(q, per, seed), rnd(q, per, seed + 31));
      float d = length(vec2(float(x), float(y)) + 0.12 + o * 0.76 - f);
      if (d < a) { b = a; a = d; id = rnd(q, per, seed + 77); } else if (d < b) b = d;
    }
    return vec3(a, b, id);
  }`,t_=`${Xl}
  uniform vec3 grassA, grassB, grassC, dirt, stone;
  void main() {
    float big = fbm(vUv, 3, 5, 1), mid = fbm(vUv, 14, 4, 11), fine = fbm(vUv, 90, 3, 21);
    float blades = fbm(vUv * mat2(0.8, 0.6, -0.6, 0.8) * vec2(1.0, 1.0), 200, 2, 31);
    vec3 grass = mix(grassA, grassB, smoothstep(0.32, 0.68, mid));
    grass = mix(grass, grassC, smoothstep(0.5, 0.85, fine) * 0.55);
    grass *= 0.62 + 0.7 * blades;
    float bare = smoothstep(0.55, 0.68, big + (fine - 0.5) * 0.3);
    vec3 col = mix(grass, dirt * (0.6 + 0.75 * fine), bare * 0.8);
    float h = mix(0.4 + 0.42 * blades + 0.2 * (mid - 0.5), 0.25 + 0.3 * fine, bare);
    vec3 v = cells(vUv, 54, 5);
    float size = fract(v.z * 53.0);
    float pebble = step(0.9, v.z) * smoothstep(0.08 + size * 0.24, size * 0.18, v.x) * smoothstep(0.42, 0.6, fbm(vUv, 5, 3, 87));
    col = mix(col, stone * (0.35 + 0.6 * fine), pebble);
    h = mix(h, 0.75 + 0.25 * (1.0 - v.x * 2.6), pebble);
    gl_FragColor = vec4(sqrt(col), clamp(h, 0.0, 1.0));
  }`,e_=`${Xl}
  uniform vec3 dirt, stone;
  void main() {
    float mid = fbm(vUv, 12, 4, 51), fine = fbm(vUv, 80, 4, 61);
    vec3 col = dirt * (0.5 + 0.55 * mid + 0.45 * fine);
    float h = 0.2 + 0.3 * fine;
    vec2 warp = vUv + (vec2(fbm(vUv, 24, 2, 71), fbm(vUv, 24, 2, 81)) - 0.5) * 0.02;
    vec3 v = cells(warp, 38, 9);
    float flat_ = step(0.3, v.z) * smoothstep(0.05, 0.2, v.y - v.x);
    vec3 slab = mix(stone, dirt, 0.28) * (0.42 + 0.6 * fract(v.z * 17.0)) * (0.7 + 0.6 * fine);
    col = mix(col, slab, flat_);
    h = mix(h, 0.55 + 0.3 * smoothstep(0.05, 0.4, v.y - v.x) + 0.12 * fine, flat_);
    vec3 g = cells(vUv, 120, 19);
    float gravel = step(0.72, g.z) * smoothstep(0.32, 0.18, g.x) * (1.0 - flat_);
    col = mix(col, stone * (0.6 + 0.6 * g.z), gravel * 0.8);
    h = mix(h, 0.5, gravel);
    gl_FragColor = vec4(sqrt(col), clamp(h, 0.0, 1.0));
  }`,n_=`${Xl}
  void main() {
    // a few long fractures that come and go, over a chipped surface
    vec2 bent = vUv + (vec2(fbm(vUv, 6, 5, 3), fbm(vUv, 6, 5, 23)) - 0.5) * 0.16;
    vec3 a = cells(bent, 5, 41);
    float open_ = smoothstep(0.42, 0.62, fbm(vUv, 7, 3, 55));
    float chips = abs(fbm(bent, 16, 5, 13) - 0.5) * 2.0;
    float cracks = min(1.0 - open_ * smoothstep(0.05, 0.0, a.y - a.x) * 0.9, 0.45 + 0.55 * smoothstep(0.0, 0.22, chips));
    gl_FragColor = vec4(fbm(vUv, 5, 6, 91), fbm(vUv, 40, 4, 92), cracks, fbm(vUv, 2, 3, 93));
  }`,_h=`
  precision highp float;
  varying vec2 vUv; uniform sampler2D source; uniform float texel, strength;
  void main() {
    float l = texture2D(source, vUv - vec2(texel, 0.0)).a, r = texture2D(source, vUv + vec2(texel, 0.0)).a;
    float d = texture2D(source, vUv - vec2(0.0, texel)).a, u = texture2D(source, vUv + vec2(0.0, texel)).a;
    gl_FragColor = vec4(clamp(vec2(l - r, d - u) * strength * 0.5 + 0.5, 0.0, 1.0), texture2D(source, vUv).a, 1.0);
  }`,xh=new Vt(new hn(2,2)),i_=new hs(-1,1,1,-1,0,1);function Yr(i,t,e,n={}){const r=new qe(t,t,{wrapS:is,wrapT:is,generateMipmaps:!0,depthBuffer:!1,minFilter:ui,magFilter:ln,anisotropy:8}),s=new xe({fragmentShader:e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",uniforms:Object.fromEntries(Object.entries(n).map(([a,l])=>[a,{value:l}]))});xh.material=s;const o=i.getRenderTarget();return i.setRenderTarget(r),i.render(xh,i_),i.setRenderTarget(o),s.dispose(),r.texture}let Mh=null;const Lr={value:null};function r_(i){Mh??(Mh=Yr(i,512,n_)),Lr.value=Mh}const yh=new Map;function s_(i,t){let e=yh.get(t);if(!e){const r=.0009765625,s=l=>new ft(l),o=Yr(i,1024,t_,{grassA:s(t.grass[0]),grassB:s(t.grass[1]),grassC:s(t.grass[2]),dirt:s(t.dirt),stone:s(t.rock)}),a=Yr(i,1024,e_,{dirt:s(t.dirt),stone:s(t.paving)});e={ground:o,trail:a,groundN:Yr(i,1024,_h,{source:o,texel:r,strength:1.6}),trailN:Yr(i,1024,_h,{source:a,texel:r,strength:3.2})},yh.set(t,e)}return e}const Sh=new Map;function o_(i,t){let e=Sh.get(i);if(e)return e;const n=document.createElement("canvas");n.width=n.height=128;const r=n.getContext("2d");if(i==="leaf")for(let s=0;s<46;s++){const o=t(s,1)*Math.PI*2,a=Math.sqrt(t(s,2))*50,l=7+t(s,3)*6,c=120+s/46*135;r.save(),r.translate(64+Math.cos(o)*a,64+Math.sin(o)*a),r.rotate(t(s,4)*6.3),r.fillStyle=`rgb(${c},${c},${c})`,r.beginPath(),r.moveTo(-l,0),r.quadraticCurveTo(0,-l*.75,l,0),r.quadraticCurveTo(0,l*.75,-l,0),r.fill(),r.restore()}else{r.lineCap="round";for(let s=0;s<120;s++){const o=s/120,a=s%2?1:-1,l=(1-o*.75)*46+6,c=110+t(s,5)*145;r.strokeStyle=`rgb(${c},${c},${c})`,r.lineWidth=2.6,r.beginPath(),r.moveTo(2+o*112,64),r.lineTo(2+o*112+l*.55,64+a*l*(.75+t(s,6)*.3)),r.stroke()}r.strokeStyle="#777",r.lineWidth=4,r.beginPath(),r.moveTo(0,64),r.lineTo(118,64),r.stroke()}return e=new qu(n),e.colorSpace=Je,Sh.set(i,e),e}const ps={value:0},ss={value:Array.from({length:5},()=>new ie(0,0,9,0))};let oa=0;function nr(i,t,e){ss.value[oa].set(i,t,0,e),oa=(oa+1)%ss.value.length}function a_(i){for(const t of ss.value)t.z+=i}const Zu=`
  uniform vec4 gusts[5];
  vec2 gustAt(vec2 at) {
    vec2 push = vec2(0.0);
    for (int k = 0; k < 5; k++) {
      vec2 d = at - gusts[k].xy;
      float far = length(d), front = gusts[k].z * (3.2 + gusts[k].w * 2.4);
      float hit = exp(-pow((far - front) * 1.9, 2.0)) * gusts[k].w * exp(-gusts[k].z * 1.5);
      push += d / max(far, 0.05) * hit;
    }
    return push;
  }`,l_=`
  uniform sampler2D grain;
  vec4 grainAt(vec3 p, vec3 n) {
    vec3 w = pow(abs(n) + 1e-4, vec3(4.0)); w /= w.x + w.y + w.z;
    return texture2D(grain, p.zy) * w.x + texture2D(grain, p.xz) * w.y + texture2D(grain, p.xy) * w.z;
  }
  vec3 bumped(vec3 at, vec3 n, float h, float amount) {
    vec3 sx = dFdx(at), sy = dFdy(at), r1 = cross(sy, n), r2 = cross(n, sx);
    float det = dot(sx, r1);
    vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * amount;
    return normalize(abs(det) * n - grad);
  }`;function wn(i,t,e,n){return i.onBeforeCompile=r=>{Object.assign(r.uniforms,{grain:Lr,clock:ps},e),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
 uniform float clock;
${n.vertexHead??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${n.vertex??""}`).replace("#include <project_vertex>",`#include <project_vertex>
${n.vertexEnd??""}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
 uniform float clock;
${l_}
${n.head??""}`).replace("#include <color_fragment>",`#include <color_fragment>
${n.color??""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${n.rough??""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${n.normal??""}`),n.end&&(r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`${n.end}
#include <opaque_fragment>`)),n.softNormal&&(r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;"))},i.customProgramCacheKey=()=>t,i}function c_(i,t){if(t==="smooth")return i;const e=t==="wood",n=t==="metal";return wn(i,`finish-${t}`,{},{vertexHead:"varying vec3 vAt, vFace;",vertex:`
      vec3 size = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
      vAt = position * size + modelMatrix[1].xyz * 0.37;
      vFace = normal;
      ${e?`// grain runs along the longest side
      vAt *= size.y > max(size.x, size.z) ? vec3(3.2, 0.5, 3.2) : size.x > size.z ? vec3(0.5, 3.2, 3.2) : vec3(3.2, 3.2, 0.5);`:""}`,head:"varying vec3 vAt, vFace;",color:`vec4 gr = grainAt(vAt * ${e?"0.9":n?"1.4":"0.85"}, vFace);
      float relief = ${e?"gr.g":n?"gr.r * 0.4":"gr.g * 0.45 + gr.b * 0.55"};
      diffuseColor.rgb *= ${e?"0.5 + 1.0 * gr.g":n?"0.75 + 0.5 * gr.r":"(0.62 + 0.7 * gr.r) * (0.6 + 0.4 * gr.b)"};`,rough:"roughnessFactor = clamp(roughnessFactor + (gr.r - 0.5) * 0.35, 0.05, 1.0);",normal:`normal = bumped(-vViewPosition, normal, relief, ${e?"0.035":n?"0.012":"0.05"});`})}const wh=new Map;function Ct(i,t=0,e=1,n=.85,r="rough"){const s=`${i}:${t}:${e}:${n}:${r}`;let o=wh.get(s);return o||(o=c_(new cn({color:i,emissive:t,emissiveIntensity:e,roughness:n,metalness:r==="metal"?.85:0,flatShading:r!=="metal"}),r),wh.set(s,o)),o}const ae=new Rn(1,1,1),Ii=new yo(1,0),Di=new Mo(1,0),An=new kl(1,0),bh=new Map;function $n(i,t){let e=bh.get(i);return e||bh.set(i,e=t()),e}const Jr=(i,t,e,n=7)=>$n(`cyl:${i}:${t}:${e}:${n}`,()=>new Yn(i,t,e,n)),$r=(i,t,e=6)=>$n(`cone:${i}:${t}:${e}`,()=>new xo(i,t,e)),cr=(i,t,e,n)=>$n(`torus:${i}:${t}:${e}:${n}`,()=>new Gl(i,t,e,n));function gt(i,t,e=0,n=0,r=0,s=1,o=s,a=s,l=!0){const c=new Vt(i,t);return c.position.set(e,n,r),c.scale.set(s,o,a),c.castShadow=l,c.receiveShadow=!0,c.userData.shared=!0,c}function Et(i,t=0){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}const hr=.17,oo=.088,h_=.075,Eh=new Map;function u_(i){const t=Object.values(i).join();let e=Eh.get(t);if(!e){const n={vertexHead:"varying vec3 vAt, vFace; varying vec2 vWall; attribute vec2 wall;",vertexEnd:"vAt = transformed; vFace = normal; vWall = wall;"};e={stone:wn(new cn({color:i.stone,roughness:.93,side:we}),"brick",{moss:{value:new ft(i.moss)}},{...n,head:"varying vec3 vAt, vFace; varying vec2 vWall; uniform vec3 moss; float rand2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }",color:`
          vec4 gr = grainAt(vAt * 0.7, vFace), big = grainAt(vAt * 0.16 + 0.2, vFace);
          vec2 w = vWall / vec2(${hr}, ${oo});
          float row = floor(w.y);
          w.x += mod(row, 2.0) * 0.5 + rand2(vec2(row, 3.0)) * 0.3;
          vec2 f = fract(w), id = vec2(floor(w.x), row);
          float edge = min(min(f.x, 1.0 - f.x) * ${hr}, min(f.y, 1.0 - f.y) * ${oo}) + (gr.g - 0.5) * 0.012;
          float face = smoothstep(0.002, 0.014, edge);
          float one = rand2(id);
          diffuseColor.rgb *= mix(0.58, 1.0, face) * (0.8 + 0.34 * one) * (0.7 + 0.65 * gr.r) * (0.78 + 0.22 * gr.b) * (0.72 + 0.6 * big.r);
          // rain stains from the top, moss at the foot
          diffuseColor.rgb = mix(diffuseColor.rgb, moss * (0.4 + gr.g), smoothstep(0.55, 0.75, big.r + (1.0 - smoothstep(0.0, 0.9, vAt.y)) * 0.22 + (gr.g - 0.5) * 0.3) * 0.6);
          float relief = face * (0.8 + 0.5 * one) + gr.g * 0.25;`,normal:"normal = bumped(-vViewPosition, normal, relief, 0.011);"}),roof:wn(new cn({color:i.roof,roughness:.62,side:we}),"tiles",{},{...n,head:"varying vec3 vAt, vFace; varying vec2 vWall; float rand2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }",color:`
          vec2 w = vec2(vWall.x, vWall.y / ${h_});
          float row = floor(w.y);
          w.x += mod(row, 2.0) * 0.5;
          vec2 f = fract(w);
          float one = rand2(vec2(floor(w.x), row));
          // each course overlaps the one below with a rounded lip
          float lip = smoothstep(0.0, 0.22, f.y - 0.32 * pow(abs(f.x - 0.5) * 2.0, 2.0));
          diffuseColor.rgb *= (0.3 + 0.7 * lip) * (0.62 + 0.65 * one) * (0.7 + 0.6 * grainAt(vAt * 0.5, vFace).r);
          float relief = lip * (1.3 - f.y);`,normal:"normal = bumped(-vViewPosition, normal, relief, 0.016);"}),cloth:wn(new cn({color:i.cloth,roughness:.8,side:we,emissive:i.cloth,emissiveIntensity:.18}),"cloth",{},{vertexHead:"attribute vec2 wall; varying float vFold;",vertex:`float along = wall.x;
          float fold = sin(along * 9.0 - clock * 6.0 + position.x * 2.0 + position.z * 3.0);
          transformed.z += fold * 0.05 * along * 2.4; transformed.y += cos(along * 7.0 - clock * 5.0) * 0.018 * along - along * along * 0.12;
          vFold = fold * min(1.0, along * 4.0);`,head:"varying float vFold;",color:"diffuseColor.rgb *= 0.85 + 0.35 * vFold;"})},Eh.set(t,e)}return e}class ur{constructor(t=new R){ot(this,"parts",{stone:[],roof:[],cloth:[],wood:[],glow:[],dark:[]});this.origin=t}from(t,e,n){return this.origin.set(t,e,n),this}add(t,e,n){const r=e.attributes.uv,s=new Float32Array(r.count*2);for(let a=0;a<r.count;a++)s.set(n(a,r.getX(a),r.getY(a)),a*2);e.setAttribute("wall",new ye(s,2)),e.deleteAttribute("uv"),e.translate(this.origin.x,this.origin.y,this.origin.z);const o=e.index?e.toNonIndexed():e;o!==e&&e.dispose(),this.parts[t].push(o)}drum(t,e,n,r,s,o,a=0,l=1){const c=Math.max(12,Math.round(r*34)),h=new Yn(s,r,o,c,a?8:1,!0).translate(t,e+o/2,n),u=Math.max(4,Math.round(Math.PI*2*r/hr))*hr;if(a){const g=h.attributes.position;for(let v=0;v<g.count;v++){const m=Math.atan2(g.getZ(v)-n,g.getX(v)-t),d=(g.getY(v)-e)/o,S=(.5+.5*Math.sin(m+l))*.75+Et(Math.round(m*5)+l,l)*.35;g.setY(v,e+d*(o-Math.round(S*a/oo)*oo))}h.computeVertexNormals()}const f=h.attributes.position,p=a?.55:1;return this.add("stone",h,(g,v)=>[Math.round(v*u*p/hr*100)/100*hr,f.getY(g)*p]),a||this.cap(t,e+o,n,s),this}cap(t,e,n,r){this.add("stone",new us(r,18).rotateX(-Math.PI/2).translate(t,e,n),(s,o,a)=>[o*r*2,a*r*2])}block(t,e,n,r,s,o,a=0,l="stone",c=0){const h=new Rn(r,s,o),u=[[o,s],[o,s],[r,o],[r,o],[r,s],[r,s]],f=e-s/2;return h.rotateZ(c).rotateY(a).translate(t,e,n),this.add(l,h,(p,g,v)=>{const[m,d]=u[Math.floor(p/4)];return[g*m,v*d+f]}),this}crown(t,e,n,r,s=.1){const o=Math.max(6,Math.round(Math.PI*2*r/(s*2)));this.drum(t,e-s*.9,n,r*.94,r*1.1,s*.9);for(let a=0;a<o;a++){const l=a/o*Math.PI*2;this.block(t+Math.cos(l)*r*1.02,e+s*.55,n+Math.sin(l)*r*1.02,s*.7,s*1.1,s*1.05,-l)}return this}battlement(t,e,n,r,s,o=.1){this.block(t,e+o*.1,n,r+o*.9,o*.7,s+o*.9);for(const[a,l,c]of[[r,s,0],[s,r,1]]){const h=Math.max(2,Math.round(a/(o*2)));for(let u=0;u<=h;u++)for(const f of[-1,1]){const p=-a/2+a*u/h,g=f*l/2;this.block(t+(c?g:p),e+o,n+(c?p:g),o,o*1.2,o)}}return this}cone(t,e,n,r,s){const o=Math.hypot(r,s),a=Math.max(8,Math.round(r*60)),l=new xo(r,s,20,6,!0).translate(t,e+s/2,n),c=l.attributes.position;for(let h=0;h<c.count;h++){const u=(c.getY(h)-e)/s,f=1-Math.sin(u*Math.PI)*.16;c.setXYZ(h,t+(c.getX(h)-t)*f,c.getY(h),n+(c.getZ(h)-n)*f)}return l.computeVertexNormals(),this.add("roof",l,(h,u,f)=>[u*a,f*o]),this.block(t,e+s,n,.018,.2,.018,0,"dark"),this}gable(t,e,n,r,s,o,a=0){const l=Math.hypot(s/2,o),c=Math.atan2(o,s/2);for(const h of[-1,1]){const u=new hn(r*1.08,l*1.12).rotateX(-Math.PI/2+h*-c).translate(0,o/2,h*s/4).rotateY(a).translate(t,e,n);this.add("roof",u,(f,p,g)=>[p*r*13,(h>0?g:1-g)*l])}for(const h of[-1,1]){const u=new de;u.setAttribute("position",new Xt([h*r/2,0,-s/2,h*r/2,0,s/2,h*r/2,o,0],3)),u.setAttribute("uv",new Xt([0,0,s,0,s/2,o],2)),u.computeVertexNormals(),u.rotateY(a).translate(t,e,n),this.add("stone",u,(f,p,g)=>[p,g+e])}return this}windows(t,e,n,r,s,o=0,a=.13){for(let l=0;l<s;l++){const c=o+l/s*Math.PI*2,h=t+Math.cos(c)*r,u=n+Math.sin(c)*r;this.block(h,e,u,.05,a*1.5,.105,-c),this.block(t+Math.cos(c)*(r+.02),e,n+Math.sin(c)*(r+.02),.03,a,.05,-c,"glow")}return this}flag(t,e,n,r=.5,s=1){this.block(t,e+r/2,n,.02,r,.02,0,"dark");const o=new hn(.42*s,.2*s,10,2),a=o.attributes.position;for(let l=0;l<a.count;l++)a.getX(l)/s+.21>.4&&Math.abs(a.getY(l))<.01&&a.setX(l,a.getX(l)-.1*s);return o.translate(.21*s,0,0).translate(t,e+r-.1*s,n),this.add("cloth",o,(l,c)=>[c*.42,0]),this}geometries(){return Object.entries(this.parts).filter(([,t])=>t.length).map(([t,e])=>{const n=Ku(e);return e.forEach(r=>r.dispose()),[t,n]})}static meshes(t,e){const n=u_(e);return t.map(([r,s])=>{const o=r==="wood"?Ct(7229240,0,1,.9,"wood"):r==="dark"?Ct(2894380,0,1,.5,"metal"):r==="glow"?Ct(16767392,16751157,3.6,.5,"smooth"):n[r],a=new Vt(s,o);return a.castShadow=r!=="glow",a.receiveShadow=!0,a.userData.keepMaterial=!0,a})}}function f_(i){i.block(0,1.2,-.1,1.15,2.4,1.05),i.battlement(0,2.4,-.1,1.15,1.05);for(const[e,n]of[[-.58,-.62],[.58,-.62],[-.58,.42],[.58,.42]])i.drum(e,0,n,.21,.19,2.75).crown(e,2.75,n,.2,.075).cone(e,2.86,n,.23,.62),i.windows(e,2.1,n,.19,5,e);for(const e of[1,1.7])for(const n of[-.26,0,.26])i.block(n,e,.43,.12,.26,.05).block(n,e,.455,.06,.18,.03,0,"glow");for(const e of[1,1.7])for(const n of[-.32,.12])i.block(-.58,e,n,.05,.26,.12).block(-.605,e,n,.03,.18,.06,0,"glow");i.drum(.08,2.4,-.18,.37,.31,1.35).crown(.08,3.75,-.18,.33,.09),i.drum(.08,3.75,-.18,.22,.2,.42).cone(.08,4.15,-.18,.29,.95),i.windows(.08,3.1,-.18,.345,6,.4,.17).windows(.08,3.95,-.18,.2,6,.1),i.flag(.08,5,-.18,.45,1.15),i.block(.98,.42,.38,.72,.84,.6).gable(.98,.84,.38,.72,.6,.42);for(const e of[.8,1.14])i.block(e,.46,.69,.05,.2,.03,0,"glow");const t=[[-1.28,.1],[-.92,1.12],[.42,1.34],[1.46,.86],[1.5,-.5]];return t.forEach(([e,n],r)=>{const s=1.15+r%2*.3;i.drum(e,-.3,n,.27,.24,s+.3).crown(e,s,n,.25,.085),r%2?i.cone(e,s+.1,n,.3,.7):i.flag(e,s,n,.5,.8),i.windows(e,s-.32,n,.245,5,r);const o=t[r+1];if(!o)return;const a=o[0]-e,l=o[1]-n,c=Math.hypot(a,l),h=-Math.atan2(l,a);i.block(e+a/2,.28,n+l/2,c,1.1,.14,h);const u=Math.floor(c/.2);for(let f=1;f<u;f++)i.block(e+a*f/u,.89,n+l*f/u,.1,.12,.15,h)}),i}function d_(i,t,e,n,r){const s=n-t,o=r-e,a=Math.hypot(s,o),l=-Math.atan2(o,s),c=Math.max(8,Math.round(a/.13)),h=-o/a,u=s/a;for(let f=0;f<c;f++){const p=(f+.5)/c,g=t+s*p,v=e+o*p,m=Math.sin(p*Math.PI)*.2,d=.16+(Math.abs(p-.5)*2)**2.6;i.block(g,m-d/2,v,a/c*1.04,d,.5,l);for(const S of[-1,1])i.block(g+h*S*.24,m+.08,v+u*S*.24,a/c*1.04,.16,.06,l);if(f%4===0)for(const S of[-1,1])i.block(g+h*S*.24,m+.2,v+u*S*.24,.1,.12,.1,l)}return i}const li=2.85;function p_(i){i.drum(0,.35,0,.44,.33,1.55).crown(0,1.9,0,.37,.09),i.windows(0,.95,0,.395,5,.6,.16).windows(0,1.5,0,.36,5,1.2,.14);for(let t=0;t<4;t++){const e=t*Math.PI/2+.3;i.block(Math.cos(e)*.47,.72,Math.sin(e)*.47,.2,.75,.13,-e),i.block(Math.cos(e)*.42,1.16,Math.sin(e)*.42,.14,.2,.1,-e,"stone",.5)}return i.drum(0,1.9,0,.16,.13,.22),i}function m_(i,t,e,n,r,s){i.drum(t,-.05,e,n*1.08,n,r,r*.75,s),i.drum(t,-.05,e,n*.86,n*.8,r*.94,r*.75,s);for(let o=0;o<9;o++){const a=Et(s,o)*6.3,l=n*(1.05+Et(s,o+20)*.45),c=.09+Et(s,o+40)*.1;i.block(t+Math.cos(a)*l,c*.35,e+Math.sin(a)*l,c*1.5,c,c,a*2,"stone",(Et(s,o+9)-.5)*.7)}return i}function g_(i,t){return i.drum(0,-.1,0,.27,.21,t).crown(0,t-.1,0,.24,.075).cone(0,t,0,.29,.66),i.windows(0,t*.62,0,.225,4,.3).windows(0,t*.3,0,.245,3,1),i.block(.36,.16,.1,.42,.4,.34).gable(.36,.36,.1,.42,.34,.24),i}const ul={dawn:{grass:[3557919,5663020,9277768],dirt:6244917,paving:10261122,rock:8222316,moss:5596460,strata:[3811354,9071176,12099712,6971224],bark:4863528,stone:11904911,roof:4154480,cloth:8011728,leaf:[15180724,15976143,14256800],cloudLit:15250069,cloudShade:6251144,abyss:2239564,haze:12159626,sun:16761735,sunPower:4.2,sunFrom:[-10,10.5,6],hemiSky:10335462,hemiGround:4864556,hemiPower:.85,mote:16769712,wet:0},amber:{grass:[5656616,8220724,12427863],dirt:6703151,paving:11048058,rock:9206376,moss:7302196,strata:[4139035,9724991,13214840,7360575],bark:4140066,stone:12098168,roof:8141352,cloth:3116938,leaf:[13128988,14518822,10695702],cloudLit:14721132,cloudShade:6047332,abyss:2169656,haze:11564124,sun:16758132,sunPower:4.4,sunFrom:[-11,8.5,5],hemiSky:10133720,hemiGround:4599850,hemiPower:.95,mote:16756832,wet:0},storm:{grass:[2639164,3956818,7311748],dirt:4603448,paving:8357780,rock:7107456,moss:4022094,strata:[2038814,4671570,7304320,3421762],bark:2827556,stone:8817818,roof:3424862,cloth:11549288,leaf:[3502174,4425326,2775632],cloudLit:7176376,cloudShade:2304073,abyss:461081,haze:2764888,sun:12900095,sunPower:4,sunFrom:[-9,11,6],hemiSky:8361696,hemiGround:2501184,hemiPower:1.35,mote:10479871,wet:1}},v_=new R(0,1,0);function He(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let r=0;r<e;r++)t.toArray(n,r*3);return i.setAttribute("color",new ye(n,3)),i}function Er(i){const t=i.map(n=>{const r=n.index?n.toNonIndexed():n;return r!==n&&n.dispose(),r}),e=Ku(t);return t.forEach(n=>n.dispose()),e}function Ci(i,t=5){const e=new yo(1,t);e.deleteAttribute("uv");const n=Array.from({length:15},(o,a)=>{const l=Et(i,a)*Math.PI*2,c=Et(i+5,a)*1.7-.7,h=Math.sqrt(Math.max(0,1-c*c));return{n:new R(Math.cos(l)*h,c,Math.sin(l)*h).normalize(),d:.56+Et(i+9,a)*.3}}),r=e.attributes.position,s=new R;for(let o=0;o<r.count;o++){s.fromBufferAttribute(r,o);const a=Math.sin(s.x*5+i)*Math.sin(s.y*6+i*2)*Math.sin(s.z*5.5+i*3);for(const{n:l,d:c}of n){const h=s.dot(l)-c;h>0&&s.addScaledVector(l,-h*.94)}s.multiplyScalar(1+a*.05),r.setXYZ(o,s.x,s.y,s.z)}return e.computeVertexNormals(),e}function Ju(i,t=.8,e=0){return wn(new cn({vertexColors:!0,roughness:.92-e*.35,metalness:0}),"rock",{moss:{value:new ft(i)},growth:{value:t}},{vertexHead:"varying vec3 vAt, vFace;",vertexEnd:"vAt = transformed; vFace = normal;",head:"varying vec3 vAt, vFace; uniform vec3 moss; uniform float growth;",color:`
      vec4 gr = grainAt(vAt * 0.62, vFace), big = grainAt(vAt * 0.21 + 0.3, vFace);
      diffuseColor.rgb *= (0.5 + 1.0 * big.r) * (0.5 + 0.5 * gr.b) * (0.75 + 0.5 * gr.g);
      float mossy = smoothstep(0.64, 0.82, vFace.y * 0.36 + big.r * 0.7 + (gr.g - 0.5) * 0.4);
      diffuseColor.rgb = mix(diffuseColor.rgb, moss * (0.35 + 1.1 * gr.g), mossy * growth);
      diffuseColor.rgb *= 0.45 + 0.55 * smoothstep(-0.05, 0.3, vAt.y);
      float relief = gr.g * 0.35 + gr.b * 0.65;`,normal:"normal = bumped(-vViewPosition, normal, relief, 0.06);"})}function __(i,t,e,n,r){const s=[],o=(l,c,h,u,f,p)=>{const g=new ft(r.rock).multiplyScalar(.8+Et(e,f)*.45),v=Ci(e*7+f,p);v.applyMatrix4(new qt().compose(new R(i+l,h*u*.32,t+c),new Ye().setFromEuler(new Fe((Et(e,f+3)-.5)*.5,Et(e,f+4)*6.3,(Et(e,f+5)-.5)*.5)),new R(h,h*u,h*(.8+Et(e,f+6)*.3)))),s.push(He(v,g))},a=.95+Et(e,1)*.35+n*.16;o((Et(e,2)-.5)*.12,(Et(e,3)-.5)*.12,.56,a,10,6),o(.3*(Et(e,4)>.5?1:-1),.26,.27,.8,20,4);for(let l=0;l<4;l++){const c=Et(e,30+l)*6.3;o(Math.cos(c)*.46,Math.sin(c)*.46,.06+Et(e,40+l)*.08,.8,50+l,1)}return s}function fl(i,t,e,n){const r=i.distanceTo(t),s=new Yn(n,e,r,6,1,!0);return s.deleteAttribute("uv"),s.translate(0,r/2,0),s.applyQuaternion(new Ye().setFromUnitVectors(v_,t.clone().sub(i).normalize())),s.translate(i.x,i.y,i.z),s}const Qu=new hn(1,1);function tf(i,t,e,n,r){const s=Qu.clone().toNonIndexed();s.applyMatrix4(new qt().compose(i,e,new R(t,t,t)));const o=s.attributes.position,a=s.attributes.normal,l=new R;for(let c=0;c<o.count;c++)l.fromBufferAttribute(o,c).sub(n),l.y+=.12,l.normalize(),a.setXYZ(c,l.x,l.y,l.z);return He(s,r)}function x_(i,t,e,n,r){let s=0;const o=()=>Et(n*3.1+7,++s),a=new R(t,-.06,e),l=new R(t,.95,e),c=[],h=new ft(r.bark),u=(g,v,m,d,S)=>{let b=g;for(let T=0;T<2;T++){v.add(new R((o()-.5)*.55,.12,(o()-.5)*.55)).normalize();const A=b.clone().addScaledVector(v,m/2),L=d*(T?.68:.84);i.wood.push(He(fl(b,A,T?d*.84:d,L),h)),b=A}if(S>=2&&c.push(b.clone()),S===3)return;const M=S===0?4:2+(o()>.5?1:0),U=o()*6.3;for(let T=0;T<M;T++){const A=U+T*Math.PI*2/M,L=v.clone().multiplyScalar(.75).add(new R(Math.cos(A),.15,Math.sin(A)).multiplyScalar(.8)).normalize();u(b,L,m*(.6+o()*.15),d*.6,S+1)}};u(a,new R((o()-.5)*.3,1,(o()-.5)*.3),.5+o()*.08,.075,0);for(let g=0;g<4;g++){const v=g*1.57+o();i.wood.push(He(fl(new R(t,.1,e),new R(t+Math.cos(v)*.2,-.05,e+Math.sin(v)*.2),.045,.012),h))}const f=new Ye,p=new Fe;for(const g of c)for(let v=0;v<4;v++){const m=g.clone().add(new R((o()-.5)*.26,(o()-.3)*.18,(o()-.5)*.26)),d=new ft(r.leaf[Math.floor(o()*r.leaf.length)]).multiplyScalar(.72+.5*Math.min(1,Math.max(0,(m.y-.5)*1.1))+o()*.12);f.setFromEuler(p.set(-.7+(o()-.5)*1.6,o()*6.3,o()*6.3)),i.leaves.push(tf(m,.2+o()*.12,f,l,d))}}function M_(i,t,e,n,r){const s=h=>Et(n*2.3+1,h),o=1.25+s(1)*.45,a=new R((s(2)-.5)*.1,o,(s(3)-.5)*.1),l=new R(t,-.05,e);i.wood.push(He(fl(l,l.clone().add(a),.065,.008),new ft(r.bark)));const c=13;for(let h=0;h<c;h++){const u=h/(c-1),f=.2+u*(o-.22),p=(1-u)*.5+.07,g=u>.85?4:7,v=new R(t+a.x*u,f-.12,e+a.z*u);for(let m=0;m<g;m++){const d=m*Math.PI*2/g+h*.9+s(h*9+m)*.4,S=Qu.clone().toNonIndexed(),b=p*(.85+s(h*7+m)*.3);S.translate(.5,0,0).rotateX(-Math.PI/2+(s(h+m*5)-.5)*.7),S.scale(b,1,Math.min(.42,b*.95)).rotateZ(-.42-s(m+h)*.2+u*.5).rotateY(d).translate(v.x,f,v.z);const M=S.attributes.position,U=S.attributes.normal,T=new R;for(let A=0;A<M.count;A++)T.fromBufferAttribute(M,A).sub(v).normalize(),U.setXYZ(A,T.x,T.y+.35,T.z);i.leaves.push(He(S,new ft(r.leaf[(h+m)%r.leaf.length]).multiplyScalar(.75+u*.6+s(m*3+h)*.3)))}}}function Th(i,t,e,n,r){const s=new R(t,.02,e),o=new Ye,a=new Fe;for(let l=0;l<9;l++){const c=u=>Et(n+u,l),h=new R(t+(c(1)-.5)*.24,.05+c(2)*.12,e+(c(3)-.5)*.24);o.setFromEuler(a.set(-.7+(c(4)-.5)*1.4,c(5)*6.3,c(6)*6.3)),i.leaves.push(tf(h,.15+c(7)*.08,o,s,new ft(r).multiplyScalar(.7+c(8)*.7)))}}function y_(i,t,e){const n=wn(new cn({vertexColors:!0,roughness:.95}),"bark",{},{vertexHead:"varying vec3 vAt, vFace;",vertexEnd:"vAt = transformed; vFace = normal;",head:"varying vec3 vAt, vFace;",color:"vec4 gr = grainAt(vAt * vec3(2.6, 0.7, 2.6), vFace); diffuseColor.rgb *= 0.35 + 1.3 * gr.g; float relief = gr.g;",normal:"normal = bumped(-vViewPosition, normal, relief, 0.04);"}),r=wn(new cn({vertexColors:!0,map:o_(e?"needle":"leaf",Et),alphaTest:.45,side:we,roughness:.75-t.wet*.2}),"leaf",{gusts:ss},{vertexHead:Zu,vertex:`float bend = max(0.0, position.y - 0.1);
      transformed.x += sin(clock * 1.3 + position.x * 1.7 + position.z) * 0.022 * bend + sin(clock * 3.7 + position.z * 9.0 + position.y * 7.0) * 0.008 * bend;
      vec2 air = gustAt(position.xz); transformed.xz += air * 0.16 * bend;`,softNormal:!0}),s=new Vt(Er(i.wood),n),o=new Vt(Er(i.leaves),r);for(const a of[s,o])a.castShadow=a.receiveShadow=!0;return[s,o]}function Qr(i,t,e,n){const r=new Rn(i,t,e,2,2,2);r.deleteAttribute("uv");const s=r.toNonIndexed();r.dispose();const o=s.attributes.position,a=Math.min(i,t,e)*.13;for(let l=0;l<o.count;l++){const c=[o.getX(l)/i*2,o.getY(l)/t*2,o.getZ(l)/e*2],h=c.filter(p=>Math.abs(p)>.9).length,u=h>=3?1:h===2?.55:0,f=.6+Et(Math.round(c[0])*3+Math.round(c[1])*7+n,Math.round(c[2])*5+n)*.9;o.setXYZ(l,...[i,t,e].map((p,g)=>[o.getX(l),o.getY(l),o.getZ(l)][g]-(Math.abs(c[g])>.9?Math.sign(c[g])*a*u*f:0)))}return s.computeVertexNormals(),s}const Ni=(i,t)=>new ft(i).multiplyScalar(.72+Et(t,3)*.55);function S_(i,t){const e=[He(new Rn(.8,.5,.8).translate(0,.25,0),new ft(i).multiplyScalar(.25))];e[0].deleteAttribute("uv");const n=.17;for(let r=0;r<3;r++)for(let s=0;s<4;s++){const o=r%2?[.24,.36,.3]:[.34,.24,.32];let a=-.45;o.forEach((l,c)=>{const h=t*50+r*13+s*5+c,u=Qr(l-.012,n-.012,.16,h);u.translate(a+l/2,n*(r+.5),.39+(Et(h,2)-.5)*.035).rotateY(s*Math.PI/2),e.push(He(u,Ni(i,h))),a+=l})}for(let r=0;r<9;r++){const s=t*31+r,o=Qr(.3,.07,.3,s).translate((r%3-1)*.31,.535+Et(s,1)*.015,(Math.floor(r/3)-1)*.31);e.push(He(o,Ni(i,s+9).multiplyScalar(.9)))}for(const[r,s]of[[-.33,-.33],[.33,-.33],[-.33,.33],[.33,.33]]){const o=t*17+r*10+s*3;e.push(He(Qr(.25,.2,.25,o).rotateY((Et(o,4)-.5)*.12).translate(r,.66,s),Ni(i,o)))}return Er(e)}function ef(i,t,e,n,r,s){const o=[];for(let a=0;a<t;a++){const l=i-a*n,c=Math.max(6,Math.round(l*24)),h=Math.PI*2*l/c,u=new Yn(l-.03,l-.03,e,12);u.deleteAttribute("uv"),o.push(He(u.translate(0,e*(a+.5),0),new ft(r).multiplyScalar(.7)));for(let f=0;f<c;f++){const p=s*40+a*19+f,g=Math.min(.2,l*.6),v=Qr(g,e-.008+(Et(p,8)-.5)*.02,h*.97,p);v.translate(l-g/2+(Et(p,6)-.5)*.03,e*(a+.5)+.004,0).rotateY((f+a%2/2)*Math.PI*2/c),o.push(He(v,Ni(r,p)))}}return Er(o)}function w_(i,t,e,n){const r=[],s=2+Math.floor(Et(e,1)*3);r.push(He(Qr(.3,.08,.3,e).translate(i,.02,t),Ni(n,e)));let o=.06;for(let a=0;a<s;a++){const l=.17+Et(e,a+2)*.05,c=new Yn(.095-a*.004,.1-a*.004,l,12);if(c.deleteAttribute("uv"),a===s-1){const u=c.attributes.position;for(let f=0;f<u.count;f++)u.getY(f)>0&&u.setY(f,u.getY(f)-Et(Math.round(u.getX(f)*90),Math.round(u.getZ(f)*90)+e)*.12)}const h=c.toNonIndexed();c.dispose(),h.computeVertexNormals(),h.rotateY(Et(e,a)*3).translate(i+(Et(e,a+7)-.5)*.02,o+l/2,t),r.push(He(h,Ni(n,e+a))),o+=l}if(Et(e,9)>.4){const a=new Yn(.09,.09,.26,12);a.deleteAttribute("uv"),r.push(He(a.rotateZ(Math.PI/2).rotateY(Et(e,5)*6).translate(i+.2,.06,t+.16),Ni(n,e+5)))}return r}function Ah(i,t){const e=wn(new cn({roughness:.95}),"root",{top:{value:new ft(t.strata[3])},band:{value:new ft(t.strata[1])},haze:{value:new ft(t.cloudShade)}},{vertexHead:"varying vec3 vAt, vFace;",vertexEnd:"vAt = transformed; vFace = normal;",head:"varying vec3 vAt, vFace; uniform vec3 top, band, haze;",color:`
      vec4 gr = grainAt(vAt * vec3(0.45, 0.3, 0.45), vFace);
      diffuseColor.rgb = mix(top, band, smoothstep(0.5, 0.62, grainAt(vAt * vec3(0.03, 0.5, 0.03), vFace).r) * 0.5) * (0.4 + 0.9 * gr.r) * (0.5 + 0.5 * gr.b);
      float relief = gr.g * 0.3 + gr.b * 0.7;`,normal:"normal = bumped(-vViewPosition, normal, relief, 0.08);",end:"outgoingLight = mix(outgoingLight, haze, smoothstep(-2.4, -7.0, vAt.y) * 0.45);"}),n=new Vt(Er(i),e);return n.receiveShadow=!0,n}function aa(i,t){const e=new Vt(Er(i),Ju(t.moss,.8,t.wet));return e.castShadow=e.receiveShadow=!0,e}function b_(i){const t=new Pt(i.sunFrom[0],i.sunFrom[2]).normalize(),e=new xe({uniforms:{grain:Lr,clock:ps,sun:{value:t},lit:{value:new ft(i.cloudLit)},shade:{value:new ft(i.cloudShade)},abyss:{value:new ft(i.abyss)},haze:{value:new ft(i.haze)}},vertexShader:"varying vec3 vAt; void main() { vAt = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.0); }",fragmentShader:`
      varying vec3 vAt; uniform sampler2D grain; uniform float clock; uniform vec2 sun; uniform vec3 lit, shade, abyss, haze;
      float puffs(vec2 at) {
        vec2 a = at * 0.017 + vec2(clock * 0.0011, 0.0), b = at * 0.045 + vec2(clock * 0.0023, clock * 0.0006);
        float big = texture2D(grain, a).r, mid = texture2D(grain, b + big * 0.12).r, small = texture2D(grain, at * 0.12 + clock * 0.003).r;
        return big * 0.56 + mid * 0.32 + small * 0.16;
      }
      void main() {
        vec2 at = vAt.xz;
        float d = puffs(at), toward = puffs(at + sun * 1.5), wide = puffs(at + sun * 4.0);
        float body = smoothstep(0.46, 0.62, d);
        float light = clamp(0.42 + (d - toward) * 6.5 + (d - wide) * 2.6, 0.0, 1.0);
        vec3 c = mix(abyss, mix(shade, lit, light), body * 0.92 + 0.08);
        c = mix(c, haze, smoothstep(4.0, -34.0, at.y) * 0.75);
        gl_FragColor = vec4(c, 1.0);
      }`}),n=new Vt(new hn(190,190),e);return n.rotation.x=-Math.PI/2,n.position.y=-15,n}const Ch=new Map;function E_(i,t){let e=Ch.get(t);if(e)return e;const n=new Xu,r=new Vt(new Hl(10,32,16),new xe({side:Ge,uniforms:{top:{value:new ft(t.hemiSky)},mid:{value:new ft(t.haze)},low:{value:new ft(t.cloudShade)},glow:{value:new ft(t.sun)},from:{value:new R(...t.sunFrom).normalize()}},vertexShader:"varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; uniform vec3 top, mid, low, glow, from;
      void main() {
        vec3 d = normalize(vDir);
        vec3 c = mix(mid, top, smoothstep(0.0, 0.55, d.y));
        c = mix(c, low * 0.7, smoothstep(0.05, -0.35, d.y));
        c += glow * (pow(max(dot(d, from), 0.0), 24.0) * 5.0);
        gl_FragColor = vec4(c, 1.0);
      }`}));n.add(r);const s=new al(i);return e=s.fromScene(n,.02).texture,s.dispose(),r.geometry.dispose(),r.material.dispose(),Ch.set(t,e),e}const la=6,ca=1,ii=16;function zn(i,t,e=0){const n=Math.floor(i),r=Math.floor(t),s=i-n,o=t-r,a=s*s*(3-2*s),l=o*o*(3-2*o),c=(h,u)=>Et(n+h+e*13,r+u+e*7);return(c(0,0)*(1-a)+c(1,0)*a)*(1-l)+(c(0,1)*(1-a)+c(1,1)*a)*l}function T_(i,t,e){let n=9;const r=Math.floor(t),s=Math.floor(e);for(let o=s-2;o<=s+2;o++)for(let a=r-2;a<=r+2;a++){if(a<0||o<0||a>=i.w||o>=i.h||!i.tiles[o*i.w+a])continue;const l=Math.max(a-t,0,t-a-1),c=Math.max(o-e,0,e-o-1);n=Math.min(n,Math.hypot(l,c))}return n}const ir=(i,t,e)=>T_(i,t,e)-.1-zn(t*1.7,e*1.7,1)*.16-zn(t*5,e*5,2)*.06,bi=(i,t)=>-.012-zn(i*.9,t*.9,3)*.05-zn(i*3,t*3,4)*.014;class A_{constructor(t){ot(this,"texture");ot(this,"canvas",document.createElement("canvas"));ot(this,"goal",document.createElement("canvas"));ot(this,"left",0);this.g=t;for(const e of[this.canvas,this.goal])e.width=t.w*ii,e.height=t.h*ii;this.texture=new qu(this.canvas),this.texture.flipY=!1,this.texture.generateMipmaps=!1,this.texture.minFilter=ln}set(t,e){const n=this.g,r=this.goal.getContext("2d");r.globalCompositeOperation="source-over",r.globalAlpha=1,r.fillStyle="#000",r.fillRect(0,0,this.goal.width,this.goal.height),r.globalCompositeOperation="lighter",r.lineJoin=r.lineCap="round";for(const o of t)for(const[a,l]of[[1.25,.16],[1,.24],[.76,.3],[.5,.3]])r.strokeStyle=`rgba(255,0,0,${l})`,r.lineWidth=a*ii,r.beginPath(),o.forEach((c,h)=>{const u=(c%n.w+.5)*ii,f=(Math.floor(c/n.w)+.5)*ii;h?r.lineTo(u,f):r.moveTo(u,f)}),r.stroke();const s=(o,a,l)=>{const c=(o%n.w+.5)*ii,h=(Math.floor(o/n.w)+.5)*ii,u=a*ii,f=r.createRadialGradient(c,h,u*.45,c,h,u);f.addColorStop(0,`rgba(0,255,0,${l})`),f.addColorStop(1,"rgba(0,255,0,0)"),r.fillStyle=f,r.fillRect(c-u,h-u,u*2,u*2)};n.tiles.forEach((o,a)=>{o===2?s(a,.95,.85):o===3&&s(a,.75,.45)});for(const o of n.towers)s(o.r*n.w+o.c,o.kind==="wall"?.95:.85,.9);for(const o of n.spawns)s(o,1.1,.5);s(n.core,1.35,.9),this.left=e?.001:1.3}update(t){if(this.left<=0)return;this.left-=t;const e=this.canvas.getContext("2d");e.globalAlpha=this.left<=0?1:Math.min(1,t*4),e.drawImage(this.goal,0,0),this.texture.needsUpdate=!0}}function C_(i,t,e){const n=i.w/2,r=i.h/2,s=new A_(i),o={value:0},a=q=>({value:new ft(q)}),l={wear:{value:s.texture},extent:{value:new Pt(i.w,i.h)}},c=`uniform sampler2D wear; uniform vec2 extent;
    vec2 wearAt(vec3 at) { return texture2D(wear, at.xz / extent + 0.5).rg; }`,h=[],u=[],f=(i.w+ca*2)*la,p=(i.h+ca*2)*la,g=new Float32Array((f+1)*(p+1)),v=q=>q/la-ca;for(let q=0;q<=p;q++)for(let Z=0;Z<=f;Z++)g[q*(f+1)+Z]=ir(i,v(Z),v(q));for(let q=0;q<p;q++)for(let Z=0;Z<f;Z++){const _t=[[Z,q],[Z,q+1],[Z+1,q+1],[Z+1,q]],ht=_t.map(([j,st])=>g[st*(f+1)+j]);if(ht.every(j=>j>=0))continue;const B=[];for(let j=0;j<4;j++){const st=(j+1)%4,et=_t[j],Rt=_t[st];if(ht[j]<0&&B.push([v(et[0]),v(et[1]),!1]),ht[j]<0!=ht[st]<0){const Ut=ht[j]/(ht[j]-ht[st]);B.push([v(et[0]+(Rt[0]-et[0])*Ut),v(et[1]+(Rt[1]-et[1])*Ut),!0])}}for(let j=1;j<B.length-1;j++)for(const st of[B[0],B[j],B[j+1]])h.push(st[0]-n,bi(st[0],st[1]),st[1]-r);for(let j=0;j<B.length;j++){const st=B[j],et=B[(j+1)%B.length];st[2]&&et[2]&&u.push([st[0],st[1],et[0],et[1]])}}const m=new de;m.setAttribute("position",new Xt(h,3));const d=[];for(let q=0;q<h.length;q+=3){const Z=h[q]+n,_t=h[q+2]+r,ht=.08,B=new R(bi(Z-ht,_t)-bi(Z+ht,_t),2*ht,bi(Z,_t-ht)-bi(Z,_t+ht)).normalize();d.push(B.x,B.y,B.z)}m.setAttribute("normal",new Xt(d,3));const S=wn(new cn({roughness:1,metalness:0}),"turf",{...l,grid:o,wet:{value:t.wet},groundMap:{value:e.ground},groundN:{value:e.groundN},trailMap:{value:e.trail},trailN:{value:e.trailN}},{vertexHead:"varying vec3 vAt;",vertexEnd:"vAt = (modelMatrix * vec4(transformed, 1.0)).xyz;",head:`varying vec3 vAt; ${c}
      uniform sampler2D groundMap, groundN, trailMap, trailN; uniform float grid, wet;`,color:`
      vec2 uvG = vAt.xz / ${vh.toFixed(1)}, uvT = vAt.zx / ${vh.toFixed(1)} + 0.37;
      vec4 broad = texture2D(grain, vAt.xz * 0.043);
      vec4 ga = texture2D(groundMap, uvG), tr = texture2D(trailMap, uvT);
      vec2 use = wearAt(vAt + vec3(broad.r - 0.5, 0.0, broad.g - 0.5) * 0.5);
      // stones surface first, grass holds on longest in the hollows between them
      float worn = smoothstep(0.42, 0.62, use.r * 1.05 + (tr.a - ga.a) * 0.42);
      vec3 col = mix(ga.rgb * ga.rgb * (0.55 + 0.9 * broad.a) * mix(vec3(1.06, 1.0, 0.86), vec3(0.9, 1.0, 1.05), broad.r), tr.rgb * tr.rgb, worn);
      vec3 fine = mix(texture2D(groundN, uvG).rgb, texture2D(trailN, uvT).rgb, worn);
      col *= 0.55 + 0.6 * fine.b;
      col *= 1.0 - 0.72 * use.g;
      float puddle = wet * smoothstep(0.56, 0.64, broad.r + worn * 0.07 - fine.b * 0.12) * (1.0 - smoothstep(0.2, 0.6, use.g));
      col *= 1.0 - wet * 0.25 - puddle * 0.45;
      vec2 line = abs(fract(vAt.xz + extent * 0.5 + 0.5) - 0.5);
      col = mix(col, vec3(1.0, 0.96, 0.85), (1.0 - smoothstep(0.0, 0.028, min(line.x, line.y))) * grid * 0.34);
      diffuseColor.rgb = col;`,rough:"roughnessFactor = mix(mix(0.96, 0.82, worn) - wet * 0.3, 0.06, puddle);",normal:`
      vec2 tilt = (fine.rg - 0.5) * 2.0 * (1.0 - puddle);
      normal = normalize(normal + (viewMatrix * vec4(tilt.x, 0.0, tilt.y, 0.0)).xyz * mix(0.9, 1.15, worn));`}),b=new Vt(m,S);b.receiveShadow=!0;const M=[[0,0],[-.07,-.03],[-.2,.05],[-.36,.02],[-.52,-.05],[-.74,.07],[-.98,.04],[-1.24,.14],[-1.55,.16],[-1.9,.34],[-2.3,.62]],U=[],T=.12,A=(q,Z,_t)=>{let ht=ir(i,q+T,Z)-ir(i,q-T,Z),B=ir(i,q,Z+T)-ir(i,q,Z-T);const j=Math.hypot(ht,B)||1;ht/=j,B/=j;const[st,et]=M[_t];if(!_t)return[q-n,bi(q,Z),Z-r];const Ut=(zn(q*1.6+Z*1.6,q*1.6-Z*1.6+st*.35,5)-.5)*(.18-st*.22)+(zn(q*4.5-Z*4.5,(q+Z)*4.5+st*2.5,6)-.5)*.14-et;return[q+ht*Ut-n,st+(zn(q*3,Z*3+_t,7)-.5)*.12*Math.min(1,-st*3),Z+B*Ut-r]};for(const[q,Z,_t,ht]of u)for(let B=0;B<M.length-1;B++){const j=A(q,Z,B),st=A(_t,ht,B),et=A(_t,ht,B+1),Rt=A(q,Z,B+1);U.push(...j,...st,...et,...j,...et,...Rt)}const L=new de;L.setAttribute("position",new Xt(U,3)),L.computeVertexNormals();const w=wn(new cn({roughness:.95,metalness:0,side:we}),"cliff",{l0:a(t.strata[0]),l1:a(t.strata[1]),l2:a(t.strata[2]),l3:a(t.strata[3]),moss:a(t.grass[1]),haze:a(t.cloudShade)},{vertexHead:"varying vec3 vAt, vFace;",vertexEnd:"vAt = transformed; vFace = normal;",head:"varying vec3 vAt, vFace; uniform vec3 l0, l1, l2, l3, moss, haze;",color:`
      vec4 gr = grainAt(vAt * vec3(0.32, 0.5, 0.32), vFace), big = grainAt(vAt * 0.07, vFace);
      float y = vAt.y + (big.r - 0.5) * 0.5 + (gr.r - 0.5) * 0.16;
      vec3 col = mix(l1, l0, smoothstep(-0.34, -0.2, y));
      col = mix(l2, col, smoothstep(-0.74, -0.66, y));
      col = mix(l3, col, smoothstep(-0.98, -0.9, y));
      col = mix(l1 * 0.8, col, smoothstep(-1.5, -1.42, y));
      col = mix(l2 * 0.75, col, smoothstep(-1.72, -1.66, y));
      col = mix(l3 * 0.8, col, smoothstep(-2.0, -1.8, y));
      col *= (0.55 + 0.85 * gr.r) * (0.5 + 0.5 * gr.b);
      // turf hangs over the edge
      col = mix(col, moss * (0.4 + 0.9 * gr.g), smoothstep(-0.2, -0.05, vAt.y - gr.g * 0.22 + 0.06));
      diffuseColor.rgb = col;
      float relief = gr.g * 0.4 + gr.b * 0.6;`,normal:"normal = bumped(-vViewPosition, normal, relief, 0.07);",end:"outgoingLight = mix(outgoingLight, haze, smoothstep(-2.0, -6.0, vAt.y) * 0.6);"}),x=new Vt(L,w);x.receiveShadow=!0,x.castShadow=!1;const D=[];for(let q=0;q<i.h;q++)for(let Z=0;Z<i.w;Z++){const _t=i.tiles[q*i.w+Z];if(!(_t!==1&&_t!==3))for(let ht=0;ht<95;ht++){const B=Z-.1+Et(Z*31+ht,q*17+1)*1.2,j=q-.1+Et(Z*13+ht,q*29+2)*1.2,st=zn(B*1.3,j*1.3,8)*.65+zn(B*4,j*4,9)*.35;st<.36+Et(ht,Z+q)*.16||ir(i,B,j)>-.02||D.push({x:B,y:j,s:(st-.2)*(.6+Et(ht+Z,q)*.8),tint:Et(ht,Z*7+q)})}}const C=new de;C.setAttribute("position",new Xt([-.5,0,0,.5,0,0,-.32,.55,.12,.32,.55,.12,0,1,.42],3)),C.setAttribute("normal",new Xt([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),C.setIndex([0,1,3,0,3,2,2,3,4]);const P=wn(new cn({roughness:.8,metalness:0,side:we}),"grass",{...l,gusts:ss},{vertexHead:`varying float vUp, vGust; ${c} ${Zu}`,vertex:`
      vec3 foot = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      vec2 use = wearAt(foot);
      vUp = position.y;
      transformed *= (1.0 - smoothstep(0.18, 0.55, use.r)) * (1.0 - smoothstep(0.55, 0.8, use.g));
      transformed.z += (sin(clock * 1.6 + foot.x * 0.9 + foot.z * 0.6) + 0.4 * sin(clock * 4.1 + foot.x * 3.0)) * 0.16 * position.y * position.y;
      vec2 air = gustAt(foot.xz);
      vGust = length(air) * position.y;
      vec3 lean = vec3(air.x, -length(air) * 0.35, air.y) * 0.2 * position.y;
      transformed += vec3(dot(instanceMatrix[0].xyz, lean) / dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz),
        dot(instanceMatrix[1].xyz, lean) / dot(instanceMatrix[1].xyz, instanceMatrix[1].xyz),
        dot(instanceMatrix[2].xyz, lean) / dot(instanceMatrix[2].xyz, instanceMatrix[2].xyz));`,head:"varying float vUp, vGust;",color:"diffuseColor.rgb *= (0.45 + 0.95 * vUp) * (1.0 + vGust * 1.3);",softNormal:!0}),z=new zl(C,P,D.length),X=new qt,H=new Ye,$=new R(0,1,0),V=new ft,at=new ft;return D.forEach((q,Z)=>{const _t=.07+q.s*.19;X.compose(new R(q.x-n,bi(q.x,q.y)-.005,q.y-r),H.setFromAxisAngle($,q.tint*40),new R(.026+q.s*.012,_t,_t)),z.setMatrixAt(Z,X),z.setColorAt(Z,V.setHex(t.grass[1]).lerp(at.setHex(t.grass[q.tint>.55?2:0]),Et(Z,3)*.7).multiplyScalar(1.25))}),z.receiveShadow=!0,z.frustumCulled=!1,{meshes:[b,x,z],wear:s,grid:o,dispose(){m.dispose(),L.dispose(),C.dispose(),z.dispose(),S.dispose(),w.dispose(),P.dispose(),s.texture.dispose()}}}const ke={x:3.5,z:-2.2,r:1.95,h:5.6};function R_(i,t,e){const n=new hn(1,1,8,40),r=n.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),l=.5-r.getY(o);r.setXYZ(o,a*(.3+l*.55)+i,-.13-l**1.4*6.2,t+.02+Math.sqrt(l)*.5-a*a*.12)}const s=new Vt(n,new xe({transparent:!0,depthWrite:!1,side:we,uniforms:{grain:Lr,clock:ps,tint:{value:e}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vUv; uniform sampler2D grain; uniform float clock; uniform vec3 tint;
      void main() {
        float down = 1.0 - vUv.y;
        float a = texture2D(grain, vec2(vUv.x * 0.55, vUv.y * 0.42 + clock * 0.42)).g;
        float b = texture2D(grain, vec2(vUv.x * 1.1 + 0.3, vUv.y * 0.7 + clock * 0.62)).r;
        float streak = smoothstep(0.38, 0.72, a * 0.6 + b * 0.5);
        float edge = smoothstep(0.0, 0.16 + down * 0.2, vUv.x) * smoothstep(1.0, 0.84 - down * 0.2, vUv.x);
        float alpha = edge * mix(0.75, 0.0, smoothstep(0.35, 1.0, down)) * smoothstep(0.0, 0.03, down) * (0.35 + 0.75 * streak);
        gl_FragColor = vec4(mix(vec3(0.16, 0.3, 0.4), vec3(0.92, 0.97, 1.0), streak * 0.85 + down * 0.15) * tint, alpha);
      }`}));return s.renderOrder=2,s}function P_(i,t){const e=ul[i.island.biome],n=new fe,r=i.w/2,s=i.h/2,o=(C,P)=>i.tiles[P*i.w+C],a=(C,P)=>C>=0&&P>=0&&C<i.w&&P<i.h&&o(C,P)!==0,l=i.island.biome==="storm",c=C_(i,e,s_(t,e));n.add(...c.meshes);const h={stone:e.stone,roof:e.roof,cloth:e.cloth,moss:e.moss},u=(C,P)=>(C.setAttribute("color",new Xt(Array.from({length:C.attributes.position.count},()=>P.toArray()).flat(),3)),C),f=[],p=new ur,g=new Set;for(let C=0;C<i.h-1;C++)for(let P=0;P<i.w-1;P++){const z=[C*i.w+P,C*i.w+P+1,(C+1)*i.w+P,(C+1)*i.w+P+1];z.some(X=>i.tiles[X]!==2||g.has(X))||(z.forEach(X=>g.add(X)),m_(p.from(0,0,0),P+1-r,C+1-s,.62,1.55,P+C*2))}const v=[],m=(C,P)=>{for(let z=1;z<=4;z++)for(let X=-z;X<=z;X++)for(let H=-z;H<=z;H++)if(!a(C+H,P+X))return z-1;return 4},d={wood:[],leaves:[]};let S=0,b=null;for(let C=0;C<i.h;C++)for(let P=0;P<i.w;P++){if(!a(P,C))continue;const z=C*i.w+P,X=o(P,C),H=P+.5-r,$=C+.5-s,V=Et(P,C),at=m(P,C);if(v.push(Ci(P*5+C*11+400,3).applyMatrix4(new qt().compose(new R(H+(V-.5)*.3,-1.45-at*.5,$+(Et(C,P)-.5)*.3),new Ye().setFromEuler(new Fe((V-.5)*.5,V*6,(Et(C,P)-.5)*.5)),new R(.78,1.05+at*.55+V*.5,.78)))),g.has(z)){const ht=.2+V*.1;f.push(u(Ci(P*9+C,3).scale(ht,ht*.7,ht).translate(H+(H<0?-.2:.2)*(V>.5?1:-1),.02,$+(V-.5)*.3),new ft(e.rock)));continue}if(X===2){const ht=[[1,0],[-1,0],[0,1],[0,-1]].filter(([B,j])=>a(P+B,C+j)&&o(P+B,C+j)===2).length;if(f.push(...__(H,$,P*17+C*5+1,ht,e)),V>.55)for(let B=0;B<3;B++){const j=gt(An,Ct(12560639,8146431,1.1,.15,"smooth"),H+.32+B*.05,.12+(B===1?.07:0),$-.3+B*.07,.045,.17+(B===1?.08:0),.045);j.rotation.set((B-1)*.25,0,(B-1)*-.35),n.add(j)}continue}if(X===3){(l?M_:x_)(d,H+(Et(C,P)-.5)*.12,$+(V-.5)*.12,P*13+C*7,e),V>.4&&Th(d,H+.34,$+.3,P+C*3,e.moss);continue}if(z===i.core||i.spawns.includes(z))continue;const q=a(P-1,C)?a(P+1,C)?0:.42:-.42,Z=a(P,C-1)?a(P,C+1)?0:.42:-.42;if(Et(P+31,C)>.8){const ht=.05+V*.06;f.push(u(Ci(P*3+C,1).scale(ht,ht*.7,ht).translate(H+V*.6-.3,0,$-V*.5+.25),new ft(e.rock)))}if(!q&&!Z)continue;const _t=Et(P+17,C+5);if(Et(P+3,C+11)>.86&&S<9){S++;const ht=H+q,B=$+Z;n.add(gt(ae,Ct(3877408,0,1,.9,"wood"),ht,.24,B,.045,.52,.045)),n.add(gt(ae,Ct(3877408,0,1,.9,"wood"),ht+.06,.48,B,.16,.035,.035)),n.add(gt(ae,Ct(2762276,0,1,.45,"metal"),ht+.12,.445,B,.09,.02,.09)),n.add(gt(ae,Ct(16767392,16751157,4,.5,"smooth"),ht+.12,.385,B,.062,.09,.062,!1))}else _t>.84?f.push(...w_(H+q*.9,$+Z*.9,P*5+C,e.paving)):_t>.5&&Th(d,H+q,$+Z,P*7+C,l?e.leaf[1]:_t>.68?e.moss:e.grass[1])}for(let C=i.h-1;C>=0&&!b;C--)for(let P=Math.floor(i.w*.3);P<i.w;P++)if(a(P,C)){b=[P,C];break}const M=[];for(let C=0;C<12;C++){const P=C/12*Math.PI*2+Et(C)*.4,z=.2+Et(C,4)*.5,X=aa([u(Ci(C+60,4).scale(z,z*.85,z),new ft(e.rock).multiplyScalar(.75))],e),H=-1.6-Et(C,2)*2.6;X.position.set(Math.cos(P)*(r+2+Et(C,7)*2),H,Math.sin(P)*(s+2+Et(C,8)*2)),M.push({o:X,y:H,k:C}),n.add(X)}const U={x:i.core%i.w+.5-r+ke.x,z:Math.floor(i.core/i.w)+.5-s+ke.z},T=Math.hypot(ke.x,ke.z),A=ke.x/T,L=ke.z/T;f_(p.from(U.x,.02,U.z)),d_(p.from(0,.02,0),U.x-ke.x+A*.78,U.z-ke.z+L*.78,U.x-A*1.2,U.z-L*1.2);const w=(C,P)=>{const z=Ci(P,7),X=z.attributes.position;for(let H=0;H<X.count;H++){const $=X.getY(H);X.setY(H,$>.12?.12+($-.12)*.04:$*.5)}return z.computeVertexNormals(),z.scale(C,.9,C).translate(0,-.12,0)},x=(C,P,z,X,H,$)=>Array.from({length:H},(V,at)=>{const q=at*2.4+$,Z=Math.sqrt((at+.5)/H)*.8,_t=z*(.34+Et($,at)*.14);return Ci($*3+at,3).applyMatrix4(new qt().compose(new R(C+Math.cos(q)*Z*z,-X*(.3+(1-Z)*.75),P+Math.sin(q)*Z*z),new Ye().setFromEuler(new Fe(0,q,0)),new R(_t,X*(.42+(1-Z)*.35),_t)))});return f.push(u(w(ke.r*1.32,7).translate(U.x,0,U.z),new ft(e.rock))),v.push(...x(U.x,U.z,ke.r*1.12,2.1,26,5)),n.add(...ur.meshes(p.geometries(),h)),[[-r-1.8,-1.6,s*.55,1.5],[r*.28,-2.2,-s-3.6,1.25]].forEach(([C,P,z,X],H)=>{const $=new fe;$.add(aa([u(w(.85,90+H),new ft(e.rock))],e),Ah(x(0,0,.72,1,8,11+H),e)),$.add(...ur.meshes(g_(new ur,X).geometries(),h)),$.position.set(C,P,z),$.userData.still=!0,M.push({o:$,y:P,k:H+20}),n.add($)}),n.add(Ah(v,e)),f.length&&n.add(aa(f,e)),d.leaves.length&&n.add(...y_(d,e,l)),b&&n.add(R_(b[0]+.5-r,b[1]+1-s,new ft(e.sun).lerp(new ft(16777215),.4).multiplyScalar(l?.5:.9))),n.add(b_(e)),{root:n,terrain:c,dispose(){c.dispose(),n.traverse(C=>{!(C instanceof Vt)||C.userData.shared||(C.geometry.dispose(),C.userData.keepMaterial||C.material.dispose())})},animate(C,P){ps.value=C,c.wear.update(P);for(const z of M)z.o.position.y=z.y+Math.sin(C*.6+z.k)*.25,z.o.userData.still||(z.o.rotation.y=C*.06+z.k)}}}const Rh=45,ha=.7;class D_{constructor(t){ot(this,"ratio");ot(this,"times",[]);ot(this,"skip",0);ot(this,"clock",0);ot(this,"loweredAt",-1/0);ot(this,"from",{ratio:0,ms:0,steps:0});ot(this,"pointless",!1);this.best=t,this.ratio=t}frame(t){if(this.clock+=t,t>1e3)return!1;if(this.skip>0)return this.skip--,!1;if(this.times.push(t)<Rh)return!1;const e=this.times.sort((n,r)=>n-r)[Rh>>1];if(this.times=[],this.from.steps){const n=e<this.from.ms*.9;if(!n&&(this.from.steps>=2||this.ratio<=ha))return this.pointless=!0,this.set(this.from.ratio,0);n&&(this.from.steps=0)}return e<=24||this.pointless||this.ratio<=ha?!1:(this.from.steps||(this.from={ratio:this.ratio,ms:e,steps:0}),this.loweredAt=this.clock,this.set(Math.max(ha,this.ratio*.8),this.from.steps+1))}newBattle(){return this.pointless=!1,this.ratio===this.best||this.clock-this.loweredAt<3e5?!1:this.set(this.best,0)}set(t,e){return this.ratio=t,this.from.steps=e,this.skip=8,!0}}const ao=10721932,ts=16762460,ri=()=>Ct(8215104,0,1,.85,"wood"),ua=()=>Ct(14263880,0,1,.32,"metal"),jr=()=>Ct(5921894,0,1,.42,"metal"),L_={stone:11576462,roof:4154480,cloth:8011728,moss:5596460},Ph=new Map;function Qs(i,t){let e=Ph.get(i);return e||Ph.set(i,e=t(new ur).geometries()),ur.meshes(e,L_).map(n=>(n.userData.shared=!0,n))}let U_=null;const ql=i=>gt(i,U_??(U_=Ju(5923384,.35))),nf=8146431,ci=3270352,vn=16727423;function I_(i,t){i.add(ql($n("plinth",()=>ef(.45,2,.12,.07,ao,3))));for(let e=0;e<t;e++)i.add(gt(ae,Ct(ts,ts,.6),-.16+e*.16,.18,.4,.09,.07,.05))}function fa(i,t,e=0){const n=new fe,r=[];let s=null,o=.9;if(i==="wall"){const a=e%4;return n.add(ql($n(`wall:${a}`,()=>S_(ao,a+1)))),{root:n,turret:s,spin:r,tip:.6}}if(I_(n,t),i==="bolt"){const a=.82+t*.24;for(const[u,f]of[[-.21,-.21],[.21,-.21],[-.21,.21],[.21,.21]]){const p=gt(ae,ri(),u,.22+a/2,f,.075,a,.075);p.rotation.set(f*.3,0,-u*.3),n.add(p)}const l=Math.atan2(a*.7,.4),c=Math.hypot(a*.7,.4);for(let u=0;u<4;u++)for(const f of[-1,1]){const p=new fe;p.rotation.y=u*Math.PI/2;const g=gt(ae,ri(),0,.24+a/2,.22,c,.035,.03);g.rotation.z=l*f,p.add(g),n.add(p)}for(let u=0;u<5;u++)n.add(gt(ae,ri(),(u-2)*.128,.25+a,0,.118,.05,.64));for(const[u,f,p,g]of[[0,.31,.66,.035],[0,-.31,.66,.035],[-.32,0,.035,.62]])n.add(gt(ae,ri(),u,.31+a,f,p,.09,g));s=new fe,s.position.y=.36+a,s.add(gt(Jr(.07,.1,.14,8),jr(),0,.02,0)),s.add(gt(ae,ri(),.08,.14,0,.72,.07,.1)),s.add(gt(ae,jr(),-.16,.18,0,.12,.05,.13));const h=.33+t*.05;for(const u of[-1,1]){const f=gt(ae,t?ua():ri(),.29,.16,u*h*.48,.055,.055,h);f.rotation.y=u*.42,s.add(f);const p=gt(ae,Ct(15260864),.03,.17,u*h*.46,.4,.012,.012,!1);p.rotation.y=u*.72,s.add(p)}if(s.add(gt(ae,ri(),.2,.195,0,.5,.025,.025)),s.add(gt($r(.045,.14,5),Ct(ci,ci,1.6,.4,"smooth"),.5,.195,0).rotateZ(-Math.PI/2)),t===2)for(const u of[-.09,.09])s.add(gt(ae,ua(),.06,.18,u,.5,.05,.02));n.add(s),t&&n.add(...Qs(`pennant:${t}`,u=>{for(const[f,p]of t>1?[[-.3,-.3],[-.3,.3]]:[[-.3,-.3]])u.flag(f,.3+a,p,.5,.62);return u})),o=.55+a}else if(i==="mortar"){const a=.3+t*.035,l=.5+t*.16;n.add(...Qs(`bastion:${t}`,h=>h.drum(0,.22,0,a+.08,a+.03,l).crown(0,.22+l,0,a+.04,.075).windows(0,.22+l*.45,0,a+.05,5,.3,.1))),s=new fe,s.position.y=.27+l;const c=new fe;c.rotation.z=-.75,c.add(gt(Jr(.14+t*.025,.18+t*.02,.52+t*.08,18),jr(),0,.2,0)),c.add(gt(cr(.14+t*.025,.028,8,20),Ct(16751165,16742943,1.4),0,.46+t*.04,0).rotateX(Math.PI/2)),s.add(c);for(const h of[-.2,.2])s.add(gt(ae,ri(),0,.06,h,.3,.2,.05));c.add(gt(cr(.17+t*.022,.022,6,18),ua(),0,.08,0).rotateX(Math.PI/2)),n.add(s),o=.7+l}else if(i==="arc"){const a=1.02+t*.28;n.add(gt(Jr(.07,.2,a,8),Ct(4934232,0,1,.6),0,.24+a/2,0));for(let c=0;c<3;c++){const h=c*Math.PI*2/3,u=gt(ae,jr(),Math.cos(h)*.15,.22+a*.42,Math.sin(h)*.15,.04,a*.85,.04);u.rotation.set(-Math.sin(h)*.2,0,Math.cos(h)*.2),n.add(u)}for(let c=0;c<=t+1;c++){const h=.4+c*(a-.2)/(t+2);n.add(gt(cr(.2-c*.022,.02,8,24),Ct(13073221,0,1,.28,"metal"),0,h,0).rotateX(Math.PI/2))}const l=gt(Ii,Ct(13219583,nf,2.6,.2,"smooth"),0,.42+a,0,.14+t*.025);n.add(l),r.push(l),o=.42+a}else{const a=.92+t*.24;n.add(...Qs(`obelisk:${t}`,c=>c.drum(0,.22,0,.21,.12,a*.6))),n.add(gt(An,Ct(10482687,ci,.6,.12,"smooth"),0,.24+a*.78,0,.16+t*.025,a*.36,.16+t*.025));for(let c=0;c<3+t;c++){const h=c/(3+t)*Math.PI*2,u=gt(An,Ct(10482687,ci,.4,.12,"smooth"),Math.cos(h)*.27,.36,Math.sin(h)*.27,.07,.17,.07);u.rotation.set(Math.sin(h)*.4,0,-Math.cos(h)*.4),n.add(u)}const l=gt(cr(.3,.02,4,18),Ct(ci,ci,1.8,.4,"smooth"),0,.3+a,0);l.rotation.x=Math.PI/2,n.add(l),r.push(l),o=.3+a}return{root:n,turret:s,spin:r,tip:o}}const Dh=()=>Ct(16777215,vn,3);function rr(i,t,e,n,r){i.add(gt(ae,Dh(),t,e,-n,r*.6,r,r,!1)),i.add(gt(ae,Dh(),t,e,n,r*.6,r,r,!1))}function Lh(i){const t=new fe,e=new fe,n=[];t.add(e);let r=.75;if(i==="drifter"){e.add(gt(Di,Ct(4928870,2756421),0,.33,0,.23)),e.add(gt(Ii,Ct(7162511),-.06,.55,0,.14)),rr(e,.19,.38,.08,.06);for(const s of[-.22,.22]){const o=gt(Di,Ct(3482957),.04,.22,s,.09);e.add(o),n.push(o)}}else if(i==="skitter"){e.add(gt(An,Ct(11022943,4000288),0,.2,0,.27,.13,.15)),e.add(gt($r(.07,.24,4),Ct(16743080,vn,.6),-.14,.34,0).rotateZ(.7)),rr(e,.2,.22,.05,.045);for(const[s,o]of[[.1,-.16],[-.12,-.16],[.1,.16],[-.12,.16]]){const a=gt(ae,Ct(5904949),s,.1,o,.05,.2,.05);e.add(a),n.push(a)}r=.6}else if(i==="bulwark"){e.add(gt(ae,Ct(5591150),0,.42,0,.42,.48,.5)),e.add(gt(ae,Ct(3814994),.02,.76,0,.28,.22,.28)),e.add(gt(ae,Ct(9077672,0,1,.45),.29,.42,0,.08,.56,.6)),e.add(gt(An,Ct(vn,vn,1.3),.35,.44,0,.03,.14,.12,!1)),rr(e,.17,.78,.07,.05);for(const s of[-.33,.33])e.add(gt(Di,Ct(7038344),-.02,.62,s,.15));for(const s of[-.15,.15]){const o=gt(ae,Ct(2959682),0,.12,s,.18,.24,.16);e.add(o),n.push(o)}r=1.05}else if(i==="splitter"||i==="mote"){const s=i==="mote"?.5:1;e.add(gt(Ii,Ct(16746178,10231659,.9,.3),0,.36*s,0,.27*s));for(let o=0;o<(i==="mote"?0:3);o++){const a=gt(An,Ct(16761312,14040466,1.2),0,.4,0,.09);e.add(a),n.push(a)}rr(e,.23*s,.4*s,.07*s,.05*s),r=i==="mote"?.45:.85}else if(i==="gale"){const s=new fe;s.position.y=.95,s.add(gt(An,Ct(3956648,1057871),0,0,0,.3,.09,.13));for(const o of[-1,1]){const a=new fe,l=$n(`wing:${o}`,()=>{const h=new de;return h.setAttribute("position",new Xt([.18,0,0,-.2,0,0,-.14,0,.55*o],3)),h.computeVertexNormals(),h}),c=Ct(7314408,1916032,1.01);c.side=we,a.add(gt(l,c)),a.position.z=.08*o,a.userData.side=o,s.add(a),n.push(a)}s.add(gt(ae,Ct(2967421),-.36,0,0,.3,.03,.03)),rr(s,.24,.04,.05,.045),e.add(s),r=1.35}else if(i==="mender"){e.add(gt($r(.27,.62,7),Ct(3107669,863008),0,.31,0)),e.add(gt(Ii,Ct(1918006),0,.64,0,.14)),rr(e,.12,.64,.05,.04);const s=gt(cr(.22,.028,4,16),Ct(8257456,4063114,2.2),0,.9,0);s.rotation.x=Math.PI/2,e.add(s),n.push(s),r=1.05}else{e.add(gt(Di,Ct(2760522,1706035),0,.95,0,.52)),e.add(gt(Ii,Ct(16751300,vn,2.4),.38,.98,0,.2));for(let s=0;s<6;s++){const o=gt(Di,Ct(s%2?4864632:3549788),0,.9,0,.13+s%3*.04);e.add(o),n.push(o)}e.add(gt($r(.3,.5,6),Ct(1840180),0,.28,0).rotateX(Math.PI));for(const s of[-.24,.24])e.add(gt($r(.09,.4,5),Ct(vn,vn,.8),-.05,1.48,s).rotateX(s>0?.35:-.35));r=1.95}return{root:t,body:e,limbs:n,height:r}}function N_(i,t,e,n){const r=e*8+n;if(i==="drifter")t.body.position.y=Math.abs(Math.sin(r*.6))*.07,t.limbs.forEach((s,o)=>{s.position.x=.04+Math.sin(r*.6+o*Math.PI)*.1});else if(i==="skitter"||i==="bulwark"){const s=i==="skitter"?2:.6;t.limbs.forEach((o,a)=>{o.rotation.z=Math.sin(r*s+a%2*Math.PI)*.5}),i==="bulwark"&&(t.body.rotation.x=Math.sin(r*.6)*.04)}else i==="splitter"||i==="mote"?(t.body.position.y=Math.sin(r*.7)*.06+.04,t.limbs.forEach((s,o)=>{const a=e*2.4+o*2.1+n;s.position.set(Math.cos(a)*.36,.42+Math.sin(a*1.7)*.1,Math.sin(a)*.36)})):i==="gale"?(t.body.position.y=Math.sin(r*.35)*.12,t.limbs.forEach(s=>{s.rotation.x=-s.userData.side*Math.sin(r*.9)*.6})):i==="mender"?(t.body.position.y=Math.sin(r*.4)*.05,t.limbs[0].position.y=.9+Math.sin(e*4+n)*.06):(t.body.position.y=Math.sin(e*2+n)*.08,t.limbs.forEach((s,o)=>{const a=e*1.5+o*Math.PI/3;s.position.set(Math.cos(a)*.82,.9+Math.sin(a*2+o)*.25,Math.sin(a)*.82),s.rotation.set(a,a*1.3,0)}))}function Uh(){const i=new fe;i.add(ql($n("beacon",()=>ef(.86,4,.13,.13,ao,21)))),i.add(...Qs("beacon",p_));for(let n=0;n<4;n++){const r=n*Math.PI/2+Math.PI/4;i.add(gt(Jr(.05,.075,.7,10),Ct(ao),Math.cos(r)*.6,.6,Math.sin(r)*.6)),i.add(gt(Jr(.1,.05,.08,10),jr(),Math.cos(r)*.6,.98,Math.sin(r)*.6)),i.add(gt(Ii,Ct(ts,16747050,4,.5,"smooth"),Math.cos(r)*.6,1.07,Math.sin(r)*.6,.07,.1,.07))}const t=gt(An,Ct(13615359,nf,1.05,.06,"smooth"),0,li,0,.34,.6,.34);i.add(t);const e=[.62,.8].map((n,r)=>{const s=gt(cr(n,.018,8,64),Ct(r?ci:ts,r?ci:ts,1.3,.3,"smooth"),0,li,0);return i.add(s),s});return{root:i,crystal:t,rings:e}}function F_(){const i=new fe,t=Ct(3485754,0,1,.75);for(const n of[-1,1]){for(let r=0;r<7;r++){const s=r/6,o=.27*(1-s*.72),a=gt(Di,t,0,.12+s*2,n*(.62+Math.sin(s*2.6)*.16-s*s*.42),o,o*1.55,o*.95);a.rotation.set(-n*s*.55,r*1.3,0),i.add(a),r%2&&i.add(gt(An,Ct(vn,vn,2.4,.3,"smooth"),.12-s*.05,.14+s*2,n*(.56+Math.sin(s*2.6)*.16-s*s*.42),.035,.11*(1.2-s*.5),.035,!1))}for(let r=0;r<3;r++)i.add(gt(Di,t,.25-r*.24,.04,n*(.72+r%2*.14),.13-r*.02))}i.add(gt(An,Ct(vn,vn,3,.2,"smooth"),0,2.3,0,.09,.2,.09,!1));const e=new Vt($n("veil",()=>new us(1,40).scale(.55,.95,1).rotateY(Math.PI/2)),B_());return e.position.y=1.02,e.userData.shared=!0,i.add(e),{root:i,rings:[]}}let O_=null;const B_=()=>O_??(O_=new xe({uniforms:{grain:Lr,clock:ps},transparent:!0,depthWrite:!1,side:we,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vUv; uniform sampler2D grain; uniform float clock;
    void main() {
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p), a = atan(p.y, p.x) / 6.2832;
      float swirl = texture2D(grain, vec2(a * 2.0 + r * 0.9 - clock * 0.13, r * 0.55 - clock * 0.22)).r;
      float fine = texture2D(grain, vec2(a * 4.0 - r * 1.4 + clock * 0.21, r * 0.9 - clock * 0.4)).g;
      float body = smoothstep(1.0, 0.72, r + (swirl - 0.5) * 0.35);
      float hot = smoothstep(0.42, 0.75, swirl * 0.65 + fine * 0.45) + smoothstep(0.55, 0.0, r) * 0.5 + smoothstep(0.62, 0.9, r) * 0.7;
      vec3 c = mix(vec3(0.16, 0.0, 0.1), vec3(3.4, 0.35, 1.1), hot);
      gl_FragColor = vec4(c, body * 0.94);
    }`})),sr=2600,or=220,Vr=260,Vs=[],Ih=()=>new Qe({vertexColors:!0,blending:vr,transparent:!0,side:we,depthWrite:!1}),Nh=()=>$n("fx-ring",()=>{const i=new So(.62,1,48,6),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const r=Math.max(0,(Math.hypot(t.getX(n),t.getY(n))-.62)/.38);e.fill(r>.9?0:r**2.6*1.5,n*3,n*3+3)}return i.setAttribute("color",new ye(e,3)),i}),da=new Rn(1,1,1),Fh=new Qe({color:16777215,transparent:!0}),Oh=new Map;function Bh(i){let t=Oh.get(i);return t||Oh.set(i,t=new Qe({color:i,transparent:!0,opacity:.55,blending:vr,depthWrite:!1})),t}class zh{constructor(){ot(this,"root",new fe);ot(this,"parts",[]);ot(this,"head",0);ot(this,"pos",new Float32Array(sr*3));ot(this,"col",new Float32Array(sr*3));ot(this,"size",new Float32Array(sr));ot(this,"geo",new de);ot(this,"uniforms",{scale:{value:60}});ot(this,"transient",[]);ot(this,"color",new ft);ot(this,"puffs",Array.from({length:or},()=>({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:0})));ot(this,"puffHead",0);ot(this,"puffPos",new Float32Array(or*3));ot(this,"puffLook",new Float32Array(or*2));ot(this,"puffCol",new Float32Array(or*3));ot(this,"puffGeo",new de);ot(this,"chunks",Array.from({length:Vr},()=>({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:0,rx:0,ry:0,spin:0})));ot(this,"chunkHead",0);ot(this,"rubble",new zl(new Mo(1,0),new cn({roughness:.75,flatShading:!0}),Vr));ot(this,"m",new qt);ot(this,"q",new Ye);ot(this,"e",new Fe);ot(this,"v",new R);ot(this,"s",new R);for(let n=0;n<sr;n++)this.parts.push({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:0,gravity:0});this.geo.setAttribute("position",new ye(this.pos,3)),this.geo.setAttribute("color",new ye(this.col,3)),this.geo.setAttribute("size",new ye(this.size,1));const t=new ia(this.geo,new xe({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:vr,vertexShader:`
        attribute float size; attribute vec3 color; uniform float scale; varying vec3 vC;
        void main() {
          vC = color;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * scale;
        }`,fragmentShader:`
        varying vec3 vC;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          gl_FragColor = vec4(vC * 1.6, smoothstep(0.5, 0.05, d));
        }`}));t.frustumCulled=!1,t.renderOrder=6,this.root.add(t),this.puffGeo.setAttribute("position",new ye(this.puffPos,3)),this.puffGeo.setAttribute("look",new ye(this.puffLook,2)),this.puffGeo.setAttribute("color",new ye(this.puffCol,3));const e=new ia(this.puffGeo,new xe({uniforms:{...this.uniforms,grain:Lr},transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec2 look; attribute vec3 color; uniform float scale; varying vec4 vC; varying float vSeed;
        void main() {
          vC = vec4(color, look.y); vSeed = position.x + position.z;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = look.x * scale;
        }`,fragmentShader:`
        varying vec4 vC; varying float vSeed; uniform sampler2D grain;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float n = texture2D(grain, gl_PointCoord * 0.35 + vSeed * 0.02).r;
          float a = smoothstep(0.5, 0.12, length(p) + (n - 0.5) * 0.45);
          gl_FragColor = vec4(vC.rgb * (0.75 + 0.6 * (0.5 - gl_PointCoord.y) + (n - 0.5) * 0.5), a * vC.a);
        }`}));e.frustumCulled=!1,e.renderOrder=5,this.rubble.frustumCulled=!1,this.rubble.castShadow=!0,this.m.makeScale(0,0,0);for(let n=0;n<Vr;n++)this.rubble.setMatrixAt(n,this.m),this.rubble.setColorAt(n,this.color);this.root.add(e,this.rubble)}dispose(){this.rubble.dispose();for(const t of this.transient)t.grow&&Vs.push(t.o.material);this.root.traverse(t=>{!t.userData.shared&&(t instanceof Vt||t instanceof ia)&&(t.geometry.dispose(),t.material.dispose())})}samples(){const t=Ih();return Vs.push(t),[new Vt(Nh(),t),new Vt(da,Bh(10782719)),new Vt(da,Fh)]}setScale(t){this.uniforms.scale.value=t}burst(t,e,n,r){const s=r.count??10;this.color.setHex(r.color);for(let o=0;o<s;o++){const a=this.head;this.head=(this.head+1)%sr;const l=this.parts[a],c=Math.random()*Math.PI*2,h=(r.speed??1.5)*(.35+Math.random()*.65),u=r.spread??.1;l.x=t+(Math.random()-.5)*u,l.y=e+(Math.random()-.5)*u,l.z=n+(Math.random()-.5)*u,l.vx=Math.cos(c)*h,l.vz=Math.sin(c)*h,l.vy=(r.up??1)*(.3+Math.random()*.7),l.max=l.life=(r.life??.6)*(.6+Math.random()*.4),l.size=(r.size??.14)*(.6+Math.random()*.6),l.gravity=r.gravity??3,this.col.set([this.color.r,this.color.g,this.color.b],a*3)}}smoke(t,e,n,r){this.color.setHex(r.color);for(let s=0;s<r.count;s++){const o=this.puffHead;this.puffHead=(this.puffHead+1)%or;const a=this.puffs[o],l=(s+Math.random())/r.count*Math.PI*2,c=(r.out??1)*(.6+Math.random()*.5);Object.assign(a,{x:t+Math.cos(l)*.12,y:e,z:n+Math.sin(l)*.12,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:(r.up??.4)*(.5+Math.random()),size:r.size*(.7+Math.random()*.6)}),a.life=a.max=r.life*(.7+Math.random()*.5);const h=.8+Math.random()*.35;this.puffCol.set([this.color.r*h,this.color.g*h,this.color.b*h],o*3)}}shatter(t,e,n,r){for(let s=0;s<r.count;s++){const o=this.chunkHead;this.chunkHead=(this.chunkHead+1)%Vr;const a=Math.random()*Math.PI*2,l=r.speed*(.3+Math.random()*.8),c=this.chunks[o];Object.assign(c,{x:t+Math.cos(a)*.08,y:e+(Math.random()-.5)*.2,z:n+Math.sin(a)*.08,vx:Math.cos(a)*l,vz:Math.sin(a)*l,vy:r.speed*(.8+Math.random()*1.3),size:r.size*(.45+Math.random()*.75),rx:Math.random()*6,ry:Math.random()*6,spin:(Math.random()-.5)*26}),c.life=c.max=1.1+Math.random()*.7,this.rubble.setColorAt(o,this.color.setHex(r.color).multiplyScalar(.7+Math.random()*.8))}this.rubble.instanceColor.needsUpdate=!0}ring(t,e,n,r,s,o=.35,a=.7){const l=Vs.pop()??Ih();l.color.setHex(s),l.opacity=a;const c=new Vt(Nh(),l);c.rotation.x=-Math.PI/2,c.position.set(t,e,n),c.scale.setScalar(r*.45),c.userData={opacity:a,radius:r,shared:!0},this.root.add(c),this.transient.push({o:c,life:o,max:o,grow:1})}lightning(t,e){const n=new fe,r=Bh(e);for(let s=0;s<t.length-1;s++){const o=t[s],a=t[s+1];let l=o;const c=6;for(let h=1;h<=c;h++){const u=o.clone().lerp(a,h/c);h<c&&u.add(new R((Math.random()-.5)*.34,(Math.random()-.5)*.34,(Math.random()-.5)*.34));const f=l.distanceTo(u);for(const[p,g]of[[r,.11],[Fh,.034]]){const v=new Vt(da,p);v.userData.shared=!0,v.position.copy(l).lerp(u,.5),v.lookAt(u),v.scale.set(g,g,f),n.add(v)}l=u}this.burst(a.x,a.y,a.z,{count:6,color:e,speed:1.4,life:.3,size:.12})}this.root.add(n),this.transient.push({o:n,life:.16,max:.16,grow:0})}update(t){for(let n=0;n<sr;n++){const r=this.parts[n];if(r.life<=0){this.size[n]=0;continue}r.life-=t,r.vy-=r.gravity*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,this.pos[n*3]=r.x,this.pos[n*3+1]=r.y,this.pos[n*3+2]=r.z,this.size[n]=r.size*Math.max(0,r.life/r.max)}for(let n=0;n<or;n++){const r=this.puffs[n];if(r.life<=0){this.puffLook[n*2]=0;continue}r.life-=t;const s=Math.exp(-t*3.2);r.vx*=s,r.vz*=s,r.vy*=Math.exp(-t*1.2),r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t;const o=1-Math.max(0,r.life)/r.max;this.puffPos.set([r.x,r.y,r.z],n*3),this.puffLook[n*2]=r.size*(.5+Math.sqrt(o)*1.1),this.puffLook[n*2+1]=.6*Math.min(1,o*12)*(1-o)**1.4}for(const n of["position","color","look"])this.puffGeo.getAttribute(n).needsUpdate=!0;let e=!1;for(let n=0;n<Vr;n++){const r=this.chunks[n];if(r.life<=0)continue;e=!0,r.life-=t,r.vy-=11*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t;const s=r.size*.55;r.y<s&&r.vy<0&&(r.y=s,r.vy=r.vy<-.9?-r.vy*.42:0,r.vx*=.6,r.vz*=.6,r.spin*=.5),r.rx+=r.spin*t,r.ry+=r.spin*.7*t;const o=r.size*Math.min(1,Math.max(0,r.life)*4);this.m.compose(this.v.set(r.x,r.y,r.z),this.q.setFromEuler(this.e.set(r.rx,r.ry,0)),this.s.set(o,o*.8,o*1.15)),this.rubble.setMatrixAt(n,this.m)}e&&(this.rubble.instanceMatrix.needsUpdate=!0);for(const n of["position","color","size"])this.geo.getAttribute(n).needsUpdate=!0;this.transient=this.transient.filter(n=>{if(n.life-=t,n.life<=0)return this.root.remove(n.o),n.grow&&Vs.push(n.o.material),!1;const r=n.life/n.max;if(n.grow){n.o.scale.setScalar((.45+(1-r)*.6)*n.o.userData.radius);const s=n.o.material;s.opacity=n.o.userData.opacity*r}return!0})}}const Ei=1.25,z_=1.3,kh=.46,pa=.76;class k_ extends ds{constructor(e,n){super();ot(this,"smooth",new qe(1,1,{type:Sn,samples:4}));ot(this,"copy",new Wl(new xe({uniforms:{from:{value:this.smooth.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv; uniform sampler2D from; void main() { vec4 c = texture2D(from, vUv); // one bad pixel would spread through the glow and black out the screen
 gl_FragColor = dot(c.rgb, vec3(1.0)) < 1e4 ? c : vec4(0.0, 0.0, 0.0, 1.0); }`})));this.scene=e,this.camera=n,this.needsSwap=!1}setSize(e,n){this.smooth.setSize(e,n)}render(e,n,r){e.setRenderTarget(this.smooth),e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(r),this.copy.render(e)}}const H_={uniforms:{tDiffuse:{value:null},texel:{value:new Pt},seed:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 texel; uniform float seed; varying vec2 vUv;
    void main() {
      float blur = smoothstep(0.24, 0.52, abs(vUv.y - 0.5)) * 2.4;
      vec3 c = vec3(0.0);
      float total = 0.0;
      if (blur < 0.05) { c = texture2D(tDiffuse, vUv).rgb; total = 1.0; }
      else for (int i = -3; i <= 3; i++) {
        for (int j = -1; j <= 1; j++) {
          float w = 1.0 - abs(float(i)) * 0.2 - abs(float(j)) * 0.25;
          c += texture2D(tDiffuse, vUv + vec2(float(j), float(i)) * texel * blur).rgb * w;
          total += w;
        }
      }
      gl_FragColor = vec4(c / total, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      c = gl_FragColor.rgb;
      float light = dot(c, vec3(0.3, 0.59, 0.11));
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.42);
      c *= mix(vec3(0.93, 0.98, 1.09), vec3(1.05, 1.0, 0.93), smoothstep(0.1, 0.75, light));
      float vignette = smoothstep(1.0, 0.3, length((vUv - 0.5) * vec2(1.05, 0.95)));
      c *= mix(0.5, 1.0, vignette);
      c += (fract(sin(dot(gl_FragCoord.xy + seed, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.022;
      gl_FragColor = vec4(c, 1.0);
    }`},Hh=new Map;function Gh(i){let t=Hh.get(i);return t||(t=i.clone(),t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey,t.transparent=!0,t.opacity=.55,Hh.set(i,t)),t}const G_={drifter:5914492,skitter:11022943,bulwark:7038344,splitter:16746178,mote:16746178,gale:6261464,mender:3107669,tempest:4864632},Vh=matchMedia("(prefers-reduced-motion: reduce)");class V_{constructor(t){ot(this,"renderer");ot(this,"scene",new Xu);ot(this,"camera",new hs(-10,10,6,-6,.1,200));ot(this,"composer");ot(this,"bloom");ot(this,"tilt");ot(this,"sun",new Xv(16777215,2));ot(this,"hemi",new Gv(16777215,2236962,1));ot(this,"lamps",[]);ot(this,"game");ot(this,"island",null);ot(this,"world",new fe);ot(this,"fx",new zh);ot(this,"towers",new Map);ot(this,"enemies",new Map);ot(this,"shots",new Map);ot(this,"beacon",Uh());ot(this,"rifts",[]);ot(this,"routeMesh");ot(this,"previewMesh");ot(this,"road",[]);ot(this,"preview",[]);ot(this,"ghost",null);ot(this,"ghostKey","");ot(this,"cursor");ot(this,"range");ot(this,"layoutKey","");ot(this,"t",0);ot(this,"shake",0);ot(this,"punch",0);ot(this,"flash",new uh(16752720,0,6,1.5));ot(this,"pacer",new D_(Math.min(devicePixelRatio,1.6)));ot(this,"lastFrame",0);ot(this,"warm",!1);ot(this,"unseen",[]);ot(this,"aiming",0);ot(this,"camHome",new R);ot(this,"cellPixels",40);ot(this,"insets",{top:90,bottom:110,left:0});ot(this,"barBg",new Qe({color:1314858,depthTest:!1,transparent:!0,opacity:.85}));ot(this,"barFg",new Qe({color:16727423,depthTest:!1,transparent:!0,toneMapped:!1}));ot(this,"barBoss",new Qe({color:16762460,depthTest:!1,transparent:!0,toneMapped:!1}));ot(this,"barGeo",new hn(1,1));this.canvas=t,this.renderer=new Bv({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.pacer.ratio),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mu,this.renderer.toneMapping=vu,this.renderer.toneMappingExposure=1.05,r_(this.renderer),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-13,right:13.5,top:13,bottom:-11,near:1,far:48}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=3,this.scene.add(this.sun,this.hemi),this.scene.add(this.flash);for(let o=0;o<8;o++){const a=new uh(16777215,0,4.5,1.6);this.lamps.push(a),this.scene.add(a)}const e=new de;e.setAttribute("position",new Xt([.17,0,0,-.08,0,-.14,-.02,0,0,.17,0,0,-.02,0,0,-.08,0,.14],3));const n=(o,a)=>{const l=new zl(e,new Qe({color:o,transparent:!0,opacity:a,side:we,depthWrite:!1,toneMapped:!1}),500);return l.frustumCulled=!1,l.count=0,l};this.routeMesh=n(16735381,.8),this.previewMesh=n(16773808,.95),this.cursor=new Vt(new hn(.94,.94),new Qe({color:3270352,transparent:!0,opacity:.4,depthWrite:!1})),this.cursor.rotation.x=-Math.PI/2,this.cursor.visible=!1,this.range=new fe;const r=new Vt(new us(1,64),new Qe({color:10451967,transparent:!0,opacity:.14,depthWrite:!1})),s=new Vt(new So(.975,1,64),new Qe({color:14273791,transparent:!0,opacity:.85,depthWrite:!1}));r.rotation.x=s.rotation.x=-Math.PI/2,this.range.add(r,s),this.range.visible=!1,this.composer=new Jv(this.renderer,new qe(1,1,{type:Sn,depthBuffer:!1})),this.composer.addPass(new k_(this.scene,this.camera)),this.bloom=new br(new Pt(1,1),.55,.55,.86),this.composer.addPass(this.bloom),this.tilt=new ju(H_),this.composer.addPass(this.tilt)}load(t){var n;this.game=t,this.scene.remove(this.world),(n=this.island)==null||n.dispose(),this.aiming=0,this.fx.dispose(),this.dropGhost(),this.world=new fe,this.towers.clear(),this.enemies.clear(),this.shots.clear(),this.fx=new zh,this.layoutKey="",this.ghostKey="",this.preview=[];const e=ul[t.island.biome];this.scene.background=new ft(e.cloudShade),this.scene.environment=E_(this.renderer,e),this.scene.environmentIntensity=.35,this.sun.color.setHex(e.sun),this.sun.position.set(...e.sunFrom),this.sun.intensity=e.sunPower,this.hemi.color.setHex(e.hemiSky),this.hemi.groundColor.setHex(e.hemiGround),this.hemi.intensity=e.hemiPower,this.island=P_(t,this.renderer),this.beacon=Uh(),this.beacon.root.position.copy(this.cellPos(t.core)),this.beacon.root.scale.setScalar(1.05),this.rifts=t.spawns.map(r=>{const s=F_();return s.root.position.copy(this.cellPos(r)),this.world.add(s.root),s}),this.world.add(this.island.root,this.beacon.root,this.fx.root,this.routeMesh,this.previewMesh,this.cursor,this.range),this.scene.add(this.world),this.lamps.forEach(r=>{r.intensity=0}),this.pacer.newBattle()?this.applyRatio():this.resize(),this.warmUp()}setInsets(t,e,n=0){this.insets={top:t,bottom:e,left:n},this.resize()}resize(){const t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;this.renderer.setSize(t,e,!1),this.composer.setSize(t,e);const n=this.renderer.getPixelRatio();if(this.tilt.uniforms.texel.value.set(1/(t*n),1/(e*n)),!this.game)return;const r=new R(Math.sin(kh)*Math.cos(pa),Math.sin(pa),Math.cos(kh)*Math.cos(pa));this.camera.position.copy(r).multiplyScalar(40),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld();const s=this.camera.matrixWorldInverse;let o=1/0,a=-1/0,l=1/0,c=-1/0;const h=this.game;for(let d=0;d<h.h;d++)for(let S=0;S<h.w;S++)if(h.tiles[d*h.w+S])for(const[b,M,U]of[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1.1],[1,1,-1.6]]){const T=new R(S+b-h.w/2,U,d+M-h.h/2).applyMatrix4(s);o=Math.min(o,T.x),a=Math.max(a,T.x),l=Math.min(l,T.y),c=Math.max(c,T.y)}const u=h.core%h.w+.5-h.w/2+ke.x,f=Math.floor(h.core/h.w)+.5-h.h/2+ke.z;for(const[d,S,b]of[[-1.95,0,0],[ke.r,0,0],[0,ke.r,-.6],[0,0,ke.h]]){const M=new R(u+d,b,f+S).applyMatrix4(s);o=Math.min(o,M.x),a=Math.max(a,M.x),l=Math.min(l,M.y),c=Math.max(c,M.y)}const p=Math.max(200,e-this.insets.top-this.insets.bottom),g=Math.max((a-o)/((t-this.insets.left)*.95),(c-l)/p),v=(o+a)/2-this.insets.left/2*g,m=(l+c)/2+(this.insets.top-this.insets.bottom)/2*g;Object.assign(this.camera,{left:v-t/2*g,right:v+t/2*g,top:m+e/2*g,bottom:m-e/2*g}),this.camera.updateProjectionMatrix(),this.camHome.copy(this.camera.position),this.cellPixels=1/g,this.fx.setScale(n/g),this.bloom.setSize(t*.5,e*.5)}cellPos(t){return new R(t%this.game.w+.5-this.game.w/2,0,Math.floor(t/this.game.w)+.5-this.game.h/2)}at(t,e,n=0){return new R(t-this.game.w/2,n,e-this.game.h/2)}project(t,e,n){const r=this.at(t,e,n).project(this.camera);return{x:(r.x+1)/2*this.canvas.clientWidth,y:(1-r.y)/2*this.canvas.clientHeight}}pick(t,e){const n=this.canvas.getBoundingClientRect(),r=new Pt((t-n.left)/n.width*2-1,-(e-n.top)/n.height*2+1),s=new Yv;s.setFromCamera(r,this.camera);const o=new gi,a=new R;let l=null,c=1/0;for(const p of this.game.towers){const g=this.towers.get(p.id),v=p.kind==="wall"?.48:.42,m=p.kind==="wall"?.75:((g==null?void 0:g.tip)??1)*Ei+.15,d=this.at(p.c+.5,p.r+.5);if(o.min.set(d.x-v,0,d.z-v),o.max.set(d.x+v,m,d.z+v),!s.ray.intersectBox(o,a))continue;const S=a.distanceTo(s.ray.origin);S<c&&(c=S,l={c:p.c,r:p.r})}if(l)return l;const h=new R;if(!s.ray.intersectPlane(new ai(new R(0,1,0),0),h))return null;const u=Math.floor(h.x+this.game.w/2),f=Math.floor(h.z+this.game.h/2);return u>=0&&f>=0&&u<this.game.w&&f<this.game.h?{c:u,r:f}:null}hover(t,e){const n=this.game,r=t&&e?`${e}:${t.c},${t.r}:${this.layoutKey}`:"",s=t&&e&&!n.at[t.r*n.w+t.c]&&n.tiles[t.r*n.w+t.c]===1;this.cursor.visible=!!(t&&n.tiles[t.r*n.w+t.c]===1),this.aiming=t&&e?1:0,t&&this.cursor.position.copy(this.at(t.c+.5,t.r+.5,.02));const o=s?mo(n,e,t.c,t.r,!0):null,a=e?n.gold>=be[e].cost[0]:!0;if(this.cursor.material.color.setHex(o||!a?16727386:3270352),r===this.ghostKey||(this.ghostKey=r,this.dropGhost(),this.preview=[],!s))return;const l=fa(e,0,t.c+t.r*3);l.root.traverse(c=>{c instanceof Vt&&(c.material=Gh(c.material),c.castShadow=!1)}),l.root.position.copy(this.at(t.c+.5,t.r+.5)),e!=="wall"&&l.root.scale.setScalar(Ei),this.ghost=l.root,this.world.add(this.ghost),o||(this.preview=n.spawns.map(c=>this.path(gr(n,c,{kind:e,...t}))))}dropGhost(){this.ghost&&this.world.remove(this.ghost),this.ghost=null}warmUp(){if(this.warm)return;this.warm=!0;const t=new fe;for(const n of Object.keys(be))for(let r=0;r<3;r++){const{root:s}=fa(n,r);if(t.add(s),r)continue;const o=s.clone();o.traverse(a=>{a instanceof Vt&&(a.material=Gh(a.material))}),t.add(o)}for(const n of Object.keys(ge))t.add(Lh(n).root);t.add(...this.fx.samples());const e=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.composer.renderTarget1),this.renderer.compileAsync(t,this.camera,this.scene).then(()=>{this.unseen=[...t.children]},()=>{}),this.renderer.setRenderTarget(e)}get memory(){return{...this.renderer.info.memory}}showRange(t,e,n){this.range.visible=n>0,this.range.position.copy(this.at(t,e,.035)),this.range.scale.setScalar(n||1)}hideRange(){this.range.visible=!1}path(t){return t.map(e=>this.cellPos(e).setY(.05))}drawChevrons(t,e){const n=new qt,r=new Ye,s=new R(1,1,1),o=new R(0,1,0);let a=0;const l=.55;for(const c of e){let h=this.t*.9%l;for(let u=0;u<c.length-1&&a<500;u++){const f=c[u],p=c[u+1],g=f.distanceTo(p);for(r.setFromAxisAngle(o,-Math.atan2(p.z-f.z,p.x-f.x));h<g&&a<500;h+=l)n.compose(f.clone().lerp(p,h/g),r,s),t.setMatrixAt(a++,n);h-=g}}t.count=a,t.instanceMatrix.needsUpdate=!0}handle(t){const e=this.game;for(const n of t)if(n.type==="upgrade"){const r=this.at(n.tower.c+.5,n.tower.r+.5);this.fx.burst(r.x,.3,r.z,{count:46,color:16765286,speed:.9,up:4.2,life:1,gravity:1.2,size:.15}),this.fx.ring(r.x,.08,r.z,1,16765286,.5,.9),this.light(r.x,1.4,r.z,16762976,16),nr(r.x,r.z,.55)}else if(n.type==="sell"){const r=this.at(n.tower.c+.5,n.tower.r+.5);this.fx.burst(r.x,.3,r.z,{count:20,color:16762460,speed:1.2,up:2.4,life:.8})}else if(n.type==="shot"){const r=this.towers.get(n.tower.id);if(r&&(r.recoil=1,n.tower.kind==="mortar")){const s=r.root.position,o=r.tip*Ei;this.fx.burst(s.x,o,s.z,{count:14,color:16752704,speed:1.6,life:.3}),this.fx.smoke(s.x,o,s.z,{count:4,color:12103850,size:.5,life:.9,out:.5,up:.7}),this.light(s.x,o,s.z,16752720,12)}}else if(n.type==="arc"){const r=this.towers.get(n.tower.id),s=this.at(n.tower.c+.5,n.tower.r+.5,((r==null?void 0:r.tip)??1)*Ei);this.fx.lightning([s,...n.points.map(o=>this.at(o.x,o.y,o.flies?.95:.4))],10782719)}else if(n.type==="pulse"){const r=be.frost.levels[n.tower.level],s=this.at(n.tower.c+.5,n.tower.r+.5);this.fx.ring(s.x,.09,s.z,r.range,8386303,.55,.45),this.fx.burst(s.x,.5,s.z,{count:8,color:10484479,speed:r.range*1.2,up:.2,life:.7,gravity:.2,size:.1})}else if(n.type==="explode"){const r=this.at(n.x,n.y);this.fx.burst(r.x,.2,r.z,{count:44,color:16747050,speed:3.4,up:3.4,life:.6,size:.2}),this.fx.burst(r.x,.25,r.z,{count:1,color:16773312,speed:0,up:0,life:.16,size:2.2,gravity:0,spread:0}),this.fx.smoke(r.x,.25,r.z,{count:9,color:7299674,size:.85,life:1.3,out:1.7,up:.9}),this.fx.shatter(r.x,.15,r.z,{count:9,color:6967352,size:.055,speed:2.4}),this.fx.ring(r.x,.08,r.z,n.radius*1.15,16760952,.4),this.light(r.x,.9,r.z,16748608,34),nr(r.x,r.z,1.1),this.shake=Math.max(this.shake,.09)}else if(n.type==="hit"){const r=this.at(n.x,n.y);this.fx.burst(r.x,n.flies?.95:.4,r.z,{count:5,color:9437168,speed:1.2,life:.25,size:.1})}else if(n.type==="death"){const r=this.at(n.enemy.x,n.enemy.y),s=!!ge[n.enemy.kind].boss,o=n.enemy.kind==="mote"||n.enemy.kind==="skitter",a=ge[n.enemy.kind].flies?1.2:.4;this.fx.shatter(r.x,a,r.z,{count:s?60:o?6:11,color:G_[n.enemy.kind],size:s?.17:o?.055:.085,speed:s?4.2:2}),this.fx.burst(r.x,a,r.z,{count:1,color:16756952,speed:0,up:0,life:.13,size:s?5:1.15,gravity:0,spread:0}),this.fx.burst(r.x,a,r.z,{count:s?160:16,color:16731540,speed:s?5:2.2,up:s?5:2,life:s?1.4:.55,size:s?.26:.15}),this.fx.smoke(r.x,a,r.z,{count:s?26:3,color:4863328,size:s?1.7:.5,life:s?2:.7,out:s?2.6:.6}),nr(r.x,r.z,s?2.4:.35),s&&(this.fx.ring(r.x,.1,r.z,4,16756944,.9,.9),this.light(r.x,1.5,r.z,16738992,90),this.shake=.4,this.punch=1)}else if(n.type==="spawn"){const r=this.at(n.enemy.x,n.enemy.y);this.fx.burst(r.x,.6,r.z,{count:8,color:16727423,speed:1,up:.8,life:.5})}else if(n.type==="leak"){const r=this.cellPos(e.core);this.fx.burst(r.x,li,r.z,{count:50,color:16723285,speed:3,up:2,life:.8,size:.2}),this.fx.ring(r.x,.5,r.z,1.8,16723285,.5,.9),this.light(r.x,2,r.z,16723285,40),nr(r.x,r.z,1),this.shake=Math.max(this.shake,.2)}else if(n.type==="waveEnd"){const r=this.cellPos(e.core);nr(r.x,r.z,1.9),this.fx.ring(r.x,.12,r.z,5,10483199,.9,.5),this.fx.burst(r.x,li,r.z,{count:60,color:10483199,speed:3,up:2.5,life:1.2,size:.16,gravity:1}),this.light(r.x,li,r.z,9431295,40)}else if(n.type==="won"){const r=this.cellPos(e.core);for(const s of[8146431,3270352,16765286])this.fx.burst(r.x,li,r.z,{count:90,color:s,speed:5,up:6,life:2,size:.22,gravity:4})}}light(t,e,n,r,s){this.flash.intensity>s||(this.flash.position.set(t,e,n),this.flash.color.setHex(r),this.flash.intensity=s)}syncTowers(t){const e=this.game,n=new Set;let r="";for(const s of e.towers){n.add(s.id),r+=`${s.id}.${s.level};`;let o=this.towers.get(s.id);if(!o||o.level!==s.level){const h=!o;o&&this.world.remove(o.root),o={...fa(s.kind,s.level,s.c+s.r*3),level:s.level,recoil:0,age:h?0:.2,dropped:!h},o.root.position.copy(this.at(s.c+.5,s.r+.5)),this.towers.set(s.id,o),this.world.add(o.root)}const a=s.kind==="wall"?1:Ei;o.age+=t;const l=Math.max(0,1-(o.age/.17)**2);if(o.root.position.y=l*1.7,!o.dropped&&l===0){o.dropped=!0;const h=o.root.position;this.fx.smoke(h.x,.1,h.z,{count:13,color:12167052,size:.6,life:.9,out:2.3,up:.35}),this.fx.shatter(h.x,.1,h.z,{count:7,color:8020552,size:.045,speed:1.7}),this.fx.ring(h.x,.06,h.z,.95,16773848,.3,.6),nr(h.x,h.z,.9),this.shake=Math.max(this.shake,.05)}const c=o.age<1.2&&o.dropped?Math.exp(-(o.age-.17)*7)*Math.cos((o.age-.17)*26)*.24:0;o.root.scale.set(a*(1+c*.7),a*(1-c),a*(1+c*.7)),this.aim(o,s,t)}for(const[s,o]of this.towers)n.has(s)||(this.world.remove(o.root),this.towers.delete(s));if(r||(r="bare"),r!==this.layoutKey){const s=e.spawns.map(o=>gr(e,o));this.island.terrain.wear.set(s,!this.layoutKey),this.layoutKey=r,this.road=s.map(o=>this.path(o))}}aim(t,e,n){if(t.turret){const r=-e.aim,s=Math.atan2(Math.sin(r-t.turret.rotation.y),Math.cos(r-t.turret.rotation.y));t.turret.rotation.y+=s*Math.min(1,n*14),t.recoil=Math.max(0,t.recoil-n*6),t.turret.position.x=-Math.cos(e.aim)*t.recoil*.08,t.turret.position.z=-Math.sin(e.aim)*t.recoil*.08}t.spin.forEach(r=>{e.kind==="arc"?(r.rotation.y+=n*3,r.rotation.x+=n*2):r.rotation.z+=n*1.4})}syncEnemies(t){const e=this.game,n=new Set;for(const r of e.enemies){n.add(r.id);const s=ge[r.kind];let o=this.enemies.get(r.id);if(!o){const h=Lh(r.kind),u=new fe,f=s.boss?1.4:.56,p=new Vt(this.barGeo,this.barBg);p.scale.set(f+.05,s.boss?.16:.11,1),p.renderOrder=10;const g=new Vt(this.barGeo,s.boss?this.barBoss:this.barFg);g.renderOrder=11,g.userData.width=f,u.add(p,g),u.position.y=h.height,h.root.add(u),h.root.scale.setScalar(s.boss?1.15:z_),h.body.rotation.y=-r.heading,o={...h,bar:u,fill:g,lastHp:r.hp,pop:0},this.enemies.set(r.id,o),this.world.add(o.root)}o.root.position.copy(this.at(r.x,r.y));const a=Math.atan2(Math.sin(-r.heading-o.body.rotation.y),Math.cos(-r.heading-o.body.rotation.y));o.body.rotation.y+=a*Math.min(1,t*10),r.hp<o.lastHp-1&&(o.pop=1),o.lastHp=r.hp,o.pop=Math.max(0,o.pop-t*8),o.body.scale.setScalar(1+o.pop*.14),N_(r.kind,o,this.t*(r.slowT>0?.5:1),r.id),r.slowT>0&&Math.random()<t*7&&this.fx.burst(o.root.position.x,.4,o.root.position.z,{count:1,color:10484479,speed:.3,up:.4,life:.6,gravity:0,size:.11});const l=Math.max(0,r.hp/r.maxHp);o.bar.visible=l<.999||!!s.boss,o.bar.quaternion.copy(this.camera.quaternion);const c=o.fill.userData.width;o.fill.scale.set(Math.max(.001,c*l),s.boss?.1:.065,1),o.fill.position.x=-c*(1-l)/2}for(const[r,s]of this.enemies)n.has(r)||(this.world.remove(s.root),this.enemies.delete(r))}syncShots(){var e;const t=new Set;for(const n of this.game.shots){t.add(n.id);let r=this.shots.get(n.id);if(!r){r=n.kind==="mortar"?gt(Ii,Ct(2827328,16742943,1.6),0,0,0,.13):gt(ae,Ct(14221304,3270352,2.6),0,0,0,.36,.045,.045,!1);const h=this.game.at[Math.floor(n.y0)*this.game.w+Math.floor(n.x0)];r.userData.from=(h&&((e=this.towers.get(h.id))==null?void 0:e.tip)||.8)*Ei,this.shots.set(n.id,r),this.world.add(r)}const s=Math.min(1,n.t/n.dur),o=n.x0+(n.x1-n.x0)*s,a=n.y0+(n.y1-n.y0)*s,l=r.userData.from,c=n.kind==="mortar"?l*(1-s)+.1+Math.sin(s*Math.PI)*1.9:l+(.4-l)*s;r.position.copy(this.at(o,a,c)),r.rotation.y=-Math.atan2(n.y1-n.y0,n.x1-n.x0),n.kind==="mortar"&&Math.random()<.7&&this.fx.burst(r.position.x,r.position.y,r.position.z,{count:1,color:16747050,speed:.1,up:.1,life:.3,gravity:0,size:.12})}for(const[n,r]of this.shots)t.has(n)||(this.world.remove(r),this.shots.delete(n))}lights(){let t=0;const e=(r,s,o,a)=>{if(t>=this.lamps.length)return;const l=this.lamps[t++];l.position.set(r.x,s,r.z),l.color.setHex(o),l.intensity=a*(.92+Math.sin(this.t*9+t*2.3)*.08)};e(this.beacon.root.position,li+.5,10451967,16);for(const r of this.rifts)e(r.root.position,1.2,16727423,8);const n=[...this.game.towers].filter(r=>r.kind!=="wall").sort((r,s)=>s.level-r.level);for(const r of n){const s=this.towers.get(r.id);if(!s)continue;const o=r.kind==="arc"?10451967:r.kind==="frost"?5239039:16758904;e(s.root.position,s.tip*Ei+.45,o,r.kind==="bolt"||r.kind==="mortar"?1.8:3.4)}for(;t<this.lamps.length;)this.lamps[t++].intensity=0}keepPace(){const t=performance.now(),e=t-this.lastFrame;this.lastFrame=t,!this.unseen.length&&this.pacer.frame(e)&&this.applyRatio()}applyRatio(){this.renderer.setPixelRatio(this.pacer.ratio),this.composer.setPixelRatio(this.pacer.ratio),this.resize()}get stats(){return{ratio:this.renderer.getPixelRatio(),calls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles}}render(t){this.keepPace(),this.t+=t;const e=this.game;this.syncTowers(t),this.syncEnemies(t),this.syncShots(),this.island.animate(this.t,t);const n=this.island.terrain.grid;n.value+=(this.aiming-n.value)*Math.min(1,t*8),this.tilt.uniforms.seed.value=this.t*60%97,this.beacon.crystal.rotation.y+=t*.9,this.beacon.crystal.position.y=li+Math.sin(this.t*1.8)*.08,this.beacon.rings[0].rotation.set(Math.PI/2+Math.sin(this.t)*.35,this.t*.7,0),this.beacon.rings[1].rotation.set(Math.PI/2-Math.cos(this.t*.8)*.3,-this.t*.5,0);for(const o of this.rifts)Math.random()<t*14&&this.fx.burst(o.root.position.x,1,o.root.position.z,{count:1,color:16735381,speed:.5,up:.7,life:1.1,gravity:-.3,spread:1.1});Math.random()<t*10&&this.fx.burst((Math.random()-.5)*e.w,Math.random()*2,(Math.random()-.5)*e.h,{count:1,color:ul[e.island.biome].mote,speed:.25,up:.3,life:3,gravity:-.02,size:.08}),this.drawChevrons(this.routeMesh,this.road),this.drawChevrons(this.previewMesh,this.preview),this.routeMesh.material.opacity=this.preview.length?.3:e.phase==="build"?.9:.4,a_(t),this.flash.intensity*=Math.exp(-t*11),this.flash.intensity<.05&&(this.flash.intensity=0),this.lights(),this.fx.update(t),this.shake=Math.max(0,this.shake-t*.7),this.camera.position.copy(this.camHome),this.shake>0&&!Vh.matches&&(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.y+=(Math.random()-.5)*this.shake),this.punch=Math.max(0,this.punch-t*1.6);const r=Vh.matches?1:1+this.punch*this.punch*.045;this.camera.zoom!==r&&(this.camera.zoom=r,this.camera.updateProjectionMatrix());const s=this.unseen.pop();s&&(s.position.copy(this.at(this.game.w/2,this.game.h/2,-1)),s.scale.setScalar(.001),this.world.add(s)),this.composer.render(t),s&&this.world.remove(s)}}const rf="lockdown.skyhold.ranks";function sf(){let i;try{i=localStorage.getItem(rf)}catch{return{list:[],err:!0}}let t=null;try{t=JSON.parse(i||"null")}catch{}return{list:Array.isArray(t)?t.filter(n=>typeof(n==null?void 0:n.n)=="string"&&typeof(n==null?void 0:n.s)=="number"):[],err:!1}}function W_(i){try{return localStorage.setItem(rf,JSON.stringify(i)),!0}catch{return!1}}function Yl(i){try{return localStorage.getItem(i)==="1"}catch{return!1}}function wo(i,t){try{localStorage.setItem(i,t?"1":"0")}catch{}}const of=.62;let Ot=null,es=null,af=null,$l=null,ns=null,lo=null,Gn=Yl("lockdown.muted");const dl=new Map,lf={dawn:{root:146.83,chords:[[0,7,14,16],[-3,4,12,19],[5,12,16,21],[-5,7,14,19]],wind:520,air:.05},amber:{root:130.81,chords:[[0,7,14,16],[-5,7,11,16],[-3,4,12,16],[5,9,12,19]],wind:380,air:.075},storm:{root:110,chords:[[0,7,12,15],[-4,8,12,15],[3,10,15,19],[-2,7,10,14]],wind:1900,air:.085}},X_={dawn:[0,2,4,7,9],amber:[0,2,4,7,9],storm:[0,3,5,7,10]};let pl="dawn";const Pe=(i,t=0)=>{const e=X_[pl],n=e.length;return lf[pl].root*2**((e[(i%n+n)%n]+12*Math.floor(i/n))/12+t)},q_=()=>Gn;function Y_(){Gn=!Gn,wo("lockdown.muted",Gn),es&&Ot&&es.gain.setTargetAtTime(Gn?0:of,Ot.currentTime,.02)}typeof document<"u"&&document.addEventListener("visibilitychange",()=>{Ot instanceof AudioContext&&(document.hidden?Ot.suspend():Ot.resume())});function jl(){if(Ot){Ot instanceof AudioContext&&Ot.state==="suspended"&&Ot.resume();return}try{$_(new AudioContext)}catch{Ot=null}}function $_(i){Ot=i,dl.clear(),Oe=null,es=Ot.createGain(),es.gain.value=Gn?0:of;const t=Ot.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=10,t.ratio.value=9,t.attack.value=.003,t.release.value=.18,t.connect(es).connect(Ot.destination);const e=Ot.createGain();e.gain.value=1.9,e.connect(t),af=e;const n=Ot.sampleRate;lo=Ot.createBuffer(1,n*2,n);const r=lo.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;const s=Ot.createConvolver(),o=Ot.createBuffer(2,Math.floor(n*2.6),n);for(let l=0;l<2;l++){const c=o.getChannelData(l);let h=0;for(let u=0;u<c.length;u++){const f=u/c.length;h+=(Math.random()*2-1-h)*(.55-.47*f),c[u]=h*(1-f)**3.2*Math.min(1,u/(n*.012))}}s.buffer=o;const a=Ot.createGain();a.gain.value=1.3,s.connect(a).connect(t),$l=s,ns=Ot.createGain(),ns.gain.value=.38,ns.connect(t)}const Oi=()=>Ot.currentTime;function cf(i,t,e){const n=Ot.createStereoPanner();if(n.pan.value=t*.65,i.connect(n),n.connect(af),e>0){const r=Ot.createGain();r.gain.value=e,n.connect(r).connect($l)}}function Ce(i,t){const e=Oi()+(t.at??0),n=Ot.createOscillator(),r=Ot.createGain(),s=t.attack??.003;n.type=t.type??"sine",n.frequency.setValueAtTime(i,e),t.to&&n.frequency.exponentialRampToValueAtTime(Math.max(20,t.to),e+t.dur*.8),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(t.vol,e+s),r.gain.exponentialRampToValueAtTime(1e-4,e+s+t.dur),n.connect(r),cf(r,t.pan??0,t.hall??0),n.start(e),n.stop(e+s+t.dur+.02)}function ze(i,t,e){const n=Oi()+(e.at??0),r=Ot.createBufferSource(),s=Ot.createBiquadFilter(),o=Ot.createGain(),a=e.attack??.002;r.buffer=lo,s.type=i,s.Q.value=e.q??.8,s.frequency.setValueAtTime(t,n),e.to&&s.frequency.exponentialRampToValueAtTime(e.to,n+e.dur),o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(e.vol,n+a),o.gain.exponentialRampToValueAtTime(1e-4,n+a+e.dur),r.connect(s).connect(o),cf(o,e.pan??0,e.hall??0),r.start(n,Math.random()*1.2),r.stop(n+a+e.dur+.02)}function si(i,t,e=0,n=0,r=.5){Ce(i,{dur:r,vol:t,at:n,pan:e,hall:.4}),Ce(i*3.93,{dur:r*.22,vol:t*.3,at:n,pan:e,hall:.25}),Ce(i*9.1,{dur:.03,vol:t*.12,at:n,pan:e})}function j_(i,t,e=0,n=0){for(const[r,s,o]of[[1,1,1.1],[2.76,.42,.7],[5.4,.18,.4]])Ce(i*r,{dur:o,vol:t*s,at:n,pan:e,hall:.7})}function ar(i,t=0,e=0,n=46){Ce(n*3,{to:n,dur:.26,vol:i,at:e,pan:t}),ze("lowpass",620,{to:90,dur:.2,vol:i*.7,at:e,pan:t,hall:.12})}function oi(i,t){return Oi()-(dl.get(i)??-9)<t?!1:(dl.set(i,Oi()),!0)}let Wr=0,Wh=-9;const Bn=i=>1+(Math.random()-.5)*i;function K_(i,t=0){if(!(!Ot||Gn))switch(i.type){case"shot":if(i.tower.kind==="mortar"){if(!oi("mortar",.12))break;Ce(165*Bn(.1),{to:48,dur:.28,vol:.5,pan:t}),ze("lowpass",1500,{to:200,dur:.18,vol:.32,pan:t,hall:.2})}else oi("bolt",.07)&&(ze("bandpass",1500*Bn(.2),{dur:.045,vol:.3,q:2.5,pan:t}),Ce(230*Bn(.12),{to:130,dur:.075,vol:.2,type:"triangle",pan:t}));break;case"hit":oi("hit",.06)&&ze("bandpass",2600*Bn(.3),{dur:.03,vol:.2,q:3,pan:t});break;case"arc":if(!oi("arc",.13))break;for(let e=0;e<4;e++)ze("highpass",3600,{at:e*.022+Math.random()*.01,dur:.022,vol:.2,pan:t,hall:.25});Ce(Pe(5,2)*Bn(.02),{dur:.16,vol:.05,type:"triangle",pan:t,hall:.4});break;case"pulse":oi("pulse",.4)&&j_(Pe(7+Math.floor(Math.random()*3),1),.05,t);break;case"explode":if(!oi("boom",.08))break;Ce(96*Bn(.12),{to:31,dur:.7,vol:.85,pan:t}),ze("lowpass",1300,{to:70,dur:.7,vol:.55,pan:t,hall:.35});for(let e=0;e<5;e++)ze("bandpass",1400+Math.random()*2200,{at:.16+Math.random()*.4,dur:.02,vol:.05,q:4,pan:t,hall:.3});break;case"death":{if(i.enemy.kind==="tempest"){Ce(82,{to:24,dur:1.7,vol:.85,pan:t}),ze("lowpass",2400,{to:60,dur:1.9,vol:.55,pan:t,hall:.8});for(let n=0;n<9;n++)si(Pe(n*2,1),.13,t*(1-n/9),.18+n*.075,1.1);for(let n=0;n<14;n++)ze("bandpass",900+Math.random()*2600,{at:.25+Math.random()*1.1,dur:.03,vol:.09,q:4,pan:t,hall:.4});break}if(Wr=Oi()-Wh<1.5?Wr+1:0,Wh=Oi(),!oi("kill",.045))break;const e=Wr<11?Wr:8+Wr%4;Ce(260*Bn(.15),{to:900,dur:.055,vol:.22,pan:t}),ze("bandpass",1900*Bn(.3),{at:.01,dur:.05,vol:.12,q:1.5,pan:t,hall:.15}),si(Pe(e,1),.27,t,.012,.7);break}case"build":ze("bandpass",500,{to:1100,dur:.15,vol:.05,attack:.08,pan:t}),ar(i.tower.kind==="wall"?.6:.72,t,.17);for(const e of[.2,.25,.33])ze("bandpass",1500+Math.random()*1300,{at:e,dur:.03,vol:.13,q:5,pan:t,hall:.2});si(Pe(0,1),.09,t,.18);break;case"upgrade":ar(.35,t),[0,2,4,5,7].forEach((e,n)=>si(Pe(e+i.tower.level,1),.15,t,.03+n*.065,.8)),ze("highpass",5200,{at:.05,dur:.55,vol:.05,attack:.2,pan:t,hall:.5});break;case"sell":for(let e=0;e<6;e++)Ce(2100+Math.random()*1500,{at:e*.045,dur:.09,vol:.13,pan:t,hall:.3});break;case"leak":ar(.8,t,0,38),Ce(Pe(0)*1.06,{to:Pe(0)*.94,dur:.7,vol:.16,type:"triangle",pan:t,hall:.6}),Ce(Pe(0),{dur:.7,vol:.16,type:"triangle",pan:t,hall:.6});break;case"waveStart":ar(.5),ar(.4,0,.26);for(const[e,n]of[[0,0],[3,.12]])for(const r of[.996,1.004])Ce(Pe(e)*r,{at:n,dur:1.3,vol:.07,type:"triangle",attack:.16,hall:.7});break;case"waveEnd":ze("lowpass",300,{to:2600,dur:1.1,vol:.12,attack:.5,hall:.6}),[0,2,4,7,9].forEach((e,n)=>si(Pe(e,1),.15,(n-2)*.25,.1+n*.075,1.3)),Ce(Pe(0,-1),{dur:1.4,vol:.28,attack:.03});break;case"won":for(let e=0;e<14;e++)si(Pe(e,1),.15,Math.sin(e)*.6,e*.085,1.5);[0,2,4,7].forEach(e=>Ce(Pe(e),{at:1.2,dur:2.6,vol:.09,type:"triangle",attack:.3,hall:.8}));break;case"lost":[7,5,4,2,0].forEach((e,n)=>si(Pe(e),.18,0,n*.24,1.6)),ar(.6,0,1);break}}function Xh(){!Ot||Gn||!oi("coin",.035)||(Ce(Pe(10+Math.floor(Math.random()*3),1)*Bn(.004),{dur:.09,vol:.07,pan:-.8,hall:.2}),ze("highpass",7e3,{dur:.015,vol:.03,pan:-.8}))}let Oe=null;function Z_(i){if(!Ot||!ns)return;pl=i;const t=Oi(),e=lf[i];if(Oe&&Oe.biome!==i){const n=Oe,r=n.gain.gain.value;n.gain.gain.cancelScheduledValues(t),n.gain.gain.setValueAtTime(r,t),n.gain.gain.setTargetAtTime(0,t,.5),n.stop(t+3),Oe=null}if(!Oe){const n=Ot.createGain(),r=Ot.createBiquadFilter();r.type="lowpass",r.frequency.value=i==="storm"?520:760,n.gain.setValueAtTime(0,t),n.gain.linearRampToValueAtTime(1,t+4),r.connect(n).connect(ns);const s=Ot.createGain();s.gain.value=.5,n.connect(s).connect($l);const o=e.chords[0].flatMap(f=>[.997,1.003].map(p=>{const g=Ot.createOscillator(),v=Ot.createGain();return g.type="triangle",g.frequency.value=e.root*2**(f/12)*p,v.gain.value=.02,g.connect(v).connect(r),g.start(t),g})),a=Ot.createBufferSource(),l=Ot.createBiquadFilter(),c=Ot.createGain(),h=Ot.createOscillator(),u=Ot.createGain();a.buffer=lo,a.loop=!0,l.type="bandpass",l.frequency.value=e.wind,l.Q.value=i==="storm"?.35:.7,c.gain.value=e.air,h.frequency.value=.11,u.gain.value=e.air*.5,h.connect(u).connect(c.gain),a.connect(l).connect(c).connect(n),a.start(t),h.start(t),Oe={biome:i,voices:o,chord:0,next:t+9,bell:t+5,gain:n,stop:f=>{for(const p of[...o,a,h])p.stop(f)}}}t>Oe.next&&(Oe.chord=(Oe.chord+1)%e.chords.length,Oe.next=t+9,Oe.voices.forEach((n,r)=>{const s=e.chords[Oe.chord][r>>1];n.frequency.setTargetAtTime(e.root*2**(s/12)*(r%2?1.003:.997),t,.7)})),t>Oe.bell&&(Oe.bell=t+2.5+Math.random()*5,Gn||si(Pe(Math.floor(Math.random()*8),1),.035,Math.random()*1.6-.8,0,1.8))}const hf="lockdown.still";let Li=Yl(hf),ml=0,qh=0;const uf=()=>typeof navigator<"u"&&typeof navigator.vibrate=="function"&&!/firefox/i.test(navigator.userAgent),J_=()=>Li;function Ze(i,t,e=0){var o,a,l,c;const n=performance.now();if(Li||n<ml&&t<=qh)return;const r=i.reduce((h,u)=>h+u,0);if(ml=n+r+e,qh=t,uf())try{navigator.vibrate(i)}catch{}if(typeof navigator>"u")return;const s=Math.min(1,.25+t*.2);for(const h of((o=navigator.getGamepads)==null?void 0:o.call(navigator))??[])(c=(l=(a=h==null?void 0:h.vibrationActuator)==null?void 0:a.playEffect)==null?void 0:l.call(a,"dual-rumble",{duration:r,strongMagnitude:s,weakMagnitude:Math.min(1,s*1.3)}))==null||c.catch(()=>{})}function Q_(){return uf()?(Li=!Li,wo(hf,Li),ml=0,Li?navigator.vibrate(0):Ze([220],5),Li?"off":"on"):"unsupported"}const tx=()=>Ze([35],0,60);function ex(i){switch(i.type){case"build":setTimeout(()=>Ze([70],2),160);break;case"upgrade":Ze([40,45,40,45,80],2);break;case"sell":Ze([40],1);break;case"explode":Ze([65],2,90);break;case"death":i.enemy.kind==="tempest"?Ze([200,60,120,60,320],5):Ze([38],1,110);break;case"leak":Ze([110,50,140],4);break;case"waveStart":Ze([70,70,110],3);break;case"waveEnd":Ze([50,60,90],3);break;case"won":Ze([80,70,80,70,80,70,300],5);break;case"lost":Ze([400],5);break}}const Ti={c:8,r:7},Ws={c:10,r:3},Yh=i=>t=>typeof t=="object"&&"kind"in t&&t.kind===i,ma=i=>t=>typeof t=="object"&&"cell"in t&&t.cell.c===i.c&&t.cell.r===i.r,ga=(i,t)=>i.at[t.r*i.w+t.c],mi=[{text:"Creatures pour out of the rift and march on your beacon. Stop them.",next:"Next",at:["beacon","rift"],bright:!0},{text:"Pick the Ballista.",at:[{ui:"[data-kind=bolt]"}],allow:Yh("bolt"),done:(i,t)=>t==="bolt"},{text:"Build it here, next to their road.",at:[{cell:Ti}],allow:ma(Ti),done:i=>!!ga(i,Ti)},{text:"See the arrows? The road moved. Creatures always look for a way around your towers.",next:"Next",at:[{cell:Ws}],bright:!0},{text:"So block it. Pick a Wall.",at:[{ui:"[data-kind=wall]"}],allow:Yh("wall"),done:(i,t)=>t==="wall"},{text:"Close the way around.",at:[{cell:Ws}],allow:ma(Ws),done:i=>!!ga(i,Ws)},{text:"Now they have to walk past your Ballista.",next:"Next",at:[{cell:Ti,tall:!0}],bright:!0},{text:"Send the first wave.",at:[{ui:"#call"}],allow:i=>i==="call",done:i=>i.phase==="wave"},{text:"Every kill earns gold.",at:[{ui:".gold"}],bright:!0,live:!0,done:i=>i.kills>=2},{text:"Time to spend it. Click your Ballista.",at:[{cell:Ti,tall:!0}],allow:ma(Ti),done:(i,t,e)=>!!e},{text:"Upgrade it.",at:[{ui:"#up"}],allow:i=>i==="upgrade",done:i=>{var t;return(((t=ga(i,Ti))==null?void 0:t.level)??0)>0}},{text:"In a hurry? Click here to speed things up.",at:[{ui:"#speed"}],allow:i=>i==="speed",done:(i,t,e,n)=>n.speed>1},{text:"Rather watch? Click AI and it plays for you.",at:[{ui:"#auto"}],bright:!0,live:!0,allow:i=>i==="auto",done:(i,t,e,n)=>n.auto},{text:"It builds and upgrades by itself. Click AI again to take over. Battles it plays are not ranked.",at:[{ui:"#auto"}],bright:!0,live:!0,allow:i=>i==="auto",done:(i,t,e,n)=>!n.auto},{text:"Your turn. Build and upgrade whenever you have gold, even mid-wave, and keep the beacon alive for 8 waves.",next:"Start",at:[{ui:"#dock"}],bright:!0}],rt=i=>document.getElementById(i),to=["bolt","mortar","arc","frost","wall"],nx={drifter:"#9a6fd0",skitter:"#ff5c95",bulwark:"#a9a3c6",splitter:"#ff9ccf",mote:"#ffc1e0",gale:"#6f9be8",mender:"#5dffa0",tempest:"#ffc65c"},ix={bolt:'<path style="fill:#9f7bff" d="M3 11h13l-3-4 9 5-9 5 3-4H3Z"/><path style="fill:#ffc65c" d="M9 4q5 8 0 16h2q6-8 0-16Z"/>',mortar:'<path style="fill:#ffa050" d="m8 14 7-10 5 3-6 10Z"/><circle style="fill:#8d85b5" cx="10" cy="17" r="5"/>',arc:'<path style="fill:#b79dff" d="M13 2 5 13h6l-1 9 9-13h-6Z"/>',frost:'<path style="fill:#4ff0ff" d="m12 2 4 7-4 13-4-13Z"/><path style="fill:#a6f8ff" d="m4 10 3 3-1 7-3-7Zm16 0-3 3 1 7 3-7Z"/>',wall:'<path style="fill:#b5adcf" d="M3 8h4V5h3v3h4V5h3v3h4v12H3Z"/>'};let De,vt,_e="menu",_n=0,tn="bolt",ue=null,an=null,Cn=1,Xn=!1,yn=!1,co=!1,fr=0,Kr=0,eo=0,gl=0,va=0,di=0,vl=0;const ff=()=>{vl=performance.now()+400};let ho=-1,_l=0,xl=0,Zr=0,Ml=!1;const os=new Set;let me=-1;const Kl="lockdown.skyhold.taught";function df(i){vt=Df(i),Kr=vt.gold,De.load(vt),ue=null,an=null,as.length=0,eo=0,ho=-1}const pf=matchMedia("(pointer: coarse)"),mf=matchMedia("(prefers-reduced-motion: reduce)"),rx=matchMedia("(orientation: portrait) and (max-width: 600px)");async function $h(){var i,t;if(!(!pf.matches||document.fullscreenElement))try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),await((t=(i=screen.orientation).lock)==null?void 0:t.call(i,"landscape"))}catch{}}function Zl(){const i=innerWidth>innerHeight*1.3;_e==="menu"?De.setInsets(20,20,i?innerWidth*.3:0):innerHeight<=520?De.setInsets(42,58):De.setInsets(innerWidth>1100?100:80,innerWidth>1100?108:230)}function Tr(){_e="menu",me=-1,rt("lesson").hidden=!0,rt("hud").classList.remove("teaching"),yn=!0,Xn=!1,Cn=1,rt("menu").hidden=!1,rt("hud").hidden=!0,rt("end").hidden=!0,rt("toast").hidden=!0,Zl(),df(_n),vt.timer=4,ax()}function _a(i,t=!1){jl(),_e="play",yn=!1,co=!1,fr=0,Xn=!1,Cn=1,di=0,tn="bolt",os.clear(),os.add("drifter").add("mote"),rt("menu").hidden=!0,rt("end").hidden=!0,rt("hud").hidden=!1,ff(),Zl(),df(i),zi(),t?(rt("banner").classList.remove("show"),rt("hud").classList.add("teaching"),rt("lesson").hidden=!1,gf(0)):bo()}function gf(i){var n;me=i;const t=mi[i];t.next&&(tn=null);const e=(n=t.at)==null?void 0:n[0];typeof e=="object"&&"ui"in e&&e.ui==="#up"||(ue=null),rt("coachtext").textContent=t.text,rt("next").hidden=!t.next,rt("next").textContent=t.next??"",rt("coach").classList.toggle("act",!t.next),rt("skip").hidden=i===mi.length-1,_f()}function bo(){me>=0&&(wo(Kl,!0),ff()),me=-1,yn=!1,Cn=1,zi(),rt("lesson").hidden=!0,rt("hud").classList.remove("teaching"),tn="bolt",ue=null,uo(vt.island.name,"Hold the beacon for 8 waves")}function yl(){me+1<mi.length?gf(me+1):bo()}const vf=i=>{var t,e;return me<0||!!((e=(t=mi[me]).allow)!=null&&e.call(t,i))};function Bi(i){if(vf(i))return!0;const t=rt("coach");return t.classList.remove("nudge"),t.offsetWidth,t.classList.add("nudge"),!1}function sx(i){if(typeof i=="object"&&"ui"in i){const a=document.querySelector(i.ui).getBoundingClientRect();return{x:a.left-8,y:a.top-8,w:a.width+16,h:a.height+16,round:!1}}const t=De.cellPixels,e=typeof i=="string"||i.tall,n=typeof i=="object"?i.cell:(a=>({c:a%vt.w,r:Math.floor(a/vt.w)}))(i==="rift"?vt.spawns[0]:vt.core),r=De.project(n.c+.5,n.r+.5,e?i==="beacon"?1.7:i==="rift"?1.05:.8:0),s=t*(i==="beacon"?2.7:e?2.1:1.7),o=i==="beacon"?s*1.35:e?s*1.2:s*.85;return{x:r.x-s/2,y:r.y-o/2,w:s,h:o,round:!0}}function _f(){const i=mi[me],t=document.querySelectorAll(".ring"),e=(i.at??[]).map(sx);t.forEach((u,f)=>{const p=e[f];u.hidden=!p,p&&(u.className=`ring${i.bright?"":" dim"}${p.round?" round":""}`,Object.assign(u.style,{left:p.x+"px",top:p.y+"px",width:p.w+"px",height:p.h+"px"}))});const n=e[0],r=rt("coach"),s=rt("arrow"),o=r.offsetWidth,a=r.offsetHeight,l=n.y+n.h/2<innerHeight*.45,c=n.x+n.w/2,h=l?n.y+n.h+34:n.y-34;s.style.left=c+"px",s.style.top=h+"px",s.style.transform=l?"rotate(180deg)":"",r.style.left=Math.max(12,Math.min(innerWidth-o-12,c-o/2))+"px",r.style.top=Math.max(12,Math.min(innerHeight-a-12,l?h+28:h-28-a))+"px"}function ox(){_e="end",di=0,Ml=!1;const i=vt.phase==="won";Zr=Ff(vt),rt("end").hidden=!1,rt("popup").hidden=!0;const t=rt("verdict");t.textContent=i?"Held":"Breached",t.className=i?"held":"breached",rt("score").textContent=String(Zr),rt("summary").textContent=`${vt.kills} stopped · wave ${vt.wave}/${kn.length}${co?" · AI assisted":""}`,rt("again").textContent=i&&vt.islandIndex<ls.length-1?"Next island":"Play again";const{list:e,err:n}=sf();xf(n?null:e),rt("nameform").hidden=n||co||Zr<=0||e.length>=5&&Zr<=e[e.length-1].s,rt("nick").value="",rt("nameform").hidden||rt("nick").focus()}function xf(i,t=-1){const e=rt("ranks");e.replaceChildren();const n=r=>{const s=document.createElement("li");s.className="none",s.textContent=r,e.appendChild(s)};if(!i)return n("Scores unavailable");i.length&&i.forEach((r,s)=>{const o=document.createElement("li");s===t&&(o.className="me");const a=document.createElement("b"),l=document.createElement("span");a.textContent=r.n,l.textContent=String(r.s),o.append(a,l),e.appendChild(o)})}function ax(){rt("islands").replaceChildren(...ls.map((i,t)=>{const e=document.createElement("button");return e.textContent=i.name,e.className=t===_n?"on":"",e.onclick=()=>{_n=t,Tr()},e}))}const as=[];function uo(i,t=""){if(me>=0)return;const e=rt("banner");e.innerHTML="";const n=document.createElement("b"),r=document.createElement("span");n.textContent=i,r.textContent=t,e.append(n,r),e.classList.add("show"),_l=2.6}function Mf(i){os.add(i),uo(ge[i].name,ge[i].trait)}function ms(i){rt("toast").textContent=i,rt("toast").hidden=!1,xl=1.6}function jh(i,t,e,n,r=!1){const s=De.project(i,t,e),o=document.createElement("div");o.className="float"+(r?" bad":""),o.textContent=n,o.style.left=s.x+"px",o.style.top=s.y+"px",o.onanimationend=()=>o.remove(),rt("floats").appendChild(o)}function Kh(i,t,e){if(mf.matches)return Xh();const n=rt("floats"),r=De.project(i,t,.6),s=document.querySelector(".gold svg").getBoundingClientRect(),o=s.left+s.width/2,a=s.top+s.height/2;for(let l=0;l<e&&n.childElementCount<70;l++){const c=document.createElement("i");c.className="coin",n.appendChild(c);const h=Math.random()*Math.PI*2,u=16+Math.random()*26,f=r.x+Math.cos(h)*u,p=r.y-24+Math.sin(h)*u*.6,g=(m,d,S)=>`translate(${m}px,${d}px) scale(${S})`,v=c.animate([{transform:g(r.x,r.y,.3),easing:"cubic-bezier(.2,.9,.4,1)"},{transform:g(f,p,1.15),offset:.3,easing:"cubic-bezier(.6,0,.85,.4)"},{transform:g(o,a,.75)}],{duration:620+Math.random()*160+l*35});v.onfinish=()=>{c.remove(),_e==="play"&&(Xh(),document.querySelector(".gold").animate([{transform:"scale(1.16)"},{transform:"scale(1)"}],{duration:170,easing:"ease-out"}))},v.oncancel=()=>c.remove()}}function lx(i){const t="enemy"in i?i.enemy.x:"tower"in i?i.tower.c:"x"in i?i.x:vt.w/2;return Math.max(-1,Math.min(1,t/vt.w*2-1))}function cx(i){if(De.handle(i),_e!=="menu")for(const t of i)if(K_(t,lx(t)),ex(t),t.type==="death")Kh(t.enemy.x,t.enemy.y,ge[t.enemy.kind].boss?14:1+Math.round(t.bounty/8)),ge[t.enemy.kind].boss&&(mf.matches||(fr=.9),jh(t.enemy.x,t.enemy.y,.9,`+${t.bounty}`));else if(t.type==="sell")Kh(t.tower.c+.5,t.tower.r+.5,5);else if(t.type==="leak"){jh(vt.core%vt.w+.5,Math.floor(vt.core/vt.w)+.5,3.3,`-${ge[t.enemy.kind].leak}`,!0);const e=rt("flash");e.classList.remove("hit"),e.offsetWidth,e.classList.add("hit")}else t.type==="spawn"&&(!os.has(t.enemy.kind)||ge[t.enemy.kind].boss)?Mf(t.enemy.kind):t.type==="waveStart"?(as.length=0,uo(`Wave ${t.wave}`,t.bonus?`Early call +${t.bonus}`:"")):t.type==="waveEnd"&&t.wave<kn.length?(uo("Wave cleared",`+${t.bonus} gold`),as.push(...new Set(kn[t.wave].map(e=>e.kind).filter(e=>!os.has(e))))):(t.type==="won"||t.type==="lost")&&(ho=1.6)}function hx(){rt("dock").replaceChildren(...to.map((i,t)=>{const e=document.createElement("button");return e.className="card-tool",e.dataset.kind=i,e.innerHTML=`<kbd>${t+1}</kbd><svg viewBox="0 0 24 24">${ix[i]}</svg><b>${be[i].name}</b><span>${be[i].cost[0]}</span><em>${be[i].blurb}</em>`,e.onclick=()=>{Bi({kind:i})&&Sl(i)},e}))}function Sl(i){tn=i,ue=null}function zi(){rt("auto").classList.toggle("on",yn),rt("speed").textContent=Cn+"×",rt("speed").classList.toggle("on",Cn>1),rt("pause").classList.toggle("on",Xn),rt("pauseicon").setAttribute("d",Xn?"M8 5l11 7-11 7Z":"M7 5h4v14H7zM13 5h4v14h-4z"),rt("waves").style.display=q_()?"none":"",rt("shakes").style.display=J_()?"none":""}let Zh="";function ux(i){rt("lives").textContent=String(vt.lives);const t=vt.gold-Kr;Kr=Math.abs(t)<1?vt.gold:Kr+Math.sign(t)*Math.max(1,Math.abs(t)*(1-Math.exp(-i*10))),rt("gold").textContent=String(Math.round(Kr));const e=vt.phase==="build",n=e?vt.wave+1:vt.wave;rt("wavenum").textContent=`Wave ${Math.min(n,kn.length)}/${kn.length}`,rt("islandname").textContent=vt.island.name;const r=new Map;if(e)for(const c of kn[vt.wave])r.set(c.kind,(r.get(c.kind)??0)+c.count);else for(const c of[...vt.enemies,...vt.queue])r.set(c.kind,(r.get(c.kind)??0)+1);const s=[...r].join();s!==Zh&&(Zh=s,rt("incoming").replaceChildren(...[...r].map(([c,h])=>{const u=document.createElement("span");u.title=`${ge[c].name}: ${ge[c].trait}`;const f=document.createElement("i");return f.style.background=nx[c],u.append(f,`${h} ${ge[c].name}`),u})));const o=rt("call");if(o.hidden=!e,e){const c=cu(vt);o.textContent=`Send wave · ${Math.ceil(vt.timer)}s${c?` · +${c}`:""}`}const a=e?1:kn[vt.wave-1].reduce((c,h)=>c+h.count,0),l=e?0:vt.enemies.length+vt.queue.length;rt("meter").style.width=e?"0":`${Math.max(0,Math.min(1,1-l/a))*100}%`,document.querySelectorAll(".card-tool").forEach(c=>{const h=c.dataset.kind;c.classList.toggle("on",!ue&&tn===h),c.classList.toggle("poor",vt.gold<be[h].cost[0])}),fx()}function fx(){const i=rt("popup");if(ue&&!vt.towers.includes(ue)&&(ue=null),i.hidden=!ue||_e!=="play",!ue||i.hidden)return;const t=ue;rt("pname").textContent=be[t.kind].name,rt("pips").textContent=t.kind==="wall"?"":"◆".repeat(t.level+1)+"◇".repeat(2-t.level);const e=El(t),n=rt("up");n.hidden=t.kind==="wall",n.textContent=e===null?"Max level":`Upgrade ${e}`,n.disabled=e===null||vt.gold<e;const r=rt("sell");r.textContent=`Sell +${Tl(t)}`,r.disabled=t.kind==="wall"&&vt.phase==="wave";const s=De.project(t.c+.5,t.r+.5,1),o=i.getBoundingClientRect();i.style.left=Math.max(8,Math.min(innerWidth-o.width-8,s.x+36))+"px",i.style.top=Math.max(8,Math.min(innerHeight-o.height-8,s.y-o.height/2))+"px"}function dx(i){if(_e!=="play"||!Bi({cell:i}))return;const t=vt.at[i.r*vt.w+i.c];if(t){ue=ue===t?null:t;return}if(ue){ue=null;return}if(!tn)return;const e=xa(vt,tn,i.c,i.r);e?e!=="Cannot build here"&&ms(e):gs()}function gs(){vt.events.length&&(cx(vt.events),vt.events=[])}function Jh(){if(_e!=="play"||!ue||!Bi("upgrade"))return;const i=Ma(vt,ue);i&&ms(i),gs()}function Qh(){if(_e!=="play"||!ue||me>=0)return;const i=lu(vt,ue);i?ms(i):ue=null,gs()}function tu(){_e!=="play"||!Bi("call")||(hu(vt),gs())}function eu(){Bi("auto")&&(yn=!yn,co||(co=yn&&me<0),zi())}function nu(){Bi("speed")&&(Cn=Cn===3?1:Cn+1,zi())}function iu(){Xn=!Xn,Xn&&vt.phase==="build"&&(vt.noBonus=!0),zi()}function ru(){jl(),Y_(),zi()}function px(){Q_()==="unsupported"&&ms("This browser cannot vibrate. Try Chrome on Android"),zi()}function mx(){const i=rt("scene"),t=r=>_e==="play"?De.pick(r.clientX,r.clientY):null,e=r=>{performance.now()<vl||(r?dx(r):me<0&&(ue=null))};let n=-1;i.addEventListener("pointermove",r=>{(r.pointerType!=="touch"||r.pointerId===n)&&(an=t(r))}),i.addEventListener("pointerleave",()=>{an=null}),i.addEventListener("pointerdown",r=>{r.pointerType==="touch"?(n=r.isPrimary&&performance.now()>=vl?r.pointerId:-1,an=n<0?null:t(r)):r.button===2?me<0&&Sl(null):r.button===0&&e(t(r))}),i.addEventListener("pointerup",r=>{r.pointerType==="touch"&&(r.pointerId===n&&e(t(r)),n=-1,an=null)}),i.addEventListener("pointercancel",()=>{n=-1,an=null}),i.addEventListener("webglcontextlost",r=>{r.preventDefault(),yf=!0,setTimeout(()=>location.reload(),4e3)}),i.addEventListener("webglcontextrestored",()=>location.reload()),i.addEventListener("contextmenu",r=>r.preventDefault()),rt("play").onclick=()=>{$h(),_a(_n,_n===0&&!Yl(Kl))},rt("learn").onclick=()=>{$h(),_n=0,_a(0,!0)},rt("next").onclick=yl,rt("skip").onclick=bo,rt("call").onclick=tu,rt("up").onclick=Jh,rt("sell").onclick=Qh,rt("auto").onclick=eu,rt("speed").onclick=nu,rt("pause").onclick=iu,rt("mute").onclick=ru,rt("shake").onclick=px,rt("shake").hidden=!pf.matches,rt("quit").onclick=Tr,rt("home").onclick=Tr,rt("again").onclick=()=>{vt.phase==="won"&&vt.islandIndex<ls.length-1?_n=vt.islandIndex+1:_n=vt.islandIndex,_a(_n)},rt("nameform").addEventListener("submit",r=>{if(r.preventDefault(),Ml)return;const o={n:rt("nick").value.toUpperCase().replace(/[^A-Z0-9]/g,"").padEnd(3,"?"),s:Zr},a=[...sf().list,o].sort((l,c)=>c.s-l.s).slice(0,5);if(!W_(a)){ms("Could not save score");return}Ml=!0,xf(a,a.indexOf(o)),rt("nameform").hidden=!0}),addEventListener("click",r=>{var o,a;const s=(a=(o=r.target).closest)==null?void 0:a.call(o,"button");s==null||s.blur(),s&&s.id!=="shake"&&tx()}),addEventListener("pointerdown",()=>{di=0,jl()},!0),addEventListener("pointermove",()=>{di=0},!0),addEventListener("keydown",r=>{if(di=0,r.target instanceof HTMLInputElement||r.metaKey||r.ctrlKey||r.altKey)return;const s=r.key.toLowerCase();if(r.repeat){(s===" "||s==="tab")&&r.preventDefault();return}if(s==="m")return ru();if(_e!=="play")return;const o=Number(s);if(me>=0&&mi[me].next&&(s===" "||s==="enter")){r.preventDefault(),yl();return}if(o>=1&&o<=to.length)Bi({kind:to[o-1]})&&Sl(to[o-1]);else{if(me>=0&&![" ","u","c","tab"].includes(s))return;s==="u"?Jh():s==="x"?Qh():s==="c"?eu():s==="p"?iu():s==="escape"?(ue=null,tn=null):s===" "?(r.preventDefault(),tu()):s==="tab"&&(r.preventDefault(),nu())}}),addEventListener("resize",Zl)}function gx(i,t=!0){var s,o;if(fr=Math.max(0,fr-i),Z_(_e==="menu"?ls[_n].biome:vt.island.biome),!Xn&&!rx.matches&&(me<0||mi[me].live&&(vt.phase==="wave"||yn)))for(eo+=i*Cn*(fr>0?.3:1);eo>=gn;)eo-=gn,yn&&_e!=="end"&&(va+=gn,va>.35&&(va=0,zf(vt))),Nf(vt);gs(),_e==="menu"&&(vt.phase==="won"||vt.phase==="lost")&&Tr(),ho>=0&&(ho-=i)<0&&_e==="play"&&ox(),_l>0&&(_l-=i)<=0&&(as.length?Mf(as.shift()):rt("banner").classList.remove("show")),xl>0&&(xl-=i)<=0&&(rt("toast").hidden=!0),di+=i,(_e==="end"&&di>30||_e==="play"&&(!yn||Xn||me>=0)&&di>120)&&(_n=0,wo(Kl,!1),Tr()),_e==="play"&&ux(i),me>=0&&(vt.phase==="won"||vt.phase==="lost")&&bo(),me>=0&&((o=(s=mi[me]).done)!=null&&o.call(s,vt,tn,ue,{speed:Cn,auto:yn})?yl():_f());const e=_e==="play"&&!ue&&an&&vf({cell:an})?an:null;if(!t)return;De.hover(e,tn);const n=an?vt.at[an.r*vt.w+an.c]:null,r=ue??(_e==="play"?n:null);r&&r.kind!=="wall"?De.showRange(r.c+.5,r.r+.5,be[r.kind].levels[r.level].range):e&&tn&&tn!=="wall"&&!n&&vt.tiles[e.r*vt.w+e.c]===1?De.showRange(e.c+.5,e.r+.5,be[tn].levels[0].range):De.hideRange(),De.render(i*(fr>0?.45:1))}let yf=!1;function Sf(i){if(yf)return;const t=Math.min((i-gl)/1e3,.1);gl=i,gx(Math.max(0,t)),requestAnimationFrame(Sf)}function vx(){try{De=new V_(rt("scene"))}catch{rt("fail").hidden=!1;return}hx(),mx(),Tr(),gl=performance.now(),requestAnimationFrame(Sf)}vx();

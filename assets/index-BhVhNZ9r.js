var Hf=Object.defineProperty;var Gf=(i,t,e)=>t in i?Hf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var et=(i,t,e)=>Gf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const gn=1/60,Ee={wall:{name:"Wall",cost:[10],air:!1,blurb:"Blocks the road so they go another way",levels:[{range:0,cooldown:0,damage:0}]},bolt:{name:"Ballista",cost:[40,40,75],air:!0,blurb:"Quick shots at one target",levels:[{range:2.9,cooldown:.55,damage:10},{range:3.2,cooldown:.48,damage:16},{range:3.6,cooldown:.4,damage:25}]},mortar:{name:"Mortar",cost:[75,70,130],air:!1,blurb:"Hits groups. Cannot reach flyers",levels:[{range:3.6,cooldown:1.8,damage:26,splash:1.1},{range:3.9,cooldown:1.6,damage:46,splash:1.25},{range:4.3,cooldown:1.4,damage:78,splash:1.4}]},arc:{name:"Arc Spire",cost:[90,85,150],air:!0,blurb:"Jumps between targets. Ignores armor",levels:[{range:2.6,cooldown:1,damage:14,chain:3},{range:2.8,cooldown:.9,damage:23,chain:4},{range:3.1,cooldown:.8,damage:36,chain:5}]},frost:{name:"Rime Obelisk",cost:[60,55,95],air:!0,blurb:"Slows everything around it",levels:[{range:2,cooldown:.8,damage:3,slow:.4},{range:2.3,cooldown:.8,damage:6,slow:.5},{range:2.6,cooldown:.8,damage:10,slow:.6}]}},ge={drifter:{name:"Drifter",hp:42,speed:.9,armor:0,bounty:3,leak:1,trait:"Walks the safest road"},skitter:{name:"Skitter",hp:32,speed:1.55,armor:0,bounty:2,leak:1,trait:"Fast. Slow them with a Rime Obelisk"},bulwark:{name:"Bulwark",hp:130,speed:.6,armor:3,bounty:10,leak:2,trait:"Armored. An Arc Spire cuts through"},splitter:{name:"Splitter",hp:90,speed:.78,armor:0,bounty:6,leak:2,splits:4,trait:"Breaks into motes. A Mortar hits them all"},mote:{name:"Mote",hp:16,speed:1.2,armor:0,bounty:1,leak:1,trait:"Small and quick"},gale:{name:"Gale Ray",hp:36,speed:1,armor:0,bounty:4,leak:1,flies:!0,trait:"Flies over walls. Mortars cannot reach it"},mender:{name:"Mender",hp:90,speed:.78,armor:0,bounty:8,leak:1,heals:8,trait:"Heals the creatures around it"},tempest:{name:"Tempest",hp:1100,speed:.48,armor:3,bounty:110,leak:20,boss:!0,trait:"Boss. Costs 20 health if it gets in"}},Vf=[1,2.4,2.8,4,5.5],Tn=[[{kind:"drifter",count:30,gap:.36}],[{kind:"drifter",count:42,gap:.26},{kind:"skitter",count:40,gap:.16,delay:5},{kind:"gale",count:16,gap:.4,delay:8}],[{kind:"skitter",count:50,gap:.15},{kind:"bulwark",count:12,gap:.9,delay:2},{kind:"drifter",count:50,gap:.2,delay:4},{kind:"tempest",count:1,gap:1,delay:8}],[{kind:"splitter",count:30,gap:.4},{kind:"mender",count:10,gap:1,delay:3},{kind:"gale",count:28,gap:.3,delay:6},{kind:"skitter",count:60,gap:.14,delay:8}],[{kind:"drifter",count:100,gap:.14},{kind:"bulwark",count:24,gap:.5,delay:2},{kind:"splitter",count:16,gap:.6,delay:5},{kind:"mender",count:12,gap:.9,delay:5},{kind:"tempest",count:2,gap:7,delay:7},{kind:"gale",count:32,gap:.3,delay:11}]],cr=[{name:"Dawn Reach",biome:"dawn",hpMul:.8,gold:520,map:["    ....TT....   ","  T.....##.....  "," ..........T.... ","...##...........T","....#....##.....#","S........##.....C","....T...........T","..........#....T "," ...##.....T.... ","  T.....T......  ","    ..TT.....    "]},{name:"Amber Shelf",biome:"amber",hpMul:.95,gold:560,map:["..T......        ","S.........T      ","....##.......    ","..T..#....##...  "," ........T...... "," ##....#......T. ","  .....#...##....","   T.......T.....","     ..##.......C","       T.......T ","         ..T...  "]},{name:"Storm Crown",biome:"storm",hpMul:.85,gold:620,map:["  .....T.....    ","S.......#......  ","....#...#...T... "," ..T#........... ","  .......##.....T","    T....##.....C","  .......##.....T"," ..T#........... ","....#...#...T... ","S.......#......  ","  .....T.....    "]}],Wf=40,Xf=30,qf=16,Yr=(i,t)=>t%i.w+.5,$r=(i,t)=>Math.floor(t/i.w)+.5;function Yf(i=0){const t=cr[i],e=t.map.length,n=Math.max(...t.map.map(l=>l.length)),s=new Uint8Array(n*e),r=[];let o=-1;t.map.forEach((l,c)=>{for(let h=0;h<n;h++){const u=l[h]??" ",f=c*n+h;s[f]=u===" "?0:u==="#"?2:u==="T"?3:1,u==="S"&&r.push(f),u==="C"&&(o=f)}});const a={islandIndex:i,island:t,w:n,h:e,tiles:s,spawns:r,core:o,towers:[],at:new Array(n*e).fill(null),enemies:[],shots:[],queue:[],noBonus:!1,gold:t.gold,lives:Wf,wave:0,phase:"build",timer:Xf,waveTime:0,tick:0,kills:0,field:new Float64Array(n*e),events:[],nextId:1};return go(a),a}function Tl(i,t){const e=t%i.w,n=Math.floor(t/i.w),s=[];return e+1<i.w&&s.push(t+1),n+1<i.h&&s.push(t+i.w),n>0&&s.push(t-i.w),e>0&&s.push(t-1),s}const Al=(i,t)=>i.tiles[t]===1&&!i.at[t];function Cl(i,t=i.towers){const e=new Float64Array(i.w*i.h);for(const n of t){if(n.kind==="wall")continue;const s=Ee[n.kind].levels[n.level],r=s.damage/s.cooldown*(n.kind==="mortar"||n.kind==="arc"?2:1)+(s.slow?10:0),o=Math.ceil(s.range);for(let a=Math.max(0,n.r-o);a<=Math.min(i.h-1,n.r+o);a++)for(let l=Math.max(0,n.c-o);l<=Math.min(i.w-1,n.c+o);l++)Math.hypot(l-n.c,a-n.r)<=s.range&&(e[a*i.w+l]+=r)}return e}const gu=(i,t)=>1+Math.min(i[t]/40,2.5);function vu(i,t=Cl(i),e=-1){const n=new Float64Array(i.w*i.h).fill(1/0),s=[],r=[],o=(l,c)=>{let h=s.length;for(;h>0;){const u=h-1>>1;if(r[u]<=c)break;s[h]=s[u],r[h]=r[u],h=u}s[h]=l,r[h]=c},a=()=>{const l=s[0],c=s.pop(),h=r.pop(),u=s.length;let f=0;for(;u;){let p=f*2+1;if(p>=u||(p+1<u&&r[p+1]<r[p]&&p++,r[p]>=h))break;s[f]=s[p],r[f]=r[p],f=p}return u&&(s[f]=c,r[f]=h),l};for(n[i.core]=0,o(i.core,0);s.length;){const l=r[0],c=a();if(l>n[c])continue;const h=l+gu(t,c);for(const u of Tl(i,c))u===e||h>=n[u]||!Al(i,u)||(n[u]=h,o(u,h))}return n}function _u(i,t,e,n,s=-1){let r=-1,o=1/0;for(const a of Tl(i,n)){if(a===s||!Al(i,a)||t[a]===1/0)continue;const l=t[a]+gu(e,a);l<o-1e-9&&(o=l,r=a)}return r}function go(i){i.field=vu(i)}function ir(i,t){const e=t?t.r*i.w+t.c:-1,n=Cl(i,t?[...i.towers,{...t,level:0}]:i.towers),s=t?vu(i,n,e):i.field;return{roads:i.spawns.map(o=>{const a=[o];let l=o;for(;l!==i.core&&a.length<=i.w*i.h;){if(l=_u(i,s,n,l,e),l<0)return[];a.push(l)}return a}),danger:n}}function fc(i,t,e){return ir(i,e).roads[i.spawns.indexOf(t)]}function vo(i,t,e,n,s=!1){if(i.phase==="won"||i.phase==="lost")return"Battle is over";if(e<0||n<0||e>=i.w||n>=i.h)return"Off the island";const r=n*i.w+e;if(i.tiles[r]!==1||r===i.core||i.spawns.includes(r))return"Cannot build here";if(i.at[r])return"Occupied";const o=i.enemies.filter(c=>!ge[c.kind].flies);if(o.some(c=>c.next===r||Math.floor(c.x)===e&&Math.floor(c.y)===n))return"Enemy in the way";const a=new Uint8Array(i.w*i.h),l=[i.core];for(a[i.core]=1;l.length;)for(const c of Tl(i,l.pop()))a[c]||c===r||!Al(i,c)||(a[c]=1,l.push(c));return i.spawns.some(c=>!a[c])||o.some(c=>!a[c.next])?"The road must stay open":!s&&i.gold<Ee[t].cost[0]?"Not enough gold":null}function ba(i,t,e,n){const s=vo(i,t,e,n);if(s)return s;const r=Ee[t].cost[0],o={id:i.nextId++,kind:t,c:e,r:n,level:0,cd:.2,spent:r,fresh:i.phase==="build",aim:Math.PI};return i.gold-=r,i.towers.push(o),i.at[n*i.w+e]=o,go(i),i.events.push({type:"build",tower:o}),null}const Rl=i=>Ee[i.kind].cost[i.level+1]??null,Pl=i=>i.fresh?i.spent:Math.floor(i.spent*.7);function Ea(i,t){if(i.phase==="won"||i.phase==="lost")return"Battle is over";const e=Rl(t);return e===null?"Fully upgraded":i.gold<e?"Not enough gold":(i.gold-=e,t.spent+=e,t.level++,go(i),i.events.push({type:"upgrade",tower:t}),null)}function xu(i,t){if(i.phase==="won"||i.phase==="lost"||!i.towers.includes(t))return"Battle is over";if(t.kind==="wall"&&i.phase==="wave")return"Walls are locked during a wave";const e=Pl(t);return i.gold+=e,i.towers.splice(i.towers.indexOf(t),1),i.at[t.r*i.w+t.c]=null,go(i),i.events.push({type:"sell",tower:t,refund:e}),null}const Mu=i=>i.phase==="build"&&i.wave>0&&!i.noBonus?Math.ceil(i.timer)*2:0;function yu(i){if(i.phase!=="build")return;const t=Mu(i);i.gold+=t;const e=Tn[i.wave];i.queue=[],e.forEach(n=>{for(let s=0;s<n.count;s++)i.queue.push({t:(n.delay??0)+s*n.gap,kind:n.kind,spawn:i.spawns[s%i.spawns.length]})}),i.queue.sort((n,s)=>n.t-s.t),i.wave++,i.phase="wave",i.waveTime=0,i.towers.forEach(n=>{n.fresh=!1}),i.events.push({type:"waveStart",wave:i.wave,bonus:t})}function Su(i,t,e,n,s){const r=ge[t],o=Math.round(r.hp*i.island.hpMul*Vf[i.wave-1]),a={id:i.nextId++,kind:t,x:e,y:n,hp:o,maxHp:o,next:s,slow:0,slowT:0,remaining:999,heading:0};return i.enemies.push(a),i.events.push({type:"spawn",enemy:a}),a}function so(i,t,e,n,s=!1){if(t.hp<=0)return;const r=ge[t.kind];if(t.hp-=s?e:Math.max(1,e-r.armor),!(t.hp>0)&&(i.kills++,i.gold+=r.bounty,i.enemies.splice(i.enemies.indexOf(t),1),i.events.push({type:"death",enemy:t,bounty:r.bounty,from:n}),r.splits))for(let o=0;o<r.splits;o++){const a=(o-(r.splits-1)/2)*.18;Su(i,"mote",t.x+a,t.y-a,t.next)}}function $f(i,t,e){const n=ge[t.kind];let s=n.speed*(t.slowT>0?1-t.slow*(n.boss?.5:1):1)*gn;const r=Yr(i,i.core),o=$r(i,i.core);if(n.flies){const a=Math.hypot(r-t.x,o-t.y);return t.heading=Math.atan2(o-t.y,r-t.x),a<=s?!0:(t.x+=(r-t.x)/a*s,t.y+=(o-t.y)/a*s,t.remaining=a*1.2,!1)}for(;s>0;){const a=Yr(i,t.next),l=$r(i,t.next),c=Math.hypot(a-t.x,l-t.y);if(c>1e-6&&(t.heading=Math.atan2(l-t.y,a-t.x)),c<=s){if(t.x=a,t.y=l,s-=c,t.next===i.core)return!0;const h=_u(i,i.field,e,t.next);if(h<0)break;t.next=h}else t.x+=(a-t.x)/c*s,t.y+=(l-t.y)/c*s,s=0}return t.remaining=i.field[t.next]+Math.hypot(Yr(i,t.next)-t.x,$r(i,t.next)-t.y),!1}function jf(i,t,e){const n=t.c+.5,s=t.r+.5,r=Ee[t.kind].air;return i.enemies.filter(o=>(r||!ge[o.kind].flies)&&Math.hypot(o.x-n,o.y-s)<=e.range).sort((o,a)=>o.remaining-a.remaining||o.id-a.id)}function Kf(i,t){const e=Ee[t.kind].levels[t.level],n=jf(i,t,e);if(!n.length)return;const s=t.c+.5,r=t.r+.5,o=n[0];if(t.cd=e.cooldown,t.aim=Math.atan2(o.y-r,o.x-s),t.kind==="frost"){for(const a of n)a.slow=a.slowT>0?Math.max(a.slow,e.slow):e.slow,a.slowT=e.cooldown+.15,so(i,a,e.damage,{x:s,y:r,force:.2},!0);i.events.push({type:"pulse",tower:t})}else if(t.kind==="arc"){const a=[o];for(;a.length<e.chain;){const l=a[a.length-1];let c=null,h=1.7;for(const u of i.enemies){if(a.includes(u))continue;const f=Math.hypot(u.x-l.x,u.y-l.y);f<h&&(h=f,c=u)}if(!c)break;a.push(c)}i.events.push({type:"arc",tower:t,points:a.map(l=>({id:l.id,x:l.x,y:l.y,flies:!!ge[l.kind].flies}))}),a.forEach((l,c)=>so(i,l,e.damage*Math.pow(.82,c),{x:s,y:r,force:.35},!0))}else{const a=t.kind==="mortar",l=a?.7:Math.hypot(o.x-s,o.y-r)/14;i.shots.push({id:i.nextId++,kind:a?"mortar":"bolt",x0:s,y0:r,x1:o.x,y1:o.y,t:0,dur:Math.max(l,gn),damage:e.damage,splash:e.splash??0,target:o.id}),i.events.push({type:"shot",tower:t,x:o.x,y:o.y})}}function Zf(i){if(i.phase==="won"||i.phase==="lost")return;if(i.tick++,i.phase==="build"){i.timer-=gn,i.timer<=0&&yu(i);return}for(i.waveTime+=gn;i.queue.length&&i.queue[0].t<=i.waveTime;){const e=i.queue.shift();Su(i,e.kind,Yr(i,e.spawn),$r(i,e.spawn),e.spawn)}const t=Cl(i);for(const e of[...i.enemies])e.slowT>0&&(e.slowT-=gn),$f(i,e,t)&&(i.enemies.splice(i.enemies.indexOf(e),1),i.lives=Math.max(0,i.lives-ge[e.kind].leak),i.events.push({type:"leak",enemy:e}));if(i.lives<=0){i.phase="lost",i.events.push({type:"lost"});return}for(const e of i.enemies){const n=ge[e.kind].heals;if(n)for(const s of i.enemies)s!==e&&Math.hypot(s.x-e.x,s.y-e.y)<1.7&&(s.hp=Math.min(s.maxHp,s.hp+n*i.island.hpMul*gn))}for(const e of i.towers)e.kind!=="wall"&&(e.cd-=gn,e.cd<=0&&Kf(i,e));for(const e of[...i.shots]){e.t+=gn;const n=i.enemies.find(s=>s.id===e.target);if(e.kind==="bolt"&&n&&(e.x1=n.x,e.y1=n.y),!(e.t<e.dur)){if(i.shots.splice(i.shots.indexOf(e),1),e.kind==="mortar"){i.events.push({type:"explode",x:e.x1,y:e.y1,radius:e.splash});for(const s of[...i.enemies])!ge[s.kind].flies&&Math.hypot(s.x-e.x1,s.y-e.y1)<=e.splash&&so(i,s,e.damage,{x:e.x1,y:e.y1,force:1})}else if(n){const s={x:e.x0,y:e.y0,force:.5};i.events.push({type:"hit",enemy:n,from:s}),so(i,n,e.damage,s)}}}if(!i.queue.length&&!i.enemies.length){const e=60+i.wave*20;i.gold+=e,i.shots=[],i.events.push({type:"waveEnd",wave:i.wave,bonus:e}),i.wave>=Tn.length?(i.phase="won",i.events.push({type:"won"})):(i.phase="build",i.timer=qf,i.noBonus=!1)}}function Jf(i){const t=i.kills*4,e=i.towers.reduce((n,s)=>n+Pl(s),i.gold);return i.phase==="won"?t+i.lives*75+e*2+1e3*(i.islandIndex+1):t}const dc=["bolt","mortar","bolt","arc","mortar","bolt","frost","arc","bolt","mortar"],Qf=28,pc=[{from:.38,to:.54,share:1},{from:.54,to:.74,share:1.1},{from:.74,to:1,share:.9}];function wu(i,t){const e=Math.min(...i.spawns.map(s=>s%i.w)),n=i.core%i.w;return(t-e)/(n-e)}function td(i){const t=pc.map(e=>i.towers.reduce((n,s)=>{const r=wu(i,s.c);return s.kind!=="wall"&&r>=e.from&&r<e.to?n+s.spent:n},0)/e.share);return pc.map((e,n)=>({belt:e,spent:t[n]})).sort((e,n)=>e.spent-n.spent).map(e=>e.belt)}function bu(i){const t=new Map;for(const e of ir(i).roads.flat())t.set(e,(t.get(e)??0)+1);for(const e of i.spawns){const n=e%i.w,s=Math.floor(e/i.w),r=i.core%i.w,o=Math.floor(i.core/i.w),a=Math.max(Math.abs(r-n),Math.abs(o-s));for(let l=0;l<=a;l++){const c=Math.round(s+(o-s)*l/a)*i.w+Math.round(n+(r-n)*l/a);t.set(c,(t.get(c)??0)+.3)}}return t}function Eu(i,t,e,n,s){let r=0;for(const[o,a]of t)Math.hypot(o%i.w-e,Math.floor(o/i.w)-n)<=s&&(r+=a);return r}function Tu({roads:i,danger:t}){const e=i.map(n=>n.reduce((s,r)=>s+Math.min(t[r],160),0));return e.reduce((n,s)=>n+s,0)+(e.length>1?Math.min(...e)*3:0)}function ed(i,t,e){const n=bu(i),s=Ee[t].levels[0].range,r=[];for(let c=0;c<i.h;c++)for(let h=0;h<i.w;h++){if(i.tiles[c*i.w+h]!==1||i.at[c*i.w+h])continue;const u=wu(i,h);if(u<e.from||u>=e.to)continue;const f=Eu(i,n,h,c,s+.5);f&&r.push({c:h,r:c,score:f})}r.sort((c,h)=>h.score-c.score||c.r-h.r||c.c-h.c);let o=null,a=-1/0,l=0;for(const c of r){if(l>=36)break;if(vo(i,t,c.c,c.r,!0)!==null)continue;l++;let h=Tu(ir(i,{kind:t,c:c.c,r:c.r}))+c.score*4;for(const u of i.towers)u.kind!=="wall"&&Math.hypot(u.c-c.c,u.r-c.r)<2.5&&(h+=25);h>a&&(a=h,o={c:c.c,r:c.r})}return o}function nd(i){const t=ir(i),e=l=>l.reduce((c,h)=>c+h.length,0),n=l=>e(l.roads)*30+Tu(l),s=n(t);let r=null,o=60;const a=new Set(t.roads.flat());for(const l of a){const c=l%i.w,h=Math.floor(l/i.w);if(vo(i,"wall",c,h,!0)!==null)continue;const f=n(ir(i,{kind:"wall",c,r:h}))-s;f>o&&(o=f,r={c,r:h})}return r}function id(i){if(i.phase==="won"||i.phase==="lost")return;const t=i.towers.filter(c=>c.kind!=="wall"),e=i.towers.length-t.length;if(t.length>=3&&e<2+i.wave*2&&i.gold>=60&&i.phase==="build"){const c=nd(i);if(c){ba(i,"wall",c.c,c.r);return}}const n=bu(i),s=c=>Eu(i,n,c.c,c.r,Ee[c.kind].levels[c.level].range),r=t.filter(c=>Rl(c)!==null).sort((c,h)=>c.level-h.level||s(h)-s(c));if(r.length>0&&(t.length>=Qf||sd(t)<(t.length-5)*.8)){Ea(i,r[0]);return}const a=dc[t.length%dc.length];if(i.gold<Ee[a].cost[0])return;let l=null;for(const c of td(i))if(l=ed(i,a,c))break;if(l)ba(i,a,l.c,l.r);else if(r.length)Ea(i,r[0]);else{const c=i.towers.find(h=>h.kind==="wall");c&&xu(i,c)}}const sd=i=>i.reduce((t,e)=>t+e.level,0);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dl="170",rd=0,mc=1,od=2,Au=1,Cu=2,Bn=3,gi=0,Ge=1,we=2,Wn=0,ms=1,_s=2,gc=3,vc=4,ad=5,Di=100,ld=101,cd=102,hd=103,ud=104,fd=200,dd=201,pd=202,md=203,Ta=204,Aa=205,gd=206,vd=207,_d=208,xd=209,Md=210,yd=211,Sd=212,wd=213,bd=214,Ca=0,Ra=1,Pa=2,xs=3,Da=4,La=5,Ua=6,Ia=7,Ru=0,Ed=1,Td=2,pi=0,Ad=1,Cd=2,Rd=3,Pu=4,Pd=5,Dd=6,Ld=7,Du=300,Ms=301,ys=302,Na=303,Fa=304,_o=306,sr=1e3,Ni=1001,Oa=1002,en=1003,Ud=1004,Mr=1005,cn=1006,Ro=1007,fi=1008,Yn=1009,Lu=1010,Uu=1011,rr=1012,Ll=1013,zi=1014,An=1015,Sn=1016,Ul=1017,Il=1018,Ss=1020,Iu=35902,Nu=1021,Fu=1022,Mn=1023,Ou=1024,zu=1025,gs=1026,ws=1027,Nl=1028,Fl=1029,Bu=1030,Ol=1031,zl=1033,jr=33776,Kr=33777,Zr=33778,Jr=33779,za=35840,Ba=35841,ka=35842,Ha=35843,Ga=36196,Va=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,$a=37811,ja=37812,Ka=37813,Za=37814,Ja=37815,Qa=37816,tl=37817,el=37818,nl=37819,il=37820,sl=37821,Qr=36492,rl=36494,ol=36495,ku=36283,al=36284,ll=36285,cl=36286,Id=3200,Nd=3201,Hu=0,Fd=1,ui="",Je="srgb",Rs="srgb-linear",xo="linear",se="srgb",Gi=7680,_c=519,Od=512,zd=513,Bd=514,Gu=515,kd=516,Hd=517,Gd=518,Vd=519,xc=35044,Mc=35048,yc="300 es",Gn=2e3,ro=2001;class Ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Po=Math.PI/180,hl=180/Math.PI;function hr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function Wd(i,t){return(i%t+t)%t}function Do(i,t,e){return(1-e)*i+e*t}function Os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function We(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,s,r,o,a,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],w=s[1],b=s[4],M=s[7],U=s[2],T=s[5],A=s[8];return r[0]=o*v+a*w+l*U,r[3]=o*m+a*b+l*T,r[6]=o*d+a*M+l*A,r[1]=c*v+h*w+u*U,r[4]=c*m+h*b+u*T,r[7]=c*d+h*M+u*A,r[2]=f*v+p*w+g*U,r[5]=f*m+p*b+g*T,r[8]=f*d+p*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lo=new kt;function Vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){const i=oo("canvas");return i.style.display="block",i}const Sc={};function qs(i){i in Sc||(Sc[i]=!0,console.warn(i))}function qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Yd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $d(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?xo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const wc=[.64,.33,.3,.6,.15,.06],bc=[.2126,.7152,.0722],Ec=[.3127,.329],Tc=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Rs]:{primaries:wc,whitePoint:Ec,transfer:xo,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:bc,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:wc,whitePoint:Ec,transfer:se,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:bc,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});let Vi;class jd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=oo("canvas")),Vi.width=t.width,Vi.height=t.height;const n=Vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kd=0;class Wu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uo(s[o].image)):r.push(Uo(s[o]))}else r=Uo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zd=0;class Ne extends Ps{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=Ni,s=Ni,r=cn,o=fi,a=Mn,l=Yn,c=Ne.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=hr(),this.name="",this.source=new Wu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Du;Ne.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,s=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(p+1)/2,U=(d+1)/2,T=(h+f)/4,A=(u+v)/4,L=(g+m)/4;return b>M&&b>U?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=A/n):M>U?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=L/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=A/r,s=L/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jd extends Ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ne(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qe extends Jd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xu extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qd extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ye{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-a;const d=l*f+c*p+h*g+u*v,w=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const U=Math.sqrt(b),T=Math.atan2(U,d*w);m=Math.sin(m*T)/U,a=Math.sin(a*T)/U}const M=a*w;if(l=l*m+f*M,c=c*m+p*M,h=h*m+g*M,u=u*m+v*M,m===1-a){const U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Io.copy(this).projectOnVector(t),this.sub(Io)}reflect(t){return this.sub(Io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Io=new R,Cc=new Ye;class _i{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(t.matrixWorld),this.union(yr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Sr.subVectors(this.max,zs),Wi.subVectors(t.a,zs),Xi.subVectors(t.b,zs),qi.subVectors(t.c,zs),Jn.subVectors(Xi,Wi),Qn.subVectors(qi,Xi),Mi.subVectors(Wi,qi);let e=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-Mi.z,Mi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,Mi.z,0,-Mi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-Mi.y,Mi.x,0];return!No(e,Wi,Xi,qi,Sr)||(e=[1,0,0,0,1,0,0,0,1],!No(e,Wi,Xi,qi,Sr))?!1:(wr.crossVectors(Jn,Qn),e=[wr.x,wr.y,wr.z],No(e,Wi,Xi,qi,Sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const In=[new R,new R,new R,new R,new R,new R,new R,new R],dn=new R,yr=new _i,Wi=new R,Xi=new R,qi=new R,Jn=new R,Qn=new R,Mi=new R,zs=new R,Sr=new R,wr=new R,yi=new R;function No(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yi.fromArray(i,r);const a=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=t.dot(yi),c=e.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const tp=new _i,Bs=new R,Fo=new R;class Ds{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(Fo)),this.expandByPoint(Bs.copy(t.center).sub(Fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new R,Oo=new R,br=new R,ti=new R,zo=new R,Er=new R,Bo=new R;class Bl{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oo.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(Oo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(br),a=ti.dot(this.direction),l=-ti.dot(br),c=ti.lengthSq(),h=Math.abs(1-o*o);let u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oo).addScaledVector(br,f),p}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){zo.subVectors(e,t),Er.subVectors(n,t),Bo.crossVectors(zo,Er);let o=this.direction.dot(Bo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,t);const l=a*this.direction.dot(Er.crossVectors(ti,Er));if(l<0)return null;const c=a*this.direction.dot(zo.cross(ti));if(c<0||l+c>o)return null;const h=-a*ti.dot(Bo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(t,e,n,s,r,o,a,l,c,h,u,f,p,g,v,m){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),o=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){const s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),ei.crossVectors(n,je),ei.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),ei.crossVectors(n,je)),ei.normalize(),Tr.crossVectors(je,ei),s[0]=ei.x,s[4]=Tr.x,s[8]=je.x,s[1]=ei.y,s[5]=Tr.y,s[9]=je.y,s[2]=ei.z,s[6]=Tr.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],w=n[3],b=n[7],M=n[11],U=n[15],T=s[0],A=s[4],L=s[8],S=s[12],x=s[1],D=s[5],C=s[9],P=s[13],B=s[2],X=s[6],H=s[10],$=s[14],V=s[3],at=s[7],q=s[11],Z=s[15];return r[0]=o*T+a*x+l*B+c*V,r[4]=o*A+a*D+l*X+c*at,r[8]=o*L+a*C+l*H+c*q,r[12]=o*S+a*P+l*$+c*Z,r[1]=h*T+u*x+f*B+p*V,r[5]=h*A+u*D+f*X+p*at,r[9]=h*L+u*C+f*H+p*q,r[13]=h*S+u*P+f*$+p*Z,r[2]=g*T+v*x+m*B+d*V,r[6]=g*A+v*D+m*X+d*at,r[10]=g*L+v*C+m*H+d*q,r[14]=g*S+v*P+m*$+d*Z,r[3]=w*T+b*x+M*B+U*V,r[7]=w*A+b*D+M*X+U*at,r[11]=w*L+b*C+M*H+U*q,r[15]=w*S+b*P+M*$+U*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+v*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],w=u*m*c-v*f*c+v*l*p-a*m*p-u*l*d+a*f*d,b=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,M=h*v*c-g*u*c+g*a*p-o*v*p-h*a*d+o*u*d,U=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,T=e*w+n*b+s*M+r*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=w*A,t[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*A,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*d+n*l*d)*A,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*A,t[4]=b*A,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*A,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*A,t[8]=M*A,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*d-e*u*d)*A,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*d+e*a*d)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*A,t[12]=U*A,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*A,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,v=o*h,m=o*u,d=a*u,w=l*c,b=l*h,M=l*u,U=n.x,T=n.y,A=n.z;return s[0]=(1-(v+d))*U,s[1]=(p+M)*U,s[2]=(g-b)*U,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+d))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(g+b)*A,s[9]=(m-w)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Yi.set(s[0],s[1],s[2]).length();const o=Yi.set(s[4],s[5],s[6]).length(),a=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);const c=1/r,h=1/o,u=1/a;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Gn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,g;if(a===Gn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ro)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,p=(n+s)*h;let g,v;if(a===Gn)g=(o+r)*u,v=-2*u;else if(a===ro)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Yi=new R,pn=new qt,ep=new R(0,0,0),np=new R(1,1,1),ei=new R,Tr=new R,je=new R,Rc=new qt,Pc=new Ye;class Fe{constructor(t=0,e=0,n=0,s=Fe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fe.DEFAULT_ORDER="XYZ";class kl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ip=0;const Dc=new R,$i=new Ye,Fn=new qt,Ar=new R,ks=new R,sp=new R,rp=new Ye,Lc=new R(1,0,0),Uc=new R(0,1,0),Ic=new R(0,0,1),Nc={type:"added"},op={type:"removed"},ji={type:"childadded",child:null},ko={type:"childremoved",child:null};class Te extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new R,e=new Fe,n=new Ye,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new kt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Uc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Dc.copy(t).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Uc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ar.copy(t):Ar.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(ks,Ar,this.up):Fn.lookAt(Ar,ks,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Fn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Te.DEFAULT_UP=new R(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new R,On=new R,Ho=new R,zn=new R,Ki=new R,Zi=new R,Fc=new R,Go=new R,Vo=new R,Wo=new R,Xo=new ie,qo=new ie,Yo=new ie;class xn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),On.subVectors(n,e),Ho.subVectors(t,e);const o=mn.dot(mn),a=mn.dot(On),l=mn.dot(Ho),c=On.dot(On),h=On.dot(Ho),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(o,zn.y),l.addScaledVector(a,zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),Xo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,n),Yo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xo,r.x),o.addScaledVector(qo,r.y),o.addScaledVector(Yo,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),On.subVectors(t,e),mn.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),mn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ki.subVectors(s,n),Zi.subVectors(r,n),Go.subVectors(t,n);const l=Ki.dot(Go),c=Zi.dot(Go);if(l<=0&&c<=0)return e.copy(n);Vo.subVectors(t,s);const h=Ki.dot(Vo),u=Zi.dot(Vo);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ki,o);Wo.subVectors(t,r);const p=Ki.dot(Wo),g=Zi.dot(Wo);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Zi,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Fc.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Fc,a);const d=1/(m+v+f);return o=v*d,a=f*d,e.copy(n).addScaledVector(Ki,o).addScaledVector(Zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function $o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Wd(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$o(o,r,t+1/3),this.g=$o(o,r,t),this.b=$o(o,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const n=qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Jt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Xe(Ie.r*255,0,255))*65536+Math.round(Xe(Ie.g*255,0,255))*256+Math.round(Xe(Ie.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Je){Jt.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,s=Ie.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Cr);const n=Do(ni.h,Cr.h,e),s=Do(ni.s,Cr.s,e),r=Do(ni.l,Cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new ht;ht.NAMES=qu;let ap=0;class Ls extends Ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=hr(),this.name="",this.blending=ms,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Aa,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==Aa&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qe extends Ls{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new R,Rr=new Pt;class ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rr.fromBufferAttribute(this,e),Rr.applyMatrix3(t),this.setXY(e,Rr.x,Rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Os(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Os(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Os(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}}class Yu extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $u extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let lp=0;const on=new qt,jo=new Te,Ji=new R,Ke=new _i,Hs=new _i,Re=new R;class de extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vu(t)?$u:Yu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return jo.lookAt(t),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(Ke.min,Hs.min),Ke.expandByPoint(Re),Re.addVectors(Ke.max,Hs.max),Ke.expandByPoint(Re)):(Ke.expandByPoint(Hs.min),Ke.expandByPoint(Hs.max))}Ke.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Re.fromBufferAttribute(a,c),l&&(Ji.fromBufferAttribute(t,c),Re.add(Ji)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new R,l[L]=new R;const c=new R,h=new R,u=new R,f=new Pt,p=new Pt,g=new Pt,v=new R,m=new R;function d(L,S,x){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),a[L].add(v),a[S].add(v),a[x].add(v),l[L].add(m),l[S].add(m),l[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,S=w.length;L<S;++L){const x=w[L],D=x.start,C=x.count;for(let P=D,B=D+C;P<B;P+=3)d(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const b=new R,M=new R,U=new R,T=new R;function A(L){U.fromBufferAttribute(s,L),T.copy(U);const S=a[L];b.copy(S),b.sub(U.multiplyScalar(U.dot(S))).normalize(),M.crossVectors(T,S);const D=M.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,D)}for(let L=0,S=w.length;L<S;++L){const x=w[L],D=x.start,C=x.count;for(let P=D,B=D+C;P<B;P+=3)A(t.getX(P+0)),A(t.getX(P+1)),A(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new de,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Oc=new qt,Si=new Bl,Pr=new Ds,zc=new R,Dr=new R,Lr=new R,Ur=new R,Ko=new R,Ir=new R,Bc=new R,Nr=new R;class Vt extends Te{constructor(t=new de,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ko.fromBufferAttribute(u,t),o?Ir.addScaledVector(Ko,h):Ir.addScaledVector(Ko.sub(e),h))}e.add(Ir)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Pr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Pr,zc)===null||Si.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(Oc.copy(r).invert(),Si.copy(t.ray).applyMatrix4(Oc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,U=b;M<U;M+=3){const T=a.getX(M),A=a.getX(M+1),L=a.getX(M+2);s=Fr(this,d,t,n,c,h,u,T,A,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const w=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=Fr(this,o,t,n,c,h,u,w,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,U=b;M<U;M+=3){const T=M,A=M+1,L=M+2;s=Fr(this,d,t,n,c,h,u,T,A,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const w=m,b=m+1,M=m+2;s=Fr(this,o,t,n,c,h,u,w,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function cp(i,t,e,n,s,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;Nr.copy(a),Nr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Nr);return c<e.near||c>e.far?null:{distance:c,point:Nr.clone(),object:i}}function Fr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Dr),i.getVertexPosition(l,Lr),i.getVertexPosition(c,Ur);const h=cp(i,t,e,n,Dr,Lr,Ur,Bc);if(h){const u=new R;xn.getBarycoord(Bc,Dr,Lr,Ur,u),s&&(h.uv=xn.getInterpolatedAttribute(s,a,l,c,u,new Pt)),r&&(h.uv1=xn.getInterpolatedAttribute(r,a,l,c,u,new Pt)),o&&(h.normal=xn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new R,materialIndex:0};xn.getNormal(Dr,Lr,Ur,f.normal),h.face=f,h.barycoord=u}return h}class Dn extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(v,m,d,w,b,M,U,T,A,L,S){const x=M/A,D=U/L,C=M/2,P=U/2,B=T/2,X=A+1,H=L+1;let $=0,V=0;const at=new R;for(let q=0;q<H;q++){const Z=q*D-P;for(let _t=0;_t<X;_t++){const ut=_t*x-C;at[v]=ut*w,at[m]=Z*b,at[d]=B,c.push(at.x,at.y,at.z),at[v]=0,at[m]=0,at[d]=T>0?1:-1,h.push(at.x,at.y,at.z),u.push(_t/A),u.push(1-q/L),$+=1}}for(let q=0;q<L;q++)for(let Z=0;Z<A;Z++){const _t=f+Z+X*q,ut=f+Z+X*(q+1),z=f+(Z+1)+X*(q+1),j=f+(Z+1)+X*q;l.push(_t,ut,j),l.push(ut,z,j),V+=6}a.addGroup(p,V,S),p+=V,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){const t={};for(let e=0;e<i.length;e++){const n=bs(i[e]);for(const s in n)t[s]=n[s]}return t}function hp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ju(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const ao={clone:bs,merge:ze};var up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xe extends Ls{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ku extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new R,kc=new Pt,Hc=new Pt;class an extends Ku{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,kc,Hc),e.subVectors(Hc,kc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qi=-90,ts=1;class dp extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(Qi,ts,t,e);s.layers=this.layers,this.add(s);const r=new an(Qi,ts,t,e);r.layers=this.layers,this.add(r);const o=new an(Qi,ts,t,e);o.layers=this.layers,this.add(o);const a=new an(Qi,ts,t,e);a.layers=this.layers,this.add(a);const l=new an(Qi,ts,t,e);l.layers=this.layers,this.add(l);const c=new an(Qi,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Zu extends Ne{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pp extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Wn});r.uniforms.tEquirect.value=e;const o=new Vt(s,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=cn),new dp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Zo=new R,mp=new R,gp=new kt;class li{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Zo.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Zo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gp.getNormalMatrix(t),s=this.coplanarPoint(Zo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Ds,Or=new R;class Hl{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],w=s[13],b=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,m-p,M-d).normalize(),n[1].setComponents(l+r,f+c,m+p,M+d).normalize(),n[2].setComponents(l+o,f+h,m+g,M+w).normalize(),n[3].setComponents(l-o,f-h,m-g,M-w).normalize(),n[4].setComponents(l-a,f-u,m-v,M-b).normalize(),e===Gn)n[5].setComponents(l+a,f+u,m+v,M+b).normalize();else if(e===ro)n[5].setComponents(a,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Or.x=s.normal.x>0?t.max.x:t.min.x,Or.y=s.normal.y>0?t.max.y:t.min.y,Or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ju(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class hn extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const w=d*f-o;for(let b=0;b<c;b++){const M=b*u-r;g.push(M,-w,0),v.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){const b=w+c*d,M=w+c*(d+1),U=w+1+c*(d+1),T=w+1+c*d;p.push(b,M,T),p.push(M,U,T)}this.setIndex(p),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,z0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,G0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,W0=`#define TOON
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
}`,X0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:_p,alphahash_pars_fragment:xp,alphamap_fragment:Mp,alphamap_pars_fragment:yp,alphatest_fragment:Sp,alphatest_pars_fragment:wp,aomap_fragment:bp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Cp,beginnormal_vertex:Rp,bsdfs:Pp,iridescence_fragment:Dp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:zp,color_pars_vertex:Bp,color_vertex:kp,common:Hp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:$p,colorspace_pars_fragment:jp,envmap_fragment:Kp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:fm,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:vm,lights_fragment_maps:_m,lights_fragment_end:xm,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:wm,map_fragment:bm,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Pm,morphcolor_vertex:Dm,morphnormal_vertex:Lm,morphtarget_pars_vertex:Um,morphtarget_vertex:Im,normal_fragment_begin:Nm,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:zm,normal_vertex:Bm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:$m,dithering_fragment:jm,dithering_pars_fragment:Km,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:t0,shadowmap_vertex:e0,shadowmask_pars_fragment:n0,skinbase_vertex:i0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:o0,specularmap_fragment:a0,specularmap_pars_fragment:l0,tonemapping_fragment:c0,tonemapping_pars_fragment:h0,transmission_fragment:u0,transmission_pars_fragment:f0,uv_pars_fragment:d0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:v0,background_frag:_0,backgroundCube_vert:x0,backgroundCube_frag:M0,cube_vert:y0,cube_frag:S0,depth_vert:w0,depth_frag:b0,distanceRGBA_vert:E0,distanceRGBA_frag:T0,equirect_vert:A0,equirect_frag:C0,linedashed_vert:R0,linedashed_frag:P0,meshbasic_vert:D0,meshbasic_frag:L0,meshlambert_vert:U0,meshlambert_frag:I0,meshmatcap_vert:N0,meshmatcap_frag:F0,meshnormal_vert:O0,meshnormal_frag:z0,meshphong_vert:B0,meshphong_frag:k0,meshphysical_vert:H0,meshphysical_frag:G0,meshtoon_vert:V0,meshtoon_frag:W0,points_vert:X0,points_frag:q0,shadow_vert:Y0,shadow_frag:$0,sprite_vert:j0,sprite_frag:K0},lt={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},En={basic:{uniforms:ze([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ze([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ht(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ze([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ze([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ze([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new ht(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ze([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ze([lt.points,lt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ze([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ze([lt.common,lt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ze([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ze([lt.sprite,lt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:ze([lt.common,lt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:ze([lt.lights,lt.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};En.physical={uniforms:ze([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const zr={r:0,b:0,g:0},bi=new Fe,Z0=new qt;function J0(i,t,e,n,s,r,o){const a=new ht(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function v(w){let b=!1;const M=g(w);M===null?d(a,l):M&&M.isColor&&(d(M,1),b=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,b){const M=g(b);M&&(M.isCubeTexture||M.mapping===_o)?(h===void 0&&(h=new Vt(new Dn(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:bs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bi.copy(b.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(bi)),h.material.toneMapped=Jt.getTransfer(M.colorSpace)!==se,(u!==M||f!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Vt(new hn(2,2),new xe({name:"BackgroundMaterial",uniforms:bs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(M.colorSpace)!==se,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,b){w.getRGB(zr,ju(i)),n.buffers.color.setClear(zr.r,zr.g,zr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(a,l)},render:v,addToRenderList:m}}function Q0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(x,D,C,P,B){let X=!1;const H=u(P,C,D);r!==H&&(r=H,c(r.object)),X=p(x,P,C,B),X&&g(x,P,C,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(x,D,C,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,D,C){const P=C.wireframe===!0;let B=n[x.id];B===void 0&&(B={},n[x.id]=B);let X=B[D.id];X===void 0&&(X={},B[D.id]=X);let H=X[P];return H===void 0&&(H=f(l()),X[P]=H),H}function f(x){const D=[],C=[],P=[];for(let B=0;B<e;B++)D[B]=0,C[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:P,object:x,attributes:{},index:null}}function p(x,D,C,P){const B=r.attributes,X=D.attributes;let H=0;const $=C.getAttributes();for(const V in $)if($[V].location>=0){const q=B[V];let Z=X[V];if(Z===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor)),q===void 0||q.attribute!==Z||Z&&q.data!==Z.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function g(x,D,C,P){const B={},X=D.attributes;let H=0;const $=C.getAttributes();for(const V in $)if($[V].location>=0){let q=X[V];q===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(q=x.instanceColor));const Z={};Z.attribute=q,q&&q.data&&(Z.data=q.data),B[V]=Z,H++}r.attributes=B,r.attributesNum=H,r.index=P}function v(){const x=r.newAttributes;for(let D=0,C=x.length;D<C;D++)x[D]=0}function m(x){d(x,0)}function d(x,D){const C=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;C[x]=1,P[x]===0&&(i.enableVertexAttribArray(x),P[x]=1),B[x]!==D&&(i.vertexAttribDivisor(x,D),B[x]=D)}function w(){const x=r.newAttributes,D=r.enabledAttributes;for(let C=0,P=D.length;C<P;C++)D[C]!==x[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function b(x,D,C,P,B,X,H){H===!0?i.vertexAttribIPointer(x,D,C,B,X):i.vertexAttribPointer(x,D,C,P,B,X)}function M(x,D,C,P){v();const B=P.attributes,X=C.getAttributes(),H=D.defaultAttributeValues;for(const $ in X){const V=X[$];if(V.location>=0){let at=B[$];if(at===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(at=x.instanceColor)),at!==void 0){const q=at.normalized,Z=at.itemSize,_t=t.get(at);if(_t===void 0)continue;const ut=_t.buffer,z=_t.type,j=_t.bytesPerElement,ot=z===i.INT||z===i.UNSIGNED_INT||at.gpuType===Ll;if(at.isInterleavedBufferAttribute){const nt=at.data,Rt=nt.stride,Ut=at.offset;if(nt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<V.locationSize;Wt++)d(V.location+Wt,nt.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Wt=0;Wt<V.locationSize;Wt++)m(V.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Wt=0;Wt<V.locationSize;Wt++)b(V.location+Wt,Z/V.locationSize,z,q,Rt*j,(Ut+Z/V.locationSize*Wt)*j,ot)}else{if(at.isInstancedBufferAttribute){for(let nt=0;nt<V.locationSize;nt++)d(V.location+nt,at.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let nt=0;nt<V.locationSize;nt++)m(V.location+nt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let nt=0;nt<V.locationSize;nt++)b(V.location+nt,Z/V.locationSize,z,q,Z*j,Z/V.locationSize*nt*j,ot)}}else if(H!==void 0){const q=H[$];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(V.location,q);break;case 3:i.vertexAttrib3fv(V.location,q);break;case 4:i.vertexAttrib4fv(V.location,q);break;default:i.vertexAttrib1fv(V.location,q)}}}}w()}function U(){L();for(const x in n){const D=n[x];for(const C in D){const P=D[C];for(const B in P)h(P[B].object),delete P[B];delete D[C]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const D=n[x.id];for(const C in D){const P=D[C];for(const B in P)h(P[B].object),delete P[B];delete D[C]}delete n[x.id]}function A(x){for(const D in n){const C=n[D];if(C[x.id]===void 0)continue;const P=C[x.id];for(const B in P)h(P[B].object),delete P[B];delete C[x.id]}}function L(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function tg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Yn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==An&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:U,maxSamples:T}}function ng(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new li,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:n,b=w*4;let M=d.clippingState||null;l.value=M,M=h(g,f,b,p);for(let U=0;U!==b;++U)M[U]=e[U];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=p+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,M=p;b!==v;++b,M+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ig(i){let t=new WeakMap;function e(o,a){return a===Na?o.mapping=Ms:a===Fa&&(o.mapping=ys),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Na||a===Fa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new pp(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ur extends Ku{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const us=4,Gc=[.125,.215,.35,.446,.526,.582],Li=20,Jo=new ur,Vc=new ht;let Qo=null,ta=0,ea=0,na=!1;const Ri=(1+Math.sqrt(5))/2,es=1/Ri,Wc=[new R(-Ri,es,0),new R(Ri,es,0),new R(-es,0,Ri),new R(es,0,Ri),new R(0,Ri,-es),new R(0,Ri,es),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class ul{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qo=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,ta,ea),this._renderer.xr.enabled=na,t.scissorTest=!1,Br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Sn,format:Mn,colorSpace:Rs,depthBuffer:!1},s=Xc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(r)),this._blurMaterial=rg(r,t,e)}return s}_compileMaterial(t){const e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,Jo)}_sceneToCubeUV(t,e,n,s){const a=new an(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Vc),h.toneMapping=pi,h.autoClear=!1;const p=new Qe({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new Vt(new Dn,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Vc),v=!0);for(let d=0;d<6;d++){const w=d%3;w===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):w===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const b=this._cubeSize;Br(s,w*b,d>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ms||t.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Br(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Jo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wc[(s-r-1)%Wc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Vt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Li-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);const d=[];let w=0;for(let A=0;A<Li;++A){const L=A/v,S=Math.exp(-L*L/2);d.push(S),A===0?w+=S:A<m&&(w+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;const M=this._sizeLods[s],U=3*M*(s>b-us?s-b+us:0),T=4*(this._cubeSize-M);Br(e,U,T,3*M,2*M),l.setRenderTarget(e),l.render(u,Jo)}}function sg(i){const t=[],e=[],n=[];let s=i;const r=i-us+1+Gc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-us?l=Gc[o-i+us-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,w=new Float32Array(v*g*p),b=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,L=T>2?0:-1,S=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];w.set(S,v*g*T),b.set(f,m*g*T);const x=[T,T,T,T,T,T];M.set(x,d*g*T)}const U=new de;U.setAttribute("position",new ye(w,v)),U.setAttribute("uv",new ye(b,m)),U.setAttribute("faceIndex",new ye(M,d)),t.push(U),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xc(i,t,e){const n=new qe(i,t,e);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Br(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rg(i,t,e){const n=new Float32Array(Li),s=new R(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function qc(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Yc(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Gl(){return`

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
	`}function og(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Na||l===Fa,h=l===Ms||l===ys;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ul(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ul(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ag(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lg(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const v=p[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){const f=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const w=p.array;v=p.version;for(let b=0,M=w.length;b<M;b+=3){const U=w[b+0],T=w[b+1],A=w[b+2];f.push(U,T,T,A,A,U)}}else if(g!==void 0){const w=g.array;v=g.version;for(let b=0,M=w.length/3-1;b<M;b+=3){const U=b+0,T=b+1,A=b+2;f.push(U,T,T,A,A,U)}}else return;const m=new(Vu(f)?$u:Yu)(f,1);m.version=v;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function cg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*v[w];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ug(i,t,e){const n=new WeakMap,s=new ie;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let x=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var p=x;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let U=a.attributes.position.count*M,T=1;U>t.maxTextureSize&&(T=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const A=new Float32Array(U*T*4*u),L=new Xu(A,U,T,u);L.type=An,L.needsUpdate=!0;const S=M*4;for(let D=0;D<u;D++){const C=d[D],P=w[D],B=b[D],X=U*T*4*D;for(let H=0;H<C.count;H++){const $=H*S;g===!0&&(s.fromBufferAttribute(C,H),A[X+$+0]=s.x,A[X+$+1]=s.y,A[X+$+2]=s.z,A[X+$+3]=0),v===!0&&(s.fromBufferAttribute(P,H),A[X+$+4]=s.x,A[X+$+5]=s.y,A[X+$+6]=s.z,A[X+$+7]=0),m===!0&&(s.fromBufferAttribute(B,H),A[X+$+8]=s.x,A[X+$+9]=s.y,A[X+$+10]=s.z,A[X+$+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new Pt(U,T)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function fg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Qu extends Ne{constructor(t,e,n,s,r,o,a,l,c,h=gs){if(h!==gs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gs&&(n=zi),n===void 0&&h===ws&&(n=Ss),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const tf=new Ne,$c=new Qu(1,1),ef=new Xu,nf=new Qd,sf=new Zu,jc=[],Kc=[],Zc=new Float32Array(16),Jc=new Float32Array(9),Qc=new Float32Array(4);function Us(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=jc[s];if(r===void 0&&(r=new Float32Array(s),jc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mo(i,t){let e=Kc[t];e===void 0&&(e=new Int32Array(t),Kc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function vg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Qc.set(n),i.uniformMatrix2fv(this.addr,!1,Qc),Ce(e,n)}}function _g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Jc.set(n),i.uniformMatrix3fv(this.addr,!1,Jc),Ce(e,n)}}function xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Zc.set(n),i.uniformMatrix4fv(this.addr,!1,Zc),Ce(e,n)}}function Mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function bg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($c.compareFunction=Gu,r=$c):r=tf,e.setTexture2D(t||r,s)}function Rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nf,s)}function Pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sf,s)}function Dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ef,s)}function Lg(i){switch(i){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return vg;case 35675:return _g;case 35676:return xg;case 5124:case 35670:return Mg;case 35667:case 35671:return yg;case 35668:case 35672:return Sg;case 35669:case 35673:return wg;case 5125:return bg;case 36294:return Eg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ug(i,t){i.uniform1fv(this.addr,t)}function Ig(i,t){const e=Us(t,this.size,2);i.uniform2fv(this.addr,e)}function Ng(i,t){const e=Us(t,this.size,3);i.uniform3fv(this.addr,e)}function Fg(i,t){const e=Us(t,this.size,4);i.uniform4fv(this.addr,e)}function Og(i,t){const e=Us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zg(i,t){const e=Us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bg(i,t){const e=Us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kg(i,t){i.uniform1iv(this.addr,t)}function Hg(i,t){i.uniform2iv(this.addr,t)}function Gg(i,t){i.uniform3iv(this.addr,t)}function Vg(i,t){i.uniform4iv(this.addr,t)}function Wg(i,t){i.uniform1uiv(this.addr,t)}function Xg(i,t){i.uniform2uiv(this.addr,t)}function qg(i,t){i.uniform3uiv(this.addr,t)}function Yg(i,t){i.uniform4uiv(this.addr,t)}function $g(i,t,e){const n=this.cache,s=t.length,r=Mo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||tf,r[o])}function jg(i,t,e){const n=this.cache,s=t.length,r=Mo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nf,r[o])}function Kg(i,t,e){const n=this.cache,s=t.length,r=Mo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sf,r[o])}function Zg(i,t,e){const n=this.cache,s=t.length,r=Mo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ef,r[o])}function Jg(i){switch(i){case 5126:return Ug;case 35664:return Ig;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return zg;case 35676:return Bg;case 5124:case 35670:return kg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Zg}}class Qg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}}class tv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}}class ev{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ia=/(\w+)(\])?(\[|\.)?/g;function th(i,t){i.seq.push(t),i.map[t.id]=t}function nv(i,t,e){const n=i.name,s=n.length;for(ia.lastIndex=0;;){const r=ia.exec(n),o=ia.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){th(e,c===void 0?new Qg(a,i,t):new tv(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ev(a),th(e,u)),e=u}}}class to{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);nv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function eh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const iv=37297;let sv=0;function rv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const nh=new kt;function ov(i){Jt._getMatrix(nh,Jt.workingColorSpace,i);const t=`mat3( ${nh.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case xo:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ih(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+rv(i.getShaderSource(t),o)}else return s}function av(i,t){const e=ov(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lv(i,t){let e;switch(t){case Ad:e="Linear";break;case Cd:e="Reinhard";break;case Rd:e="Cineon";break;case Pu:e="ACESFilmic";break;case Dd:e="AgX";break;case Ld:e="Neutral";break;case Pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const kr=new R;function cv(){Jt.getLuminanceCoefficients(kr);const i=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function uv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ys(i){return i!==""}function sh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(i){return i.replace(dv,mv)}const pv=new Map;function mv(i,t){let e=Gt[t];if(e===void 0){const n=pv.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fl(e)}const gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(i){return i.replace(gv,vv)}function vv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ah(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _v(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function xv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case ys:t="ENVMAP_TYPE_CUBE";break;case _o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ys:t="ENVMAP_MODE_REFRACTION";break}return t}function yv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ru:t="ENVMAP_BLENDING_MULTIPLY";break;case Ed:t="ENVMAP_BLENDING_MIX";break;case Td:t="ENVMAP_BLENDING_ADD";break}return t}function Sv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=_v(e),c=xv(e),h=Mv(e),u=yv(e),f=Sv(e),p=hv(e),g=uv(r),v=s.createProgram();let m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),d.length>0&&(d+=`
`)):(m=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),d=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==pi?lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,av("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),o=fl(o),o=sh(o,e),o=rh(o,e),a=fl(a),a=sh(a,e),a=rh(a,e),o=oh(o),a=oh(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=w+m+o,M=w+d+a,U=eh(s,s.VERTEX_SHADER,b),T=eh(s,s.FRAGMENT_SHADER,M);s.attachShader(v,U),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(D){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(v).trim(),P=s.getShaderInfoLog(U).trim(),B=s.getShaderInfoLog(T).trim();let X=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,U,T);else{const $=ih(s,U,"vertex"),V=ih(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+C+`
`+$+`
`+V)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(P===""||B==="")&&(H=!1);H&&(D.diagnostics={runnable:X,programLog:C,vertexShader:{log:P,prefix:m},fragmentShader:{log:B,prefix:d}})}s.deleteShader(U),s.deleteShader(T),L=new to(s,v),S=fv(s,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,iv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=T,this}let bv=0;class Ev{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Tv(t),e.set(t,n)),n}}class Tv{constructor(t){this.id=bv++,this.code=t,this.usedTimes=0}}function Av(i,t,e,n,s,r,o){const a=new kl,l=new Ev,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,D,C,P){const B=C.fog,X=P.geometry,H=S.isMeshStandardMaterial?C.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),V=$&&$.mapping===_o?$.image.height:null,at=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Z=q!==void 0?q.length:0;let _t=0;X.morphAttributes.position!==void 0&&(_t=1),X.morphAttributes.normal!==void 0&&(_t=2),X.morphAttributes.color!==void 0&&(_t=3);let ut,z,j,ot;if(at){const ne=En[at];ut=ne.vertexShader,z=ne.fragmentShader}else ut=S.vertexShader,z=S.fragmentShader,l.update(S),j=l.getVertexShaderID(S),ot=l.getFragmentShaderID(S);const nt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Ut=P.isInstancedMesh===!0,Wt=P.isBatchedMesh===!0,pe=!!S.map,Kt=!!S.matcap,Me=!!$,O=!!S.aoMap,sn=!!S.lightMap,Yt=!!S.bumpMap,$t=!!S.normalMap,Lt=!!S.displacementMap,le=!!S.emissiveMap,Dt=!!S.metalnessMap,E=!!S.roughnessMap,_=S.anisotropy>0,k=S.clearcoat>0,J=S.dispersion>0,tt=S.iridescence>0,K=S.sheen>0,Tt=S.transmission>0,ft=_&&!!S.anisotropyMap,xt=k&&!!S.clearcoatMap,Zt=k&&!!S.clearcoatNormalMap,it=k&&!!S.clearcoatRoughnessMap,Mt=tt&&!!S.iridescenceMap,It=tt&&!!S.iridescenceThicknessMap,Nt=K&&!!S.sheenColorMap,yt=K&&!!S.sheenRoughnessMap,jt=!!S.specularMap,Ht=!!S.specularColorMap,re=!!S.specularIntensityMap,I=Tt&&!!S.transmissionMap,ct=Tt&&!!S.thicknessMap,Y=!!S.gradientMap,Q=!!S.alphaMap,mt=S.alphaTest>0,dt=!!S.alphaHash,zt=!!S.extensions;let _e=pi;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(_e=i.toneMapping);const Le={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:ut,fragmentShader:z,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Wt,batchingColor:Wt&&P._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&P.instanceColor!==null,instancingMorph:Ut&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Rs,alphaToCoverage:!!S.alphaToCoverage,map:pe,matcap:Kt,envMap:Me,envMapMode:Me&&$.mapping,envMapCubeUVHeight:V,aoMap:O,lightMap:sn,bumpMap:Yt,normalMap:$t,displacementMap:f&&Lt,emissiveMap:le,normalMapObjectSpace:$t&&S.normalMapType===Fd,normalMapTangentSpace:$t&&S.normalMapType===Hu,metalnessMap:Dt,roughnessMap:E,anisotropy:_,anisotropyMap:ft,clearcoat:k,clearcoatMap:xt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:it,dispersion:J,iridescence:tt,iridescenceMap:Mt,iridescenceThicknessMap:It,sheen:K,sheenColorMap:Nt,sheenRoughnessMap:yt,specularMap:jt,specularColorMap:Ht,specularIntensityMap:re,transmission:Tt,transmissionMap:I,thicknessMap:ct,gradientMap:Y,opaque:S.transparent===!1&&S.blending===ms&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:mt,alphaHash:dt,combine:S.combine,mapUv:pe&&v(S.map.channel),aoMapUv:O&&v(S.aoMap.channel),lightMapUv:sn&&v(S.lightMap.channel),bumpMapUv:Yt&&v(S.bumpMap.channel),normalMapUv:$t&&v(S.normalMap.channel),displacementMapUv:Lt&&v(S.displacementMap.channel),emissiveMapUv:le&&v(S.emissiveMap.channel),metalnessMapUv:Dt&&v(S.metalnessMap.channel),roughnessMapUv:E&&v(S.roughnessMap.channel),anisotropyMapUv:ft&&v(S.anisotropyMap.channel),clearcoatMapUv:xt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:It&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:yt&&v(S.sheenRoughnessMap.channel),specularMapUv:jt&&v(S.specularMap.channel),specularColorMapUv:Ht&&v(S.specularColorMap.channel),specularIntensityMapUv:re&&v(S.specularIntensityMap.channel),transmissionMapUv:I&&v(S.transmissionMap.channel),thicknessMapUv:ct&&v(S.thicknessMap.channel),alphaMapUv:Q&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&($t||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!X.attributes.uv&&(pe||Q),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:P.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:_t,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:pe&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===se,decodeVideoTextureEmissive:le&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===we,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function d(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)x.push(D),x.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(w(x,S),b(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function w(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){const x=g[S.type];let D;if(x){const C=En[x];D=ao.clone(C.uniforms)}else D=S.uniforms;return D}function U(S,x){let D;for(let C=0,P=h.length;C<P;C++){const B=h[C];if(B.cacheKey===x){D=B,++D.usedTimes;break}}return D===void 0&&(D=new wv(i,x,S,r),h.push(D)),D}function T(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:U,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:L}}function Cv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ch(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,g,v,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function a(u,f,p,g,v,m){const d=o(u,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,v,m){const d=o(u,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||Rv),n.length>1&&n.sort(f||lh),s.length>1&&s.sort(f||lh)}function h(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Pv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ch,i.set(n,[o])):s>=r.length?(o=new ch,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new ht};break;case"SpotLight":e={position:new R,direction:new R,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Lv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Uv=0;function Iv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nv(i){const t=new Dv,e=Lv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const s=new R,r=new qt,o=new qt;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,w=0,b=0,M=0,U=0,T=0,A=0;c.sort(Iv);for(let S=0,x=c.length;S<x;S++){const D=c[S],C=D.color,P=D.intensity,B=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=C.r*P,u+=C.g*P,f+=C.b*P;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],P);A++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,V=e.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=H,p++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(C).multiplyScalar(P),H.distance=B,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[v]=H;const $=D.shadow;if(D.map&&(n.spotLightMap[U]=D.map,U++,$.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[v]=$.matrix,D.castShadow){const V=e.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=X,M++}v++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(C).multiplyScalar(P),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=H,m++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const $=D.shadow,V=e.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=H,g++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(P),H.groundColor.copy(D.groundColor).multiplyScalar(P),n.hemi[d]=H,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==w||L.numPointShadows!==b||L.numSpotShadows!==M||L.numSpotMaps!==U||L.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+U-T,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=w,L.numPointShadows=b,L.numSpotShadows=M,L.numSpotMaps=U,L.numLightProbes=A,n.version=Uv++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){const b=c[d];if(b.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function hh(i){const t=new Nv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Fv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new hh(i),t.set(s,[a])):r>=o.length?(a=new hh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Ov extends Ls{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zv extends Ls{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`;function Hv(i,t,e){let n=new Hl;const s=new Pt,r=new Pt,o=new ie,a=new Ov({depthPacking:Nd}),l=new zv,c={},h=e.maxTextureSize,u={[gi]:Ge,[Ge]:gi,[we]:we},f=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Bv,fragmentShader:kv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new de;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Vt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let d=this.type;this.render=function(T,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Wn),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const P=d!==Bn&&this.type===Bn,B=d===Bn&&this.type!==Bn;for(let X=0,H=T.length;X<H;X++){const $=T[X],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const at=V.getFrameExtents();if(s.multiply(at),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,V.mapSize.y=r.y)),V.map===null||P===!0||B===!0){const Z=this.type!==Bn?{minFilter:en,magFilter:en}:{};V.map!==null&&V.map.dispose(),V.map=new qe(s.x,s.y,Z),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const q=V.getViewportCount();for(let Z=0;Z<q;Z++){const _t=V.getViewport(Z);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),C.viewport(o),V.updateMatrices($,Z),n=V.getFrustum(),M(A,L,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Bn&&w(V,L),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,D)};function w(T,A){const L=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new qe(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,L,p,v,null)}function b(T,A,L,S){let x=null;const D=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)x=D;else if(x=L.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const C=x.uuid,P=A.uuid;let B=c[C];B===void 0&&(B={},c[C]=B);let X=B[P];X===void 0&&(X=x.clone(),B[P]=X,A.addEventListener("dispose",U)),x=X}if(x.visible=A.visible,x.wireframe=A.wireframe,S===Bn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const C=i.properties.get(x);C.light=L}return x}function M(T,A,L,S,x){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Bn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const P=t.update(T),B=T.material;if(Array.isArray(B)){const X=P.groups;for(let H=0,$=X.length;H<$;H++){const V=X[H],at=B[V.materialIndex];if(at&&at.visible){const q=b(T,at,S,x);T.onBeforeShadow(i,T,A,L,P,q,V),i.renderBufferDirect(L,null,P,q,T,V),T.onAfterShadow(i,T,A,L,P,q,V)}}}else if(B.visible){const X=b(T,B,S,x);T.onBeforeShadow(i,T,A,L,P,X,null),i.renderBufferDirect(L,null,P,X,T,null),T.onAfterShadow(i,T,A,L,P,X,null)}}const C=T.children;for(let P=0,B=C.length;P<B;P++)M(C[P],A,L,S,x)}function U(T){T.target.removeEventListener("dispose",U);for(const L in c){const S=c[L],x=T.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const Gv={[Ca]:Ra,[Pa]:Ua,[Da]:Ia,[xs]:La,[Ra]:Ca,[Ua]:Pa,[Ia]:Da,[La]:xs};function Vv(i,t){function e(){let I=!1;const ct=new ie;let Y=null;const Q=new ie(0,0,0,0);return{setMask:function(mt){Y!==mt&&!I&&(i.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){I=mt},setClear:function(mt,dt,zt,_e,Le){Le===!0&&(mt*=_e,dt*=_e,zt*=_e),ct.set(mt,dt,zt,_e),Q.equals(ct)===!1&&(i.clearColor(mt,dt,zt,_e),Q.copy(ct))},reset:function(){I=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let I=!1,ct=!1,Y=null,Q=null,mt=null;return{setReversed:function(dt){if(ct!==dt){const zt=t.get("EXT_clip_control");ct?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const _e=mt;mt=null,this.setClear(_e)}ct=dt},getReversed:function(){return ct},setTest:function(dt){dt?nt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(dt){Y!==dt&&!I&&(i.depthMask(dt),Y=dt)},setFunc:function(dt){if(ct&&(dt=Gv[dt]),Q!==dt){switch(dt){case Ca:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=dt}},setLocked:function(dt){I=dt},setClear:function(dt){mt!==dt&&(ct&&(dt=1-dt),i.clearDepth(dt),mt=dt)},reset:function(){I=!1,Y=null,Q=null,mt=null,ct=!1}}}function s(){let I=!1,ct=null,Y=null,Q=null,mt=null,dt=null,zt=null,_e=null,Le=null;return{setTest:function(ne){I||(ne?nt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(ne){ct!==ne&&!I&&(i.stencilMask(ne),ct=ne)},setFunc:function(ne,un,Ln){(Y!==ne||Q!==un||mt!==Ln)&&(i.stencilFunc(ne,un,Ln),Y=ne,Q=un,mt=Ln)},setOp:function(ne,un,Ln){(dt!==ne||zt!==un||_e!==Ln)&&(i.stencilOp(ne,un,Ln),dt=ne,zt=un,_e=Ln)},setLocked:function(ne){I=ne},setClear:function(ne){Le!==ne&&(i.clearStencil(ne),Le=ne)},reset:function(){I=!1,ct=null,Y=null,Q=null,mt=null,dt=null,zt=null,_e=null,Le=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,w=null,b=null,M=null,U=null,T=null,A=new ht(0,0,0),L=0,S=!1,x=null,D=null,C=null,P=null,B=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=$>=2);let at=null,q={};const Z=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),ut=new ie().fromArray(Z),z=new ie().fromArray(_t);function j(I,ct,Y,Q){const mt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(I,dt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<Y;zt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ct+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return dt}const ot={};ot[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(xs),Yt(!1),$t(mc),nt(i.CULL_FACE),O(Wn);function nt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Rt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ut(I,ct){return u[I]!==ct?(i.bindFramebuffer(I,ct),u[I]=ct,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Wt(I,ct){let Y=p,Q=!1;if(I){Y=f.get(ct),Y===void 0&&(Y=[],f.set(ct,Y));const mt=I.textures;if(Y.length!==mt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,zt=mt.length;dt<zt;dt++)Y[dt]=i.COLOR_ATTACHMENT0+dt;Y.length=mt.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function pe(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const Kt={[Di]:i.FUNC_ADD,[ld]:i.FUNC_SUBTRACT,[cd]:i.FUNC_REVERSE_SUBTRACT};Kt[hd]=i.MIN,Kt[ud]=i.MAX;const Me={[fd]:i.ZERO,[dd]:i.ONE,[pd]:i.SRC_COLOR,[Ta]:i.SRC_ALPHA,[Md]:i.SRC_ALPHA_SATURATE,[_d]:i.DST_COLOR,[gd]:i.DST_ALPHA,[md]:i.ONE_MINUS_SRC_COLOR,[Aa]:i.ONE_MINUS_SRC_ALPHA,[xd]:i.ONE_MINUS_DST_COLOR,[vd]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[Sd]:i.ONE_MINUS_CONSTANT_COLOR,[wd]:i.CONSTANT_ALPHA,[bd]:i.ONE_MINUS_CONSTANT_ALPHA};function O(I,ct,Y,Q,mt,dt,zt,_e,Le,ne){if(I===Wn){v===!0&&(Rt(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),I!==ad){if(I!==m||ne!==S){if((d!==Di||M!==Di)&&(i.blendEquation(i.FUNC_ADD),d=Di,M=Di),ne)switch(I){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,b=null,U=null,T=null,A.set(0,0,0),L=0,m=I,S=ne}return}mt=mt||ct,dt=dt||Y,zt=zt||Q,(ct!==d||mt!==M)&&(i.blendEquationSeparate(Kt[ct],Kt[mt]),d=ct,M=mt),(Y!==w||Q!==b||dt!==U||zt!==T)&&(i.blendFuncSeparate(Me[Y],Me[Q],Me[dt],Me[zt]),w=Y,b=Q,U=dt,T=zt),(_e.equals(A)===!1||Le!==L)&&(i.blendColor(_e.r,_e.g,_e.b,Le),A.copy(_e),L=Le),m=I,S=!1}function sn(I,ct){I.side===we?Rt(i.CULL_FACE):nt(i.CULL_FACE);let Y=I.side===Ge;ct&&(Y=!Y),Yt(Y),I.blending===ms&&I.transparent===!1?O(Wn):O(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const Q=I.stencilWrite;a.setTest(Q),Q&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),le(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(I){x!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),x=I)}function $t(I){I!==rd?(nt(i.CULL_FACE),I!==D&&(I===mc?i.cullFace(i.BACK):I===od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),D=I}function Lt(I){I!==C&&(H&&i.lineWidth(I),C=I)}function le(I,ct,Y){I?(nt(i.POLYGON_OFFSET_FILL),(P!==ct||B!==Y)&&(i.polygonOffset(ct,Y),P=ct,B=Y)):Rt(i.POLYGON_OFFSET_FILL)}function Dt(I){I?nt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function E(I){I===void 0&&(I=i.TEXTURE0+X-1),at!==I&&(i.activeTexture(I),at=I)}function _(I,ct,Y){Y===void 0&&(at===null?Y=i.TEXTURE0+X-1:Y=at);let Q=q[Y];Q===void 0&&(Q={type:void 0,texture:void 0},q[Y]=Q),(Q.type!==I||Q.texture!==ct)&&(at!==Y&&(i.activeTexture(Y),at=Y),i.bindTexture(I,ct||ot[I]),Q.type=I,Q.texture=ct)}function k(){const I=q[at];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Nt(I){ut.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ut.copy(I))}function yt(I){z.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),z.copy(I))}function jt(I,ct){let Y=c.get(ct);Y===void 0&&(Y=new WeakMap,c.set(ct,Y));let Q=Y.get(I);Q===void 0&&(Q=i.getUniformBlockIndex(ct,I.name),Y.set(I,Q))}function Ht(I,ct){const Q=c.get(ct).get(I);l.get(ct)!==Q&&(i.uniformBlockBinding(ct,Q,I.__bindingPointIndex),l.set(ct,Q))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,q={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,w=null,b=null,M=null,U=null,T=null,A=new ht(0,0,0),L=0,S=!1,x=null,D=null,C=null,P=null,B=null,ut.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:Rt,bindFramebuffer:Ut,drawBuffers:Wt,useProgram:pe,setBlending:O,setMaterial:sn,setFlipSided:Yt,setCullFace:$t,setLineWidth:Lt,setPolygonOffset:le,setScissorTest:Dt,activeTexture:E,bindTexture:_,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:Mt,texImage3D:It,updateUBOMapping:jt,uniformBlockBinding:Ht,texStorage2D:Zt,texStorage3D:it,texSubImage2D:K,texSubImage3D:Tt,compressedTexSubImage2D:ft,compressedTexSubImage3D:xt,scissor:Nt,viewport:yt,reset:re}}function uh(i,t,e,n){const s=Wv(n);switch(e){case Nu:return i*t;case Ou:return i*t;case zu:return i*t*2;case Nl:return i*t/s.components*s.byteLength;case Fl:return i*t/s.components*s.byteLength;case Bu:return i*t*2/s.components*s.byteLength;case Ol:return i*t*2/s.components*s.byteLength;case Fu:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case zl:return i*t*4/s.components*s.byteLength;case jr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:case Ha:return Math.max(i,16)*Math.max(t,8)/4;case za:case ka:return Math.max(i,8)*Math.max(t,8)/2;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qr:case rl:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ku:case al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wv(i){switch(i){case Yn:case Lu:return{byteLength:1,components:1};case rr:case Uu:case Sn:return{byteLength:2,components:1};case Ul:case Il:return{byteLength:2,components:4};case zi:case Ll:case An:return{byteLength:4,components:1};case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return p?new OffscreenCanvas(E,_):oo("canvas")}function v(E,_,k){let J=1;const tt=Dt(E);if((tt.width>k||tt.height>k)&&(J=k/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(J*tt.width),Tt=Math.floor(J*tt.height);u===void 0&&(u=g(K,Tt));const ft=_?g(K,Tt):u;return ft.width=K,ft.height=Tt,ft.getContext("2d").drawImage(E,0,0,K,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Tt+")."),ft}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,_,k,J,tt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=_;if(_===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8)),_===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),_===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8)),_===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),_===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),_===i.RGBA){const Tt=tt?xo:Jt.getTransfer(J);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=Tt===se?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(E,_){let k;return E?_===null||_===zi||_===Ss?k=i.DEPTH24_STENCIL8:_===An?k=i.DEPTH32F_STENCIL8:_===rr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===zi||_===Ss?k=i.DEPTH_COMPONENT24:_===An?k=i.DEPTH_COMPONENT32F:_===rr&&(k=i.DEPTH_COMPONENT16),k}function U(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==en&&E.minFilter!==cn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function T(E){const _=E.target;_.removeEventListener("dispose",T),L(_),_.isVideoTexture&&h.delete(_)}function A(E){const _=E.target;_.removeEventListener("dispose",A),x(_)}function L(E){const _=n.get(E);if(_.__webglInit===void 0)return;const k=E.source,J=f.get(k);if(J){const tt=J[_.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(E),Object.keys(J).length===0&&f.delete(k)}n.remove(E)}function S(E){const _=n.get(E);i.deleteTexture(_.__webglTexture);const k=E.source,J=f.get(k);delete J[_.__cacheKey],o.memory.textures--}function x(E){const _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let tt=0;tt<_.__webglFramebuffer[J].length;tt++)i.deleteFramebuffer(_.__webglFramebuffer[J][tt]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const k=E.textures;for(let J=0,tt=k.length;J<tt;J++){const K=n.get(k[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(k[J])}n.remove(E)}let D=0;function C(){D=0}function P(){const E=D;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),D+=1,E}function B(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function X(E,_){const k=n.get(E);if(E.isVideoTexture&&Lt(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){const J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(k,E,_);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+_)}function H(E,_){const k=n.get(E);if(E.version>0&&k.__version!==E.version){z(k,E,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+_)}function $(E,_){const k=n.get(E);if(E.version>0&&k.__version!==E.version){z(k,E,_);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+_)}function V(E,_){const k=n.get(E);if(E.version>0&&k.__version!==E.version){j(k,E,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+_)}const at={[sr]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},q={[en]:i.NEAREST,[Ud]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Ro]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Z={[Od]:i.NEVER,[Vd]:i.ALWAYS,[zd]:i.LESS,[Gu]:i.LEQUAL,[Bd]:i.EQUAL,[Gd]:i.GEQUAL,[kd]:i.GREATER,[Hd]:i.NOTEQUAL};function _t(E,_){if(_.type===An&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===cn||_.magFilter===Ro||_.magFilter===Mr||_.magFilter===fi||_.minFilter===cn||_.minFilter===Ro||_.minFilter===Mr||_.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,at[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,at[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,at[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,q[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,q[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Z[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===en||_.minFilter!==Mr&&_.minFilter!==fi||_.type===An&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ut(E,_){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",T));const J=_.source;let tt=f.get(J);tt===void 0&&(tt={},f.set(J,tt));const K=B(_);if(K!==E.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[K].usedTimes++;const Tt=tt[E.__cacheKey];Tt!==void 0&&(tt[E.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(_)),E.__cacheKey=K,E.__webglTexture=tt[K].texture}return k}function z(E,_,k){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);const tt=ut(E,_),K=_.source;e.bindTexture(J,E.__webglTexture,i.TEXTURE0+k);const Tt=n.get(K);if(K.version!==Tt.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);const ft=Jt.getPrimaries(Jt.workingColorSpace),xt=_.colorSpace===ui?null:Jt.getPrimaries(_.colorSpace),Zt=_.colorSpace===ui||ft===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let it=v(_.image,!1,s.maxTextureSize);it=le(_,it);const Mt=r.convert(_.format,_.colorSpace),It=r.convert(_.type);let Nt=b(_.internalFormat,Mt,It,_.colorSpace,_.isVideoTexture);_t(J,_);let yt;const jt=_.mipmaps,Ht=_.isVideoTexture!==!0,re=Tt.__version===void 0||tt===!0,I=K.dataReady,ct=U(_,it);if(_.isDepthTexture)Nt=M(_.format===ws,_.type),re&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Nt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Nt,it.width,it.height,0,Mt,It,null));else if(_.isDataTexture)if(jt.length>0){Ht&&re&&e.texStorage2D(i.TEXTURE_2D,ct,Nt,jt[0].width,jt[0].height);for(let Y=0,Q=jt.length;Y<Q;Y++)yt=jt[Y],Ht?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,Mt,It,yt.data):e.texImage2D(i.TEXTURE_2D,Y,Nt,yt.width,yt.height,0,Mt,It,yt.data);_.generateMipmaps=!1}else Ht?(re&&e.texStorage2D(i.TEXTURE_2D,ct,Nt,it.width,it.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,Mt,It,it.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,it.width,it.height,0,Mt,It,it.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ht&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Nt,jt[0].width,jt[0].height,it.depth);for(let Y=0,Q=jt.length;Y<Q;Y++)if(yt=jt[Y],_.format!==Mn)if(Mt!==null)if(Ht){if(I)if(_.layerUpdates.size>0){const mt=uh(yt.width,yt.height,_.format,_.type);for(const dt of _.layerUpdates){const zt=yt.data.subarray(dt*mt/yt.data.BYTES_PER_ELEMENT,(dt+1)*mt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,dt,yt.width,yt.height,1,Mt,zt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,it.depth,Mt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Nt,yt.width,yt.height,it.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,it.depth,Mt,It,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Nt,yt.width,yt.height,it.depth,0,Mt,It,yt.data)}else{Ht&&re&&e.texStorage2D(i.TEXTURE_2D,ct,Nt,jt[0].width,jt[0].height);for(let Y=0,Q=jt.length;Y<Q;Y++)yt=jt[Y],_.format!==Mn?Mt!==null?Ht?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,Mt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Nt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,Mt,It,yt.data):e.texImage2D(i.TEXTURE_2D,Y,Nt,yt.width,yt.height,0,Mt,It,yt.data)}else if(_.isDataArrayTexture)if(Ht){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Nt,it.width,it.height,it.depth),I)if(_.layerUpdates.size>0){const Y=uh(it.width,it.height,_.format,_.type);for(const Q of _.layerUpdates){const mt=it.data.subarray(Q*Y/it.data.BYTES_PER_ELEMENT,(Q+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,Mt,It,mt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Mt,It,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,it.width,it.height,it.depth,0,Mt,It,it.data);else if(_.isData3DTexture)Ht?(re&&e.texStorage3D(i.TEXTURE_3D,ct,Nt,it.width,it.height,it.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Mt,It,it.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,it.width,it.height,it.depth,0,Mt,It,it.data);else if(_.isFramebufferTexture){if(re)if(Ht)e.texStorage2D(i.TEXTURE_2D,ct,Nt,it.width,it.height);else{let Y=it.width,Q=it.height;for(let mt=0;mt<ct;mt++)e.texImage2D(i.TEXTURE_2D,mt,Nt,Y,Q,0,Mt,It,null),Y>>=1,Q>>=1}}else if(jt.length>0){if(Ht&&re){const Y=Dt(jt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Nt,Y.width,Y.height)}for(let Y=0,Q=jt.length;Y<Q;Y++)yt=jt[Y],Ht?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Mt,It,yt):e.texImage2D(i.TEXTURE_2D,Y,Nt,Mt,It,yt);_.generateMipmaps=!1}else if(Ht){if(re){const Y=Dt(it);e.texStorage2D(i.TEXTURE_2D,ct,Nt,Y.width,Y.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,It,it)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Mt,It,it);m(_)&&d(J),Tt.__version=K.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function j(E,_,k){if(_.image.length!==6)return;const J=ut(E,_),tt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);const K=n.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+k);const Tt=Jt.getPrimaries(Jt.workingColorSpace),ft=_.colorSpace===ui?null:Jt.getPrimaries(_.colorSpace),xt=_.colorSpace===ui||Tt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Zt=_.isCompressedTexture||_.image[0].isCompressedTexture,it=_.image[0]&&_.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!Zt&&!it?Mt[Q]=v(_.image[Q],!0,s.maxCubemapSize):Mt[Q]=it?_.image[Q].image:_.image[Q],Mt[Q]=le(_,Mt[Q]);const It=Mt[0],Nt=r.convert(_.format,_.colorSpace),yt=r.convert(_.type),jt=b(_.internalFormat,Nt,yt,_.colorSpace),Ht=_.isVideoTexture!==!0,re=K.__version===void 0||J===!0,I=tt.dataReady;let ct=U(_,It);_t(i.TEXTURE_CUBE_MAP,_);let Y;if(Zt){Ht&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,jt,It.width,It.height);for(let Q=0;Q<6;Q++){Y=Mt[Q].mipmaps;for(let mt=0;mt<Y.length;mt++){const dt=Y[mt];_.format!==Mn?Nt!==null?Ht?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,dt.width,dt.height,Nt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,jt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,dt.width,dt.height,Nt,yt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,jt,dt.width,dt.height,0,Nt,yt,dt.data)}}}else{if(Y=_.mipmaps,Ht&&re){Y.length>0&&ct++;const Q=Dt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,Nt,yt,Mt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,Mt[Q].width,Mt[Q].height,0,Nt,yt,Mt[Q].data);for(let mt=0;mt<Y.length;mt++){const zt=Y[mt].image[Q].image;Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,zt.width,zt.height,Nt,yt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,jt,zt.width,zt.height,0,Nt,yt,zt.data)}}else{Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Nt,yt,Mt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,Nt,yt,Mt[Q]);for(let mt=0;mt<Y.length;mt++){const dt=Y[mt];Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Nt,yt,dt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,jt,Nt,yt,dt.image[Q])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),K.__version=tt.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ot(E,_,k,J,tt,K){const Tt=r.convert(k.format,k.colorSpace),ft=r.convert(k.type),xt=b(k.internalFormat,Tt,ft,k.colorSpace),Zt=n.get(_),it=n.get(k);if(it.__renderTarget=_,!Zt.__hasExternalTextures){const Mt=Math.max(1,_.width>>K),It=Math.max(1,_.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,xt,Mt,It,_.depth,0,Tt,ft,null):e.texImage2D(tt,K,xt,Mt,It,0,Tt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),$t(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,tt,it.__webglTexture,0,Yt(_)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,tt,it.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(E,_,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){const J=_.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=M(_.stencilBuffer,tt),Tt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Yt(_);$t(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,K,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,E)}else{const J=_.textures;for(let tt=0;tt<J.length;tt++){const K=J[tt],Tt=r.convert(K.format,K.colorSpace),ft=r.convert(K.type),xt=b(K.internalFormat,Tt,ft,K.colorSpace),Zt=Yt(_);k&&$t(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,xt,_.width,_.height):$t(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,xt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,xt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);const tt=J.__webglTexture,K=Yt(_);if(_.depthTexture.format===gs)$t(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(_.depthTexture.format===ws)$t(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ut(E){const _=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const J=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){const tt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),_.__depthDisposeCallback=tt}_.__boundDepthTexture=J}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Rt(_.__webglFramebuffer,E)}else if(k){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=i.createRenderbuffer(),nt(_.__webglDepthbuffer[J],E,!1);else{const tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),nt(_.__webglDepthbuffer,E,!1);else{const J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(E,_,k){const J=n.get(E);_!==void 0&&ot(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ut(E)}function pe(E){const _=E.texture,k=n.get(E),J=n.get(_);E.addEventListener("dispose",A);const tt=E.textures,K=E.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,o.memory.textures++),K){k.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[ft]=[];for(let xt=0;xt<_.mipmaps.length;xt++)k.__webglFramebuffer[ft][xt]=i.createFramebuffer()}else k.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let ft=0;ft<_.mipmaps.length;ft++)k.__webglFramebuffer[ft]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ft=0,xt=tt.length;ft<xt;ft++){const Zt=n.get(tt[ft]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&$t(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){const xt=tt[ft];k.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ft]);const Zt=r.convert(xt.format,xt.colorSpace),it=r.convert(xt.type),Mt=b(xt.internalFormat,Zt,it,xt.colorSpace,E.isXRRenderTarget===!0),It=Yt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,k.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),_t(i.TEXTURE_CUBE_MAP,_);for(let ft=0;ft<6;ft++)if(_.mipmaps&&_.mipmaps.length>0)for(let xt=0;xt<_.mipmaps.length;xt++)ot(k.__webglFramebuffer[ft][xt],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt);else ot(k.__webglFramebuffer[ft],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(_)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ft=0,xt=tt.length;ft<xt;ft++){const Zt=tt[ft],it=n.get(Zt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),_t(i.TEXTURE_2D,Zt),ot(k.__webglFramebuffer,E,Zt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(Zt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ft=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,J.__webglTexture),_t(ft,_),_.mipmaps&&_.mipmaps.length>0)for(let xt=0;xt<_.mipmaps.length;xt++)ot(k.__webglFramebuffer[xt],E,_,i.COLOR_ATTACHMENT0,ft,xt);else ot(k.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,ft,0);m(_)&&d(ft),e.unbindTexture()}E.depthBuffer&&Ut(E)}function Kt(E){const _=E.textures;for(let k=0,J=_.length;k<J;k++){const tt=_[k];if(m(tt)){const K=w(E),Tt=n.get(tt).__webglTexture;e.bindTexture(K,Tt),d(K),e.unbindTexture()}}}const Me=[],O=[];function sn(E){if(E.samples>0){if($t(E)===!1){const _=E.textures,k=E.width,J=E.height;let tt=i.COLOR_BUFFER_BIT;const K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(E),ft=_.length>1;if(ft)for(let xt=0;xt<_.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let xt=0;xt<_.length;xt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[xt]);const Zt=n.get(_[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,tt,i.NEAREST),l===!0&&(Me.length=0,O.length=0,Me.push(i.COLOR_ATTACHMENT0+xt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Me.push(K),O.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let xt=0;xt<_.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[xt]);const Zt=n.get(_[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Yt(E){return Math.min(s.maxSamples,E.samples)}function $t(E){const _=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Lt(E){const _=o.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function le(E,_){const k=E.colorSpace,J=E.format,tt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Rs&&k!==ui&&(Jt.getTransfer(k)===se?(J!==Mn||tt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function Dt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=Wt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=$t}function qv(i,t){function e(n,s=ui){let r;const o=Jt.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return i.BYTE;if(n===Uu)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Nu)return i.ALPHA;if(n===Fu)return i.RGB;if(n===Mn)return i.RGBA;if(n===Ou)return i.LUMINANCE;if(n===zu)return i.LUMINANCE_ALPHA;if(n===gs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===Bu)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===jr||n===Kr||n===Zr||n===Jr)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Ba||n===ka||n===Ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Va||n===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Va)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===$a||n===ja||n===Ka||n===Za||n===Ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qr||n===rl||n===ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qr)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ku||n===al||n===ll||n===cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Yv extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class fe extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $v={type:"move"};class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($v)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`;class Zv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ne,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xe({vertexShader:jv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jv extends Ps{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const v=new Zv,m=e.getContextAttributes();let d=null,w=null;const b=[],M=[],U=new Pt;let T=null;const A=new an;A.viewport=new ie;const L=new an;L.viewport=new ie;const S=[A,L],x=new Yv;let D=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let j=b[z];return j===void 0&&(j=new sa,b[z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(z){let j=b[z];return j===void 0&&(j=new sa,b[z]=j),j.getGripSpace()},this.getHand=function(z){let j=b[z];return j===void 0&&(j=new sa,b[z]=j),j.getHandSpace()};function P(z){const j=M.indexOf(z.inputSource);if(j===-1)return;const ot=b[j];ot!==void 0&&(ot.update(z.inputSource,z.frame,c||o),ot.dispatchEvent({type:z.type,data:z.inputSource}))}function B(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let z=0;z<b.length;z++){const j=M[z];j!==null&&(M[z]=null,b[z].disconnect(j))}D=null,C=null,v.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,w=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new qe(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ot=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?ws:gs,ot=m.stencil?Ss:zi);const Rt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new qe(f.textureWidth,f.textureHeight,{format:Mn,type:Yn,depthTexture:new Qu(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(z){for(let j=0;j<z.removed.length;j++){const ot=z.removed[j],nt=M.indexOf(ot);nt>=0&&(M[nt]=null,b[nt].disconnect(ot))}for(let j=0;j<z.added.length;j++){const ot=z.added[j];let nt=M.indexOf(ot);if(nt===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=M.length){M.push(ot),nt=Ut;break}else if(M[Ut]===null){M[Ut]=ot,nt=Ut;break}if(nt===-1)break}const Rt=b[nt];Rt&&Rt.connect(ot)}}const H=new R,$=new R;function V(z,j,ot){H.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(ot.matrixWorld);const nt=H.distanceTo($),Rt=j.projectionMatrix.elements,Ut=ot.projectionMatrix.elements,Wt=Rt[14]/(Rt[10]-1),pe=Rt[14]/(Rt[10]+1),Kt=(Rt[9]+1)/Rt[5],Me=(Rt[9]-1)/Rt[5],O=(Rt[8]-1)/Rt[0],sn=(Ut[8]+1)/Ut[0],Yt=Wt*O,$t=Wt*sn,Lt=nt/(-O+sn),le=Lt*-O;if(j.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(le),z.translateZ(Lt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Rt[10]===-1)z.projectionMatrix.copy(j.projectionMatrix),z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Dt=Wt+Lt,E=pe+Lt,_=Yt-le,k=$t+(nt-le),J=Kt*pe/E*Dt,tt=Me*pe/E*Dt;z.projectionMatrix.makePerspective(_,k,J,tt,Dt,E),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function at(z,j){j===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(j.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let j=z.near,ot=z.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(ot=v.depthFar)),x.near=L.near=A.near=j,x.far=L.far=A.far=ot,(D!==x.near||C!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),D=x.near,C=x.far),A.layers.mask=z.layers.mask|2,L.layers.mask=z.layers.mask|4,x.layers.mask=A.layers.mask|L.layers.mask;const nt=z.parent,Rt=x.cameras;at(x,nt);for(let Ut=0;Ut<Rt.length;Ut++)at(Rt[Ut],nt);Rt.length===2?V(x,A,L):x.projectionMatrix.copy(A.projectionMatrix),q(z,x,nt)};function q(z,j,ot){ot===null?z.matrix.copy(j.matrixWorld):(z.matrix.copy(ot.matrixWorld),z.matrix.invert(),z.matrix.multiply(j.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(j.projectionMatrix),z.projectionMatrixInverse.copy(j.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=hl*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Z=null;function _t(z,j){if(h=j.getViewerPose(c||o),g=j,h!==null){const ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let nt=!1;ot.length!==x.cameras.length&&(x.cameras.length=0,nt=!0);for(let Ut=0;Ut<ot.length;Ut++){const Wt=ot[Ut];let pe=null;if(p!==null)pe=p.getViewport(Wt);else{const Me=u.getViewSubImage(f,Wt);pe=Me.viewport,Ut===0&&(t.setRenderTargetTextures(w,Me.colorTexture,f.ignoreDepthValues?void 0:Me.depthStencilTexture),t.setRenderTarget(w))}let Kt=S[Ut];Kt===void 0&&(Kt=new an,Kt.layers.enable(Ut),Kt.viewport=new ie,S[Ut]=Kt),Kt.matrix.fromArray(Wt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Wt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(pe.x,pe.y,pe.width,pe.height),Ut===0&&(x.matrix.copy(Kt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),nt===!0&&x.cameras.push(Kt)}const Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Ut=u.getDepthInformation(ot[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(t,Ut,s.renderState)}}for(let ot=0;ot<b.length;ot++){const nt=M[ot],Rt=b[ot];nt!==null&&Rt!==void 0&&Rt.update(nt,j,c||o)}Z&&Z(z,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const ut=new Ju;ut.setAnimationLoop(_t),this.setAnimationLoop=function(z){Z=z},this.dispose=function(){}}}const Ei=new Fe,Qv=new qt;function t_(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ju(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,b,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,w,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ge&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ge&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const w=t.get(d),b=w.envMap,M=w.envMapRotation;b&&(m.envMap.value=b,Ei.copy(M),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(Ei)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ge&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){const M=b.program;n.uniformBlockBinding(w,M)}function c(w,b){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));const U=b.program;n.updateUBOMapping(w,U);const T=t.render.frame;r[w.id]!==T&&(f(w),r[w.id]=T)}function h(w){const b=u();w.__bindingPointIndex=b;const M=i.createBuffer(),U=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,U,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const b=s[w.id],M=w.uniforms,U=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,A=M.length;T<A;T++){const L=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,x=L.length;S<x;S++){const D=L[S];if(p(D,T,S,U)===!0){const C=D.__offset,P=Array.isArray(D.value)?D.value:[D.value];let B=0;for(let X=0;X<P.length;X++){const H=P[X],$=v(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,C+B,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,B),B+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,b,M,U){const T=w.value,A=b+"_"+M;if(U[A]===void 0)return typeof T=="number"||typeof T=="boolean"?U[A]=T:U[A]=T.clone(),!0;{const L=U[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return U[A]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(w){const b=w.uniforms;let M=0;const U=16;for(let A=0,L=b.length;A<L;A++){const S=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,D=S.length;x<D;x++){const C=S[x],P=Array.isArray(C.value)?C.value:[C.value];for(let B=0,X=P.length;B<X;B++){const H=P[B],$=v(H),V=M%U,at=V%$.boundary,q=V+at;M+=at,q!==0&&U-q<$.storage&&(M+=U-q),C.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=$.storage}}}const T=M%U;return T>0&&(M+=U-T),w.__size=M,w.__cache={},this}function v(w){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){const b=w.target;b.removeEventListener("dispose",m);const M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class n_{constructor(t={}){const{canvas:e=Xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=pi,this.toneMappingExposure=1;const M=this;let U=!1,T=0,A=0,L=null,S=-1,x=null;const D=new ie,C=new ie;let P=null;const B=new ht(0);let X=0,H=e.width,$=e.height,V=1,at=null,q=null;const Z=new ie(0,0,H,$),_t=new ie(0,0,H,$);let ut=!1;const z=new Hl;let j=!1,ot=!1;const nt=new qt,Rt=new qt,Ut=new R,Wt=new ie,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function Me(){return L===null?V:1}let O=n;function sn(y,N){return e.getContext(y,N)}try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Dl}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),O===null){const N="webgl2";if(O=sn(N,y),O===null)throw sn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Yt,$t,Lt,le,Dt,E,_,k,J,tt,K,Tt,ft,xt,Zt,it,Mt,It,Nt,yt,jt,Ht,re,I;function ct(){Yt=new ag(O),Yt.init(),Ht=new qv(O,Yt),$t=new eg(O,Yt,t,Ht),Lt=new Vv(O,Yt),$t.reverseDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),le=new hg(O),Dt=new Cv,E=new Xv(O,Yt,Lt,Dt,$t,Ht,le),_=new ig(M),k=new og(M),J=new vp(O),re=new Q0(O,J),tt=new lg(O,J,le,re),K=new fg(O,tt,J,le),Nt=new ug(O,$t,E),it=new ng(Dt),Tt=new Av(M,_,k,Yt,$t,re,it),ft=new t_(M,Dt),xt=new Pv,Zt=new Fv(Yt),It=new J0(M,_,k,Lt,K,p,l),Mt=new Hv(M,K,$t),I=new e_(O,le,$t,Lt),yt=new tg(O,Yt,le),jt=new cg(O,Yt,le),le.programs=Tt.programs,M.capabilities=$t,M.extensions=Yt,M.properties=Dt,M.renderLists=xt,M.shadowMap=Mt,M.state=Lt,M.info=le}ct();const Y=new Jv(M,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const y=Yt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Yt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(H,$,!1))},this.getSize=function(y){return y.set(H,$)},this.setSize=function(y,N,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=y,$=N,e.width=Math.floor(y*V),e.height=Math.floor(N*V),G===!0&&(e.style.width=y+"px",e.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(H*V,$*V).floor()},this.setDrawingBufferSize=function(y,N,G){H=y,$=N,V=G,e.width=Math.floor(y*G),e.height=Math.floor(N*G),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(D)},this.getViewport=function(y){return y.copy(Z)},this.setViewport=function(y,N,G,W){y.isVector4?Z.set(y.x,y.y,y.z,y.w):Z.set(y,N,G,W),Lt.viewport(D.copy(Z).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(_t)},this.setScissor=function(y,N,G,W){y.isVector4?_t.set(y.x,y.y,y.z,y.w):_t.set(y,N,G,W),Lt.scissor(C.copy(_t).multiplyScalar(V).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(y){Lt.setScissorTest(ut=y)},this.setOpaqueSort=function(y){at=y},this.setTransparentSort=function(y){q=y},this.getClearColor=function(y){return y.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(y=!0,N=!0,G=!0){let W=0;if(y){let F=!1;if(L!==null){const st=L.texture.format;F=st===zl||st===Ol||st===Fl}if(F){const st=L.texture.type,pt=st===Yn||st===zi||st===rr||st===Ss||st===Ul||st===Il,wt=It.getClearColor(),bt=It.getClearAlpha(),Ft=wt.r,Bt=wt.g,Et=wt.b;pt?(g[0]=Ft,g[1]=Bt,g[2]=Et,g[3]=bt,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Ft,v[1]=Bt,v[2]=Et,v[3]=bt,O.clearBufferiv(O.COLOR,0,v))}else W|=O.COLOR_BUFFER_BIT}N&&(W|=O.DEPTH_BUFFER_BIT),G&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),xt.dispose(),Zt.dispose(),Dt.dispose(),_.dispose(),k.dispose(),K.dispose(),re.dispose(),I.dispose(),Tt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",sc),Y.removeEventListener("sessionend",rc),xi.stop()};function Q(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const y=le.autoReset,N=Mt.enabled,G=Mt.autoUpdate,W=Mt.needsUpdate,F=Mt.type;ct(),le.autoReset=y,Mt.enabled=N,Mt.autoUpdate=G,Mt.needsUpdate=W,Mt.type=F}function dt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function zt(y){const N=y.target;N.removeEventListener("dispose",zt),_e(N)}function _e(y){Le(y),Dt.remove(y)}function Le(y){const N=Dt.get(y).programs;N!==void 0&&(N.forEach(function(G){Tt.releaseProgram(G)}),y.isShaderMaterial&&Tt.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,G,W,F,st){N===null&&(N=pe);const pt=F.isMesh&&F.matrixWorld.determinant()<0,wt=zf(y,N,G,W,F);Lt.setMaterial(W,pt);let bt=G.index,Ft=1;if(W.wireframe===!0){if(bt=tt.getWireframeAttribute(G),bt===void 0)return;Ft=2}const Bt=G.drawRange,Et=G.attributes.position;let Qt=Bt.start*Ft,oe=(Bt.start+Bt.count)*Ft;st!==null&&(Qt=Math.max(Qt,st.start*Ft),oe=Math.min(oe,(st.start+st.count)*Ft)),bt!==null?(Qt=Math.max(Qt,0),oe=Math.min(oe,bt.count)):Et!=null&&(Qt=Math.max(Qt,0),oe=Math.min(oe,Et.count));const ce=oe-Qt;if(ce<0||ce===1/0)return;re.setup(F,W,wt,G,bt);let Ve,te=yt;if(bt!==null&&(Ve=J.get(bt),te=jt,te.setIndex(Ve)),F.isMesh)W.wireframe===!0?(Lt.setLineWidth(W.wireframeLinewidth*Me()),te.setMode(O.LINES)):te.setMode(O.TRIANGLES);else if(F.isLine){let At=W.linewidth;At===void 0&&(At=1),Lt.setLineWidth(At*Me()),F.isLineSegments?te.setMode(O.LINES):F.isLineLoop?te.setMode(O.LINE_LOOP):te.setMode(O.LINE_STRIP)}else F.isPoints?te.setMode(O.POINTS):F.isSprite&&te.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)te.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))te.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const At=F._multiDrawStarts,Un=F._multiDrawCounts,ee=F._multiDrawCount,fn=bt?J.get(bt).bytesPerElement:1,Hi=Dt.get(W).currentProgram.getUniforms();for(let $e=0;$e<ee;$e++)Hi.setValue(O,"_gl_DrawID",$e),te.render(At[$e]/fn,Un[$e])}else if(F.isInstancedMesh)te.renderInstances(Qt,ce,F.count);else if(G.isInstancedBufferGeometry){const At=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Un=Math.min(G.instanceCount,At);te.renderInstances(Qt,ce,Un)}else te.render(Qt,ce)};function ne(y,N,G){y.transparent===!0&&y.side===we&&y.forceSinglePass===!1?(y.side=Ge,y.needsUpdate=!0,xr(y,N,G),y.side=gi,y.needsUpdate=!0,xr(y,N,G),y.side=we):xr(y,N,G)}this.compile=function(y,N,G=null){G===null&&(G=y),d=Zt.get(G),d.init(N),b.push(d),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),y!==G&&y.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const W=new Set;return y.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const st=F.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){const wt=st[pt];ne(wt,G,F),W.add(wt)}else ne(st,G,F),W.add(st)}),b.pop(),d=null,W},this.compileAsync=function(y,N,G=null){const W=this.compile(y,N,G);return new Promise(F=>{function st(){if(W.forEach(function(pt){Dt.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){F(y);return}setTimeout(st,10)}Yt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let un=null;function Ln(y){un&&un(y)}function sc(){xi.stop()}function rc(){xi.start()}const xi=new Ju;xi.setAnimationLoop(Ln),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(y){un=y,Y.setAnimationLoop(y),y===null?xi.stop():xi.start()},Y.addEventListener("sessionstart",sc),Y.addEventListener("sessionend",rc),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,N,L),d=Zt.get(y,b.length),d.init(N),b.push(d),Rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),z.setFromProjectionMatrix(Rt),ot=this.localClippingEnabled,j=it.init(this.clippingPlanes,ot),m=xt.get(y,w.length),m.init(),w.push(m),Y.enabled===!0&&Y.isPresenting===!0){const st=M.xr.getDepthSensingMesh();st!==null&&Co(st,N,-1/0,M.sortObjects)}Co(y,N,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(at,q),Kt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Kt&&It.addToRenderList(m,y),this.info.render.frame++,j===!0&&it.beginShadows();const G=d.state.shadowsArray;Mt.render(G,y,N),j===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,F=m.transmissive;if(d.setupLights(),N.isArrayCamera){const st=N.cameras;if(F.length>0)for(let pt=0,wt=st.length;pt<wt;pt++){const bt=st[pt];ac(W,F,y,bt)}Kt&&It.render(y);for(let pt=0,wt=st.length;pt<wt;pt++){const bt=st[pt];oc(m,y,bt,bt.viewport)}}else F.length>0&&ac(W,F,y,N),Kt&&It.render(y),oc(m,y,N);L!==null&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),y.isScene===!0&&y.onAfterRender(M,y,N),re.resetDefaultState(),S=-1,x=null,b.pop(),b.length>0?(d=b[b.length-1],j===!0&&it.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Co(y,N,G,W){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||z.intersectsSprite(y)){W&&Wt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Rt);const pt=K.update(y),wt=y.material;wt.visible&&m.push(y,pt,wt,G,Wt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||z.intersectsObject(y))){const pt=K.update(y),wt=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Wt.copy(y.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Wt.copy(pt.boundingSphere.center)),Wt.applyMatrix4(y.matrixWorld).applyMatrix4(Rt)),Array.isArray(wt)){const bt=pt.groups;for(let Ft=0,Bt=bt.length;Ft<Bt;Ft++){const Et=bt[Ft],Qt=wt[Et.materialIndex];Qt&&Qt.visible&&m.push(y,pt,Qt,G,Wt.z,Et)}}else wt.visible&&m.push(y,pt,wt,G,Wt.z,null)}}const st=y.children;for(let pt=0,wt=st.length;pt<wt;pt++)Co(st[pt],N,G,W)}function oc(y,N,G,W){const F=y.opaque,st=y.transmissive,pt=y.transparent;d.setupLightsView(G),j===!0&&it.setGlobalState(M.clippingPlanes,G),W&&Lt.viewport(D.copy(W)),F.length>0&&_r(F,N,G),st.length>0&&_r(st,N,G),pt.length>0&&_r(pt,N,G),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function ac(y,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new qe(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Sn:Yn,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const st=d.state.transmissionRenderTarget[W.id],pt=W.viewport||D;st.setSize(pt.z,pt.w);const wt=M.getRenderTarget();M.setRenderTarget(st),M.getClearColor(B),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),Kt&&It.render(G);const bt=M.toneMapping;M.toneMapping=pi;const Ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),j===!0&&it.setGlobalState(M.clippingPlanes,W),_r(y,G,W),E.updateMultisampleRenderTarget(st),E.updateRenderTargetMipmap(st),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Et=0,Qt=N.length;Et<Qt;Et++){const oe=N[Et],ce=oe.object,Ve=oe.geometry,te=oe.material,At=oe.group;if(te.side===we&&ce.layers.test(W.layers)){const Un=te.side;te.side=Ge,te.needsUpdate=!0,lc(ce,G,W,Ve,te,At),te.side=Un,te.needsUpdate=!0,Bt=!0}}Bt===!0&&(E.updateMultisampleRenderTarget(st),E.updateRenderTargetMipmap(st))}M.setRenderTarget(wt),M.setClearColor(B,X),Ft!==void 0&&(W.viewport=Ft),M.toneMapping=bt}function _r(y,N,G){const W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,st=y.length;F<st;F++){const pt=y[F],wt=pt.object,bt=pt.geometry,Ft=W===null?pt.material:W,Bt=pt.group;wt.layers.test(G.layers)&&lc(wt,N,G,bt,Ft,Bt)}}function lc(y,N,G,W,F,st){y.onBeforeRender(M,N,G,W,F,st),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(M,N,G,W,y,st),F.transparent===!0&&F.side===we&&F.forceSinglePass===!1?(F.side=Ge,F.needsUpdate=!0,M.renderBufferDirect(G,N,W,F,y,st),F.side=gi,F.needsUpdate=!0,M.renderBufferDirect(G,N,W,F,y,st),F.side=we):M.renderBufferDirect(G,N,W,F,y,st),y.onAfterRender(M,N,G,W,F,st)}function xr(y,N,G){N.isScene!==!0&&(N=pe);const W=Dt.get(y),F=d.state.lights,st=d.state.shadowsArray,pt=F.state.version,wt=Tt.getParameters(y,F.state,st,N,G),bt=Tt.getProgramCacheKey(wt);let Ft=W.programs;W.environment=y.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(y.isMeshStandardMaterial?k:_).get(y.envMap||W.environment),W.envMapRotation=W.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Ft===void 0&&(y.addEventListener("dispose",zt),Ft=new Map,W.programs=Ft);let Bt=Ft.get(bt);if(Bt!==void 0){if(W.currentProgram===Bt&&W.lightsStateVersion===pt)return hc(y,wt),Bt}else wt.uniforms=Tt.getUniforms(y),y.onBeforeCompile(wt,M),Bt=Tt.acquireProgram(wt,bt),Ft.set(bt,Bt),W.uniforms=wt.uniforms;const Et=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Et.clippingPlanes=it.uniform),hc(y,wt),W.needsLights=kf(y),W.lightsStateVersion=pt,W.needsLights&&(Et.ambientLightColor.value=F.state.ambient,Et.lightProbe.value=F.state.probe,Et.directionalLights.value=F.state.directional,Et.directionalLightShadows.value=F.state.directionalShadow,Et.spotLights.value=F.state.spot,Et.spotLightShadows.value=F.state.spotShadow,Et.rectAreaLights.value=F.state.rectArea,Et.ltc_1.value=F.state.rectAreaLTC1,Et.ltc_2.value=F.state.rectAreaLTC2,Et.pointLights.value=F.state.point,Et.pointLightShadows.value=F.state.pointShadow,Et.hemisphereLights.value=F.state.hemi,Et.directionalShadowMap.value=F.state.directionalShadowMap,Et.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Et.spotShadowMap.value=F.state.spotShadowMap,Et.spotLightMatrix.value=F.state.spotLightMatrix,Et.spotLightMap.value=F.state.spotLightMap,Et.pointShadowMap.value=F.state.pointShadowMap,Et.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Bt,W.uniformsList=null,Bt}function cc(y){if(y.uniformsList===null){const N=y.currentProgram.getUniforms();y.uniformsList=to.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function hc(y,N){const G=Dt.get(y);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function zf(y,N,G,W,F){N.isScene!==!0&&(N=pe),E.resetTextureUnits();const st=N.fog,pt=W.isMeshStandardMaterial?N.environment:null,wt=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Rs,bt=(W.isMeshStandardMaterial?k:_).get(W.envMap||pt),Ft=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Bt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Et=!!G.morphAttributes.position,Qt=!!G.morphAttributes.normal,oe=!!G.morphAttributes.color;let ce=pi;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ce=M.toneMapping);const Ve=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,te=Ve!==void 0?Ve.length:0,At=Dt.get(W),Un=d.state.lights;if(j===!0&&(ot===!0||y!==x)){const rn=y===x&&W.id===S;it.setState(W,y,rn)}let ee=!1;W.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Un.state.version||At.outputColorSpace!==wt||F.isBatchedMesh&&At.batching===!1||!F.isBatchedMesh&&At.batching===!0||F.isBatchedMesh&&At.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&At.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&At.instancing===!1||!F.isInstancedMesh&&At.instancing===!0||F.isSkinnedMesh&&At.skinning===!1||!F.isSkinnedMesh&&At.skinning===!0||F.isInstancedMesh&&At.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&At.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&At.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&At.instancingMorph===!1&&F.morphTexture!==null||At.envMap!==bt||W.fog===!0&&At.fog!==st||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==it.numPlanes||At.numIntersection!==it.numIntersection)||At.vertexAlphas!==Ft||At.vertexTangents!==Bt||At.morphTargets!==Et||At.morphNormals!==Qt||At.morphColors!==oe||At.toneMapping!==ce||At.morphTargetsCount!==te)&&(ee=!0):(ee=!0,At.__version=W.version);let fn=At.currentProgram;ee===!0&&(fn=xr(W,N,F));let Hi=!1,$e=!1,Ns=!1;const he=fn.getUniforms(),bn=At.uniforms;if(Lt.useProgram(fn.program)&&(Hi=!0,$e=!0,Ns=!0),W.id!==S&&(S=W.id,$e=!0),Hi||x!==y){Lt.buffers.depth.getReversed()?(nt.copy(y.projectionMatrix),Yd(nt),$d(nt),he.setValue(O,"projectionMatrix",nt)):he.setValue(O,"projectionMatrix",y.projectionMatrix),he.setValue(O,"viewMatrix",y.matrixWorldInverse);const Kn=he.map.cameraPosition;Kn!==void 0&&Kn.setValue(O,Ut.setFromMatrixPosition(y.matrixWorld)),$t.logarithmicDepthBuffer&&he.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),x!==y&&(x=y,$e=!0,Ns=!0)}if(F.isSkinnedMesh){he.setOptional(O,F,"bindMatrix"),he.setOptional(O,F,"bindMatrixInverse");const rn=F.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),he.setValue(O,"boneTexture",rn.boneTexture,E))}F.isBatchedMesh&&(he.setOptional(O,F,"batchingTexture"),he.setValue(O,"batchingTexture",F._matricesTexture,E),he.setOptional(O,F,"batchingIdTexture"),he.setValue(O,"batchingIdTexture",F._indirectTexture,E),he.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&he.setValue(O,"batchingColorTexture",F._colorsTexture,E));const Fs=G.morphAttributes;if((Fs.position!==void 0||Fs.normal!==void 0||Fs.color!==void 0)&&Nt.update(F,G,fn),($e||At.receiveShadow!==F.receiveShadow)&&(At.receiveShadow=F.receiveShadow,he.setValue(O,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(bn.envMap.value=bt,bn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(bn.envMapIntensity.value=N.environmentIntensity),$e&&(he.setValue(O,"toneMappingExposure",M.toneMappingExposure),At.needsLights&&Bf(bn,Ns),st&&W.fog===!0&&ft.refreshFogUniforms(bn,st),ft.refreshMaterialUniforms(bn,W,V,$,d.state.transmissionRenderTarget[y.id]),to.upload(O,cc(At),bn,E)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(to.upload(O,cc(At),bn,E),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(O,"center",F.center),he.setValue(O,"modelViewMatrix",F.modelViewMatrix),he.setValue(O,"normalMatrix",F.normalMatrix),he.setValue(O,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const rn=W.uniformsGroups;for(let Kn=0,Zn=rn.length;Kn<Zn;Kn++){const uc=rn[Kn];I.update(uc,fn),I.bind(uc,fn)}}return fn}function Bf(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function kf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(y,N,G){Dt.get(y.texture).__webglTexture=N,Dt.get(y.depthTexture).__webglTexture=G;const W=Dt.get(y);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,N){const G=Dt.get(y);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,G=0){L=y,T=N,A=G;let W=!0,F=null,st=!1,pt=!1;if(y){const bt=Dt.get(y);if(bt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(O.FRAMEBUFFER,null),W=!1;else if(bt.__webglFramebuffer===void 0)E.setupRenderTarget(y);else if(bt.__hasExternalTextures)E.rebindTextures(y,Dt.get(y.texture).__webglTexture,Dt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Et=y.depthTexture;if(bt.__boundDepthTexture!==Et){if(Et!==null&&Dt.has(Et)&&(y.width!==Et.image.width||y.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(y)}}const Ft=y.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(pt=!0);const Bt=Dt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Bt[N])?F=Bt[N][G]:F=Bt[N],st=!0):y.samples>0&&E.useMultisampledRTT(y)===!1?F=Dt.get(y).__webglMultisampledFramebuffer:Array.isArray(Bt)?F=Bt[G]:F=Bt,D.copy(y.viewport),C.copy(y.scissor),P=y.scissorTest}else D.copy(Z).multiplyScalar(V).floor(),C.copy(_t).multiplyScalar(V).floor(),P=ut;if(Lt.bindFramebuffer(O.FRAMEBUFFER,F)&&W&&Lt.drawBuffers(y,F),Lt.viewport(D),Lt.scissor(C),Lt.setScissorTest(P),st){const bt=Dt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,bt.__webglTexture,G)}else if(pt){const bt=Dt.get(y.texture),Ft=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,bt.__webglTexture,G||0,Ft)}S=-1},this.readRenderTargetPixels=function(y,N,G,W,F,st,pt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Dt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pt!==void 0&&(wt=wt[pt]),wt){Lt.bindFramebuffer(O.FRAMEBUFFER,wt);try{const bt=y.texture,Ft=bt.format,Bt=bt.type;if(!$t.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-W&&G>=0&&G<=y.height-F&&O.readPixels(N,G,W,F,Ht.convert(Ft),Ht.convert(Bt),st)}finally{const bt=L!==null?Dt.get(L).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(y,N,G,W,F,st,pt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Dt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pt!==void 0&&(wt=wt[pt]),wt){const bt=y.texture,Ft=bt.format,Bt=bt.type;if(!$t.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=y.width-W&&G>=0&&G<=y.height-F){Lt.bindFramebuffer(O.FRAMEBUFFER,wt);const Et=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Et),O.bufferData(O.PIXEL_PACK_BUFFER,st.byteLength,O.STREAM_READ),O.readPixels(N,G,W,F,Ht.convert(Ft),Ht.convert(Bt),0);const Qt=L!==null?Dt.get(L).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,Qt);const oe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await qd(O,oe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Et),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,st),O.deleteBuffer(Et),O.deleteSync(oe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,N=null,G=0){y.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,y=arguments[1]);const W=Math.pow(2,-G),F=Math.floor(y.image.width*W),st=Math.floor(y.image.height*W),pt=N!==null?N.x:0,wt=N!==null?N.y:0;E.setTexture2D(y,0),O.copyTexSubImage2D(O.TEXTURE_2D,G,0,0,pt,wt,F,st),Lt.unbindTexture()},this.copyTextureToTexture=function(y,N,G=null,W=null,F=0){y.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,y=arguments[1],N=arguments[2],F=arguments[3]||0,G=null);let st,pt,wt,bt,Ft,Bt,Et,Qt,oe;const ce=y.isCompressedTexture?y.mipmaps[F]:y.image;G!==null?(st=G.max.x-G.min.x,pt=G.max.y-G.min.y,wt=G.isBox3?G.max.z-G.min.z:1,bt=G.min.x,Ft=G.min.y,Bt=G.isBox3?G.min.z:0):(st=ce.width,pt=ce.height,wt=ce.depth||1,bt=0,Ft=0,Bt=0),W!==null?(Et=W.x,Qt=W.y,oe=W.z):(Et=0,Qt=0,oe=0);const Ve=Ht.convert(N.format),te=Ht.convert(N.type);let At;N.isData3DTexture?(E.setTexture3D(N,0),At=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),At=O.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),At=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const Un=O.getParameter(O.UNPACK_ROW_LENGTH),ee=O.getParameter(O.UNPACK_IMAGE_HEIGHT),fn=O.getParameter(O.UNPACK_SKIP_PIXELS),Hi=O.getParameter(O.UNPACK_SKIP_ROWS),$e=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ce.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ce.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Bt);const Ns=y.isDataArrayTexture||y.isData3DTexture,he=N.isDataArrayTexture||N.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){const bn=Dt.get(y),Fs=Dt.get(N),rn=Dt.get(bn.__renderTarget),Kn=Dt.get(Fs.__renderTarget);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,rn.__webglFramebuffer),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let Zn=0;Zn<wt;Zn++)Ns&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(y).__webglTexture,F,Bt+Zn),y.isDepthTexture?(he&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,F,oe+Zn),O.blitFramebuffer(bt,Ft,st,pt,Et,Qt,st,pt,O.DEPTH_BUFFER_BIT,O.NEAREST)):he?O.copyTexSubImage3D(At,F,Et,Qt,oe+Zn,bt,Ft,st,pt):O.copyTexSubImage2D(At,F,Et,Qt,oe+Zn,bt,Ft,st,pt);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else he?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(At,F,Et,Qt,oe,st,pt,wt,Ve,te,ce.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(At,F,Et,Qt,oe,st,pt,wt,Ve,ce.data):O.texSubImage3D(At,F,Et,Qt,oe,st,pt,wt,Ve,te,ce):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,Et,Qt,st,pt,Ve,te,ce.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,Et,Qt,ce.width,ce.height,Ve,ce.data):O.texSubImage2D(O.TEXTURE_2D,F,Et,Qt,st,pt,Ve,te,ce);O.pixelStorei(O.UNPACK_ROW_LENGTH,Un),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ee),O.pixelStorei(O.UNPACK_SKIP_PIXELS,fn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Hi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,$e),F===0&&N.generateMipmaps&&O.generateMipmap(At),Lt.unbindTexture()},this.copyTextureToTexture3D=function(y,N,G=null,W=null,F=0){return y.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,y=arguments[2],N=arguments[3],F=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,G,W,F)},this.initRenderTarget=function(y){Dt.get(y).__webglFramebuffer===void 0&&E.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?E.setTextureCube(y,0):y.isData3DTexture?E.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?E.setTexture2DArray(y,0):E.setTexture2D(y,0),Lt.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,Lt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class rf extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fe,this.environmentIntensity=1,this.environmentRotation=new Fe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class i_ extends Ne{constructor(t=null,e=1,n=1,s,r,o,a,l,c=en,h=en,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fh extends ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ns=new qt,dh=new qt,Hr=[],ph=new _i,s_=new qt,Gs=new Vt,Vs=new Ds;class Es extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),ph.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(ph)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Vs.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),dh.multiplyMatrices(n,ns),Gs.matrixWorld=dh,Gs.raycast(t,Hr);for(let o=0,a=Hr.length;o<a;o++){const l=Hr[o];l.instanceId=r,l.object=this,e.push(l)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new i_(new Float32Array(s*this.count),s,this.count,Nl,An));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class r_ extends Ls{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const mh=new qt,dl=new Bl,Gr=new Ds,Vr=new R;class ra extends Te{constructor(t=new de,e=new r_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;mh.copy(s).invert(),dl.copy(t.ray).applyMatrix4(mh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,v=p;g<v;g++){const m=c.getX(g);Vr.fromBufferAttribute(u,m),gh(Vr,m,l,s,t,e,this)}}else{const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,v=p;g<v;g++)Vr.fromBufferAttribute(u,g),gh(Vr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function gh(i,t,e,n,s,r,o){const a=dl.distanceSqToPoint(i);if(a<e){const l=new R;dl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class of extends Ne{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fr extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new R,h=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Pn extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const v=[],m=n/2;let d=0;w(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(p,2));function w(){const M=new R,U=new R;let T=0;const A=(e-t)/n;for(let L=0;L<=r;L++){const S=[],x=L/r,D=x*(e-t)+t;for(let C=0;C<=s;C++){const P=C/s,B=P*l+a,X=Math.sin(B),H=Math.cos(B);U.x=D*X,U.y=-x*n+m,U.z=D*H,u.push(U.x,U.y,U.z),M.set(X,A,H).normalize(),f.push(M.x,M.y,M.z),p.push(P,1-x),S.push(g++)}v.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){const x=v[S][L],D=v[S+1][L],C=v[S+1][L+1],P=v[S][L+1];(t>0||S!==0)&&(h.push(x,D,P),T+=3),(e>0||S!==r-1)&&(h.push(D,C,P),T+=3)}c.addGroup(d,T,0),d+=T}function b(M){const U=g,T=new Pt,A=new R;let L=0;const S=M===!0?t:e,x=M===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;const D=g;for(let C=0;C<=s;C++){const B=C/s*l+a,X=Math.cos(B),H=Math.sin(B);A.x=S*H,A.y=m*x,A.z=S*X,u.push(A.x,A.y,A.z),f.push(0,x,0),T.x=X*.5+.5,T.y=H*.5*x+.5,p.push(T.x,T.y),g++}for(let C=0;C<s;C++){const P=U+C,B=D+C;M===!0?h.push(B,B+1,P):h.push(B+1,B,P),L+=3}c.addGroup(d,L,M===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yo extends Pn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new yo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dr extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const b=new R,M=new R,U=new R;for(let T=0;T<e.length;T+=3)p(e[T+0],b),p(e[T+1],M),p(e[T+2],U),l(b,M,U,w)}function l(w,b,M,U){const T=U+1,A=[];for(let L=0;L<=T;L++){A[L]=[];const S=w.clone().lerp(M,L/T),x=b.clone().lerp(M,L/T),D=T-L;for(let C=0;C<=D;C++)C===0&&L===T?A[L][C]=S:A[L][C]=S.clone().lerp(x,C/D)}for(let L=0;L<T;L++)for(let S=0;S<2*(T-L)-1;S++){const x=Math.floor(S/2);S%2===0?(f(A[L][x+1]),f(A[L+1][x]),f(A[L][x])):(f(A[L][x+1]),f(A[L+1][x+1]),f(A[L+1][x]))}}function c(w){const b=new R;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(w),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){const w=new R;for(let b=0;b<r.length;b+=3){w.x=r[b+0],w.y=r[b+1],w.z=r[b+2];const M=m(w)/2/Math.PI+.5,U=d(w)/Math.PI+.5;o.push(M,1-U)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){const b=o[w+0],M=o[w+2],U=o[w+4],T=Math.max(b,M,U),A=Math.min(b,M,U);T>.9&&A<.1&&(b<.2&&(o[w+0]+=1),M<.2&&(o[w+2]+=1),U<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function p(w,b){const M=w*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function g(){const w=new R,b=new R,M=new R,U=new R,T=new Pt,A=new Pt,L=new Pt;for(let S=0,x=0;S<r.length;S+=9,x+=6){w.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),T.set(o[x+0],o[x+1]),A.set(o[x+2],o[x+3]),L.set(o[x+4],o[x+5]),U.copy(w).add(b).add(M).divideScalar(3);const D=m(U);v(T,x+0,w,D),v(A,x+2,b,D),v(L,x+4,M,D)}}function v(w,b,M,U){U<0&&w.x===1&&(o[b]=w.x-1),M.x===0&&M.z===0&&(o[b]=U/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.vertices,t.indices,t.radius,t.details)}}class So extends dr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new So(t.radius,t.detail)}}class wo extends dr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wo(t.radius,t.detail)}}class Vl extends dr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vl(t.radius,t.detail)}}class bo extends de{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,p=new R,g=new Pt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const d=r+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let d=0;d<n;d++){const w=d+m,b=w,M=w+n+1,U=w+n+2,T=w+1;a.push(b,M,T),a.push(M,U,T)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wl extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,f=new R,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const w=[],b=d/n;let M=0;d===0&&o===0?M=.5/e:d===n&&l===Math.PI&&(M=-.5/e);for(let U=0;U<=e;U++){const T=U/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(T+M,1-b),w.push(c++)}h.push(w)}for(let d=0;d<n;d++)for(let w=0;w<e;w++){const b=h[d][w+1],M=h[d][w],U=h[d+1][w],T=h[d+1][w+1];(d!==0||o>0)&&p.push(b,M,T),(d!==n-1||l<Math.PI)&&p.push(M,U,T)}this.setIndex(p),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xl extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new R,u=new R,f=new R;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const v=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,w=(s+1)*p+g;o.push(v,m,w),o.push(m,d,w)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class nn extends Ls{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ql extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class o_ extends ql{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const oa=new qt,vh=new R,_h=new R;class af{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hl,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(vh),_h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_h),e.updateMatrixWorld(),oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const xh=new qt,Ws=new R,aa=new R;class a_ extends af{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ws),aa.copy(n.position),aa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(aa),n.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh)}}class Mh extends ql{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new a_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class l_ extends af{constructor(){super(new ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class c_ extends ql{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new l_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class h_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=yh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function yh(){return performance.now()}const Sh=new qt;class wh{constructor(t,e,n=0,s=1/0){this.ray=new Bl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new kl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sh),this}intersectObject(t,e=!0,n=[]){return pl(t,this,n,e),n.sort(bh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)pl(t[s],this,n,e);return n.sort(bh),n}}function bh(i,t){return i.distance-t.distance}function pl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)pl(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dl);const lf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class pr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const u_=new ur(-1,1,1,-1,0,1);class f_ extends de{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const d_=new f_;class Yl{constructor(t){this._mesh=new Vt(d_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,u_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class cf extends pr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ao.clone(t.uniforms),this.material=new xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Yl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Eh extends pr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class p_ extends pr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class m_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Pt);this._width=n.width,this._height=n.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cf(lf),this.copyPass.material.blending=Wn,this.clock=new h_}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Eh!==void 0&&(o instanceof Eh?n=!0:o instanceof p_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const g_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ts extends pr{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Pt(t.x,t.y):new Pt(256,256),this.clearColor=new ht(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qe(r,o,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new qe(r,o,{type:Sn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new qe(r,o,{type:Sn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=g_;this.highPassUniforms=ao.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Pt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=lf;this.copyUniforms=ao.clone(h.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:_s,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ht,this.oldClearAlpha=1,this.basic=new Qe,this.fsQuad=new Yl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Pt(.5,.5)},direction:{value:new Pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ts.BlurDirectionX=new Pt(1,0);Ts.BlurDirectionY=new Pt(0,1);function hf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new de;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Th(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][f]);const g=Th(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Th(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ye(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ah=6,$l=`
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
  }`,v_=`${$l}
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
  }`,__=`${$l}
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
  }`,x_=`${$l}
  void main() {
    // a few long fractures that come and go, over a chipped surface
    vec2 bent = vUv + (vec2(fbm(vUv, 6, 5, 3), fbm(vUv, 6, 5, 23)) - 0.5) * 0.16;
    vec3 a = cells(bent, 5, 41);
    float open_ = smoothstep(0.42, 0.62, fbm(vUv, 7, 3, 55));
    float chips = abs(fbm(bent, 16, 5, 13) - 0.5) * 2.0;
    float cracks = min(1.0 - open_ * smoothstep(0.05, 0.0, a.y - a.x) * 0.9, 0.45 + 0.55 * smoothstep(0.0, 0.22, chips));
    gl_FragColor = vec4(fbm(vUv, 5, 6, 91), fbm(vUv, 40, 4, 92), cracks, fbm(vUv, 2, 3, 93));
  }`,Ch=`
  precision highp float;
  varying vec2 vUv; uniform sampler2D source; uniform float texel, strength;
  void main() {
    float l = texture2D(source, vUv - vec2(texel, 0.0)).a, r = texture2D(source, vUv + vec2(texel, 0.0)).a;
    float d = texture2D(source, vUv - vec2(0.0, texel)).a, u = texture2D(source, vUv + vec2(0.0, texel)).a;
    gl_FragColor = vec4(clamp(vec2(l - r, d - u) * strength * 0.5 + 0.5, 0.0, 1.0), texture2D(source, vUv).a, 1.0);
  }`,Rh=new Vt(new hn(2,2)),M_=new ur(-1,1,1,-1,0,1);function $s(i,t,e,n={}){const s=new qe(t,t,{wrapS:sr,wrapT:sr,generateMipmaps:!0,depthBuffer:!1,minFilter:fi,magFilter:cn,anisotropy:8}),r=new xe({fragmentShader:e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",uniforms:Object.fromEntries(Object.entries(n).map(([a,l])=>[a,{value:l}]))});Rh.material=r;const o=i.getRenderTarget();return i.setRenderTarget(s),i.render(Rh,M_),i.setRenderTarget(o),r.dispose(),s.texture}let Ph=null;const Is={value:null};function y_(i){Ph??(Ph=$s(i,512,x_)),Is.value=Ph}const Dh=new Map;function S_(i,t){let e=Dh.get(t);if(!e){const s=.0009765625,r=l=>new ht(l),o=$s(i,1024,v_,{grassA:r(t.grass[0]),grassB:r(t.grass[1]),grassC:r(t.grass[2]),dirt:r(t.dirt),stone:r(t.rock)}),a=$s(i,1024,__,{dirt:r(t.dirt),stone:r(t.paving)});e={ground:o,trail:a,groundN:$s(i,1024,Ch,{source:o,texel:s,strength:1.6}),trailN:$s(i,1024,Ch,{source:a,texel:s,strength:3.2})},Dh.set(t,e)}return e}const Lh=new Map;function w_(i,t){let e=Lh.get(i);if(e)return e;const n=document.createElement("canvas");n.width=n.height=128;const s=n.getContext("2d");if(i==="leaf")for(let r=0;r<46;r++){const o=t(r,1)*Math.PI*2,a=Math.sqrt(t(r,2))*50,l=7+t(r,3)*6,c=120+r/46*135;s.save(),s.translate(64+Math.cos(o)*a,64+Math.sin(o)*a),s.rotate(t(r,4)*6.3),s.fillStyle=`rgb(${c},${c},${c})`,s.beginPath(),s.moveTo(-l,0),s.quadraticCurveTo(0,-l*.75,l,0),s.quadraticCurveTo(0,l*.75,-l,0),s.fill(),s.restore()}else{s.lineCap="round";for(let r=0;r<120;r++){const o=r/120,a=r%2?1:-1,l=(1-o*.75)*46+6,c=110+t(r,5)*145;s.strokeStyle=`rgb(${c},${c},${c})`,s.lineWidth=2.6,s.beginPath(),s.moveTo(2+o*112,64),s.lineTo(2+o*112+l*.55,64+a*l*(.75+t(r,6)*.3)),s.stroke()}s.strokeStyle="#777",s.lineWidth=4,s.beginPath(),s.moveTo(0,64),s.lineTo(118,64),s.stroke()}return e=new of(n),e.colorSpace=Je,Lh.set(i,e),e}const mr={value:0},or={value:Array.from({length:5},()=>new ie(0,0,9,0))};let la=0;function is(i,t,e){or.value[la].set(i,t,0,e),la=(la+1)%or.value.length}function b_(i){for(const t of or.value)t.z+=i}const uf=`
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
  }`,E_=`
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
  }`;function wn(i,t,e,n){return i.onBeforeCompile=s=>{Object.assign(s.uniforms,{grain:Is,clock:mr},e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
 uniform float clock;
${n.vertexHead??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${n.vertex??""}`).replace("#include <project_vertex>",`#include <project_vertex>
${n.vertexEnd??""}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
 uniform float clock;
${E_}
${n.head??""}`).replace("#include <color_fragment>",`#include <color_fragment>
${n.color??""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${n.rough??""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${n.normal??""}`),n.end&&(s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`${n.end}
#include <opaque_fragment>`)),n.softNormal&&(s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;"))},i.customProgramCacheKey=()=>t,i}function T_(i,t){if(t==="smooth")return i;const e=t==="wood",n=t==="metal";return wn(i,`finish-${t}`,{},{vertexHead:"varying vec3 vAt, vFace;",vertex:`
      mat4 whole = modelMatrix;
      #ifdef USE_INSTANCING
        whole = modelMatrix * instanceMatrix;
      #endif
      vec3 size = vec3(length(whole[0].xyz), length(whole[1].xyz), length(whole[2].xyz));
      vAt = position * size + whole[1].xyz * 0.37;
      vFace = normal;
      ${e?`// grain runs along the longest side
      vAt *= size.y > max(size.x, size.z) ? vec3(3.2, 0.5, 3.2) : size.x > size.z ? vec3(0.5, 3.2, 3.2) : vec3(3.2, 3.2, 0.5);`:""}`,head:"varying vec3 vAt, vFace;",color:`vec4 gr = grainAt(vAt * ${e?"0.9":n?"1.4":"0.85"}, vFace);
      float relief = ${e?"gr.g":n?"gr.r * 0.4":"gr.g * 0.45 + gr.b * 0.55"};
      diffuseColor.rgb *= ${e?"0.5 + 1.0 * gr.g":n?"0.75 + 0.5 * gr.r":"(0.62 + 0.7 * gr.r) * (0.6 + 0.4 * gr.b)"};`,rough:"roughnessFactor = clamp(roughnessFactor + (gr.r - 0.5) * 0.35, 0.05, 1.0);",normal:`normal = bumped(-vViewPosition, normal, relief, ${e?"0.035":n?"0.012":"0.05"});`})}const Uh=new Map;function Ct(i,t=0,e=1,n=.85,s="rough"){const r=`${i}:${t}:${e}:${n}:${s}`;let o=Uh.get(r);return o||(o=T_(new nn({color:i,emissive:t,emissiveIntensity:e,roughness:n,metalness:s==="metal"?.85:0,flatShading:s!=="metal"}),s),Uh.set(r,o)),o}const ae=new Dn(1,1,1),Fi=new wo(1,0),Ui=new So(1,0),Cn=new Vl(1,0),Ih=new Map;function jn(i,t){let e=Ih.get(i);return e||Ih.set(i,e=t()),e}const Js=(i,t,e,n=7)=>jn(`cyl:${i}:${t}:${e}:${n}`,()=>new Pn(i,t,e,n)),js=(i,t,e=6)=>jn(`cone:${i}:${t}:${e}`,()=>new yo(i,t,e)),fs=(i,t,e,n)=>jn(`torus:${i}:${t}:${e}:${n}`,()=>new Xl(i,t,e,n));function gt(i,t,e=0,n=0,s=0,r=1,o=r,a=r,l=!0){const c=new Vt(i,t);return c.position.set(e,n,s),c.scale.set(r,o,a),c.castShadow=l,c.receiveShadow=!0,c.userData.shared=!0,c}function St(i,t=0){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}const ds=.17,lo=.088,A_=.075,Nh=new Map;function C_(i){const t=Object.values(i).join();let e=Nh.get(t);if(!e){const n={vertexHead:"varying vec3 vAt, vFace; varying vec2 vWall; attribute vec2 wall;",vertexEnd:"vAt = transformed; vFace = normal; vWall = wall;"};e={stone:wn(new nn({color:i.stone,roughness:.93,side:we}),"brick",{moss:{value:new ht(i.moss)}},{...n,head:"varying vec3 vAt, vFace; varying vec2 vWall; uniform vec3 moss; float rand2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }",color:`
          vec4 gr = grainAt(vAt * 0.7, vFace), big = grainAt(vAt * 0.16 + 0.2, vFace);
          vec2 w = vWall / vec2(${ds}, ${lo});
          float row = floor(w.y);
          w.x += mod(row, 2.0) * 0.5 + rand2(vec2(row, 3.0)) * 0.3;
          vec2 f = fract(w), id = vec2(floor(w.x), row);
          float edge = min(min(f.x, 1.0 - f.x) * ${ds}, min(f.y, 1.0 - f.y) * ${lo}) + (gr.g - 0.5) * 0.012;
          float face = smoothstep(0.002, 0.014, edge);
          float one = rand2(id);
          diffuseColor.rgb *= mix(0.58, 1.0, face) * (0.8 + 0.34 * one) * (0.7 + 0.65 * gr.r) * (0.78 + 0.22 * gr.b) * (0.72 + 0.6 * big.r);
          // rain stains from the top, moss at the foot
          diffuseColor.rgb = mix(diffuseColor.rgb, moss * (0.4 + gr.g), smoothstep(0.55, 0.75, big.r + (1.0 - smoothstep(0.0, 0.9, vAt.y)) * 0.22 + (gr.g - 0.5) * 0.3) * 0.6);
          float relief = face * (0.8 + 0.5 * one) + gr.g * 0.25;`,normal:"normal = bumped(-vViewPosition, normal, relief, 0.011);"}),roof:wn(new nn({color:i.roof,roughness:.62,side:we}),"tiles",{},{...n,head:"varying vec3 vAt, vFace; varying vec2 vWall; float rand2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }",color:`
          vec2 w = vec2(vWall.x, vWall.y / ${A_});
          float row = floor(w.y);
          w.x += mod(row, 2.0) * 0.5;
          vec2 f = fract(w);
          float one = rand2(vec2(floor(w.x), row));
          // each course overlaps the one below with a rounded lip
          float lip = smoothstep(0.0, 0.22, f.y - 0.32 * pow(abs(f.x - 0.5) * 2.0, 2.0));
          diffuseColor.rgb *= (0.3 + 0.7 * lip) * (0.62 + 0.65 * one) * (0.7 + 0.6 * grainAt(vAt * 0.5, vFace).r);
          float relief = lip * (1.3 - f.y);`,normal:"normal = bumped(-vViewPosition, normal, relief, 0.016);"}),cloth:wn(new nn({color:i.cloth,roughness:.8,side:we,emissive:i.cloth,emissiveIntensity:.18}),"cloth",{},{vertexHead:"attribute vec2 wall; varying float vFold;",vertex:`float along = wall.x;
          float fold = sin(along * 9.0 - clock * 6.0 + position.x * 2.0 + position.z * 3.0);
          transformed.z += fold * 0.05 * along * 2.4; transformed.y += cos(along * 7.0 - clock * 5.0) * 0.018 * along - along * along * 0.12;
          vFold = fold * min(1.0, along * 4.0);`,head:"varying float vFold;",color:"diffuseColor.rgb *= 0.85 + 0.35 * vFold;"})},Nh.set(t,e)}return e}class ps{constructor(t=new R){et(this,"parts",{stone:[],roof:[],cloth:[],wood:[],glow:[],dark:[]});this.origin=t}from(t,e,n){return this.origin.set(t,e,n),this}add(t,e,n){const s=e.attributes.uv,r=new Float32Array(s.count*2);for(let a=0;a<s.count;a++)r.set(n(a,s.getX(a),s.getY(a)),a*2);e.setAttribute("wall",new ye(r,2)),e.deleteAttribute("uv"),e.translate(this.origin.x,this.origin.y,this.origin.z);const o=e.index?e.toNonIndexed():e;o!==e&&e.dispose(),this.parts[t].push(o)}drum(t,e,n,s,r,o,a=0,l=1){const c=Math.max(12,Math.round(s*34)),h=new Pn(r,s,o,c,a?8:1,!0).translate(t,e+o/2,n),u=Math.max(4,Math.round(Math.PI*2*s/ds))*ds;if(a){const g=h.attributes.position;for(let v=0;v<g.count;v++){const m=Math.atan2(g.getZ(v)-n,g.getX(v)-t),d=(g.getY(v)-e)/o,w=(.5+.5*Math.sin(m+l))*.75+St(Math.round(m*5)+l,l)*.35;g.setY(v,e+d*(o-Math.round(w*a/lo)*lo))}h.computeVertexNormals()}const f=h.attributes.position,p=a?.55:1;return this.add("stone",h,(g,v)=>[Math.round(v*u*p/ds*100)/100*ds,f.getY(g)*p]),a||this.cap(t,e+o,n,r),this}cap(t,e,n,s){this.add("stone",new fr(s,18).rotateX(-Math.PI/2).translate(t,e,n),(r,o,a)=>[o*s*2,a*s*2])}block(t,e,n,s,r,o,a=0,l="stone",c=0){const h=new Dn(s,r,o),u=[[o,r],[o,r],[s,o],[s,o],[s,r],[s,r]],f=e-r/2;return h.rotateZ(c).rotateY(a).translate(t,e,n),this.add(l,h,(p,g,v)=>{const[m,d]=u[Math.floor(p/4)];return[g*m,v*d+f]}),this}crown(t,e,n,s,r=.1){const o=Math.max(6,Math.round(Math.PI*2*s/(r*2)));this.drum(t,e-r*.9,n,s*.94,s*1.1,r*.9);for(let a=0;a<o;a++){const l=a/o*Math.PI*2;this.block(t+Math.cos(l)*s*1.02,e+r*.55,n+Math.sin(l)*s*1.02,r*.7,r*1.1,r*1.05,-l)}return this}battlement(t,e,n,s,r,o=.1){this.block(t,e+o*.1,n,s+o*.9,o*.7,r+o*.9);for(const[a,l,c]of[[s,r,0],[r,s,1]]){const h=Math.max(2,Math.round(a/(o*2)));for(let u=0;u<=h;u++)for(const f of[-1,1]){const p=-a/2+a*u/h,g=f*l/2;this.block(t+(c?g:p),e+o,n+(c?p:g),o,o*1.2,o)}}return this}cone(t,e,n,s,r){const o=Math.hypot(s,r),a=Math.max(8,Math.round(s*60)),l=new yo(s,r,20,6,!0).translate(t,e+r/2,n),c=l.attributes.position;for(let h=0;h<c.count;h++){const u=(c.getY(h)-e)/r,f=1-Math.sin(u*Math.PI)*.16;c.setXYZ(h,t+(c.getX(h)-t)*f,c.getY(h),n+(c.getZ(h)-n)*f)}return l.computeVertexNormals(),this.add("roof",l,(h,u,f)=>[u*a,f*o]),this.block(t,e+r,n,.018,.2,.018,0,"dark"),this}gable(t,e,n,s,r,o,a=0){const l=Math.hypot(r/2,o),c=Math.atan2(o,r/2);for(const h of[-1,1]){const u=new hn(s*1.08,l*1.12).rotateX(-Math.PI/2+h*-c).translate(0,o/2,h*r/4).rotateY(a).translate(t,e,n);this.add("roof",u,(f,p,g)=>[p*s*13,(h>0?g:1-g)*l])}for(const h of[-1,1]){const u=new de;u.setAttribute("position",new Xt([h*s/2,0,-r/2,h*s/2,0,r/2,h*s/2,o,0],3)),u.setAttribute("uv",new Xt([0,0,r,0,r/2,o],2)),u.computeVertexNormals(),u.rotateY(a).translate(t,e,n),this.add("stone",u,(f,p,g)=>[p,g+e])}return this}windows(t,e,n,s,r,o=0,a=.13){for(let l=0;l<r;l++){const c=o+l/r*Math.PI*2,h=t+Math.cos(c)*s,u=n+Math.sin(c)*s;this.block(h,e,u,.05,a*1.5,.105,-c),this.block(t+Math.cos(c)*(s+.02),e,n+Math.sin(c)*(s+.02),.03,a,.05,-c,"glow")}return this}flag(t,e,n,s=.5,r=1){this.block(t,e+s/2,n,.02,s,.02,0,"dark");const o=new hn(.42*r,.2*r,10,2),a=o.attributes.position;for(let l=0;l<a.count;l++)a.getX(l)/r+.21>.4&&Math.abs(a.getY(l))<.01&&a.setX(l,a.getX(l)-.1*r);return o.translate(.21*r,0,0).translate(t,e+s-.1*r,n),this.add("cloth",o,(l,c)=>[c*.42,0]),this}geometries(){return Object.entries(this.parts).filter(([,t])=>t.length).map(([t,e])=>{const n=hf(e);return e.forEach(s=>s.dispose()),[t,n]})}static meshes(t,e){const n=C_(e);return t.map(([s,r])=>{const o=s==="wood"?Ct(7229240,0,1,.9,"wood"):s==="dark"?Ct(2894380,0,1,.5,"metal"):s==="glow"?Ct(16767392,16751157,3.6,.5,"smooth"):n[s],a=new Vt(r,o);return a.castShadow=s!=="glow",a.receiveShadow=!0,a.userData.keepMaterial=!0,a})}}function R_(i){i.block(0,1.2,-.1,1.15,2.4,1.05),i.battlement(0,2.4,-.1,1.15,1.05);for(const[e,n]of[[-.58,-.62],[.58,-.62],[-.58,.42],[.58,.42]])i.drum(e,0,n,.21,.19,2.75).crown(e,2.75,n,.2,.075).cone(e,2.86,n,.23,.62),i.windows(e,2.1,n,.19,5,e);for(const e of[1,1.7])for(const n of[-.26,0,.26])i.block(n,e,.43,.12,.26,.05).block(n,e,.455,.06,.18,.03,0,"glow");for(const e of[1,1.7])for(const n of[-.32,.12])i.block(-.58,e,n,.05,.26,.12).block(-.605,e,n,.03,.18,.06,0,"glow");i.drum(.08,2.4,-.18,.37,.31,1.35).crown(.08,3.75,-.18,.33,.09),i.drum(.08,3.75,-.18,.22,.2,.42).cone(.08,4.15,-.18,.29,.95),i.windows(.08,3.1,-.18,.345,6,.4,.17).windows(.08,3.95,-.18,.2,6,.1),i.flag(.08,5,-.18,.45,1.15),i.block(.98,.42,.38,.72,.84,.6).gable(.98,.84,.38,.72,.6,.42);for(const e of[.8,1.14])i.block(e,.46,.69,.05,.2,.03,0,"glow");const t=[[-1.28,.1],[-.92,1.12],[.42,1.34],[1.46,.86],[1.5,-.5]];return t.forEach(([e,n],s)=>{const r=1.15+s%2*.3;i.drum(e,-.3,n,.27,.24,r+.3).crown(e,r,n,.25,.085),s%2?i.cone(e,r+.1,n,.3,.7):i.flag(e,r,n,.5,.8),i.windows(e,r-.32,n,.245,5,s);const o=t[s+1];if(!o)return;const a=o[0]-e,l=o[1]-n,c=Math.hypot(a,l),h=-Math.atan2(l,a);i.block(e+a/2,.28,n+l/2,c,1.1,.14,h);const u=Math.floor(c/.2);for(let f=1;f<u;f++)i.block(e+a*f/u,.89,n+l*f/u,.1,.12,.15,h)}),i}function P_(i,t,e,n,s){const r=n-t,o=s-e,a=Math.hypot(r,o),l=-Math.atan2(o,r),c=Math.max(8,Math.round(a/.13)),h=-o/a,u=r/a;for(let f=0;f<c;f++){const p=(f+.5)/c,g=t+r*p,v=e+o*p,m=Math.sin(p*Math.PI)*.2,d=.16+(Math.abs(p-.5)*2)**2.6;i.block(g,m-d/2,v,a/c*1.04,d,.5,l);for(const w of[-1,1])i.block(g+h*w*.24,m+.08,v+u*w*.24,a/c*1.04,.16,.06,l);if(f%4===0)for(const w of[-1,1])i.block(g+h*w*.24,m+.2,v+u*w*.24,.1,.12,.1,l)}return i}const ci=2.85;function D_(i){i.drum(0,.35,0,.44,.33,1.55).crown(0,1.9,0,.37,.09),i.windows(0,.95,0,.395,5,.6,.16).windows(0,1.5,0,.36,5,1.2,.14);for(let t=0;t<4;t++){const e=t*Math.PI/2+.3;i.block(Math.cos(e)*.47,.72,Math.sin(e)*.47,.2,.75,.13,-e),i.block(Math.cos(e)*.42,1.16,Math.sin(e)*.42,.14,.2,.1,-e,"stone",.5)}return i.drum(0,1.9,0,.16,.13,.22),i}function L_(i,t,e,n,s,r){i.drum(t,-.05,e,n*1.08,n,s,s*.75,r),i.drum(t,-.05,e,n*.86,n*.8,s*.94,s*.75,r);for(let o=0;o<9;o++){const a=St(r,o)*6.3,l=n*(1.05+St(r,o+20)*.45),c=.09+St(r,o+40)*.1;i.block(t+Math.cos(a)*l,c*.35,e+Math.sin(a)*l,c*1.5,c,c,a*2,"stone",(St(r,o+9)-.5)*.7)}return i}function U_(i,t){return i.drum(0,-.1,0,.27,.21,t).crown(0,t-.1,0,.24,.075).cone(0,t,0,.29,.66),i.windows(0,t*.62,0,.225,4,.3).windows(0,t*.3,0,.245,3,1),i.block(.36,.16,.1,.42,.4,.34).gable(.36,.36,.1,.42,.34,.24),i}const ml={dawn:{grass:[3557919,5663020,9277768],dirt:6244917,paving:10261122,rock:8222316,moss:5596460,strata:[3811354,9071176,12099712,6971224],bark:4863528,stone:11904911,roof:4154480,cloth:8011728,leaf:[15180724,15976143,14256800],cloudLit:15250069,cloudShade:6251144,abyss:2239564,haze:12159626,sun:16761735,sunPower:4.2,sunFrom:[-10,10.5,6],hemiSky:10335462,hemiGround:4864556,hemiPower:.85,mote:16769712,wet:0},amber:{grass:[5656616,8220724,12427863],dirt:6703151,paving:11048058,rock:9206376,moss:7302196,strata:[4139035,9724991,13214840,7360575],bark:4140066,stone:12098168,roof:8141352,cloth:3116938,leaf:[13128988,14518822,10695702],cloudLit:14721132,cloudShade:6047332,abyss:2169656,haze:11564124,sun:16758132,sunPower:4.4,sunFrom:[-11,8.5,5],hemiSky:10133720,hemiGround:4599850,hemiPower:.95,mote:16756832,wet:0},storm:{grass:[2639164,3956818,7311748],dirt:4603448,paving:8357780,rock:7107456,moss:4022094,strata:[2038814,4671570,7304320,3421762],bark:2827556,stone:8817818,roof:3424862,cloth:11549288,leaf:[3502174,4425326,2775632],cloudLit:7176376,cloudShade:2304073,abyss:461081,haze:2764888,sun:12900095,sunPower:4,sunFrom:[-9,11,6],hemiSky:8361696,hemiGround:2501184,hemiPower:1.35,mote:10479871,wet:1}},I_=new R(0,1,0);function He(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)t.toArray(n,s*3);return i.setAttribute("color",new ye(n,3)),i}function As(i){const t=i.map(n=>{const s=n.index?n.toNonIndexed():n;return s!==n&&n.dispose(),s}),e=hf(t);return t.forEach(n=>n.dispose()),e}function Pi(i,t=5){const e=new wo(1,t);e.deleteAttribute("uv");const n=Array.from({length:15},(o,a)=>{const l=St(i,a)*Math.PI*2,c=St(i+5,a)*1.7-.7,h=Math.sqrt(Math.max(0,1-c*c));return{n:new R(Math.cos(l)*h,c,Math.sin(l)*h).normalize(),d:.56+St(i+9,a)*.3}}),s=e.attributes.position,r=new R;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);const a=Math.sin(r.x*5+i)*Math.sin(r.y*6+i*2)*Math.sin(r.z*5.5+i*3);for(const{n:l,d:c}of n){const h=r.dot(l)-c;h>0&&r.addScaledVector(l,-h*.94)}r.multiplyScalar(1+a*.05),s.setXYZ(o,r.x,r.y,r.z)}return e.computeVertexNormals(),e}function ff(i,t=.8,e=0){return wn(new nn({vertexColors:!0,roughness:.92-e*.35,metalness:0}),"rock",{moss:{value:new ht(i)},growth:{value:t}},{vertexHead:"varying vec3 vAt, vFace;",vertexEnd:"vAt = transformed; vFace = normal;",head:"varying vec3 vAt, vFace; uniform vec3 moss; uniform float growth;",color:`
      vec4 gr = grainAt(vAt * 0.62, vFace), big = grainAt(vAt * 0.21 + 0.3, vFace);
      diffuseColor.rgb *= (0.5 + 1.0 * big.r) * (0.5 + 0.5 * gr.b) * (0.75 + 0.5 * gr.g);
      float mossy = smoothstep(0.64, 0.82, vFace.y * 0.36 + big.r * 0.7 + (gr.g - 0.5) * 0.4);
      diffuseColor.rgb = mix(diffuseColor.rgb, moss * (0.35 + 1.1 * gr.g), mossy * growth);
      diffuseColor.rgb *= 0.45 + 0.55 * smoothstep(-0.05, 0.3, vAt.y);
      float relief = gr.g * 0.35 + gr.b * 0.65;`,normal:"normal = bumped(-vViewPosition, normal, relief, 0.06);"})}function N_(i,t,e,n,s){const r=[],o=(l,c,h,u,f,p)=>{const g=new ht(s.rock).multiplyScalar(.8+St(e,f)*.45),v=Pi(e*7+f,p);v.applyMatrix4(new qt().compose(new R(i+l,h*u*.32,t+c),new Ye().setFromEuler(new Fe((St(e,f+3)-.5)*.5,St(e,f+4)*6.3,(St(e,f+5)-.5)*.5)),new R(h,h*u,h*(.8+St(e,f+6)*.3)))),r.push(He(v,g))},a=.95+St(e,1)*.35+n*.16;o((St(e,2)-.5)*.12,(St(e,3)-.5)*.12,.56,a,10,6),o(.3*(St(e,4)>.5?1:-1),.26,.27,.8,20,4);for(let l=0;l<4;l++){const c=St(e,30+l)*6.3;o(Math.cos(c)*.46,Math.sin(c)*.46,.06+St(e,40+l)*.08,.8,50+l,1)}return r}function gl(i,t,e,n){const s=i.distanceTo(t),r=new Pn(n,e,s,6,1,!0);return r.deleteAttribute("uv"),r.translate(0,s/2,0),r.applyQuaternion(new Ye().setFromUnitVectors(I_,t.clone().sub(i).normalize())),r.translate(i.x,i.y,i.z),r}const df=new hn(1,1);function pf(i,t,e,n,s){const r=df.clone().toNonIndexed();r.applyMatrix4(new qt().compose(i,e,new R(t,t,t)));const o=r.attributes.position,a=r.attributes.normal,l=new R;for(let c=0;c<o.count;c++)l.fromBufferAttribute(o,c).sub(n),l.y+=.12,l.normalize(),a.setXYZ(c,l.x,l.y,l.z);return He(r,s)}function F_(i,t,e,n,s){let r=0;const o=()=>St(n*3.1+7,++r),a=new R(t,-.06,e),l=new R(t,.95,e),c=[],h=new ht(s.bark),u=(g,v,m,d,w)=>{let b=g;for(let T=0;T<2;T++){v.add(new R((o()-.5)*.55,.12,(o()-.5)*.55)).normalize();const A=b.clone().addScaledVector(v,m/2),L=d*(T?.68:.84);i.wood.push(He(gl(b,A,T?d*.84:d,L),h)),b=A}if(w>=2&&c.push(b.clone()),w===3)return;const M=w===0?4:2+(o()>.5?1:0),U=o()*6.3;for(let T=0;T<M;T++){const A=U+T*Math.PI*2/M,L=v.clone().multiplyScalar(.75).add(new R(Math.cos(A),.15,Math.sin(A)).multiplyScalar(.8)).normalize();u(b,L,m*(.6+o()*.15),d*.6,w+1)}};u(a,new R((o()-.5)*.3,1,(o()-.5)*.3),.5+o()*.08,.075,0);for(let g=0;g<4;g++){const v=g*1.57+o();i.wood.push(He(gl(new R(t,.1,e),new R(t+Math.cos(v)*.2,-.05,e+Math.sin(v)*.2),.045,.012),h))}const f=new Ye,p=new Fe;for(const g of c)for(let v=0;v<4;v++){const m=g.clone().add(new R((o()-.5)*.26,(o()-.3)*.18,(o()-.5)*.26)),d=new ht(s.leaf[Math.floor(o()*s.leaf.length)]).multiplyScalar(.72+.5*Math.min(1,Math.max(0,(m.y-.5)*1.1))+o()*.12);f.setFromEuler(p.set(-.7+(o()-.5)*1.6,o()*6.3,o()*6.3)),i.leaves.push(pf(m,.2+o()*.12,f,l,d))}}function O_(i,t,e,n,s){const r=h=>St(n*2.3+1,h),o=1.25+r(1)*.45,a=new R((r(2)-.5)*.1,o,(r(3)-.5)*.1),l=new R(t,-.05,e);i.wood.push(He(gl(l,l.clone().add(a),.065,.008),new ht(s.bark)));const c=13;for(let h=0;h<c;h++){const u=h/(c-1),f=.2+u*(o-.22),p=(1-u)*.5+.07,g=u>.85?4:7,v=new R(t+a.x*u,f-.12,e+a.z*u);for(let m=0;m<g;m++){const d=m*Math.PI*2/g+h*.9+r(h*9+m)*.4,w=df.clone().toNonIndexed(),b=p*(.85+r(h*7+m)*.3);w.translate(.5,0,0).rotateX(-Math.PI/2+(r(h+m*5)-.5)*.7),w.scale(b,1,Math.min(.42,b*.95)).rotateZ(-.42-r(m+h)*.2+u*.5).rotateY(d).translate(v.x,f,v.z);const M=w.attributes.position,U=w.attributes.normal,T=new R;for(let A=0;A<M.count;A++)T.fromBufferAttribute(M,A).sub(v).normalize(),U.setXYZ(A,T.x,T.y+.35,T.z);i.leaves.push(He(w,new ht(s.leaf[(h+m)%s.leaf.length]).multiplyScalar(.75+u*.6+r(m*3+h)*.3)))}}}function Fh(i,t,e,n,s){const r=new R(t,.02,e),o=new Ye,a=new Fe;for(let l=0;l<9;l++){const c=u=>St(n+u,l),h=new R(t+(c(1)-.5)*.24,.05+c(2)*.12,e+(c(3)-.5)*.24);o.setFromEuler(a.set(-.7+(c(4)-.5)*1.4,c(5)*6.3,c(6)*6.3)),i.leaves.push(pf(h,.15+c(7)*.08,o,r,new ht(s).multiplyScalar(.7+c(8)*.7)))}}function z_(i,t,e){const n=wn(new nn({vertexColors:!0,roughness:.95}),"bark",{},{vertexHead:"varying vec3 vAt, vFace;",vertexEnd:"vAt = transformed; vFace = normal;",head:"varying vec3 vAt, vFace;",color:"vec4 gr = grainAt(vAt * vec3(2.6, 0.7, 2.6), vFace); diffuseColor.rgb *= 0.35 + 1.3 * gr.g; float relief = gr.g;",normal:"normal = bumped(-vViewPosition, normal, relief, 0.04);"}),s=wn(new nn({vertexColors:!0,map:w_(e?"needle":"leaf",St),alphaTest:.45,side:we,roughness:.75-t.wet*.2}),"leaf",{gusts:or},{vertexHead:uf,vertex:`float bend = max(0.0, position.y - 0.1);
      transformed.x += sin(clock * 1.3 + position.x * 1.7 + position.z) * 0.022 * bend + sin(clock * 3.7 + position.z * 9.0 + position.y * 7.0) * 0.008 * bend;
      vec2 air = gustAt(position.xz); transformed.xz += air * 0.16 * bend;`,softNormal:!0}),r=new Vt(As(i.wood),n),o=new Vt(As(i.leaves),s);for(const a of[r,o])a.castShadow=a.receiveShadow=!0;return[r,o]}function Qs(i,t,e,n){const s=new Dn(i,t,e,2,2,2);s.deleteAttribute("uv");const r=s.toNonIndexed();s.dispose();const o=r.attributes.position,a=Math.min(i,t,e)*.13;for(let l=0;l<o.count;l++){const c=[o.getX(l)/i*2,o.getY(l)/t*2,o.getZ(l)/e*2],h=c.filter(p=>Math.abs(p)>.9).length,u=h>=3?1:h===2?.55:0,f=.6+St(Math.round(c[0])*3+Math.round(c[1])*7+n,Math.round(c[2])*5+n)*.9;o.setXYZ(l,...[i,t,e].map((p,g)=>[o.getX(l),o.getY(l),o.getZ(l)][g]-(Math.abs(c[g])>.9?Math.sign(c[g])*a*u*f:0)))}return r.computeVertexNormals(),r}const Oi=(i,t)=>new ht(i).multiplyScalar(.72+St(t,3)*.55);function B_(i,t){const e=[He(new Dn(.8,.5,.8).translate(0,.25,0),new ht(i).multiplyScalar(.25))];e[0].deleteAttribute("uv");const n=.17;for(let s=0;s<3;s++)for(let r=0;r<4;r++){const o=s%2?[.24,.36,.3]:[.34,.24,.32];let a=-.45;o.forEach((l,c)=>{const h=t*50+s*13+r*5+c,u=Qs(l-.012,n-.012,.16,h);u.translate(a+l/2,n*(s+.5),.39+(St(h,2)-.5)*.035).rotateY(r*Math.PI/2),e.push(He(u,Oi(i,h))),a+=l})}for(let s=0;s<9;s++){const r=t*31+s,o=Qs(.3,.07,.3,r).translate((s%3-1)*.31,.535+St(r,1)*.015,(Math.floor(s/3)-1)*.31);e.push(He(o,Oi(i,r+9).multiplyScalar(.9)))}for(const[s,r]of[[-.33,-.33],[.33,-.33],[-.33,.33],[.33,.33]]){const o=t*17+s*10+r*3;e.push(He(Qs(.25,.2,.25,o).rotateY((St(o,4)-.5)*.12).translate(s,.66,r),Oi(i,o)))}return As(e)}function mf(i,t,e,n,s,r){const o=[];for(let a=0;a<t;a++){const l=i-a*n,c=Math.max(6,Math.round(l*24)),h=Math.PI*2*l/c,u=new Pn(l-.03,l-.03,e,12);u.deleteAttribute("uv"),o.push(He(u.translate(0,e*(a+.5),0),new ht(s).multiplyScalar(.7)));for(let f=0;f<c;f++){const p=r*40+a*19+f,g=Math.min(.2,l*.6),v=Qs(g,e-.008+(St(p,8)-.5)*.02,h*.97,p);v.translate(l-g/2+(St(p,6)-.5)*.03,e*(a+.5)+.004,0).rotateY((f+a%2/2)*Math.PI*2/c),o.push(He(v,Oi(s,p)))}}return As(o)}function k_(i,t,e,n){const s=[],r=2+Math.floor(St(e,1)*3);s.push(He(Qs(.3,.08,.3,e).translate(i,.02,t),Oi(n,e)));let o=.06;for(let a=0;a<r;a++){const l=.17+St(e,a+2)*.05,c=new Pn(.095-a*.004,.1-a*.004,l,12);if(c.deleteAttribute("uv"),a===r-1){const u=c.attributes.position;for(let f=0;f<u.count;f++)u.getY(f)>0&&u.setY(f,u.getY(f)-St(Math.round(u.getX(f)*90),Math.round(u.getZ(f)*90)+e)*.12)}const h=c.toNonIndexed();c.dispose(),h.computeVertexNormals(),h.rotateY(St(e,a)*3).translate(i+(St(e,a+7)-.5)*.02,o+l/2,t),s.push(He(h,Oi(n,e+a))),o+=l}if(St(e,9)>.4){const a=new Pn(.09,.09,.26,12);a.deleteAttribute("uv"),s.push(He(a.rotateZ(Math.PI/2).rotateY(St(e,5)*6).translate(i+.2,.06,t+.16),Oi(n,e+5)))}return s}function Oh(i,t){const e=wn(new nn({roughness:.95}),"root",{top:{value:new ht(t.strata[3])},band:{value:new ht(t.strata[1])},haze:{value:new ht(t.cloudShade)}},{vertexHead:"varying vec3 vAt, vFace;",vertexEnd:"vAt = transformed; vFace = normal;",head:"varying vec3 vAt, vFace; uniform vec3 top, band, haze;",color:`
      vec4 gr = grainAt(vAt * vec3(0.45, 0.3, 0.45), vFace);
      diffuseColor.rgb = mix(top, band, smoothstep(0.5, 0.62, grainAt(vAt * vec3(0.03, 0.5, 0.03), vFace).r) * 0.5) * (0.4 + 0.9 * gr.r) * (0.5 + 0.5 * gr.b);
      float relief = gr.g * 0.3 + gr.b * 0.7;`,normal:"normal = bumped(-vViewPosition, normal, relief, 0.08);",end:"outgoingLight = mix(outgoingLight, haze, smoothstep(-2.4, -7.0, vAt.y) * 0.45);"}),n=new Vt(As(i),e);return n.receiveShadow=!0,n}function ca(i,t){const e=new Vt(As(i),ff(t.moss,.8,t.wet));return e.castShadow=e.receiveShadow=!0,e}function H_(i){const t=new Pt(i.sunFrom[0],i.sunFrom[2]).normalize(),e=new xe({uniforms:{grain:Is,clock:mr,sun:{value:t},lit:{value:new ht(i.cloudLit)},shade:{value:new ht(i.cloudShade)},abyss:{value:new ht(i.abyss)},haze:{value:new ht(i.haze)}},vertexShader:"varying vec3 vAt; void main() { vAt = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.0); }",fragmentShader:`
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
      }`}),n=new Vt(new hn(190,190),e);return n.rotation.x=-Math.PI/2,n.position.y=-15,n}const zh=new Map;function G_(i,t){let e=zh.get(t);if(e)return e;const n=new rf,s=new Vt(new Wl(10,32,16),new xe({side:Ge,uniforms:{top:{value:new ht(t.hemiSky)},mid:{value:new ht(t.haze)},low:{value:new ht(t.cloudShade)},glow:{value:new ht(t.sun)},from:{value:new R(...t.sunFrom).normalize()}},vertexShader:"varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; uniform vec3 top, mid, low, glow, from;
      void main() {
        vec3 d = normalize(vDir);
        vec3 c = mix(mid, top, smoothstep(0.0, 0.55, d.y));
        c = mix(c, low * 0.7, smoothstep(0.05, -0.35, d.y));
        c += glow * (pow(max(dot(d, from), 0.0), 24.0) * 5.0);
        gl_FragColor = vec4(c, 1.0);
      }`}));n.add(s);const r=new ul(i);return e=r.fromScene(n,.02).texture,r.dispose(),s.geometry.dispose(),s.material.dispose(),zh.set(t,e),e}const ha=6,ua=1,si=16;function Hn(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=(h,u)=>St(n+h+e*13,s+u+e*7);return(c(0,0)*(1-a)+c(1,0)*a)*(1-l)+(c(0,1)*(1-a)+c(1,1)*a)*l}function V_(i,t,e){let n=9;const s=Math.floor(t),r=Math.floor(e);for(let o=r-2;o<=r+2;o++)for(let a=s-2;a<=s+2;a++){if(a<0||o<0||a>=i.w||o>=i.h||!i.tiles[o*i.w+a])continue;const l=Math.max(a-t,0,t-a-1),c=Math.max(o-e,0,e-o-1);n=Math.min(n,Math.hypot(l,c))}return n}const ss=(i,t,e)=>V_(i,t,e)-.1-Hn(t*1.7,e*1.7,1)*.16-Hn(t*5,e*5,2)*.06,Ti=(i,t)=>-.012-Hn(i*.9,t*.9,3)*.05-Hn(i*3,t*3,4)*.014;class W_{constructor(t){et(this,"texture");et(this,"canvas",document.createElement("canvas"));et(this,"goal",document.createElement("canvas"));et(this,"left",0);this.g=t;for(const e of[this.canvas,this.goal])e.width=t.w*si,e.height=t.h*si;this.texture=new of(this.canvas),this.texture.flipY=!1,this.texture.generateMipmaps=!1,this.texture.minFilter=cn}set(t,e){const n=this.g,s=this.goal.getContext("2d");s.globalCompositeOperation="source-over",s.globalAlpha=1,s.fillStyle="#000",s.fillRect(0,0,this.goal.width,this.goal.height),s.globalCompositeOperation="lighter",s.lineJoin=s.lineCap="round";for(const o of t)for(const[a,l]of[[1.25,.16],[1,.24],[.76,.3],[.5,.3]])s.strokeStyle=`rgba(255,0,0,${l})`,s.lineWidth=a*si,s.beginPath(),o.forEach((c,h)=>{const u=(c%n.w+.5)*si,f=(Math.floor(c/n.w)+.5)*si;h?s.lineTo(u,f):s.moveTo(u,f)}),s.stroke();const r=(o,a,l)=>{const c=(o%n.w+.5)*si,h=(Math.floor(o/n.w)+.5)*si,u=a*si,f=s.createRadialGradient(c,h,u*.45,c,h,u);f.addColorStop(0,`rgba(0,255,0,${l})`),f.addColorStop(1,"rgba(0,255,0,0)"),s.fillStyle=f,s.fillRect(c-u,h-u,u*2,u*2)};n.tiles.forEach((o,a)=>{o===2?r(a,.95,.85):o===3&&r(a,.75,.45)});for(const o of n.towers)r(o.r*n.w+o.c,o.kind==="wall"?.95:.85,.9);for(const o of n.spawns)r(o,1.1,.5);r(n.core,1.35,.9),this.left=e?.001:1.3}update(t){if(this.left<=0)return;this.left-=t;const e=this.canvas.getContext("2d");e.globalAlpha=this.left<=0?1:Math.min(1,t*4),e.drawImage(this.goal,0,0),this.texture.needsUpdate=!0}}function X_(i,t,e){const n=i.w/2,s=i.h/2,r=new W_(i),o={value:0},a=q=>({value:new ht(q)}),l={wear:{value:r.texture},extent:{value:new Pt(i.w,i.h)}},c=`uniform sampler2D wear; uniform vec2 extent;
    vec2 wearAt(vec3 at) { return texture2D(wear, at.xz / extent + 0.5).rg; }`,h=[],u=[],f=(i.w+ua*2)*ha,p=(i.h+ua*2)*ha,g=new Float32Array((f+1)*(p+1)),v=q=>q/ha-ua;for(let q=0;q<=p;q++)for(let Z=0;Z<=f;Z++)g[q*(f+1)+Z]=ss(i,v(Z),v(q));for(let q=0;q<p;q++)for(let Z=0;Z<f;Z++){const _t=[[Z,q],[Z,q+1],[Z+1,q+1],[Z+1,q]],ut=_t.map(([j,ot])=>g[ot*(f+1)+j]);if(ut.every(j=>j>=0))continue;const z=[];for(let j=0;j<4;j++){const ot=(j+1)%4,nt=_t[j],Rt=_t[ot];if(ut[j]<0&&z.push([v(nt[0]),v(nt[1]),!1]),ut[j]<0!=ut[ot]<0){const Ut=ut[j]/(ut[j]-ut[ot]);z.push([v(nt[0]+(Rt[0]-nt[0])*Ut),v(nt[1]+(Rt[1]-nt[1])*Ut),!0])}}for(let j=1;j<z.length-1;j++)for(const ot of[z[0],z[j],z[j+1]])h.push(ot[0]-n,Ti(ot[0],ot[1]),ot[1]-s);for(let j=0;j<z.length;j++){const ot=z[j],nt=z[(j+1)%z.length];ot[2]&&nt[2]&&u.push([ot[0],ot[1],nt[0],nt[1]])}}const m=new de;m.setAttribute("position",new Xt(h,3));const d=[];for(let q=0;q<h.length;q+=3){const Z=h[q]+n,_t=h[q+2]+s,ut=.08,z=new R(Ti(Z-ut,_t)-Ti(Z+ut,_t),2*ut,Ti(Z,_t-ut)-Ti(Z,_t+ut)).normalize();d.push(z.x,z.y,z.z)}m.setAttribute("normal",new Xt(d,3));const w=wn(new nn({roughness:1,metalness:0}),"turf",{...l,grid:o,wet:{value:t.wet},groundMap:{value:e.ground},groundN:{value:e.groundN},trailMap:{value:e.trail},trailN:{value:e.trailN}},{vertexHead:"varying vec3 vAt;",vertexEnd:"vAt = (modelMatrix * vec4(transformed, 1.0)).xyz;",head:`varying vec3 vAt; ${c}
      uniform sampler2D groundMap, groundN, trailMap, trailN; uniform float grid, wet;`,color:`
      vec2 uvG = vAt.xz / ${Ah.toFixed(1)}, uvT = vAt.zx / ${Ah.toFixed(1)} + 0.37;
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
      normal = normalize(normal + (viewMatrix * vec4(tilt.x, 0.0, tilt.y, 0.0)).xyz * mix(0.9, 1.15, worn));`}),b=new Vt(m,w);b.receiveShadow=!0;const M=[[0,0],[-.07,-.03],[-.2,.05],[-.36,.02],[-.52,-.05],[-.74,.07],[-.98,.04],[-1.24,.14],[-1.55,.16],[-1.9,.34],[-2.3,.62]],U=[],T=.12,A=(q,Z,_t)=>{let ut=ss(i,q+T,Z)-ss(i,q-T,Z),z=ss(i,q,Z+T)-ss(i,q,Z-T);const j=Math.hypot(ut,z)||1;ut/=j,z/=j;const[ot,nt]=M[_t];if(!_t)return[q-n,Ti(q,Z),Z-s];const Ut=(Hn(q*1.6+Z*1.6,q*1.6-Z*1.6+ot*.35,5)-.5)*(.18-ot*.22)+(Hn(q*4.5-Z*4.5,(q+Z)*4.5+ot*2.5,6)-.5)*.14-nt;return[q+ut*Ut-n,ot+(Hn(q*3,Z*3+_t,7)-.5)*.12*Math.min(1,-ot*3),Z+z*Ut-s]};for(const[q,Z,_t,ut]of u)for(let z=0;z<M.length-1;z++){const j=A(q,Z,z),ot=A(_t,ut,z),nt=A(_t,ut,z+1),Rt=A(q,Z,z+1);U.push(...j,...ot,...nt,...j,...nt,...Rt)}const L=new de;L.setAttribute("position",new Xt(U,3)),L.computeVertexNormals();const S=wn(new nn({roughness:.95,metalness:0,side:we}),"cliff",{l0:a(t.strata[0]),l1:a(t.strata[1]),l2:a(t.strata[2]),l3:a(t.strata[3]),moss:a(t.grass[1]),haze:a(t.cloudShade)},{vertexHead:"varying vec3 vAt, vFace;",vertexEnd:"vAt = transformed; vFace = normal;",head:"varying vec3 vAt, vFace; uniform vec3 l0, l1, l2, l3, moss, haze;",color:`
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
      float relief = gr.g * 0.4 + gr.b * 0.6;`,normal:"normal = bumped(-vViewPosition, normal, relief, 0.07);",end:"outgoingLight = mix(outgoingLight, haze, smoothstep(-2.0, -6.0, vAt.y) * 0.6);"}),x=new Vt(L,S);x.receiveShadow=!0,x.castShadow=!1;const D=[];for(let q=0;q<i.h;q++)for(let Z=0;Z<i.w;Z++){const _t=i.tiles[q*i.w+Z];if(!(_t!==1&&_t!==3))for(let ut=0;ut<95;ut++){const z=Z-.1+St(Z*31+ut,q*17+1)*1.2,j=q-.1+St(Z*13+ut,q*29+2)*1.2,ot=Hn(z*1.3,j*1.3,8)*.65+Hn(z*4,j*4,9)*.35;ot<.36+St(ut,Z+q)*.16||ss(i,z,j)>-.02||D.push({x:z,y:j,s:(ot-.2)*(.6+St(ut+Z,q)*.8),tint:St(ut,Z*7+q)})}}const C=new de;C.setAttribute("position",new Xt([-.5,0,0,.5,0,0,-.32,.55,.12,.32,.55,.12,0,1,.42],3)),C.setAttribute("normal",new Xt([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),C.setIndex([0,1,3,0,3,2,2,3,4]);const P=wn(new nn({roughness:.8,metalness:0,side:we}),"grass",{...l,gusts:or},{vertexHead:`varying float vUp, vGust; ${c} ${uf}`,vertex:`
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
        dot(instanceMatrix[2].xyz, lean) / dot(instanceMatrix[2].xyz, instanceMatrix[2].xyz));`,head:"varying float vUp, vGust;",color:"diffuseColor.rgb *= (0.45 + 0.95 * vUp) * (1.0 + vGust * 1.3);",softNormal:!0}),B=new Es(C,P,D.length),X=new qt,H=new Ye,$=new R(0,1,0),V=new ht,at=new ht;return D.forEach((q,Z)=>{const _t=.07+q.s*.19;X.compose(new R(q.x-n,Ti(q.x,q.y)-.005,q.y-s),H.setFromAxisAngle($,q.tint*40),new R(.026+q.s*.012,_t,_t)),B.setMatrixAt(Z,X),B.setColorAt(Z,V.setHex(t.grass[1]).lerp(at.setHex(t.grass[q.tint>.55?2:0]),St(Z,3)*.7).multiplyScalar(1.25))}),B.receiveShadow=!0,B.frustumCulled=!1,{meshes:[b,x,B],wear:r,grid:o,dispose(){m.dispose(),L.dispose(),C.dispose(),B.dispose(),w.dispose(),S.dispose(),P.dispose(),r.texture.dispose()}}}const ke={x:3.5,z:-2.2,r:1.95,h:5.6};function q_(i,t,e){const n=new hn(1,1,8,40),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=s.getX(o),l=.5-s.getY(o);s.setXYZ(o,a*(.3+l*.55)+i,-.13-l**1.4*6.2,t+.02+Math.sqrt(l)*.5-a*a*.12)}const r=new Vt(n,new xe({transparent:!0,depthWrite:!1,side:we,uniforms:{grain:Is,clock:mr,tint:{value:e}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vUv; uniform sampler2D grain; uniform float clock; uniform vec3 tint;
      void main() {
        float down = 1.0 - vUv.y;
        float a = texture2D(grain, vec2(vUv.x * 0.55, vUv.y * 0.42 + clock * 0.42)).g;
        float b = texture2D(grain, vec2(vUv.x * 1.1 + 0.3, vUv.y * 0.7 + clock * 0.62)).r;
        float streak = smoothstep(0.38, 0.72, a * 0.6 + b * 0.5);
        float edge = smoothstep(0.0, 0.16 + down * 0.2, vUv.x) * smoothstep(1.0, 0.84 - down * 0.2, vUv.x);
        float alpha = edge * mix(0.75, 0.0, smoothstep(0.35, 1.0, down)) * smoothstep(0.0, 0.03, down) * (0.35 + 0.75 * streak);
        gl_FragColor = vec4(mix(vec3(0.16, 0.3, 0.4), vec3(0.92, 0.97, 1.0), streak * 0.85 + down * 0.15) * tint, alpha);
      }`}));return r.renderOrder=2,r}function Y_(i,t){const e=ml[i.island.biome],n=new fe,s=i.w/2,r=i.h/2,o=(C,P)=>i.tiles[P*i.w+C],a=(C,P)=>C>=0&&P>=0&&C<i.w&&P<i.h&&o(C,P)!==0,l=i.island.biome==="storm",c=X_(i,e,S_(t,e));n.add(...c.meshes);const h={stone:e.stone,roof:e.roof,cloth:e.cloth,moss:e.moss},u=(C,P)=>(C.setAttribute("color",new Xt(Array.from({length:C.attributes.position.count},()=>P.toArray()).flat(),3)),C),f=[],p=new ps,g=new Set;for(let C=0;C<i.h-1;C++)for(let P=0;P<i.w-1;P++){const B=[C*i.w+P,C*i.w+P+1,(C+1)*i.w+P,(C+1)*i.w+P+1];B.some(X=>i.tiles[X]!==2||g.has(X))||(B.forEach(X=>g.add(X)),L_(p.from(0,0,0),P+1-s,C+1-r,.62,1.55,P+C*2))}const v=[],m=(C,P)=>{for(let B=1;B<=4;B++)for(let X=-B;X<=B;X++)for(let H=-B;H<=B;H++)if(!a(C+H,P+X))return B-1;return 4},d={wood:[],leaves:[]};let w=0,b=null;for(let C=0;C<i.h;C++)for(let P=0;P<i.w;P++){if(!a(P,C))continue;const B=C*i.w+P,X=o(P,C),H=P+.5-s,$=C+.5-r,V=St(P,C),at=m(P,C);if(v.push(Pi(P*5+C*11+400,3).applyMatrix4(new qt().compose(new R(H+(V-.5)*.3,-1.45-at*.5,$+(St(C,P)-.5)*.3),new Ye().setFromEuler(new Fe((V-.5)*.5,V*6,(St(C,P)-.5)*.5)),new R(.78,1.05+at*.55+V*.5,.78)))),g.has(B)){const ut=.2+V*.1;f.push(u(Pi(P*9+C,3).scale(ut,ut*.7,ut).translate(H+(H<0?-.2:.2)*(V>.5?1:-1),.02,$+(V-.5)*.3),new ht(e.rock)));continue}if(X===2){const ut=[[1,0],[-1,0],[0,1],[0,-1]].filter(([z,j])=>a(P+z,C+j)&&o(P+z,C+j)===2).length;if(f.push(...N_(H,$,P*17+C*5+1,ut,e)),V>.55)for(let z=0;z<3;z++){const j=gt(Cn,Ct(12560639,8146431,1.1,.15,"smooth"),H+.32+z*.05,.12+(z===1?.07:0),$-.3+z*.07,.045,.17+(z===1?.08:0),.045);j.rotation.set((z-1)*.25,0,(z-1)*-.35),n.add(j)}continue}if(X===3){(l?O_:F_)(d,H+(St(C,P)-.5)*.12,$+(V-.5)*.12,P*13+C*7,e),V>.4&&Fh(d,H+.34,$+.3,P+C*3,e.moss);continue}if(B===i.core||i.spawns.includes(B))continue;const q=a(P-1,C)?a(P+1,C)?0:.42:-.42,Z=a(P,C-1)?a(P,C+1)?0:.42:-.42;if(St(P+31,C)>.8){const ut=.05+V*.06;f.push(u(Pi(P*3+C,1).scale(ut,ut*.7,ut).translate(H+V*.6-.3,0,$-V*.5+.25),new ht(e.rock)))}if(!q&&!Z)continue;const _t=St(P+17,C+5);if(St(P+3,C+11)>.86&&w<9){w++;const ut=H+q,z=$+Z;n.add(gt(ae,Ct(3877408,0,1,.9,"wood"),ut,.24,z,.045,.52,.045)),n.add(gt(ae,Ct(3877408,0,1,.9,"wood"),ut+.06,.48,z,.16,.035,.035)),n.add(gt(ae,Ct(2762276,0,1,.45,"metal"),ut+.12,.445,z,.09,.02,.09)),n.add(gt(ae,Ct(16767392,16751157,4,.5,"smooth"),ut+.12,.385,z,.062,.09,.062,!1))}else _t>.84?f.push(...k_(H+q*.9,$+Z*.9,P*5+C,e.paving)):_t>.5&&Fh(d,H+q,$+Z,P*7+C,l?e.leaf[1]:_t>.68?e.moss:e.grass[1])}for(let C=i.h-1;C>=0&&!b;C--)for(let P=Math.floor(i.w*.3);P<i.w;P++)if(a(P,C)){b=[P,C];break}const M=[];for(let C=0;C<12;C++){const P=C/12*Math.PI*2+St(C)*.4,B=.2+St(C,4)*.5,X=ca([u(Pi(C+60,4).scale(B,B*.85,B),new ht(e.rock).multiplyScalar(.75))],e),H=-1.6-St(C,2)*2.6;X.position.set(Math.cos(P)*(s+2+St(C,7)*2),H,Math.sin(P)*(r+2+St(C,8)*2)),M.push({o:X,y:H,k:C}),n.add(X)}const U={x:i.core%i.w+.5-s+ke.x,z:Math.floor(i.core/i.w)+.5-r+ke.z},T=Math.hypot(ke.x,ke.z),A=ke.x/T,L=ke.z/T;R_(p.from(U.x,.02,U.z)),P_(p.from(0,.02,0),U.x-ke.x+A*.78,U.z-ke.z+L*.78,U.x-A*1.2,U.z-L*1.2);const S=(C,P)=>{const B=Pi(P,7),X=B.attributes.position;for(let H=0;H<X.count;H++){const $=X.getY(H);X.setY(H,$>.12?.12+($-.12)*.04:$*.5)}return B.computeVertexNormals(),B.scale(C,.9,C).translate(0,-.12,0)},x=(C,P,B,X,H,$)=>Array.from({length:H},(V,at)=>{const q=at*2.4+$,Z=Math.sqrt((at+.5)/H)*.8,_t=B*(.34+St($,at)*.14);return Pi($*3+at,3).applyMatrix4(new qt().compose(new R(C+Math.cos(q)*Z*B,-X*(.3+(1-Z)*.75),P+Math.sin(q)*Z*B),new Ye().setFromEuler(new Fe(0,q,0)),new R(_t,X*(.42+(1-Z)*.35),_t)))});return f.push(u(S(ke.r*1.32,7).translate(U.x,0,U.z),new ht(e.rock))),v.push(...x(U.x,U.z,ke.r*1.12,2.1,26,5)),n.add(...ps.meshes(p.geometries(),h)),[[-s-1.8,-1.6,r*.55,1.5],[s*.28,-2.2,-r-3.6,1.25]].forEach(([C,P,B,X],H)=>{const $=new fe;$.add(ca([u(S(.85,90+H),new ht(e.rock))],e),Oh(x(0,0,.72,1,8,11+H),e)),$.add(...ps.meshes(U_(new ps,X).geometries(),h)),$.position.set(C,P,B),$.userData.still=!0,M.push({o:$,y:P,k:H+20}),n.add($)}),n.add(Oh(v,e)),f.length&&n.add(ca(f,e)),d.leaves.length&&n.add(...z_(d,e,l)),b&&n.add(q_(b[0]+.5-s,b[1]+1-r,new ht(e.sun).lerp(new ht(16777215),.4).multiplyScalar(l?.5:.9))),n.add(H_(e)),{root:n,terrain:c,dispose(){c.dispose(),n.traverse(C=>{!(C instanceof Vt)||C.userData.shared||(C.geometry.dispose(),C.userData.keepMaterial||C.material.dispose())})},animate(C,P){mr.value=C,c.wear.update(P);for(const B of M)B.o.position.y=B.y+Math.sin(C*.6+B.k)*.25,B.o.userData.still||(B.o.rotation.y=C*.06+B.k)}}}const Bh=45,fa=.7;class $_{constructor(t){et(this,"ratio");et(this,"times",[]);et(this,"skip",0);et(this,"clock",0);et(this,"loweredAt",-1/0);et(this,"from",{ratio:0,ms:0,steps:0});et(this,"pointless",!1);this.best=t,this.ratio=t}frame(t){if(this.clock+=t,t>1e3)return!1;if(this.skip>0)return this.skip--,!1;if(this.times.push(t)<Bh)return!1;const e=this.times.sort((n,s)=>n-s)[Bh>>1];if(this.times=[],this.from.steps){const n=e<this.from.ms*.9;if(!n&&(this.from.steps>=2||this.ratio<=fa))return this.pointless=!0,this.set(this.from.ratio,0);n&&(this.from.steps=0)}return e<=24||this.pointless||this.ratio<=fa?!1:(this.from.steps||(this.from={ratio:this.ratio,ms:e,steps:0}),this.loweredAt=this.clock,this.set(Math.max(fa,this.ratio*.8),this.from.steps+1))}newBattle(){return this.pointless=!1,this.ratio===this.best||this.clock-this.loweredAt<3e5?!1:this.set(this.best,0)}set(t,e){return this.ratio=t,this.from.steps=e,this.skip=8,!0}}const co=10721932,tr=16762460,ri=()=>Ct(8215104,0,1,.85,"wood"),da=()=>Ct(14263880,0,1,.32,"metal"),Ks=()=>Ct(5921894,0,1,.42,"metal"),j_={stone:11576462,roof:4154480,cloth:8011728,moss:5596460},kh=new Map;function eo(i,t){let e=kh.get(i);return e||kh.set(i,e=t(new ps).geometries()),ps.meshes(e,j_).map(n=>(n.userData.shared=!0,n))}let K_=null;const jl=i=>gt(i,K_??(K_=ff(5923384,.35))),gf=8146431,hi=3270352,vn=16727423;function Z_(i,t){i.add(jl(jn("plinth",()=>mf(.45,2,.12,.07,co,3))));for(let e=0;e<t;e++)i.add(gt(ae,Ct(tr,tr,.6),-.16+e*.16,.18,.4,.09,.07,.05))}function pa(i,t,e=0){const n=new fe,s=[];let r=null,o=.9;if(i==="wall"){const a=e%4;return n.add(jl(jn(`wall:${a}`,()=>B_(co,a+1)))),{root:n,turret:r,spin:s,tip:.6}}if(Z_(n,t),i==="bolt"){const a=.82+t*.24;for(const[u,f]of[[-.21,-.21],[.21,-.21],[-.21,.21],[.21,.21]]){const p=gt(ae,ri(),u,.22+a/2,f,.075,a,.075);p.rotation.set(f*.3,0,-u*.3),n.add(p)}const l=Math.atan2(a*.7,.4),c=Math.hypot(a*.7,.4);for(let u=0;u<4;u++)for(const f of[-1,1]){const p=new fe;p.rotation.y=u*Math.PI/2;const g=gt(ae,ri(),0,.24+a/2,.22,c,.035,.03);g.rotation.z=l*f,p.add(g),n.add(p)}for(let u=0;u<5;u++)n.add(gt(ae,ri(),(u-2)*.128,.25+a,0,.118,.05,.64));for(const[u,f,p,g]of[[0,.31,.66,.035],[0,-.31,.66,.035],[-.32,0,.035,.62]])n.add(gt(ae,ri(),u,.31+a,f,p,.09,g));r=new fe,r.position.y=.36+a,r.add(gt(Js(.07,.1,.14,8),Ks(),0,.02,0)),r.add(gt(ae,ri(),.08,.14,0,.72,.07,.1)),r.add(gt(ae,Ks(),-.16,.18,0,.12,.05,.13));const h=.33+t*.05;for(const u of[-1,1]){const f=gt(ae,t?da():ri(),.29,.16,u*h*.48,.055,.055,h);f.rotation.y=u*.42,r.add(f);const p=gt(ae,Ct(15260864),.03,.17,u*h*.46,.4,.012,.012,!1);p.rotation.y=u*.72,r.add(p)}if(r.add(gt(ae,ri(),.2,.195,0,.5,.025,.025)),r.add(gt(js(.045,.14,5),Ct(hi,hi,1.6,.4,"smooth"),.5,.195,0).rotateZ(-Math.PI/2)),t===2)for(const u of[-.09,.09])r.add(gt(ae,da(),.06,.18,u,.5,.05,.02));n.add(r),t&&n.add(...eo(`pennant:${t}`,u=>{for(const[f,p]of t>1?[[-.3,-.3],[-.3,.3]]:[[-.3,-.3]])u.flag(f,.3+a,p,.5,.62);return u})),o=.55+a}else if(i==="mortar"){const a=.3+t*.035,l=.5+t*.16;n.add(...eo(`bastion:${t}`,h=>h.drum(0,.22,0,a+.08,a+.03,l).crown(0,.22+l,0,a+.04,.075).windows(0,.22+l*.45,0,a+.05,5,.3,.1))),r=new fe,r.position.y=.27+l;const c=new fe;c.rotation.z=-.75,c.add(gt(Js(.14+t*.025,.18+t*.02,.52+t*.08,18),Ks(),0,.2,0)),c.add(gt(fs(.14+t*.025,.028,8,20),Ct(16751165,16742943,1.4),0,.46+t*.04,0).rotateX(Math.PI/2)),r.add(c);for(const h of[-.2,.2])r.add(gt(ae,ri(),0,.06,h,.3,.2,.05));c.add(gt(fs(.17+t*.022,.022,6,18),da(),0,.08,0).rotateX(Math.PI/2)),n.add(r),o=.7+l}else if(i==="arc"){const a=1.02+t*.28;n.add(gt(Js(.07,.2,a,8),Ct(4934232,0,1,.6),0,.24+a/2,0));for(let c=0;c<3;c++){const h=c*Math.PI*2/3,u=gt(ae,Ks(),Math.cos(h)*.15,.22+a*.42,Math.sin(h)*.15,.04,a*.85,.04);u.rotation.set(-Math.sin(h)*.2,0,Math.cos(h)*.2),n.add(u)}for(let c=0;c<=t+1;c++){const h=.4+c*(a-.2)/(t+2);n.add(gt(fs(.2-c*.022,.02,8,24),Ct(13073221,0,1,.28,"metal"),0,h,0).rotateX(Math.PI/2))}const l=gt(Fi,Ct(13219583,gf,2.6,.2,"smooth"),0,.42+a,0,.14+t*.025);n.add(l),s.push(l),o=.42+a}else{const a=.92+t*.24;n.add(...eo(`obelisk:${t}`,c=>c.drum(0,.22,0,.21,.12,a*.6))),n.add(gt(Cn,Ct(10482687,hi,.6,.12,"smooth"),0,.24+a*.78,0,.16+t*.025,a*.36,.16+t*.025));for(let c=0;c<3+t;c++){const h=c/(3+t)*Math.PI*2,u=gt(Cn,Ct(10482687,hi,.4,.12,"smooth"),Math.cos(h)*.27,.36,Math.sin(h)*.27,.07,.17,.07);u.rotation.set(Math.sin(h)*.4,0,-Math.cos(h)*.4),n.add(u)}const l=gt(fs(.3,.02,4,18),Ct(hi,hi,1.8,.4,"smooth"),0,.3+a,0);l.rotation.x=Math.PI/2,n.add(l),s.push(l),o=.3+a}return{root:n,turret:r,spin:s,tip:o}}const Hh=()=>Ct(16777215,vn,3);function rs(i,t,e,n,s){i.add(gt(ae,Hh(),t,e,-n,s*.6,s,s,!1)),i.add(gt(ae,Hh(),t,e,n,s*.6,s,s,!1))}function Gh(i){const t=new fe,e=new fe,n=[];t.add(e);let s=.75;if(i==="drifter"){e.add(gt(Ui,Ct(4928870,2756421),0,.33,0,.23)),e.add(gt(Fi,Ct(7162511),-.06,.55,0,.14)),rs(e,.19,.38,.08,.06);for(const r of[-.22,.22]){const o=gt(Ui,Ct(3482957),.04,.22,r,.09);e.add(o),n.push(o)}}else if(i==="skitter"){e.add(gt(Cn,Ct(11022943,4000288),0,.2,0,.27,.13,.15)),e.add(gt(js(.07,.24,4),Ct(16743080,vn,.6),-.14,.34,0).rotateZ(.7)),rs(e,.2,.22,.05,.045);for(const[r,o]of[[.1,-.16],[-.12,-.16],[.1,.16],[-.12,.16]]){const a=gt(ae,Ct(5904949),r,.1,o,.05,.2,.05);e.add(a),n.push(a)}s=.6}else if(i==="bulwark"){e.add(gt(ae,Ct(5591150),0,.42,0,.42,.48,.5)),e.add(gt(ae,Ct(3814994),.02,.76,0,.28,.22,.28)),e.add(gt(ae,Ct(9077672,0,1,.45),.29,.42,0,.08,.56,.6)),e.add(gt(Cn,Ct(vn,vn,1.3),.35,.44,0,.03,.14,.12,!1)),rs(e,.17,.78,.07,.05);for(const r of[-.33,.33])e.add(gt(Ui,Ct(7038344),-.02,.62,r,.15));for(const r of[-.15,.15]){const o=gt(ae,Ct(2959682),0,.12,r,.18,.24,.16);e.add(o),n.push(o)}s=1.05}else if(i==="splitter"||i==="mote"){const r=i==="mote"?.5:1;e.add(gt(Fi,Ct(16746178,10231659,.9,.3),0,.36*r,0,.27*r));for(let o=0;o<(i==="mote"?0:3);o++){const a=gt(Cn,Ct(16761312,14040466,1.2),0,.4,0,.09);e.add(a),n.push(a)}rs(e,.23*r,.4*r,.07*r,.05*r),s=i==="mote"?.45:.85}else if(i==="gale"){const r=new fe;r.position.y=.95,r.add(gt(Cn,Ct(3956648,1057871),0,0,0,.3,.09,.13));for(const o of[-1,1]){const a=new fe,l=jn(`wing:${o}`,()=>{const h=new de;return h.setAttribute("position",new Xt([.18,0,0,-.2,0,0,-.14,0,.55*o],3)),h.computeVertexNormals(),h}),c=Ct(7314408,1916032,1.01);c.side=we,a.add(gt(l,c)),a.position.z=.08*o,a.userData.side=o,r.add(a),n.push(a)}r.add(gt(ae,Ct(2967421),-.36,0,0,.3,.03,.03)),rs(r,.24,.04,.05,.045),e.add(r),s=1.35}else if(i==="mender"){e.add(gt(js(.27,.62,7),Ct(3107669,863008),0,.31,0)),e.add(gt(Fi,Ct(1918006),0,.64,0,.14)),rs(e,.12,.64,.05,.04);const r=gt(fs(.22,.028,4,16),Ct(8257456,4063114,2.2),0,.9,0);r.rotation.x=Math.PI/2,e.add(r),n.push(r),s=1.05}else{e.add(gt(Ui,Ct(2760522,1706035),0,.95,0,.52)),e.add(gt(Fi,Ct(16751300,vn,2.4),.38,.98,0,.2));for(let r=0;r<6;r++){const o=gt(Ui,Ct(r%2?4864632:3549788),0,.9,0,.13+r%3*.04);e.add(o),n.push(o)}e.add(gt(js(.3,.5,6),Ct(1840180),0,.28,0).rotateX(Math.PI));for(const r of[-.24,.24])e.add(gt(js(.09,.4,5),Ct(vn,vn,.8),-.05,1.48,r).rotateX(r>0?.35:-.35));s=1.95}return{root:t,body:e,limbs:n,height:s}}function J_(i,t,e,n){const s=e*8+n;if(i==="drifter")t.body.position.y=Math.abs(Math.sin(s*.6))*.07,t.limbs.forEach((r,o)=>{r.position.x=.04+Math.sin(s*.6+o*Math.PI)*.1});else if(i==="skitter"||i==="bulwark"){const r=i==="skitter"?2:.6;t.limbs.forEach((o,a)=>{o.rotation.z=Math.sin(s*r+a%2*Math.PI)*.5}),i==="bulwark"&&(t.body.rotation.x=Math.sin(s*.6)*.04)}else i==="splitter"||i==="mote"?(t.body.position.y=Math.sin(s*.7)*.06+.04,t.limbs.forEach((r,o)=>{const a=e*2.4+o*2.1+n;r.position.set(Math.cos(a)*.36,.42+Math.sin(a*1.7)*.1,Math.sin(a)*.36)})):i==="gale"?(t.body.position.y=Math.sin(s*.35)*.12,t.limbs.forEach(r=>{r.rotation.x=-r.userData.side*Math.sin(s*.9)*.6})):i==="mender"?(t.body.position.y=Math.sin(s*.4)*.05,t.limbs[0].position.y=.9+Math.sin(e*4+n)*.06):(t.body.position.y=Math.sin(e*2+n)*.08,t.limbs.forEach((r,o)=>{const a=e*1.5+o*Math.PI/3;r.position.set(Math.cos(a)*.82,.9+Math.sin(a*2+o)*.25,Math.sin(a)*.82),r.rotation.set(a,a*1.3,0)}))}function Vh(){const i=new fe;i.add(jl(jn("beacon",()=>mf(.86,4,.13,.13,co,21)))),i.add(...eo("beacon",D_));for(let n=0;n<4;n++){const s=n*Math.PI/2+Math.PI/4;i.add(gt(Js(.05,.075,.7,10),Ct(co),Math.cos(s)*.6,.6,Math.sin(s)*.6)),i.add(gt(Js(.1,.05,.08,10),Ks(),Math.cos(s)*.6,.98,Math.sin(s)*.6)),i.add(gt(Fi,Ct(tr,16747050,4,.5,"smooth"),Math.cos(s)*.6,1.07,Math.sin(s)*.6,.07,.1,.07))}const t=gt(Cn,Ct(13615359,gf,1.05,.06,"smooth"),0,ci,0,.34,.6,.34);i.add(t);const e=[.62,.8].map((n,s)=>{const r=gt(fs(n,.018,8,64),Ct(s?hi:tr,s?hi:tr,1.3,.3,"smooth"),0,ci,0);return i.add(r),r});return{root:i,crystal:t,rings:e}}function Q_(){const i=new fe,t=Ct(3485754,0,1,.75);for(const n of[-1,1]){for(let s=0;s<7;s++){const r=s/6,o=.27*(1-r*.72),a=gt(Ui,t,0,.12+r*2,n*(.62+Math.sin(r*2.6)*.16-r*r*.42),o,o*1.55,o*.95);a.rotation.set(-n*r*.55,s*1.3,0),i.add(a),s%2&&i.add(gt(Cn,Ct(vn,vn,2.4,.3,"smooth"),.12-r*.05,.14+r*2,n*(.56+Math.sin(r*2.6)*.16-r*r*.42),.035,.11*(1.2-r*.5),.035,!1))}for(let s=0;s<3;s++)i.add(gt(Ui,t,.25-s*.24,.04,n*(.72+s%2*.14),.13-s*.02))}i.add(gt(Cn,Ct(vn,vn,3,.2,"smooth"),0,2.3,0,.09,.2,.09,!1));const e=new Vt(jn("veil",()=>new fr(1,40).scale(.55,.95,1).rotateY(Math.PI/2)),ex());return e.position.y=1.02,e.userData.shared=!0,i.add(e),{root:i,rings:[]}}let tx=null;const ex=()=>tx??(tx=new xe({uniforms:{grain:Is,clock:mr},transparent:!0,depthWrite:!1,side:we,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vUv; uniform sampler2D grain; uniform float clock;
    void main() {
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p), a = atan(p.y, p.x) / 6.2832;
      float swirl = texture2D(grain, vec2(a * 2.0 + r * 0.9 - clock * 0.13, r * 0.55 - clock * 0.22)).r;
      float fine = texture2D(grain, vec2(a * 4.0 - r * 1.4 + clock * 0.21, r * 0.9 - clock * 0.4)).g;
      float body = smoothstep(1.0, 0.72, r + (swirl - 0.5) * 0.35);
      float hot = smoothstep(0.42, 0.75, swirl * 0.65 + fine * 0.45) + smoothstep(0.55, 0.0, r) * 0.5 + smoothstep(0.62, 0.9, r) * 0.7;
      vec3 c = mix(vec3(0.16, 0.0, 0.1), vec3(3.4, 0.35, 1.1), hot);
      gl_FragColor = vec4(c, body * 0.94);
    }`})),os=3600,as=320,Xs=560,Wr=420,ma=1500,Xr=[],Wh=()=>new Qe({vertexColors:!0,blending:_s,transparent:!0,side:we,depthWrite:!1}),Xh=()=>jn("fx-ring",()=>{const i=new bo(.62,1,48,6),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const s=Math.max(0,(Math.hypot(t.getX(n),t.getY(n))-.62)/.38);e.fill(s>.9?0:s**2.6*1.5,n*3,n*3+3)}return i.setAttribute("color",new ye(e,3)),i}),qh=new Dn(1,1,1),vf=new qt().makeScale(0,0,0);function ga(i,t,e){const n=new Es(i,t,e);n.frustumCulled=!1;for(let s=0;s<e;s++)n.setMatrixAt(s,vf);return n}class Yh{constructor(){et(this,"root",new fe);et(this,"parts",[]);et(this,"head",0);et(this,"pos",new Float32Array(os*3));et(this,"col",new Float32Array(os*3));et(this,"size",new Float32Array(os));et(this,"geo",new de);et(this,"uniforms",{scale:{value:60}});et(this,"transient",[]);et(this,"color",new ht);et(this,"puffs",Array.from({length:as},()=>({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:0})));et(this,"puffHead",0);et(this,"puffPos",new Float32Array(as*3));et(this,"puffLook",new Float32Array(as*2));et(this,"puffCol",new Float32Array(as*3));et(this,"puffGeo",new de);et(this,"chunks",Array.from({length:Xs},()=>({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:0,rx:0,ry:0,spin:0})));et(this,"chunkHead",0);et(this,"rubble",new Es(new So(1,0),new nn({roughness:.75,flatShading:!0}),Xs));et(this,"coins",Array.from({length:Wr},()=>({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:0,rx:0,ry:0,spin:0,fly:0,sx:0,sy:0,sz:0})));et(this,"coinHead",0);et(this,"gold",ga(new Pn(1,1,.3,12),new nn({color:16765527,emissive:16754202,emissiveIntensity:.55,metalness:.7,roughness:.24}),Wr));et(this,"purse",null);et(this,"onCoin",()=>{});et(this,"zaps",[]);et(this,"zapCore",ga(qh,new Qe({color:16777215}),ma));et(this,"zapGlow",ga(qh,new Qe({color:10782719,transparent:!0,opacity:.55,blending:_s,depthWrite:!1}),ma));et(this,"m",new qt);et(this,"q",new Ye);et(this,"e",new Fe);et(this,"v",new R);et(this,"s",new R);for(let n=0;n<os;n++)this.parts.push({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:0,gravity:0});this.geo.setAttribute("position",new ye(this.pos,3)),this.geo.setAttribute("color",new ye(this.col,3)),this.geo.setAttribute("size",new ye(this.size,1));const t=new ra(this.geo,new xe({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:_s,vertexShader:`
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
        }`}));t.frustumCulled=!1,t.renderOrder=6,this.root.add(t),this.puffGeo.setAttribute("position",new ye(this.puffPos,3)),this.puffGeo.setAttribute("look",new ye(this.puffLook,2)),this.puffGeo.setAttribute("color",new ye(this.puffCol,3));const e=new ra(this.puffGeo,new xe({uniforms:{...this.uniforms,grain:Is},transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}));e.frustumCulled=!1,e.renderOrder=5,this.rubble.frustumCulled=!1,this.rubble.castShadow=!0,this.m.makeScale(0,0,0);for(let n=0;n<Xs;n++)this.rubble.setMatrixAt(n,this.m),this.rubble.setColorAt(n,this.color);this.gold.castShadow=!0,this.root.add(e,this.rubble,this.gold,this.zapCore,this.zapGlow)}dispose(){for(const t of[this.rubble,this.gold,this.zapCore,this.zapGlow])t.dispose();for(const t of this.transient)Xr.push(t.o.material);this.root.traverse(t=>{!t.userData.shared&&(t instanceof Vt||t instanceof ra)&&(t.geometry.dispose(),t.material.dispose())})}samples(){const t=Wh();return Xr.push(t),[new Vt(Xh(),t)]}setScale(t){this.uniforms.scale.value=t}burst(t,e,n,s){const r=s.count??10;this.color.setHex(s.color);for(let o=0;o<r;o++){const a=this.head;this.head=(this.head+1)%os;const l=this.parts[a],c=Math.random()*Math.PI*2,h=(s.speed??1.5)*(.35+Math.random()*.65),u=s.spread??.1;l.x=t+(Math.random()-.5)*u,l.y=e+(Math.random()-.5)*u,l.z=n+(Math.random()-.5)*u,l.vx=Math.cos(c)*h,l.vz=Math.sin(c)*h,l.vy=(s.up??1)*(.3+Math.random()*.7),l.max=l.life=(s.life??.6)*(.6+Math.random()*.4),l.size=(s.size??.14)*(.6+Math.random()*.6),l.gravity=s.gravity??3,this.col.set([this.color.r,this.color.g,this.color.b],a*3)}}smoke(t,e,n,s){this.color.setHex(s.color);for(let r=0;r<s.count;r++){const o=this.puffHead;this.puffHead=(this.puffHead+1)%as;const a=this.puffs[o],l=(r+Math.random())/s.count*Math.PI*2,c=(s.out??1)*(.6+Math.random()*.5);Object.assign(a,{x:t+Math.cos(l)*.12,y:e,z:n+Math.sin(l)*.12,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:(s.up??.4)*(.5+Math.random()),size:s.size*(.7+Math.random()*.6)}),a.life=a.max=s.life*(.7+Math.random()*.5);const h=.8+Math.random()*.35;this.puffCol.set([this.color.r*h,this.color.g*h,this.color.b*h],o*3)}}shatter(t,e,n,s){for(let r=0;r<s.count;r++){const o=this.chunkHead;this.chunkHead=(this.chunkHead+1)%Xs;const a=Math.random()*Math.PI*2,l=s.speed*(.3+Math.random()*.8),c=this.chunks[o];Object.assign(c,{x:t+Math.cos(a)*.08,y:e+(Math.random()-.5)*.2,z:n+Math.sin(a)*.08,vx:Math.cos(a)*l+(s.dx??0)*Math.random(),vz:Math.sin(a)*l+(s.dz??0)*Math.random(),vy:s.speed*(.8+Math.random()*1.3),size:s.size*(.45+Math.random()*.75),rx:Math.random()*6,ry:Math.random()*6,spin:(Math.random()-.5)*26}),c.life=c.max=1.1+Math.random()*.7,this.rubble.setColorAt(o,this.color.setHex(s.color).multiplyScalar(.7+Math.random()*.8))}this.rubble.instanceColor.needsUpdate=!0}spill(t,e,n,s,r=1){for(let o=0;o<s;o++){const a=this.coins[this.coinHead];this.coinHead=(this.coinHead+1)%Wr;const l=Math.random()*Math.PI*2,c=r*(.5+Math.random()*1.1);Object.assign(a,{x:t,y:e,z:n,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:3.2+Math.random()*2.4*Math.sqrt(r),size:.082+Math.random()*.016,rx:Math.random()*6,ry:Math.random()*6,spin:9+Math.random()*16,fly:0}),a.life=a.max=.75+Math.random()*.4+Math.min(1,o*.022)}}moveCoins(t){let e=!1;for(let n=0;n<Wr;n++){const s=this.coins[n];if(s.life<=0&&s.fly<=0)continue;e=!0;let r=s.size;if(s.life>0)s.life-=t,s.vy-=13*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<.06&&s.vy<0&&(s.y=.06,s.vy=s.vy<-1?-s.vy*.45:0,s.vx*=.55,s.vz*=.55,s.spin*=.6),s.life<=0&&this.purse?Object.assign(s,{fly:1e-6,sx:s.x,sy:s.y,sz:s.z,spin:14}):this.purse||(r*=Math.min(1,Math.max(0,s.life)*5));else if(s.fly+=t/.5,s.fly>=1||!this.purse)s.fly=0,r=0,this.purse&&this.onCoin();else{const o=s.fly*s.fly*s.fly,a=Math.sin(s.fly*Math.PI)*.9;s.x=s.sx+(this.purse.x-s.sx)*o,s.y=s.sy+(this.purse.y-s.sy)*o+a,s.z=s.sz+(this.purse.z-s.sz)*o}s.rx+=s.spin*t,this.gold.setMatrixAt(n,this.m.compose(this.v.set(s.x,s.y,s.z),this.q.setFromEuler(this.e.set(s.rx,s.ry,0)),this.s.setScalar(r)))}e&&(this.gold.instanceMatrix.needsUpdate=!0)}ring(t,e,n,s,r,o=.35,a=.7){const l=Xr.pop()??Wh();l.color.setHex(r),l.opacity=a;const c=new Vt(Xh(),l);c.rotation.x=-Math.PI/2,c.position.set(t,e,n),c.scale.setScalar(s*.45),c.userData={opacity:a,radius:s,shared:!0},this.root.add(c),this.transient.push({o:c,life:o,max:o})}lightning(t){const e={life:.16,core:[],glow:[]},n=new Te;for(let s=0;s<t.length-1;s++){const r=t[s],o=t[s+1];let a=r;const l=6;for(let c=1;c<=l;c++){const h=r.clone().lerp(o,c/l);c<l&&h.add(new R((Math.random()-.5)*.34,(Math.random()-.5)*.34,(Math.random()-.5)*.34)),n.position.copy(a).lerp(h,.5),n.lookAt(h);for(const[u,f]of[[e.glow,.11],[e.core,.034]])n.scale.set(f,f,a.distanceTo(h)),n.updateMatrix(),u.push(n.matrix.clone());a=h}this.burst(o.x,o.y,o.z,{count:6,color:10782719,speed:1.4,life:.3,size:.12})}this.zaps.push(e)}drawZaps(t){this.zaps=this.zaps.filter(e=>(e.life-=t)>0);for(const[e,n]of[[this.zapCore,"core"],[this.zapGlow,"glow"]]){let s=0;for(const r of this.zaps)for(const o of r[n])s<ma&&e.setMatrixAt(s++,o);s||e.setMatrixAt(s++,vf),e.count=s,e.instanceMatrix.needsUpdate=!0}}update(t){for(let n=0;n<os;n++){const s=this.parts[n];if(s.life<=0){this.size[n]=0;continue}s.life-=t,s.vy-=s.gravity*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,this.pos[n*3]=s.x,this.pos[n*3+1]=s.y,this.pos[n*3+2]=s.z,this.size[n]=s.size*Math.max(0,s.life/s.max)}for(let n=0;n<as;n++){const s=this.puffs[n];if(s.life<=0){this.puffLook[n*2]=0;continue}s.life-=t;const r=Math.exp(-t*3.2);s.vx*=r,s.vz*=r,s.vy*=Math.exp(-t*1.2),s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;const o=1-Math.max(0,s.life)/s.max;this.puffPos.set([s.x,s.y,s.z],n*3),this.puffLook[n*2]=s.size*(.5+Math.sqrt(o)*1.1),this.puffLook[n*2+1]=.6*Math.min(1,o*12)*(1-o)**1.4}for(const n of["position","color","look"])this.puffGeo.getAttribute(n).needsUpdate=!0;let e=!1;for(let n=0;n<Xs;n++){const s=this.chunks[n];if(s.life<=0)continue;e=!0,s.life-=t,s.vy-=11*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;const r=s.size*.55;s.y<r&&s.vy<0&&(s.y=r,s.vy=s.vy<-.9?-s.vy*.42:0,s.vx*=.6,s.vz*=.6,s.spin*=.5),s.rx+=s.spin*t,s.ry+=s.spin*.7*t;const o=s.size*Math.min(1,Math.max(0,s.life)*4);this.m.compose(this.v.set(s.x,s.y,s.z),this.q.setFromEuler(this.e.set(s.rx,s.ry,0)),this.s.set(o,o*.8,o*1.15)),this.rubble.setMatrixAt(n,this.m)}e&&(this.rubble.instanceMatrix.needsUpdate=!0);for(const n of["position","color","size"])this.geo.getAttribute(n).needsUpdate=!0;this.moveCoins(t),this.drawZaps(t),this.transient=this.transient.filter(n=>{const s=n.o.material;if(n.life-=t,n.life<=0)return this.root.remove(n.o),Xr.push(s),!1;const r=n.life/n.max;return n.o.scale.setScalar((.45+(1-r)*.6)*n.o.userData.radius),s.opacity=n.o.userData.opacity*r,!0})}}const $h=new Map;function nx(i){let t=$h.get(i);return t||(t=i.clone(),t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey,$h.set(i,t)),t}function jh(i,t){const e=new Es(i.geometry,nx(i.material),t);return e.instanceMatrix.setUsage(Mc),e.setColorAt(0,new ht(1,1,1)),e.instanceColor.setUsage(Mc),e.castShadow=i.castShadow,e.receiveShadow=i.receiveShadow,e.renderOrder=i.renderOrder,e.frustumCulled=!1,e.count=0,e}class Ai{constructor(){et(this,"root",new fe);et(this,"slots",new Map);et(this,"parts",new WeakMap)}begin(){for(const t of this.slots.values())t.count=0}add(t,e=1){let n=this.parts.get(t);n||(n=[],t.traverse(s=>{s instanceof Vt&&n.push({mesh:s,key:`${s.geometry.id}:${s.material.id}:${s.castShadow}`})}),this.parts.set(t,n)),t.updateWorldMatrix(!0,!0);for(const{mesh:s,key:r}of n){let o=this.slots.get(r);(!o||o.count>=o.instanceMatrix.count)&&(o=this.grow(r,s,o));const a=o.count++;s.matrixWorld.toArray(o.instanceMatrix.array,a*16),o.instanceColor.array.fill(e,a*3,a*3+3)}}end(){for(const t of this.slots.values())t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0}grow(t,e,n){const s=jh(e,n?n.instanceMatrix.count*2:24);return n&&(s.instanceMatrix.array.set(n.instanceMatrix.array),s.instanceColor.array.set(n.instanceColor.array),s.count=n.count,this.root.remove(n),n.dispose()),this.slots.set(t,s),this.root.add(s),s}dispose(){for(const t of this.slots.values())t.dispose();this.slots.clear(),this.root.clear()}static sample(t){const e=new fe;return t.updateMatrixWorld(!0),t.traverse(n=>{if(!(n instanceof Vt))return;const s=jh(n,1);s.setMatrixAt(0,n.matrixWorld),s.count=1,e.add(s)}),e}}const Ci=1.25,ix=1.3,Kh=.46,va=.76;class sx extends pr{constructor(e,n){super();et(this,"smooth",new qe(1,1,{type:Sn,samples:4}));et(this,"copy",new Yl(new xe({uniforms:{from:{value:this.smooth.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv; uniform sampler2D from; void main() { vec4 c = texture2D(from, vUv); // one bad pixel would spread through the glow and black out the screen
 gl_FragColor = dot(c.rgb, vec3(1.0)) < 1e4 ? c : vec4(0.0, 0.0, 0.0, 1.0); }`})));this.scene=e,this.camera=n,this.needsSwap=!1}setSize(e,n){this.smooth.setSize(e,n)}render(e,n,s){e.setRenderTarget(this.smooth),e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(s),this.copy.render(e)}}const rx={uniforms:{tDiffuse:{value:null},texel:{value:new Pt},seed:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
    }`};function ox(i,t){const e=t==="tempest"?0:t==="bulwark"?.2:.44;return[(St(i,1)-.5)*e,(St(i,2)-.5)*e]}const Zh=()=>gt(Fi,Ct(2827328,16742943,1.6),0,0,0,.13),Jh=()=>gt(ae,Ct(14221304,3270352,2.6),0,0,0,.36,.045,.045,!1),Qh=new Map;function tu(i){let t=Qh.get(i);return t||(t=i.clone(),t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey,t.transparent=!0,t.opacity=.55,Qh.set(i,t)),t}const ax={drifter:5914492,skitter:11022943,bulwark:7038344,splitter:16746178,mote:16746178,gale:6261464,mender:3107669,tempest:4864632},qr=matchMedia("(prefers-reduced-motion: reduce)");class lx{constructor(t){et(this,"renderer");et(this,"scene",new rf);et(this,"camera",new ur(-10,10,6,-6,.1,200));et(this,"composer");et(this,"bloom");et(this,"tilt");et(this,"sun",new c_(16777215,2));et(this,"hemi",new o_(16777215,2236962,1));et(this,"lamps",[]);et(this,"game");et(this,"island",null);et(this,"world",new fe);et(this,"fx",new Yh);et(this,"batch",new Ai);et(this,"fallen",[]);et(this,"onCoin",()=>{});et(this,"purse",null);et(this,"towers",new Map);et(this,"enemies",new Map);et(this,"shots",new Map);et(this,"beacon",Vh());et(this,"rifts",[]);et(this,"routeMesh");et(this,"previewMesh");et(this,"road",[]);et(this,"preview",[]);et(this,"ghost",null);et(this,"ghostKey","");et(this,"cursor");et(this,"range");et(this,"layoutKey","");et(this,"t",0);et(this,"shake",0);et(this,"tired",0);et(this,"punch",0);et(this,"flash",new Mh(16752720,0,6,1.5));et(this,"pacer",new $_(Math.min(devicePixelRatio,1.6)));et(this,"lastFrame",0);et(this,"warm",!1);et(this,"unseen",[]);et(this,"aiming",0);et(this,"camHome",new R);et(this,"cellPixels",40);et(this,"insets",{top:90,bottom:110,left:0});et(this,"barBg",new Qe({color:1314858,depthTest:!1,transparent:!0,opacity:.85}));et(this,"barFg",new Qe({color:16727423,depthTest:!1,transparent:!0,toneMapped:!1}));et(this,"barBoss",new Qe({color:16762460,depthTest:!1,transparent:!0,toneMapped:!1}));et(this,"barGeo",new hn(1,1));this.canvas=t,this.renderer=new n_({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.pacer.ratio),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Cu,this.renderer.toneMapping=Pu,this.renderer.toneMappingExposure=1.05,this.renderer.info.autoReset=!1,y_(this.renderer),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-13,right:13.5,top:13,bottom:-11,near:1,far:48}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=3,this.scene.add(this.sun,this.hemi),this.scene.add(this.flash);for(let o=0;o<8;o++){const a=new Mh(16777215,0,4.5,1.6);this.lamps.push(a),this.scene.add(a)}const e=new de;e.setAttribute("position",new Xt([.17,0,0,-.08,0,-.14,-.02,0,0,.17,0,0,-.02,0,0,-.08,0,.14],3));const n=(o,a)=>{const l=new Es(e,new Qe({color:o,transparent:!0,opacity:a,side:we,depthWrite:!1,toneMapped:!1}),500);return l.frustumCulled=!1,l.count=0,l};this.routeMesh=n(16735381,.8),this.previewMesh=n(16773808,.95),this.cursor=new Vt(new hn(.94,.94),new Qe({color:3270352,transparent:!0,opacity:.4,depthWrite:!1})),this.cursor.rotation.x=-Math.PI/2,this.cursor.visible=!1,this.range=new fe;const s=new Vt(new fr(1,64),new Qe({color:10451967,transparent:!0,opacity:.14,depthWrite:!1})),r=new Vt(new bo(.975,1,64),new Qe({color:14273791,transparent:!0,opacity:.85,depthWrite:!1}));s.rotation.x=r.rotation.x=-Math.PI/2,this.range.add(s,r),this.range.visible=!1,this.composer=new m_(this.renderer,new qe(1,1,{type:Sn,depthBuffer:!1})),this.composer.addPass(new sx(this.scene,this.camera)),this.bloom=new Ts(new Pt(1,1),.55,.55,.86),this.composer.addPass(this.bloom),this.tilt=new cf(rx),this.composer.addPass(this.tilt)}load(t){var n;this.game=t,this.scene.remove(this.world),(n=this.island)==null||n.dispose(),this.aiming=0,this.fx.dispose(),this.batch.dispose(),this.dropGhost(),this.world=new fe,this.towers.clear(),this.enemies.clear(),this.shots.clear(),this.fallen=[],this.fx=new Yh,this.fx.onCoin=()=>this.onCoin(),this.layoutKey="",this.ghostKey="",this.preview=[];const e=ml[t.island.biome];this.scene.background=new ht(e.cloudShade),this.scene.environment=G_(this.renderer,e),this.scene.environmentIntensity=.35,this.sun.color.setHex(e.sun),this.sun.position.set(...e.sunFrom),this.sun.intensity=e.sunPower,this.hemi.color.setHex(e.hemiSky),this.hemi.groundColor.setHex(e.hemiGround),this.hemi.intensity=e.hemiPower,this.island=Y_(t,this.renderer),this.beacon=Vh(),this.beacon.root.position.copy(this.cellPos(t.core)),this.beacon.root.scale.setScalar(1.05),this.rifts=t.spawns.map(s=>{const r=Q_();return r.root.position.copy(this.cellPos(s)),this.world.add(r.root),r}),this.world.add(this.island.root,this.beacon.root,this.fx.root,this.batch.root,this.routeMesh,this.previewMesh,this.cursor,this.range),this.scene.add(this.world),this.lamps.forEach(s=>{s.intensity=0}),this.pacer.newBattle()?this.applyRatio():this.resize(),this.warmUp()}setInsets(t,e,n=0){this.insets={top:t,bottom:e,left:n},this.resize()}resize(){const t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;this.renderer.setSize(t,e,!1),this.composer.setSize(t,e);const n=this.renderer.getPixelRatio();if(this.tilt.uniforms.texel.value.set(1/(t*n),1/(e*n)),!this.game)return;const s=new R(Math.sin(Kh)*Math.cos(va),Math.sin(va),Math.cos(Kh)*Math.cos(va));this.camera.position.copy(s).multiplyScalar(40),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld();const r=this.camera.matrixWorldInverse;let o=1/0,a=-1/0,l=1/0,c=-1/0;const h=this.game;for(let d=0;d<h.h;d++)for(let w=0;w<h.w;w++)if(h.tiles[d*h.w+w])for(const[b,M,U]of[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1.1],[1,1,-1.6]]){const T=new R(w+b-h.w/2,U,d+M-h.h/2).applyMatrix4(r);o=Math.min(o,T.x),a=Math.max(a,T.x),l=Math.min(l,T.y),c=Math.max(c,T.y)}const u=h.core%h.w+.5-h.w/2+ke.x,f=Math.floor(h.core/h.w)+.5-h.h/2+ke.z;for(const[d,w,b]of[[-1.95,0,0],[ke.r,0,0],[0,ke.r,-.6],[0,0,ke.h]]){const M=new R(u+d,b,f+w).applyMatrix4(r);o=Math.min(o,M.x),a=Math.max(a,M.x),l=Math.min(l,M.y),c=Math.max(c,M.y)}const p=Math.max(200,e-this.insets.top-this.insets.bottom),g=Math.max((a-o)/((t-this.insets.left)*.95),(c-l)/p),v=(o+a)/2-this.insets.left/2*g,m=(l+c)/2+(this.insets.top-this.insets.bottom)/2*g;Object.assign(this.camera,{left:v-t/2*g,right:v+t/2*g,top:m+e/2*g,bottom:m-e/2*g}),this.camera.updateProjectionMatrix(),this.camHome.copy(this.camera.position),this.cellPixels=1/g,this.fx.setScale(n/g),this.bloom.setSize(t*.5,e*.5)}cellPos(t){return new R(t%this.game.w+.5-this.game.w/2,0,Math.floor(t/this.game.w)+.5-this.game.h/2)}at(t,e,n=0){return new R(t-this.game.w/2,n,e-this.game.h/2)}project(t,e,n){const s=this.at(t,e,n).project(this.camera);return{x:(s.x+1)/2*this.canvas.clientWidth,y:(1-s.y)/2*this.canvas.clientHeight}}pick(t,e){const n=this.canvas.getBoundingClientRect(),s=new Pt((t-n.left)/n.width*2-1,-(e-n.top)/n.height*2+1),r=this.building(s),o=this.ground(s);return!r||!o||r.c===o.c&&r.r===o.r?r??o:this.hidden(o)?o:r}building(t){const e=new wh;e.setFromCamera(t,this.camera);const n=new _i,s=new R;let r=null,o=1/0;for(const a of this.game.towers){const l=this.towers.get(a.id),c=a.kind==="wall"?.48:.42,h=a.kind==="wall"?.75:((l==null?void 0:l.tip)??1)*Ci+.15,u=this.at(a.c+.5,a.r+.5);if(n.min.set(u.x-c,0,u.z-c),n.max.set(u.x+c,h,u.z+c),!e.ray.intersectBox(n,s))continue;const f=s.distanceTo(e.ray.origin);f<o&&(o=f,r={c:a.c,r:a.r})}return r}ground(t){const e=new wh;e.setFromCamera(t,this.camera);const n=new R;if(!e.ray.intersectPlane(new li(new R(0,1,0),0),n))return null;const s=Math.floor(n.x+this.game.w/2),r=Math.floor(n.z+this.game.h/2);return s>=0&&r>=0&&s<this.game.w&&r<this.game.h?{c:s,r}:null}hidden({c:t,r:e}){const n=this.game,s=e*n.w+t;if(n.tiles[s]!==1)return!1;for(const r of n.at[s]?[.02,.35,.7]:[0])for(let o=0;o<9;o++){const a=this.at(t+.14+o%3*.36,e+.14+Math.floor(o/3)*.36,r).project(this.camera),l=this.building(new Pt(a.x,a.y));if(!l||l.c===t&&l.r===e)return!1}return!0}hover(t,e){const n=this.game,s=t&&e?`${e}:${t.c},${t.r}:${this.layoutKey}`:"",r=t&&e&&!n.at[t.r*n.w+t.c]&&n.tiles[t.r*n.w+t.c]===1;this.cursor.visible=!!(t&&n.tiles[t.r*n.w+t.c]===1),this.aiming=t&&e?1:0,t&&this.cursor.position.copy(this.at(t.c+.5,t.r+.5,.02));const o=r?vo(n,e,t.c,t.r,!0):null,a=e?n.gold>=Ee[e].cost[0]:!0;if(this.cursor.material.color.setHex(o||!a?16727386:3270352),s===this.ghostKey||(this.ghostKey=s,this.dropGhost(),this.preview=[],!r))return;const l=pa(e,0,t.c+t.r*3);l.root.traverse(c=>{c instanceof Vt&&(c.material=tu(c.material),c.castShadow=!1)}),l.root.position.copy(this.at(t.c+.5,t.r+.5)),e!=="wall"&&l.root.scale.setScalar(Ci),this.ghost=l.root,this.world.add(this.ghost),o||(this.preview=n.spawns.map(c=>this.path(fc(n,c,{kind:e,...t}))))}dropGhost(){this.ghost&&this.world.remove(this.ghost),this.ghost=null}warmUp(){if(this.warm)return;this.warm=!0;const t=new fe;for(const n of Object.keys(Ee))for(let s=0;s<3;s++){const{root:r}=pa(n,s);if(t.add(Ai.sample(r)),s)continue;const o=r.clone();o.traverse(a=>{a instanceof Vt&&(a.material=tu(a.material))}),t.add(o)}for(const n of Object.keys(ge))t.add(Ai.sample(Gh(n).root));t.add(Ai.sample(this.healthBar(!1).bar),Ai.sample(this.healthBar(!0).bar),Ai.sample(Zh()),Ai.sample(Jh())),t.add(...this.fx.samples());const e=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.composer.renderTarget1),this.renderer.compileAsync(t,this.camera,this.scene).then(()=>{this.unseen=[...t.children]},()=>{}),this.renderer.setRenderTarget(e)}get memory(){return{...this.renderer.info.memory}}showRange(t,e,n){this.range.visible=n>0,this.range.position.copy(this.at(t,e,.035)),this.range.scale.setScalar(n||1)}hideRange(){this.range.visible=!1}path(t){return t.map(e=>this.cellPos(e).setY(.05))}drawChevrons(t,e){const n=new qt,s=new Ye,r=new R(1,1,1),o=new R(0,1,0);let a=0;const l=.55;for(const c of e){let h=this.t*.9%l;for(let u=0;u<c.length-1&&a<500;u++){const f=c[u],p=c[u+1],g=f.distanceTo(p);for(s.setFromAxisAngle(o,-Math.atan2(p.z-f.z,p.x-f.x));h<g&&a<500;h+=l)n.compose(f.clone().lerp(p,h/g),s,r),t.setMatrixAt(a++,n);h-=g}}t.count=a,t.instanceMatrix.needsUpdate=!0}handle(t){const e=this.game,n=t.filter(s=>s.type==="death").length;n>=3&&this.jolt(Math.min(.24,.05+n*.02));for(const s of t)if(s.type==="upgrade"){const r=this.at(s.tower.c+.5,s.tower.r+.5);this.fx.burst(r.x,.3,r.z,{count:46,color:16765286,speed:.9,up:4.2,life:1,gravity:1.2,size:.15}),this.fx.ring(r.x,.08,r.z,1,16765286,.5,.9),this.light(r.x,1.4,r.z,16762976,16),is(r.x,r.z,.55)}else if(s.type==="sell"){const r=this.at(s.tower.c+.5,s.tower.r+.5);this.fx.burst(r.x,.3,r.z,{count:20,color:16762460,speed:1.2,up:2.4,life:.8}),this.fx.spill(r.x,.3,r.z,Math.min(30,Math.ceil(s.refund/4)))}else if(s.type==="shot"){const r=this.towers.get(s.tower.id);if(r&&(r.recoil=1,s.tower.kind==="mortar")){const o=r.root.position,a=r.tip*Ci;this.fx.burst(o.x,a,o.z,{count:14,color:16752704,speed:1.6,life:.3}),this.fx.smoke(o.x,a,o.z,{count:4,color:12103850,size:.5,life:.9,out:.5,up:.7}),this.light(o.x,a,o.z,16752720,12)}}else if(s.type==="arc"){const r=this.towers.get(s.tower.id),o=this.at(s.tower.c+.5,s.tower.r+.5,((r==null?void 0:r.tip)??1)*Ci);this.fx.lightning([o,...s.points.map(a=>{var l;return((l=this.enemies.get(a.id))==null?void 0:l.root.position.clone().setY(a.flies?.95:.4))??this.at(a.x,a.y,a.flies?.95:.4)})])}else if(s.type==="pulse"){const r=Ee.frost.levels[s.tower.level],o=this.at(s.tower.c+.5,s.tower.r+.5);this.fx.ring(o.x,.09,o.z,r.range,8386303,.55,.45),this.fx.burst(o.x,.5,o.z,{count:8,color:10484479,speed:r.range*1.2,up:.2,life:.7,gravity:.2,size:.1})}else if(s.type==="explode"){const r=this.at(s.x,s.y);this.fx.burst(r.x,.2,r.z,{count:44,color:16747050,speed:3.4,up:3.4,life:.6,size:.2}),this.fx.burst(r.x,.25,r.z,{count:1,color:16773312,speed:0,up:0,life:.16,size:2.2,gravity:0,spread:0}),this.fx.smoke(r.x,.25,r.z,{count:9,color:7299674,size:.85,life:1.3,out:1.7,up:.9}),this.fx.shatter(r.x,.15,r.z,{count:9,color:6967352,size:.055,speed:2.4}),this.fx.ring(r.x,.08,r.z,s.radius*1.15,16760952,.4),this.light(r.x,.9,r.z,16748608,34),is(r.x,r.z,1.1),this.jolt(.09);for(const o of e.enemies){const a=this.enemies.get(o.id),l=Math.hypot(o.x-s.x,o.y-s.y);!a||ge[o.kind].flies||l>s.radius||(a.hop=1,this.knock(a,o.x-s.x,o.y-s.y))}}else if(s.type==="hit"){const r=this.enemies.get(s.enemy.id),o=(r==null?void 0:r.root.position)??this.at(s.enemy.x,s.enemy.y),a=ge[s.enemy.kind].flies?.95:.4;this.fx.burst(o.x,a,o.z,{count:7,color:9437168,speed:1.9,life:.25,size:.12}),this.fx.burst(o.x,a,o.z,{count:1,color:15269883,speed:0,up:0,life:.09,size:.6,gravity:0,spread:0}),r&&this.knock(r,s.enemy.x-s.from.x,s.enemy.y-s.from.y)}else if(s.type==="death")this.fall(s.enemy,s.bounty,s.from);else if(s.type==="spawn"){const r=this.at(s.enemy.x,s.enemy.y);this.fx.burst(r.x,.6,r.z,{count:8,color:16727423,speed:1,up:.8,life:.5})}else if(s.type==="leak"){const r=this.cellPos(e.core);this.fx.burst(r.x,ci,r.z,{count:50,color:16723285,speed:3,up:2,life:.8,size:.2}),this.fx.ring(r.x,.5,r.z,1.8,16723285,.5,.9),this.light(r.x,2,r.z,16723285,40),is(r.x,r.z,1),this.jolt(.2)}else if(s.type==="waveEnd"){const r=this.cellPos(e.core);is(r.x,r.z,1.9),this.fx.ring(r.x,.12,r.z,5,10483199,.9,.5),this.fx.burst(r.x,ci,r.z,{count:60,color:10483199,speed:3,up:2.5,life:1.2,size:.16,gravity:1}),this.light(r.x,ci,r.z,9431295,40)}else if(s.type==="won"){const r=this.cellPos(e.core);for(const o of[8146431,3270352,16765286])this.fx.burst(r.x,ci,r.z,{count:90,color:o,speed:5,up:6,life:2,size:.22,gravity:4})}}knock(t,e,n){const s=Math.hypot(e,n)||1;t.kx=e/s,t.kz=n/s}fall(t,e,n){const s=ge[t.kind],r=this.enemies.get(t.id),o=(r==null?void 0:r.root.position.clone())??this.at(t.x,t.y),a=s.flies?1.2:.4;let l=o.x+this.game.w/2-n.x,c=o.z+this.game.h/2-n.y;const h=Math.hypot(l,c)||1;if(l/=h,c/=h,this.fx.spill(o.x,a,o.z,s.boss?70:Math.min(8,e),s.boss?2.6:1),this.fx.burst(o.x,a,o.z,{count:1,color:16769712,speed:0,up:0,life:.13,size:s.boss?5:1.25,gravity:0,spread:0}),s.boss)this.crumble(t.kind,o.x,a,o.z,0,0),this.fx.burst(o.x,a,o.z,{count:90,color:16765286,speed:4,up:6,life:1.5,size:.22}),this.fx.ring(o.x,.1,o.z,4,16756944,.9,.9),this.light(o.x,1.5,o.z,16738992,90),this.shake=.4,this.punch=1;else if(r&&n.force>=1&&!qr.matches){r.root.remove(r.bar);const u=1.5+Math.random()*1.6;this.fallen.push({root:r.root,kind:t.kind,vx:l*u,vy:3.6+Math.random()*2,vz:c*u,spin:(Math.random()<.5?-1:1)*(8+Math.random()*9),age:0})}else this.crumble(t.kind,o.x,a,o.z,l*n.force*5,c*n.force*5);this.enemies.delete(t.id)}crumble(t,e,n,s,r,o){const a=!!ge[t].boss,l=t==="mote"||t==="skitter";this.fx.shatter(e,n,s,{count:a?60:l?6:11,color:ax[t],size:a?.17:l?.06:.09,speed:a?4.2:2,dx:r,dz:o}),this.fx.burst(e,n,s,{count:a?160:16,color:16731540,speed:a?5:2.4,up:a?5:2.2,life:a?1.4:.55,size:a?.26:.15}),this.fx.smoke(e,n,s,{count:a?26:3,color:4863328,size:a?1.7:.5,life:a?2:.7,out:a?2.6:.6}),is(e,s,a?2.4:.3)}syncFallen(t){this.fallen=this.fallen.filter(e=>{const n=e.root.position;return e.age+=t,e.vy-=14*t,n.x+=e.vx*t,n.y+=e.vy*t,n.z+=e.vz*t,e.root.rotation.z+=e.spin*t,e.root.rotation.x+=e.spin*.6*t,n.y>.05||e.vy>0?(this.batch.add(e.root,1+3*Math.exp(-e.age*9)),!0):(this.crumble(e.kind,n.x,.25,n.z,e.vx,e.vz),!1)})}jolt(t){this.shake=Math.max(this.shake,t>=.2?t:t/(1+this.tired)),this.tired=Math.min(5,this.tired+.7)}light(t,e,n,s,r){this.flash.intensity>r||(this.flash.position.set(t,e,n),this.flash.color.setHex(s),this.flash.intensity=r)}syncTowers(t){const e=this.game,n=new Set;let s="";for(const r of e.towers){n.add(r.id),s+=`${r.id}.${r.level};`;let o=this.towers.get(r.id);if(!o||o.level!==r.level){const h=!o;o={...pa(r.kind,r.level,r.c+r.r*3),level:r.level,recoil:0,age:h?0:.2,dropped:!h},o.root.position.copy(this.at(r.c+.5,r.r+.5)),this.towers.set(r.id,o)}const a=r.kind==="wall"?1:Ci;o.age+=t;const l=Math.max(0,1-(o.age/.17)**2);if(o.root.position.y=l*1.7,!o.dropped&&l===0){o.dropped=!0;const h=o.root.position;this.fx.smoke(h.x,.1,h.z,{count:13,color:12167052,size:.6,life:.9,out:2.3,up:.35}),this.fx.shatter(h.x,.1,h.z,{count:7,color:8020552,size:.045,speed:1.7}),this.fx.ring(h.x,.06,h.z,.95,16773848,.3,.6),is(h.x,h.z,.9),this.jolt(.05)}const c=o.age<1.2&&o.dropped?Math.exp(-(o.age-.17)*7)*Math.cos((o.age-.17)*26)*.24:0;o.root.scale.set(a*(1+c*.7),a*(1-c),a*(1+c*.7)),this.aim(o,r,t),this.batch.add(o.root)}for(const r of this.towers.keys())n.has(r)||this.towers.delete(r);if(s||(s="bare"),s!==this.layoutKey){const r=e.spawns.map(o=>fc(e,o));this.island.terrain.wear.set(r,!this.layoutKey),this.layoutKey=s,this.road=r.map(o=>this.path(o))}}aim(t,e,n){if(t.turret){const s=-e.aim,r=Math.atan2(Math.sin(s-t.turret.rotation.y),Math.cos(s-t.turret.rotation.y));t.turret.rotation.y+=r*Math.min(1,n*14),t.recoil=Math.max(0,t.recoil-n*6),t.turret.position.x=-Math.cos(e.aim)*t.recoil*.08,t.turret.position.z=-Math.sin(e.aim)*t.recoil*.08}t.spin.forEach(s=>{e.kind==="arc"?(s.rotation.y+=n*3,s.rotation.x+=n*2):s.rotation.z+=n*1.4})}syncEnemies(t){const e=this.game,n=new Set;for(const s of e.enemies){n.add(s.id);const r=ge[s.kind];let o=this.enemies.get(s.id);if(!o){const g=Gh(s.kind),{bar:v,fill:m}=this.healthBar(!!r.boss);v.position.y=g.height,g.root.add(v),g.root.scale.setScalar(r.boss?1.3:ix),g.body.rotation.y=-s.heading,o={...g,bar:v,fill:m,lastHp:s.hp,pop:0,hop:0,kx:0,kz:0},this.enemies.set(s.id,o)}const[a,l]=ox(s.id,s.kind),c=o.root.position.copy(this.at(s.x+a,s.y+l)),h=Math.atan2(Math.sin(-s.heading-o.body.rotation.y),Math.cos(-s.heading-o.body.rotation.y));o.body.rotation.y+=h*Math.min(1,t*10),s.hp<o.lastHp-1&&(o.pop=Math.max(o.pop,Math.min(1,.3+(o.lastHp-s.hp)/s.maxHp*2))),o.lastHp=s.hp,o.pop=Math.max(0,o.pop-t*6),o.hop=Math.max(0,o.hop-t*2.8);const u=(o.pop*o.pop*.12+Math.sin(o.hop*Math.PI)*.1)*(r.boss?.2:1);c.x+=o.kx*u,c.z+=o.kz*u,c.y=Math.sin(o.hop*Math.PI)*(r.boss?.04:.34),o.body.scale.set(1+o.pop*.2,1-o.pop*.14,1+o.pop*.2),J_(s.kind,o,this.t*(s.slowT>0?.5:1),s.id),s.slowT>0&&Math.random()<t*7&&this.fx.burst(o.root.position.x,.4,o.root.position.z,{count:1,color:10484479,speed:.3,up:.4,life:.6,gravity:0,size:.11});const f=Math.max(0,s.hp/s.maxHp);o.bar.visible=!!r.boss||f<.999&&r.hp>=100,o.bar.quaternion.copy(this.camera.quaternion);const p=o.fill.userData.width;o.fill.scale.set(Math.max(.001,p*f),r.boss?.1:.065,1),o.fill.position.x=-p*(1-f)/2,this.batch.add(o.body,1+o.pop*3.5),o.bar.visible&&this.batch.add(o.bar)}for(const s of this.enemies.keys())n.has(s)||this.enemies.delete(s)}healthBar(t){const e=new fe,n=t?1.4:.56,s=new Vt(this.barGeo,this.barBg);s.scale.set(n+.05,t?.16:.11,1),s.renderOrder=10;const r=new Vt(this.barGeo,t?this.barBoss:this.barFg);return r.renderOrder=11,r.userData.width=n,r.scale.set(n,t?.1:.065,1),e.add(s,r),{bar:e,fill:r}}syncShots(){var e,n;const t=new Set;for(const s of this.game.shots){t.add(s.id);let r=this.shots.get(s.id);if(!r){r=s.kind==="mortar"?Zh():Jh();const g=this.game.at[Math.floor(s.y0)*this.game.w+Math.floor(s.x0)];r.userData.from=(g&&((e=this.towers.get(g.id))==null?void 0:e.tip)||.8)*Ci,this.shots.set(s.id,r)}const o=Math.min(1,s.t/s.dur),a=s.kind==="bolt"?(n=this.enemies.get(s.target))==null?void 0:n.root.position:null,l=a?a.x+this.game.w/2:s.x1,c=a?a.z+this.game.h/2:s.y1,h=s.x0+(l-s.x0)*o,u=s.y0+(c-s.y0)*o,f=r.userData.from,p=s.kind==="mortar"?f*(1-o)+.1+Math.sin(o*Math.PI)*1.9:f+(.4-f)*o;r.position.copy(this.at(h,u,p)),r.rotation.y=-Math.atan2(c-s.y0,l-s.x0),this.batch.add(r),s.kind==="mortar"&&Math.random()<.7&&this.fx.burst(r.position.x,r.position.y,r.position.z,{count:1,color:16747050,speed:.1,up:.1,life:.3,gravity:0,size:.12})}for(const s of this.shots.keys())t.has(s)||this.shots.delete(s)}lights(){let t=0;const e=(s,r,o,a)=>{if(t>=this.lamps.length)return;const l=this.lamps[t++];l.position.set(s.x,r,s.z),l.color.setHex(o),l.intensity=a*(.92+Math.sin(this.t*9+t*2.3)*.08)};e(this.beacon.root.position,ci+.5,10451967,16);for(const s of this.rifts)e(s.root.position,1.2,16727423,8);const n=[...this.game.towers].filter(s=>s.kind!=="wall").sort((s,r)=>r.level-s.level);for(const s of n){const r=this.towers.get(s.id);if(!r)continue;const o=s.kind==="arc"?10451967:s.kind==="frost"?5239039:16758904;e(r.root.position,r.tip*Ci+.45,o,s.kind==="bolt"||s.kind==="mortar"?1.8:3.4)}for(;t<this.lamps.length;)this.lamps[t++].intensity=0}keepPace(){const t=performance.now(),e=t-this.lastFrame;this.lastFrame=t,!this.unseen.length&&this.pacer.frame(e)&&this.applyRatio()}applyRatio(){this.renderer.setPixelRatio(this.pacer.ratio),this.composer.setPixelRatio(this.pacer.ratio),this.resize()}get stats(){return{ratio:this.renderer.getPixelRatio(),calls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles}}render(t){this.keepPace(),this.t+=t;const e=this.game;this.batch.begin(),this.syncTowers(t),this.syncEnemies(t),this.syncFallen(t),this.syncShots(),this.batch.end(),this.fx.purse=!this.purse||qr.matches?null:(this.fx.purse??new R).set(this.purse.x/this.canvas.clientWidth*2-1,1-this.purse.y/this.canvas.clientHeight*2,-.8).unproject(this.camera),this.island.animate(this.t,t);const n=this.island.terrain.grid;n.value+=(this.aiming-n.value)*Math.min(1,t*8),this.tilt.uniforms.seed.value=this.t*60%97,this.beacon.crystal.rotation.y+=t*.9,this.beacon.crystal.position.y=ci+Math.sin(this.t*1.8)*.08,this.beacon.rings[0].rotation.set(Math.PI/2+Math.sin(this.t)*.35,this.t*.7,0),this.beacon.rings[1].rotation.set(Math.PI/2-Math.cos(this.t*.8)*.3,-this.t*.5,0);for(const o of this.rifts)Math.random()<t*14&&this.fx.burst(o.root.position.x,1,o.root.position.z,{count:1,color:16735381,speed:.5,up:.7,life:1.1,gravity:-.3,spread:1.1});Math.random()<t*10&&this.fx.burst((Math.random()-.5)*e.w,Math.random()*2,(Math.random()-.5)*e.h,{count:1,color:ml[e.island.biome].mote,speed:.25,up:.3,life:3,gravity:-.02,size:.08}),this.drawChevrons(this.routeMesh,this.road),this.drawChevrons(this.previewMesh,this.preview),this.routeMesh.material.opacity=this.preview.length?.3:e.phase==="build"?.9:.4,b_(t),this.flash.intensity*=Math.exp(-t*11),this.flash.intensity<.05&&(this.flash.intensity=0),this.lights(),this.fx.update(t),this.shake=Math.max(0,this.shake-t*.7),this.tired=Math.max(0,this.tired-t),this.camera.position.copy(this.camHome),this.shake>0&&!qr.matches&&(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.y+=(Math.random()-.5)*this.shake),this.punch=Math.max(0,this.punch-t*1.6);const s=qr.matches?1:1+this.punch*this.punch*.045;this.camera.zoom!==s&&(this.camera.zoom=s,this.camera.updateProjectionMatrix());const r=this.unseen.pop();r&&(r.position.copy(this.at(this.game.w/2,this.game.h/2,-1)),r.scale.setScalar(.001),this.world.add(r)),this.renderer.info.reset(),this.composer.render(t),r&&(this.world.remove(r),r.traverse(o=>{o instanceof Es&&o.dispose()}))}}const _f="skydetour.ranks.5",cx=5,xf=(i,t)=>t.s-i.s;function Eo(i){return[...i].sort(xf).slice(0,cx)}function Kl(i,t){return Eo(i.filter(e=>e.d===t))}function hx(i,t){return[...new Set([...Eo(i),...Kl(i,t)])].sort(xf)}function Zl(){let i;try{i=localStorage.getItem(_f)}catch{return{list:[],err:!0}}let t=null;try{t=JSON.parse(i||"null")}catch{}return{list:Array.isArray(t)?t.filter(n=>typeof(n==null?void 0:n.n)=="string"&&typeof(n==null?void 0:n.s)=="number"&&Number.isFinite(n.s)&&(n.d===void 0||typeof n.d=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(n.d))):[],err:!1}}function ux(i){try{return localStorage.setItem(_f,JSON.stringify(i)),!0}catch{return!1}}function Jl(i){try{return localStorage.getItem(i)==="1"}catch{return!1}}function To(i,t){try{localStorage.setItem(i,t?"1":"0")}catch{}}const Mf=.62;let Ot=null,er=null,yf=null,Ql=null,nr=null,ho=null,Vn=Jl("skydetour.muted");const uo=new Map,Sf={dawn:{root:146.83,chords:[[0,7,14,16],[-3,4,12,19],[5,12,16,21],[-5,7,14,19]],wind:520,air:.05},amber:{root:130.81,chords:[[0,7,14,16],[-5,7,11,16],[-3,4,12,16],[5,9,12,19]],wind:380,air:.075},storm:{root:110,chords:[[0,7,12,15],[-4,8,12,15],[3,10,15,19],[-2,7,10,14]],wind:1900,air:.085}},fx={dawn:[0,2,4,7,9],amber:[0,2,4,7,9],storm:[0,3,5,7,10]};let vl="dawn";const De=(i,t=0)=>{const e=fx[vl],n=e.length;return Sf[vl].root*2**((e[(i%n+n)%n]+12*Math.floor(i/n))/12+t)},dx=()=>Vn;function px(){Vn=!Vn,To("skydetour.muted",Vn),er&&Ot&&er.gain.setTargetAtTime(Vn?0:Mf,Ot.currentTime,.02)}typeof document<"u"&&document.addEventListener("visibilitychange",()=>{Ot instanceof AudioContext&&(document.hidden?Ot.suspend():Ot.resume())});function tc(){if(Ot){Ot instanceof AudioContext&&Ot.state==="suspended"&&Ot.resume();return}try{mx(new AudioContext)}catch{Ot=null}}function mx(i){Ot=i,uo.clear(),Oe=null,er=Ot.createGain(),er.gain.value=Vn?0:Mf;const t=Ot.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=10,t.ratio.value=9,t.attack.value=.003,t.release.value=.18,t.connect(er).connect(Ot.destination);const e=Ot.createGain();e.gain.value=1.9,e.connect(t),yf=e;const n=Ot.sampleRate;ho=Ot.createBuffer(1,n*2,n);const s=ho.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;const r=Ot.createConvolver(),o=Ot.createBuffer(2,Math.floor(n*2.6),n);for(let l=0;l<2;l++){const c=o.getChannelData(l);let h=0;for(let u=0;u<c.length;u++){const f=u/c.length;h+=(Math.random()*2-1-h)*(.55-.47*f),c[u]=h*(1-f)**3.2*Math.min(1,u/(n*.012))}}r.buffer=o;const a=Ot.createGain();a.gain.value=1.3,r.connect(a).connect(t),Ql=r,nr=Ot.createGain(),nr.gain.value=.38,nr.connect(t)}const vi=()=>Ot.currentTime;function wf(i,t,e){const n=Ot.createStereoPanner();if(n.pan.value=t*.65,i.connect(n),n.connect(yf),e>0){const s=Ot.createGain();s.gain.value=e,n.connect(s).connect(Ql)}}function Pe(i,t){const e=vi()+(t.at??0),n=Ot.createOscillator(),s=Ot.createGain(),r=t.attack??.003;n.type=t.type??"sine",n.frequency.setValueAtTime(i,e),t.to&&n.frequency.exponentialRampToValueAtTime(Math.max(20,t.to),e+t.dur*.8),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(t.vol,e+r),s.gain.exponentialRampToValueAtTime(1e-4,e+r+t.dur),n.connect(s),wf(s,t.pan??0,t.hall??0),n.start(e),n.stop(e+r+t.dur+.02)}function Be(i,t,e){const n=vi()+(e.at??0),s=Ot.createBufferSource(),r=Ot.createBiquadFilter(),o=Ot.createGain(),a=e.attack??.002;s.buffer=ho,r.type=i,r.Q.value=e.q??.8,r.frequency.setValueAtTime(t,n),e.to&&r.frequency.exponentialRampToValueAtTime(e.to,n+e.dur),o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(e.vol,n+a),o.gain.exponentialRampToValueAtTime(1e-4,n+a+e.dur),s.connect(r).connect(o),wf(o,e.pan??0,e.hall??0),s.start(n,Math.random()*1.2),s.stop(n+a+e.dur+.02)}function oi(i,t,e=0,n=0,s=.5){Pe(i,{dur:s,vol:t,at:n,pan:e,hall:.4}),Pe(i*3.93,{dur:s*.22,vol:t*.3,at:n,pan:e,hall:.25}),Pe(Math.min(i*9.1,17e3),{dur:.03,vol:t*.12,at:n,pan:e})}function gx(i,t,e=0,n=0){for(const[s,r,o]of[[1,1,1.1],[2.76,.42,.7],[5.4,.18,.4]])Pe(i*s,{dur:o,vol:t*r,at:n,pan:e,hall:.7})}function ls(i,t=0,e=0,n=46){Pe(n*3,{to:n,dur:.26,vol:i,at:e,pan:t}),Be("lowpass",620,{to:90,dur:.2,vol:i*.7,at:e,pan:t,hall:.12})}function ai(i,t){return vi()-(uo.get(i)??-9)<t?!1:(uo.set(i,vi()),!0)}let cs=0,eu=-9;const kn=i=>1+(Math.random()-.5)*i;function vx(i,t=0){if(!(!Ot||Vn))switch(i.type){case"shot":if(i.tower.kind==="mortar"){if(!ai("mortar",.12))break;Pe(165*kn(.1),{to:48,dur:.28,vol:.5,pan:t}),Be("lowpass",1500,{to:200,dur:.18,vol:.32,pan:t,hall:.2})}else ai("bolt",.07)&&(Be("bandpass",1500*kn(.2),{dur:.045,vol:.3,q:2.5,pan:t}),Pe(230*kn(.12),{to:130,dur:.075,vol:.2,type:"triangle",pan:t}));break;case"hit":ai("hit",.06)&&Be("bandpass",2600*kn(.3),{dur:.03,vol:.2,q:3,pan:t});break;case"arc":if(!ai("arc",.13))break;for(let e=0;e<4;e++)Be("highpass",3600,{at:e*.022+Math.random()*.01,dur:.022,vol:.2,pan:t,hall:.25});Pe(De(5,2)*kn(.02),{dur:.16,vol:.05,type:"triangle",pan:t,hall:.4});break;case"pulse":ai("pulse",.4)&&gx(De(7+Math.floor(Math.random()*3),1),.05,t);break;case"explode":if(!ai("boom",.08))break;Pe(96*kn(.12),{to:31,dur:.7,vol:.85,pan:t}),Be("lowpass",1300,{to:70,dur:.7,vol:.55,pan:t,hall:.35});for(let e=0;e<5;e++)Be("bandpass",1400+Math.random()*2200,{at:.16+Math.random()*.4,dur:.02,vol:.05,q:4,pan:t,hall:.3});break;case"death":{if(i.enemy.kind==="tempest"){Pe(82,{to:24,dur:1.7,vol:.85,pan:t}),Be("lowpass",2400,{to:60,dur:1.9,vol:.55,pan:t,hall:.8});for(let n=0;n<9;n++)oi(De(n*2,1),.13,t*(1-n/9),.18+n*.075,1.1);for(let n=0;n<14;n++)Be("bandpass",900+Math.random()*2600,{at:.25+Math.random()*1.1,dur:.03,vol:.09,q:4,pan:t,hall:.4});break}if(!ai("kill",.055))break;cs=vi()-eu<1.2?cs+1:0,eu=vi();const e=cs<11?cs:11-Math.abs(8-(cs-11)%16)+(cs%3?0:2);Pe(260*kn(.15),{to:900,dur:.055,vol:.22,pan:t}),Be("bandpass",1900*kn(.3),{at:.01,dur:.05,vol:.12,q:1.5,pan:t,hall:.15}),oi(De(e,1),.27,t,.012,.7);break}case"build":Be("bandpass",500,{to:1100,dur:.15,vol:.05,attack:.08,pan:t}),ls(i.tower.kind==="wall"?.6:.72,t,.17);for(const e of[.2,.25,.33])Be("bandpass",1500+Math.random()*1300,{at:e,dur:.03,vol:.13,q:5,pan:t,hall:.2});oi(De(0,1),.09,t,.18);break;case"upgrade":ls(.35,t),[0,2,4,5,7].forEach((e,n)=>oi(De(e+i.tower.level,1),.15,t,.03+n*.065,.8)),Be("highpass",5200,{at:.05,dur:.55,vol:.05,attack:.2,pan:t,hall:.5});break;case"sell":for(let e=0;e<6;e++)Pe(2100+Math.random()*1500,{at:e*.045,dur:.09,vol:.13,pan:t,hall:.3});break;case"leak":ls(.8,t,0,38),Pe(De(0)*1.06,{to:De(0)*.94,dur:.7,vol:.16,type:"triangle",pan:t,hall:.6}),Pe(De(0),{dur:.7,vol:.16,type:"triangle",pan:t,hall:.6});break;case"waveStart":ls(.5),ls(.4,0,.26);for(const[e,n]of[[0,0],[3,.12]])for(const s of[.996,1.004])Pe(De(e)*s,{at:n,dur:1.3,vol:.07,type:"triangle",attack:.16,hall:.7});break;case"waveEnd":Be("lowpass",300,{to:2600,dur:1.1,vol:.12,attack:.5,hall:.6}),[0,2,4,7,9].forEach((e,n)=>oi(De(e,1),.15,(n-2)*.25,.1+n*.075,1.3)),Pe(De(0,-1),{dur:1.4,vol:.28,attack:.03});break;case"won":for(let e=0;e<14;e++)oi(De(e,1),.15,Math.sin(e)*.6,e*.085,1.5);[0,2,4,7].forEach(e=>Pe(De(e),{at:1.2,dur:2.6,vol:.09,type:"triangle",attack:.3,hall:.8}));break;case"lost":[7,5,4,2,0].forEach((e,n)=>oi(De(e),.18,0,n*.24,1.6)),ls(.6,0,1);break}}let _a=0;function bf(){if(!Ot||Vn)return;const i=vi()-(uo.get("coin")??-9);ai("coin",.04)&&(_a=i<.25?Math.min(6,_a+.34):0,Pe(De(9+Math.floor(_a)+Math.floor(Math.random()*2),1)*kn(.004),{dur:.09,vol:.075,pan:-.8,hall:.2}),Be("highpass",7e3,{dur:.015,vol:.03,pan:-.8}))}let Oe=null;function _x(i){if(!Ot||!nr)return;vl=i;const t=vi(),e=Sf[i];if(Oe&&Oe.biome!==i){const n=Oe,s=n.gain.gain.value;n.gain.gain.cancelScheduledValues(t),n.gain.gain.setValueAtTime(s,t),n.gain.gain.setTargetAtTime(0,t,.5),n.stop(t+3),Oe=null}if(!Oe){const n=Ot.createGain(),s=Ot.createBiquadFilter();s.type="lowpass",s.frequency.value=i==="storm"?520:760,n.gain.setValueAtTime(0,t),n.gain.linearRampToValueAtTime(1,t+4),s.connect(n).connect(nr);const r=Ot.createGain();r.gain.value=.5,n.connect(r).connect(Ql);const o=e.chords[0].flatMap(f=>[.997,1.003].map(p=>{const g=Ot.createOscillator(),v=Ot.createGain();return g.type="triangle",g.frequency.value=e.root*2**(f/12)*p,v.gain.value=.02,g.connect(v).connect(s),g.start(t),g})),a=Ot.createBufferSource(),l=Ot.createBiquadFilter(),c=Ot.createGain(),h=Ot.createOscillator(),u=Ot.createGain();a.buffer=ho,a.loop=!0,l.type="bandpass",l.frequency.value=e.wind,l.Q.value=i==="storm"?.35:.7,c.gain.value=e.air,h.frequency.value=.11,u.gain.value=e.air*.5,h.connect(u).connect(c.gain),a.connect(l).connect(c).connect(n),a.start(t),h.start(t),Oe={biome:i,voices:o,chord:0,next:t+9,bell:t+5,gain:n,stop:f=>{for(const p of[...o,a,h])p.stop(f)}}}t>Oe.next&&(Oe.chord=(Oe.chord+1)%e.chords.length,Oe.next=t+9,Oe.voices.forEach((n,s)=>{const r=e.chords[Oe.chord][s>>1];n.frequency.setTargetAtTime(e.root*2**(r/12)*(s%2?1.003:.997),t,.7)})),t>Oe.bell&&(Oe.bell=t+2.5+Math.random()*5,Vn||oi(De(Math.floor(Math.random()*8),1),.035,Math.random()*1.6-.8,0,1.8))}const Ef="skydetour.still";let Ii=Jl(Ef),_l=0,nu=0;const Tf=()=>typeof navigator<"u"&&typeof navigator.vibrate=="function"&&!/firefox/i.test(navigator.userAgent),xx=()=>Ii;function Ze(i,t,e=0){var o,a,l,c;const n=performance.now();if(Ii||n<_l&&t<=nu)return;const s=i.reduce((h,u)=>h+u,0);if(_l=n+s+e,nu=t,Tf())try{navigator.vibrate(i)}catch{}if(typeof navigator>"u")return;const r=Math.min(1,.25+t*.2);for(const h of((o=navigator.getGamepads)==null?void 0:o.call(navigator))??[])(c=(l=(a=h==null?void 0:h.vibrationActuator)==null?void 0:a.playEffect)==null?void 0:l.call(a,"dual-rumble",{duration:s,strongMagnitude:r,weakMagnitude:Math.min(1,r*1.3)}))==null||c.catch(()=>{})}function Mx(){return Tf()?(Ii=!Ii,To(Ef,Ii),_l=0,Ii?navigator.vibrate(0):Ze([220],5),Ii?"off":"on"):"unsupported"}const yx=()=>Ze([35],0,60);function Sx(i){switch(i.type){case"build":setTimeout(()=>Ze([70],2),160);break;case"upgrade":Ze([40,45,40,45,80],2);break;case"sell":Ze([40],1);break;case"explode":Ze([65],2,90);break;case"death":i.enemy.kind==="tempest"?Ze([200,60,120,60,320],5):Ze([38],1,110);break;case"leak":Ze([110,50,140],4);break;case"waveStart":Ze([70,70,110],3);break;case"waveEnd":Ze([50,60,90],3);break;case"won":Ze([80,70,80,70,80,70,300],5);break;case"lost":Ze([400],5);break}}const wx=[{tower:{c:8,r:7},wall:{c:10,r:3}},{tower:{c:9,r:3},wall:{c:9,r:7}},{tower:{c:4,r:10},wall:{c:3,r:6}}],iu=i=>t=>typeof t=="object"&&"kind"in t&&t.kind===i,xa=i=>t=>typeof t=="object"&&"cell"in t&&t.cell.c===i.c&&t.cell.r===i.r,Ma=(i,t)=>i.at[t.r*i.w+t.c],Af=i=>{const{tower:t,wall:e}=wx[i];return[{text:"Creatures pour out of the gate and march on your beacon. Stop them.",next:"Next",at:["beacon","rift"],bright:!0},{text:"Pick the Ballista.",at:[{ui:"[data-kind=bolt]"}],allow:iu("bolt"),done:(n,s)=>s==="bolt"},{text:"Build it here, next to their road.",at:[{cell:t}],allow:xa(t),done:n=>!!Ma(n,t)},{text:"See the arrows? The road moved. Creatures always look for a way around your towers.",next:"Next",at:[{cell:e}],bright:!0},{text:"So block it. Pick a Wall.",at:[{ui:"[data-kind=wall]"}],allow:iu("wall"),done:(n,s)=>s==="wall"},{text:"Close the way around.",at:[{cell:e}],allow:xa(e),done:n=>!!Ma(n,e)},{text:"Now they have to walk past your Ballista.",next:"Next",at:[{cell:t,tall:!0}],bright:!0},{text:"Send the first wave.",at:[{ui:"#call"}],allow:n=>n==="call",done:n=>n.phase==="wave"},{text:"Every kill earns gold.",at:[{ui:".gold"}],bright:!0,live:!0,done:n=>n.kills>=2},{text:"Time to spend it. Click your Ballista.",at:[{cell:t,tall:!0}],allow:xa(t),done:(n,s,r)=>!!r},{text:"Upgrade it.",at:[{ui:"#up"}],allow:n=>n==="upgrade",done:n=>{var s;return(((s=Ma(n,t))==null?void 0:s.level)??0)>0}},{text:"In a hurry? Click here to speed things up.",at:[{ui:"#speed"}],allow:n=>n==="speed",done:(n,s,r,o)=>o.speed>1},{text:"Rather watch? Click AI and it plays for you.",at:[{ui:"#auto"}],bright:!0,live:!0,allow:n=>n==="auto",done:(n,s,r,o)=>o.auto},{text:"It builds and upgrades by itself. Click AI again to take over. Battles it plays are not ranked.",at:[{ui:"#auto"}],bright:!0,live:!0,allow:n=>n==="auto",done:(n,s,r,o)=>!o.auto},{text:"Your turn. Build and upgrade whenever you have gold, even mid-wave, and keep the beacon alive for 5 waves.",next:"Start",at:[{ui:"#dock"}],bright:!0}]},rt=i=>document.getElementById(i),no=["bolt","mortar","arc","frost","wall"],bx={drifter:"#9a6fd0",skitter:"#ff5c95",bulwark:"#a9a3c6",splitter:"#ff9ccf",mote:"#ffc1e0",gale:"#6f9be8",mender:"#5dffa0",tempest:"#ffc65c"},Ex={bolt:'<path style="fill:#9f7bff" d="M3 11h13l-3-4 9 5-9 5 3-4H3Z"/><path style="fill:#ffc65c" d="M9 4q5 8 0 16h2q6-8 0-16Z"/>',mortar:'<path style="fill:#ffa050" d="m8 14 7-10 5 3-6 10Z"/><circle style="fill:#8d85b5" cx="10" cy="17" r="5"/>',arc:'<path style="fill:#b79dff" d="M13 2 5 13h6l-1 9 9-13h-6Z"/>',frost:'<path style="fill:#4ff0ff" d="m12 2 4 7-4 13-4-13Z"/><path style="fill:#a6f8ff" d="m4 10 3 3-1 7-3-7Zm16 0-3 3 1 7 3-7Z"/>',wall:'<path style="fill:#b5adcf" d="M3 8h4V5h3v3h4V5h3v3h4v12H3Z"/>'};let be,vt,me="menu",_n=0,tn="bolt",ue=null,ln=null,Rn=1,qn=!1,yn=!1,fo=!1,di=0,su=0,Zs=0,io=0,xl=0,ya=0,mi=0,Ml=0;const Cf=()=>{Ml=performance.now()+400};let po=-1,yl=0,Sl=0,hs=0,wl=!1;const ar=new Set;let $n=Af(0),ve=-1;const ec="skydetour.taught";function Rf(i){vt=Yf(i),Zs=vt.gold,be.load(vt),ue=null,ln=null,lr.length=0,io=0,po=-1}const Pf=matchMedia("(pointer: coarse)"),Sa=matchMedia("(prefers-reduced-motion: reduce)"),Tx=matchMedia("(orientation: portrait) and (max-width: 600px)");async function ru(){var i,t;if(!(!Pf.matches||document.fullscreenElement))try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),await((t=(i=screen.orientation).lock)==null?void 0:t.call(i,"landscape"))}catch{}}function nc(){Lx();const i=innerWidth>innerHeight*1.3;me==="menu"?be.setInsets(20,20,i?innerWidth*.3:0):innerHeight<=520?be.setInsets(42,58):be.setInsets(innerWidth>1100?100:80,innerWidth>1100?108:230)}function Cs(){me="menu",ve=-1,rt("lesson").hidden=!0,rt("hud").classList.remove("teaching"),yn=!0,qn=!1,Rn=1,rt("menu").hidden=!1,rt("hud").hidden=!0,rt("end").hidden=!0,rt("toast").hidden=!0,Rx(),nc(),Rf(_n),vt.timer=4,Px()}function wa(i,t=!1){tc(),me="play",yn=!1,fo=!1,di=0,qn=!1,Rn=1,mi=0,tn="bolt",ar.clear(),ar.add("drifter").add("mote"),rt("menu").hidden=!0,rt("end").hidden=!0,rt("hud").hidden=!1,Cf(),nc(),Rf(i),ki(),t?(rt("banner").classList.remove("show"),rt("hud").classList.add("teaching"),rt("lesson").hidden=!1,$n=Af(i),Df(0)):Ao()}function Df(i){var n;ve=i;const t=$n[i];t.next&&(tn=null);const e=(n=t.at)==null?void 0:n[0];typeof e=="object"&&"ui"in e&&e.ui==="#up"||(ue=null),rt("coachtext").textContent=t.text,rt("next").hidden=!t.next,rt("next").textContent=t.next??"",rt("coach").classList.toggle("act",!t.next),rt("skip").hidden=i===$n.length-1,Uf()}function Ao(){ve>=0&&(To(ec,!0),Cf()),ve=-1,yn=!1,Rn=1,ki(),rt("lesson").hidden=!0,rt("hud").classList.remove("teaching"),tn="bolt",ue=null,mo(vt.island.name,`Hold the beacon for ${Tn.length} waves`)}function bl(){ve+1<$n.length?Df(ve+1):Ao()}const Lf=i=>{var t,e;return ve<0||!!((e=(t=$n[ve]).allow)!=null&&e.call(t,i))};function Bi(i){if(Lf(i))return!0;const t=rt("coach");return t.classList.remove("nudge"),t.offsetWidth,t.classList.add("nudge"),!1}function Ax(i){if(typeof i=="object"&&"ui"in i){const a=document.querySelector(i.ui).getBoundingClientRect();return{x:a.left-8,y:a.top-8,w:a.width+16,h:a.height+16,round:!1}}const t=be.cellPixels,e=typeof i=="string"||i.tall,n=typeof i=="object"?i.cell:(a=>({c:a%vt.w,r:Math.floor(a/vt.w)}))(i==="rift"?vt.spawns[0]:vt.core),s=be.project(n.c+.5,n.r+.5,e?i==="beacon"?1.7:i==="rift"?1.05:.8:0),r=t*(i==="beacon"?2.7:e?2.1:1.7),o=i==="beacon"?r*1.35:e?r*1.2:r*.85;return{x:s.x-r/2,y:s.y-o/2,w:r,h:o,round:!0}}function Uf(){const i=$n[ve],t=document.querySelectorAll(".ring"),e=(i.at??[]).map(Ax);t.forEach((u,f)=>{const p=e[f];u.hidden=!p,p&&(u.className=`ring${i.bright?"":" dim"}${p.round?" round":""}`,Object.assign(u.style,{left:p.x+"px",top:p.y+"px",width:p.w+"px",height:p.h+"px"}))});const n=e[0],s=rt("coach"),r=rt("arrow"),o=s.offsetWidth,a=s.offsetHeight,l=n.y+n.h/2<innerHeight*.45,c=n.x+n.w/2,h=l?n.y+n.h+34:n.y-34;r.style.left=c+"px",r.style.top=h+"px",r.style.transform=l?"rotate(180deg)":"",s.style.left=Math.max(12,Math.min(innerWidth-o-12,c-o/2))+"px",s.style.top=Math.max(12,Math.min(innerHeight-a-12,l?h+28:h-28-a))+"px"}function Cx(){me="end",mi=0,wl=!1;const i=vt.phase==="won";hs=Jf(vt),rt("end").hidden=!1,rt("popup").hidden=!0;const t=rt("verdict");t.textContent=i?"Held":"Breached",t.className=i?"held":"breached",rt("score").textContent=String(hs),rt("summary").textContent=`${vt.kills} stopped · wave ${vt.wave}/${Tn.length}${fo?" · AI assisted":""}`,rt("again").textContent=i&&vt.islandIndex<cr.length-1?"Next island":"Play again";const{list:e,err:n}=Zl(),s=Eo(e),r=Kl(e,ic());If(n?null:s);const o=s.length<5||hs>s[4].s||r.length<5||hs>r[4].s;rt("nameform").hidden=n||fo||hs<=0||!o,rt("nick").value="",rt("nameform").hidden||rt("nick").focus()}function ic(){const i=new Date;return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`}function Rx(){const{list:i,err:t}=Zl(),e=Kl(i,ic()),n=rt("today");n.hidden=t||!e.length,rt("todayranks").replaceChildren(...e.map(r=>{const o=document.createElement("li"),a=document.createElement("b"),l=document.createElement("span");return a.textContent=r.n,l.textContent=String(r.s),o.append(a,l),o}))}function If(i,t=-1){const e=rt("ranks");e.replaceChildren();const n=s=>{const r=document.createElement("li");r.className="none",r.textContent=s,e.appendChild(r)};if(!i)return n("Scores unavailable");i.length&&i.forEach((s,r)=>{const o=document.createElement("li");r===t&&(o.className="me");const a=document.createElement("b"),l=document.createElement("span");a.textContent=s.n,l.textContent=String(s.s),o.append(a,l),e.appendChild(o)})}function Px(){rt("islands").replaceChildren(...cr.map((i,t)=>{const e=document.createElement("button");return e.textContent=i.name,e.className=t===_n?"on":"",e.onclick=()=>{_n=t,Cs()},e}))}const lr=[];function mo(i,t=""){if(ve>=0)return;const e=rt("banner");e.innerHTML="";const n=document.createElement("b"),s=document.createElement("span");n.textContent=i,s.textContent=t,e.append(n,s),e.classList.add("show"),yl=2.6}function Nf(i){ar.add(i),mo(ge[i].name,ge[i].trait)}function gr(i){rt("toast").textContent=i,rt("toast").hidden=!1,Sl=1.6}function ou(i,t,e,n,s=!1){const r=be.project(i,t,e),o=document.createElement("div");o.className="float"+(s?" bad":""),o.textContent=n,o.style.left=r.x+"px",o.style.top=r.y+"px",o.onanimationend=()=>o.remove(),rt("floats").appendChild(o)}let au=0;function Dx(){if(me!=="play")return;bf();const i=performance.now();i-au<70||(au=i,document.querySelector(".gold").animate([{transform:"scale(1.16)"},{transform:"scale(1)"}],{duration:170,easing:"ease-out"}))}function Lx(){if(me!=="play"){be.purse=null;return}const i=document.querySelector(".gold svg").getBoundingClientRect();be.purse={x:i.left+i.width/2,y:i.top+i.height/2}}function Ux(i){const t="enemy"in i?i.enemy.x:"tower"in i?i.tower.c:"x"in i?i.x:vt.w/2;return Math.max(-1,Math.min(1,t/vt.w*2-1))}function Ix(i){if(be.handle(i),me==="menu")return;i.filter(e=>e.type==="death").length>=6&&!Sa.matches&&performance.now()-su>5e3&&(su=performance.now(),di=Math.max(di,.13));for(const e of i)if(vx(e,Ux(e)),Sx(e),e.type==="death")Sa.matches&&bf(),ge[e.enemy.kind].boss&&(Sa.matches||(di=.9),ou(e.enemy.x,e.enemy.y,.9,`+${e.bounty}`));else if(e.type==="leak"){ou(vt.core%vt.w+.5,Math.floor(vt.core/vt.w)+.5,3.3,`-${ge[e.enemy.kind].leak}`,!0);const n=rt("flash");n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit")}else e.type==="spawn"&&(!ar.has(e.enemy.kind)||ge[e.enemy.kind].boss)?Nf(e.enemy.kind):e.type==="waveStart"?(lr.length=0,mo(`Wave ${e.wave}`,e.bonus?`Early call +${e.bonus}`:"")):e.type==="waveEnd"&&e.wave<Tn.length?(mo("Wave cleared",`+${e.bonus} gold`),lr.push(...new Set(Tn[e.wave].map(n=>n.kind).filter(n=>!ar.has(n))))):(e.type==="won"||e.type==="lost")&&(po=1.6)}function Nx(){rt("dock").replaceChildren(...no.map((i,t)=>{const e=document.createElement("button");return e.className="card-tool",e.dataset.kind=i,e.innerHTML=`<kbd>${t+1}</kbd><svg viewBox="0 0 24 24">${Ex[i]}</svg><b>${Ee[i].name}</b><span>${Ee[i].cost[0]}</span><em>${Ee[i].blurb}</em>`,e.onclick=()=>{Bi({kind:i})&&El(i)},e}))}function El(i){tn=i,ue=null}function ki(){rt("auto").classList.toggle("on",yn),rt("speed").textContent=Rn+"×",rt("speed").classList.toggle("on",Rn>1),rt("pause").classList.toggle("on",qn),rt("pauseicon").setAttribute("d",qn?"M8 5l11 7-11 7Z":"M7 5h4v14H7zM13 5h4v14h-4z"),rt("waves").style.display=dx()?"none":"",rt("shakes").style.display=xx()?"none":""}let lu="";function Fx(i){rt("lives").textContent=String(vt.lives);const t=vt.gold-Zs;Zs=Math.abs(t)<1?vt.gold:Zs+Math.sign(t)*Math.max(1,Math.abs(t)*(1-Math.exp(-i*10))),rt("gold").textContent=String(Math.round(Zs));const e=vt.phase==="build",n=e?vt.wave+1:vt.wave;rt("wavenum").textContent=`Wave ${Math.min(n,Tn.length)}/${Tn.length}`,rt("islandname").textContent=vt.island.name;const s=new Map;if(e)for(const c of Tn[vt.wave])s.set(c.kind,(s.get(c.kind)??0)+c.count);else for(const c of[...vt.enemies,...vt.queue])s.set(c.kind,(s.get(c.kind)??0)+1);const r=[...s].join();r!==lu&&(lu=r,rt("incoming").replaceChildren(...[...s].map(([c,h])=>{const u=document.createElement("span");u.title=`${ge[c].name}: ${ge[c].trait}`;const f=document.createElement("i");return f.style.background=bx[c],u.append(f,`${h} ${ge[c].name}`),u})));const o=rt("call");if(o.hidden=!e,e){const c=Mu(vt);o.textContent=`Send wave · ${Math.ceil(vt.timer)}s${c?` · +${c}`:""}`}const a=e?1:Tn[vt.wave-1].reduce((c,h)=>c+h.count,0),l=e?0:vt.enemies.length+vt.queue.length;rt("meter").style.width=e?"0":`${Math.max(0,Math.min(1,1-l/a))*100}%`,document.querySelectorAll(".card-tool").forEach(c=>{const h=c.dataset.kind;c.classList.toggle("on",!ue&&tn===h),c.classList.toggle("poor",vt.gold<Ee[h].cost[0])}),Ox()}function Ox(){const i=rt("popup");if(ue&&!vt.towers.includes(ue)&&(ue=null),i.hidden=!ue||me!=="play",!ue||i.hidden)return;const t=ue;rt("pname").textContent=Ee[t.kind].name,rt("pips").textContent=t.kind==="wall"?"":"◆".repeat(t.level+1)+"◇".repeat(2-t.level);const e=Rl(t),n=rt("up");n.hidden=t.kind==="wall",n.textContent=e===null?"Max level":`Upgrade ${e}`,n.disabled=e===null||vt.gold<e;const s=rt("sell");s.textContent=`Sell +${Pl(t)}`,s.disabled=t.kind==="wall"&&vt.phase==="wave";const r=be.project(t.c+.5,t.r+.5,1),o=i.getBoundingClientRect();i.style.left=Math.max(8,Math.min(innerWidth-o.width-8,r.x+36))+"px",i.style.top=Math.max(8,Math.min(innerHeight-o.height-8,r.y-o.height/2))+"px"}function zx(i){if(me!=="play"||!Bi({cell:i}))return;const t=vt.at[i.r*vt.w+i.c];if(t){ue=ue===t?null:t;return}if(ue){ue=null;return}if(!tn)return;const e=ba(vt,tn,i.c,i.r);e?e!=="Cannot build here"&&gr(e):vr()}function vr(){vt.events.length&&(Ix(vt.events),vt.events=[])}function cu(){if(me!=="play"||!ue||!Bi("upgrade"))return;const i=Ea(vt,ue);i&&gr(i),vr()}function hu(){if(me!=="play"||!ue||ve>=0)return;const i=xu(vt,ue);i?gr(i):ue=null,vr()}function uu(){me!=="play"||!Bi("call")||(yu(vt),vr())}function fu(){Bi("auto")&&(yn=!yn,fo||(fo=yn&&ve<0),ki())}function du(){Bi("speed")&&(Rn=Rn===3?1:Rn+1,ki())}function pu(){qn=!qn,qn&&vt.phase==="build"&&(vt.noBonus=!0),ki()}function mu(){tc(),px(),ki()}function Bx(){Mx()==="unsupported"&&gr("This browser cannot vibrate. Try Chrome on Android"),ki()}function kx(){const i=rt("scene"),t=s=>me==="play"?be.pick(s.clientX,s.clientY):null,e=s=>{performance.now()<Ml||(s?zx(s):ve<0&&(ue=null))};let n=-1;i.addEventListener("pointermove",s=>{(s.pointerType!=="touch"||s.pointerId===n)&&(ln=t(s))}),i.addEventListener("pointerleave",()=>{ln=null}),i.addEventListener("pointerdown",s=>{s.pointerType==="touch"?(n=s.isPrimary&&performance.now()>=Ml?s.pointerId:-1,ln=n<0?null:t(s)):s.button===2?ve<0&&El(null):s.button===0&&e(t(s))}),i.addEventListener("pointerup",s=>{s.pointerType==="touch"&&(s.pointerId===n&&e(t(s)),n=-1,ln=null)}),i.addEventListener("pointercancel",()=>{n=-1,ln=null}),i.addEventListener("webglcontextlost",s=>{s.preventDefault(),Ff=!0,setTimeout(()=>location.reload(),4e3)}),i.addEventListener("webglcontextrestored",()=>location.reload()),i.addEventListener("contextmenu",s=>s.preventDefault()),rt("play").onclick=()=>{ru(),wa(_n,_n===0&&!Jl(ec))},rt("learn").onclick=()=>{ru(),wa(_n,!0)},rt("next").onclick=bl,rt("skip").onclick=Ao,rt("call").onclick=uu,rt("up").onclick=cu,rt("sell").onclick=hu,rt("auto").onclick=fu,rt("speed").onclick=du,rt("pause").onclick=pu,rt("mute").onclick=mu,rt("shake").onclick=Bx,rt("shake").hidden=!Pf.matches,rt("quit").onclick=Cs,rt("home").onclick=Cs,rt("again").onclick=()=>{vt.phase==="won"&&vt.islandIndex<cr.length-1?_n=vt.islandIndex+1:_n=vt.islandIndex,wa(_n)},rt("nameform").addEventListener("submit",s=>{if(s.preventDefault(),wl)return;const o={n:rt("nick").value.toUpperCase().replace(/[^A-Z0-9]/g,"").padEnd(3,"?"),s:hs,d:ic()},a=hx([...Zl().list,o],o.d);if(!ux(a)){gr("Could not save score");return}wl=!0;const l=Eo(a);If(l,l.indexOf(o)),rt("nameform").hidden=!0}),addEventListener("click",s=>{var o,a;const r=(a=(o=s.target).closest)==null?void 0:a.call(o,"button");r==null||r.blur(),r&&r.id!=="shake"&&yx()}),addEventListener("pointerdown",()=>{mi=0,tc()},!0),addEventListener("pointermove",()=>{mi=0},!0),addEventListener("keydown",s=>{if(mi=0,s.target instanceof HTMLInputElement||s.metaKey||s.ctrlKey||s.altKey)return;const r=s.key.toLowerCase();if(s.repeat){(r===" "||r==="tab")&&s.preventDefault();return}if(r==="m")return mu();if(me!=="play")return;const o=Number(r);if(ve>=0&&$n[ve].next&&(r===" "||r==="enter")){s.preventDefault(),bl();return}if(o>=1&&o<=no.length)Bi({kind:no[o-1]})&&El(no[o-1]);else{if(ve>=0&&![" ","u","c","tab"].includes(r))return;r==="u"?cu():r==="x"?hu():r==="c"?fu():r==="p"?pu():r==="escape"?(ue=null,tn=null):r===" "?(s.preventDefault(),uu()):r==="tab"&&(s.preventDefault(),du())}}),addEventListener("resize",nc)}function Hx(i,t=!0){var r,o;if(di=Math.max(0,di-i),_x(me==="menu"?cr[_n].biome:vt.island.biome),!qn&&!Tx.matches&&(ve<0||$n[ve].live&&(vt.phase==="wave"||yn)))for(io+=i*Rn*(di>0?.3:1);io>=gn;)io-=gn,yn&&me!=="end"&&(ya+=gn,ya>.35&&(ya=0,id(vt))),Zf(vt);vr(),me==="menu"&&(vt.phase==="won"||vt.phase==="lost")&&Cs(),po>=0&&(po-=i)<0&&me==="play"&&Cx(),yl>0&&(yl-=i)<=0&&(lr.length?Nf(lr.shift()):rt("banner").classList.remove("show")),Sl>0&&(Sl-=i)<=0&&(rt("toast").hidden=!0),mi+=i,(me==="end"&&mi>30||me==="play"&&(!yn||qn||ve>=0)&&mi>120)&&(_n=0,To(ec,!1),Cs()),me==="play"&&Fx(i),ve>=0&&(vt.phase==="won"||vt.phase==="lost")&&Ao(),ve>=0&&((o=(r=$n[ve]).done)!=null&&o.call(r,vt,tn,ue,{speed:Rn,auto:yn})?bl():Uf());const e=me==="play"&&!ue&&ln&&Lf({cell:ln})?ln:null;if(!t)return;be.hover(e,tn);const n=ln?vt.at[ln.r*vt.w+ln.c]:null,s=ue??(me==="play"?n:null);s&&s.kind!=="wall"?be.showRange(s.c+.5,s.r+.5,Ee[s.kind].levels[s.level].range):e&&tn&&tn!=="wall"&&!n&&vt.tiles[e.r*vt.w+e.c]===1?be.showRange(e.c+.5,e.r+.5,Ee[tn].levels[0].range):be.hideRange(),be.render(i*(di>0?.45:1))}let Ff=!1;function Of(i){if(Ff)return;const t=Math.min((i-xl)/1e3,.1);xl=i,Hx(Math.max(0,t)),requestAnimationFrame(Of)}function Gx(){try{be=new lx(rt("scene"))}catch{rt("fail").hidden=!1;return}be.onCoin=Dx,Nx(),kx(),Cs(),xl=performance.now(),requestAnimationFrame(Of)}Gx();

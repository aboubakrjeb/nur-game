/* Nūr puzzle content: shared drawing helpers for levels 6 and up (pz-kit2.js)
   Adds to NurPZ.kit from pz-chapters.js. Load it after pz-chapters.js and before pz-*2.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit)return;
const K=NurPZ.kit,{T3,AR}=K;
const f1=n=>n.toFixed(1);
const SRC=(ar,en,nl)=>T3('المصدر: '+ar,'Source: '+en,'Bron: '+nl);
const stars=(n,h=200,seed=1)=>{let o='';for(let i=0;i<n;i++){const x=(i*137.5*seed+31)%300,y=(i*71.3+17)%h;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${(i%3)*.45+.5}" fill="#f6e7b8" opacity="${(.25+(i%5)*.13).toFixed(2)}"/>`}return o};
const hills=(c1,c2)=>`<path d="M0,236C50,214 110,222 160,230C210,238 260,220 300,226V300H0Z" fill="${c1}"/><path d="M0,262C80,250 200,270 300,256V300H0Z" fill="${c2}"/>`;
/* a standing figure; x,y is where the feet touch the ground */
const person=(x,y,s,robe,o={})=>{const skin=o.skin||'#c98f62',cap=o.cap||'#f4f1ea',m=o.mood||'';
 const mouth=m==='sad'?`<path d="M-4,-61c2,-2 6,-2 8,0" stroke="#2a1d14" stroke-width="1.6" fill="none"/>`:m==='glad'?`<path d="M-5,-64c2,4 8,4 10,0" stroke="#2a1d14" stroke-width="1.8" fill="none"/>`:`<path d="M-3,-63h6" stroke="#2a1d14" stroke-width="1.6"/>`;
 return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24,0L-20,-40C-18,-50 -10,-54 0,-54C10,-54 18,-50 20,-40L24,0Z" fill="${robe}"/>${o.arms===false?'':`<path d="M-20,-40C-26,-28 -26,-16 -22,-8M20,-40C26,-28 26,-16 22,-8" stroke="${robe}" stroke-width="9" stroke-linecap="round" fill="none" opacity=".85"/><circle cx="-22" cy="-7" r="4.5" fill="${skin}"/><circle cx="22" cy="-7" r="4.5" fill="${skin}"/>`}
 <rect x="-4" y="-60" width="8" height="8" fill="${skin}"/><circle cx="0" cy="-70" r="13" fill="${skin}"/><path d="M-14,-72C-14,-90 14,-90 14,-72C9,-79 -9,-79 -14,-72Z" fill="${cap}"/>${mouth}<circle cx="-4.5" cy="-69" r="1.4" fill="#2a1d14"/><circle cx="4.5" cy="-69" r="1.4" fill="#2a1d14"/></g>`};
/* a stream of water along a path; dry when off */
const stream=(d,on,w=12)=>on?`<path d="${d}" stroke="#2f7fa8" stroke-width="${w+6}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="url(#pzwater)" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#e6f6ff" stroke-width="2" fill="none" stroke-dasharray="6 14" opacity=".8"/>`
 :`<path d="${d}" stroke="#8a6a3a" stroke-width="${w+4}" fill="none" stroke-linecap="round" opacity=".35"/><path d="${d}" stroke="#a88a5a" stroke-width="${Math.max(2,w-6)}" fill="none" stroke-linecap="round" stroke-dasharray="2 8" opacity=".6"/>`;
/* a dotted path for things that travel (a bird, fruit, a person walking) */
const trail=(d,on,c='#f2c14e')=>on?`<path d="${d}" stroke="${c}" stroke-width="3" fill="none" stroke-dasharray="3 7" stroke-linecap="round"/>`:`<path d="${d}" stroke="#7a6a4a" stroke-width="2" fill="none" stroke-dasharray="2 9" opacity=".5"/>`;
const coin=(x,y,r=22)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e2ac46" stroke="#8a6a2a" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${f1(r*.66)}" fill="none" stroke="#fff1c4" stroke-width="1.5" opacity=".7"/>`;
const label=(w,y=272,fs=26)=>`<rect x="60" y="${y-fs-6}" width="180" height="${fs+18}" rx="${(fs+18)/2}" fill="#0b1430b8"/>`+AR(150,y,fs,w,'#ffe3a0','text-anchor="middle"');
const date=(x,y,s=1)=>`<ellipse cx="${x}" cy="${y}" rx="${5*s}" ry="${8*s}" fill="#8a3a1a" stroke="#5a200c" stroke-width="1"/><path d="M${x-2*s},${y-4*s}q2,-2 3,0" stroke="#c07a4a" stroke-width="1" fill="none"/>`;
const glow=(x,y,r=120,o=.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#pzglowS)" opacity="${o}"/>`;
Object.assign(K,{f1,SRC,stars,hills,person,stream,trail,coin,label,date,glow});
NurPZ.kinds({wudu:'#7cc8e8',fruit:'#f08a4a',k_alam:'#ffd98a',k_ilm:'#9fd3ff',k_alima:'#9fe3c8',k_nar:'#ff9a5a',k_nur:'#fff1c4',k_fil:'#cfe0ff'});
})();

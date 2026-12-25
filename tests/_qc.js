// d478 女子賞金王決定戦: qc で一気に走らせ、番組・トライアル・優勝戦・表示を確認
const mb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
let bad=0; const champs={};
for(let k=0;k<12;k++){ Math.random=mb(9100+k*37);
 const rk=QC.ranks[k%QC.ranks.length];
 setsuNew('テスト','TOP','qc',{gpRank:rk,sex:'f'}); const me=setsuMe(); const err=[];
 if(!me.gp||me.gpRank!==rk) err.push('rank '+me.gpRank); if(setsu.racers.some(q=>q.sex!=='f')) err.push('male');
 for(const [r,n] of Object.entries(QC.named)) if(+r!==rk && gpByRank(+r).name!==n.name) err.push('named '+r);
 if(setsu.racers.length!==12) err.push('n '+setsu.racers.length);
 const umi=setsu.racers.find(q=>q.named==='umi'); if(!umi||umi.gpRank!==9) err.push('umi');
 setsuRender(); const t0=$('setsuTitle').textContent;
 setsuAdvance('setsu');
 for(const r of setsu.races){ const n=r.entries.filter(i=>!setsu.racers[i].kikyo).length; if(r.R<11||r.day>4) err.push('R '+r.day+' '+r.R); if(r.entries.length!==6&&!/順位決定/.test(r.kind)) err.push('n '+r.day+' '+r.R+r.kind+r.entries.length); if(new Set(r.entries).size!==r.entries.length) err.push('dup'); }
 const tri=setsu.races.filter(r=>r.kind==='トライアル'); if(tri.length!==6) err.push('tri '+tri.length);
 for(const q of setsu.racers.filter(q=>q.gp)) { const n=q.runs.filter(x=>x.kind==='トライアル').length; if(n!==3&&!q.kikyo) err.push('tri runs '+q.gpRank+':'+n); if(q.runs.some(x=>x.kind==='予選')) err.push('gp in series'); }
 const d3=setsu.races.filter(r=>r.day===1&&r.kind==='トライアル').map(r=>r.entries.map(i=>setsu.racers[i].gpRank).join(','));
 const fin=setsu.races.find(r=>r.kind===QC.final), st=gpRank(setsu.racers.filter(q=>q.gp),'トライアル');
 if(fin.entries.join()!==st.slice(0,6).map(q=>q.id).join()) err.push('final lanes');
 const champ=setsu.racers[setsu.champ]; if(!fin.entries.includes(setsu.champ)) err.push('champ not from final');
 champs[champ.name]=(champs[champ.name]||0)+1;
 setsuRender(); const sum=setsuSummary().replace(/<[^>]+>/g,''); setsuTab='rank'; setsuRender(); const rank=$('setsuBody').textContent.slice(0,60);
 if(err.length) bad++;
 __out(`k${k} ${rk}位 | ${t0} | d3 ${d3.join(' / ')} | 決定戦 ${fin.entries.map(i=>setsu.racers[i].gpRank).join(',')} 優勝 ${champ.name} | ${sum}${err.length?' ERR '+err.join(' | '):''}`);
 if(k===0) __out('  rank tab: '+rank+' | dayJa '+setsuDayJa(5)+' | rows '+JSON.stringify(setsuRows(fin).map(r=>[r.name,r.pref,r.prof.named||'',r.helmet,r.boatLivery])));
}
__out('  races '+setsu.races.map(r=>r.day+'-'+r.R+r.kind[0]).join(' ')+' | day '+setsu.day);
// gp unchanged
Math.random=mb(5); setsuNew('テスト','TOP','gp',{gpRank:10}); setsuAdvance('setsu'); __out('gp grade '+setsu.grade+' champ ok '+setsu.races.find(r=>r.kind==='グランプリ優勝戦').entries.includes(setsu.champ)+' '+setsuDayJa(6));
__out('champs '+JSON.stringify(champs)); __out('bad '+bad); __out('DONE');

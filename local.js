/* ---- motore locale FREE: analista a regole, solo numeri calcolati ---- */
let focus=-1;
const nz=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),ORD={primo:1,prima:1,secondo:2,seconda:2,terzo:3,terza:3,quarto:4,quarta:4,quinto:5,quinta:5,sesto:6,sesta:6};
const good=()=>ids.filter(n=>laps[n].T<=laps[R].T*1.05),sg=d=>(d<0?"−":"+")+f2(Math.abs(d))+" s",sn=i=>D.segs[i].n,bestLapOf=i=>ids.find(n=>laps[n].seg[i][0]===best[i]);
function secStats(){const gl=good();return D.segs.map((g,i)=>{const t=gl.map(n=>laps[n].seg[i][0]),m=t.reduce((a,b)=>a+b,0)/t.length;return{i,avg:m-best[i],sd:t.length>1?std(t):0}})}
function adv(n,i){if(n===R)return["è il tuo giro di riferimento: qui il tuo migliore è già il punto di partenza"];const c=cmp(n,i),a=laps[n].seg[i],b=laps[R].seg[i],o=[],dpk=a[2]-b[2];
if(dpk<-1.2)o.push("arrivi alla staccata "+f1(-dpk)+" km/h più lento: guarda l’uscita del settore precedente");
if(c.dp<-4)o.push("stacchi circa "+Math.round(-c.dp)+" m prima: prova a ritardare la staccata di 2–3 m alla volta");else if(c.dp>4)o.push("stacchi circa "+Math.round(c.dp)+" m dopo: verifica di non entrare troppo veloce");
if(c.dv<-.8)o.push("a centro curva sei "+f1(-c.dv)+" km/h più lento: cerca più velocità di percorrenza");
if(c.dv>.8&&c.de<-1)o.push("porti "+f1(c.dv)+" km/h in più a centro curva ma esci "+f1(-c.de)+" km/h più lento: probabile ingresso troppo veloce, sacrifica un po’ di ingresso per uscire prima sul gas");else if(c.de<-1)o.push("in uscita perdi "+f1(-c.de)+" km/h: anticipa il gas e cerca un apice più tardivo");
return o.length?o:["profilo molto simile al tuo migliore: il distacco è di dettaglio, non di traiettoria"]}
function secTxt(n,i){const a=laps[n].seg[i],b=laps[R].seg[i],g=D.segs[i];focus=i;
return sn(i)+" ("+g.a+"–"+g.b+" m), giro "+n+":\n• tempo "+f2(a[0])+" s: "+sg(a[0]-b[0])+" dal giro "+R+", "+sg(a[0]-best[i])+" dal tuo miglior tempo qui (giro "+bestLapOf(i)+")\n• velocità ingresso/minima/uscita: "+f1(a[2])+" · "+f1(a[1])+" · "+f1(a[4])+" km/h (giro "+R+": "+f1(b[2])+" · "+f1(b[1])+" · "+f1(b[4])+")\n"+adv(n,i).map(x=>"→ "+x).join("\n")}
function overview(n){const r=D.segs.map((g,i)=>({i,x:laps[n].seg[i][0]-best[i]})).sort((a,b)=>b.x-a.x);focus=r[0].i;
return "Giro "+n+" ("+f2(laps[n].T)+" s, "+sg(laps[n].T-laps[R].T)+" dal migliore). Perdita sui tuoi migliori settori:\n"+r.map(o=>"• "+sn(o.i)+": "+(o.x<.005?"—":"+"+f2(o.x)+" s")).join("\n")+"\nParti da "+sn(r[0].i)+": "+adv(n,r[0].i).join("; ")+"."}
function whyLap(n){if(n===R)return "Il giro "+n+" è il tuo migliore ("+f2(laps[n].T)+" s): non c’è una perdita da spiegare.";
const x=D.segs.map((g,i)=>laps[n].seg[i][0]-laps[R].seg[i][0]),big=x.filter(v=>v>.1).length,k=x.indexOf(Math.max(...x));focus=k;
return "Il giro "+n+" è "+sg(x.reduce((a,b)=>a+b,0))+" dal migliore.\n"+(big>=Math.ceil(x.length*.75)?"La perdita è distribuita su "+big+" settori su "+x.length+": di solito indica traffico, un errore a inizio giro o un calo generale (gomme, motore), più che un punto preciso.":"La perdita è concentrata in "+sn(k)+" ("+sg(x[k])+"): "+adv(n,k).join("; ")+".")+"\nDettaglio: "+x.map((v,i)=>sn(i)+" "+sg(v)).join(" · ")}
function compareLaps(a,b){const x=D.segs.map((g,i)=>laps[a].seg[i][0]-laps[b].seg[i][0]);
return "Giro "+a+" ("+f2(laps[a].T)+" s) contro giro "+b+" ("+f2(laps[b].T)+" s): "+sg(laps[a].T-laps[b].T)+".\n"+x.map((v,i)=>"• "+sn(i)+": "+sg(v)+", velocità minima "+f1(laps[a].seg[i][1])+" contro "+f1(laps[b].seg[i][1])+" km/h").join("\n")}
function consist(){const st=secStats(),gl=good(),w=[...st].sort((a,b)=>b.sd-a.sd)[0];
return "Costanza: dev. standard dei giri buoni "+f2(std(gl.map(n=>laps[n].T)))+" s ("+gl.length+" giri entro il 5% dal migliore).\n"+st.map(o=>"• "+sn(o.i)+": variazione "+f2(o.sd)+" s, in media "+f2(o.avg)+" s sopra il tuo miglior tempo").join("\n")+"\nIl settore meno ripetibile è "+sn(w.i)+": lì c’è margine già solo ripetendo il tuo meglio."}
function trend(){const b=laps[R].T,after=ids.slice(ids.indexOf(R)+1);let o="Tempi: "+ids.map(n=>n+" → "+f2(laps[n].T)).join(" · ")+".\nDal giro "+ids[0]+" al migliore ("+R+") guadagni "+f2(laps[ids[0]].T-b)+" s.";
if(after.length){const a=after.map(n=>laps[n].T-b);o+=" Dopo il migliore i giri sono tra "+sg(Math.min(...a))+" e "+sg(Math.max(...a))+": "+(a[a.length-1]>.5?"l’ultimo è molto più lento, controlla traffico, gomme o stanchezza.":"il passo resta vicino al tuo meglio.")}return o}
function idealTxt(){return "Giro ideale "+f2(ideal)+" s, cioè "+f2(laps[R].T-ideal)+" s sotto il tuo migliore ("+f2(laps[R].T)+" s).\n"+D.segs.map((g,i)=>"• "+sn(i)+": "+f2(best[i])+" s (giro "+bestLapOf(i)+")").join("\n")+"\nSe i migliori settori vengono da giri diversi, il margine è alla portata ma serve ripetibilità."}
function plan(){const st=secStats(),a=[...st].sort((x,y)=>y.avg-x.avg)[0],v=[...st].sort((x,y)=>y.sd-x.sd)[0],n=sel!==R?sel:(good().filter(k=>k!==R).pop()||R);focus=a.i;
return "Per il prossimo turno:\n1. "+sn(a.i)+": è dove in media perdi di più dal tuo meglio ("+f2(a.avg)+" s). "+adv(n,a.i)[0]+".\n2. "+sn(v.i)+": è il meno ripetibile (variazione "+f2(v.sd)+" s): ripeti la stessa linea e gli stessi punti di staccata per fissarla.\n3. Unire i tuoi migliori settori vale "+f2(laps[R].T-ideal)+" s: l’obiettivo realistico è il giro ideale."}
function vmaxTxt(n){const f=k=>{const v=laps[k].v;return Math.max(...v)+" km/h a circa "+v.indexOf(Math.max(...v))*4+" m"};return "Velocità massima, giro "+n+": "+f(n)+(n!==R?" (giro "+R+": "+f(R)+")":"")+"."}
function metric(n,w){const cfg={brake:["Inizio frenata e velocità di ingresso rispetto al giro "+R,(a,b)=>(a[3]-b[3]>0?"+":"−")+Math.abs(Math.round(a[3]-b[3]))+" m"+" · ingresso "+f1(a[2])+" ("+f1(b[2])+") km/h"],exit:["Velocità di uscita rispetto al giro "+R,(a,b)=>f1(a[4])+" km/h ("+f1(b[4])+", "+(a[4]-b[4]>=0?"+":"−")+f1(Math.abs(a[4]-b[4]))+")"],mid:["Velocità minima a centro curva rispetto al giro "+R,(a,b)=>f1(a[1])+" km/h ("+f1(b[1])+", "+(a[1]-b[1]>=0?"+":"−")+f1(Math.abs(a[1]-b[1]))+")"]}[w];
return cfg[0]+", giro "+n+":\n"+D.segs.map((g,i)=>"• "+sn(i)+": "+cfg[1](laps[n].seg[i],laps[R].seg[i])).join("\n")+"\nChiedimi un settore per il dettaglio, per esempio “settore "+(focus>=0?focus+1:1)+"”."}
const HELP="Posso analizzare il giro selezionato (o un giro che nomini). Prova: “Dove perdo di più?”, “Come miglioro il settore 2?”, “Perché il giro 15 è lento?”, “Confronta giro 14 e giro 11”, “Frenata”, “Uscita”, “Sono costante?”, “Giro ideale”, “Cosa provo al prossimo turno?”, “Velocità massima”.";
function local(q){if(!D)return "Prima carica lo zip di una sessione.";const s=nz(q);
const lm=[...s.matchAll(/giro\s*(\d+)|\bg(\d+)\b/g)].map(m=>+(m[1]||m[2])).filter(k=>laps[k]),sm=s.match(/\b(?:settore|curva|sett|s|c)\s*(\d{1,2})\b/),om=s.match(/\b(primo|prima|secondo|seconda|terzo|terza|quarto|quarta|quinto|quinta|sesto|sesta)\s+(?:settore|curva)/);
let si=-1;if(sm&&D.segs[sm[1]-1])si=sm[1]-1;else if(om&&D.segs[ORD[om[1]]-1])si=ORD[om[1]]-1;else if(/ultim[oa]\s+(?:settore|curva)/.test(s))si=D.segs.length-1;
let pre="";if(lm.length===1&&lm[0]!==sel){sel=lm[0];draw();pre="(Passo al giro "+sel+".)\n"}const n=sel,k=si>=0?si:(/^(e|ed|anche)\s|\bquel|\bli\b|\bstess/.test(s)&&focus>=0?focus:-1);if(si>=0)focus=si;
if(/\b(aiuto|ciao|salve|cosa sai|cosa puoi|come funzion)/.test(s))return HELP;
if(/(marcia|marce|rapport|rpm|giri motore|cambio)/.test(s))return "Non analizzo marce o RPM: nei dati il rapporto giri/velocità varia in modo continuo e non permette di riconoscere in modo affidabile la marcia inserita. Mi concentro su velocità, punti di stacco e tempi per settore.";
if(lm.length>=2)return compareLaps(lm[0],lm[1]);
if(/(ideal|teoric|potenzial|margine|migliori settor)/.test(s))return idealTxt();
if(/(costan|regolar|ripetib|variabil|stabil)/.test(s))return consist();
if(/(tempi|elenco|classifica|lista|trend|passo|degrad|gomm|stint|andamento)/.test(s))return trend();
if(/(prossim|consigli|cosa provo|cosa devo|piano|esercizi|strategia)/.test(s))return plan();
if(/(lent|peggio|piu alto|come mai|perche.*(giro|tempo))/.test(s)&&!/dove/.test(s))return pre+whyLap(n);
if(/(velocita massima|vmax|rettilineo|punta)/.test(s))return pre+vmaxTxt(n);
const w=/(frenat|stacc)/.test(s)?"brake":/(uscit|accelera|trazione|\bgas\b)/.test(s)?"exit":/(centro curva|percorrenza|apice|velocita minima|\bminima)/.test(s)?"mid":"";
if(w&&k>=0)return pre+secTxt(n,k);if(w)return pre+metric(n,w);
if(k>=0&&si>=0)return pre+secTxt(n,si);
return pre+overview(n)+(/(dove|perd|miglior|priorit|punt)/.test(s)?"":"\n"+HELP)}
function sugs(){const st=secStats().sort((a,b)=>b.avg-a.avg),sl=ids.reduce((a,b)=>laps[b].T>laps[a].T?b:a),q=["Dove perdo di più?","Come miglioro il settore "+(st[0].i+1)+"?",sl!==R?"Perché il giro "+sl+" è lento?":"Come sono i miei tempi?","Cosa provo al prossimo turno?","Sono costante?"];
$("#sug").innerHTML=q.map(t=>`<button class="chip" type="button">${t}</button>`).join("");document.querySelectorAll("#sug .chip").forEach(b=>b.onclick=()=>ask(b.textContent))}

/* ---- traiettoria per curva (indicazioni generali + dati) ---- */
const ARR=d=>d>0?"↰":"↱",DIRN=d=>d>0?"sinistra":"destra",LNOTE="Indicazione generale di tecnica di guida: non vedo larghezza e grip della pista, quindi è un punto di partenza da verificare in pista.";
function lineInfo(i,n){const c=D.cor[i],q=D.cor.length,nx=D.cor[(i+1)%q],cls=c.ang>=110?"tornantino":c.ang>=60?"curva media":"curva veloce",bst=c.gp>=60,afs=c.gn>=60&&c.dvn>=15,acl=c.gn<60,l=laps[n],r=laps[R];
const t=ARR(c.dir)+" "+sn(i)+" · curva a "+DIRN(c.dir)+" · circa "+c.ang+"° · raggio ~"+(c.rad>=999?"ampio":c.rad+" m")+" · "+cls;
const after=acl?"un’altra curva a "+c.gn+" m ("+(nx.dir===c.dir?"stessa direzione":"direzione opposta")+")":afs?"un rettilineo di circa "+c.gn+" m (+"+c.dvn+" km/h)":"un tratto veloce di "+c.gn+" m";
const tip=[bst?(cls==="curva veloce"?"mantieni la velocità: scegli la traiettoria più dritta e frena poco":"frena in rettilineo a ruote dritte partendo larga, poi rilascia il freno progressivamente mentre inserisci"):"dipende dall’uscita della curva precedente (a "+c.gp+" m): non forzare e tieni la linea pulita",
afs?(cls==="tornantino"?"tardivo, circa a due terzi della curva":cls==="curva media"?"medio-tardivo":"geometrico, a circa metà curva"):acl?"tardivo e poco insistito: la curva dopo è vicina e serve una buona uscita":"medio",
afs?"larga, gas pieno appena la direzione lo permette: è dove guadagni di più":acl?"verso l’esterno quel che basta per impostare la curva successiva":"pulita, senza allargare troppo"];
const d=[];
if(n===R)d.push("stai guardando il giro migliore: seleziona un altro giro per confrontare la linea");
else{d.push("tempo del settore "+sg(l.seg[i][0]-r.seg[i][0])+" dal giro "+R);
if(l.am&&r.am){const da=l.am[i]-r.am[i];d.push(Math.abs(da)>=3?"il punto più lento è "+Math.round(Math.abs(da))+" m "+(da>0?"dopo":"prima")+" di quello del giro "+R+(da<0&&(afs||acl)?": apice più anticipato del tuo migliore, prova a ritardarlo":""):"il punto più lento coincide con quello del giro "+R)}
if(l.of&&r.of){const df=[];["ingresso","apice","uscita"].forEach((nm,k)=>{const x=c.dir*(l.of[i][k]-r.of[i][k]);if(Math.abs(x)>=1)df.push(nm+" "+f1(Math.abs(x))+" m più "+(x>0?"dentro":"fuori")+" del giro "+R)});d.push(df.length?"linea: "+df.join(", ")+" (stima GPS)":"linea: differenze sotto 1 m, non distinguibili dal rumore del GPS")}}
return{t,after,tip,d,v:"Prova una variazione alla volta (per esempio l’apice 2 m più tardi) e guarda il tempo di "+sn(i)+" e la velocità di uscita ("+f1(l.seg[i][4])+" km/h nel giro "+n+")."}}
function lines(){const el=$("#ln");if(!D.cor){el.innerHTML="";return}
el.innerHTML=D.cor.map((c,i)=>{const o=lineInfo(i,sel);return`<div class="cor ${i===hi?"on":""}" data-s="${i}"><b class="num">${o.t}</b><div class="note">Dopo: ${o.after}</div><div style="margin-top:4px">Ingresso: ${o.tip[0]}.<br>Apice: ${o.tip[1]}.<br>Uscita: ${o.tip[2]}.</div><div class="note" style="margin-top:6px">${o.d.join(" · ")}</div><div class="note"><i>${o.v}</i></div></div>`}).join("");
el.querySelectorAll(".cor").forEach(e=>e.onclick=()=>{hi=hi==+e.dataset.s?-1:+e.dataset.s;draw()})}
function lineChat(n,k){if(!D.cor)return "Per la traiettoria servono i dati GPS di una sessione caricata.";
const one=i=>{const o=lineInfo(i,n);focus=i;return o.t+"\nDopo: "+o.after+"\n• Ingresso: "+o.tip[0]+"\n• Apice: "+o.tip[1]+"\n• Uscita: "+o.tip[2]+(o.d.length?"\n"+o.d.map(x=>"→ "+x).join("\n"):"")+"\n"+o.v};
if(k>=0)return one(k)+"\n"+LNOTE;
return "Linee in sintesi (indicazione generale):\n"+D.cor.map((c,i)=>{const o=lineInfo(i,n);return "• "+o.t.split(" · ").slice(0,3).join(" · ")+": apice "+o.tip[1]}).join("\n")+"\nChiedimi una curva per il dettaglio, per esempio “traiettoria curva 2”.\n"+LNOTE}

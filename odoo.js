/* Order lines -> one Odoo order. Reads CSV or XLSX in the browser, nothing is sent. */
const X={
/* csv */
delim(t){const h=t.split(/\r?\n/).slice(0,5).join('\n');let b=',',m=-1;for(const d of[',',';','\t','|']){let n=0,q=0;for(const c of h){if(c==='"')q=!q;else if(c===d&&!q)n++}if(n>m){m=n;b=d}}return b},
csv(t){const d=X.delim(t),R=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const k=t[i];if(q){if(k==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=k}else if(k==='"'&&!c)q=true;else if(k===d){r.push(c);c=''}else if(k==='\n'||k==='\r'){if(k==='\r'&&t[i+1]==='\n')i++;r.push(c);c='';R.push(r);r=[]}else c+=k}if(c||r.length){r.push(c);R.push(r)}return R},
text(u){if(u[0]===0xff&&u[1]===0xfe)return new TextDecoder('utf-16le').decode(u);if(u[0]===0xfe&&u[1]===0xff)return new TextDecoder('utf-16be').decode(u);try{return new TextDecoder('utf-8',{fatal:true}).decode(u)}catch(e){}
  if(document.documentElement.lang.startsWith('zh'))try{return new TextDecoder('big5',{fatal:true}).decode(u)}catch(e){}return new TextDecoder('windows-1252').decode(u)},
/* xlsx: the first sheet that looks like order lines, or the first one with a table */
async xlsx(ab){const v=new DataView(ab),u=new Uint8Array(ab);let e=ab.byteLength-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw Error('zip');const n=v.getUint16(e+10,true);let p=v.getUint32(e+16,true);const Z={};
  for(let i=0;i<n;i++){const m=v.getUint16(p+10,true),s=v.getUint32(p+20,true),a=v.getUint16(p+28,true),b=v.getUint16(p+30,true),c=v.getUint16(p+32,true),o=v.getUint32(p+42,true);Z[new TextDecoder().decode(u.subarray(p+46,p+46+a))]={m,s,o};p+=46+a+b+c}
  const get=async k=>{const z=Z[k];if(!z)return null;const s=z.o+30+v.getUint16(z.o+26,true)+v.getUint16(z.o+28,true),d=u.subarray(s,s+z.s);const t=z.m?await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():new TextDecoder().decode(d);return new DOMParser().parseFromString(t,'application/xml')};
  const all=(x,t)=>[...x.getElementsByTagNameNS('*',t)],wb=await get('xl/workbook.xml'),rl=await get('xl/_rels/workbook.xml.rels');if(!wb)throw Error('zip');const ss=await get('xl/sharedStrings.xml'),tx=s=>all(s,'t').filter(t=>t.parentNode.localName!=='rPh').map(t=>t.textContent).join(''),SS=ss?all(ss,'si').map(tx):[];let first=null;
  for(const q of all(wb,'sheet').slice(0,30)){const id=q.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id'),rr=all(rl,'Relationship').find(r=>r.getAttribute('Id')===id);if(!rr)continue;const tg=rr.getAttribute('Target'),sh=await get(tg[0]==='/'?tg.slice(1):'xl/'+tg);if(!sh)continue;
  const A=all(sh,'row').map(r=>{const o=[];let k=-1;for(const c of all(r,'c')){const a=(c.getAttribute('r')||'').match(/^[A-Z]+/);k=a?[...a[0]].reduce((s,x)=>s*26+x.charCodeAt(0)-64,0)-1:k+1;const t=c.getAttribute('t'),w=all(c,'v')[0];o[k]=t==='inlineStr'?tx(c):!w?'':t==='s'?SS[+w.textContent]:t==='b'?(w.textContent==='1'?'TRUE':'FALSE'):w.textContent}return Array.from(o,x=>x??'')});const z=X.head(A);if(z&&z.ok)return A;if(!first&&z)first=A}return first||[]},
/* many old web systems save an HTML table, or Excel 2003 XML, and call it .xls */
html(t){const d=new DOMParser().parseFromString(t,/^\s*<\?xml/.test(t)&&/spreadsheet/i.test(t)?'application/xml':'text/html'),ns=(e,n)=>[...e.getElementsByTagNameNS('*',n)];let best=[];
  const S=ns(d,'Worksheet');for(const w of S.length?S:[...d.querySelectorAll('table')]){const A=S.length?ns(w,'Row').map(r=>{const o=[];let k=-1;for(const c of ns(r,'Cell')){const i=[...c.attributes].find(a=>a.localName==='Index');k=i?+i.value-1:k+1;o[k]=ns(c,'Data').map(x=>x.textContent).join('')}return Array.from(o,x=>x??'')}):[...w.rows].map(r=>[...r.cells].flatMap(c=>[c.textContent.replace(/\s+/g,' ').trim(),...Array(Math.min(50,c.colSpan||1)-1).fill('')]));const z=X.head(A);if(z&&z.ok)return A;if(z&&A.length>best.length)best=A}return best},
/* which column is which */
F:['order','customer','date','product','qty','price','disc'],
P:{order:[/^(sales |sale |purchase )?(order|so|quotation|invoice)( (no|nr|num|number|id|ref|reference|name|code))?$/,/order (no|nr|num|number|id|ref|reference|code)\b(?!.*(line|product|item))/,/^(id|no|number|ref|reference|doc no|document no)$/,/訂單(編號|號碼|單號)?$|^單號$|銷貨單號/],
 customer:[/(customer|client|partner|buyer) name/,/^(company|company name)$/,/customer|client|partner|buyer|sold to|\bcust\b/,/客戶名稱|公司名稱/,/客戶|公司/],
 date:[/order date|date order|quotation date/,/^date$|日期/,/\bdate\b(?!.*(ship|due|requir|deliver))/],
 product:[/(product|item|article|material) (name|description)/,/^(order lines? )?(product|item|article|sku|part|part no|description)$/,/product|item|sku|article|part no/,/品名|產品名稱|商品名稱/,/產品|商品|料號|貨號/],
 qty:[/qty|quantity/,/^(units|pcs|pieces)$/,/數量/],price:[/unit price|price unit|price each/,/price|\brate\b/,/單價|價格/],disc:[/disc/,/折扣|折數|折讓/]},
norm:h=>String(h).replace(/([a-z])([A-Z])/g,'$1 $2').toLowerCase().replace(/[_\/.\-#:()%]+/g,' ').replace(/\s+/g,' ').trim(),
guess(H){const N=H.map(X.norm),used=new Set,M={};for(const f of['order','qty','price','disc','product','customer','date']){M[f]=-1;for(const p of X.P[f]){const i=N.findIndex((h,k)=>!used.has(k)&&h&&p.test(h));if(i>=0){M[f]=i;used.add(i);break}}}return M},
/* a printed report is not a table: titles stand above the headings, headings come again, totals sit between the rows */
head(A){let b=-1,s=0,ok=false;A.slice(0,60).forEach((r,i)=>{if(r.filter(c=>String(c).trim()).length<3)return;const M=X.guess(r),two=M.order>=0&&M.product>=0,n=two?X.F.filter(f=>M[f]>=0).length:0;if(b<0||n>s){b=i;s=n;ok=two}});if(b<0)return null;return{H:A[b].map(x=>String(x).trim()),R:A.slice(b+1).filter(r=>r.some(c=>String(c).trim())),ok}},
tot:(s,any)=>/^\W*((grand|sub|page|report|order|overall)[\s\-]*)?(totals?|sum)\s*[:：=]?\s*$|^\W*(grand|sub)[\s\-]*totals?\b|^\s*(合計|小計|總計|共計|总计|合计|小计)/i.test(s)||!!any&&/\stotals?\s*[:：]?$/i.test(s),
key:k=>k.normalize('NFKC').replace(/\s+/g,' ').trim().toUpperCase().replace(/^(\d+)\.0+$/,'$1').replace(/^0+(?=\d+$)/,''),
nm:s=>String(s).normalize('NFKC').toLowerCase().replace(/[.,'’"\s]+/g,''),
SUF:/(incorporated|inc|limited|ltd|llc|corporation|corp|company|co|gmbh|ag|bv|srl|plc|pty|股份有限公司|有限公司)$/,
/* names written more than one way. co: a company, so "Acme" and "Acme Inc." may be one, "Acme Inc." and "Acme Ltd" are not */
ways(V,co){const G=new Map;for(const v of V){if(!v)continue;const n=co?X.nm(v):v.normalize('NFKC').toLowerCase().replace(/\s+/g,''),m=co&&n.match(X.SUF),b=m&&m.index>1?n.slice(0,m.index):n,z=m&&m.index>1?({incorporated:'inc',limited:'ltd',corporation:'corp',company:'co'})[m[1]]||m[1]:'';let g=G.get(b);if(!g)G.set(b,g={w:new Map,z:new Set});g.w.set(v,(g.w.get(v)||0)+1);if(z)g.z.add(z)}
  return[...G.values()].filter(g=>g.w.size>1&&g.z.size<2).map(g=>[...g.w].sort((a,b)=>b[1]-a[1]).map(x=>x[0]))},
ERR:/^#(N\/A|REF!|VALUE!|NAME\?|DIV\/0!|NUM!|NULL!|SPILL!|CALC!|#{2,}$)/i,
/* numbers: decide the decimal sign once for the whole column */
comma(V){let c=0;for(const s of V){if(/\.\d+$/.test(s)&&!/,\d+$/.test(s)&&!/\.\d{3}$/.test(s))return false;if(/,\d{1,2}\D*$|,\d{4,}\D*$|^\D*0,\d+\D*$/.test(s))c=1}return !!c},
num(s,co){let t=String(s).trim();if(!t)return null;const neg=/^\(.*\)$/.test(t)||/^\D*-/.test(t);if(/[a-z]{4,}/i.test(t))return NaN;t=t.replace(/[^\d.,eE+]/g,'').replace(/^[.,]+(?=\D|$)/,'');if(/^\d+(\.\d+)?[eE]/.test(t))return Number(s);t=co?t.replace(/\./g,'').replace(',','.'):t.replace(/,/g,'');if(!/^\d*\.?\d*$/.test(t)||!/\d/.test(t))return NaN;return(neg?-1:1)*Number(t)},
/* dates: day first or month first is read from the whole column */
order(V){let d=0,m=0,x=0;for(const s of V){const k=String(s).trim().match(/^(\d{1,2})[\/.\- ](\d{1,2})[\/.\- ](\d{4}|\d{2})\b/);if(!k)continue;x++;if(+k[1]>12)d++;if(+k[2]>12)m++}return{d,m,x,un:x>0&&!d&&!m,mix:d>0&&m>0}},
date(s,df){s=String(s).trim();if(!s)return'';const ok=(y,m,d)=>{const t=new Date(Date.UTC(y,m-1,d));return t.getUTCMonth()===m-1&&t.getUTCDate()===d&&y>1899&&y<2101?t.toISOString().slice(0,10):null};let k;
  /* years of the Republic (Taiwan): 115/09/01, 1150901, 民國115年9月1日 */
  if((k=s.match(/^(?:民國)?\s*(0?\d\d|1[0-3]\d)[\/.\-年]\s*(\d{1,2})[\/.\-月]\s*(\d{1,2})日?$/))&&(k[1].length===3||/[民年]/.test(s))||(k=s.match(/^(0\d\d|1[0-3]\d)(0[1-9]|1[0-2])([0-3]\d)$/)))return ok(+k[1]+1911,+k[2],+k[3]);
  if(k=s.match(/^(\d{4})[\/.\-年]?(\d{1,2})[\/.\-月]?(\d{1,2})(?=\D|$)/)){if(/^\d{8}/.test(s)||/^\d{4}\D/.test(s))return ok(+k[1],+k[2],+k[3])}
  if(/^\d{5}(\.\d+)?$/.test(s)&&+s>20000&&+s<80000)return new Date(Math.round((Math.floor(+s)-25569)*864e5)).toISOString().slice(0,10);
  if(k=s.match(/^(\d{1,2})[\/.\- ](\d{1,2})[\/.\- ](\d{4}|\d{2})(?=\D|$)/)){const y=k[3].length===2?+k[3]+(+k[3]<70?2000:1900):+k[3];return df?ok(y,+k[2],+k[1]):ok(y,+k[1],+k[2])}
  if(k=s.match(/^(?:[A-Za-z]{3,9}\.?,? )?(\d{1,2})[ \-]([A-Za-z]{3,9})\.?,?[ \-](\d{4}|\d{2})\b/)||(k=s.match(/^(?:[A-Za-z]{3,9}, )?([A-Za-z]{3,9})\.? (\d{1,2})(?:st|nd|rd|th)?,? (\d{4})\b/))&&[0,k[2],k[1],k[3]]){const m='janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(String(k[2]).slice(0,3).toLowerCase());if(m>=0&&m%3===0){const y=String(k[3]).length===2?+k[3]+(+k[3]<70?2000:1900):+k[3];return ok(y,m/3+1,+k[1])}}
  return null},
r2:n=>Math.sign(n)*Math.round((Math.abs(n)+1e-9)*100)/100,
slug:s=>[...String(s).trim().toLowerCase()].map(c=>/[a-z0-9]/.test(c)?c:/[\s_\-\/.#]/.test(c)?'_':'u'+c.codePointAt(0).toString(16)).join(''),
/* what a discount cell means: 0.1 off, 10 % off, "pay 0.9" (Taiwan: 9折), or money off the line. The line amount in the file decides; the heading only when there is none */
disc(H,R,M,C,cq,cp,cd){const D=C.disc.map(s=>({v:X.num(s,cd),p:/%/.test(s),z:/折/.test(s)})),N=D.filter(d=>d.v&&!d.z).map(d=>Math.abs(d.v)).sort((a,b)=>a-b),mid=N[N.length>>1]||0,sm=N.length>0&&N.at(-1)<=1&&!D.some(d=>d.v&&d.p),hd=String(H[M.disc]||''),zh=/折/.test(hd)||D.some(d=>d.z);
  let k=sm?100:N.length&&N[0]>=6&&N[0]<10&&N.at(-1)<=10&&!D.some(d=>d.p)?10:1;const pay=d=>d.z?d.v<=10?d.v*10:d.v:d.v*k,off={frac:(d,b)=>b*(1-d.v),pct:(d,b)=>b*(1-d.v/100),p100:(d,b)=>b*d.v,p10:(d,b)=>b*d.v/10,p1:(d,b)=>b*d.v/100,money:(d,b)=>b-d.v};
  let md=D.some(d=>d.v&&d.z)?'pay':/amount|\bamt\b|value|[$€£]|金額|折讓/i.test(hd)&&!sm?'money':/折/.test(hd)&&(sm?mid>=.5:k===10||mid>=50)?'pay':sm?'frac':'pct';
  const ai=H.findIndex((h,i)=>!X.F.some(f=>M[f]===i)&&/amount|line total|extended|^total$|^sub ?total$|金額|小計/.test(X.norm(h))&&!/disc|tax|vat|稅|折/.test(X.norm(h)));
  if(ai>=0&&C.qty&&C.price&&!D.some(d=>d.z)){const A=R.map(r=>String(r[ai]??'')),ca=X.comma(A),hit={frac:0,pct:0,p100:0,p10:0,p1:0,money:0},now=md==='pay'?'p'+k:md;let n=0;D.forEach((d,i)=>{if(!d.v)return;const a=X.num(A[i],ca),b=X.num(C.qty[i],cq)*X.num(C.price[i],cp);if(!b||a===null||Number.isNaN(a))return;n++;for(const m in off)if(Math.abs(off[m](d,b)-a)<=Math.min(.51,Math.max(Math.abs(a),.01)*.5))hit[m]++});const t=Object.keys(hit).reduce((x,y)=>hit[y]>hit[x]||hit[y]===hit[x]&&y===now?y:x);if(n&&hit[t]>=Math.max(1,.6*n)){if(t[0]==='p'&&t!=='pct'){md='pay';k=+t.slice(1)}else md=t}}
  return{D,md,sm,zh,pay}},
/* rows -> orders */
build(H,R,M,o={}){const n0=R.length,mf=X.F.filter(f=>M[f]>=0),ce=(r,f)=>M[f]>=0?String(r[M[f]]??'').trim():'',hn=H.map(X.norm),W={num:0,date:0,cust:[],dates:[],blank:0,nohead:0,neg:0,head:0,tot:0,dup:0,err:0,nop:0,same:[],sci:[],ways:[],can:[]};
  const si=H.findIndex((h,i)=>!mf.some(f=>M[f]===i)&&/status|\bstate\b|狀態|状态/.test(hn[i])),/* same rule as agent-line/tools/common/gone.js (28 Dec): 'cancelled by buyer' is cancelled; 'cancellation requested' and 'not cancelled' are not */isGone=v=>{const s=String(v??'').trim();
 if(/(^|[^a-z])(not|never|no|request(ed|s)?|pending|awaiting|await|fail(ed|ure|s)?|reject(ed|s)?|denied|declined|partial(ly)?|partly|un-?(void|cancell?ed)|reinstated|reopened)(?![a-z])[^,;(]*(cancel|void|delet|withdraw)|(cancel|void|delet|withdraw)[a-z]*[ _-]*(request|pending|fail|reject|denied|declined|awaiting|in progress|reversed|undone)/i.test(s))return false;
 if(/(未|無|沒有?|不|非|待|申請|要求|請求|部分|部份|撤回|拒絕|駁回|恢復|解除)(已|被)?(取消|作廢|註銷|撤銷|刪除)|(取消|作廢|註銷|撤銷|刪除)(申請|要求|請求|處理|審核|確認|簽核|作業)*(中|失敗|被拒|被退|駁回|不通過|待審|申請|要求|請求)/.test(s))return false;
 return/(^|[^a-z])(cancell?ed|voided|void|deleted|withdrawn)(?![a-z])|^cancel$/i.test(s)||/(^|[已經\s（(_-]|買家|賣家|客戶|客人|系統|自動|人工|付款|逾期|主動|訂單|發票|單據|失敗)(取消|作廢|註銷|撤銷|刪除)|不成立/.test(s)},gone=r=>si>=0&&isGone(String(r[si]??'').replace(/[废注销订单删买卖请户统审败驳]/g,c=>({废:'廢',注:'註',销:'銷',订:'訂',单:'單',删:'刪',买:'買',卖:'賣',请:'請',户:'戶',统:'統',审:'審',败:'敗',驳:'駁'})[c]));
  R=R.filter(r=>{if(mf.filter(f=>{const v=X.norm(ce(r,f));return v&&v===hn[M[f]]}).length>=Math.min(3,mf.length)){W.head++;return false}
    const k=ce(r,'order'),p=ce(r,'product'),q=ce(r,'qty');if(X.tot(k,1)||X.tot(p)||!p&&(r.some(c=>X.tot(String(c).trim(),1))||!k&&q&&!r.some(c=>/\p{L}/u.test(c)))){W.tot++;return false}
    if(!p&&!q){W.blank++;return false}for(const f of mf)if(X.ERR.test(ce(r,f)))W.err++;if(gone(r)&&k&&!W.can.includes(k))W.can.push(k);return!(o.can&&gone(r))});
  const col=f=>M[f]>=0?R.map(r=>String(r[M[f]]??'')):null,C={};for(const f of X.F)C[f]=col(f);const S=new Map,all=[];
  const cq=C.qty&&X.comma(C.qty),cp=C.price&&X.comma(C.price),cd=C.disc&&X.comma(C.disc),DO=C.date?X.order(C.date):{},df=o.df??(DO.d>0&&DO.d>=DO.m);
  const DD=C.disc?X.disc(H,R,M,C,cq,cp,cd):null,dv=DD?DD.D:[],nz=dv.filter(d=>d.v);let md=DD?DD.md:'pct';if(o.pay)md='pay';else if(o.money&&DD)md='money';else if(o.pay===false&&md==='pay'||o.money===false&&md==='money')md=DD.sm?'frac':'pct';if(o.frac!==undefined&&(md==='frac'||md==='pct'))md=o.frac?'frac':'pct';const frac=md==='frac',r4=v=>Math.round(v*1e4+1e-7)/1e4;let ex=null,ch=0,last=null,tot=0;
  R.forEach((r,i)=>{const pr=C.product?C.product[i].trim():'',k=C.order[i].trim().replace(/\s+/g,' ');if(!k&&!last){W.nohead++;return}
    const cu=C.customer?C.customer[i].trim().replace(/\s+/g,' '):'',ds=C.date?C.date[i]:'';let d=X.date(ds,df);if(d===null){if(!X.ERR.test(ds.trim()))W.date++;d=ds.trim()}
    /* one number can stand for two orders: numbers start again each year, or two companies share a file. It is another order when customer and date both differ, or when it comes back much later */
    let O=last;if(k){const key=X.key(k),L=S.get(key)||[],sc=q=>!cu||!q.c||X.nm(cu)===X.nm(q.c),sd=q=>!d||!q.d||d===q.d,fit=q=>{if(!sc(q)&&(!sd(q)||!q.f.has(k)))return false;if(sd(q))return true;const g=Math.abs(Date.parse(d)-Date.parse(q.d))/864e5;return!(g>60&&(q!==last||d.slice(0,4)!==q.d.slice(0,4)))};
      O=L.find(q=>sc(q)&&sd(q))||(L.includes(last)&&fit(last)?last:L.find(fit));
      if(!O){if(L.some(q=>q.f.has(k))&&!W.same.includes(k))W.same.push(k);O={k,c:cu,d,l:[],f:new Map,run:0,seen:new Map};L.push(O);S.set(key,L);all.push(O)}
      else{if(cu&&O.c&&!sc(O)&&!W.cust.includes(O.k))W.cust.push(O.k);if(d&&O.d&&d!==O.d&&!W.dates.includes(O.k))W.dates.push(O.k);O.c=O.c||cu;O.d=O.d||d}
      O.f.set(k,(O.f.get(k)||0)+1);if(/^\d(\.\d+)?E\+?\d+$/i.test(k)&&!W.sci.includes(k))W.sci.push(k)}
    /* the same block pasted or exported again: an equal row that comes back after other orders */
    if(O!==last){O.run++;O.now=new Map}last=O;const rk=r.map(c=>String(c).trim()).join('\u0001'),was=O.seen.get(rk)||0,now=(O.now.get(rk)||0)+1;O.now.set(rk,now);if(now<=was){W.dup++;if(!o.dup)return}else O.seen.set(rk,now);
    const val=(f,co)=>{if(!C[f])return'';const s=C[f][i];const n=X.num(s,co);if(n===null)return'';if(Number.isNaN(n)){if(!X.ERR.test(s.trim()))W.num++;return s.trim()}return n};const q=val('qty',cq),p=val('price',cp);let x='';if(C.disc){const z=dv[i];if(z.v===null)x=0;else if(Number.isNaN(z.v)){W.num++;x=C.disc[i].trim()}else if(frac&&!z.p&&z.v){x=Math.round(z.v*1e6)/1e4;ch++}else if(md==='pay'&&z.v){x=r4(100-DD.pay(z));ch++;if(x&&!ex)ex=[C.disc[i].trim(),x]}else if(md==='money'&&z.v){x=typeof q==='number'&&typeof p==='number'&&q*p?r4(z.v/(q*p)*100):0;ch++}else x=z.v}
    if(!pr)W.nop++;if(typeof q==='number'&&q<0)W.neg++;O.l.push({p:pr.replace(/\s+/g,' '),q,u:p,x});if(typeof q==='number'&&typeof p==='number')tot+=X.r2(q*p*(1-(typeof x==='number'?x:0)/100))});
  /* one order written two ways (so-7 and SO-7, 0012 and 12, 1001.0 and 1001): the form used most, then capitals, then the longer one without .0 */
  W.join=0;const up=t=>(t.match(/[A-Z]/g)||[]).length;for(const O of all)if(O.f.size>1){W.join++;O.k=[...O.f].sort((a,b)=>/\.0+$/.test(a[0])-/\.0+$/.test(b[0])||b[1]-a[1]||up(b[0])-up(a[0])||b[0].length-a[0].length)[0][0]}
  W.ways=[...X.ways(all.map(O=>O.c),1),...X.ways(all.flatMap(O=>O.l.map(l=>l.p)))];if(o.one&&W.ways.length){const to=new Map;for(const g of W.ways)for(const w of g.slice(1))to.set(w,g[0]);for(const O of all){O.c=to.get(O.c)||O.c;for(const l of O.l)l.p=to.get(l.p)||l.p}}
  const ids=new Map;for(const O of all){let s=X.slug(O.k),n=1,t=s;while(ids.has(t))t=s+'_'+ ++n;ids.set(t,1);O.id=t}
  /* Odoo keeps 2 decimals unless told otherwise, and says nothing: 0.0125 becomes 0.01 (seen in a real Odoo 18 and 19, 2026-12-28) */
  W.dp=[['price','u'],['qty','q'],['disc','x']].map(([f,k])=>{let d=2,v=0;for(const O of all)for(const l of O.l){const y=l[k];if(typeof y!=='number')continue;const m=(y.toFixed(6).replace(/0+$/,'').split('.')[1]||'').length;if(m>d){d=m;v=y}}return{f,d,v:+v.toFixed(6),r:Math.sign(v)*Math.round(Math.abs(v)*100+1e-7)/100}}).filter(z=>z.d>2);
  /* one order without a date or a customer, and Odoo takes none of the file (seen in a real Odoo) */
  W.nod=C.date?all.filter(O=>!O.d).map(O=>O.k):[];W.noc=C.customer?all.filter(O=>!O.c).map(O=>O.k):[];
  const used=new Set(X.F.map(f=>M[f]).filter(i=>i>=0));return{O:all,W,tot:X.r2(tot),ch,frac,pay:md==='pay',money:md==='money',ex,zd:!!DD&&DD.zh,mo:!!DD&&DD.md==='money',nz:nz.length,DO,df,one:!!o.one,can:!!o.can,dup:!!o.dup,rows:n0,left:H.filter((h,i)=>!used.has(i)&&String(h).trim()&&R.some(r=>String(r[i]??'').trim())),has:C}},
/* what to tell the person, most serious first: [kind, words, switch, button] */
notes(B,T,MAX,n){const W=B.W,li=[];
  const w=(c,t,k,b)=>{if(c)li.push(['w',t(c),k,b])};w(W.sci.length&&W.sci,T.sci);w(W.err,T.err);w(W.nod.length&&W.nod,T.nod);w(W.noc.length&&W.noc,T.noc);w(W.nohead,T.wh);w(W.same.length&&W.same,T.sm);w(W.cust.length&&W.cust,T.wc);w(W.dates.length&&W.dates,T.wd);w(W.dp.length&&W.dp,T.dp);w(W.nop,T.nop);if(W.can.length)li.push([B.can?'t':'w',(B.can?T.cout:T.can)(W.can),'can',B.can?T.cput:T.cbtn]);
  if(W.ways.length)li.push([B.one?'t':'w',(B.one?T.wone:T.ways)(W.ways),'one',B.one?T.keep:T.wbtn]);w(W.date,T.wdt);if(B.DO.mix)li.push(['w',T.mix]);w(W.num,T.wn);if(W.dup)li.push(['t',(B.dup?T.dkeep:T.dup)(W.dup),'dup',B.dup?T.donce:T.dbtn]);
  if(B.DO.un)li.push(['t',B.df?T.dmy:T.mdy,'df',B.df?T.tom:T.tod]);if(B.nz&&B.pay){if(B.ex)li.push(['t',T.pay(...B.ex),'pay',T.nopay])}else if(B.nz&&B.money)li.push(['t',T.mon(B.ch),'money',T.nomon]);else if(B.nz&&B.mo)li.push(['t',T.pc,'money',T.yesm]);else if(B.nz){li.push(B.frac?['t',T.fr(B.ch),'frac',T.keep]:['t',T.pc,'frac',T.mul]);if(B.zd)li.push(['t',T.askp,'pay',T.yesp])}
  if(W.tot||W.head)li.push(['l',T.sk(W.tot,W.head)]);if(W.join)li.push(['l',T.join(W.join)]);if(W.neg)li.push(['l',T.neg(W.neg)]);if(B.left.length)li.push(['l',T.left(B.left)]);if(W.blank)li.push(['l',T.bl(W.blank)]);if(n>MAX)li.push(['l',T.big(X.parts(X.out(B).rows,MAX).length)]);if(li.length<3)li.push(['l',T.first]);
  return li},
/* the shape Odoo wants: order fields only on the first line of each order */
out(B){const c=B.has,HD=['id','name'];if(c.customer)HD.push('partner_id');if(c.date)HD.push('date_order');HD.push('order_line/id','order_line/product_id');if(c.qty)HD.push('order_line/product_uom_qty');if(c.price)HD.push('order_line/price_unit');if(c.disc)HD.push('order_line/discount');
  const rows=[];for(const O of B.O)O.l.forEach((l,j)=>{const r=j?['','']:['order_'+O.id,O.k];if(c.customer)r.push(j?'':O.c);if(c.date)r.push(j?'':/^\d{4}-\d\d-\d\d$/.test(O.d)?O.d+' 12:00:00':O.d);r.push(`line_${O.id}_${j+1}`,l.p);if(c.qty)r.push(l.q);if(c.price)r.push(l.u);if(c.disc)r.push(l.x);rows.push(r)});return{HD,rows}},
write(HD,rows){const q=v=>{v=String(v);return/[",\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};return[HD,...rows].map(r=>r.map(q).join(',')).join('\r\n')+'\r\n'},
/* cut a long file without cutting an order */
parts(rows,max){const P=[];let c=[],g=[];const push=()=>{if(c.length&&c.length+g.length>max){P.push(c);c=[]}c=c.concat(g);g=[]};for(const r of rows){if(r[0]!==''&&g.length)push();g.push(r)}push();if(c.length)P.push(c);return P}};
if(typeof module!=='undefined')module.exports=X;else(()=>{
const $=s=>document.querySelector(s),T=TF(JSON.parse($('#tx').textContent)),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),nf=(n,d)=>n.toLocaleString('en-US',d?{minimumFractionDigits:d,maximumFractionDigits:d}:{});
let H=[],R=[],M={},B=null,opt={},pg=0,name='orders';const MAX=2000,MS=()=>innerWidth<=600&&innerHeight<=700?2:innerHeight<=500?4:6;
function closeAn(){document.querySelectorAll('.an.on').forEach(x=>x.classList.remove('on'));document.querySelectorAll('.qs button').forEach(b=>b.setAttribute('aria-expanded','false'))}
document.querySelectorAll('.qs button').forEach(b=>b.onclick=()=>{const o=$('#'+b.dataset.q),on=!o.classList.contains('on');closeAn();if(on){o.classList.add('on');b.setAttribute('aria-expanded','true')}});document.querySelectorAll('.an .x').forEach(b=>b.onclick=closeAn);
addEventListener('keydown',e=>{if(e.key==='Escape')closeAn()});
const say=t=>{const m=$('#msg');m.textContent=t||'';m.hidden=!t};
async function take(f){if(!f)return;say('');closeAn();try{const ab=await f.arrayBuffer(),u=new Uint8Array(ab);let A;if(u[0]===0x50&&u[1]===0x4b)A=await X.xlsx(ab);else if(u[0]===0xd0&&u[1]===0xcf)return say(T.xls);else if(u.subarray(0,2000).includes(0)&&!(u[0]===0xff||u[0]===0xfe))return say(T.bad);else{const t=X.text(u);A=/^\s*(<\?xml|<!doctype|<html|<table|<meta|<style|<head)/i.test(t)?X.html(t):X.csv(t)}
  A=A.map(r=>r.map(c=>String(c).replace(/^\ufeff/,'')));const z=X.head(A);if(!z||!z.R.length)return say(T.empty);H=z.H;R=z.R;name=f.name.replace(/\.[^.]+$/,'');M=X.guess(H);opt={};pg=0;draw()}catch(e){say(T.bad)}}
function draw(){document.body.classList.add('done');$('#mp').innerHTML=X.F.map(f=>`<label class="${M[f]<0&&(f==='order'||f==='product')?'need':''}"><span>${T.f[f]}</span><select data-f="${f}"><option value="-1">${T.none}</option>${H.map((h,i)=>`<option value="${i}"${M[f]===i?' selected':''}>${esc(h||'#'+(i+1))}</option>`).join('')}</select></label>`).join('');
  $('#mp').querySelectorAll('select').forEach(s=>s.onchange=()=>{M[s.dataset.f]=+s.value;opt={};draw();$(`[data-f=${s.dataset.f}]`).focus()});
  const ok=M.order>=0&&M.product>=0;$('#sv').disabled=!ok;if(!ok){$('#a').textContent=nf(R.length);$('#b').textContent='?';$('#ck').innerHTML=`<li class="w">${T.need}</li>`;$('#pv').innerHTML='';$('#to').textContent='';return}
  B=X.build(H,R,M,opt);const n=B.O.reduce((s,o)=>s+o.l.length,0);$('#a').textContent=nf(B.rows);$('#b').textContent=nf(B.O.length);{const q=$('.cta');if(q)q.dataset.say=/^zh/.test(document.documentElement.lang)?`我要搬進 Odoo：${nf(B.rows)} 列、${nf(B.O.length)} 張訂單。舊系統是：`:`Moving to Odoo: ${nf(B.rows)} rows, ${nf(B.O.length)} orders. My old system is: `}$('#to').innerHTML=B.has.price&&B.has.qty?`${T.total} <b>${nf(B.tot,2)}</b>`:'';
  const li=X.notes(B,T,MAX,n);
  /* a few at a time when they do not fit */
  const many=li.length>MS();if(!many)pg=0;const st=many?MS()-1:li.length,pn=Math.ceil(li.length/st);pg%=pn;const show=li.slice(pg*st,pg*st+st);if(many)show.push(['l',T.more(pg+1,pn),'more',T.next]);
  $('#ck').innerHTML=show.map(l=>`<li class="${l[0]}"><span>${esc(l[1])}</span>${l[2]?`<button data-o="${l[2]}">${l[3]}</button>`:''}</li>`).join('');$('#ck').querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.o;if(k==='more')pg++;else opt[k]=!B[k];draw();const z=$(`#ck [data-o=${k}]`);if(z)z.focus({preventScroll:true})});
  const Q=[];for(const O of B.O){O.l.forEach((l,j)=>Q.push([j?'':O.k,j?'':O.c,l.p,l.q,l.u===''?'':typeof l.u==='number'?l.u.toFixed(6).replace(/0{1,4}$/,''):l.u,l.x]));if(Q.length>40)break}
  $('#pv').innerHTML=`<table><thead><tr>${T.th.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${Q.slice(0,40).map(r=>`<tr class="${r[0]?'h':''}">${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;$('#pv').scrollTop=0}
/* Inside the LinkedIn, Facebook, Instagram, LINE or WeChat app, saving often does nothing and says nothing: hand the file to the share sheet, or say where to open the page. */
const APP=/LinkedInApp|FBA[NV]|Instagram|\bLine\/|MicroMessenger|; wv\)/i.test(navigator.userAgent),ZH=/^zh/.test(document.documentElement.lang),
  TA=ZH?'這個 App 可能不讓你存檔。沒看到檔案，就用 Chrome 或 Safari 打開這一頁再按一次。':'This app may block saving. No file? Open this page in Chrome or Safari and press Save again.',TS=ZH?'存好了：':'Saved: ';
$('#sv').onclick=async()=>{const o=X.out(B),P=X.parts(o.rows,MAX),F=P.map((r,i)=>new File([X.write(o.HD,r)],`${name}-odoo${P.length>1?'-'+(i+1):''}.csv`,{type:'text/csv'}));
  if(APP){let can=false;try{can=!!(navigator.canShare&&navigator.canShare({files:F}))}catch(e){}if(can)try{await navigator.share({files:F});return}catch(e){if(e.name==='AbortError')return}}
  F.forEach((f,i)=>setTimeout(()=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},i*350));const m=APP?TA:TS+(F.length>1?F.length+(ZH?' 個檔':' files'):F[0].name);say(m);const off=()=>{if($('#msg').textContent===m)say('')};APP?setTimeout(()=>addEventListener('pointerdown',off,{once:true}),50):setTimeout(off,4000)};
const fi=$('#file');document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>fi.click());fi.onchange=()=>{take(fi.files[0]);fi.value=''};
$('#sm').onclick=async()=>{try{take(new File([await(await fetch('order-lines-sample.csv')).arrayBuffer()],'order-lines-sample.csv'))}catch(e){say(T.bad)}};$('#bk').onclick=()=>{document.body.classList.remove('done');say('')};
let dg=0;addEventListener('dragenter',e=>{e.preventDefault();dg++;document.body.classList.add('over')});addEventListener('dragleave',()=>{if(--dg<=0){dg=0;document.body.classList.remove('over')}});addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();dg=0;document.body.classList.remove('over');take(e.dataTransfer.files[0])});
})();

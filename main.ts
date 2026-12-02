import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OUT='/output'}=process.env,D='#DIV/0!',V='#VALUE!',F='#REF!',M='#NAME?',A='#N/A',U='#NUM!',C='#CIRC!',E=x=>({e:x}),I=x=>!!x&&typeof x.e=='string',N=x=>I(x)?x:typeof x=='number'?x:typeof x=='boolean'?x?1:0:x==null?0:(s=>{let p=s.at(-1)=='%';p&&(s=s.slice(0,-1));return/^[+-]?\.?\d+\.?\d*(e[+-]?\d+)?$/i.test(s)?p?s/100:+s:E(V)})(x.trim()),T=x=>typeof x=='number'?+x.toPrecision(15)+'':typeof x=='boolean'?x?'TRUE':'FALSE':x==null?'':x,B=x=>I(x)?x:typeof x=='boolean'?x:typeof x=='number'?x!=0:x==null?false:({true:true,false:false}[x.toLowerCase()]??E(V)),L=s=>{let t=[],r=/\s|(\d+\.?\d*|\.\d+)|"((?:[^"]|"")*)"|(\$?[a-z]\$?\d+|[a-z]+)|([<>]=|<>|[=<>+\-*\/^&%(),:])/gyi,m;while(m=r.exec(s)){let[,a,b,c,d]=m;if(a)t.push(['n',+a]);else if(b!=null)t.push(['s',b.replace(/""/g,'"')]);else if(c){let q=c.toUpperCase().replace(/\$/g,'');t.push(/\d/.test(q)?['r',{c:q.charCodeAt(0)-65,r:+q.slice(1)}]:['id',q])}else if(d)t.push(['o',d])}t.push(['e',0]);return t},O=x=>Q[P][0]=='o'&&Q[P][1]==x,X=a=>{let l=Y();for(;;){let o=Q[P][1];if(Q[P][0]!='o')break;let v=+'111233445'['=<>&+-*/^'.indexOf(o[0])];if(!v||v<a)break;P++;l=['b',o,l,X(v+1)]}return l},Y=()=>{if(O('+')||O('-'))return Q[P++][1]=='-'?['u',Y()]:Y();let n=Z();while(O('%'))n=['p',n],P++;return n},Z=()=>{let t=Q[P++];if(t[0]=='n'||t[0]=='s')return[t[0],t[1]];if(t[0]=='r'){if(O(':')){P++;let u=Q[P++];return['g',t[1].c,t[1].r,u[1].c,u[1].r]}return['r',t[1]]}if(t[0]=='id'){let n=t[1];if(n=='TRUE'||n=='FALSE')return['v',n=='TRUE'];if(O('(')){P++;let a=[];if(!O(')'))while(a.push(X(0)),O(','))P++;P++;return['c',n,a]}return['i',n]}if(t[1]==='('){let n=X(0);P++;return n}return['v',E(V)]},ps=s=>(Q=L(s),P=0,X(0));let Q,P
let cells=new Map,circ=new Set,memo=new Map,K=(c,r)=>c*1000+r,cv=(c,r)=>{let k=K(c,r),x=cells.get(k);return x?x.f?circ.has(k)?E(C):memo.get(k)??memo.set(k,ev(x.f)).get(k):x.v:null},rk=v=>typeof v=='number'?0:+(typeof v=='string')||2,df=(v,w)=>v??(typeof w=='number'?0:typeof w=='string'?'':false),cp=(a,b)=>{a=df(a,b),b=df(b,a);let x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0},ev=n=>{let t=n[0];if('nsv'.includes(t))return n[1];if(t=='r')return cv(n[1].c,n[1].r);if(t=='g')return E(V);if(t=='i')return E(M);if('pu'.includes(t)){let v=N(ev(n[1]));return I(v)?v:t=='p'?v/100:v?-v:0}if(t=='c')return cf(n[1],n[2]);let l=ev(n[2]);if(I(l))return l;let r=ev(n[3]);if(I(r))return r;let o=n[1];if(o=='&')return T(l)+T(r);if("=<><=>=".includes(o)){let k=cp(l,r);return o=='='?k==0:o=='<>'?k!=0:o=='<'?k<0:o=='>'?k>0:o=='<='?k<=0:k>=0}l=N(l);if(I(l))return l;r=N(r);if(I(r))return r;if(o=='/')return r==0?E(D):isFinite(l/r)?l/r:E(U);if(o=='^')return l==0?r==0?E(U):r<0?E(D):0:isFinite(l**r)?l**r:E(U);let v=o=='+'?l+r:o=='-'?l-r:l*r;return isFinite(v)?v:E(U)},ia=n=>{let v=N(ev(n));return I(v)?v:Math.trunc(v)},rv=n=>{if(n[0]=='r')return[cv(n[1].c,n[1].r)];if(n[0]!='g')return null;let a=[],x=Math.min(n[1],n[3]),y=Math.max(n[1],n[3]),u=Math.min(n[2],n[4]),e=Math.max(n[2],n[4]);for(let r=u;r<=e;r++)for(let c=x;c<=y;c++)a.push(cv(c,r));return a},tb=n=>{if(n[0]=='r')return[[cv(n[1].c,n[1].r)]];let a=rv(n),w=Math.abs(n[3]-n[1])+1,t=[];for(let i=0;i<a.length;i+=w)t.push(a.slice(i,i+w));return t},lk=(v,s,t)=>{let b=-1;for(let i=0;i<s.length;i++){let x=s[i];if(x===null||I(x)||typeof x!=typeof v)continue;let k=cp(x,v);if(t==0){if(!k)return i}else{if(t==1?k>0:k<0)break;b=i}}return b},ns=a=>{let r=[];for(let n of a){let x=rv(n);if(x){for(let v of x){if(I(v))return v;if(typeof v=='number')r.push(v)}}else{let v=N(ev(n));if(I(v))return v;r.push(v)}}return r},ag=(a,s)=>{let x=ns(a);if(I(x))return x;let v=0;for(let n of x)v+=n;if(!isFinite(v))return E(U);return s=='SUM'?v:s=='AVERAGE'?x.length?v/x.length:E(D):x.length?Math[s=='MIN'?'min':'max'](...x):0},ct=a=>{let n=0;for(let x of a){let r=rv(x);if(r){for(let v of r)if(typeof v=='number')n++}else{let v=ev(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!I(N(v)))n++}}return n};
let fi,vl,ix,mt,cc;fi=a=>{let v=ev(a[0]);return I(v)?v:(v=B(v),I(v)?v:v?ev(a[1]):a[2]?ev(a[2]):!1)}
vl=a=>{let v=ev(a[0]),q=a[1][0],t,c,p,i;return I(v)?v:v==null?E(A):q!='r'&&q!='g'?E(V):(t=tb(a[1]),I(c=ia(a[2]))?c:(p=a[3]?B(ev(a[3])):!0,I(p)?p:(c<1?E(V):c>t[0].length?E(F):(i=lk(v,t.map(r=>r[0]),p?1:0))<0?E(A):t[i][c-1])))}
ix=a=>{let q=a[0][0],t,h,w,r,u;return q!='r'&&q!='g'?E(V):(t=tb(a[0]),h=t.length,w=t[0].length,I(r=ia(a[1]))?r:I(u=a[2]?ia(a[2]):1)?u:(a[2]||h!=1||w<2?0:(u=r,r=1),r<1||u<1?E(V):r>h||u>w?E(F):t[r-1][u-1]))}
mt=a=>{let v=ev(a[0]),q=a[1][0],t,z,i;return I(v)?v:v==null?E(A):q!='r'&&q!='g'?E(V):(t=tb(a[1]),z=a[2]?ia(a[2]):1,I(z)?z:(z=z>0?1:z<0?-1:0,t.length>1&&t[0].length>1?E(A):(i=lk(v,t.flat(),z))<0?E(A):i+1))}
cc=a=>{let s='',i,j,r,v;for(i in a){if((r=rv(a[i]))!=null)for(j in r){if(I(r[j]))return r[j];s+=T(r[j])}else if(I(v=ev(a[i])))return v;else s+=T(v)}return s}
let lr=(a,nm,v,s,n)=>(v=ev(a[0]),I(v)?v:(s=T(v),n=a[1]?ia(a[1]):1,I(n)?n:n<0?E(V):nm=='LEFT'?s.slice(0,n):n?s.slice(-n):'')),
ln=(a,v)=>I(v=ev(a[0]))?v:T(v).length,
dt=(a,y,m,d,s)=>I(y=ia(a[0]))?y:I(m=ia(a[1]))?m:I(d=ia(a[2]))?d:y<1900||y>9999?E(U):(s=Date.UTC(y,m-1,d)/864e5+25569,s<61||s>2958465?E(U):s),
yd=(a,nm,q,s,d)=>I(q=N(ev(a[0])))?q:(s=Math.floor(q),s<61||s>2958465?E(U):(d=new Date((s-25569)*864e5),nm=='YEAR'?d.getUTCFullYear():nm=='MONTH'?d.getUTCMonth()+1:d.getUTCDate())),
cf=(nm,a,t)=>(t={SUM:[ag,1,99],AVERAGE:[ag,1,99],MIN:[ag,1,99],MAX:[ag,1,99],COUNT:[ct,1,99],CONCAT:[cc,1,99],IF:[fi,2,3],VLOOKUP:[vl,3,4],INDEX:[ix,2,3],MATCH:[mt,2,3],LEFT:[lr,1,2],RIGHT:[lr,1,2],LEN:[ln,1,1],DATE:[dt,3,3],YEAR:[yd,1,1],MONTH:[yd,1,1],DAY:[yd,1,1]}[nm],t?a.length<t[1]||a.length>t[2]?E(V):t[0](a,nm):E(M));
for(let a of fs.readdirSync(IN).sort()){
cells.clear();circ.clear();memo.clear();
let b=[];
for(let c of fs.readFileSync(IN+'/'+a+'/workbook.txt','utf8').split('\n')){
if(!c)continue;
let d=c.indexOf('\t'),e=c.slice(0,d),f=c.slice(d+1),g=e.charCodeAt()-65,h=+e.slice(1),i=K(g,h);
if(f[0]=='='){cells.set(i,{f:ps(f.slice(1))});b.push([g,h,e])}
else cells.set(i,{v:f=='TRUE'?!0:f=='FALSE'?!1:f[0]=="'"?f.slice(1):/^-?\d+(\.\d+)?$/.test(f)?+f:f});
}
let j=new Map;
for(let[g,h]of b){
let d=new Set,e=x=>{
if(!x?.map)return;
if(x[0]=='r')d.add(K(x[1].c,x[1].r));
else if(x[0]=='g')for(let a=Math.min(x[1],x[3]);a<=Math.max(x[1],x[3]);a++)for(let m=Math.min(x[2],x[4]);m<=Math.max(x[2],x[4]);m++)d.add(K(a,m))
else x.forEach(e)},f=K(g,h);
e(cells.get(f).f);
j.set(f,[...d].filter(x=>cells.get(x)?.f));
}
for(let[c]of j){
let d=new Set,e=[...j.get(c)];
while(e.length){let f=e.pop();if(f==c){circ.add(c);break}if(!d.has(f))d.add(f),e.push(...j.get(f))}
}
let k='';
for(let[g,h,r]of b){
let d=cv(g,h),e=d==null?'0':I(d)?d.e:typeof d=='number'?d+'':d===!0?'TRUE':d===!1?'FALSE':JSON.stringify(d);
k+=r+'\t'+e+'\n';
}
fs.mkdirSync(OUT+'/'+a,{recursive:!0});
fs.writeFileSync(OUT+'/'+a+'/values.txt',k);
}
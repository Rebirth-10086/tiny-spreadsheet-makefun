import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),e=v=>v!==null&&typeof v==='object'&&'e'in v;
const[D,V,R,NAM,NA,NUM,C]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(E);
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){
const ts=[];let m;TOK.lastIndex=0;
while((m=TOK.exec(src)))ts.push(m);
let i=0;const op=v=>ts[i]?.[5]===v;
const bin=(nx,os)=>()=>{let a=nx();while(ts[i]&&os.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a;};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(A);return['g',p[0]<q[0]?p[0]:q[0],p[1]<q[1]?p[1]:q[1],p[0]>q[0]?p[0]:q[0],p[1]>q[1]?p[1]:q[1]];}
if(t[4]){const w=t[4].toUpperCase(),as=[];
if(!op('('))return['l',w==='TRUE'?true:w==='FALSE'?false:NAM];
for(i++;!op(')');op(',')&&i++)as.push(cmp());
i++;return['f',w,as];}
const e2=cmp();i++;return e2;};
const pct=()=>{const s=op('-')||op('+')?ts[i++][5]:0;let a=s?['n',s,pct()]:prim();while(op('%'))i++,a=['p',a];return a;};
const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp();}
const N=v=>typeof v==='number'?v:v===null?0:e(v)?v:typeof v==='boolean'?v?1:0:(m=>m?m[2]==='%'?+m[1]/100:+m[1]:V)(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const S=v=>typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':String(Number(v.toPrecision(15)));
const B=v=>typeof v==='boolean'?v:v===null?false:e(v)?v:typeof v==='number'?v!==0:/^(?:TRUE|FALSE)$/i.test(v)?v.toUpperCase()==='TRUE':V;
const o=(a,b)=>{
a??=b===null?!1:typeof b==='number'?0:typeof b==='string'?'':!1;
b??=typeof a==='number'?0:typeof a==='string'?'':!1;
const x=typeof a,y=typeof b;
if(x!==y)return x==='number'||(x==='string'&&y==='boolean')?-1:1;
if(x==='string'){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0;}
const p=Number(a),q=Number(b);return p<q?-1:p>q?1:0;};
const f=x=>Number.isFinite(x)?x:NUM;
function W(tx){
const M=new Map(),L=[];
const w=(n,oo)=>{if(n[0]==='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)oo.add(c+r*32);return;}for(const z of n)if(Array.isArray(z))w(z,oo);};
for(const ln of tx.split('\n')){if(!ln)continue;
const t=ln.indexOf('\t'),rf=ln.slice(0,t),[c,r]=A(rf),s=ln.slice(t+1),x={};
if(s[0]==='='){x.a=parse(s.slice(1));L.push(rf);const oo=new Set();w(x.a,oo);x.d=oo;}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x);}
const X=new Set();
for(const[k2,x]of M)if(x.d){const sn=new Set(),st=[...x.d];
while(st.length){const y=st.pop();if(y===k2){X.add(k2);break;}if(!sn.has(y))(sn.add(y),st.push(...(M.get(y)?.d??[])));}}
const g=(c,r)=>{const x=M.get(r*32+c);
if(!x)return null;
if(!x.a)return x.v;
if(X.has(r*32+c))return C;
if(x.v===undefined)x.v=ev(x.a)??0;
return x.v;};
const Q=n=>n[0]==='g'?n.slice(1):null;
const G=q=>{const oo=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)oo.push(g(c,r));return oo;};
const U=a=>{const oo=[];
for(const n of a){const q=Q(n);
if(q)for(const v of G(q)){if(e(v))return v;if(typeof v==='number')oo.push(v);}
else{const v=N(ev(n));if(e(v))return v;oo.push(v);}}
return oo;};
const c=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
const j=n=>{const v=N(ev(n));return e(v)?v:Math.trunc(v);};
const k=(v,list,t)=>{let ff=-1;
for(let n=0;n<list.length;n++){const x=list[n];
if(x===null||e(x)||typeof x!==typeof v)continue;
const d=o(x,v);
if(t===0){if(d===0)return n;}else if(t===1?d<=0:d>=0)ff=n;else break;}
return ff;};
const l=(a,lo,hi)=>{
if(!c(a,lo,hi))return V;
const v=ev(a[0]);if(e(v))return v;if(v===null)return NA;
const q=Q(a[1]);return q?[v,q]:V;};
const H=(a,left)=>{
if(!c(a,1,2))return V;
const t=S(ev(a[0]));if(e(t))return t;
const n=a.length===2?j(a[1]):1;
if(e(n)||n<0)return e(n)?n:V;
return left?t.slice(0,n):n===0?'':t.slice(-n);};
const Y=(a,kk)=>{
if(!c(a,1,1))return V;
let n=N(ev(a[0]));if(e(n))return n;
n=Math.floor(n);if(n<61||n>2958465)return NUM;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][kk];};
const Z=(a,md)=>{const xs=U(a);if(e(xs))return xs;
let s=0;for(const x of xs)s+=x;
if(md===0)return f(s);
if(md===1)return xs.length?f(s/xs.length):D;
let m=xs.length?xs[0]:0;
for(const x of xs)if(md===2?x<m:x>m)m=x;
return m;};
const F={
SUM:a=>Z(a,0),AVERAGE:a=>Z(a,1),MIN:a=>Z(a,2),MAX:a=>Z(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of G(q))if(typeof v==='number')n++;continue;}const v=ev(x);if(typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!e(N(v))))n++;}return n;},
IF:a=>{if(!c(a,2,3))return V;const d=B(ev(a[0]));if(e(d))return d;return d?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{const h=l(a,3,4);if(e(h))return h;
const[v,q]=h,col=j(a[2]);if(e(col))return col;
const ap=a.length===4?B(ev(a[3])):true;if(e(ap))return ap;
if(col<1)return V;if(col>q[2]-q[0]+1)return R;
const kk=k(v,G([q[0],q[1],q[0],q[3]]),ap?1:0);
return kk<0?NA:g(q[0]+col-1,q[1]+kk);},
INDEX:a=>{
if(!c(a,2,3))return V;
const q=Q(a[0]);if(!q)return V;
let row=j(a[1]);if(e(row))return row;
let col=1;
if(a.length===3){col=j(a[2]);if(e(col))return col;}else if(q[1]===q[3]&&q[2]>q[0])(col=row),(row=1);
if(row<1||col<1)return V;
if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return R;
return g(q[0]+col-1,q[1]+row-1);},
MATCH:a=>{const h=l(a,2,3);if(e(h))return h;
const[v,q]=h;let t=1;
if(a.length===3){t=j(a[2]);if(e(t))return t;t=Math.sign(t);}
if(q[1]!==q[3]&&q[0]!==q[2])return NA;
const kk=k(v,G(q),t);
return kk<0?NA:kk+1;},
CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?G(q):[ev(n)]){const t=S(v);if(e(t))return t;s+=t;}}return s;},
LEFT:a=>H(a,true),RIGHT:a=>H(a,false),
LEN:a=>{if(!c(a,1,1))return V;const t=S(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{
if(!c(a,3,3))return V;
const p=a.map(n=>j(n));
for(const x of p)if(e(x))return x;
const[y,m,d]=p;
if(y<1900||y>9999)return NUM;
const s=Date.UTC(y,m-1,d)/864e5+25569;
return s<61||s>2958465?NUM:s;},
YEAR:a=>Y(a,0),MONTH:a=>Y(a,1),DAY:a=>Y(a,2)};
const J=(op,a,b)=>{
if(op==='&'){const s=S(a);if(e(s))return s;const t=S(b);return e(t)?t:s+t;}
if('=<>'.includes(op[0])){
if(e(a))return a;if(e(b))return b;
const d=o(a,b);
return op==='='?d===0:op==='<>'?d!==0:op==='<'?d<0:op==='>'?d>0:op==='<='?d<=0:d>=0;}
const x=N(a);if(e(x))return x;
const y=N(b);if(e(y))return y;
if(op==='/')return y===0?D:f(x/y);
if(op==='^'){if(x===0)return y===0?NUM:y<0?D:0;const p=Math.pow(x,y);return Number.isNaN(p)?NUM:f(p);}
return f(op==='+'?x+y:op==='-'?x-y:x*y);};
function ev(n){
switch(n[0]){
case'l':return n[1];
case'g':return n[1]===n[3]&&n[2]===n[4]?g(n[1],n[2]):V;
case'n':{if(n[1]==='+')return ev(n[2]);const x=N(ev(n[2]));return e(x)?x:x===0?0:-x;}
case'p':{const x=N(ev(n[1]));return e(x)?x:x/100;}
case'f':return F[n[1]]?F[n[1]](n[2]):NAM;
default:return J(n[1],ev(n[2]),ev(n[3]));}}
const m=v=>e(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?v?'TRUE':'FALSE':v===null?'0':String(v);
return L.map(r=>`${r}\t${m(g(...A(r)))}\n`).join('');}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}

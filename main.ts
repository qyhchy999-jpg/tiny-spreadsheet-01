import fs from 'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:U='/output'}=process.env;
const RX=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cl=s=>[s.charCodeAt(0)-64,+s.slice(1)],th=c=>{throw c},M=Math;
function workbook(text){
const C=new Map(),Q=[];
function parse(src){
const T=[];let m;RX.lastIndex=0;
while(RX.lastIndex<src.length&&(m=RX.exec(src)))
for(let k=1;k<6;k++)if(m[k]!==undefined){T.push([k-1,k===1?+m[1]:k===2?m[2].slice(1,-1):k===4?m[4].toUpperCase():m[k]]);break;}
let i=0;const rf=[];
const op=v=>{const t=T[i];return t&&t[0]===4&&t[1]===v};
const rf1=(c,r)=>{const f=()=>V(c,r);f.q=[c,r,c,r];return f};
const prim=()=>{
const t=T[i++];
if(t[0]<2)return()=>t[1];
if(t[0]===2){
const p=t[1].replaceAll('$','').split(':'),a=cl(p[0]);
if(p[1]===undefined){rf.push([a[0],a[1]]);return rf1(a[0],a[1])}
const b=cl(p[1]),q=[M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])];
rf.push(q);const f=()=>th('#VALUE!');f.q=q;return f}
if(t[0]===3){
if(op('(')){
i++;const a=[];
if(!op(')'))do{a.push(cp())}while(op(',')&&(i++,1));
i++;const n=t[1];
return()=>F[n]!==undefined?F[n](a):th('#NAME?')}
return()=>t[1]==='TRUE'?true:t[1]==='FALSE'?false:th('#NAME?')}
const x=cp();i++;return x};
const un=()=>{
if(op('-')||op('+')){const o=T[i++][1],a=un();
return o==='+'?()=>a():()=>-N(a())||0}
return prim()};
const pct=()=>{let a=un();while(op('%')){i++;const b=a;a=()=>N(b())/100}return a};
const bin=(nx,os)=>()=>{
let a=nx();
while(T[i]&&T[i][0]===4&&os.includes(T[i][1])){const o=T[i++][1],l=a,r=nx();a=()=>bn(o,l(),r())}
return a};
const pw=bin(pct,'^'),mu=bin(pw,'*/'),ad=bin(mu,'+-');
const ct=bin(ad,'&'),cp=bin(ct,'<=<>=');
const f=cp();f.refs=rf;return f}
for(const line of text.split('\n')){
if(!line)continue;
const[rr,s]=line.split('\t');
const[c,r]=cl(rr),x={ref:rr,c,r};
if(s[0]==='='){x.fn=parse(s.slice(1));Q.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const adC=(o,c,r)=>{const g=C.get(r*32+c);if(g&&g.fn)o.add(g)};
for(const f of Q){
const o=new Set();
for(const q of f.fn.refs){
if(q.length===2)adC(o,q[0],q[1]);
else for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)adC(o,c,r)}
f.deps=[...o]}
const Y=new Set();
{let n=0;const st=[],on=new Set();
const vs=v=>{
v.i=v.l=n++;st.push(v);on.add(v);
for(const w of v.deps){
if(w.i===undefined)vs(w);
if(on.has(w))v.l=M.min(v.l,w.l)}
if(v.l===v.i){
let w,c=0;
do{w=st.pop();on.delete(w);Y.add(w);c++}while(w!==v);
if(c===1&&!v.deps.includes(v))Y.delete(v)}};
for(const f of Q)if(f.i===undefined)vs(f)}
const E=v=>Array.isArray(v);
const V=(c,r)=>{
const x=C.get(r*32+c);
if(!x?.fn)return x?.v??null;
if(Y.has(x))th('#CIRC!');
x.v??=x.fn()??0;
return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{
if(typeof v==='string'){const m=NT.exec(v)||th('#VALUE!');return+m[1]/(m[2]?100:1)}
return typeof v==='number'?v:v===null?0:+v};
const S=v=>{
if(typeof v==='string')return v;
if(v===null)return'';
if(E(v))th(v[0]);
if(typeof v==='boolean')return v?'TRUE':'FALSE';
return''+(+v.toPrecision(15))};
const B=v=>{
if(typeof v==='string')return{'TRUE':true,'FALSE':false}[v.toUpperCase()]??th('#VALUE!');
return v===null?false:!!v};
const fn=x=>isFinite(x)?x:th('#NUM!');
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=(a,b)=>a===null?[0,'',false][R(b)]:a;
const K=(a,b)=>{
a=bl(a,b);b=bl(b,a);
const ra=R(a),rb=R(b);
if(ra!==rb)return ra-rb;
if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:+(x>y)}
return a<b?-1:+(a>b)};
const L=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{o.push(V(c,r))}catch(x){o.push([x])}}return o};
const ns=a=>a.flatMap(x=>x.q?L(x.q).filter(v=>E(v)?th(v[0]):v===+v):[N(x())]);
const lk=(v,ls,t)=>{
let f=-1;
for(let k=0;k<ls.length;k++){
const x=ls[k];
if(x===null||E(x)||R(x)!==R(v))continue;
const o=K(x,v);
if(t===0){if(o===0)return k}
else if(t===1?o<=0:o>=0)f=k;
else break}
return f};
const ia=(a,k)=>M.trunc(N(a[k]()));
const EP=Date.UTC(1899,11,30),MS=86400000;
const pt=(a,k)=>{
if(a.length!==1)th('#VALUE!');
const n=M.floor(N(a[0]())),d=new Date(EP+n*MS);
if(n<61||n>2958465)th('#NUM!');
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sd=(a,lf)=>{
if(a.length<1||a.length>2)th('#VALUE!');
const t=S(a[0]()),n=a.length===2?ia(a,1):1;
if(n<0)th('#VALUE!');
return lf?t.slice(0,n):n?t.slice(-n):''};
const ck=(f,l,h)=>a=>a.length>=l&&a.length<=h?f(a):th('#VALUE!');
const g2=a=>{const v=a[0](),q=a[1].q;if(v===null)th('#N/A');if(!q)th('#VALUE!');return[v,q]};
const ag=m=>a=>{
const x=ns(a);
let s=0;for(const v of x)s+=v;
if(!m)return fn(s);
if(m===1){if(!x.length)th('#DIV/0!');return fn(s/x.length)}
return x.length?M[m===2?'min':'max'](...x):0};
const F={
SUM:ag(0),AVERAGE:ag(1),MIN:ag(2),MAX:ag(3),
COUNT:a=>{
let n=0;
for(const x of a){
const q=x.q;
if(q){for(const v of L(q))n+=v===+v;continue}
try{const v=x();n+=v===+v||v===!!v||(typeof v==='string'&&(N(v),1))}catch(_){}}
return n},
IF:ck(a=>{
const c=B(a[0]());
return c?a[1]():a.length===3?a[2]():false},2,3),
VLOOKUP:ck(a=>{
const[v,q]=g2(a),col=ia(a,2),ap=a.length===4?B(a[3]()):true;
if(col<1)th('#VALUE!');
if(col>q[2]-q[0]+1)th('#REF!');
const k=lk(v,L([q[0],q[1],q[0],q[3]]),ap?1:0);
if(k<0)th('#N/A');
return V(q[0]+col-1,q[1]+k)},3,4),
INDEX:ck(a=>{
const q=a[0].q;
if(!q)th('#VALUE!');
let row=ia(a,1),col=1;
if(a.length===3)col=ia(a,2);
else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}
if(row<1||col<1)th('#VALUE!');
if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)th('#REF!');
return V(q[0]+col-1,q[1]+row-1)},2,3),
MATCH:ck(a=>{
const[v,q]=g2(a);
let t=1;
if(a.length===3)t=M.sign(ia(a,2));
if(q[1]!==q[3]&&q[0]!==q[2])th('#N/A');
const k=lk(v,L(q),t);
return k<0?th('#N/A'):k+1},2,3),
CONCAT:a=>a.map(n=>n.q?L(n.q).map(S).join(''):S(n())).join(''),
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:ck(a=>S(a[0]()).length,1,1),
DATE:ck(a=>{
const p=a.map((_,k)=>ia(a,k)),s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/MS;
if(p[0]<1900||p[0]>9999)th('#NUM!');
if(s<61||s>2958465)th('#NUM!');
return s},3,3),
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function bn(op,a,b){
if(op==='&')return S(a)+S(b);
if('<=<>='.includes(op)){
const o=K(a,b);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=N(a),y=N(b);
if(op==='/')return y===0?th('#DIV/0!'):fn(x/y);
const A={'+':x+y,'-':x-y,'*':x*y};
if(op in A)return fn(A[op]);
if(x===0)return y===0?th('#NUM!'):y<0?th('#DIV/0!'):0;
const p=x**y;
return isNaN(p)?th('#NUM!'):fn(p)}
const fm=v=>typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return Q.map(x=>{let r;try{r=fm(V(x.c,x.r))}catch(c){r=c}return x.ref+'\t'+r+'\n'}).join('')}
for(const id of fs.readdirSync(I).sort()){
fs.mkdirSync(U+'/'+id,{recursive:true});
fs.writeFileSync(U+'/'+id+'/values.txt',workbook(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}

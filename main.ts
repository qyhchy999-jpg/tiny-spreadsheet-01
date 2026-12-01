import fs from'node:fs';
const EP=Date.UTC(1899,11,30),NT=/^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?\s*$/,th=e=>{throw e},X=v=>v&&v.e?th(v.e):v,A='#VALUE!',M='#NUM!',W='#DIV/0!',Z='#N/A',H='#NAME?';
function N(v){v=X(v);if(typeof v!='string')return v==null?0:+v;if(!NT.test(v))th(A);let p=v.trim(),q=p.replace('%','');return +q/(q==p?1:100)}
function T(v){v=X(v);return v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='number'?''+(+v.toPrecision(15)):th(A)}
function B(v){v=X(v);if(v==null)return false;if(typeof v=='boolean')return v;if(typeof v=='number')return!!v;let l=v.toLowerCase();return{true:true,false:false}[l]??th(A)}
let s='',i=0,D=[];
const pk=()=>{while(s[i]==' ')i++;return s[i]};
const P={'=':1,'<':1,'>':1,'<=':1,'>=':1,'<>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ex(p){let l=un();for(;;){pk();let o=s.slice(i,i+2),q=P[o]||P[o=s[i]];if(q==null||q<p)break;i+=o.length;let r=ex(q+1),L=l;l=q==2?()=>T(L())+T(r()):q==1?()=>{let x=vc(L(),r());return{'=':x==0,'<>':x!=0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o]}:nb(o,L,r)}return l}
function nb(o,L,r){return()=>{let a=N(L()),b=N(r()),v;if(o=='^'){if(a==0&&b==0)th(M);if(a==0&&b<0)th(W);v=a**b}else{if(o=='/'&&b==0)th(W);v={'+':a+b,'-':a-b,'*':a*b,'/':a/b}[o]}if(!isFinite(v))th(M);return v}}
function un(){let c=pk();if(c=='-'||c=='+'){i++;let n=un();return c=='-'?()=>-N(n())||0:n}let n=prim();for(;pk()=='%';){i++;let m=n;n=()=>N(m())/100}return n}
function parse(f){s=f;i=0;D=[];let n=ex(1);if(pk())th(H);return n}
function ref(){if(s[i]=='$')i++;let L=s[i];if(!L||L<'A'||L>'Z')return null;i++;if(s[i]=='$')i++;let j=i;while(s[j]>='0'&&s[j]<='9')j++;if(j==i)return null;let r=+s.slice(i,j),c=L.charCodeAt(0)-64,k=r*64+c;i=j;D.push(k);let f=()=>V(k);f.q=[r,c,r,c];f.r=r;f.c=c;return f}
function prim(){let c=pk();
if(c=='('){i++;let n=ex(1);if(pk()==')')i++;return n}
if(c=='"'){let j=s.indexOf('"',++i),t=s.slice(i,j);i=j+1;return()=>t}
if(c>='0'&&c<='9'){let m=s.slice(i).match(/^[\d.]+/);i+=m[0].length;return()=>+m[0]}
if(/[A-Za-z$]/.test(c||'')){let j=i,n=ref();
if(n){if(pk()==':'){i++;let m=ref();if(m){let a=n.r,b=n.c,d=m.r,e=m.c,q=[a<d?a:d,b<e?b:e,a<d?d:a,b<e?e:b];for(let r=q[0];r<=q[2];r++)for(let cc=q[1];cc<=q[3];cc++)D.push(r*64+cc);let f=()=>th(A);f.q=q;return f}}return n}
i=j;let m=s.slice(i).match(/^[A-Za-z]+/),w=m?m[0]:'';i+=w.length;
if(pk()=='('){i++;let a=[];for(;;){pk();if(!s[i]||s[i]==')')break;a.push(ex(1));pk();if(s[i]==',')i++}i++;return()=>call(w.toUpperCase(),a)}
if(w=='TRUE'||w=='FALSE')return()=>w=='TRUE';while(/[A-Za-z0-9]/.test(s[i]||''))i++;return()=>th(H)}
return()=>th(H)}
let G={};
function V(k){let c=G[k];if(!c)return null;if('v'in c)return c.v;try{c.v=c.fn()}catch(e){c.v={e:e[0]?e:A}}return c.v}
function vc(l,r){l=X(l);r=X(r);let z=t=>typeof t=='number'?0:typeof t=='string'?'':false;l=l??z(r);r=r??z(l);let a=+(typeof l=='string')+2*(typeof l=='boolean'),b=+(typeof r=='string')+2*(typeof r=='boolean');if(a!=b)return a<b?-1:1;if(a==1){l=l.toLowerCase();r=r.toLowerCase()}return a==2?l==r?0:l?1:-1:l<r?-1:l>r?1:0}
function I(x){return Math.trunc(N(x()))}
function it(a,f,g){for(const n of a){if(n.q){let q=n.q;for(let r=q[0];r<=q[2];r++)for(let c=q[1];c<=q[3];c++)f(V(r*64+c),1)}else{let v;try{v=n()}catch(e){if(!g)throw e;continue}f(v,0)}}}
function nums(a){let o=[];it(a,(v,r)=>{v=X(v);if(r){if(typeof v=='number')o.push(v)}else o.push(N(v))});return o}
function lk(v,q,ty){let best=-1,n=0;o:for(let r=q[0];r<=q[2];r++)for(let c=q[1];c<=q[3];c++){let u=V(r*64+c),j=n++;if(u==null||u&&u.e||typeof u!=typeof v)continue;if(ty==0){if(vc(v,u)==0)return j}else if(ty*vc(v,u)<0)break o;else best=j}return best}
function vv(a){let v=X(a[0]());if(v==null)th(Z);return v}
function tb(f){if(!f.q)th(A);return f.q}
function Y(x){let s=Math.floor(N(x()));if(s<61||s>2958465)th(M);return new Date(EP+s*86400000)}
function S(s){let t=0;for(const v of s){t+=v;if(!isFinite(t))th(M)}return t}
function LR(a,m){let t=T(a[0]()),n=a.length>1?I(a[1]):1;if(n<0)th(A);return m?t.slice(0,n):n?t.slice(-n):''}
const F={
SUM:['0+',a=>S(nums(a))],
AVERAGE:['0+',a=>{let s=nums(a);return s.length?S(s)/s.length:th(W)}],
MIN:['0+',a=>{let s=nums(a);return s.length?Math.min(...s):0}],
MAX:['0+',a=>{let s=nums(a);return s.length?Math.max(...s):0}],
COUNT:['0+',a=>{let c=0;it(a,(v,r)=>{if(typeof v=='number'||!r&&(typeof v=='boolean'||typeof v=='string'&&NT.test(v)))c++},1);return c}],
IF:['23',a=>{if(B(a[0]()))return a[1]();return a.length>2?a[2]():false}],
VLOOKUP:['34',a=>{let v=vv(a),q=tb(a[1]),col=I(a[2]),ap=a.length>3?B(a[3]()):true;if(col<1)th(A);if(col>q[3]-q[1]+1)th('#REF!');let j=lk(v,[q[0],q[1],q[2],q[1]],ap?1:0);if(j<0)th(Z);return V((q[0]+j)*64+q[1]+col-1)}],
INDEX:['23',a=>{let q=tb(a[0]),h=q[2]-q[0]+1,w=q[3]-q[1]+1,row,col,x=I(a[1]);if(a.length==2){if(h==1&&w>1){row=1;col=x}else{row=x;col=1}}else{row=x;col=I(a[2])}if(row<1||col<1)th(A);if(row>h||col>w)th('#REF!');return V((q[0]+row-1)*64+q[1]+col-1)}],
MATCH:['23',a=>{let v=vv(a),q=tb(a[1]),ty=Math.sign(a.length>2?I(a[2]):1);if(q[2]>q[0]&&q[3]>q[1])th(Z);let j=lk(v,q,ty);if(j<0)th(Z);return j+1}],
CONCAT:['0+',a=>{let o='';it(a,v=>o+=T(v));return o}],
LEFT:['12',a=>LR(a,1)],
RIGHT:['12',a=>LR(a,0)],
LEN:['11',a=>T(a[0]()).length],
DATE:['33',a=>{let[y,m,d]=a.map(I);if(y<1900||y>9999)th(M);let x=(Date.UTC(y,m-1,d)-EP)/86400000;if(!isFinite(x)||x<61||x>2958465)th(M);return x}],
YEAR:['11',a=>Y(a[0]).getUTCFullYear()],
MONTH:['11',a=>Y(a[0]).getUTCMonth()+1],
DAY:['11',a=>Y(a[0]).getUTCDate()]
};
function call(f,a){let g=F[f];if(!g)th(H);if(a.length<g[0][0]||(g[0][1]!='+'&&a.length>g[0][1]))th(A);return g[1](a)}
let idx=0,stk=[];
function sc(k){let c=G[k],d=c.deps;c.ix=c.lo=idx++;c.on=1;stk.push(k);
for(const w of d){let g=G[w];if(!g||!g.fn)continue;if(g.ix==null){sc(w);c.lo=Math.min(c.lo,g.lo)}else if(g.on&&g.ix<c.lo)c.lo=g.ix}
if(c.lo==c.ix){let scc=[],w;do{w=stk.pop();G[w].on=0;scc.push(w)}while(w!=k);if(scc.length>1||d.includes(k))for(const x of scc)G[x].v={e:'#CIRC!'}}}
function fm(v){return v==null?'0':v&&v.e?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0)}
function pcell(c){if(c[0]=='='){try{let f=parse(c.slice(1));return{fn:f,deps:D}}catch(e){return{fn:()=>th(e[0]?e:A),deps:[]}}}
if(c[0]=="'")return{v:c.slice(1)};if(c=='TRUE'||c=='FALSE')return{v:c=='TRUE'};if(/^-?\d+(\.\d+)?$/.test(c))return{v:+c};return{v:c}}
const{MAKEFUN_INPUT_DIR:inp='/input',MAKEFUN_OUTPUT_DIR:out='/output'}=process.env;
for(let id of fs.readdirSync(inp)){let text;try{text=fs.readFileSync(inp+'/'+id+'/workbook.txt','utf8')}catch(e){continue}
G={};idx=0;stk=[];for(const line of text.split('\n'))if(line){let[ref,content]=line.split('\t'),cell=pcell(content),key=ref.slice(1)*64+ref.charCodeAt(0)-64;cell.ref=ref;G[key]=cell}
for(const k in G){let c=G[k];if(c.fn&&c.ix==null)sc(+k)}
let o='';for(const k in G){let c=G[k];if(c.fn)o+=c.ref+'\t'+fm(V(k))+'\n'}
fs.mkdirSync(out+'/'+id,{recursive:true});fs.writeFileSync(out+'/'+id+'/values.txt',o||'\n')}

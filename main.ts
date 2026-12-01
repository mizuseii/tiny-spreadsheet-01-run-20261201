import F from'node:fs';
const VE={e:'#VALUE!'},DE={e:'#DIV/0!'},RE={e:'#REF!'},NE={e:'#NAME?'},AE={e:'#N/A'},UE={e:'#NUM!'},CE={e:'#CIRC!'},G=v=>v!==null&&typeof v=='object'&&typeof v.e=='string';
const N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const C=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)}),K=(c,r)=>r*32+c;
function T(s){let o=[];for(let m of s.matchAll(/\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![A-Za-z0-9_.(])|[A-Za-z_][A-Za-z0-9_.]*|<>|<=|>=|[-+*/^&=<>%(),]/g)){let v=m[0],c=v[0];o.push(c>='0'&&c<='9'?['n',+v]:c=='"'?['s',v.slice(1,-1).replaceAll('""','"')]:/^[A-Z$]+\d+(:[A-Z$]+\d+)?$/.test(v)?['r',v.replaceAll('$','')]:/[A-Za-z_]/.test(c)?['w',v.toUpperCase()]:v)}return o}
function P(s){let t=T(s),i=0;const j=v=>t[i]===v,Q=v=>{if(t[i]!==v)throw 0;i++},L=[['=','<>','<','>','<=','>='],'&','+-','*/','^'];
const e=k=>{let a=k<5?e(k+1):q();while(k<5&&typeof t[i]=='string'&&L[k].includes(t[i])){let o=t[i++];a={k:'b',o,a,b:e(k+1)}}return a};
const q=()=>{let a=u();while(j('%')){i++;a={k:'p',a}}return a};
const u=()=>{if(j('-')||j('+')){let o=t[i++];return{k:'u',o,a:u()}}return w()};
const w=()=>{let h=t[i++];if(!h)throw 0;if(h[0]=='n'||h[0]=='s')return{k:'l',v:h[1]};
if(h[0]=='r'){let z=h[1].split(':');if(z.length==1)return{k:'f',...C(z[0])};let a=C(z[0]),b=C(z[1]);return{k:'g',c1:Math.min(a.c,b.c),r1:Math.min(a.r,b.r),c2:Math.max(a.c,b.c),r2:Math.max(a.r,b.r)}}
if(h[0]=='w'){if(j('(')){i++;let a=[];if(!j(')')){a.push(e(0));while(j(',')){i++;a.push(e(0))}}Q(')');return{k:'c',n:h[1],a}}return{k:h[1]=='TRUE'||h[1]=='FALSE'?'l':'m',v:h[1]=='TRUE'?true:h[1]=='FALSE'?false:h[1]}}
if(h=='('){let a=e(0);Q(')');return a}throw 0};
let z=e(0);if(t[i])throw 0;return z}
function S(t){let c=[],at=new Map();
for(let l of t.split('\n')){if(!l)continue;let b=l.indexOf('\t'),f=l.slice(0,b),a=f.charCodeAt(0)-64,r=+f.slice(1),s=l.slice(b+1),e=s[0]=='=',x={ref:f,c:a,r,f:e};if(e)x.ast=P(s.slice(1));else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;c.push(x);at.set(K(a,r),x)}
const fs=c.filter(x=>x.f),dp=new Map();
for(let f of fs){let o=new Set();(function d(n){if(n.k=='f'){let y=at.get(K(n.c,n.r));if(y&&y.f)o.add(y)}else if(n.k=='g'){for(let y of fs)if(y.c>=n.c1&&y.c<=n.c2&&y.r>=n.r1&&y.r<=n.r2)o.add(y)}else for(let k in n){let v=n[k];if(v&&typeof v=='object')d(v)}})(f.ast);dp.set(f,[...o])}
let ci=new Set();
for(let f of fs){let s=new Set(dp.get(f)),q=[...s];while(q.length){let x=q.pop();if(x===f){ci.add(f);break}for(let y of dp.get(x))if(!s.has(y)){s.add(y);q.push(y)}}}
let m,u;
const fi=x=>Number.isFinite(x)?x:UE;
const a2n=v=>typeof v=='number'?v:v===null?0:G(v)?v:typeof v=='boolean'?v?1:0:(m=N.exec(v))?m[2]=='%'?+m[1]/100:+m[1]:VE;
const a2t=v=>typeof v=='string'?v:v===null?'':G(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+Number(v.toPrecision(15));
const a2b=v=>typeof v=='boolean'?v:G(v)?v:v===null?false:typeof v=='number'?v!==0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:VE;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{if(a===null)a=b===null?false:typeof b=='number'?0:typeof b=='string'?'':false;else if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;let r=rk(a),s=rk(b);if(r!==s)return r<s?-1:1;if(r==1){let x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}let x=+a,y=+b;return x<y?-1:x>y?1:0};
const rc=n=>n.k=='g'?n:n.k=='f'?{c1:n.c,r1:n.r,c2:n.c,r2:n.r}:null;
const cv=(c,r)=>{let x=at.get(K(c,r));if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return CE;if(x.v===undefined)x.v=ev(x.ast)??0;return x.v};
const co=q=>{let o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o};
const ns=a=>{let o=[];for(let x of a){let q=rc(x),vs=q?co(q):[a2n(ev(x))];for(let v of vs){if(G(v))return v;if(typeof v=='number')o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||G(x)||rk(x)!==rk(v))continue;let o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>G(v)?v:Math.trunc(v),ct=(a,l,h)=>a.length>=l&&a.length<=h,wn=(a,i)=>wh(a2n(ev(a[i])));
const sm=(a,d)=>{let x=ns(a);if(G(x))return x;if(d&&!x.length)return DE;return fi(x.reduce((p,v)=>p+v,0)/(d?x.length:1))};
const mm=(a,z)=>{let x=ns(a);if(G(x))return x;let m=x[0]??0;for(let v of x)m=z?v>m?v:m:v<m?v:m;return m};
function sd(a,l){if(!ct(a,1,2))return VE;let t=a2t(ev(a[0]));if(G(t))return t;let n=a.length==2?wn(a,1):1;if(G(n))return n;if(n<0)return VE;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(!ct(a,1,1))return VE;let n=a2n(ev(a[0]));if(G(n))return n;n=Math.floor(n);if(n<61||n>2958465)return UE;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const FN={
SUM:a=>sm(a,0),AVERAGE:a=>sm(a,1),MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of co(q))if(typeof v=='number')n++;continue}let v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!G(a2n(v))))n++}return n},
IF:a=>{if(!ct(a,2,3))return VE;let c=a2b(ev(a[0]));if(G(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))return VE;let v=ev(a[0]);if(G(v))return v;if(v===null)return AE;let q=rc(a[1]);if(!q)return VE;let l=wn(a,2);if(G(l))return l;let p=a.length==4?a2b(ev(a[3])):true;if(G(p))return p;if(l<1)return VE;if(l>q.c2-q.c1+1)return RE;let k=lk(v,co({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?AE:cv(q.c1+l-1,q.r1+k)},
INDEX:a=>{if(!ct(a,2,3))return VE;let q=rc(a[0]);if(!q)return VE;let r=wn(a,1);if(G(r))return r;let l=1;if(a.length==3){l=wn(a,2);if(G(l))return l}else if(q.r1==q.r2&&q.c2>q.c1){l=r;r=1}if(r<1||l<1)return VE;if(r>q.r2-q.r1+1||l>q.c2-q.c1+1)return RE;return cv(q.c1+l-1,q.r1+r-1)},
MATCH:a=>{if(!ct(a,2,3))return VE;let v=ev(a[0]);if(G(v))return v;if(v===null)return AE;let q=rc(a[1]);if(!q)return VE;let t=1;if(a.length==3){t=wn(a,2);if(G(t))return t;t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return AE;let k=lk(v,co(q),t);return k<0?AE:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?co(q):[ev(x)]){let t=a2t(v);if(G(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!ct(a,1,1))return VE;let t=a2t(ev(a[0]));return G(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return VE;let y=wn(a,0);if(G(y))return y;let m=wn(a,1);if(G(m))return m;let d=wn(a,2);if(G(d))return d;if(y<1900||y>9999)return UE;let s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465||s!==s?UE:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n.k){
case 'l':return n.v;
case 'f':return cv(n.c,n.r);
case 'g':return VE;
case 'm':return NE;
case 'u':{let v=ev(n.a);if(n.o=='+')return v;let x=a2n(v);return G(x)?x:x==0?0:-x}
case 'p':{let x=a2n(ev(n.a));return G(x)?x:x/100}
case 'c':{let f=FN[n.n];return f?f(n.a):NE}
case 'b':return bn(n.o,ev(n.a),ev(n.b))}}
function bn(o,a,b){if(o=='&'){let s=a2t(a);if(G(s))return s;let t=a2t(b);return G(t)?t:s+t}
if('=<>'.includes(o[0])){if(G(a))return a;if(G(b))return b;let r=od(a,b);return[r==0,r!=0,r<0,r>0,r<=0,r>=0][['=','<>','<','>','<=','>='].indexOf(o)]}
let x=a2n(a);if(G(x))return x;let y=a2n(b);if(G(y))return y;
if(o!='^')return o=='/'&&y==0?DE:fi(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y);
if(x==0&&y==0)return UE;if(x==0&&y<0)return DE;let p=Math.pow(x,y);return Number.isNaN(p)?UE:fi(p)}
return c.filter(x=>x.f).map(x=>[x.ref,cv(x.c,x.r)])}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let id of F.readdirSync(I).sort()){let o=S(F.readFileSync(I+'/'+id+'/workbook.txt','utf8'));F.mkdirSync(O+'/'+id,{recursive:true});F.writeFileSync(O+'/'+id+'/values.txt',o.map(([r,v])=>r+'\t'+(G(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v==0?0:v))+'\n').join(''))}

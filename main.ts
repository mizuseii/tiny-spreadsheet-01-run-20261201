import F from'node:fs';
const[VE,DE,RE,NE,AE,UE,CE]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));const G=v=>v?.e;
const N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const C=s=>({c:s.charCodeAt()-64,r:+s.slice(1)});
const T=s=>[...s.matchAll(/(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![\w.(]))|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),])/g)].map(m=>m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1)]:m[3]?['r',m[3].replaceAll('$','')]:m[4]||m[5]);
function S(t){let at={},fs=[];
for(let l of t.trim().split('\n')){let[f,s]=l.split('\t'),a=C(f),e=s[0]=='=',x={ref:f,c:a.c,r:a.r,f:e};x.w=e?T(s.slice(1)):s[0]=="'"?s.slice(1):{TRUE:!0,FALSE:!1}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);at[a.r*32+a.c]=x;if(e)fs.push(x)}
for(let f of fs){let o=new Set();for(let y of f.w){if(y[0]!='r')continue;let z=y[1].split(':'),a=C(z[0]);if(z.length==1){let g=at[a.r*32+a.c];if(g&&g.f)o.add(g)}else{let b=C(z[1]);for(let w of fs)if(w.c>=Math.min(a.c,b.c)&&w.c<=Math.max(a.c,b.c)&&w.r>=Math.min(a.r,b.r)&&w.r<=Math.max(a.r,b.r))o.add(w)}}f.dp=o}
for(let f of fs){let q=[...f.dp],s=new Set(q);while(q.length){let x=q.shift();if(x===f){f.ci=1;break}for(let y of x.dp)if(!s.has(y)){s.add(y);q.push(y)}}}
let m;
const L=[['=','<>','<','>','<=','>='],'&','+-','*/','^',[]];
const fi=x=>isFinite(x)?x:UE;
const rv=v=>v&&v.k=='g'?v.c1-v.c2|v.r1-v.r2?VE:cv(v.c1,v.r1):v;
const a2n=v=>(v=rv(v),typeof v=='number'?v:v===null?0:G(v)?v:typeof v=='boolean'?+v:(m=N.exec(v))?+m[1]/(m[2]?100:1):VE);
const a2t=v=>(v=rv(v),typeof v=='string'?v:v===null?'':G(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15));
const a2b=v=>(v=rv(v),typeof v=='boolean'?v:G(v)?v:v===null?!1:typeof v=='number'?v!==0:{TRUE:!0,FALSE:!1}[v.toUpperCase()]??VE);
const rk=v=>v===+v?0:v&&v.charAt?1:2;
const bl=(a,b)=>a===null?[0,'',!1][rk(b)]:a;
const od=(a,b)=>{a=bl(a,b);b=bl(b,a);let r=rk(a),s=rk(b);if(r-s)return r-s;if(r==1){let x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}let x=+a,y=+b;return x<y?-1:x>y?1:0};
const rc=n=>n&&n.k=='g'?n:null;
const cv=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x.f)return x.w;if(x.ci)return CE;if(x.v===undefined)x.v=rv(EV(x.w))??0;return x.v};
const co=(q,w)=>{let o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=(w?q.c1:q.c2);c++)o.push(cv(c,r));return o};
const ns=a=>{let o=[];for(let x of a){let q=rc(x),vs=q?co(q):[a2n(x)];for(let v of vs){if(G(v))return v;v===+v&&o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1,w=rk(v);for(let k=0;k<l.length;k++){let x=l[k];if(x===null||G(x)||rk(x)!==w)continue;let o=od(x,v),d=t?o*t<=0:o==0;if(d){if(t==0)return k;f=k}else if(t)break}return f};
const wn=(a,i)=>(m=a2n(a[i]),G(m)?m:Math.trunc(m)),ar=(a,l,h,f)=>a.length>=l&&a.length<=h?f(a):VE;
const ag=(a,d,z)=>{let x=ns(a);if(G(x))return x;if(z)return x.length?Math[z](...x):0;if(d&&!x.length)return DE;return fi(x.reduce((p,v)=>p+v,0)/(d?x.length:1))};
const fm=v=>({object:v.e,boolean:v?'TRUE':'FALSE',string:JSON.stringify(v),number:v||0})[typeof v];
function sd(a,l){return ar(a,1,2,a=>{let t=a2t(a[0]);if(G(t))return t;let n=a.length==2?wn(a,1):1;if(G(n))return n;if(n<0)return VE;return l?t.slice(0,n):n==0?'':t.slice(-n)})}
function pt(a,k){return ar(a,1,1,a=>{let n=a2n(a[0]);if(G(n))return n;n=Math.floor(n);if(n<61||n>2958465)return UE;return+new Date((n-25569)*864e5).toISOString().slice([0,5,8][k],[4,7,10][k])})}
const FN={
SUM:a=>ag(a,0,0),AVERAGE:a=>ag(a,1,0),MIN:a=>ag(a,0,'min'),MAX:a=>ag(a,0,'max'),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of co(q))v===+v&&n++;continue}x!=null&&!G(a2n(x))&&n++}return n},
IF:a=>ar(a,2,3,a=>{let c=a2b(a[0]);if(G(c))return c;return c?rv(a[1]):a.length==3?rv(a[2]):!1}),
VLOOKUP:a=>ar(a,3,4,a=>{let v=rv(a[0]);if(G(v))return v;if(v==null)return AE;let q=rc(a[1]);if(!q)return VE;let l=wn(a,2);if(G(l))return l;let p=a.length==4?a2b(a[3]):!0;if(G(p))return p;if(l<1)return VE;if(l>q.c2-q.c1+1)return RE;let k=lk(v,co(q,1),p?1:0);return k<0?AE:cv(q.c1+l-1,q.r1+k)}),
INDEX:a=>ar(a,2,3,a=>{let q=rc(a[0]);if(!q)return VE;let r=wn(a,1);if(G(r))return r;let l=1;if(a.length==3){l=wn(a,2);if(G(l))return l}else if(q.r1==q.r2&&q.c2>q.c1){l=r;r=1}if(r<1||l<1)return VE;if(r>q.r2-q.r1+1||l>q.c2-q.c1+1)return RE;return cv(q.c1+l-1,q.r1+r-1)}),
MATCH:a=>ar(a,2,3,a=>{let v=rv(a[0]);if(G(v))return v;if(v==null)return AE;let q=rc(a[1]);if(!q)return VE;let t=a.length==3?wn(a,2):1;if(G(t))return t;t=Math.sign(t);if(q.r1!=q.r2&&q.c1!=q.c2)return AE;let k=lk(v,co(q),t);return k<0?AE:k+1}),
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?co(q):[x]){let t=a2t(v);if(G(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>ar(a,1,1,a=>{let t=a2t(a[0]);return G(t)?t:t.length}),
DATE:a=>ar(a,3,3,a=>{let p=[];for(let i=0;i<3;i++){let v=wn(a,i);if(G(v))return v;p.push(v)}let[y,m,d]=p;if(y<1900||y>9999)return UE;let s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465||s!=s?UE:s}),
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ap=(o,a,b)=>{if(o=='&'){let s=a2t(a),t=a2t(b);if(G(s))return s;if(G(t))return t;return s+t}
if('=<>'.includes(o[0])){a=rv(a);b=rv(b);if(G(a))return a;if(G(b))return b;let r=od(a,b);return[r==0,r!=0,r<0,r>0,r<=0,r>=0][['=','<>','<','>','<=','>='].indexOf(o)]}
let x=a2n(a),y=a2n(b);if(G(x))return x;if(G(y))return y;
if(o!='^')return o=='/'&&y==0?DE:fi({'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o]);
if(x==0)return y==0?UE:y<0?DE:0;let p=x**y;return p!=p?UE:fi(p)};
function EV(tk){let i=0;const j=v=>tk[i]===v;
const E=k=>{let a=k<5?E(k+1):U();while(L[k].includes(tk[i]))a=ap(tk[i++],a,E(k+1));return a};
const U=()=>{if(j('-')||j('+')){let o=tk[i++],a=U();if(o=='+')return rv(a);let x=a2n(a);return G(x)?x:-x||0}let a=W();for(;j('%');i++){let x=a2n(a);a=G(x)?x:x/100}return a};
const W=()=>{let h=tk[i++];if(Array.isArray(h)){if(h[0]=='r'){let z=h[1].split(':'),a=C(z[0]),b=C(z[1]||z[0]);return{k:'g',c1:a.c<b.c?a.c:b.c,r1:a.r<b.r?a.r:b.r,c2:a.c>b.c?a.c:b.c,r2:a.r>b.r?a.r:b.r}}return h[1]}
if(h=='('){let a=E(0);i++;return a}
let u=h.toUpperCase();if(j('(')){i++;let a=[];for(;!j(')');i++){a.push(E(0));if(!j(','))break}i++;return(FN[u]||(()=>NE))(a)}
return{TRUE:!0,FALSE:!1}[u]??NE};
return E(0)}
return fs.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n')}
const E2=process.env,I=E2.MAKEFUN_INPUT_DIR??'/input',O=E2.MAKEFUN_OUTPUT_DIR??'/output';
for(let id of F.readdirSync(I)){F.mkdirSync(O+'/'+id,{recursive:true});F.writeFileSync(O+'/'+id+'/values.txt',S(F.readFileSync(I+'/'+id+'/workbook.txt','utf8')).join(''))}
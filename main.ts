import fs from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V1,NA,NU,D0,RF,NM,CI]='#VALUE! #N/A #NUM! #DIV/0! #REF! #NAME? #CIRC!'.split` `.map(e=>({e}));
const E=v=>v&&v.e,tn=v=>+v===v,ts=v=>v+''===v,tb=v=>v===!!v;
const th=e=>{throw e};
const F=x=>isFinite(x)?x:th(NU),R=v=>tn(v)?0:ts(v)?1:2;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const N=v=>tn(v)?v:v==null?0:E(v)?th(v):tb(v)?v?1:0:Array.isArray(v)?th(V1):(m=>m?+m[1]/(m[2]?100:1):th(V1))(NT.exec(v));
const T=v=>ts(v)?v:v==null?'':E(v)?th(v):tb(v)?v?'TRUE':'FALSE':Array.isArray(v)?th(V1):v.toPrecision(15)-0+'';
const B=v=>tb(v)?v:E(v)?th(v):v==null?false:tn(v)?v!=0:Array.isArray(v)?th(V1):/^TRUE$/i.test(v)?true:/^FALSE$/i.test(v)?false:th(V1);
const z=v=>tn(v)?0:ts(v)?'':false;
const C=(a,b)=>{a??=z(b);b??=z(a);const r=R(a),q=R(b);if(r-q)return Math.sign(r-q);if(r==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/yg;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rg=(a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
const KN=new Set('SUM AVERAGE MIN MAX COUNT VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' '));
const pa=s=>{const t=[...s.matchAll(K)];let i=0;const op=v=>t[i]?.[5]==v;
const bin=(n,o,f)=>()=>{let a=n(),u;while(o.includes(u=t[i]?.[5])){i++;a=f(u,a,n())}return a};
const pr=()=>{const m=t[i++];if(m[1])return m[1];if(m[2])return m[2]=='""'?'""':m[2].replace(/""/g,'\\"');if(m[3]){const p=m[3].replaceAll('$','').split(':'),a=at(p[0]);if(!p[1])return`V(${a[0]},${a[1]})`;return`[${rg(a,at(p[1]))}]`}if(m[4]){const w=m[4].toUpperCase();if(op('(')){i++;const a=[];for(;!op(')');i+=op(','))a.push(cm());i++;if(w=='IF')return`(B(${a[0]})?${a[1]}:${a[2]??'false'})`;return KN.has(w)?`${w}([${a}])`:`th(NM)`}return w=='TRUE'?'true':w=='FALSE'?'false':`th(NM)`}const x=cm();return i++,x};
const un=()=>op('-')?(i++,`-N(${un()})+0`):op('+')?(i++,un()):pr();
const pc=()=>{let a=un();for(;op('%');i++)a=`N(${a})/100`;return a};
const cm=bin(bin(bin(bin(bin(pc,'^',(p,a,b)=>`Y('${p}',N(${a}),N(${b}))`),'*/',(p,a,b)=>`Y('${p}',N(${a}),N(${b}))`),'+-',(p,a,b)=>`Y('${p}',N(${a}),N(${b}))`),'&',(p,a,b)=>`T(${a})+T(${b})`),'=<><=>=',(p,a,b)=>`C(${a},${b})${p=='='?'==0':p=='<>'?'!=0':p=='<'?'<0':p=='>'?'>0':p=='<='?'<=0':'>=0'}`);
return cm()};
const Y=(o,a,b)=>{if(o=='+')return F(a+b);if(o=='-')return F(a-b);if(o=='*')return F(a*b);if(o=='/'){if(b==0)th(D0);return F(a/b)}if(!a&&b<=0)th(b==0?NU:D0);return F(a**b)};
const wb=text=>{const cs={},fs=[];
for(const l of text.split`\n`)if(l){const[f,s]=l.split`\t`,[c,r]=at(f),x={ref:f,c,r};
s[0]=='='?(x.a=pa(s.slice(1)),x.s=s.slice(1),fs.push(x)):x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+\.?\d*$/.test(s)?+s:s;
cs[r*32+c]=x}
const dep=x=>{const o=[];for(const m of x.s.matchAll(K))if(m[3]){const p=m[3].replaceAll('$','').split(':'),a=at(p[0]),q=p[1]?rg(a,at(p[1])):[a[0],a[1],a[0],a[1]];for(let r2=q[1];r2<=q[3];r2++)for(let c2=q[0];c2<=q[2];c2++){const g=cs[r2*32+c2];if(g&&g.a)o.push(g)}}return o};
for(const f of fs)f.d=dep(f);
const ci=new Set();
for(const f of fs){const rc=(v,s)=>v.d.some(x=>x==f||!s.has(x)&&s.add(x)&&rc(x,s));rc(f,new Set())&&ci.add(f)}
const Vv=(c,r)=>{const x=cs[r*32+c];if(!x?.a)return x?.v??null;if(ci.has(x))return CI;if('v'in x)return x.v;try{return x.v=eval(x.a)}catch(e){return x.v=E(e)?e:V1}};
const V=(c,r)=>{const v=Vv(c,r);if(E(v))th(v);return v};
const cl=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let x=q[0];x<=q[2];)o.push(Vv(x++,r));return o};
const Q=n=>Array.isArray(n)?n:null;
const ns=a=>{const o=[];for(const n of a){const q=Q(n);for(const v of q?cl(q):[N(n)]){if(E(v))th(v);(!q||tn(v))&&o.push(v)}}return o};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||E(x)||R(x)-R(v))continue;const o=C(x,v);if(t==0){if(!o)return k;continue}if(t*o<1)f=k;else break}return f};
const Z=a=>Math.trunc(N(a));
const cc=(a,l,h)=>{if(a.length<l|a.length>h)th(V1)};
const sd=(a,l)=>{cc(a,1,2);const t=T(a[0]);const n=Z(a[1]??1);if(n<0)th(V1);return l?t.slice(0,n):t.slice(-n||1/0)};
const pt=(a,k)=>{cc(a,1,1);let n=Math.floor(N(a[0]));if(n<61|n>2958465)th(NU);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const gn=(a,f)=>f(ns(a));
const SUM=a=>gn(a,x=>F(x.reduce((a,b)=>a+b,0))),
AVERAGE=a=>gn(a,x=>x.length?F(x.reduce((a,b)=>a+b,0)/x.length):th(D0)),
MIN=a=>gn(a,x=>x.length?Math.min(...x):0),
MAX=a=>gn(a,x=>x.length?Math.max(...x):0),
COUNT=a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of cl(q))tn(v)&&n++}else if(tn(x)||tb(x)||ts(x)&&NT.test(x))n++}return n},
VLOOKUP=a=>{cc(a,3,4);const v=a[0];if(v==null)th(NA);const q=Q(a[1]);if(!q)th(V1);const c=Z(a[2]);const p=a.length<4||B(a[3]);if(c<1)th(V1);if(c>q[2]-q[0]+1)th(RF);const k=L(v,cl([q[0],q[1],q[0],q[3]]),+p);if(k<0)th(NA);return Vv(q[0]+c-1,q[1]+k)},
INDEX=a=>{cc(a,2,3);const q=Q(a[0]);if(!q)th(V1);let r=Z(a[1]);let c=Z(a[2]??1);if(a.length==2&&q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1|c<1)th(V1);if(r>q[3]-q[1]+1|c>q[2]-q[0]+1)th(RF);return Vv(q[0]+c-1,q[1]+r-1)},
MATCH=a=>{cc(a,2,3);const v=a[0];if(v==null)th(NA);const q=Q(a[1]);if(!q)th(V1);let t=Math.sign(Z(a[2]??1));if(q[3]-q[1]&&q[2]-q[0])th(NA);const k=L(v,cl(q),t);return k<0?th(NA):k+1},
CONCAT=a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?cl(q):[x])s+=T(v)}return s},
LEFT=a=>sd(a,1),RIGHT=a=>sd(a,0),
LEN=a=>{cc(a,1,1);return T(a[0]).length},
DATE=a=>{cc(a,3,3);const[y,m,d]=a.map(Z);if(y<1900|y>9999)th(NU);const s=(Date.UTC(y,m-1,d)+25569*864e5)/864e5;return s>60&&s<2958466?s:th(NU)},
YEAR=a=>pt(a,0),MONTH=a=>pt(a,1),DAY=a=>pt(a,2);
const fm=v=>E(v)?v.e:tb(v)?v?'TRUE':'FALSE':ts(v)?JSON.stringify(v):v+'';
return fs.map(x=>x.ref+'\t'+fm(Vv(x.c,x.r))+'\n').join``};
fs.readdirSync(I).forEach(id=>{const d=O+'/'+id;fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt')+''))});

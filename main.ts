import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V1,NA,NU,D0,RF,NM,CI]='#VALUE! #N/A #NUM! #DIV/0! #REF! #NAME? #CIRC!'.split` `.map(e=>({e}));
const E=v=>v&&v.e,tn=v=>+v===v,ts=v=>v+''===v,tb=v=>v===!!v;
const F=x=>isFinite(x)?x:NU,R=v=>tn(v)?0:ts(v)?1:2;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const N=v=>tn(v)?v:v==null?0:E(v)?v:tb(v)?v?1:0:(m=>m?+m[1]/(m[2]?100:1):V1)(NT.exec(v));
const T=v=>ts(v)?v:v==null?'':E(v)?v:tb(v)?v?'TRUE':'FALSE':v.toPrecision(15)-0+'';
const B=v=>tb(v)?v:E(v)?v:v==null?false:tn(v)?v!=0:/^TRUE$/i.test(v)?true:/^FALSE$/i.test(v)?false:V1;
const z=v=>tn(v)?0:ts(v)?'':false;
const C=(a,b)=>{a??=z(b);b??=z(a);const r=R(a),q=R(b);if(r-q)return Math.sign(r-q);if(r==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/yg;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const pa=s=>{const t=[...s.matchAll(K)];let i=0;const op=v=>t[i]?.[5]==v;
const bin=(n,o)=>()=>{let a=n(),u;while(o.includes(u=t[i]&&t[i][5]))a=['b',t[i++][5],[a,n()]];return a};
const pr=()=>{const m=t[i++];if(m[1])return['l',+m[1]];if(m[2])return['l',m[2].slice(1,-1).replace(/""/g,'"')];if(m[3]){const p=m[3].replaceAll('$','').split(':'),a=at(p[0]);if(!p[1])return['r',a[0],a[1],a[0],a[1]];const b=at(p[1]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}if(m[4]){const w=m[4].toUpperCase();if(op('(')){i++;const a=[];for(;!op(')');i+=op(','))a.push(cm());i++;return['f',w,a]}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['w',w]}const x=cm();return i++,x};
const un=()=>op('-')||op('+')?['n',t[i++][5],un()]:pr();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',0,a];return a};
const cm=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<> <= >=');
return cm()};
const wb=text=>{const cs={},fs=[];
for(const l of text.split`\n`)if(l){const[f,s]=l.split`\t`,[c,r]=at(f),x={ref:f,c,r};
s[0]=='='?(x.a=pa(s.slice(1)),fs.push(x)):x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+\.?\d*$/.test(s)?+s:s;
cs[r*32+c]=x}
const w=(n,o)=>{if(n[0]=='r'){const g=cs[n[2]*32+n[1]];if(g&&g.a)o.add(g)}else if(n[0]=='g'){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}else if(!'lw'.includes(n[0]))for(const a of 'bf'.includes(n[0])?n[2]:[n[2]])w(a,o)};
for(const f of fs){const o=new Set();w(f.a,o);f.d=o}
const ci=new Set();
for(const f of fs){const rc=(v,s)=>{for(const x of v.d)if(x==f||!s.has(x)&&s.add(x)&&rc(x,s))return 1;return 0};rc(f,new Set())&&ci.add(f)}
const Vv=(c,r)=>{const x=cs[r*32+c];if(!x||!x.a)return x?.v??null;if(ci.has(x))return CI;return x.v??(x.v=ev(x.a))};
const Q=n=>n.length==5?n.slice(1):null;
const cl=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;)o.push(Vv(x++,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=Q(n);for(const v of q?cl(q):[N(ev(n))]){if(E(v))return v;(!q||tn(v))&&o.push(v)}}return o};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||E(x)||R(x)-R(v))continue;const o=C(x,v);if(t==0){if(!o)return k;continue}if(t*o<1)f=k;else break}return f};
const Z=a=>{const v=N(ev(a));return E(v)?v:Math.trunc(v)};
const cc=(a,l,h)=>a.length<l|a.length>h?V1:0;
const sd=(a,l)=>{if(cc(a,1,2))return V1;const t=T(ev(a[0]));if(E(t))return t;const n=Z(a[1]||['l',1]);if(E(n))return n;if(n<0)return V1;return l?t.slice(0,n):t.slice(-n||1/0)};
const pt=(a,k)=>{if(cc(a,1,1))return V1;let n=N(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61|n>2958465)return NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const gn=(a,f)=>{const x=ns(a);return E(x)?x:f(x)};
const G={__proto__:null,
SUM:a=>gn(a,x=>F(x.reduce((a,b)=>a+b,0))),
AVERAGE:a=>gn(a,x=>x.length?F(x.reduce((a,b)=>a+b,0)/x.length):D0),
MIN:a=>gn(a,x=>x.length?Math.min(...x):0),
MAX:a=>gn(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of cl(q))tn(v)&&n++}else{const v=ev(x);if(tn(v)||tb(v)||ts(v)&&tn(N(v)))n++}}return n},
IF:a=>{if(cc(a,2,3))return V1;const c=B(ev(a[0]));if(E(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(cc(a,3,4))return V1;const v=ev(a[0]);if(E(v)||v==null)return E(v)?v:NA;const q=Q(a[1]);if(!q)return V1;const c=Z(a[2]);if(E(c))return c;const p=a.length<4||B(ev(a[3]));if(E(p))return p;if(c<1)return V1;if(c>q[2]-q[0]+1)return RF;const k=L(v,cl([q[0],q[1],q[0],q[3]]),+p);if(k<0)return NA;return Vv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(cc(a,2,3))return V1;const q=Q(a[0]);if(!q)return V1;let r=Z(a[1]);if(E(r))return r;let c=Z(a[2]||['l',1]);if(E(c))return c;if(a.length==2&&q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1|c<1)return V1;if(r>q[3]-q[1]+1|c>q[2]-q[0]+1)return RF;return Vv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(cc(a,2,3))return V1;const v=ev(a[0]);if(E(v)||v==null)return E(v)?v:NA;const q=Q(a[1]);if(!q)return V1;let t=Z(a[2]||['l',1]);if(E(t))return t;t=Math.sign(t);if(q[3]-q[1]&&q[2]-q[0])return NA;const k=L(v,cl(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?cl(q):[ev(x)]){if(E(T(v)))return T(v);s+=T(v)}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(cc(a,1,1))return V1;const t=T(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{if(cc(a,3,3))return V1;const p=a.map(Z),e=p.find(E);if(e)return e;const[y,m,d]=p;if(y<1900|y>9999)return NU;const s=(Date.UTC(y,m-1,d)+25569*864e5)/864e5;return s>60&&s<2958466?s:NU},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bn=(o,a,b)=>{if(o=='&'){const s=T(a),t=T(b);return E(s)?s:E(t)?t:s+t}if('=<> <= >='.includes(o)){if(E(a))return a;if(E(b))return b;const c=C(a,b);return({'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0})[o]}const x=N(a),y=N(b);if(E(x))return x;if(E(y))return y;if('+-*'.includes(o))return F(o=='+'?x+y:o=='-'?x-y:x*y);if(o=='/')return y==0?D0:F(x/y);if(!x&&y<=0)return y==0?NU:D0;return(a=x**y)!=a?NU:F(a)};
const ev=n=>{switch(n[0]){case'l':return n[1];case'r':return Vv(n[1],n[2]);case'g':return V1;case'w':return NM;case'n':{if(n[1]=='+')return ev(n[2]);const x=N(ev(n[2]));return E(x)?x:-x||0}case'p':{const x=N(ev(n[2]));return E(x)?x:x/100}case'f':return(G[n[1]]||(_=>NM))(n[2]);default:return bn(n[1],ev(n[2][0]),ev(n[2][1]))}};
const fm=v=>E(v)?v.e:tb(v)?v?'TRUE':'FALSE':ts(v)?JSON.stringify(v):String(v);
return fs.map(x=>x.ref+'\t'+fm(Vv(x.c,x.r))+'\n').join``};
fs.readdirSync(I).forEach(id=>{const d=O+'/'+id;fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt')+''))});

import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output',fl=Math.floor,EP=-22091616e5;let m;
const E=c=>({e:c}),isE=v=>v?.e,J=v=>typeof v==='number';
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(s){const t=[];let m,i=0;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v,LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^'],[]];
const pr=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(z=>[z.charCodeAt(0)-64,+z.slice(1)]);return['g',[p[0],p[1],q[0],q[1]],p===q];}
if(x[4]){const w=x[4];if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(ex(0));i++;return['f',w,a];}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['w'];}
const e=ex(0);i++;return e;};
const un=()=>{let a=op('-')||op('+')?['n',t[i++][5],un()]:pr();for(;op('%');i++)a=['p',a];return a;};
const ex=p=>{let a=p>4?un():ex(p+1);while(t[i]&&LV[p].includes(t[i][5]))a=['b',t[i++][5],a,ex(p+1)];return a;};
return ex(0);}
const serial=(y,m,d)=>(Date.UTC(y,m-1,d)-EP)/864e5;
function wb(t){const C=new Map(),L=[];
for(const l of t.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),x={c:f.charCodeAt(0)-64,r:+f.slice(1),ref:f};
if(s[0]==='='){x.a=ps(s.slice(1));L.push(x);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?[\d.]+$/.test(s)?+s:s;C.set(x.r*32+x.c,x);}
const cyc=new Set(),st=[];
const gv=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(cyc.has(x))return E('#CIRC!');if(st.includes(x)){for(const y of st.slice(st.indexOf(x)))cyc.add(y);return E('#CIRC!');}if('v' in x)return x.v;st.push(x);const v=ev(x.a);st.pop();x.v=v??0;return x.v;};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>J(v)?v:v===null?0:isE(v)?v:typeof v==='boolean'?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:E('#VALUE!');
const T=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:J(v)?!!v:/^true$/i.test(v)?true:/^false$/i.test(v)?false:E('#VALUE!');
const rk=v=>J(v)?0:typeof v==='string'?1:2;
const nz=(v,o)=>v===null?(typeof o==='number'?0:typeof o==='string'?'':false):v;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return(x>y)-(x<y);if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return(l>m)-(l<m);}return(a>b)-(a<b);};
const rc=n=>n[0]==='g'?n[1]:null;
const sR=(n,c,r)=>n[0]==='g'?n[1][0]<=c&&c<=n[1][2]&&n[1][1]<=r&&r<=n[1][3]:n[0]==='f'?n[2].some(x=>sR(x,c,r)):n[0]==='b'?sR(n[2],c,r)||sR(n[3],c,r):n[0]==='n'||n[0]==='p'?sR(n[n[0]==='p'?1:2],c,r):false;
const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o;};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of cells(q)){if(isE(v))return v;if(J(v))o.push(v);}else{const v=N(ev(n));if(isE(v))return v;o.push(v);}}return o;};
const wh=v=>isE(v)?v:Math.trunc(v),rq=(a,i)=>rc(a[i])||0;
const look=(v,l,t)=>{let f=-1;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==r)continue;const o=ord(x,v);if(!t){if(!o)return k;continue;}if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const ag=(a,f)=>{const x=nums(a);return isE(x)?x:f(x);};
const F={SUM:a=>ag(a,x=>x.reduce((s,y)=>s+y,0)),AVERAGE:a=>ag(a,x=>x.length?x.reduce((s,y)=>s+y,0)/x.length:E('#DIV/0!')),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cells(q))if(J(v))n++;}else{const v=ev(x);if(J(v))n++;else if(typeof v==='boolean'||(typeof v==='string'&&!isE(N(v))))n++;}}return n;},IF:a=>{const c=B(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},VLOOKUP:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return E('#N/A');const q=rq(a,1);if(!q)return E('#VALUE!');const c=wh(N(ev(a[2])));if(isE(c))return c;const p=a.length===4?B(ev(a[3])):true;if(isE(p))return p;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');const k=look(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E('#N/A'):gv(q[0]+c-1,q[1]+k);},INDEX:a=>{const q=rq(a,0);if(!q)return E('#VALUE!');let r=wh(N(ev(a[1])));if(isE(r))return r;let c=1;if(a.length===3){c=wh(N(ev(a[2])));if(isE(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return gv(q[0]+c-1,q[1]+r-1);},MATCH:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return E('#N/A');const q=rq(a,1);if(!q)return E('#VALUE!');let t=1;if(a.length===3){t=wh(N(ev(a[2])));if(isE(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return E('#N/A');const k=look(v,cells(q),t);return k<0?E('#N/A'):k+1;},CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cells(q):[ev(n)]){const t=T(v);if(isE(t))return t;s+=t;}}return s;},LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>{const t=T(ev(a[0]));return isE(t)?t:t.length;},DATE:a=>{const p=[];for(const n of a){const x=wh(N(ev(n)));if(isE(x))return x;p.push(x);}const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const M=y*12+m-1,yy=fl(M/12);return serial(yy,M-yy*12+1,1)+d-1;},YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){const t=T(ev(a[0]));if(isE(t))return t;const n=a.length===2?wh(N(ev(a[1]))):1;if(isE(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n?t.slice(-n):'';}
function part(a,k){let n=N(ev(a[0]));if(isE(n))return n;n=fl(n);const q=new Date(EP+n*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][k];}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?gv(n[1][0],n[1][1]):E('#VALUE!');if(k==='w')return E('#NAME?');if(k==='n'){const v=ev(n[2]),x=N(v);return n[1]==='+'?v:isE(x)?x:-x;}if(k==='p'){const x=N(ev(n[1]));return isE(x)?x:x/100;}if(k==='f'){const f=F[n[1]];return f?f(n[2]):E('#NAME?');}return bn(n[1],ev(n[2]),ev(n[3]));}
function bn(op,a,b){if(op==='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t;}if(op.includes('=')||op==='<'||op==='>'||op==='<>' ){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;if(op==='/'){const z=x/y;return y===0?E('#DIV/0!'):isFinite(z)?z:E('#NUM!');}if(op==='^'){if(x===0&&y===0)return E('#NUM!');if(x===0&&y<0)return E('#DIV/0!');const p=x**y;return isFinite(p)?p:E('#NUM!');}const z=op==='+'?x+y:op==='-'?x-y:x*y;return isFinite(z)?z:E('#NUM!');}
const fmt=v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);
for(const x of L)if(sR(x.a,x.c,x.r))cyc.add(x);
return L.map(x=>`${x.ref}\t${fmt(gv(x.c,x.r))}\n`).join('');}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}

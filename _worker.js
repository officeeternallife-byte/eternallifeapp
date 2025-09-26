var vt=Object.defineProperty;var Me=e=>{throw TypeError(e)};var kt=(e,t,a)=>t in e?vt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a;var g=(e,t,a)=>kt(e,typeof t!="symbol"?t+"":t,a),Pe=(e,t,a)=>t.has(e)||Me("Cannot "+a);var i=(e,t,a)=>(Pe(e,t,"read from private field"),a?a.call(e):t.get(e)),m=(e,t,a)=>t.has(e)?Me("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),f=(e,t,a,s)=>(Pe(e,t,"write to private field"),s?s.call(e,a):t.set(e,a),a),b=(e,t,a)=>(Pe(e,t,"access private method"),a);var Le=(e,t,a,s)=>({set _(r){f(e,t,r,a)},get _(){return i(e,t,s)}});var He=(e,t,a)=>(s,r)=>{let n=-1;return o(0);async function o(c){if(c<=n)throw new Error("next() called multiple times");n=c;let l,d=!1,u;if(e[c]?(u=e[c][0][0],s.req.routeIndex=c):u=c===e.length&&r||void 0,u)try{l=await u(s,()=>o(c+1))}catch(h){if(h instanceof Error&&t)s.error=h,l=await t(h,s),d=!0;else throw h}else s.finalized===!1&&a&&(l=await a(s));return l&&(s.finalized===!1||d)&&(s.res=l),s}},jt=Symbol(),Et=async(e,t=Object.create(null))=>{const{all:a=!1,dot:s=!1}=t,n=(e instanceof rt?e.raw.headers:e.headers).get("Content-Type");return n!=null&&n.startsWith("multipart/form-data")||n!=null&&n.startsWith("application/x-www-form-urlencoded")?zt(e,{all:a,dot:s}):{}};async function zt(e,t){const a=await e.formData();return a?Rt(a,t):{}}function Rt(e,t){const a=Object.create(null);return e.forEach((s,r)=>{t.all||r.endsWith("[]")?At(a,r,s):a[r]=s}),t.dot&&Object.entries(a).forEach(([s,r])=>{s.includes(".")&&(Tt(a,s,r),delete a[s])}),a}var At=(e,t,a)=>{e[t]!==void 0?Array.isArray(e[t])?e[t].push(a):e[t]=[e[t],a]:t.endsWith("[]")?e[t]=[a]:e[t]=a},Tt=(e,t,a)=>{let s=e;const r=t.split(".");r.forEach((n,o)=>{o===r.length-1?s[n]=a:((!s[n]||typeof s[n]!="object"||Array.isArray(s[n])||s[n]instanceof File)&&(s[n]=Object.create(null)),s=s[n])})},Ye=e=>{const t=e.split("/");return t[0]===""&&t.shift(),t},St=e=>{const{groups:t,path:a}=Pt(e),s=Ye(a);return Ct(s,t)},Pt=e=>{const t=[];return e=e.replace(/\{[^}]+\}/g,(a,s)=>{const r=`@${s}`;return t.push([r,a]),r}),{groups:t,path:e}},Ct=(e,t)=>{for(let a=t.length-1;a>=0;a--){const[s]=t[a];for(let r=e.length-1;r>=0;r--)if(e[r].includes(s)){e[r]=e[r].replace(s,t[a][1]);break}}return e},ke={},Ot=(e,t)=>{if(e==="*")return"*";const a=e.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);if(a){const s=`${e}#${t}`;return ke[s]||(a[2]?ke[s]=t&&t[0]!==":"&&t[0]!=="*"?[s,a[1],new RegExp(`^${a[2]}(?=/${t})`)]:[e,a[1],new RegExp(`^${a[2]}$`)]:ke[s]=[e,a[1],!0]),ke[s]}return null},Ie=(e,t)=>{try{return t(e)}catch{return e.replace(/(?:%[0-9A-Fa-f]{2})+/g,a=>{try{return t(a)}catch{return a}})}},Nt=e=>Ie(e,decodeURI),et=e=>{const t=e.url,a=t.indexOf("/",t.charCodeAt(9)===58?13:8);let s=a;for(;s<t.length;s++){const r=t.charCodeAt(s);if(r===37){const n=t.indexOf("?",s),o=t.slice(a,n===-1?void 0:n);return Nt(o.includes("%25")?o.replace(/%25/g,"%2525"):o)}else if(r===63)break}return t.slice(a,s)},_t=e=>{const t=et(e);return t.length>1&&t.at(-1)==="/"?t.slice(0,-1):t},ae=(e,t,...a)=>(a.length&&(t=ae(t,...a)),`${(e==null?void 0:e[0])==="/"?"":"/"}${e}${t==="/"?"":`${(e==null?void 0:e.at(-1))==="/"?"":"/"}${(t==null?void 0:t[0])==="/"?t.slice(1):t}`}`),tt=e=>{if(e.charCodeAt(e.length-1)!==63||!e.includes(":"))return null;const t=e.split("/"),a=[];let s="";return t.forEach(r=>{if(r!==""&&!/\:/.test(r))s+="/"+r;else if(/\:/.test(r))if(/\?/.test(r)){a.length===0&&s===""?a.push("/"):a.push(s);const n=r.replace("?","");s+="/"+n,a.push(s)}else s+="/"+r}),a.filter((r,n,o)=>o.indexOf(r)===n)},Ce=e=>/[%+]/.test(e)?(e.indexOf("+")!==-1&&(e=e.replace(/\+/g," ")),e.indexOf("%")!==-1?Ie(e,st):e):e,at=(e,t,a)=>{let s;if(!a&&t&&!/[%+]/.test(t)){let o=e.indexOf(`?${t}`,8);for(o===-1&&(o=e.indexOf(`&${t}`,8));o!==-1;){const c=e.charCodeAt(o+t.length+1);if(c===61){const l=o+t.length+2,d=e.indexOf("&",l);return Ce(e.slice(l,d===-1?void 0:d))}else if(c==38||isNaN(c))return"";o=e.indexOf(`&${t}`,o+1)}if(s=/[%+]/.test(e),!s)return}const r={};s??(s=/[%+]/.test(e));let n=e.indexOf("?",8);for(;n!==-1;){const o=e.indexOf("&",n+1);let c=e.indexOf("=",n);c>o&&o!==-1&&(c=-1);let l=e.slice(n+1,c===-1?o===-1?void 0:o:c);if(s&&(l=Ce(l)),n=o,l==="")continue;let d;c===-1?d="":(d=e.slice(c+1,o===-1?void 0:o),s&&(d=Ce(d))),a?(r[l]&&Array.isArray(r[l])||(r[l]=[]),r[l].push(d)):r[l]??(r[l]=d)}return t?r[t]:r},It=at,Dt=(e,t)=>at(e,t,!0),st=decodeURIComponent,We=e=>Ie(e,st),ne,T,H,nt,it,Ne,$,Be,rt=(Be=class{constructor(e,t="/",a=[[]]){m(this,H);g(this,"raw");m(this,ne);m(this,T);g(this,"routeIndex",0);g(this,"path");g(this,"bodyCache",{});m(this,$,e=>{const{bodyCache:t,raw:a}=this,s=t[e];if(s)return s;const r=Object.keys(t)[0];return r?t[r].then(n=>(r==="json"&&(n=JSON.stringify(n)),new Response(n)[e]())):t[e]=a[e]()});this.raw=e,this.path=t,f(this,T,a),f(this,ne,{})}param(e){return e?b(this,H,nt).call(this,e):b(this,H,it).call(this)}query(e){return It(this.url,e)}queries(e){return Dt(this.url,e)}header(e){if(e)return this.raw.headers.get(e)??void 0;const t={};return this.raw.headers.forEach((a,s)=>{t[s]=a}),t}async parseBody(e){var t;return(t=this.bodyCache).parsedBody??(t.parsedBody=await Et(this,e))}json(){return i(this,$).call(this,"text").then(e=>JSON.parse(e))}text(){return i(this,$).call(this,"text")}arrayBuffer(){return i(this,$).call(this,"arrayBuffer")}blob(){return i(this,$).call(this,"blob")}formData(){return i(this,$).call(this,"formData")}addValidatedData(e,t){i(this,ne)[e]=t}valid(e){return i(this,ne)[e]}get url(){return this.raw.url}get method(){return this.raw.method}get[jt](){return i(this,T)}get matchedRoutes(){return i(this,T)[0].map(([[,e]])=>e)}get routePath(){return i(this,T)[0].map(([[,e]])=>e)[this.routeIndex].path}},ne=new WeakMap,T=new WeakMap,H=new WeakSet,nt=function(e){const t=i(this,T)[0][this.routeIndex][1][e],a=b(this,H,Ne).call(this,t);return a?/\%/.test(a)?We(a):a:void 0},it=function(){const e={},t=Object.keys(i(this,T)[0][this.routeIndex][1]);for(const a of t){const s=b(this,H,Ne).call(this,i(this,T)[0][this.routeIndex][1][a]);s&&typeof s=="string"&&(e[a]=/\%/.test(s)?We(s):s)}return e},Ne=function(e){return i(this,T)[1]?i(this,T)[1][e]:e},$=new WeakMap,Be),Mt={Stringify:1},ot=async(e,t,a,s,r)=>{typeof e=="object"&&!(e instanceof String)&&(e instanceof Promise||(e=e.toString()),e instanceof Promise&&(e=await e));const n=e.callbacks;return n!=null&&n.length?(r?r[0]+=e:r=[e],Promise.all(n.map(c=>c({phase:t,buffer:r,context:s}))).then(c=>Promise.all(c.filter(Boolean).map(l=>ot(l,t,!1,s,r))).then(()=>r[0]))):Promise.resolve(e)},Lt="text/plain; charset=UTF-8",Oe=(e,t)=>({"Content-Type":e,...t}),me,be,I,ie,D,R,xe,oe,le,J,we,ye,q,se,Ue,Ht=(Ue=class{constructor(e,t){m(this,q);m(this,me);m(this,be);g(this,"env",{});m(this,I);g(this,"finalized",!1);g(this,"error");m(this,ie);m(this,D);m(this,R);m(this,xe);m(this,oe);m(this,le);m(this,J);m(this,we);m(this,ye);g(this,"render",(...e)=>(i(this,oe)??f(this,oe,t=>this.html(t)),i(this,oe).call(this,...e)));g(this,"setLayout",e=>f(this,xe,e));g(this,"getLayout",()=>i(this,xe));g(this,"setRenderer",e=>{f(this,oe,e)});g(this,"header",(e,t,a)=>{this.finalized&&f(this,R,new Response(i(this,R).body,i(this,R)));const s=i(this,R)?i(this,R).headers:i(this,J)??f(this,J,new Headers);t===void 0?s.delete(e):a!=null&&a.append?s.append(e,t):s.set(e,t)});g(this,"status",e=>{f(this,ie,e)});g(this,"set",(e,t)=>{i(this,I)??f(this,I,new Map),i(this,I).set(e,t)});g(this,"get",e=>i(this,I)?i(this,I).get(e):void 0);g(this,"newResponse",(...e)=>b(this,q,se).call(this,...e));g(this,"body",(e,t,a)=>b(this,q,se).call(this,e,t,a));g(this,"text",(e,t,a)=>!i(this,J)&&!i(this,ie)&&!t&&!a&&!this.finalized?new Response(e):b(this,q,se).call(this,e,t,Oe(Lt,a)));g(this,"json",(e,t,a)=>b(this,q,se).call(this,JSON.stringify(e),t,Oe("application/json",a)));g(this,"html",(e,t,a)=>{const s=r=>b(this,q,se).call(this,r,t,Oe("text/html; charset=UTF-8",a));return typeof e=="object"?ot(e,Mt.Stringify,!1,{}).then(s):s(e)});g(this,"redirect",(e,t)=>{const a=String(e);return this.header("Location",/[^\x00-\xFF]/.test(a)?encodeURI(a):a),this.newResponse(null,t??302)});g(this,"notFound",()=>(i(this,le)??f(this,le,()=>new Response),i(this,le).call(this,this)));f(this,me,e),t&&(f(this,D,t.executionCtx),this.env=t.env,f(this,le,t.notFoundHandler),f(this,ye,t.path),f(this,we,t.matchResult))}get req(){return i(this,be)??f(this,be,new rt(i(this,me),i(this,ye),i(this,we))),i(this,be)}get event(){if(i(this,D)&&"respondWith"in i(this,D))return i(this,D);throw Error("This context has no FetchEvent")}get executionCtx(){if(i(this,D))return i(this,D);throw Error("This context has no ExecutionContext")}get res(){return i(this,R)||f(this,R,new Response(null,{headers:i(this,J)??f(this,J,new Headers)}))}set res(e){if(i(this,R)&&e){e=new Response(e.body,e);for(const[t,a]of i(this,R).headers.entries())if(t!=="content-type")if(t==="set-cookie"){const s=i(this,R).headers.getSetCookie();e.headers.delete("set-cookie");for(const r of s)e.headers.append("set-cookie",r)}else e.headers.set(t,a)}f(this,R,e),this.finalized=!0}get var(){return i(this,I)?Object.fromEntries(i(this,I)):{}}},me=new WeakMap,be=new WeakMap,I=new WeakMap,ie=new WeakMap,D=new WeakMap,R=new WeakMap,xe=new WeakMap,oe=new WeakMap,le=new WeakMap,J=new WeakMap,we=new WeakMap,ye=new WeakMap,q=new WeakSet,se=function(e,t,a){const s=i(this,R)?new Headers(i(this,R).headers):i(this,J)??new Headers;if(typeof t=="object"&&"headers"in t){const n=t.headers instanceof Headers?t.headers:new Headers(t.headers);for(const[o,c]of n)o.toLowerCase()==="set-cookie"?s.append(o,c):s.set(o,c)}if(a)for(const[n,o]of Object.entries(a))if(typeof o=="string")s.set(n,o);else{s.delete(n);for(const c of o)s.append(n,c)}const r=typeof t=="number"?t:(t==null?void 0:t.status)??i(this,ie);return new Response(e,{status:r,headers:s})},Ue),v="ALL",Wt="all",$t=["get","post","put","delete","options","patch"],lt="Can not add a route since the matcher is already built.",ct=class extends Error{},qt="__COMPOSED_HANDLER",Ft=e=>e.text("404 Not Found",404),$e=(e,t)=>{if("getResponse"in e){const a=e.getResponse();return t.newResponse(a.body,a)}return console.error(e),t.text("Internal Server Error",500)},S,k,ut,P,G,je,Ee,Ke,dt=(Ke=class{constructor(t={}){m(this,k);g(this,"get");g(this,"post");g(this,"put");g(this,"delete");g(this,"options");g(this,"patch");g(this,"all");g(this,"on");g(this,"use");g(this,"router");g(this,"getPath");g(this,"_basePath","/");m(this,S,"/");g(this,"routes",[]);m(this,P,Ft);g(this,"errorHandler",$e);g(this,"onError",t=>(this.errorHandler=t,this));g(this,"notFound",t=>(f(this,P,t),this));g(this,"fetch",(t,...a)=>b(this,k,Ee).call(this,t,a[1],a[0],t.method));g(this,"request",(t,a,s,r)=>t instanceof Request?this.fetch(a?new Request(t,a):t,s,r):(t=t.toString(),this.fetch(new Request(/^https?:\/\//.test(t)?t:`http://localhost${ae("/",t)}`,a),s,r)));g(this,"fire",()=>{addEventListener("fetch",t=>{t.respondWith(b(this,k,Ee).call(this,t.request,t,void 0,t.request.method))})});[...$t,Wt].forEach(n=>{this[n]=(o,...c)=>(typeof o=="string"?f(this,S,o):b(this,k,G).call(this,n,i(this,S),o),c.forEach(l=>{b(this,k,G).call(this,n,i(this,S),l)}),this)}),this.on=(n,o,...c)=>{for(const l of[o].flat()){f(this,S,l);for(const d of[n].flat())c.map(u=>{b(this,k,G).call(this,d.toUpperCase(),i(this,S),u)})}return this},this.use=(n,...o)=>(typeof n=="string"?f(this,S,n):(f(this,S,"*"),o.unshift(n)),o.forEach(c=>{b(this,k,G).call(this,v,i(this,S),c)}),this);const{strict:s,...r}=t;Object.assign(this,r),this.getPath=s??!0?t.getPath??et:_t}route(t,a){const s=this.basePath(t);return a.routes.map(r=>{var o;let n;a.errorHandler===$e?n=r.handler:(n=async(c,l)=>(await He([],a.errorHandler)(c,()=>r.handler(c,l))).res,n[qt]=r.handler),b(o=s,k,G).call(o,r.method,r.path,n)}),this}basePath(t){const a=b(this,k,ut).call(this);return a._basePath=ae(this._basePath,t),a}mount(t,a,s){let r,n;s&&(typeof s=="function"?n=s:(n=s.optionHandler,s.replaceRequest===!1?r=l=>l:r=s.replaceRequest));const o=n?l=>{const d=n(l);return Array.isArray(d)?d:[d]}:l=>{let d;try{d=l.executionCtx}catch{}return[l.env,d]};r||(r=(()=>{const l=ae(this._basePath,t),d=l==="/"?0:l.length;return u=>{const h=new URL(u.url);return h.pathname=h.pathname.slice(d)||"/",new Request(h,u)}})());const c=async(l,d)=>{const u=await a(r(l.req.raw),...o(l));if(u)return u;await d()};return b(this,k,G).call(this,v,ae(t,"*"),c),this}},S=new WeakMap,k=new WeakSet,ut=function(){const t=new dt({router:this.router,getPath:this.getPath});return t.errorHandler=this.errorHandler,f(t,P,i(this,P)),t.routes=this.routes,t},P=new WeakMap,G=function(t,a,s){t=t.toUpperCase(),a=ae(this._basePath,a);const r={basePath:this._basePath,path:a,method:t,handler:s};this.router.add(t,a,[s,r]),this.routes.push(r)},je=function(t,a){if(t instanceof Error)return this.errorHandler(t,a);throw t},Ee=function(t,a,s,r){if(r==="HEAD")return(async()=>new Response(null,await b(this,k,Ee).call(this,t,a,s,"GET")))();const n=this.getPath(t,{env:s}),o=this.router.match(r,n),c=new Ht(t,{path:n,matchResult:o,env:s,executionCtx:a,notFoundHandler:i(this,P)});if(o[0].length===1){let d;try{d=o[0][0][0][0](c,async()=>{c.res=await i(this,P).call(this,c)})}catch(u){return b(this,k,je).call(this,u,c)}return d instanceof Promise?d.then(u=>u||(c.finalized?c.res:i(this,P).call(this,c))).catch(u=>b(this,k,je).call(this,u,c)):d??i(this,P).call(this,c)}const l=He(o[0],this.errorHandler,i(this,P));return(async()=>{try{const d=await l(c);if(!d.finalized)throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");return d.res}catch(d){return b(this,k,je).call(this,d,c)}})()},Ke),Re="[^/]+",ge=".*",pe="(?:|/.*)",re=Symbol(),Bt=new Set(".\\+*[^]$()");function Ut(e,t){return e.length===1?t.length===1?e<t?-1:1:-1:t.length===1||e===ge||e===pe?1:t===ge||t===pe?-1:e===Re?1:t===Re?-1:e.length===t.length?e<t?-1:1:t.length-e.length}var Q,Z,C,Ge,_e=(Ge=class{constructor(){m(this,Q);m(this,Z);m(this,C,Object.create(null))}insert(t,a,s,r,n){if(t.length===0){if(i(this,Q)!==void 0)throw re;if(n)return;f(this,Q,a);return}const[o,...c]=t,l=o==="*"?c.length===0?["","",ge]:["","",Re]:o==="/*"?["","",pe]:o.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);let d;if(l){const u=l[1];let h=l[2]||Re;if(u&&l[2]&&(h===".*"||(h=h.replace(/^\((?!\?:)(?=[^)]+\)$)/,"(?:"),/\((?!\?:)/.test(h))))throw re;if(d=i(this,C)[h],!d){if(Object.keys(i(this,C)).some(p=>p!==ge&&p!==pe))throw re;if(n)return;d=i(this,C)[h]=new _e,u!==""&&f(d,Z,r.varIndex++)}!n&&u!==""&&s.push([u,i(d,Z)])}else if(d=i(this,C)[o],!d){if(Object.keys(i(this,C)).some(u=>u.length>1&&u!==ge&&u!==pe))throw re;if(n)return;d=i(this,C)[o]=new _e}d.insert(c,a,s,r,n)}buildRegExpStr(){const a=Object.keys(i(this,C)).sort(Ut).map(s=>{const r=i(this,C)[s];return(typeof i(r,Z)=="number"?`(${s})@${i(r,Z)}`:Bt.has(s)?`\\${s}`:s)+r.buildRegExpStr()});return typeof i(this,Q)=="number"&&a.unshift(`#${i(this,Q)}`),a.length===0?"":a.length===1?a[0]:"(?:"+a.join("|")+")"}},Q=new WeakMap,Z=new WeakMap,C=new WeakMap,Ge),Ae,ve,Ve,Kt=(Ve=class{constructor(){m(this,Ae,{varIndex:0});m(this,ve,new _e)}insert(e,t,a){const s=[],r=[];for(let o=0;;){let c=!1;if(e=e.replace(/\{[^}]+\}/g,l=>{const d=`@\\${o}`;return r[o]=[d,l],o++,c=!0,d}),!c)break}const n=e.match(/(?::[^\/]+)|(?:\/\*$)|./g)||[];for(let o=r.length-1;o>=0;o--){const[c]=r[o];for(let l=n.length-1;l>=0;l--)if(n[l].indexOf(c)!==-1){n[l]=n[l].replace(c,r[o][1]);break}}return i(this,ve).insert(n,t,s,i(this,Ae),a),s}buildRegExp(){let e=i(this,ve).buildRegExpStr();if(e==="")return[/^$/,[],[]];let t=0;const a=[],s=[];return e=e.replace(/#(\d+)|@(\d+)|\.\*\$/g,(r,n,o)=>n!==void 0?(a[++t]=Number(n),"$()"):(o!==void 0&&(s[Number(o)]=++t),"")),[new RegExp(`^${e}`),a,s]}},Ae=new WeakMap,ve=new WeakMap,Ve),ht=[],Gt=[/^$/,[],Object.create(null)],ze=Object.create(null);function ft(e){return ze[e]??(ze[e]=new RegExp(e==="*"?"":`^${e.replace(/\/\*$|([.\\+*[^\]$()])/g,(t,a)=>a?`\\${a}`:"(?:|/.*)")}$`))}function Vt(){ze=Object.create(null)}function Jt(e){var d;const t=new Kt,a=[];if(e.length===0)return Gt;const s=e.map(u=>[!/\*|\/:/.test(u[0]),...u]).sort(([u,h],[p,y])=>u?1:p?-1:h.length-y.length),r=Object.create(null);for(let u=0,h=-1,p=s.length;u<p;u++){const[y,A,x]=s[u];y?r[A]=[x.map(([z])=>[z,Object.create(null)]),ht]:h++;let w;try{w=t.insert(A,h,y)}catch(z){throw z===re?new ct(A):z}y||(a[h]=x.map(([z,ee])=>{const ue=Object.create(null);for(ee-=1;ee>=0;ee--){const[O,Te]=w[ee];ue[O]=Te}return[z,ue]}))}const[n,o,c]=t.buildRegExp();for(let u=0,h=a.length;u<h;u++)for(let p=0,y=a[u].length;p<y;p++){const A=(d=a[u][p])==null?void 0:d[1];if(!A)continue;const x=Object.keys(A);for(let w=0,z=x.length;w<z;w++)A[x[w]]=c[A[x[w]]]}const l=[];for(const u in o)l[u]=a[o[u]];return[n,l,r]}function te(e,t){if(e){for(const a of Object.keys(e).sort((s,r)=>r.length-s.length))if(ft(a).test(t))return[...e[a]]}}var F,B,de,gt,pt,Je,Qt=(Je=class{constructor(){m(this,de);g(this,"name","RegExpRouter");m(this,F);m(this,B);f(this,F,{[v]:Object.create(null)}),f(this,B,{[v]:Object.create(null)})}add(e,t,a){var c;const s=i(this,F),r=i(this,B);if(!s||!r)throw new Error(lt);s[e]||[s,r].forEach(l=>{l[e]=Object.create(null),Object.keys(l[v]).forEach(d=>{l[e][d]=[...l[v][d]]})}),t==="/*"&&(t="*");const n=(t.match(/\/:/g)||[]).length;if(/\*$/.test(t)){const l=ft(t);e===v?Object.keys(s).forEach(d=>{var u;(u=s[d])[t]||(u[t]=te(s[d],t)||te(s[v],t)||[])}):(c=s[e])[t]||(c[t]=te(s[e],t)||te(s[v],t)||[]),Object.keys(s).forEach(d=>{(e===v||e===d)&&Object.keys(s[d]).forEach(u=>{l.test(u)&&s[d][u].push([a,n])})}),Object.keys(r).forEach(d=>{(e===v||e===d)&&Object.keys(r[d]).forEach(u=>l.test(u)&&r[d][u].push([a,n]))});return}const o=tt(t)||[t];for(let l=0,d=o.length;l<d;l++){const u=o[l];Object.keys(r).forEach(h=>{var p;(e===v||e===h)&&((p=r[h])[u]||(p[u]=[...te(s[h],u)||te(s[v],u)||[]]),r[h][u].push([a,n-d+l+1]))})}}match(e,t){Vt();const a=b(this,de,gt).call(this);return this.match=(s,r)=>{const n=a[s]||a[v],o=n[2][r];if(o)return o;const c=r.match(n[0]);if(!c)return[[],ht];const l=c.indexOf("",1);return[n[1][l],c]},this.match(e,t)}},F=new WeakMap,B=new WeakMap,de=new WeakSet,gt=function(){const e=Object.create(null);return Object.keys(i(this,B)).concat(Object.keys(i(this,F))).forEach(t=>{e[t]||(e[t]=b(this,de,pt).call(this,t))}),f(this,F,f(this,B,void 0)),e},pt=function(e){const t=[];let a=e===v;return[i(this,F),i(this,B)].forEach(s=>{const r=s[e]?Object.keys(s[e]).map(n=>[n,s[e][n]]):[];r.length!==0?(a||(a=!0),t.push(...r)):e!==v&&t.push(...Object.keys(s[v]).map(n=>[n,s[v][n]]))}),a?Jt(t):null},Je),U,M,Qe,Zt=(Qe=class{constructor(e){g(this,"name","SmartRouter");m(this,U,[]);m(this,M,[]);f(this,U,e.routers)}add(e,t,a){if(!i(this,M))throw new Error(lt);i(this,M).push([e,t,a])}match(e,t){if(!i(this,M))throw new Error("Fatal error");const a=i(this,U),s=i(this,M),r=a.length;let n=0,o;for(;n<r;n++){const c=a[n];try{for(let l=0,d=s.length;l<d;l++)c.add(...s[l]);o=c.match(e,t)}catch(l){if(l instanceof ct)continue;throw l}this.match=c.match.bind(c),f(this,U,[c]),f(this,M,void 0);break}if(n===r)throw new Error("Fatal error");return this.name=`SmartRouter + ${this.activeRouter.name}`,o}get activeRouter(){if(i(this,M)||i(this,U).length!==1)throw new Error("No active router has been determined yet.");return i(this,U)[0]}},U=new WeakMap,M=new WeakMap,Qe),fe=Object.create(null),K,E,X,ce,j,L,V,Ze,mt=(Ze=class{constructor(e,t,a){m(this,L);m(this,K);m(this,E);m(this,X);m(this,ce,0);m(this,j,fe);if(f(this,E,a||Object.create(null)),f(this,K,[]),e&&t){const s=Object.create(null);s[e]={handler:t,possibleKeys:[],score:0},f(this,K,[s])}f(this,X,[])}insert(e,t,a){f(this,ce,++Le(this,ce)._);let s=this;const r=St(t),n=[];for(let o=0,c=r.length;o<c;o++){const l=r[o],d=r[o+1],u=Ot(l,d),h=Array.isArray(u)?u[0]:l;if(h in i(s,E)){s=i(s,E)[h],u&&n.push(u[1]);continue}i(s,E)[h]=new mt,u&&(i(s,X).push(u),n.push(u[1])),s=i(s,E)[h]}return i(s,K).push({[e]:{handler:a,possibleKeys:n.filter((o,c,l)=>l.indexOf(o)===c),score:i(this,ce)}}),s}search(e,t){var c;const a=[];f(this,j,fe);let r=[this];const n=Ye(t),o=[];for(let l=0,d=n.length;l<d;l++){const u=n[l],h=l===d-1,p=[];for(let y=0,A=r.length;y<A;y++){const x=r[y],w=i(x,E)[u];w&&(f(w,j,i(x,j)),h?(i(w,E)["*"]&&a.push(...b(this,L,V).call(this,i(w,E)["*"],e,i(x,j))),a.push(...b(this,L,V).call(this,w,e,i(x,j)))):p.push(w));for(let z=0,ee=i(x,X).length;z<ee;z++){const ue=i(x,X)[z],O=i(x,j)===fe?{}:{...i(x,j)};if(ue==="*"){const W=i(x,E)["*"];W&&(a.push(...b(this,L,V).call(this,W,e,i(x,j))),f(W,j,O),p.push(W));continue}const[Te,De,he]=ue;if(!u&&!(he instanceof RegExp))continue;const _=i(x,E)[Te],yt=n.slice(l).join("/");if(he instanceof RegExp){const W=he.exec(yt);if(W){if(O[De]=W[0],a.push(...b(this,L,V).call(this,_,e,i(x,j),O)),Object.keys(i(_,E)).length){f(_,j,O);const Se=((c=W[0].match(/\//))==null?void 0:c.length)??0;(o[Se]||(o[Se]=[])).push(_)}continue}}(he===!0||he.test(u))&&(O[De]=u,h?(a.push(...b(this,L,V).call(this,_,e,O,i(x,j))),i(_,E)["*"]&&a.push(...b(this,L,V).call(this,i(_,E)["*"],e,O,i(x,j)))):(f(_,j,O),p.push(_)))}}r=p.concat(o.shift()??[])}return a.length>1&&a.sort((l,d)=>l.score-d.score),[a.map(({handler:l,params:d})=>[l,d])]}},K=new WeakMap,E=new WeakMap,X=new WeakMap,ce=new WeakMap,j=new WeakMap,L=new WeakSet,V=function(e,t,a,s){const r=[];for(let n=0,o=i(e,K).length;n<o;n++){const c=i(e,K)[n],l=c[t]||c[v],d={};if(l!==void 0&&(l.params=Object.create(null),r.push(l),a!==fe||s&&s!==fe))for(let u=0,h=l.possibleKeys.length;u<h;u++){const p=l.possibleKeys[u],y=d[l.score];l.params[p]=s!=null&&s[p]&&!y?s[p]:a[p]??(s==null?void 0:s[p]),d[l.score]=!0}}return r},Ze),Y,Xe,Xt=(Xe=class{constructor(){g(this,"name","TrieRouter");m(this,Y);f(this,Y,new mt)}add(e,t,a){const s=tt(t);if(s){for(let r=0,n=s.length;r<n;r++)i(this,Y).insert(e,s[r],a);return}i(this,Y).insert(e,t,a)}match(e,t){return i(this,Y).search(e,t)}},Y=new WeakMap,Xe),bt=class extends dt{constructor(e={}){super(e),this.router=e.router??new Zt({routers:[new Qt,new Xt]})}},Yt=e=>{const a={...{origin:"*",allowMethods:["GET","HEAD","PUT","POST","DELETE","PATCH"],allowHeaders:[],exposeHeaders:[]},...e},s=(n=>typeof n=="string"?n==="*"?()=>n:o=>n===o?o:null:typeof n=="function"?n:o=>n.includes(o)?o:null)(a.origin),r=(n=>typeof n=="function"?n:Array.isArray(n)?()=>n:()=>[])(a.allowMethods);return async function(o,c){var u;function l(h,p){o.res.headers.set(h,p)}const d=await s(o.req.header("origin")||"",o);if(d&&l("Access-Control-Allow-Origin",d),a.origin!=="*"){const h=o.req.header("Vary");h?l("Vary",h):l("Vary","Origin")}if(a.credentials&&l("Access-Control-Allow-Credentials","true"),(u=a.exposeHeaders)!=null&&u.length&&l("Access-Control-Expose-Headers",a.exposeHeaders.join(",")),o.req.method==="OPTIONS"){a.maxAge!=null&&l("Access-Control-Max-Age",a.maxAge.toString());const h=await r(o.req.header("origin")||"",o);h.length&&l("Access-Control-Allow-Methods",h.join(","));let p=a.allowHeaders;if(!(p!=null&&p.length)){const y=o.req.header("Access-Control-Request-Headers");y&&(p=y.split(/\s*,\s*/))}return p!=null&&p.length&&(l("Access-Control-Allow-Headers",p.join(",")),o.res.headers.append("Vary","Access-Control-Request-Headers")),o.res.headers.delete("Content-Length"),o.res.headers.delete("Content-Type"),new Response(null,{headers:o.res.headers,status:204,statusText:"No Content"})}await c()}},ea=/^\s*(?:text\/(?!event-stream(?:[;\s]|$))[^;\s]+|application\/(?:javascript|json|xml|xml-dtd|ecmascript|dart|postscript|rtf|tar|toml|vnd\.dart|vnd\.ms-fontobject|vnd\.ms-opentype|wasm|x-httpd-php|x-javascript|x-ns-proxy-autoconfig|x-sh|x-tar|x-virtualbox-hdd|x-virtualbox-ova|x-virtualbox-ovf|x-virtualbox-vbox|x-virtualbox-vdi|x-virtualbox-vhd|x-virtualbox-vmdk|x-www-form-urlencoded)|font\/(?:otf|ttf)|image\/(?:bmp|vnd\.adobe\.photoshop|vnd\.microsoft\.icon|vnd\.ms-dds|x-icon|x-ms-bmp)|message\/rfc822|model\/gltf-binary|x-shader\/x-fragment|x-shader\/x-vertex|[^;\s]+?\+(?:json|text|xml|yaml))(?:[;\s]|$)/i,qe=(e,t=aa)=>{const a=/\.([a-zA-Z0-9]+?)$/,s=e.match(a);if(!s)return;let r=t[s[1]];return r&&r.startsWith("text")&&(r+="; charset=utf-8"),r},ta={aac:"audio/aac",avi:"video/x-msvideo",avif:"image/avif",av1:"video/av1",bin:"application/octet-stream",bmp:"image/bmp",css:"text/css",csv:"text/csv",eot:"application/vnd.ms-fontobject",epub:"application/epub+zip",gif:"image/gif",gz:"application/gzip",htm:"text/html",html:"text/html",ico:"image/x-icon",ics:"text/calendar",jpeg:"image/jpeg",jpg:"image/jpeg",js:"text/javascript",json:"application/json",jsonld:"application/ld+json",map:"application/json",mid:"audio/x-midi",midi:"audio/x-midi",mjs:"text/javascript",mp3:"audio/mpeg",mp4:"video/mp4",mpeg:"video/mpeg",oga:"audio/ogg",ogv:"video/ogg",ogx:"application/ogg",opus:"audio/opus",otf:"font/otf",pdf:"application/pdf",png:"image/png",rtf:"application/rtf",svg:"image/svg+xml",tif:"image/tiff",tiff:"image/tiff",ts:"video/mp2t",ttf:"font/ttf",txt:"text/plain",wasm:"application/wasm",webm:"video/webm",weba:"audio/webm",webmanifest:"application/manifest+json",webp:"image/webp",woff:"font/woff",woff2:"font/woff2",xhtml:"application/xhtml+xml",xml:"application/xml",zip:"application/zip","3gp":"video/3gpp","3g2":"video/3gpp2",gltf:"model/gltf+json",glb:"model/gltf-binary"},aa=ta,sa=(...e)=>{let t=e.filter(r=>r!=="").join("/");t=t.replace(new RegExp("(?<=\\/)\\/+","g"),"");const a=t.split("/"),s=[];for(const r of a)r===".."&&s.length>0&&s.at(-1)!==".."?s.pop():r!=="."&&s.push(r);return s.join("/")||"."},xt={br:".br",zstd:".zst",gzip:".gz"},ra=Object.keys(xt),na="index.html",ia=e=>{const t=e.root??"./",a=e.path,s=e.join??sa;return async(r,n)=>{var u,h,p,y;if(r.finalized)return n();let o;if(e.path)o=e.path;else try{if(o=decodeURIComponent(r.req.path),/(?:^|[\/\\])\.\.(?:$|[\/\\])/.test(o))throw new Error}catch{return await((u=e.onNotFound)==null?void 0:u.call(e,r.req.path,r)),n()}let c=s(t,!a&&e.rewriteRequestPath?e.rewriteRequestPath(o):o);e.isDir&&await e.isDir(c)&&(c=s(c,na));const l=e.getContent;let d=await l(c,r);if(d instanceof Response)return r.newResponse(d.body,d);if(d){const A=e.mimes&&qe(c,e.mimes)||qe(c);if(r.header("Content-Type",A||"application/octet-stream"),e.precompressed&&(!A||ea.test(A))){const x=new Set((h=r.req.header("Accept-Encoding"))==null?void 0:h.split(",").map(w=>w.trim()));for(const w of ra){if(!x.has(w))continue;const z=await l(c+xt[w],r);if(z){d=z,r.header("Content-Encoding",w),r.header("Vary","Accept-Encoding",{append:!0});break}}}return await((p=e.onFound)==null?void 0:p.call(e,c,r)),r.body(d)}await((y=e.onNotFound)==null?void 0:y.call(e,c,r)),await n()}},oa=async(e,t)=>{let a;t&&t.manifest?typeof t.manifest=="string"?a=JSON.parse(t.manifest):a=t.manifest:typeof __STATIC_CONTENT_MANIFEST=="string"?a=JSON.parse(__STATIC_CONTENT_MANIFEST):a=__STATIC_CONTENT_MANIFEST;let s;t&&t.namespace?s=t.namespace:s=__STATIC_CONTENT;const r=a[e]||e;if(!r)return null;const n=await s.get(r,{type:"stream"});return n||null},la=e=>async function(a,s){return ia({...e,getContent:async n=>oa(n,{manifest:e.manifest,namespace:e.namespace?e.namespace:a.env?a.env.__STATIC_CONTENT:void 0})})(a,s)},ca=e=>la(e);const N=new bt;N.use("/api/*",Yt());N.use("/static/*",ca({root:"./public"}));const da={steps:[{date:"2024-08-25",value:8432},{date:"2024-08-26",value:9851},{date:"2024-08-27",value:7234},{date:"2024-08-28",value:10245},{date:"2024-08-29",value:8976},{date:"2024-08-30",value:11234},{date:"2024-08-31",value:9587}],sleep:[{date:"2024-08-25",value:7.5},{date:"2024-08-26",value:6.2},{date:"2024-08-27",value:8.1},{date:"2024-08-28",value:7.8},{date:"2024-08-29",value:6.9},{date:"2024-08-30",value:8.5},{date:"2024-08-31",value:7.2}],hydration:[{date:"2024-08-25",value:2.1},{date:"2024-08-26",value:1.8},{date:"2024-08-27",value:2.5},{date:"2024-08-28",value:2.8},{date:"2024-08-29",value:2.3},{date:"2024-08-30",value:3.1},{date:"2024-08-31",value:2.7}],calories:[{date:"2024-08-25",value:2250},{date:"2024-08-26",value:2450},{date:"2024-08-27",value:2100},{date:"2024-08-28",value:2380},{date:"2024-08-29",value:2210},{date:"2024-08-30",value:2520},{date:"2024-08-31",value:2340}],current:{heartRate:72,bloodPressure:"120/80",oxygenSaturation:98,temperature:36.6}},ua=[{id:1,type:"hydration",title:"Zwiększ nawodnienie",message:"Twoja średnia dzienna ilość wody to 2.4L. Spróbuj zwiększyć o 0.5L dziennie dla lepszego samopoczucia.",priority:"medium",icon:"💧"},{id:2,type:"sleep",title:"Popraw jakość snu",message:"Twoja średnia ilość snu to 7h 20m. Staraj się kłaść spać o stałej porze dla lepszej regeneracji.",priority:"high",icon:"😴"},{id:3,type:"activity",title:"Świetna aktywność!",message:"Osiągnąłeś średnio 9,226 kroków dziennie. Kontynuuj dobrą pracę!",priority:"low",icon:"🚶"},{id:4,type:"nutrition",title:"Zbilansowana dieta",message:"Rozważ dodanie więcej warzyw zielonych do swojej diety dla lepszego bilansu witaminowego.",priority:"medium",icon:"🥗"}],ha=[{role:"assistant",message:"Witaj! Jestem Twoim asystentem zdrowotnym Eternal AI. Jak mogę Ci dzisiaj pomóc?"},{role:"user",message:"Czy moje wyniki zdrowotne są w normie?"},{role:"assistant",message:"Na podstawie Twoich danych, Twoje podstawowe parametry zdrowotne są w normie. Tętno 72 BPM, ciśnienie 120/80 mmHg i saturacja 98% to bardzo dobre wyniki. Czy masz jakieś konkretne pytania dotyczące zdrowia?"}];N.get("/api/health-data",e=>e.json(da));N.get("/api/recommendations",e=>e.json(ua));N.get("/api/chat-history",e=>e.json(ha));N.post("/api/chat",async e=>{const{message:t}=await e.req.json(),a=["Dziękuję za pytanie. Na podstawie Twoich danych zdrowotnych, wszystko wygląda dobrze. Czy masz jakieś konkretne objawy?","Pamiętaj o regularnym nawodnieniu organizmu. Pij co najmniej 2.5L wody dziennie.","Twoje parametry są w normie. Kontynuuj zdrowy styl życia i regularne ćwiczenia.","Jeśli odczuwasz jakiekolwiek niepokojące objawy, skonsultuj się z lekarzem.","Regularne badania kontrolne to podstawa zdrowia. Ostatnie badania miałeś 3 miesiące temu.","Sugeruję zwiększenie aktywności fizycznej o 15-20 minut dziennie.","Twój sen jest kluczowy dla regeneracji. Staraj się spać 7-8 godzin każdej nocy."],s=a[Math.floor(Math.random()*a.length)];return e.json({message:s,timestamp:new Date().toISOString()})});N.post("/api/qr-scan",async e=>{const{qrCode:t}=await e.req.json(),a=[{type:"medication",data:{name:"Aspirin 100mg",dosage:"1 tabletka dziennie",prescribedBy:"Dr. Jan Kowalski",validUntil:"2024-12-31",instructions:"Przyjmować po posiłku z dużą ilością wody"}},{type:"lab_result",data:{testName:"Morfologia krwi",date:"2024-08-25",results:{hemoglobin:"14.2 g/dl (norma)",leukocytes:"6.8 tys/μl (norma)",erythrocytes:"4.9 mln/μl (norma)",platelets:"285 tys/μl (norma)"},status:"Wszystkie wyniki w normie"}},{type:"appointment",data:{doctor:"Dr. Anna Nowak - Kardiolog",date:"2024-09-15",time:"10:30",location:"Przychodnia Eternal Med, ul. Zdrowia 15",type:"Kontrola kardiologiczna"}}],s=a[Math.floor(Math.random()*a.length)];return e.json({success:!0,scannedCode:t,result:s})});N.post("/api/biometric-login",async e=>{const{biometricType:t,userId:a}=await e.req.json();return Math.random()>.1?e.json({success:!0,message:`Logowanie ${t} zakończone sukcesem`,token:"mock_jwt_token_"+Date.now(),user:{id:a,name:"Jan Kowalski",lastLogin:new Date().toISOString()}}):e.json({success:!1,message:"Nie udało się zweryfikować danych biometrycznych. Spróbuj ponownie.",error:"BIOMETRIC_FAILED"},401)});N.get("/",e=>e.html(`
    <!DOCTYPE html>
    <html lang="pl">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Eternal App - Twoje Zdrowie w Jednym Miejscu</title>
        
        <!-- PWA Meta Tags -->
        <meta name="description" content="Kompleksowa aplikacja zdrowotna z AI asystentem, monitorowaniem parametrów zdrowotnych i spersonalizowanymi rekomendacjami.">
        <meta name="theme-color" content="#10b981">
        <meta name="apple-mobile-web-app-capable" content="yes">
        <meta name="apple-mobile-web-app-status-bar-style" content="default">
        <meta name="apple-mobile-web-app-title" content="Eternal App">
        <meta name="msapplication-TileColor" content="#10b981">
        <meta name="msapplication-config" content="/browserconfig.xml">
        
        <!-- Web App Manifest -->
        <link rel="manifest" href="/manifest.json">
        
        <!-- Icons -->
        <link rel="icon" href="/static/icons/icon-192x192.png">
        <link rel="apple-touch-icon" href="/static/icons/icon-192x192.png">
        <link rel="apple-touch-icon" sizes="152x152" href="/static/icons/icon-152x152.png">
        <link rel="apple-touch-icon" sizes="180x180" href="/static/icons/icon-180x180.png">
        
        <!-- External Resources -->
        <script src="https://cdn.tailwindcss.com"><\/script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"><\/script>
        
        <!-- App Stylesheets -->
        <link href="/static/styles.css" rel="stylesheet">
        
        <!-- Google Analytics -->
        <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"><\/script>
        <script>
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID', {
                app_name: 'Eternal App',
                app_version: '1.0.0'
            });
        <\/script>
        <script>
            tailwind.config = {
              darkMode: 'class',
              theme: {
                extend: {
                  colors: {
                    eternal: {
                      50: '#f0fdf9',
                      100: '#dcfce7',
                      500: '#10b981',
                      600: '#059669',
                      700: '#047857',
                      800: '#065f46',
                      900: '#064e3b'
                    }
                  }
                }
              }
            }
        <\/script>
    </head>
    <body class="bg-gray-50 dark:bg-gray-900 transition-colors duration-300" id="app-body">
        <!-- Loading Screen -->
        <div id="loading-screen" class="fixed inset-0 bg-white dark:bg-gray-900 z-50 flex items-center justify-center">
            <div class="text-center">
                <div class="animate-spin rounded-full h-32 w-32 border-b-2 border-eternal-500 mx-auto mb-4"></div>
                <h2 class="text-2xl font-bold text-eternal-700 dark:text-eternal-300">Eternal App</h2>
                <p class="text-gray-600 dark:text-gray-400">Ładowanie Twojego zdrowia...</p>
            </div>
        </div>

        <!-- Onboarding Modal -->
        <div id="onboarding-modal" class="fixed inset-0 bg-black bg-opacity-50 z-40 hidden">
            <div class="flex items-center justify-center min-h-screen p-4">
                <div class="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6">
                    <div id="onboarding-step-1" class="onboarding-step">
                        <div class="text-center mb-6">
                            <div class="w-20 h-20 bg-eternal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-heart text-eternal-500 text-3xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">Witaj w Eternal App</h3>
                            <p class="text-gray-600 dark:text-gray-300">Twoje zdrowie w jednym miejscu. Monitoruj, analizuj i dbaj o siebie każdego dnia.</p>
                        </div>
                        <button onclick="nextOnboardingStep()" class="w-full bg-eternal-500 text-white py-3 rounded-lg hover:bg-eternal-600 transition-colors">
                            Dalej
                        </button>
                    </div>

                    <div id="onboarding-step-2" class="onboarding-step hidden">
                        <div class="text-center mb-6">
                            <div class="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-robot text-blue-500 text-3xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">AI Asystent Zdrowia</h3>
                            <p class="text-gray-600 dark:text-gray-300">Nasz inteligentny czatbot pomoże Ci w codziennym dbaniu o zdrowie i odpowie na pytania.</p>
                        </div>
                        <button onclick="nextOnboardingStep()" class="w-full bg-eternal-500 text-white py-3 rounded-lg hover:bg-eternal-600 transition-colors">
                            Dalej
                        </button>
                    </div>

                    <div id="onboarding-step-3" class="onboarding-step hidden">
                        <div class="text-center mb-6">
                            <div class="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-qrcode text-purple-500 text-3xl"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">Szybki Dostęp</h3>
                            <p class="text-gray-600 dark:text-gray-300">Skanuj kody QR, aby szybko uzyskać dostęp do wyników badań i recept.</p>
                        </div>
                        <div class="mb-6">
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Podaj swoje imię:</label>
                            <input type="text" id="user-name" placeholder="Np. Jan Kowalski" 
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eternal-500 focus:border-eternal-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                        </div>
                        <button onclick="finishOnboarding()" class="w-full bg-eternal-500 text-white py-3 rounded-lg hover:bg-eternal-600 transition-colors">
                            Rozpocznij korzystanie
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Main App Container -->
        <div id="main-app" class="hidden">
            <!-- Top Navigation -->
            <nav class="bg-white dark:bg-gray-800 shadow-lg">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="flex justify-between items-center py-4">
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 bg-eternal-500 rounded-lg flex items-center justify-center">
                                <i class="fas fa-heart text-white text-xl"></i>
                            </div>
                            <div>
                                <h1 class="text-xl font-bold text-gray-800 dark:text-white">Eternal App</h1>
                                <p class="text-sm text-gray-600 dark:text-gray-400" id="welcome-text">Witaj z powrotem!</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-4">
                            <button id="dark-mode-toggle" class="p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200">
                                <i class="fas fa-moon"></i>
                            </button>
                            <div class="relative">
                                <button id="notifications-btn" class="relative p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200">
                                    <i class="fas fa-bell"></i>
                                    <span class="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                                </button>
                            </div>
                            <div class="w-8 h-8 bg-eternal-500 rounded-full flex items-center justify-center">
                                <i class="fas fa-user text-white text-sm"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <!-- Main Content -->
            <main class="max-w-7xl mx-auto px-4 py-6">
                <!-- Tab Content -->
                <div id="dashboard-tab" class="tab-content">
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                        <!-- Current Stats -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                                <i class="fas fa-heartbeat text-eternal-500 mr-2"></i>
                                Aktualnie
                            </h3>
                            <div class="space-y-4">
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600 dark:text-gray-400">Tętno</span>
                                    <span class="font-semibold text-gray-800 dark:text-white" id="current-heart-rate">72 BPM</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600 dark:text-gray-400">Ciśnienie</span>
                                    <span class="font-semibold text-gray-800 dark:text-white" id="current-blood-pressure">120/80</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600 dark:text-gray-400">Saturacja</span>
                                    <span class="font-semibold text-gray-800 dark:text-white" id="current-oxygen">98%</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600 dark:text-gray-400">Temperatura</span>
                                    <span class="font-semibold text-gray-800 dark:text-white" id="current-temperature">36.6°C</span>
                                </div>
                            </div>
                        </div>

                        <!-- Today's Goals -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                                <i class="fas fa-bullseye text-blue-500 mr-2"></i>
                                Dzisiejsze Cele
                            </h3>
                            <div class="space-y-4">
                                <div>
                                    <div class="flex justify-between mb-2">
                                        <span class="text-sm text-gray-600 dark:text-gray-400">Kroki</span>
                                        <span class="text-sm font-medium">9,587 / 10,000</span>
                                    </div>
                                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div class="bg-eternal-500 h-2 rounded-full" style="width: 96%"></div>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex justify-between mb-2">
                                        <span class="text-sm text-gray-600 dark:text-gray-400">Woda</span>
                                        <span class="text-sm font-medium">2.7L / 3.0L</span>
                                    </div>
                                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div class="bg-blue-500 h-2 rounded-full" style="width: 90%"></div>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex justify-between mb-2">
                                        <span class="text-sm text-gray-600 dark:text-gray-400">Sen</span>
                                        <span class="text-sm font-medium">7.2h / 8h</span>
                                    </div>
                                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div class="bg-purple-500 h-2 rounded-full" style="width: 90%"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Quick Actions -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                                <i class="fas fa-lightning-bolt text-yellow-500 mr-2"></i>
                                Szybkie Akcje
                            </h3>
                            <div class="space-y-3">
                                <button onclick="showTab('qr-tab')" class="w-full text-left p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                                    <i class="fas fa-qrcode text-purple-500 mr-3"></i>
                                    <span class="text-gray-800 dark:text-white">Skanuj QR</span>
                                </button>
                                <button onclick="showTab('chat-tab')" class="w-full text-left p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                                    <i class="fas fa-comments text-blue-500 mr-3"></i>
                                    <span class="text-gray-800 dark:text-white">Czat z AI</span>
                                </button>
                                <button onclick="showTab('recommendations-tab')" class="w-full text-left p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                                    <i class="fas fa-lightbulb text-yellow-500 mr-3"></i>
                                    <span class="text-gray-800 dark:text-white">Rekomendacje</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Charts Section -->
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                                <i class="fas fa-walking text-eternal-500 mr-2"></i>
                                Aktywność fizyczna (7 dni)
                            </h3>
                            <canvas id="steps-chart" height="200"></canvas>
                        </div>

                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                                <i class="fas fa-bed text-purple-500 mr-2"></i>
                                Jakość snu (7 dni)
                            </h3>
                            <canvas id="sleep-chart" height="200"></canvas>
                        </div>

                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                                <i class="fas fa-tint text-blue-500 mr-2"></i>
                                Nawodnienie (7 dni)
                            </h3>
                            <canvas id="hydration-chart" height="200"></canvas>
                        </div>

                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                                <i class="fas fa-fire text-orange-500 mr-2"></i>
                                Kalorie (7 dni)
                            </h3>
                            <canvas id="calories-chart" height="200"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Recommendations Tab -->
                <div id="recommendations-tab" class="tab-content hidden">
                    <div class="max-w-4xl mx-auto">
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
                            <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                                <i class="fas fa-lightbulb text-yellow-500 mr-3"></i>
                                Spersonalizowane Rekomendacje
                            </h2>
                            <p class="text-gray-600 dark:text-gray-400">Na podstawie Twoich danych zdrowotnych przygotowaliśmy spersonalizowane porady</p>
                        </div>

                        <div id="recommendations-list" class="space-y-4">
                            <!-- Recommendations will be loaded here -->
                        </div>
                    </div>
                </div>

                <!-- Chat Tab -->
                <div id="chat-tab" class="tab-content hidden">
                    <div class="max-w-4xl mx-auto">
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                            <div class="bg-eternal-500 text-white p-4">
                                <h2 class="text-xl font-bold">
                                    <i class="fas fa-robot mr-2"></i>
                                    Eternal AI - Asystent Zdrowotny
                                </h2>
                                <p class="text-eternal-100">Zadaj pytanie o swoje zdrowie</p>
                            </div>
                            
                            <div id="chat-messages" class="h-96 overflow-y-auto p-4 space-y-4">
                                <!-- Chat messages will be loaded here -->
                            </div>
                            
                            <div class="border-t dark:border-gray-700 p-4">
                                <div class="flex space-x-2">
                                    <input type="text" id="chat-input" placeholder="Wpisz swoje pytanie..." 
                                           class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-eternal-500 focus:border-eternal-500 dark:bg-gray-700 dark:text-white">
                                    <button onclick="sendChatMessage()" class="bg-eternal-500 text-white px-6 py-2 rounded-lg hover:bg-eternal-600 transition-colors">
                                        <i class="fas fa-paper-plane"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- QR Scanner Tab -->
                <div id="qr-tab" class="tab-content hidden">
                    <div class="max-w-2xl mx-auto">
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
                            <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                                <i class="fas fa-qrcode text-purple-500 mr-3"></i>
                                Skaner QR
                            </h2>
                            <p class="text-gray-600 dark:text-gray-400 mb-6">Skanuj kody QR aby uzyskać dostęp do danych zdrowotnych</p>
                            
                            <div class="mb-6">
                                <div class="w-64 h-64 mx-auto bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-4">
                                    <div id="qr-camera" class="text-center">
                                        <i class="fas fa-camera text-6xl text-gray-400 mb-4"></i>
                                        <p class="text-gray-500">Kamera QR</p>
                                    </div>
                                </div>
                                
                                <div class="space-y-3">
                                    <button onclick="mockQRScan('MEDICATION_QR_12345')" class="w-full bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600 transition-colors">
                                        <i class="fas fa-pills mr-2"></i>
                                        Skanuj Receptę (Demo)
                                    </button>
                                    <button onclick="mockQRScan('LAB_RESULT_67890')" class="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors">
                                        <i class="fas fa-vial mr-2"></i>
                                        Skanuj Wyniki Badań (Demo)
                                    </button>
                                    <button onclick="mockQRScan('APPOINTMENT_11223')" class="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors">
                                        <i class="fas fa-calendar-alt mr-2"></i>
                                        Skanuj Wizytę (Demo)
                                    </button>
                                </div>
                            </div>
                            
                            <div id="qr-result" class="hidden bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-left">
                                <h3 class="font-semibold text-gray-800 dark:text-white mb-2">Wynik skanowania:</h3>
                                <div id="qr-result-content"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Biometric Login Tab -->
                <div id="biometric-tab" class="tab-content hidden">
                    <div class="max-w-md mx-auto">
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
                            <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                                <i class="fas fa-fingerprint text-blue-500 mr-3"></i>
                                Logowanie Biometryczne
                            </h2>
                            <p class="text-gray-600 dark:text-gray-400 mb-6">Bezpieczne logowanie za pomocą biometrii</p>
                            
                            <div class="space-y-4 mb-6">
                                <button onclick="biometricLogin('FaceID')" class="w-full bg-blue-500 text-white py-4 rounded-lg hover:bg-blue-600 transition-colors">
                                    <i class="fas fa-user-circle text-2xl mr-3"></i>
                                    <div>
                                        <div class="font-semibold">Face ID</div>
                                        <div class="text-sm opacity-80">Logowanie za pomocą twarzy</div>
                                    </div>
                                </button>
                                
                                <button onclick="biometricLogin('TouchID')" class="w-full bg-green-500 text-white py-4 rounded-lg hover:bg-green-600 transition-colors">
                                    <i class="fas fa-fingerprint text-2xl mr-3"></i>
                                    <div>
                                        <div class="font-semibold">Touch ID</div>
                                        <div class="text-sm opacity-80">Logowanie za pomocą odcisku palca</div>
                                    </div>
                                </button>
                                
                                <button onclick="biometricLogin('VoiceID')" class="w-full bg-purple-500 text-white py-4 rounded-lg hover:bg-purple-600 transition-colors">
                                    <i class="fas fa-microphone text-2xl mr-3"></i>
                                    <div>
                                        <div class="font-semibold">Voice ID</div>
                                        <div class="text-sm opacity-80">Logowanie za pomocą głosu</div>
                                    </div>
                                </button>
                            </div>
                            
                            <div id="biometric-result" class="hidden"></div>
                        </div>
                    </div>
                </div>

                <!-- Settings Tab -->
                <div id="settings-tab" class="tab-content hidden">
                    <div class="max-w-4xl mx-auto space-y-6">
                        <!-- Theme Settings -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-4">
                                <i class="fas fa-palette text-blue-500 mr-3"></i>
                                Wygląd i Personalizacja
                            </h3>
                            <div class="space-y-4">
                                <div class="flex items-center justify-between">
                                    <label class="text-gray-700 dark:text-gray-300">Tryb ciemny</label>
                                    <button id="dark-mode-setting" onclick="toggleDarkMode()" class="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 dark:bg-eternal-600 transition-colors">
                                        <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform dark:translate-x-6"></span>
                                    </button>
                                </div>
                                <div class="flex items-center justify-between">
                                    <label class="text-gray-700 dark:text-gray-300">Tryb offline</label>
                                    <button id="offline-mode-setting" onclick="toggleOfflineMode()" class="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors">
                                        <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"></span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Account Settings -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-4">
                                <i class="fas fa-user-cog text-green-500 mr-3"></i>
                                Ustawienia Konta
                            </h3>
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Imię i nazwisko</label>
                                    <input type="text" id="user-name-setting" placeholder="Jan Kowalski" 
                                           class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-eternal-500 focus:border-eternal-500 dark:bg-gray-700 dark:text-white">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                                    <input type="email" placeholder="jan.kowalski@example.com" 
                                           class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-eternal-500 focus:border-eternal-500 dark:bg-gray-700 dark:text-white">
                                </div>
                            </div>
                        </div>

                        <!-- Notification Settings -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-4">
                                <i class="fas fa-bell text-yellow-500 mr-3"></i>
                                Powiadomienia
                            </h3>
                            <div class="space-y-4">
                                <div class="flex items-center justify-between">
                                    <label class="text-gray-700 dark:text-gray-300">Przypomnienia o lekach</label>
                                    <button class="relative inline-flex h-6 w-11 items-center rounded-full bg-eternal-600 transition-colors">
                                        <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6"></span>
                                    </button>
                                </div>
                                <div class="flex items-center justify-between">
                                    <label class="text-gray-700 dark:text-gray-300">Powiadomienia zdrowotne</label>
                                    <button class="relative inline-flex h-6 w-11 items-center rounded-full bg-eternal-600 transition-colors">
                                        <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6"></span>
                                    </button>
                                </div>
                                <div class="flex items-center justify-between">
                                    <label class="text-gray-700 dark:text-gray-300">Przypomnienia o aktywności</label>
                                    <button class="relative inline-flex h-6 w-11 items-center rounded-full bg-eternal-600 transition-colors">
                                        <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6"></span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Data & Privacy -->
                        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-4">
                                <i class="fas fa-shield-alt text-red-500 mr-3"></i>
                                Prywatność i Bezpieczeństwo
                            </h3>
                            <div class="space-y-4">
                                <button class="w-full text-left p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                                    <i class="fas fa-download text-blue-500 mr-3"></i>
                                    <span class="text-gray-800 dark:text-white">Eksportuj dane zdrowotne</span>
                                </button>
                                <button class="w-full text-left p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                                    <i class="fas fa-trash text-red-500 mr-3"></i>
                                    <span class="text-gray-800 dark:text-white">Usuń dane zdrowotne</span>
                                </button>
                                <button class="w-full text-left p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                                    <i class="fas fa-lock text-green-500 mr-3"></i>
                                    <span class="text-gray-800 dark:text-white">Ustawienia prywatności</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Offline Mode Notice -->
                <div id="offline-notice" class="hidden fixed top-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-lg">
                    <i class="fas fa-wifi-slash mr-2"></i>
                    Tryb offline aktywny
                </div>
            </main>

            <!-- Bottom Navigation -->
            <nav class="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t dark:border-gray-700 px-4 py-2">
                <div class="flex justify-around max-w-md mx-auto">
                    <button onclick="showTab('dashboard-tab')" class="tab-btn active flex flex-col items-center py-2 px-3 rounded-lg" data-tab="dashboard-tab">
                        <i class="fas fa-home text-xl"></i>
                        <span class="text-xs mt-1">Dashboard</span>
                    </button>
                    <button onclick="showTab('recommendations-tab')" class="tab-btn flex flex-col items-center py-2 px-3 rounded-lg" data-tab="recommendations-tab">
                        <i class="fas fa-lightbulb text-xl"></i>
                        <span class="text-xs mt-1">Porady</span>
                    </button>
                    <button onclick="showTab('chat-tab')" class="tab-btn flex flex-col items-center py-2 px-3 rounded-lg" data-tab="chat-tab">
                        <i class="fas fa-comments text-xl"></i>
                        <span class="text-xs mt-1">Czat</span>
                    </button>
                    <button onclick="showTab('qr-tab')" class="tab-btn flex flex-col items-center py-2 px-3 rounded-lg" data-tab="qr-tab">
                        <i class="fas fa-qrcode text-xl"></i>
                        <span class="text-xs mt-1">QR</span>
                    </button>
                    <button onclick="showTab('settings-tab')" class="tab-btn flex flex-col items-center py-2 px-3 rounded-lg" data-tab="settings-tab">
                        <i class="fas fa-cog text-xl"></i>
                        <span class="text-xs mt-1">Ustawienia</span>
                    </button>
                </div>
            </nav>
        </div>

        <!-- JavaScript -->
        <script src="/static/device-integration.js"><\/script>
        <script src="/static/app.js"><\/script>
        
        <!-- PWA Installation & Updates -->
        <script>
            // Register Service Worker
            if ('serviceWorker' in navigator) {
                window.addEventListener('load', async () => {
                    try {
                        const registration = await navigator.serviceWorker.register('/sw.js');
                        console.log('✅ Service Worker registered:', registration);
                        
                        // Check for updates
                        registration.addEventListener('updatefound', () => {
                            const newWorker = registration.installing;
                            newWorker.addEventListener('statechange', () => {
                                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                    // New version available
                                    showUpdateNotification();
                                }
                            });
                        });
                    } catch (error) {
                        console.error('❌ Service Worker registration failed:', error);
                    }
                });
            }
            
            // PWA Install Prompt
            let deferredPrompt;
            window.addEventListener('beforeinstallprompt', (e) => {
                e.preventDefault();
                deferredPrompt = e;
                showInstallPrompt();
            });
            
            function showInstallPrompt() {
                const installBanner = document.createElement('div');
                installBanner.className = 'fixed top-0 left-0 right-0 bg-eternal-500 text-white p-3 z-50 flex items-center justify-between';
                installBanner.innerHTML = \`
                    <div class="flex items-center">
                        <i class="fas fa-download mr-2"></i>
                        <span class="text-sm">Zainstaluj Eternal App na swoim urządzeniu</span>
                    </div>
                    <div>
                        <button onclick="installPWA()" class="bg-white text-eternal-500 px-3 py-1 rounded text-sm mr-2">Zainstaluj</button>
                        <button onclick="dismissInstall()" class="text-white opacity-75">✕</button>
                    </div>
                \`;
                document.body.appendChild(installBanner);
                window.installBanner = installBanner;
            }
            
            function installPWA() {
                if (deferredPrompt) {
                    deferredPrompt.prompt();
                    deferredPrompt.userChoice.then((choiceResult) => {
                        console.log('PWA install choice:', choiceResult.outcome);
                        deferredPrompt = null;
                        dismissInstall();
                    });
                }
            }
            
            function dismissInstall() {
                if (window.installBanner) {
                    window.installBanner.remove();
                }
            }
            
            function showUpdateNotification() {
                const updateBanner = document.createElement('div');
                updateBanner.className = 'fixed bottom-20 left-4 right-4 bg-blue-500 text-white p-3 rounded-lg shadow-lg z-50 flex items-center justify-between';
                updateBanner.innerHTML = \`
                    <div class="flex items-center">
                        <i class="fas fa-sync-alt mr-2"></i>
                        <span class="text-sm">Dostępna jest nowa wersja aplikacji</span>
                    </div>
                    <button onclick="updatePWA()" class="bg-white text-blue-500 px-3 py-1 rounded text-sm">Zaktualizuj</button>
                \`;
                document.body.appendChild(updateBanner);
            }
            
            function updatePWA() {
                if (navigator.serviceWorker.controller) {
                    navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
                }
                window.location.reload();
            }
            
            // Analytics Events
            function trackEvent(eventName, parameters = {}) {
                if (typeof gtag !== 'undefined') {
                    gtag('event', eventName, {
                        app_name: 'Eternal App',
                        ...parameters
                    });
                }
            }
            
            // Track PWA usage
            if (window.matchMedia('(display-mode: standalone)').matches) {
                trackEvent('pwa_launch', { mode: 'standalone' });
            }
        <\/script>
    </body>
    </html>
  `));const Fe=new bt,fa=Object.assign({"/src/index.tsx":N});let wt=!1;for(const[,e]of Object.entries(fa))e&&(Fe.all("*",t=>{let a;try{a=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,a)}),Fe.notFound(t=>{let a;try{a=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,a)}),wt=!0);if(!wt)throw new Error("Can't import modules from ['/src/index.ts','/src/index.tsx','/app/server.ts']");export{Fe as default};

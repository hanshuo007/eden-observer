(function(){var e=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}};function t(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function n(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function r(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function i(){let e=r(`canvas`);return e.style.display=`block`,e}function a(...e){let t=`THREE.`+e.shift();xi?xi(`log`,t,...e):console.log(t,...e)}function o(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function s(...e){e=o(e);let t=`THREE.`+e.shift();if(xi)xi(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function c(...e){e=o(e);let t=`THREE.`+e.shift();if(xi)xi(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function l(...e){let t=e.join(` `);t in bi||(bi[t]=!0,s(...e))}function u(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function d(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wi[e&255]+wi[e>>8&255]+wi[e>>16&255]+wi[e>>24&255]+`-`+wi[t&255]+wi[t>>8&255]+`-`+wi[t>>16&15|64]+wi[t>>24&255]+`-`+wi[n&63|128]+wi[n>>8&255]+`-`+wi[n>>16&255]+wi[n>>24&255]+wi[r&255]+wi[r>>8&255]+wi[r>>16&255]+wi[r>>24&255]).toLowerCase()}function f(e,t,n){return Math.max(t,Math.min(n,e))}function p(e,t){return(e%t+t)%t}function m(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function h(e,t,n){return e===t?0:(n-e)/(t-e)}function g(e,t,n){return(1-n)*e+n*t}function _(e,t,n,r){return g(e,t,1-Math.exp(-n*r))}function v(e,t=1){return t-Math.abs(p(e,t*2)-t)}function y(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)}function b(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)}function x(e,t){return e+Math.floor(Math.random()*(t-e+1))}function S(e,t){return e+Math.random()*(t-e)}function C(e){return e*(.5-Math.random())}function w(e){e!==void 0&&(Ti=e);let t=Ti+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function T(e){return e*Ei}function E(e){return e*ea}function D(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function O(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function k(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function A(e,t,n,r,i){let a=Math.cos,o=Math.sin,c=a(n/2),l=o(n/2),u=a((t+r)/2),d=o((t+r)/2),f=a((t-r)/2),p=o((t-r)/2),m=a((r-t)/2),h=o((r-t)/2);switch(i){case`XYX`:e.set(c*d,l*f,l*p,c*u);break;case`YZY`:e.set(l*p,c*d,l*f,c*u);break;case`ZXZ`:e.set(l*f,l*p,c*d,c*u);break;case`XZX`:e.set(c*d,l*h,l*m,c*u);break;case`YXY`:e.set(l*m,c*d,l*h,c*u);break;case`ZYZ`:e.set(l*h,l*m,c*d,c*u);break;default:s(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function j(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function M(e,t){if(t.constructor===Float32Array)return e;let n=j(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ee(e,t){if(t.constructor===Float32Array)return e;let n=j(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}function te(){let e={enabled:!0,workingColorSpace:pi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=N(e.r),e.g=N(e.g),e.b=N(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ne(e.r),e.g=ne(e.g),e.b=ne(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pi]:{primaries:t,whitePoint:r,transfer:mi,toXYZ:oa,fromXYZ:sa,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:t,whitePoint:r,transfer:hi,toXYZ:oa,fromXYZ:sa,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),e}function N(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ne(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}function re(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?la.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(s(`Texture: Unable to serialize Texture.`),{})}function P(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}function ie(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){nc.fromArray(e,a);let o=i.x*Math.abs(nc.x)+i.y*Math.abs(nc.y)+i.z*Math.abs(nc.z),s=t.dot(nc),c=n.dot(nc),l=r.dot(nc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}function ae(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gl.copy(s),gl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gl);return c<n.near||c>n.far?null:{distance:c,point:gl.clone(),object:e}}function oe(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ul),e.getVertexPosition(c,dl),e.getVertexPosition(l,fl);let u=ae(e,t,n,r,ul,dl,fl,hl);if(u){let e=new H;hs.getBarycoord(hl,ul,dl,fl,e),i&&(u.uv=hs.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=hs.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=hs.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};hs.getNormal(ul,dl,fl,t.normal),u.face=t,u.barycoord=e}return u}function F(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(xu.fromBufferAttribute(s,i),Su.fromBufferAttribute(s,a),n.distanceSqToSegment(xu,Su,Eu,ed)>r)return;Eu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Eu);if(!(c<t.near||c>t.far))return{distance:c,point:ed.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}function se(e,t,n,r,i,a,o){let s=sd.distanceSqToPoint(e);if(s<n){let n=new H;sd.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function ce(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}function le(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ue(e,t){let n=1-e;return n*n*t}function de(e,t){return 2*(1-e)*e*t}function fe(e,t){return e*e*t}function pe(e,t,n,r){return ue(e,t)+de(e,n)+fe(e,r)}function me(e,t){let n=1-e;return n*n*n*t}function he(e,t){let n=1-e;return 3*n*n*e*t}function ge(e,t){return 3*(1-e)*e*e*t}function _e(e,t){return e*e*e*t}function ve(e,t,n,r,i){return me(e,t)+he(e,n)+ge(e,r)+_e(e,i)}function ye(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(be(i))i.isRenderTargetTexture?(s(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(be(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function I(e){let t={};for(let n=0;n<e.length;n++){let r=ye(e[n]);for(let e in r)t[e]=r[e]}return t}function be(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xe(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Se(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:W.workingColorSpace}function Ce(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function we(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Te(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ee(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function L(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Te(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ee(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}function et(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function tt(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}function nt(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}function R(){this._document.hidden===!1&&this.reset()}function rt(e,t,n,r){let i=z(r);switch(n){case dn:return e*t;case gn:case _n:return e*t/i.components*i.byteLength;case vn:case yn:return e*t*2/i.components*i.byteLength;case fn:return e*t*3/i.components*i.byteLength;case pn:case bn:return e*t*4/i.components*i.byteLength;case xn:case Sn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Cn:case wn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case En:case tr:return Math.max(e,16)*Math.max(t,8)/4;case Tn:case er:return Math.max(e,8)*Math.max(t,8)/2;case nr:case rr:case ar:case or:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ir:case sr:case cr:case lr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ur:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case dr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case mr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _r:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case vr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case yr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case br:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Sr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Cr:case wr:case Tr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Er:case ei:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ti:case ni:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function z(e){switch(e){case wt:case Tt:return{byteLength:1,components:1};case en:case Et:case an:return{byteLength:2,components:1};case on:case sn:return{byteLength:2,components:4};case nn:case tn:case rn:return{byteLength:4,components:1};case ln:case un:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var B,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn,xn,Sn,Cn,wn,Tn,En,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr,fr,pr,mr,hr,gr,_r,vr,yr,br,xr,Sr,Cr,wr,Tr,Er,ei,ti,ni,ri,ii,ai,oi,si,ci,li,ui,di,fi,pi,mi,hi,gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti,Ei,ea,ta,V,na,H,ra,ia,U,aa,oa,sa,W,ca,la,ua,da,fa,pa,ma,G,ha,ga,_a,va,K,ya,ba,xa,Sa,Ca,wa,Ta,Ea,eo,to,no,ro,io,ao,oo,so,co,lo,uo,fo,po,mo,ho,go,_o,vo,yo,bo,xo,So,Co,wo,To,q,Eo,es,ts,ns,rs,is,as,os,ss,cs,ls,us,ds,fs,ps,ms,hs,gs,_s,vs,ys,bs,xs,Ss,Cs,ws,Ts,Es,ec,tc,nc,rc,ic,ac,oc,sc,cc,J,lc,uc,dc,fc,pc,mc,hc,gc,_c,vc,yc,bc,xc,Sc,Cc,wc,Tc,Ec,el,tl,nl,rl,il,al,ol,sl,cl,ll,ul,dl,fl,pl,ml,hl,gl,Y,_l,vl,yl,bl,xl,Sl,Cl,wl,Tl,El,eu,tu,nu,ru,iu,au,ou,su,cu,lu,uu,du,fu,pu,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu,wu,Tu,Eu,ed,td,nd,rd,id,ad,od,sd,cd,ld,ud,dd,fd,pd,md,hd,gd,_d,vd,yd,bd,xd,Sd,Cd,wd,Td,Ed,ef,tf,nf,rf,af,of,sf,cf,lf,uf,df,ff,pf,mf,hf,gf,_f,vf,yf,bf,xf,X,Sf,Cf,wf,Tf,Ef,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p,vp,yp,bp,xp,Sp,Cp,wp,Tp,Ep,em,tm,nm,rm,im,am,om,sm,cm,lm,um,dm,fm,pm,mm,hm,gm,_m,vm,ym,bm,xm,Sm,Cm,wm,Tm,Em,eh,th,nh,rh,ih,ah,oh,sh=e((()=>{ft={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pt={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mt=`attached`,ht=1e3,gt=1001,_t=1002,vt=1003,yt=1004,bt=1005,xt=1006,St=1007,Ct=1008,wt=1009,Tt=1010,Et=1011,en=1012,tn=1013,nn=1014,rn=1015,an=1016,on=1017,sn=1018,cn=1020,ln=35902,un=35899,dn=1021,fn=1022,pn=1023,mn=1026,hn=1027,gn=1028,_n=1029,vn=1030,yn=1031,bn=1033,xn=33776,Sn=33777,Cn=33778,wn=33779,Tn=35840,En=35841,er=35842,tr=35843,nr=36196,rr=37492,ir=37496,ar=37488,or=37489,sr=37490,cr=37491,lr=37808,ur=37809,dr=37810,fr=37811,pr=37812,mr=37813,hr=37814,gr=37815,_r=37816,vr=37817,yr=37818,br=37819,xr=37820,Sr=37821,Cr=36492,wr=36494,Tr=36495,Er=36283,ei=36284,ti=36285,ni=36286,ri=2300,ii=2301,ai=2302,oi=2303,si=2400,ci=2401,li=2402,ui=3200,di=3201,fi=`srgb`,pi=`srgb-linear`,mi=`linear`,hi=`srgb`,gi=7680,_i=35044,vi=35048,yi=2e3,bi={},xi=null,Si={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ti=1234567,Ei=Math.PI/180,ea=180/Math.PI,ta={DEG2RAD:Ei,RAD2DEG:ea,generateUUID:d,clamp:f,euclideanModulo:p,mapLinear:m,inverseLerp:h,lerp:g,damp:_,pingpong:v,smoothstep:y,smootherstep:b,randInt:x,randFloat:S,randFloatSpread:C,seededRandom:w,degToRad:T,radToDeg:E,isPowerOfTwo:D,ceilPowerOfTwo:O,floorPowerOfTwo:k,setQuaternionFromProperEuler:A,normalize:ee,denormalize:M},lt=Symbol.iterator,V=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=f(this.x,e.x,t.x),this.y=f(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=f(this.x,e,t),this.y=f(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(f(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(f(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[lt](){yield this.x,yield this.y}},B=V,B.prototype.isVector2=!0,na=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),d=o(i/2),f=c(n/2),p=c(r/2),m=c(i/2);switch(a){case`XYZ`:this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case`YXZ`:this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case`ZXY`:this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case`ZYX`:this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case`YZX`:this._x=f*u*d+l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d-f*p*m;break;case`XZY`:this._x=f*u*d-l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d+f*p*m;break;default:s(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(f(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ut=Symbol.iterator,H=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ia.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ia.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=f(this.x,e.x,t.x),this.y=f(this.y,e.y,t.y),this.z=f(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=f(this.x,e,t),this.y=f(this.y,e,t),this.z=f(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(f(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ra.copy(this).projectOnVector(e),this.sub(ra)}reflect(e){return this.sub(ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(f(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[ut](){yield this.x,yield this.y,yield this.z}},it=H,it.prototype.isVector3=!0,ra=new H,ia=new na,U=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return l(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(aa.makeScale(e,t)),this}rotate(e){return l(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(aa.makeRotation(-e)),this}translate(e,t){return l(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},at=U,at.prototype.isMatrix3=!0,aa=new U,oa=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sa=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),W=te(),la=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ca===void 0&&(ca=r(`canvas`)),ca.width=e.width,ca.height=e.height;let t=ca.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ca}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=r(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let e=0;e<a.length;e++)a[e]=N(a[e]/255)*255;return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(N(t[e]/255)*255):t[e]=N(t[e]);return{data:t,width:e.width,height:e.height}}return s(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ua=0,da=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ua++}),this.uuid=d(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(re(r[t].image)):e.push(re(r[t]))}else e=re(r);n.url=e}return t||(e.images[this.uuid]=n),n}},fa=0,pa=new H,ma=class e extends Ci{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=gt,i=gt,a=xt,o=Ct,s=pn,c=wt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fa++}),this.uuid=d(),this.name=``,this.source=new da(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pa).x}get height(){return this.source.getSize(pa).y}get depth(){return this.source.getSize(pa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){s(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?s(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ht:e.x-=Math.floor(e.x);break;case gt:e.x=e.x<0?0:1;break;case _t:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ht:e.y-=Math.floor(e.y);break;case gt:e.y=e.y<0?0:1;break;case _t:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}},ma.DEFAULT_IMAGE=null,ma.DEFAULT_MAPPING=300,ma.DEFAULT_ANISOTROPY=1,dt=Symbol.iterator,G=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=f(this.x,e.x,t.x),this.y=f(this.y,e.y,t.y),this.z=f(this.z,e.z,t.z),this.w=f(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=f(this.x,e,t),this.y=f(this.y,e,t),this.z=f(this.z,e,t),this.w=f(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(f(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[dt](){yield this.x,yield this.y,yield this.z,yield this.w}},ot=G,ot.prototype.isVector4=!0,ha=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new G(0,0,e,t),this.scissorTest=!1,this.viewport=new G(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ma({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new da(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ga=class extends ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends ma{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=gt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},va=class extends ma{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=gt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},st=K=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ya.setFromMatrixColumn(e,0).length(),i=1/ya.setFromMatrixColumn(e,1).length(),a=1/ya.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xa,e,Sa)}lookAt(e,t,n){let r=this.elements;return Ta.subVectors(e,t),Ta.lengthSq()===0&&(Ta.z=1),Ta.normalize(),Ca.crossVectors(n,Ta),Ca.lengthSq()===0&&(Math.abs(n.z)===1?Ta.x+=1e-4:Ta.z+=1e-4,Ta.normalize(),Ca.crossVectors(n,Ta)),Ca.normalize(),wa.crossVectors(Ta,Ca),r[0]=Ca.x,r[4]=wa.x,r[8]=Ta.x,r[1]=Ca.y,r[5]=wa.y,r[9]=Ta.y,r[2]=Ca.z,r[6]=wa.z,r[10]=Ta.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ya.set(r[0],r[1],r[2]).length(),o=ya.set(r[4],r[5],r[6]).length(),s=ya.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ba.copy(this);let c=1/a,l=1/o,u=1/s;return ba.elements[0]*=c,ba.elements[1]*=c,ba.elements[2]*=c,ba.elements[4]*=l,ba.elements[5]*=l,ba.elements[6]*=l,ba.elements[8]*=u,ba.elements[9]*=u,ba.elements[10]*=u,t.setFromRotationMatrix(ba),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yi,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yi,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},st.prototype.isMatrix4=!0,ya=new H,ba=new K,xa=new H(0,0,0),Sa=new H(1,1,1),Ca=new H,wa=new H,Ta=new H,Ea=new K,eo=new na,to=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],p=r[6],m=r[10];switch(t){case`XYZ`:this._y=Math.asin(f(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(p,l),this._z=0);break;case`YXZ`:this._x=Math.asin(-f(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,i),this._z=0);break;case`ZXY`:this._x=Math.asin(f(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,i));break;case`ZYX`:this._y=Math.asin(-f(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,i)):(this._x=0,this._z=Math.atan2(-a,l));break;case`YZX`:this._z=Math.asin(f(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,i)):(this._x=0,this._y=Math.atan2(o,m));break;case`XZY`:this._z=Math.asin(-f(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-u,m),this._y=0);break;default:s(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ea.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ea,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eo.setFromEuler(this),this.setFromQuaternion(eo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}},to.DEFAULT_ORDER=`XYZ`,no=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ro=0,io=new H,ao=new na,oo=new K,so=new H,co=new H,lo=new H,uo=new na,fo=new H(1,0,0),po=new H(0,1,0),mo=new H(0,0,1),ho={type:`added`},go={type:`removed`},_o={type:`childadded`,child:null},vo={type:`childremoved`,child:null},yo=class e extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=d(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new to,r=new na,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new U}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.multiply(ao),this}rotateOnWorldAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.premultiply(ao),this}rotateX(e){return this.rotateOnAxis(fo,e)}rotateY(e){return this.rotateOnAxis(po,e)}rotateZ(e){return this.rotateOnAxis(mo,e)}translateOnAxis(e,t){return io.copy(e).applyQuaternion(this.quaternion),this.position.add(io.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fo,e)}translateY(e){return this.translateOnAxis(po,e)}translateZ(e){return this.translateOnAxis(mo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oo.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oo.lookAt(co,so,this.up):oo.lookAt(so,co,this.up),this.quaternion.setFromRotationMatrix(oo),r&&(oo.extractRotation(r.matrixWorld),ao.setFromRotationMatrix(oo),this.quaternion.premultiply(ao.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(c(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ho),_o.child=e,this.dispatchEvent(_o),_o.child=null):c(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(go),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oo.multiply(e.parent.matrixWorld)),e.applyMatrix4(oo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ho),_o.child=e,this.dispatchEvent(_o),_o.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,lo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,uo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}},yo.DEFAULT_UP=new H(0,1,0),yo.DEFAULT_MATRIX_AUTO_UPDATE=!0,yo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,bo=class extends yo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xo={type:`move`},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Co={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wo={h:0,s:0,l:0},To={h:0,s:0,l:0},q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,W.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=W.workingColorSpace){return this.r=e,this.g=t,this.b=n,W.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=W.workingColorSpace){if(e=p(e,1),t=f(t,0,1),n=f(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=P(i,r,e+1/3),this.g=P(i,r,e),this.b=P(i,r,e-1/3)}return W.colorSpaceToWorking(this,r),this}setStyle(e,t=fi){function n(t){t!==void 0&&parseFloat(t)<1&&s(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:s(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);s(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fi){let n=Co[e.toLowerCase()];return n===void 0?s(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=N(e.r),this.g=N(e.g),this.b=N(e.b),this}copyLinearToSRGB(e){return this.r=ne(e.r),this.g=ne(e.g),this.b=ne(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fi){return W.workingToColorSpace(Eo.copy(this),e),Math.round(f(Eo.r*255,0,255))*65536+Math.round(f(Eo.g*255,0,255))*256+Math.round(f(Eo.b*255,0,255))}getHexString(e=fi){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=W.workingColorSpace){W.workingToColorSpace(Eo.copy(this),t);let n=Eo.r,r=Eo.g,i=Eo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=W.workingColorSpace){return W.workingToColorSpace(Eo.copy(this),t),e.r=Eo.r,e.g=Eo.g,e.b=Eo.b,e}getStyle(e=fi){W.workingToColorSpace(Eo.copy(this),e);let t=Eo.r,n=Eo.g,r=Eo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wo),this.setHSL(wo.h+e,wo.s+t,wo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wo),e.getHSL(To);let n=g(wo.h,To.h,t),r=g(wo.s,To.s,t),i=g(wo.l,To.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Eo=new q,q.NAMES=Co,es=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ts=class extends yo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new to,this.environmentIntensity=1,this.environmentRotation=new to,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ns=new H,rs=new H,is=new H,as=new H,os=new H,ss=new H,cs=new H,ls=new H,us=new H,ds=new H,fs=new G,ps=new G,ms=new G,hs=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ns.subVectors(e,t),r.cross(ns);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ns.subVectors(r,t),rs.subVectors(n,t),is.subVectors(e,t);let a=ns.dot(ns),o=ns.dot(rs),s=ns.dot(is),c=rs.dot(rs),l=rs.dot(is),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,as)!==null&&as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,as)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,as.x),s.addScaledVector(a,as.y),s.addScaledVector(o,as.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fs.setScalar(0),ps.setScalar(0),ms.setScalar(0),fs.fromBufferAttribute(e,t),ps.fromBufferAttribute(e,n),ms.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fs,i.x),a.addScaledVector(ps,i.y),a.addScaledVector(ms,i.z),a}static isFrontFacing(e,t,n,r){return ns.subVectors(n,t),rs.subVectors(e,t),ns.cross(rs).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ns.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),ns.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;os.subVectors(r,n),ss.subVectors(i,n),ls.subVectors(e,n);let s=os.dot(ls),c=ss.dot(ls);if(s<=0&&c<=0)return t.copy(n);us.subVectors(e,r);let l=os.dot(us),u=ss.dot(us);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(os,a);ds.subVectors(e,i);let f=os.dot(ds),p=ss.dot(ds);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ss,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return cs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(cs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(os,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gs=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vs):vs.fromBufferAttribute(r,t),vs.applyMatrix4(e.matrixWorld),this.expandByPoint(vs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vs),vs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),ec.subVectors(this.max,Es),bs.subVectors(e.a,Es),xs.subVectors(e.b,Es),Ss.subVectors(e.c,Es),Cs.subVectors(xs,bs),ws.subVectors(Ss,xs),Ts.subVectors(bs,Ss);let t=[0,-Cs.z,Cs.y,0,-ws.z,ws.y,0,-Ts.z,Ts.y,Cs.z,0,-Cs.x,ws.z,0,-ws.x,Ts.z,0,-Ts.x,-Cs.y,Cs.x,0,-ws.y,ws.x,0,-Ts.y,Ts.x,0];return!ie(t,bs,xs,Ss,ec)||(t=[1,0,0,0,1,0,0,0,1],!ie(t,bs,xs,Ss,ec))?!1:(tc.crossVectors(Cs,ws),t=[tc.x,tc.y,tc.z],ie(t,bs,xs,Ss,ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_s=[new H,new H,new H,new H,new H,new H,new H,new H],vs=new H,ys=new gs,bs=new H,xs=new H,Ss=new H,Cs=new H,ws=new H,Ts=new H,Es=new H,ec=new H,tc=new H,nc=new H,rc=new H,ic=new V,ac=0,oc=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ac++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_i,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e===void 0?void 0:j(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix4(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyNormalMatrix(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.transformDirection(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?M(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ee(e,this.array):Math.round(e*t)}},sc=class extends oc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cc=class extends oc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends oc{constructor(e,t,n){super(new Float32Array(e),t,n)}},lc=new gs,uc=new H,dc=new H,fc=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uc.subVectors(e,this.center);let t=uc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uc.copy(e.center).add(dc)),this.expandByPoint(uc.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pc=0,mc=new K,hc=new yo,gc=new H,_c=new gs,vc=new gs,yc=new H,bc=class e extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=d(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(t(e)?cc:sc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mc.makeRotationFromQuaternion(e),this.applyMatrix4(mc),this}rotateX(e){return mc.makeRotationX(e),this.applyMatrix4(mc),this}rotateY(e){return mc.makeRotationY(e),this.applyMatrix4(mc),this}rotateZ(e){return mc.makeRotationZ(e),this.applyMatrix4(mc),this}translate(e,t,n){return mc.makeTranslation(e,t,n),this.applyMatrix4(mc),this}scale(e,t,n){return mc.makeScale(e,t,n),this.applyMatrix4(mc),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gc).negate(),this.translate(gc.x,gc.y,gc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&s(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)c(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_c.setFromBufferAttribute(n),this.morphTargetsRelative?(yc.addVectors(this.boundingBox.min,_c.min),this.boundingBox.expandByPoint(yc),yc.addVectors(this.boundingBox.max,_c.max),this.boundingBox.expandByPoint(yc)):(this.boundingBox.expandByPoint(_c.min),this.boundingBox.expandByPoint(_c.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&c(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)c(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(_c.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vc.setFromBufferAttribute(n),this.morphTargetsRelative?(yc.addVectors(_c.min,vc.min),_c.expandByPoint(yc),yc.addVectors(_c.max,vc.max),_c.expandByPoint(yc)):(_c.expandByPoint(vc.min),_c.expandByPoint(vc.max))}_c.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yc.fromBufferAttribute(a,t),o&&(gc.fromBufferAttribute(e,t),yc.add(gc)),r=Math.max(r,n.distanceToSquared(yc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&c(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){c(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new oc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],l=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let u=new H,d=new H,f=new H,p=new V,m=new V,h=new V,g=new H,_=new H;function v(e,t,r){l[e]=l[t]=l[r]=1,u.fromBufferAttribute(n,e),d.fromBufferAttribute(n,t),f.fromBufferAttribute(n,r),p.fromBufferAttribute(i,e),m.fromBufferAttribute(i,t),h.fromBufferAttribute(i,r),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let a=1/(m.x*h.y-h.x*m.y);isFinite(a)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(a),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(a),o[e].add(g),o[t].add(g),o[r].add(g),s[e].add(_),s[t].add(_),s[r].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let t=0,n=y.length;t<n;++t){let n=y[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)v(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let b=new H,x=new H,S=new H,C=new H;function w(e){S.fromBufferAttribute(r,e),C.copy(S);let t=o[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(s[e])<0?-1:1;a.setXYZW(e,b.x,b.y,b.z,n)}for(let e=0,t=n.count;e<t;++e)l[e]&&w(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new oc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yc.fromBufferAttribute(e,t),yc.normalize(),e.setXYZ(t,yc.x,yc.y,yc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new oc(a,r,i)}if(this.index===null)return s(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xc=new H,Sc=new H,Cc=new U,wc=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xc.subVectors(n,t).cross(Sc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cc.getNormalMatrix(e),r=this.coplanarPoint(xc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tc=0,Ec=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=d(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){s(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?s(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},el=new H,tl=new H,nl=new H,rl=new H,il=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,el)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=el.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(el.copy(this.origin).addScaledVector(this.direction,t),el.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tl.copy(e).add(t).multiplyScalar(.5),nl.copy(t).sub(e).normalize(),rl.copy(this.origin).sub(tl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(nl),o=rl.dot(this.direction),s=-rl.dot(nl),c=rl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tl).addScaledVector(nl,d),f}intersectSphere(e,t){if(e.radius<0)return null;el.subVectors(e.center,this.origin);let n=el.dot(this.direction),r=el.dot(el)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,el)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,P=E-N*D,ie=O-te*A,ae=k-N*A,oe=j-te*ee,F=M-N*ee,se=oe*ae-F*ie,ce=re*F-P*oe,le=ie*P-ae*re;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ne*(se*D+ce*A+le*ee);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},al=class extends Ec{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new to,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ol=new K,sl=new il,cl=new fc,ll=new H,ul=new H,dl=new H,fl=new H,pl=new H,ml=new H,hl=new H,gl=new H,Y=class extends yo{constructor(e=new bc,t=new al){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ml.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(pl.fromBufferAttribute(s,e),a?ml.addScaledVector(pl,r):ml.addScaledVector(pl.sub(t),r))}t.add(ml)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(i),sl.copy(e.ray).recast(e.near),cl.containsPoint(sl.origin)===!1&&(sl.intersectSphere(cl,ll)===null||sl.origin.distanceToSquared(ll)>(e.far-e.near)**2)||(ol.copy(i).invert(),sl.copy(e.ray).applyMatrix4(ol),(n.boundingBox===null||sl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,sl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=oe(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=oe(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=oe(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=oe(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}},_l=new G,vl=new G,yl=new G,bl=new G,xl=new K,Sl=new H,Cl=new fc,wl=new K,Tl=new il,El=class extends Y{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=mt,this.bindMatrix=new K,this.bindMatrixInverse=new K,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gs),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Sl),this.boundingBox.expandByPoint(Sl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Sl),this.boundingSphere.expandByPoint(Sl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(r),e.ray.intersectsSphere(Cl)!==!1&&(wl.copy(r).invert(),Tl.copy(e.ray).applyMatrix4(wl),this.boundingBox===null||Tl.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Tl))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new G,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():s(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;vl.fromBufferAttribute(r.attributes.skinIndex,e),yl.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(_l.copy(t),t.set(0,0,0,0)):(_l.set(t.x,t.y,t.z,1),t.set(0,0,0)),_l.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=yl.getComponent(e);if(r!==0){let i=vl.getComponent(e);xl.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(bl.copy(_l).applyMatrix4(xl),r)}}return t.isVector4&&(t.w=_l.w),t.applyMatrix4(this.bindMatrixInverse)}},eu=class extends yo{constructor(){super(),this.isBone=!0,this.type=`Bone`}},tu=class extends ma{constructor(e=null,t=1,n=1,r,i,a,o,s,c=vt,l=vt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nu=new K,ru=new K,iu=class e{constructor(e=[],t=[]){this.uuid=d(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){s(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new K)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new K;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ru;nu.multiplyMatrices(i,t[r]),nu.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new tu(t,e,e,pn,rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(s(`Skeleton: No bone found with UUID:`,r),i=new eu),this.bones.push(i),this.boneInverses.push(new K().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},au=class extends oc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ou=new K,su=new K,cu=[],lu=new gs,uu=new K,du=new Y,fu=new fc,pu=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new au(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,uu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ou),lu.copy(e.boundingBox).applyMatrix4(ou),this.boundingBox.union(lu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ou),fu.copy(e.boundingSphere).applyMatrix4(ou),this.boundingSphere.union(fu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(du.geometry=this.geometry,du.material=this.material,du.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(n),e.ray.intersectsSphere(fu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ou),su.multiplyMatrices(n,ou),du.matrixWorld=su,du.raycast(e,cu);for(let e=0,n=cu.length;e<n;e++){let n=cu[e];n.instanceId=i,n.object=this,t.push(n)}cu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new au(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new tu(new Float32Array(r*this.count),r,this.count,gn,rn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mu=new fc,hu=new V(.5,.5),gu=new H,_u=class{constructor(e=new wc,t=new wc,n=new wc,r=new wc,i=new wc,a=new wc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mu)}intersectsSprite(e){mu.center.set(0,0,0);let t=hu.distanceTo(e.center);return mu.radius=.7071067811865476+t,mu.applyMatrix4(e.matrixWorld),this.intersectsSphere(mu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gu.x=r.normal.x>0?e.max.x:e.min.x,gu.y=r.normal.y>0?e.max.y:e.min.y,gu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new K,yu=class e{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _u),n[e].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _u),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bu=class extends Ec{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xu=new H,Su=new H,Cu=new K,wu=new il,Tu=new fc,Eu=new H,ed=new H,td=class extends yo{constructor(e=new bc,t=new bu){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)xu.fromBufferAttribute(t,e-1),Su.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=xu.distanceTo(Su);e.setAttribute(`lineDistance`,new J(n,1))}else s(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tu.copy(n.boundingSphere),Tu.applyMatrix4(r),Tu.radius+=i,e.ray.intersectsSphere(Tu)===!1)return;Cu.copy(r).invert(),wu.copy(e.ray).applyMatrix4(Cu);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=F(this,e,wu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=F(this,e,wu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=F(this,e,wu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=F(this,e,wu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},nd=new H,rd=new H,id=class extends td{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)nd.fromBufferAttribute(t,e),rd.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+nd.distanceTo(rd);e.setAttribute(`lineDistance`,new J(n,1))}else s(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ad=class extends Ec{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},od=new K,sd=new il,cd=new fc,ld=new H,ud=class extends yo{constructor(e=new bc,t=new ad){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cd.copy(n.boundingSphere),cd.applyMatrix4(r),cd.radius+=i,e.ray.intersectsSphere(cd)===!1)return;od.copy(r).invert(),sd.copy(e.ray).applyMatrix4(od);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ld.fromBufferAttribute(l,n),se(ld,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ld.fromBufferAttribute(l,a),se(ld,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},dd=class extends ma{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fd=class extends ma{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pd=class extends ma{constructor(e,t,n=nn,r,i,a,o=vt,s=vt,c,l=mn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},md=class extends pd{constructor(e,t=nn,n=301,r,i,a=vt,o=vt,s,c=mn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hd=class extends ma{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gd=class e extends bc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_d=class e extends bc{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vd=class e extends bc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yd=class e extends vd{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bd=class e extends bc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xd=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){s(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new K;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(f(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(f(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sd=class extends xd{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cd=class extends Sd{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}},wd=new H,Td=new H,Ed=new ce,ef=new ce,tf=new ce,nf=class extends xd{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Td.subVectors(r[0],r[1]).add(r[0]),c=Td);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(wd.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=wd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ed.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ef.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),tf.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ed.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ef.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),tf.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ed.calc(s),ef.calc(s),tf.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},rf=class extends xd{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ve(e,r.x,i.x,a.x,o.x),ve(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},af=class extends xd{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ve(e,r.x,i.x,a.x,o.x),ve(e,r.y,i.y,a.y,o.y),ve(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},of=class extends xd{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sf=class extends xd{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cf=class extends xd{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pe(e,r.x,i.x,a.x),pe(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lf=class extends xd{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pe(e,r.x,i.x,a.x),pe(e,r.y,i.y,a.y),pe(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uf=class extends xd{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(le(o,s.x,c.x,l.x,u.x),le(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},df=Object.freeze({__proto__:null,ArcCurve:Cd,CatmullRomCurve3:nf,CubicBezierCurve:rf,CubicBezierCurve3:af,EllipseCurve:Sd,LineCurve:of,LineCurve3:sf,QuadraticBezierCurve:cf,QuadraticBezierCurve3:lf,SplineCurve:uf}),ff=class e extends bd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pf=class e extends bc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},mf=class e extends bc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hf=class e extends bc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},gf=class e extends bc{constructor(e=new lf(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new df[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},_f={clone:ye,merge:I},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bf=class extends Ec{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ye(e.uniforms),this.uniformsGroups=xe(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xf=class extends bf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},X=class extends Ec{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new to,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sf=class extends Ec{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new to,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cf=class extends Ec{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ui,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wf=class extends Ec{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Tf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ef=class extends Tf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:si,endingEnd:si}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ci:i=e,o=2*t-n;break;case li:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ci:a=e,s=2*n-t;break;case li:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ep=class extends Tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},tp=class extends Tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},np=class extends Tf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=L(n,t,g,y,r);i[p]=Te(x,o,_,b,m)}return i}},rp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ce(t,this.TimeBufferType),this.values=Ce(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ce(e.times,Array),values:Ce(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),we(e.settings)&&(n.settings={inTangents:Ce(e.settings.inTangents,Array),outTangents:Ce(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new np(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ri:t=this.InterpolantFactoryMethodDiscrete;break;case ii:t=this.InterpolantFactoryMethodLinear;break;case ai:t=this.InterpolantFactoryMethodSmooth;break;case oi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return s(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ri;case this.InterpolantFactoryMethodLinear:return ii;case this.InterpolantFactoryMethodSmooth:return ai;case this.InterpolantFactoryMethodBezier:return oi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;we(this.settings)&&(et(this.settings.inTangents,e),et(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;we(this.settings)&&(tt(this.settings.inTangents,e),tt(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(c(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(c(`KeyframeTrack: Track is empty.`,this),e=!1);let o=null;for(let t=0;t!==a;t++){let n=r[t];if(typeof n==`number`&&isNaN(n)){c(`KeyframeTrack: Time is not a valid number.`,this,t,n),e=!1;break}if(o!==null&&o>n){c(`KeyframeTrack: Out of order keys.`,this,t,n,o),e=!1;break}o=n}if(i!==void 0&&n(i))for(let t=0,n=i.length;t!==n;++t){let n=i[t];if(isNaN(n)){c(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ai,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,we(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}},rp.prototype.ValueTypeName=``,rp.prototype.TimeBufferType=Float32Array,rp.prototype.ValueBufferType=Float32Array,rp.prototype.DefaultInterpolation=ii,ip=class extends rp{constructor(e,t,n){super(e,t,n)}},ip.prototype.ValueTypeName=`bool`,ip.prototype.ValueBufferType=Array,ip.prototype.DefaultInterpolation=ri,ip.prototype.InterpolantFactoryMethodLinear=void 0,ip.prototype.InterpolantFactoryMethodSmooth=void 0,ap=class extends rp{constructor(e,t,n,r){super(e,t,n,r)}},ap.prototype.ValueTypeName=`color`,op=class extends rp{constructor(e,t,n,r){super(e,t,n,r)}},op.prototype.ValueTypeName=`number`,sp=class extends Tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)na.slerpFlat(i,0,a,c-o,a,c,s);return i}},cp=class extends rp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new sp(this.times,this.values,this.getValueSize(),e)}},cp.prototype.ValueTypeName=`quaternion`,cp.prototype.InterpolantFactoryMethodSmooth=void 0,lp=class extends rp{constructor(e,t,n){super(e,t,n)}},lp.prototype.ValueTypeName=`string`,lp.prototype.ValueBufferType=Array,lp.prototype.DefaultInterpolation=ri,lp.prototype.InterpolantFactoryMethodLinear=void 0,lp.prototype.InterpolantFactoryMethodSmooth=void 0,up=class extends rp{constructor(e,t,n,r){super(e,t,n,r)}},up.prototype.ValueTypeName=`vector`,dp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(nt(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!nt(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},fp=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},pp=new fp,mp=class{constructor(e){this.manager=e===void 0?pp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}},mp.DEFAULT_MATERIAL_NAME=`__DEFAULT`,hp=new WeakMap,gp=class extends mp{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,o=dp.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0);else{let e=hp.get(o);e===void 0&&(e=[],hp.set(o,e)),e.push({onLoad:t,onError:i})}return o}let s=r(`img`);function c(){u(),t&&t(this);let n=hp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}hp.delete(this),a.manager.itemEnd(e)}function l(t){u(),i&&i(t),dp.remove(`image:${e}`);let n=hp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}hp.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){s.removeEventListener(`load`,c,!1),s.removeEventListener(`error`,l,!1)}return s.addEventListener(`load`,c,!1),s.addEventListener(`error`,l,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),dp.add(`image:${e}`,s),a.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},_p=class extends mp{constructor(e){super(e)}load(e,t,n,r){let i=new ma,a=new gp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},vp=class extends yo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yp=class extends vp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(yo.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bp=new K,xp=new H,Sp=new H,Cp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=wt,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _u,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new G(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(xp),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wp=new H,Tp=new na,Ep=new H,em=class extends yo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wp,Tp,Ep),Ep.x===1&&Ep.y===1&&Ep.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wp,Tp,Ep.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wp,Tp,Ep),Ep.x===1&&Ep.y===1&&Ep.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wp,Tp,Ep.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tm=new H,nm=new V,rm=new V,im=class extends em{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ei*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(Ei*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tm.x,tm.y).multiplyScalar(-e/tm.z),tm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tm.x,tm.y).multiplyScalar(-e/tm.z)}getViewSize(e,t){return this.getViewBounds(e,nm,rm),t.subVectors(rm,nm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ei*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},am=class extends Cp{constructor(){super(new im(90,1,.5,500)),this.isPointLightShadow=!0}},om=class extends vp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new am}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sm=class extends em{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cm=class extends Cp{constructor(){super(new sm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lm=class extends vp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(yo.DEFAULT_UP),this.updateMatrix(),this.target=new yo,this.shadow=new cm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},um=-90,dm=1,fm=class extends yo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new im(um,dm,e,t);r.layers=this.layers,this.add(r);let i=new im(um,dm,e,t);i.layers=this.layers,this.add(i);let a=new im(um,dm,e,t);a.layers=this.layers,this.add(a);let o=new im(um,dm,e,t);o.layers=this.layers,this.add(o);let s=new im(um,dm,e,t);s.layers=this.layers,this.add(s);let c=new im(um,dm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pm=class extends im{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=R.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}},hm=`\\[\\]\\.:\\/`,gm=RegExp(`[\\[\\]\\.:\\/]`,`g`),_m=`[^\\[\\]\\.:\\/]`,vm=`[^`+hm.replace(`\\.`,``)+`]`,ym=`((?:WC+[\\/:])*)`.replace(`WC`,_m),bm=`(WCOD+)?`.replace(`WCOD`,vm),xm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_m),Sm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_m),Cm=RegExp(`^`+ym+bm+xm+Sm+`$`),wm=[`material`,`materials`,`bones`,`map`],Tm=class{constructor(e,t,n){let r=n||Em.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Em=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(gm,``)}static parseTrackName(e){let t=Cm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){s(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){c(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){c(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){c(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){c(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){c(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){c(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){c(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){c(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){c(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){c(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}},Em.Composite=Tm,Em.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Em.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Em.prototype.GetterByBindingType=[Em.prototype._getValue_direct,Em.prototype._getValue_array,Em.prototype._getValue_arrayElement,Em.prototype._getValue_toArray],Em.prototype.SetterByBindingTypeAndVersioning=[[Em.prototype._setValue_direct,Em.prototype._setValue_direct_setNeedsUpdate,Em.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Em.prototype._setValue_array,Em.prototype._setValue_array_setNeedsUpdate,Em.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Em.prototype._setValue_arrayElement,Em.prototype._setValue_arrayElement_setNeedsUpdate,Em.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Em.prototype._setValue_fromArray,Em.prototype._setValue_fromArray_setNeedsUpdate,Em.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],eh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=f(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(f(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},th=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},ct=th,ct.prototype.isMatrix2=!0,nh=new H,ah=class extends yo{constructor(e=new H(0,0,1),t=new H(0,0,0),n=1,r=0xffff00,i=n*.2,a=i*.2){super(),this.type=`ArrowHelper`,rh===void 0&&((rh=new bc).setAttribute(`position`,new J([0,0,0,0,1,0],3)),(ih=new yd(.5,1,5,1)).translate(0,-.5,0)),this.position.copy(t),this.line=new td(rh,new bu({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Y(ih,new al({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,i,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{nh.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(nh,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},oh=class extends Ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?s(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`)}));function ch(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}function uh(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(f0,Se(e)),n.buffers.color.setClear(f0.r,f0.g,f0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new gd(1,1,1),new bf({name:`BackgroundCubeMaterial`,uniforms:ye(d0.backgroundCube.uniforms),vertexShader:d0.backgroundCube.vertexShader,fragmentShader:d0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(m0),l.material.toneMapped=W.getTransfer(i.colorSpace)!==hi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new pf(2,2),new bf({name:`BackgroundMaterial`,uniforms:ye(d0.background.uniforms),vertexShader:d0.background.vertexShader,fragmentShader:d0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=W.getTransfer(i.colorSpace)!==hi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function dh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=d(null),a=i,o=!1;function s(){return e.createVertexArray()}function c(t){return e.bindVertexArray(t)}function l(t){return e.deleteVertexArray(t)}function u(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let c=e.isInstancedMesh===!0?e.id:0,l=o[c];l===void 0&&(l={},o[c]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let f=u[a];return f===void 0&&(f=d(s()),u[a]=f),f}function d(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function f(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function p(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function m(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function h(e){g(e,0)}function g(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function _(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function v(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function y(n,r,i,a){m();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}_()}function b(){x(),o=!0,a!==i&&(a=i,c(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,s,l){let d=!1,m=u(n,s,i,r);a!==m&&(a=m,c(a.object)),(d=f(n,s,i,l))&&p(n,s,i,l),l!==null&&t.update(l,e.ELEMENT_ARRAY_BUFFER),(d||o)&&(o=!1,y(n,r,i,s),l!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(l).buffer))},reset:b,resetDefaultState:x,dispose:function(){b();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)l(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)l(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:m,enableAttribute:h,disableUnusedAttributes:_}}function fh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ph(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,c=a(o);c!==o&&(s(`WebGLRenderer:`,o,`not supported, using`,c,`instead.`),o=c);let l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=n.logarithmicDepthBuffer===!0&&l===!1;n.reversedDepthBuffer===!0&&l===!1&&s(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&l===!0&&s(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:l,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:b}}function mh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wc,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function hh(e,t,n){return new h0(e,{minFilter:Ct,generateMipmaps:t,type:an,colorSpace:pi,depthBuffer:n})}function gh(e,t,n){return new bf({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _h(){return gh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${y0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vh(){return gh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yh(){return gh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bh(){return gh(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xh(){return gh(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new h0(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new w0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new w0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Ch(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&l(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?cc:sc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Th(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Eh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:c(`WebGLInfo: Unknown draw mode:`,r)}}}}function eg(e,t,n){let r=new WeakMap,i=new G;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new _a(g,m,h,u);_.type=rn,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(m,h)},r.set(o,d);function f(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function tg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}function ng(e,t,n,r,i,a){let o=new ga(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bc;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new xf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new sm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ga(t,n,{type:an,depthBuffer:!1,stencilBuffer:!1}),c=new ga(t,n,{type:an,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new pd(t,n),a===!0&&(l.format=hn,l.type=cn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},W.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=T0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}function rg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=av[i];if(a===void 0&&(a=new Float32Array(i),av[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ig(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ag(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function og(e,t){let n=ov[t];n===void 0&&(n=new Int32Array(t),ov[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function sg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ig(n,t))return;e.uniform2fv(this.addr,t),ag(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ig(n,t))return;e.uniform3fv(this.addr,t),ag(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ig(n,t))return;e.uniform4fv(this.addr,t),ag(n,t)}}function dg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ig(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ag(n,t)}else{if(ig(n,r))return;lv.set(r),e.uniformMatrix2fv(this.addr,!1,lv),ag(n,r)}}function fg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ig(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ag(n,t)}else{if(ig(n,r))return;cv.set(r),e.uniformMatrix3fv(this.addr,!1,cv),ag(n,r)}}function pg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ig(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ag(n,t)}else{if(ig(n,r))return;sv.set(r),e.uniformMatrix4fv(this.addr,!1,sv),ag(n,r)}}function mg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ig(n,t))return;e.uniform2iv(this.addr,t),ag(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ig(n,t))return;e.uniform3iv(this.addr,t),ag(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ig(n,t))return;e.uniform4iv(this.addr,t),ag(n,t)}}function vg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ig(n,t))return;e.uniform2uiv(this.addr,t),ag(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ig(n,t))return;e.uniform3uiv(this.addr,t),ag(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ig(n,t))return;e.uniform4uiv(this.addr,t),ag(n,t)}}function Sg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Sg(ev):E0,n.setTexture2D(t||a,i)}function wg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rv,i)}function Tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Sg(tv):iv,n.setTextureCube(t||a,i)}function Eg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||nv,i)}function e_(e){switch(e){case 5126:return sg;case 35664:return cg;case 35665:return lg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return hg;case 35668:case 35672:return gg;case 35669:case 35673:return _g;case 5125:return vg;case 36294:return yg;case 36295:return bg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Eg}}function t_(e,t){e.uniform1fv(this.addr,t)}function n_(e,t){let n=rg(t,this.size,2);e.uniform2fv(this.addr,n)}function r_(e,t){let n=rg(t,this.size,3);e.uniform3fv(this.addr,n)}function i_(e,t){let n=rg(t,this.size,4);e.uniform4fv(this.addr,n)}function a_(e,t){let n=rg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function o_(e,t){let n=rg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function s_(e,t){let n=rg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function c_(e,t){e.uniform1iv(this.addr,t)}function l_(e,t){e.uniform2iv(this.addr,t)}function u_(e,t){e.uniform3iv(this.addr,t)}function d_(e,t){e.uniform4iv(this.addr,t)}function f_(e,t){e.uniform1uiv(this.addr,t)}function p_(e,t){e.uniform2uiv(this.addr,t)}function m_(e,t){e.uniform3uiv(this.addr,t)}function h_(e,t){e.uniform4uiv(this.addr,t)}function g_(e,t,n){let r=this.cache,i=t.length,a=og(n,i),o;ig(r,a)||(e.uniform1iv(this.addr,a),ag(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Sg(ev):E0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function __(e,t,n){let r=this.cache,i=t.length,a=og(n,i);ig(r,a)||(e.uniform1iv(this.addr,a),ag(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rv,a[e])}function v_(e,t,n){let r=this.cache,i=t.length,a=og(n,i),o;ig(r,a)||(e.uniform1iv(this.addr,a),ag(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Sg(tv):iv;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function y_(e,t,n){let r=this.cache,i=t.length,a=og(n,i);ig(r,a)||(e.uniform1iv(this.addr,a),ag(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||nv,a[e])}function b_(e){switch(e){case 5126:return t_;case 35664:return n_;case 35665:return r_;case 35666:return i_;case 35674:return a_;case 35675:return o_;case 35676:return s_;case 5124:case 35670:return c_;case 35667:case 35671:return l_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return y_}}function x_(e,t){e.seq.push(t),e.map[t.id]=t}function S_(e,t,n){let r=e.name,i=r.length;for(pv.lastIndex=0;;){let a=pv.exec(r),o=pv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){x_(n,l===void 0?new uv(s,e,t):new dv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fv(s),x_(n,e)),n=e}}}function C_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}function w_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}function T_(e){W._getMatrix(_v,W.workingColorSpace,e);let t=`mat3( ${_v.elements.map(e=>e.toFixed(4))} )`;switch(W.getTransfer(e)){case mi:return[t,`LinearTransferOETF`];case hi:return[t,`sRGBTransferOETF`];default:return s(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function E_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+w_(e.getShaderSource(t),r)}return i}function e1(e,t){let n=T_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}function t1(e,t){let n=vv[t];return n===void 0?(s(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}function n1(){return W.getLuminanceCoefficients(yv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${yv.x.toFixed(4)}, ${yv.y.toFixed(4)}, ${yv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function r1(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(o1).join(`
`)}function i1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function a1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function o1(e){return e!==``}function s1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function c1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function l1(e){return e.replace(bv,u1)}function u1(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l1(n)}function d1(e){return e.replace(xv,f1)}function f1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function p1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function m1(e){return Sv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}function h1(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Cv[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}function g1(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:wv[e.combine]||`ENVMAP_BLENDING_NONE`}function _1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,l=n.fragmentShader,u=m1(n),d=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,f=h1(n),p=g1(n),m=r1(n),h=i1(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(o1).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(o1).join(`
`)).length>0&&(v+=`
`)):(_=[p1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+f:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+u:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(o1).join(`
`),v=[p1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMap?`#define `+p:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+u:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:t1(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,e1(`linearToOutputTexel`,n.outputColorSpace),n1(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(o1).join(`
`)),o=l1(o),o=s1(o,n),o=c1(o,n),l=l1(l),l=s1(l,n),l=c1(l,n),o=d1(o),l=d1(l),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+l,S=C_(i,i.VERTEX_SHADER,b),C=C_(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(C)||``,o=n.trim(),l=r.trim(),u=a.trim(),d=!0,f=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(d=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=E_(i,S,`vertex`),n=E_(i,C,`fragment`);c(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(l===``||u===``)&&(f=!1):s(`WebGLProgram: Program Info Log:`,o);f&&(t.diagnostics={runnable:d,programLog:o,vertexShader:{log:l,prefix:_},fragmentShader:{log:u,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new mv(i,g),E=a1(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,hv)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}function v1(e){return e===1030||e===37490||e===36285}function y1(e,t,n,r,i,a){let o=new no,c=new Ev,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,u,d,h,g){let _=d.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?d.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=p[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&s(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=d0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=c.getVertexShaderStage(i),t=c.getFragmentShaderStage(i);c.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=h.isInstancedMesh===!0,te=h.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,I=fe&&!!i.clearcoatMap,be=fe&&!!i.clearcoatNormalMap,xe=fe&&!!i.clearcoatRoughnessMap,Se=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,Ee=_e&&!!i.sheenRoughnessMap,L=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ve&&!!i.transmissionMap,R=ve&&!!i.thicknessMap,rt=!!i.gradientMap,z=!!i.alphaMap,B=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&h._colorsTexture!==null,instancing:ee,instancingColor:ee&&h.instanceColor!==null,instancingMorph:ee&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:W.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?st.length-1:null,envMapSize:P?st[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&v1(i.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:I,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:pe,diffuseRoughnessMap:Se,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:L,specularColorMap:et,specularIntensityMap:tt,transmission:ve,transmissionMap:nt,thicknessMap:R,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:z,alphaTest:B,alphaHash:it,combine:i.combine,mapUv:N&&m(i.map.channel),aoMapUv:ie&&m(i.aoMap.channel),lightMapUv:ae&&m(i.lightMap.channel),bumpMapUv:oe&&m(i.bumpMap.channel),normalMapUv:F&&m(i.normalMap.channel),displacementMapUv:se&&m(i.displacementMap.channel),emissiveMapUv:ce&&m(i.emissiveMap.channel),metalnessMapUv:le&&m(i.metalnessMap.channel),roughnessMapUv:ue&&m(i.roughnessMap.channel),anisotropyMapUv:ye&&m(i.anisotropyMap.channel),clearcoatMapUv:I&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(i.sheenRoughnessMap.channel),specularMapUv:L&&m(i.specularMap.channel),specularColorMapUv:et&&m(i.specularColorMap.channel),specularIntensityMapUv:tt&&m(i.specularIntensityMap.channel),transmissionMapUv:nt&&m(i.transmissionMap.channel),thicknessMapUv:R&&m(i.thicknessMap.channel),alphaMapUv:z&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(N||z),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&W.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&W.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(h(n,t),g(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=d0[t];n=_f.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=d.get(n);return r===void 0?(r=new _1(e,n,t,i),u.push(r),d.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function b1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function x1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||x1),r.length>1&&r.sort(t||S1),i.length>1&&i.sort(t||S1)}}}function w1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new C1,e.set(t,[i])):n>=r.length?(i=new C1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function T1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new q};break;case`SpotLight`:n={position:new H,direction:new H,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function E1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}function e0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t0(e){let t=new T1,n=E1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new K,o=new K;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(e0);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ty++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n0(e){let t=new t0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n0(e),t.set(n,[a])):r>=i.length?(a=new n0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}function i0(e,t,n){let r=new _u,i=new V,a=new V,o=new G,c=new Cf,l=new wf,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new bf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:ny,fragmentShader:ry}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new bc;h.setAttribute(`position`,new oc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Y(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(s(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){s(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let h=f.getFrameExtents();i.multiply(h),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,f.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=g,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){s(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ga(i.x,i.y,{format:vn,type:an,minFilter:xt,magFilter:xt,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new pd(i.x,i.y,rn),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=mn,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=vt,f.map.depthTexture.magFilter=vt}else u.isPointLight?(f.map=new h0(i.x),f.map.depthTexture=new md(i.x,nn)):(f.map=new ga(i.x,i.y),f.map.depthTexture=new pd(i.x,i.y,nn)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=mn,this.type===1?(f.map.depthTexture.compareFunction=g?518:515,f.map.depthTexture.minFilter=xt,f.map.depthTexture.magFilter=xt):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=vt,f.map.depthTexture.magFilter=vt);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let _=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let v=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<_;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),sy.setFromMatrixPosition(u.matrixWorld),e.position.copy(sy),cy.copy(e.position),cy.add(iy[t]),e.up.copy(ay[t]),e.lookAt(cy),e.updateMatrixWorld(),n.makeTranslation(-sy.x,-sy.y,-sy.z),oy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(oy,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),x(n,c,i,u,v,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new ga(i.x,i.y,{format:vn,type:an}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function a0(e,t){let n=new function(){let t=!1,n=new G,r=null,i=new G(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Si[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new q(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ee)[1]),j=M>=1);let te=null,N={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),P=new G().fromArray(ne),ie=new G().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),F(e.CULL_FACE),ue(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,l,u,d){if(t===0)m===!0&&(se(e.BLEND),m=!1);else if(m===!1&&(F(e.BLEND),m=!0),t!==5){if(t!==h||d!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),d)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:c(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:c(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:c(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:c(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=d}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(ce[n],ce[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),_=r,v=i,b=o,x=s),(l.equals(S)===!1||u!==C)&&(e.blendColor(l.r,l.g,l.b,u),S.copy(l),C=u),h=t,w=!1}function de(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function fe(t){t===0?se(e.CULL_FACE):(F(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function pe(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:se,bindFramebuffer:function(t,n){return u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,t===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==D&&(j&&e.lineWidth(t),D=t)},setPolygonOffset:pe,setScissorTest:function(t){t?F(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+A-1:te);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){c(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){c(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){c(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){c(`WebGLState:`,e)}},pixelStorei:function(t,n){l[t]!==n&&(e.pixelStorei(t,n),l[t]=n)},getParameter:function(t){return l[t]===void 0?e.getParameter(t):l[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){c(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){c(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){c(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){c(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){c(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){c(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},l={},te=null,N={},u={},a={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new q(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,P.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function o0(e,t,n,i,a,o,l){let u=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new V,p=new WeakMap,m=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):r(`canvas`)}function x(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=b(n,a));let o=t?b(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),s(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&s(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];s(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;a&&((l=t.get(`EXT_texture_norm16`))||s(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(i===e.FLOAT&&(u=e.R32F),i===e.HALF_FLOAT&&(u=e.R16F),i===e.UNSIGNED_BYTE&&(u=e.R8),i===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),i===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.R8UI),i===e.UNSIGNED_SHORT&&(u=e.R16UI),i===e.UNSIGNED_INT&&(u=e.R32UI),i===e.BYTE&&(u=e.R8I),i===e.SHORT&&(u=e.R16I),i===e.INT&&(u=e.R32I)),r===e.RG&&(i===e.FLOAT&&(u=e.RG32F),i===e.HALF_FLOAT&&(u=e.RG16F),i===e.UNSIGNED_BYTE&&(u=e.RG8),i===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),i===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RG8UI),i===e.UNSIGNED_SHORT&&(u=e.RG16UI),i===e.UNSIGNED_INT&&(u=e.RG32UI),i===e.BYTE&&(u=e.RG8I),i===e.SHORT&&(u=e.RG16I),i===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGB8UI),i===e.UNSIGNED_SHORT&&(u=e.RGB16UI),i===e.UNSIGNED_INT&&(u=e.RGB32UI),i===e.BYTE&&(u=e.RGB8I),i===e.SHORT&&(u=e.RGB16I),i===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),i===e.UNSIGNED_INT&&(u=e.RGBA32UI),i===e.BYTE&&(u=e.RGBA8I),i===e.SHORT&&(u=e.RGBA16I),i===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),i===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?mi:W.getTransfer(o);i===e.FLOAT&&(u=e.RGBA32F),i===e.HALF_FLOAT&&(u=e.RGBA16F),i===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),i===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,s(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);i.get(e).__ref=t,_.add(t),v.register(e,t,t)}function k(e){let t=i.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function A(e){M(e.target)}function j(e){ee(e.target)}function M(e){e.removeEventListener(`dispose`,A),k(e),te(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function ee(e){e.removeEventListener(`dispose`,j),k(e),ne(e)}function te(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=g.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&N(e),Object.keys(r).length===0&&g.delete(n)}i.remove(e)}function N(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=g.get(r);delete a[n.__cacheKey],l.memory.textures--}function ne(t){let n=i.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&M(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=i.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),l.memory.textures--),i.remove(a[t])}i.remove(t)}let re=0;function P(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,r){let a=i.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)s(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)s(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,r);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+r)}function ae(t,r){let a=i.get(t);t.version>0&&a.__version!==t.version?pe(a,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+r)}let oe={[ht]:e.REPEAT,[gt]:e.CLAMP_TO_EDGE,[_t]:e.MIRRORED_REPEAT},F={[vt]:e.NEAREST,[yt]:e.NEAREST_MIPMAP_NEAREST,[bt]:e.NEAREST_MIPMAP_LINEAR,[xt]:e.LINEAR,[St]:e.LINEAR_MIPMAP_NEAREST,[Ct]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&s(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,F[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,F[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=P(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,r,c){let l=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(l=e.TEXTURE_3D);let u=le(t,r),d=r.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=i.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=W.getPrimaries(W.workingColorSpace),i=r.colorSpace===``?null:W.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let t=x(r.image,!1,a.maxTextureSize);t=xe(r,t);let i=o.convert(r.format,r.colorSpace),p=o.convert(r.type),h=T(r.internalFormat,i,p,r.normalized,r.colorSpace,r.isVideoTexture);ce(l,r);let g,_=r.mipmaps,v=r.isVideoTexture!==!0,y=f.__version===void 0||u===!0,b=d.dataReady,w=D(r,t);if(r.isDepthTexture)h=E(r.format===hn,r.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,p,null));else if(r.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,p,g.data);r.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height),b&&de(r,t,i,p)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,p,t.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,t.depth);for(let a=0,o=_.length;a<o;a++)if(g=_[a],r.format!==1023){if(i!==null){if(v){if(b){if(r.layerUpdates.size>0){let t=rt(g.width,g.height,r.format,r.type);for(let o of r.layerUpdates){let r=g.data.subarray(o*t/g.data.BYTES_PER_ELEMENT,(o+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,g.width,g.height,1,i,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,i,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,g.data,0,0)}else s(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,i,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,i,p,g.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,a=_.length;t<a;t++)g=_[t],r.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,p,g.data):i===null?s(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(r.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,t.width,t.height,t.depth),b){if(r.layerUpdates.size>0){let a=rt(t.width,t.height,r.format,r.type);for(let o of r.layerUpdates){let r=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,i,p,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,i,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,i,p,t.data)}else if(r.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,w,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,i,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,i,p,t.data);else if(r.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height);else{let r=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,h,r,a,0,i,p,null),r>>=1,a>>=1}}}else if(r.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),m.add(r),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,i,p,g):n.texImage2D(e.TEXTURE_2D,t,h,i,p,g);r.generateMipmaps=!1}else if(v){if(y){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,i,p,t)}else n.texImage2D(e.TEXTURE_2D,0,h,i,p,t);S(r)&&r.mipmapsAutoUpdate===!0&&C(l),f.__version=d.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function pe(t,r,c){if(r.image.length!==6)return;let l=le(t,r),u=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=i.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=W.getPrimaries(W.workingColorSpace),i=r.colorSpace===``?null:W.getPrimaries(r.colorSpace),f=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=r.isCompressedTexture||r.image[0].isCompressedTexture,m=r.image[0]&&r.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=x(r.image[e],!0,a.maxCubemapSize):h[e]=m?r.image[e].image:r.image[e],h[e]=xe(r,h[e]);let g=h[0],_=o.convert(r.format,r.colorSpace),v=o.convert(r.type),y=T(r.internalFormat,_,v,r.normalized,r.colorSpace),b=r.isVideoTexture!==!0,w=d.__version===void 0||l===!0,O=u.dataReady,k=D(r,g),A;if(ce(e.TEXTURE_CUBE_MAP,r),r.isDepthTexture){if(y=E(r.format===hn,r.type),w){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let i=0;i<A.length;i++){let a=A[i];r.format===1023?b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,_,v,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,y,a.width,a.height,0,_,v,a.data):_===null?s(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,_,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,y,a.width,a.height,0,a.data)}}}else{if(A=r.mipmaps,b&&w){A.length>0&&k++;let t=Se(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}S(r)&&r.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),d.__version=u.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function me(t,r,a,s,c,l){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=T(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(r),h=i.get(a);if(h.__renderTarget=r,!m.__hasExternalTextures){let t=Math.max(1,r.width>>l),i=Math.max(1,r.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,p,t,i,r.depth,0,d,f,null):n.texImage2D(c,l,p,t,i,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),I(r)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,ye(r)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;I(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),c=o.convert(a.type),l=T(a.internalFormat,s,c,a.normalized,a.colorSpace);I(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,r,a){let o=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=i.get(r.depthTexture);s.__renderTarget=r;let c=o?r.depthTexture.image[0]:r.depthTexture.image;s.__webglTexture&&c.width===r.width&&c.height===r.height||(c.width=r.width,c.height=r.height,r.depthTexture.needsUpdate=!0),o?ae(r.depthTexture,0):ie(r.depthTexture,0);let l=s.__webglTexture,d=ye(r),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)I(r)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else if(r.depthTexture.format===1027)I(r)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let r=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(r.__webglFramebuffer[0],t,0):ge(r.__webglFramebuffer,t,0)}else if(a){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),he(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),he(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(a.maxSamples,e.samples)}function I(e){let n=i.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=l.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(W.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&s(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):c(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=re;return e>=a.maxTextures&&s(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,r){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,r):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,r):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=ae,this.rebindTextures=function(t,n,r){let a=i.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&_e(t)},this.setupRenderTarget=function(t){let r=t.texture,a=i.get(t),s=i.get(r);t.addEventListener(`dispose`,j),O(t);let c=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=c.length>1;if(d||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=r.version,l.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=c.length;t<n;t++){let n=i.get(c[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),l.memory.textures++)}if(t.samples>0&&I(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<c.length;n++){let r=c[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),l=T(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),ce(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let i=0;i<r.mipmaps.length;i++)me(a.__webglFramebuffer[n][i],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,i);else me(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(r)?C(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(d){for(let r=0,o=c.length;r<o;r++){let o=c[r],s=i.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,s.__webglTexture),ce(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+r,l,0),S(o)&&C(l)}n.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(i,s.__webglTexture),ce(i,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,i,n);else me(a.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,i,0);S(r)?C(i):r.mipmaps.length>0&&e.texParameteri(i,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,a=t.length;r<a;r++){let a=t[r];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),r=i.get(a).__webglTexture;n.bindTexture(t,r),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(I(t)===!1){let r=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=i.get(t),u=r.length>1;if(u)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=i.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),d===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=i.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=I,this.dispose=function(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ee(t):M(t))}_.clear(),m.clear()}}function s0(e,t){return{convert:function(n,r=``){let i,a=W.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}function c0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(my),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function a(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function o(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function c(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function l(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function u(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function d(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function f(e,t){t.matcap&&(e.matcap.value=t.matcap)}function p(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Se(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,t,n,m,h){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?r(e,t):t.isMeshLambertMaterial?(r(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(r(e,t),l(e,t)):t.isMeshPhongMaterial?(r(e,t),c(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(r(e,t),u(e,t),t.isMeshPhysicalMaterial&&d(e,t,h)):t.isMeshMatcapMaterial?(r(e,t),f(e,t)):t.isMeshDepthMaterial?r(e,t):t.isMeshDistanceMaterial?(r(e,t),p(e,t)):t.isMeshNormalMaterial?r(e,t):t.isLineBasicMaterial?(i(e,t),t.isLineDashedMaterial&&a(e,t)):t.isPointsMaterial?o(e,t,n,m):t.isSpriteMaterial?s(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}}}function l0(e,t,n,r){let i={},a={};function o(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function c(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)l(t[n],e,n,a);else l(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function l(t,n,r,i){if(d(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=m(i,!0);u(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else u(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function u(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)f(i[n],e,n)===!0&&(t=!0);return t}return f(i,r,a)}function f(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function p(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=m(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function m(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?s(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):s(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function h(t){let n=t.target;n.removeEventListener(`dispose`,h),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(e,n){let s=i[e.id];s===void 0&&(p(e),s=o(e),i[e.id]=s,e.addEventListener(`dispose`,h));let l=n.program;r.updateUBOMapping(e,l);let u=t.render.frame;a[e.id]!==u&&(c(e),a[e.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}function u0(){return gy===null&&(gy=new tu(hy,16,16,vn,an),gy.name=`DFG_LUT`,gy.minFilter=xt,gy.magFilter=xt,gy.wrapS=gt,gy.wrapT=gt,gy.generateMipmaps=!1,gy.needsUpdate=!0),gy}var Z,Q,d0,f0,p0,m0,h0,g0,_0,v0,y0,b0,x0,S0,C0,w0,T0,E0,ev,tv,nv,rv,iv,av,ov,sv,cv,lv,uv,dv,fv,pv,mv,hv,gv,_v,vv,yv,bv,xv,Sv,Cv,wv,Tv,Ev,ey,ty,ny,ry,iy,ay,oy,sy,cy,ly,uy,dy,fy,py,my,hy,gy,_y,vy=e((()=>{sh(),Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},d0={basic:{uniforms:I([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:I([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:I([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:I([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:I([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new q(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:I([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:I([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:I([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:I([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:I([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:I([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:I([Q.common,Q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:I([Q.lights,Q.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}},d0.physical={uniforms:I([d0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},f0={r:0,b:0,g:0},p0=new K,(m0=new U).set(-1,0,0,0,1,0,0,0,1),h0=class extends ga{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new dd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new gd(5,5,5),i=new bf({name:`CubemapFromEquirect`,uniforms:ye(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=xt),new fm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},g0=256,_0=3,v0=20,y0=256,b0=16,x0=3,S0=new H,C0=new q,w0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fm(1,10,null),this._boxMesh=new Y(new gd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=S0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(C0));let h=new fm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g0,k(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?g0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hh(e,!1,!1),n=Math.log2(e)-_0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_h(),this._integrationMaterial=vh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/b0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-x0)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(y0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}},T0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`},E0=new ma,ev=new pd(1,1),tv=new md(1),nv=new _a,rv=new va,iv=new dd,av=[],ov=[],sv=new Float32Array(16),cv=new Float32Array(9),lv=new Float32Array(4),uv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e_(t.type)}},dv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b_(t.type)}},fv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},pv=/(\w+)(\])?(\[|\.)?/g,mv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);S_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}},hv=37297,gv=0,_v=new U,vv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},yv=new H,bv=/^[ \t]*#include +<([\w\d./]+)>/gm,xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,Sv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Cv={302:`ENVMAP_MODE_REFRACTION`},wv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`},Tv=0,Ev=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ey(e),t.set(e,n)),n}},ey=class{constructor(e){this.id=Tv++,this.code=e,this.usedTimes=0}},ty=0,ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ay=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],oy=new K,sy=new H,cy=new H,ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bf({vertexShader:ly,fragmentShader:uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new pf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fy=class extends Ci{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new dy,_={},v=t.getContextAttributes(),y=null,b=null,x=[],S=[],C=new V,w=null,T=null,E=new im;E.viewport=new G;let D=new im;D.viewport=new G;let O=[E,D],k=new pm,A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new So,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new So,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new So,x[e]=t),t.getHandSpace()};function M(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}A=null,j=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),p=null,f=null,d=null,r=null,b=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&s(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&s(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(s){if((r=s)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?hn:mn,a=v.stencil?cn:nn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ga(f.textureWidth,f.textureHeight,{format:pn,type:wt,depthTexture:new pd(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ga(p.framebufferWidth,p.framebufferHeight,{format:pn,type:wt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;N(k,i);for(let e=0;e<a.length;e++)N(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,k,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ea*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(e){return _[e]};let re=null,P=new ch;P.setAnimationLoop(function(t,i){if(u=i.getViewerPose(l||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=O[n];o===void 0&&(o=new im,o.layers.enable(n),o.viewport=new G,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new hd,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},py=new K,(my=new U).set(-1,0,0,0,1,0,0,0,1),hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gy=null,_y=class{constructor(e={}){let{canvas:t=i(),context:n=null,depth:r=!0,stencil:o=!1,alpha:l=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:m=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:_=wt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=l;let y=_,b=new Set([bn,yn,_n]),x=new Set([wt,nn,en,cn,on,sn]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},T=null,E=null,D=[],O=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,M=null,ee=null,te=null,N=null;this._outputColorSpace=fi;let ne=0,re=0,P=null,ie=-1,ae=null,oe=new G,F=new G,se=null,ce=new q(0),le=0,ue=t.width,de=t.height,fe=1,pe=null,me=null,he=new G(0,0,ue,de),ge=new G(0,0,ue,de),_e=!1,ve=new _u,ye=new yu,I=!1,be=!1,xe=new K,Se=new H,Ce=new G,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return P===null?fe:1}let L=n;function et(e,n){return t.getContext(e,n)}let tt,nt,R,rt,z,B,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt;try{let e={alpha:!0,depth:r,stencil:o,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Tt,!1),t.addEventListener(`webglcontextrestored`,Et,!1),t.addEventListener(`webglcontextcreationerror`,tn,!1),L===null){let t=`webgl2`;if((L=et(t,e))===null)throw et(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}xt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Tt,!1),t.removeEventListener(`webglcontextrestored`,Et,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),c(`WebGLRenderer: `+e.message),e}function xt(){tt=new Ch(L),tt.init(),vt=new s0(L,tt),nt=new ph(L,tt,e,vt),R=new a0(L,tt),nt.reversedDepthBuffer&&g&&R.buffers.depth.setReversed(!0),ee=L.createFramebuffer(),te=L.createFramebuffer(),N=L.createFramebuffer(),rt=new Eh(L),z=new b1,B=new o0(L,tt,R,z,nt,vt,rt),it=new Sh(A),at=new lh(L),yt=new dh(L,at),ot=new wh(L,at,rt,yt),st=new tg(L,ot,at,yt,rt),ht=new eg(L,nt,B),ft=new mh(z),ct=new y1(A,it,tt,nt,yt,ft),lt=new c0(A,z),ut=new w1,dt=new r0(tt),mt=new uh(A,it,R,st,v,f),pt=new i0(A,st,nt),bt=new l0(L,rt,nt,R),gt=new fh(L,tt,rt),_t=new Th(L,tt,rt),rt.programs=ct.programs,A.capabilities=nt,A.extensions=tt,A.properties=z,A.renderLists=ut,A.shadowMap=pt,A.state=R,A.info=rt}y!==1009&&(k=new ng(y,t.width,t.height,d,r,o));let St=new fy(A,L);this.xr=St,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=tt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=tt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){St.isPresenting?s(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)c(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){s(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),R.viewport(oe.copy(he).multiplyScalar(Ee()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),R.scissor(F.copy(ge).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){R.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=b.has(t)}if(e){let e=P.texture.type,t=x.has(e),n=mt.getClearColor(),r=mt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,L.clearBufferuiv(L.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,L.clearBufferiv(L.COLOR,0,C))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Tt,!1),t.removeEventListener(`webglcontextrestored`,Et,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),mt.dispose(),ut.dispose(),dt.dispose(),B.dispose(),z.dispose(),it.dispose(),st.dispose(),ot.dispose(),yt.dispose(),bt.dispose(),ct.dispose(),St.dispose(),St.removeEventListener(`sessionstart`,dn),St.removeEventListener(`sessionend`,fn),pn.stop()};function Tt(e){e.preventDefault(),a(`WebGLRenderer: Context Lost.`),j=!0}function Et(){a(`WebGLRenderer: Context Restored.`),j=!1;let e=rt.autoReset,t=pt.enabled,n=pt.autoUpdate,r=pt.needsUpdate,i=pt.type;xt(),rt.autoReset=e,pt.enabled=t,pt.autoUpdate=n,pt.needsUpdate=r,pt.type=i}function tn(e){c(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function rn(e){let t=e.target;t.removeEventListener(`dispose`,rn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){ct.releaseProgram(e)}),e.isShaderMaterial&&ct.releaseShaderCache(e))})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=er(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ot.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;yt.setup(i,r,s,n,c);let h,g=gt;if(c!==null&&(h=at.get(c),(g=_t).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(tt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?at.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ln(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),I===!0&&ft.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),E=dt.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),M!==null&&M.updateLights(E.state.lightsArray),be=this.localClippingEnabled,(I=ft.init(this.clippingPlanes,be))===!0&&ft.setGlobalState(this.clippingPlanes,t),M!==null&&pt.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ln(o,n,t,e),r.add(o)}else ln(i,n,t,e),r.add(i)}}),E=O.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}tt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let un=null;function dn(){pn.stop()}function fn(){pn.start()}let pn=new ch;pn.setAnimationLoop(function(e){un&&un(e)}),typeof self<`u`&&pn.setContext(self),this.setAnimationLoop=function(e){un=e,St.setAnimationLoop(e),e===null?pn.stop():pn.start()},St.addEventListener(`sessionstart`,dn),St.addEventListener(`sessionend`,fn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){c(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;M!==null&&M.renderStart(e,t);let n=St.enabled===!0&&St.isPresenting===!0,r=k!==null&&(P===null||n)&&k.begin(A,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(t),t=St.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,P),E=dt.get(e,O.length),E.init(t),E.state.textureUnits=B.getTextureUnits(),O.push(E),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):ve.setFromProjectionMatrix(xe,yi,t.reversedDepth),be=this.localClippingEnabled,I=ft.init(this.clippingPlanes,be),T=ut.get(e,D.length),T.init(),D.push(T),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&mn(e,t,-1/0,A.sortObjects)}mn(e,t,0,A.sortObjects),T.finish(),M!==null&&M.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(pe,me),(Te=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1)&&mt.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),I===!0&&ft.beginShadows();let i=E.state.shadowsArray;if(pt.render(i,e,t),I===!0&&ft.endShadows(),(r&&k.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gn(n,r,e,i[t]);Te&&mt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hn(T,e,n,n.viewport)}}else r.length>0&&gn(n,r,e,t),Te&&mt.render(e),hn(T,e,t)}P!==null&&re===0&&(B.updateMultisampleRenderTarget(P),B.updateRenderTargetMipmap(P)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),yt.resetDefaultState(),ie=-1,ae=null,O.pop(),O.length>0?(E=O[O.length-1],B.setTextureUnits(E.state.textureUnits),I===!0&&ft.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,D.pop(),T=D.length>0?D[D.length-1]:null,M!==null&&M.renderEnd()};function mn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=st.update(e),a=e.material;a.visible&&T.push(e,i,a,n,Ce.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=st.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ce.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,Ce.z,s,t)}}else a.visible&&T.push(e,i,a,n,Ce.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mn(i[e],t,n,r)}function hn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),I===!0&&ft.setGlobalState(A.clippingPlanes,n),r&&R.viewport(oe.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function gn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=tt.has(`EXT_color_buffer_half_float`)||tt.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new ga(1,1,{generateMipmaps:!0,type:e?an:wt,minFilter:Ct,samples:Math.max(4,nt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:W.workingColorSpace})}let i=E.state.transmissionRenderTarget[r.id],a=r.viewport||oe;i.setSize(a.z*A.transmissionResolutionScale,a.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(i),A.getClearColor(ce),(le=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),Te&&mt.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),I===!0&&ft.setGlobalState(A.clippingPlanes,r),vn(e,n,r),B.updateMultisampleRenderTarget(i),B.updateRenderTargetMipmap(i),tt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(i),B.updateRenderTargetMipmap(i))}A.setRenderTarget(s,c,l),A.setClearColor(ce,le),d!==void 0&&(r.viewport=d),A.toneMapping=u}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=we);let r=z.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=ct.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=it.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,rn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=ct.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ft.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e,t,n,r,i){t.isScene!==!0&&(t=we),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?A.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:W.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=it.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=E.state.lights;if(I===!0&&(be===!0||e!==ae)){let t=e===ae&&r.id===ie;ft.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ft.numPlanes||v.numIntersection!==ft.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wn(r,t,i,s,h):Cn(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let C=!1,T=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(R.useProgram(S.program)&&(D=T=C=!0),r.id!==ie&&(ie=r.id,T=!0),C||ae!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(L,`projectionMatrix`,e.projectionMatrix),O.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(L,Se.setFromMatrixPosition(e.matrixWorld)),nt.logarithmicDepthBuffer&&O.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,D=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(L,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&O.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&O.setValue(L,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&O.setValue(L,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){O.setOptional(L,i,`bindMatrix`),O.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(O.setOptional(L,i,`batchingTexture`),O.setValue(L,`batchingTexture`,i._matricesTexture,B),O.setOptional(L,i,`batchingIdTexture`),O.setValue(L,`batchingIdTexture`,i._indirectTexture,B),O.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&ht.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=u0()),T){if(O.setValue(L,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&tr(k,D),a&&r.fog===!0&&lt.refreshFogUniforms(k,a),lt.refreshMaterialUniforms(k,r,fe,de,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}mv.upload(L,Tn(v),k,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mv.upload(L,Tn(v),k,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(L,`center`,i.center),O.setValue(L,`modelViewMatrix`,i.modelViewMatrix),O.setValue(L,`normalMatrix`,i.normalMatrix),O.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];bt.update(n,S),bt.bind(n,S)}}return S}function tr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),F.copy(e.scissor),se=e.scissorTest,R.viewport(oe),R.scissor(F),R.setScissorTest(se),ie=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),F.copy(e.scissor),se=e.scissorTest}else oe.copy(he).multiplyScalar(fe).floor(),F.copy(ge).multiplyScalar(fe).floor(),se=_e;if(n!==0&&(r=ee),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(oe),R.scissor(F),R.setScissorTest(se),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ie=-1};function nr(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=nt.textureFormatReadable(e.format),t.__typeReadable=nt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){c(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let l=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(l=l[o],Array.isArray(l)&&(l=l[0])),l){R.bindFramebuffer(L.FRAMEBUFFER,l);try{let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=nr(o);if(d.__formatReadable===!1){c(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){c(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,vt.convert(l),vt.convert(u),a)}finally{let e=P===null?null:z.get(P).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,d=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=nr(o);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,vt.convert(l),vt.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let m=P===null?null:z.get(P).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,m);let h=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await u(L,h,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(h),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=vt.convert(t.format),_=vt.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,te),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,N);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ne=0,re=0,P=null,R.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=W._getDrawingBufferColorSpace(e),t.unpackColorSpace=W._getUnpackColorSpace()}}}));vy();var yy={morning:`晨曦晴岚`,sunset:`残阳暮霭`,moonlight:`寒江冷月`,rain:`烟雨江南`},by={morning:{sunAzimuth:1.28,sunElev:.31,skyGlowAzimuth:1.72,sunColor:0xffddb0,sunIntensity:2.65,hemiSky:0xb8d9f8,hemiGround:6708044,hemiIntensity:1.05,bounceColor:0xdfefff,bounceIntensity:.85,exposure:1.04,skyTint:[1,1,1],skyBrightness:1,nightAmt:0,rainAmt:0,sunColorShader:[2.55,1.72,1.02],hazeWarm:0xdcb488,hazeCool:7179432,fogScale:1,waterDeep:730669,waterShallow:2052684,waterWarm:0xdca874,waterCool:8955064,rayOpacity:1,mistOpacity:1,lanternBoost:1,bloomStrength:.16,bloomThreshold:1.15},sunset:{sunAzimuth:2.02,sunElev:.15,skyGlowAzimuth:2.18,sunColor:0xff8b4a,sunIntensity:3.05,hemiSky:9075112,hemiGround:6045234,hemiIntensity:.92,bounceColor:0xffc496,bounceIntensity:.72,exposure:1.02,skyTint:[1.28,.78,.62],skyBrightness:.94,nightAmt:.12,rainAmt:0,sunColorShader:[3.1,1.28,.56],hazeWarm:0xe87b48,hazeCool:5397885,fogScale:1.12,waterDeep:1318446,waterShallow:2900550,waterWarm:0xf0884a,waterCool:6056068,rayOpacity:1.35,mistOpacity:1.1,lanternBoost:1.45,bloomStrength:.22,bloomThreshold:1.02},moonlight:{sunAzimuth:2.24,sunElev:.24,skyGlowAzimuth:2.24,sunColor:0x9ec0f5,sunIntensity:1.42,hemiSky:2967672,hemiGround:1450030,hemiIntensity:.76,bounceColor:6455992,bounceIntensity:.45,exposure:.96,skyTint:[.22,.34,.64],skyBrightness:.38,nightAmt:1,rainAmt:0,sunColorShader:[.76,1.02,1.55],hazeWarm:3889282,hazeCool:1451324,fogScale:1.05,waterDeep:331034,waterShallow:860464,waterWarm:3955334,waterCool:1188408,rayOpacity:.25,mistOpacity:.95,lanternBoost:2.2,bloomStrength:.28,bloomThreshold:.92},rain:{sunAzimuth:1.45,sunElev:.42,skyGlowAzimuth:1.72,sunColor:0xb7cad6,sunIntensity:1.28,hemiSky:9348016,hemiGround:4542032,hemiIntensity:1.32,bounceColor:0xaec2cf,bounceIntensity:.72,exposure:.98,skyTint:[.64,.72,.78],skyBrightness:.78,nightAmt:0,rainAmt:1,sunColorShader:[1.18,1.32,1.44],hazeWarm:9085099,hazeCool:6058624,fogScale:1.62,waterDeep:992556,waterShallow:2311240,waterWarm:8953769,waterCool:5927036,rayOpacity:0,mistOpacity:1.25,lanternBoost:1.75,bloomStrength:.2,bloomThreshold:1.06}};function xy(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function Sy(e){let t=e?750:2200,n=xy(2026555),r=new Float32Array(t*2*3),i=new Float32Array(t*2*3),a=new Float32Array(t*2);for(let e=0;e<t;e++){let t=(n()-.5)*32,o=(n()-.5)*32,s=n();for(let n=0;n<2;n++){let c=e*2+n;r[c*3+0]=0,r[c*3+1]=0,r[c*3+2]=0,i[c*3+0]=t,i[c*3+1]=o,i[c*3+2]=s,a[c]=n}}let o=new bc;o.setAttribute(`position`,new oc(r,3)),o.setAttribute(`aSeed`,new oc(i,3)),o.setAttribute(`aTip`,new oc(a,1));let s=new bf({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:{value:0},uCenter:{value:new H},uIntensity:{value:0}},vertexShader:`
      uniform float uTime;
      uniform vec3 uCenter;
      attribute vec3 aSeed;
      attribute float aTip;
      varying float vTip;
      varying float vFade;
      void main() {
        vTip = aTip;
        float speed = 13.5 + fract(aSeed.z * 17.3) * 4.5;
        float h = 15.0;
        float z = mod(aSeed.z * h - uTime * speed, h);
        // 江南微风斜雨轨迹
        float windX = (h - z) * 0.14;
        float windY = (h - z) * 0.08;
        vec3 base = vec3(uCenter.x + aSeed.x + windX, uCenter.y + aSeed.y + windY, z - 0.5);
        // 沿下落切线拉出细长雨丝（长约 0.58 m）
        vec3 streak = normalize(vec3(0.14, 0.08, -1.0)) * (0.58 * aTip);
        vec3 wp = base + streak;
        float dCam = length(wp.xy - cameraPosition.xy);
        vFade = smoothstep(1.2, 3.2, dCam) * (1.0 - smoothstep(12.0, 18.0, dCam)) * smoothstep(0.0, 1.5, wp.z);
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,fragmentShader:`
      uniform float uIntensity;
      varying float vTip;
      varying float vFade;
      void main() {
        float alpha = uIntensity * vFade * mix(0.06, 0.34, vTip);
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(0.76, 0.85, 0.90, alpha);
      }
    `}),c=new id(o,s);return c.frustumCulled=!1,c.visible=!1,{mesh:c,mat:s}}function Cy(e){let t=e?55:150,n=xy(2026999),r=new Float32Array(t*3),i=new Float32Array(t*2);for(let e=0;e<t;e++){let t=n()*Math.PI*2,a=3.2+n()*14.5;r[e*3+0]=Math.cos(t)*a,r[e*3+1]=Math.sin(t)*a,r[e*3+2]=.25+n()*3.1,i[e*2+0]=n()*Math.PI*2,i[e*2+1]=.65+n()*.95}let a=new bc;a.setAttribute(`position`,new oc(r,3)),a.setAttribute(`aSeed`,new oc(i,2));let o=new bf({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
      uniform float uTime;
      attribute vec2 aSeed;
      varying float vPulse;
      void main() {
        float ph = aSeed.x;
        float sp = aSeed.y;
        vec3 p = position;
        p.x += sin(uTime * 0.55 * sp + ph) * 0.85 + cos(uTime * 0.25 + ph * 2.0) * 0.45;
        p.y += cos(uTime * 0.48 * sp + ph * 1.4) * 0.85;
        p.z += sin(uTime * 0.82 * sp + ph * 2.3) * 0.35;
        float wave = 0.5 + 0.5 * sin(uTime * 2.2 * sp + ph * 3.7);
        vPulse = pow(max(wave, 0.0005), 2.4);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp((42.0 * (0.5 + 0.7 * vPulse)) / max(1.2, -mv.z), 2.5, 11.0);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uIntensity;
      varying float vPulse;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float core = smoothstep(0.48, 0.02, d);
        float alpha = core * core * vPulse * uIntensity * 1.15;
        if (alpha < 0.005) discard;
        vec3 col = mix(vec3(1.0, 0.78, 0.22), vec3(1.0, 0.96, 0.65), core);
        gl_FragColor = vec4(col * 1.8, alpha);
      }
    `}),s=new ud(a,o);return s.frustumCulled=!1,s.visible=!1,{mesh:s,mat:o}}function wy(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);if(!i)return;let a=i.createImageData(e,t),o=a.data,s=Math.min(12,t*.25,n*.78);for(let r=0;r<t;r++)for(let i=0;i<e;i++){let a=i+.5-e/2,c=r+.5-t/2,l=Math.max(0,Math.abs(a)-e/2+n)*Math.sign(a),u=Math.max(0,Math.abs(c)-t/2+n)*Math.sign(c),d=Math.hypot(l,u),f=Math.max(0,Math.min(1,(n-d)/s)),p=d>0&&f<1?116*(1-f)**2/d:0,m=(r*e+i)*4;o[m]=128-l*p,o[m+1]=128-u*p,o[m+2]=128,o[m+3]=255}return i.putImageData(a,0,0),r.toDataURL()}var Ty=[`top-start`,`quick`,`train-trigger`,`dock`,`timeline`];function Ey(e,t){if(!(`SVGFEDisplacementMapElement`in window)||!CSS.supports(`backdrop-filter`,`url(#rl-dock)`)||!/Chrome|Chromium/.test(navigator.userAgent)||matchMedia(`(forced-colors:active),(prefers-reduced-transparency:reduce)`).matches)return;let n=Ty.map(e=>t.querySelector(`.`+e)),r=matchMedia(`(hover:hover) and (prefers-reduced-motion:no-preference)`),i=e=>{if(!r.matches||e.pointerType===`touch`)return;let t=e.currentTarget;t.style.setProperty(`--ray`,Math.round(e.clientX-t.getBoundingClientRect().left)+`px`)},a=new Map,o=new ResizeObserver(t=>{for(let r of t){let t=r.target,i=Ty[n.indexOf(t)],o=e.querySelector(`#rl-`+i);o&&(clearTimeout(a.get(t)),t.style.removeProperty(`--lens`),a.set(t,window.setTimeout(()=>{let{offsetWidth:e,offsetHeight:n}=t,r=Math.min(e/2,n/2,parseFloat(getComputedStyle(t).borderTopLeftRadius));if(e<2||n<2||e*n>85e3||!r)return;let a=wy(e,n,r);a&&(o.querySelector(`feImage`).setAttribute(`href`,a),t.style.setProperty(`--lens`,`url(#rl-`+i+`)`))},70)))}});for(let e of n)e&&(o.observe(e),e.addEventListener(`pointermove`,i,{passive:!0}));return()=>{o.disconnect(),a.forEach(e=>clearTimeout(e));for(let e of n)e&&(e.removeEventListener(`pointermove`,i),e.style.removeProperty(`--lens`),e.style.removeProperty(`--ray`))}}var e2=[`wss://broker.connectmq.com:8084/mqtt`,`wss://broker.emqx.io:8084/mqtt`],t2=e=>new TextEncoder().encode(e),n2=(...e)=>{let t=new Uint8Array(e.reduce((e,t)=>e+t.length,0)),n=0;for(let r of e)t.set(r,n),n+=r.length;return t},r2=e=>n2(new Uint8Array([0,e.length]),t2(e)),i2=(e,t)=>{if(t.length>127)throw Error(`无效上行`);return n2(new Uint8Array([e,t.length]),t)},a2=e=>Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``),o2=84;function s2(e=0){let t=(e||17)-1,n=t%o2;return{gpt:t>=o2,grid:n>=42,tide:Math.floor(n/21)%2==1,transmit:n%21*5}}async function c2(e,t,n){if(t.byteLength<240||t.byteLength>5724)return;let r=new DataView(t);if(r.getUint32(0)!==0x45575031||![0x45444e31,0x45444e33].includes(r.getUint32(20)))return;let i=r.getFloat64(32,!0);if(!Number.isFinite(i)||Math.abs(n-i)>12e3)return;let a=t.byteLength-64;if(!await crypto.subtle.verify({name:`ECDSA`,hash:`SHA-256`},e,t.slice(a),t.slice(0,a)))return;let o={sampled:r.getUint32(4,!0),updated:r.getUint32(8,!0),course:r.getUint8(12),status:r.getUint8(13),wins:r.getUint16(14,!0),total:r.getUint16(16,!0)},s=r.getUint16(18,!0);if(!(o.wins>o.total||o.status>3||s>168))return s&&(o.look=s),{project:o,stamp:i,frames:t.slice(20,a)}}var l2={version:`eden-001.v1`,modelSha256:`58f241853bd34391bdc004bb5fae7789511cdd98ea2a81b044da83df9e850d27`,coordinates:{space:`world`,handedness:`right`,forward:`+X`,left:`+Y`,up:`+Z`,length:`m`,time:`s`,angle:`rad`,rotation:`wxyz`},root:{name:`root`,type:`free`,qpos:0,qvel:0},links:[{name:`pelvis`,parent:null,position:[0,0,.946],rotation:[1,0,0,0]},{name:`chest`,parent:`pelvis`,position:[0,0,.098],rotation:[1,0,0,0]},{name:`head`,parent:`chest`,position:[0,0,.457],rotation:[1,0,0,0]},{name:`L_arm`,parent:`chest`,position:[0,.255,.253],rotation:[1,0,0,0]},{name:`L_forearm`,parent:`L_arm`,position:[0,0,-.284],rotation:[1,0,0,0]},{name:`R_arm`,parent:`chest`,position:[0,-.255,.253],rotation:[1,0,0,0]},{name:`R_forearm`,parent:`R_arm`,position:[0,0,-.284],rotation:[1,0,0,0]},{name:`L_thigh`,parent:`pelvis`,position:[0,.108,-.05],rotation:[1,0,0,0]},{name:`L_shin`,parent:`L_thigh`,position:[0,0,-.407],rotation:[1,0,0,0]},{name:`L_foot`,parent:`L_shin`,position:[0,0,-.406],rotation:[1,0,0,0]},{name:`R_thigh`,parent:`pelvis`,position:[0,-.108,-.05],rotation:[1,0,0,0]},{name:`R_shin`,parent:`R_thigh`,position:[0,0,-.407],rotation:[1,0,0,0]},{name:`R_foot`,parent:`R_shin`,position:[0,0,-.406],rotation:[1,0,0,0]}],joints:[{name:`spine_pitch`,body:`chest`,axis:[0,1,0],action:0,qpos:7,qvel:6},{name:`spine_roll`,body:`chest`,axis:[1,0,0],action:1,qpos:8,qvel:7},{name:`L_shoulder_pitch`,body:`L_arm`,axis:[0,1,0],action:2,qpos:9,qvel:8},{name:`L_shoulder_roll`,body:`L_arm`,axis:[1,0,0],action:3,qpos:10,qvel:9},{name:`L_elbow`,body:`L_forearm`,axis:[0,1,0],action:4,qpos:11,qvel:10},{name:`R_shoulder_pitch`,body:`R_arm`,axis:[0,1,0],action:5,qpos:12,qvel:11},{name:`R_shoulder_roll`,body:`R_arm`,axis:[1,0,0],action:6,qpos:13,qvel:12},{name:`R_elbow`,body:`R_forearm`,axis:[0,1,0],action:7,qpos:14,qvel:13},{name:`L_hip_yaw`,body:`L_thigh`,axis:[0,0,1],action:8,qpos:15,qvel:14},{name:`L_hip_roll`,body:`L_thigh`,axis:[1,0,0],action:9,qpos:16,qvel:15},{name:`L_hip_pitch`,body:`L_thigh`,axis:[0,1,0],action:10,qpos:17,qvel:16},{name:`L_knee`,body:`L_shin`,axis:[0,1,0],action:11,qpos:18,qvel:17},{name:`L_ankle_pitch`,body:`L_foot`,axis:[0,1,0],action:12,qpos:19,qvel:18},{name:`L_ankle_roll`,body:`L_foot`,axis:[1,0,0],action:13,qpos:20,qvel:19},{name:`R_hip_yaw`,body:`R_thigh`,axis:[0,0,1],action:14,qpos:21,qvel:20},{name:`R_hip_roll`,body:`R_thigh`,axis:[1,0,0],action:15,qpos:22,qvel:21},{name:`R_hip_pitch`,body:`R_thigh`,axis:[0,1,0],action:16,qpos:23,qvel:22},{name:`R_knee`,body:`R_shin`,axis:[0,1,0],action:17,qpos:24,qvel:23},{name:`R_ankle_pitch`,body:`R_foot`,axis:[0,1,0],action:18,qpos:25,qvel:24},{name:`R_ankle_roll`,body:`R_foot`,axis:[1,0,0],action:19,qpos:26,qvel:25}]};vy();var u2=l2,d2=Object.freeze(Object.fromEntries(u2.links.map((e,t)=>[e.name,t]))),f2=e=>{let t=d2[e];if(!Number.isInteger(t))throw Error(`未知骨骼 `+e);return t};function p2(e){if(e.rig!==void 0&&e.rig!==u2.version||e.links.length!==u2.links.length)throw Error(`不兼容的骨架版本 `+String(e.rig));if(e.flex&&(e.flex.version!==`eden-flex.v2`||e.flex.links?.length!==3||e.flex.links.some(e=>e.length!==7||!e.every(Number.isFinite)||Math.abs(Math.hypot(e[3],e[4],e[5],e[6])-1)>.002)))throw Error(`关节扩展位姿无效`)}u2.links.map(e=>u2.joints.filter(t=>t.body===e.name).map(e=>({axis:new H().fromArray(e.axis),index:e.qpos}))),u2.links.map(e=>new H().fromArray(e.position)),u2.links.map(e=>e.parent?f2(e.parent):-1);function m2(e,t,n=3){return e.set(t[n+1],t[n+2],t[n+3],t[n]).normalize()}function h2(e,t){p2(t);for(let n=0;n<u2.links.length;n++){let r=e[n],i=t.links[n];r.position.fromArray(i),m2(r.quaternion,i)}}function g2(){let e=[];for(let t of u2.links){let n=new yo;n.position.fromArray(t.position),m2(n.quaternion,t.rotation,0),t.parent&&e[f2(t.parent)].add(n),e.push(n)}return{rig:u2.version,links:e.map(e=>{let t=e.getWorldQuaternion(new na);return[...e.getWorldPosition(new H).toArray(),t.w,t.x,t.y,t.z]})}}function _2(e){"@babel/helpers - typeof";return _2=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},_2(e)}function v2(e,t){if(_2(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(_2(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function y2(e){var t=v2(e,`string`);return _2(t)==`symbol`?t:t+``}function $(e,t,n){return(t=y2(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}vy();function b2(e){let t=new DataView(e),n=e.byteLength>=180&&t.getUint32(0)===0x45444e33?156:132;if(e.byteLength<156||n===132&&t.getUint32(0)!==0x45444e31||t.getUint16(22,!0)!==25)throw Error(`姿态协议不匹配`);let r=t.getUint32(4,!0),i=t.getUint32(8,!0),a=t.getUint16(20,!0);if(!a||a>110||i<a||24+n*a!==e.byteLength)throw Error(`帧缓冲不完整`);let o=[];for(let e=0;e<a;e++){let s=24+e*n,c=e=>t.getInt16(s+e,!0)/32767,l=[];for(let e=24;e<n-4;e+=8){let t=new na(c(e+2),c(e+4),c(e+6),c(e));if(Math.abs(t.lengthSq()-1)>.005)throw Error(`无效旋转`);l.push(t.normalize())}let u=new H(t.getFloat32(s+12,!0),t.getFloat32(s+16,!0),t.getFloat32(s+20,!0)),d=t.getUint8(s+10),f=t.getUint8(s+11);if(!(u.length()<350)||d>52||d%8>4||f>127||n===156&&(f&1||d>>3!=1))throw Error(`无效姿态`);o.push({session:r,seq:i-a+1+e,serial:t.getUint32(s,!0),step:t.getUint32(s+4,!0),tick:t.getUint16(s+8,!0),kind:d,flags:f,root:u,rot:l,com:t.getUint16(s+n-4,!0)/1e3,stood:t.getUint16(s+n-2,!0)/100})}return o}var x2=u2.links.map(e=>e.parent?f2(e.parent):-1),S2=u2.links.map(e=>new H().fromArray(e.position)),C2=Array.from({length:16},()=>new H),w2=C2.map(()=>new na),T2=13,E2=2,e4=new H,t4=[0,1,13,2,3,4,14,5,6,15,7,8,9,10,11,12],n4=x2.map((e,t)=>t),r4=[...x2,1,4,6],i4=[...S2,new H(0,0,.14),new H(0,0,-.255),new H(0,0,-.255)];r4[2]=r4[3]=r4[5]=T2,i4[2]=new H(0,0,.209),i4[3]=new H(0,.255,.113),i4[5]=new H(0,-.255,.113);function a4(e,t){return e.rot?.length===t.rot?.length&&e.session===t.session&&e.serial===t.serial&&e.seq+1===t.seq&&t.tick===e.tick+2&&e.kind===t.kind&&(e.flags&1)==(t.flags&1)}var o4=(e,t)=>e*t>0?2*e*t/(e+t):0;function s4(e,t,n,r,i){let a=n-t;return t+i*i*(3-2*i)*a+i*(1-i)*((1-i)*o4(t-e,a)-i*o4(a,r-n))}var c4=new na,l4=new H,u4=new H,d4=new H;function f4(e,t,n){c4.copy(e).conjugate().premultiply(t),n.set(c4.x,c4.y,c4.z);let r=n.length();r>0&&n.multiplyScalar((c4.w<0?-1:1)*Math.atan2(r,Math.abs(c4.w))/r)}function p4(e,t,n,r,i,a){if(Math.min(Math.abs(e.dot(t)),Math.abs(t.dot(n)),Math.abs(n.dot(r)))<Math.cos(Math.PI/6))return a.copy(t).slerp(n,i).normalize();f4(e,t,l4),f4(t,n,u4),f4(n,r,d4);for(let e of[`x`,`y`,`z`])u4[e]=s4(-l4[e],0,u4[e],u4[e]+d4[e],i);let o=u4.length(),s=o?Math.sin(o)/o:1;return a.set(u4.x*s,u4.y*s,u4.z*s,Math.cos(o)).multiply(t).normalize()}function m4(e,t,n,r,i){let a=a4(e,t)?Math.min(1,Math.max(0,n)):0,o=a>0&&a<1&&r&&i&&a4(r,e)&&a4(t,i),s=e.rot.length===16,c=Array(e.rot.length);for(let n of s?t4:n4){let l=(s?r4:x2)[n],u=o?p4(r.rot[n],e.rot[n],t.rot[n],i.rot[n],a,w2[n]):a===0||a===1?w2[n].copy((a===0?e:t).rot[n]):w2[n].copy(e.rot[n]).slerp(t.rot[n],a).normalize(),d=C2[n];if(l<0){if(o)for(let n of[`x`,`y`,`z`])d[n]=s4(r.root[n],e.root[n],t.root[n],i.root[n],a);else a===0||a===1?d.copy((a===0?e:t).root):d.copy(e.root).lerp(t.root,a)}else d.copy((s?i4:S2)[n]).applyQuaternion(w2[l]).add(C2[l]);s&&n===E2&&d.add(e4.set(0,0,.108).applyQuaternion(u)),c[n]=[d.x,d.y,d.z,u.w,u.x,u.y,u.z]}return c}var h4=class{constructor(){$(this,`samples`,[]),$(this,`clock`,0),$(this,`changed`,0),$(this,`playing`,!1),$(this,`paused`,!1),$(this,`age`,0)}reset(){this.samples=[],this.clock=0,this.changed=0,this.playing=!1,this.paused=!1}push(e,t,n){let r=this.samples.at(-1),i=e.at(-1);if(r?.session===i.session&&i.seq<=r.seq)return!1;r&&(r.session!==i.session||r.rot?.length!==i.rot?.length||e[0].seq>r.seq+1)&&this.reset();let a=this.samples.at(-1)?.seq??-1;for(let t of e)t.seq>a&&this.samples.push(t);return this.samples.length>159&&this.samples.splice(0,this.samples.length-159),this.changed=t,this.age=n,this.clock||=Math.max(this.samples[0].seq,i.seq-55),!0}live(){let e=this.samples.at(-1);e&&(this.clock=Math.max(this.samples[0].seq,e.seq-55)),this.paused=!1,this.playing=!1}frame(e){if(!this.samples.length||this.paused)return null;let t=this.samples[0].seq,n=this.samples.at(-1).seq;(this.clock<t||n-this.clock>106)&&this.live(),!this.playing&&n-this.clock>=43&&(this.playing=!0);let r=this.clock;this.playing&&(this.clock=Math.min(n,r+25*e),this.clock>=n&&(this.playing=!1));let i=Math.max(0,Math.floor(r)-t),a=this.samples[i],o=this.samples[i+1]||a;return{a,surfaceTime:(a.tick+(a4(a,o)?2*(r-a.seq):0))*.02,links:m4(a,o,r-a.seq,this.samples[i-1],this.samples[i+2])}}};vy();var g4=class extends _p{constructor(e){super(),$(this,`invalidate`,void 0),$(this,`upgrade`,[]),$(this,`active`,!1),$(this,`opened`,!1),$(this,`stopped`,!1),$(this,`image`,void 0),this.invalidate=e}load(...e){let[t,n]=e,r={"./scene-23dbb0344129b891.jpg":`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`,"./scene-e722dea34ad06c6f.png":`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`,"./scene-5ccdc644e055daa8.png":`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`,"./scene-81f7608f26cc0e96.png":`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`,"./scene-53d74844c097c06f.jpg":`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`,"./scene-1d73194c86f273fe.jpg":`UklGRnQBAABXRUJQVlA4IGgBAADQCwCdASqAAIAAPoFAmkslI6IioImIoBAJaWxD7b33dGR7Hx3NZAKZqdYA9ylAU071cf5xMUi6cTxqIbVjlSCvvZXRaTyzrAStwYsdytmJbrMYcXjqohgklLJeUZsgLeVQtCT0aL4AAP7OREjgoP/+Zo/+SP/YHsR97liTkrr8EKzAsAX09kIuvEcbtPx2F4xzB+CYidXmVYhMpnQPIMjs+IsD6iT7v9Jc7hXX+SJivzkr7LSsxCLFNtothfFvnvbQOxe51/kEkDVEOFxv7vENAwS1obzW0Dvr52q8ZrDWB/lzwzl47BM0XIqsYlAJVaRTCdE98S8xXiteuZYiqpquedx6ehw5+ZdOISYgFnFiZtB7ky6p8JvumY4fvTHZ/hx2sZuYgOqM3ZNgjqQS+RaJrmPzTD2rYeL6GT0QzEMiQNg1Qxg9pNPcMLktOaIgXOsAWhiEOGcJmzOJENXDv+4OsJc3hueIAAA=`,"./scene-395c2a8ca857f2a1.jpg":`UklGRuoCAABXRUJQVlA4IN4CAADQDQCdASqAAIAAPoFAmUslI6IioIkgoBAJYy++9/ZNzUv2z9d0ffQs3W5zfB+kj/N9JH0p88D54HTQerT/Num29aX/hZPyAtbFDi+w3YIkJT1F9NBYf/s0rjvh7lhlZhuU9tEklqKyJ8GbwcvhNfIVoHk/QchlAAD+784f/zBP9/v+n4DvvJnxwwPVnbywpNkdDtGYaIZvZ8CVk10cFouNYgNxv+ARAsjWrM9d3MsQiA8nNwMKcSKevN8CgofT455doU9CaZivQiT2KUzfeGYNCECceM0zVhZiGgwHj/vqV4ktOGkWCEDkuJlm1+U0eWjNRFzt5JQAP/Kn7Yk7gM8TPqFDQ8NP7B4t9vdRbv4cq5jgHFOTyIHHudurP+FUkbj/MJwQ04oNyMhFhbdrAy5oz2koJyA9enMImoktJIbP/Ylu6x36+Wjjms48bY1+a5EJdLxgI7DvIVYH1kvvQMJteswA0nRreubtirjdXSG5zIqm1GPKCLr9XTPE99QkNGhULibXsgAuCdhPD9RpN36u9BzfkY+Q7GKFk6JlfW+DZx5ozqic3Z1ydE6juYmvL1W2DJgWiqbgNB5hmxu9gXQGOSigm0AHKD6nlOO7tC0O1tM1alGtNYWZRy9vzHHkPZTp6Di0eQz3P21dgbZrd4V45KTcIx4W5bALBHdVTsBTowz/qMFDtZcn1nFg+PnIpsnzIuVPpuLwDRaTl7YW2H3tMLtkGRp5qYmC6u2FC6rGsrH+A8oKgbxPqhCc5OqoNPkZnQKRdM7ibc3pD6UXva5JIipLHijPA4zE+wcTJZH5hoi1jIaMpmCu5DAeXTi0rtyXxgYAsGmLn7Zmcl3+PWQswTgpPEPkSRg+rkC+lXcj8omKZYx99E9PTgu9kYdzU0/D5SOe1jqBd3PNHAPxWUlQwS1XZCgiuh82UD4uuuDauxTtDcbj+K4nqrRAgru01Jwy+4ZyY+Tg5KsjwwAAAA==`,"./scene-a08b83c3672b93b3.jpg":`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`,"./scene-e0a06ed327c35fc1.jpg":`UklGRiAEAABXRUJQVlA4IBQEAADwEACdASqAAIAAPoE8mEqlIyIhpJHK6KAQCWdlkOTVn+q/JxNdtibefldw+BQphcymvQqT/fV7bscOLW5LOqA7M+W6zAV6fCulUSC9C56BA4ws+FYtpbOxfkJtlv0eUqCNUqm9EOgs15SmCURgKq6/FMFOJFRi4qeRepoasF+gENj+2LcoJK1z0hxd9lqzYAAA/smogVbs8aC+BZTDqVf/5mj/0m/7DeQH3rTGVqCt3442bAjubIWklX6RdXpSFdMK4Hpla+7wQrNxSGbZjJ897iS4vQmqjZgq5n1AKafC9bBlRv5KVZm1wQA87a6XE0S+ba+3kLKQAAJMFM/9O6E+Ejsnu2xvjd8uBQmbOfXjjiqAvsHWA/BCxa0N2fxFs0XaN8Nr8TtsX71kOScykLJbhYczS3mc5ajf3PzGOAJqrm+J9A2DyPk106xQtnnWTdRT+vwniE2Qx/p9ma8QQMYB7McI6y6XBGncV1/WZ4mxxMnYhTdJ+/sEyWKeEomEjUGOGLdlgDr9OLdf0mC4WoxWjZ8cMMElcQqh6qR6CG5WWpBWZ2Y7pX1cOOJng9bnMRCNj2QfK+GBLDl1ARZ3IMzxGLlKzmCSa+t9C5Kx/K+g0XehyxDIfIq9p71QdqsvfXsYcSS4zXX7rpwSUTyjltD41LnmTamVnDY3QCkj/6tO2gp9PlEO2XgnwGFFivWvJIGl+OjQaoECFFwZ3r4puLHRxkocwMyJsX6zYxMAd0xEKENjyRDXwSMsSzZfgZGZvs8A/cKFWac10MeqIvrrTOtN2DK4udvpMjPd+YrS0aUj7u370BWRSKRCz/tNeZ6kA+9762tdBO5mHdq5ap2H0oCQBcCuweq3AcYqwJW3nJN484rOHkjp5d7gWfTeP+w2uyhK4epzU5oSnlZ4jhnUyoFYtYNQ8/PvsWvBCIHpvECpUvKmRD32ApIQYE5eyPrHxtPxwctdQqdCc5tf9WITkeqpTRW8MBAbUcCvrai6ZYpzBivl/tThtVnIcRV6k/TYgiApB+kX8yknVuUvxJOtG+QALn6ECR96N03WnXxLEPKWr5wBtVFdnH99oZ62AoA6Orfw593UzLWD8uKkt4aPbg59TE4ArGSnu+WQGjvX5GLM6twq4xyEI5EEesjIsZcv8NPNqTsqLD1Ils91FTcTVOBZNy8sQgxIq2KMmkJvqk3PuDfsPrFQJCgqostWdJs+6y3IRDXrVhAe73jp7sPpTTTMc3vlmWyZ5ODuF750dNzpam+Y4V8mDLE0ZAk7uqhk1e96Mwi0KZzBwkEbz37TWGjiY9hxfajBykGQLuoShIotESDTxYJDr4IgnhNRMoiwv9FmI+Dbd5XurxaSIzNfTBQyuI+UEdp7S/vJLTZ2w6U6YhdigAA=`,"./scene-4867dc112785456d.jpg":`UklGRkAEAABXRUJQVlA4IDQEAACQDwCdASqAAIAAPoE6mEolIyKhpJHLCKAQCWZtml+4e7USJ1B/tV2gIZeb/HiOnVB915Q/0Hfr/6Hqs/wXSP9Jfmn86r04f8rfh+ik9Zn+9ABJ7i3jXj9u/vKWeCu7d6rFqSFI9PAwuiFrIB7fI8N6cNoGv36D4V7h4mBBhH+XK+laxFAAAP7w30//nUL/yj/+BTL2aQGpYlgcg1A4oI9YyAHz6HCt4ztE/P3EI0OoOiTt/I+jd7KI/4fl5Aj2EAKSyenBXTprHlPfAtaNrmom8rU1NsyNMwoTZEAsqfW2YgvIkcUnNjAn1fHJ61APptv4TTqe14uI+z75i4BAbBPabEYce3B4UVbRhNFJvqHTwKJWFFX4a+3bnu9XEqBlgtQlhx3ulFPsCyHAsxVN1C5YgpE7Ma2tQnJWM/2KDxPObdVASIqW4/7qvH+JWxI5LjX6MHrvAcSutBkhGAWvSIhMaY50hBvOPiG770gQoOPXV4n4D6Fhj9RKrgSFLfb72PcNFxpf7LjgFi0Ni9C79vOnoWD+wjzcIZ6gRZ+zlIKvhfl1+BqajpGJLejfmnVexcE2jB1dEfcDLpk9IjGQWKzic21rnVpsxHGlkpmPhhrjeYUafyEgMUs4s50ESY54XXafMwr1dYxpIxWylbDdwh1rFwRAdZX8TUtVnbPDf5zDqhkovX8giMmH6/girqcnIP9EEvn9Rf4kvofWqczVI82Z55p3bgPnODJC40rF2KocYZc+Erxhzqni/ir9XFQ/Y728YAdPAeaV7TLZgNhlmONpBg4MUu8fEGk49moX978x1Km+qFMmgPFzbjOIxgwGmRDGgT9I/x9uvNqXStxXc76twg1MWfB2gdxxn4Xuq+odqwjKbyDV/5s1QU4sDhYayu6JhYUez7ISQw4zz3lACwEpvJ3C1psyJcRtzvRDuix8AGDdiMematxHgsruA2W3XPR37/UW1aFgwWqbQFb2Akj8GyO5vCEV+wE3gI6d2sFiBCOjOel/pozBjOaUU1hoGoKzFcmj0Z3yFiH/G8+w1gG6QFzRoHQh9uPLcQsCu5/+bV+7UUrFg8xZATWbGjm0hSpZuLhdX7Nt9tsUxcd6ODRKTGcaH4QKgBkp98aPDXTtufWporsGsoUOprQFEP+A1yVK659SoMufinC0Hxfi3Tn5c+lgKR64ftfW/Ip4AJGWU9tOHT39o2qr22LqfGj64VdpjcXFC+HltKjPHZKo6YWsjgrmPQrHVaD2h2IC56rDtg97ISqkQKFOlX6asciZPZdTGo2s7Wv3Q7PeyaKX6zvD/wu0yEwG64BCEp6NIon6vaGVoZKfCHO5t1cyT8gVhQfQDFOSd/gU5D7aN2sJMxvx0I4ErUsJ4RXvcuJKRlnEk1KL/9Gi091UG1t85/FURJ0ICo1QjcwrE79uXSoP9Fde3l0gAA==`,"./scene-d76c3a521b2bf9c1.jpg":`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`,"./scene-0687fa55416e2043.jpg":`UklGRsYCAABXRUJQVlA4ILoCAABQDQCdASqAAIAAPoE8mkqlIyIiI5JJ0KAQCWdph+G85f78HJ25D/6fZd+iWRD8hOrhbcyFMzP9uwgFs/hNfEjneNLkynhVqyVhI9dbVmrFiLkLsxG4nFXQsfCo+/x0VyrMunKAobxwPU8mK5qXIp9DYSqAAP7O2Vij/g//5mj/0m/7DeQH3uWiLJYREQ1y7iwAVfUEI5Ma8nQPiFn0mwXMnavP8NBTj0N7bqVba/BBXfEhDi7exxgY00gsN/Rza6pjg4wfoKcyAyoDTtYpEMQZmlZn1Q8YIf700KZAOdKllZPHwjq0mclC2MRLsOw4OQWJhdJ3hBztw5S9tCT3L7iDetL4LZ8dZ5+wfjdmcidVz6a0wm9Flt6lAAYyjKKEYerPebmJjiDEbKC5m8xfF+D1N0pJIJWsDwrBIMjYIXyoeADBw0zXrxHOc0O35+IrIETGILa2f78orB5zbBIGbt0Lf5+SUQdrYj4gXnvn8gX0iO/aIwNhFOGT/KK14t1qq4+qLRd65+SDw70i0wPo3Sz+KbXtuEmDEOlvbQaZtBBtCGViILgxGzgu/7Ng3izT5tt+8BxN9GQ3XR2eHVMbYHVpFMHXnTKdJnwwWKMITq8o8hL40hN4x0r8Ffaiph9/4eATRisxgQcku/hFlYsISiiG56UR3A4Y1ZdatYS8X9w+TOXocPWUFG2i3n9MofFhMS6QRIwom30rFYSymY/34bJnIoi7TJglTE2qdlBpuUpY+ueyY2ES8Ji5gOSQNh1OkCZwGQcI5b+EQKgCaN4RV8LfSiAjWlJEICLMesMGxdx/ZCcFkCV0ix2zSNASQIHDAhPp/A+Eg/vnVwLorz7Y0u/kKZ2+WG+LkShkMt6rGc/Yx56rU5R/7Uyrzjlhx7OZAG7zBx6wMZp5Sv688AgmIIEvFeAgGVdFHJigAA==`,"./scene-c6e6e79c0a0e329c.jpg":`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`,"./scene-cd373d2ed8e442bb.jpg":`UklGRhAEAABXRUJQVlA4IAQEAAAwEwCdASqAAIAAPoE+mUolIyIhoxVa4KAQCWdkm6pXr5O9Xyjd0/8832CUpidFfOISMTIUmvYWzaENTwf/t/9uh3VXe5biU7vWtLWWMC6Zm914A84+JHD/T3bLquHJdpHSy/Ynl2BHajNZLthjaG5+s0gUkklP+g8tcIV2hp6cw1TUMkIKwYcqcsL3le+czaucdX5zcWoLcN6D5pfeJLEQ+AAA/s3wk//8zR/8t//LftX+MSzBHtq7V7fyD9I4Z9GgSoEJa+owa7AWm0pc5U1V7sOgm12pKGBINBnyzpbC2+pZvQxCJu2+7WpY1RRoWsWJwi7SFP055Twe0Hz8NIXZUk1+Ivrcw19SOI+hF2SwmD9/JOMwbeVBpcDaRvhr/8Ovh1n1N7gQu53dJCVFSlBUWR+TyCsDe2OyblQTV5951RfWopVqylgAEWpi0KyW1iFE4EQ7f85XYfwAPW5nR4SHWuo1/nXC51Ce9etKL5kF3yjpnc5/qZa4WRQyXdZoY1sHUbPHZP7R07SKOgARZE8Gb8eby/iY565Dk03kTcXEZkUJZL6Xg5eR+a2HW1EGYGCHYSAGjgFYHzVgiwI1hmYtZWt2AWK+bO5jjd6PlbUpPtdm8Gb58mo+YUnKgim7DE9STUaKZuH2rLtZICfs8NQFivUnOjzDfHV7768Znu9YY1JUTbYvfTE6qSzsMq3SgV8B4GMFzFFaTZOqpgJsmpLmBKZRp4rZPhf3OEB3Xt/WTNUlm/AFbF8UmBVOhdJafakeeSUz1l7g4/oHbZ7MD+j+grWKBESzfOtVZ7Lcesf3KIdYjRmpPV/NTt9WD9m6rYbfhFdf+W+DHerkeoo94Oen/ERhUqGQGGq4MBEFrFyZ5Ir2nJQLECkacLTjWYsC1FJ97FufCNx3CXvXFbyh19ELeEJm7ABhFCqQOLSFGdyoAOohGwrl32wdpAO8eEUF/yvXo5ig/8gJlYk+xCSyT4SUuWKE+Bo6l5rOwfcXQFQHwKeUp7EgudQpipq2JbGJjbbqI0vQgn6HEOliN8UhfAxpfOReOPNXqcBBEbSkNm3MeLHL7BN2bbNiy3CtIqEkM+uFFma+vux8Tjfo9wOhTX2ZsrLwAC9JZCEOL2Jw6bxYMN7Wgx5oT4UoS2WGhMu0rvmpLTFWYDHamu6rmMPUQBFNM0Z3vbx/5p92BF1UiQdnIOmMV5Hx2C/y/Agmwo9TJb0x1BBt4/N+i+cWbr1fz8QB03ki8n0QQokSVeqgMD6LwgLmVgm6K4knKDQ/rLnxr1npog5VAcmlLwpzsLcwwTRT+SEHI7qBCkrGO93iIRTR5WR5T3vbDKbUOO4sj9AaXUQ+80BMvEEQ9EwLgYF6XoUCOpAAAA==`,"./scene-0cae6c78006140a1.jpg":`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`,"./scene-f9c798885c1f3b4c.jpg":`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`}[t];if(!r)return super.load(...e);let i=super.load(`data:image/webp;base64,`+r,e=>{this.stopped||(n?.(e),this.invalidate(),this.upgrade.push({url:t,texture:e,ready:n}),this.next())},void 0,()=>{this.stopped||(this.upgrade.push({url:t,texture:i,ready:n}),this.next())});return i}afterCharacter(){this.opened||this.stopped||(this.opened=!0,this.next())}next(){if(this.active||this.stopped||!this.opened)return;let e=this.upgrade.shift();if(!e)return;this.active=!0;let t=this.image=new Image;t.decoding=`async`,t.fetchPriority=`low`;let n=()=>{this.active=!1,this.image=void 0,t.onload=t.onerror=null,this.next()};t.onerror=n,t.onload=()=>{this.stopped||(e.texture.dispose(),e.texture.image=t,e.texture.needsUpdate=!0,e.ready?.(e.texture),this.invalidate(),n())},t.src=e.url}stop(){this.stopped=!0,this.upgrade.length=0,this.image&&=(this.image.onload=this.image.onerror=null,this.image.removeAttribute(`src`),void 0)}};vy();var _4={type:`change`},v4={type:`start`},y4={type:`end`},b4=new il,x4=new wc,S4=Math.cos(70*ta.DEG2RAD),C4=new H,w4=2*Math.PI,T4={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},E4=1e-6,e3=class extends oh{constructor(e,t=null){super(e,t),this.state=T4.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:ft.ROTATE,MIDDLE:ft.DOLLY,RIGHT:ft.PAN},this.touches={ONE:pt.ROTATE,TWO:pt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new na,this._lastTargetPosition=new H,this._quat=new na().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new eh,this._sphericalDelta=new eh,this._scale=1,this._panOffset=new H,this._rotateStart=new V,this._rotateEnd=new V,this._rotateDelta=new V,this._panStart=new V,this._panEnd=new V,this._panDelta=new V,this._dollyStart=new V,this._dollyEnd=new V,this._dollyDelta=new V,this._dollyDirection=new H,this._mouse=new V,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=n3.bind(this),this._onPointerDown=t3.bind(this),this._onPointerUp=r3.bind(this),this._onContextMenu=u3.bind(this),this._onMouseWheel=o3.bind(this),this._onKeyDown=s3.bind(this),this._onTouchStart=c3.bind(this),this._onTouchMove=l3.bind(this),this._onMouseDown=i3.bind(this),this._onMouseMove=a3.bind(this),this._interceptControlDown=d3.bind(this),this._interceptControlUp=f3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=T4.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_4),this.update(),this.state=T4.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;C4.copy(t).sub(this.target),C4.applyQuaternion(this._quat),this._spherical.setFromVector3(C4),this.autoRotate&&this.state===T4.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=w4:n>Math.PI&&(n-=w4),r<-Math.PI?r+=w4:r>Math.PI&&(r-=w4),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(C4.setFromSpherical(this._spherical),C4.applyQuaternion(this._quatInverse),t.copy(this.target).add(C4),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=C4.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new H(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new H(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=C4.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(b4.origin.copy(this.object.position),b4.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(b4.direction))<S4?this.object.lookAt(this.target):(x4.setFromNormalAndCoplanarPoint(this.object.up,this.target),b4.intersectPlane(x4,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>E4||8*(1-this._lastQuaternion.dot(this.object.quaternion))>E4||this._lastTargetPosition.distanceToSquared(this.target)>E4?(this.dispatchEvent(_4),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?w4/60/60*this.autoRotateSpeed:w4/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){C4.setFromMatrixColumn(t,0),C4.multiplyScalar(-e),this._panOffset.add(C4)}_panUp(e,t){this.screenSpacePanning===!0?C4.setFromMatrixColumn(t,1):(C4.setFromMatrixColumn(t,0),C4.crossVectors(this.object.up,C4)),C4.multiplyScalar(e),this._panOffset.add(C4)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;C4.copy(r).sub(this.target);let i=C4.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(w4*this._rotateDelta.x/t.clientHeight),this._rotateUp(w4*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(w4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-w4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(w4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-w4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(w4*this._rotateDelta.x/t.clientHeight),this._rotateUp(w4*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new V,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function t3(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function n3(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function r3(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(y4),this.state=T4.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function i3(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=T4.DOLLY;break;case ft.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=T4.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=T4.ROTATE}break;case ft.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=T4.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=T4.PAN}break;default:this.state=T4.NONE}this.state!==T4.NONE&&this.dispatchEvent(v4)}function a3(e){switch(this.state){case T4.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case T4.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case T4.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function o3(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===T4.NONE&&(e.preventDefault(),this.dispatchEvent(v4),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(y4))}function s3(e){this.enabled!==!1&&this._handleKeyDown(e)}function c3(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case pt.ROTATE:if(this.enableRotate===!1){this.state=T4.NONE;break}this._handleTouchStartRotate(e),this.state=T4.TOUCH_ROTATE;break;case pt.PAN:if(this.enablePan===!1){this.state=T4.NONE;break}this._handleTouchStartPan(e),this.state=T4.TOUCH_PAN;break;default:this.state=T4.NONE}break;case 2:switch(this.touches.TWO){case pt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=T4.TOUCH_DOLLY_PAN;break;case pt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=T4.TOUCH_DOLLY_ROTATE;break;default:this.state=T4.NONE}break;default:this.state=T4.NONE}this.state!==T4.NONE&&this.dispatchEvent(v4)}function l3(e){switch(this._trackPointer(e),this.state){case T4.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case T4.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case T4.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case T4.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=T4.NONE}}function u3(e){this.enabled!==!1&&e.preventDefault()}function d3(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function f3(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}vy();var p3=(e,t,n)=>Math.exp(-(((e-t)/n)**2)),m3=(e,t)=>Math.sign(e)*Math.abs(e)**t;function h3(e,t,n,r){let i=t=>e[Math.max(0,Math.min(t,e.length-1))],a=i(t-1),o=i(t),s=i(t+1),c=i(t+2),l=(e,t)=>((t[r]??0)-(e[r]??0))/(t[0]-e[0]||1),u=(e,t)=>e*t>0?2*e*t/(e+t):0,d=s[0]-o[0],f=l(o,s),p=t?u(l(a,o),f):f,m=t+2<e.length?u(f,l(s,c)):f;return(o[r]??0)+d*n*(n*(3-2*n)*f+(1-n)*((1-n)*p-n*m))}function g3(e,t,n,r){let i=t=>e[t][r]??0,a=i(t),o=i(t+1),s=t>0?i(t-1):2*a-o,c=t+2<e.length?i(t+2):2*o-a;return(s*(1-n)**3+a*(4-6*n*n+3*n**3)+o*(1+3*n+3*n*n-3*n**3)+c*n**3)/6}var _3=class{constructor(e,t=1){$(this,`positions`,[]),$(this,`indices`,[]),$(this,`colors`,[]),$(this,`seam`,void 0),$(this,`color`,new q(0xeaf0f6)),$(this,`lite`,void 0),$(this,`mirror`,void 0),this.lite=e,this.mirror=t}vertex(e,t,n,r){this.positions.push(e*.001,t*.001*this.mirror,n*.001),this.colors.push(this.color.r*r,this.color.g*r,this.color.b*r)}face(e,t,n){this.mirror===1?this.indices.push(e,t,n):this.indices.push(e,n,t)}loft(e,t,n,r,i,a,o=!1){let s=this.lite?n:t,c=this.positions.length/3,l=(t,n)=>{let r=o?g3:h3,a=o?r(e,t,n,0):e[t][0]+(e[t+1][0]-e[t][0])*n,l=r(e,t,n,1),u=r(e,t,n,2),d=r(e,t,n,3),f=r(e,t,n,4),p=this.positions.length/3;for(let e=0;e<s;e++){let t=e*Math.PI*2/s,n=Math.cos(t),r=Math.sin(t),o={x:d+l*n,y:f+u*r,z:a,u:n,v:r,shade:1};if(i?.(o),this.vertex(o.x,o.y,o.z,o.shade),p!==c){let t=p+e,n=p+(e+1)%s;this.face(t-s,n-s,t),this.face(n-s,n,t)}}};for(let t=0;t<e.length-1;t++){let n=e[t+1][0]-e[t][0],i=this.lite?o?Math.ceil(n/10):1:Math.ceil(n/r);for(let e=0;e<i;e++)l(t,e/i)}l(e.length-2,1);let u=this.positions.length/3-s;if(a){let e=a.at===`top`?u:c;this.seam={start:c,end:u+s,rim:e,n:s,span:a.span*.001}}for(let e of[c,u]){if(this.seam?.rim===e)continue;let t=this.positions.length/3,n=0,r=0,i=0;for(let a=0;a<s;a++){let o=(e+a)*3,l=this.positions[o],u=this.positions[o+1],d=this.positions[o+2];n+=l,r+=u,i+=d,this.positions.push(l,u,d),this.colors.push(this.colors[o],this.colors[o+1],this.colors[o+2]);let f=t+(a+1)%s;e===c?this.face(t+s,f,t+a):this.face(t+s,t+a,f)}this.positions.push(n/s,r/s,i/s),this.colors.push(this.colors[t*3],this.colors[t*3+1],this.colors[t*3+2])}}geometry(){let e=new bc;return e.setIndex(this.indices),e.setAttribute(`position`,new J(this.positions,3)),e.setAttribute(`color`,new J(this.colors,3)),e.computeVertexNormals(),this.seam&&(e.userData.seam=this.seam),e.computeBoundingBox(),e.computeBoundingSphere(),e}};function v3(e){e.loft([[-315,24,6,-2,-1],[-308,37,12,-1],[-298,41,16],[-280,40,18,0,-1],[-263,34,21,0,-1],[-245,29,23],[-230,30,25],[-202,32,28,2],[-149,39,35,3],[-107,45,41,3],[-74,48,45,1],[-56,48,45,-1],[-29,44,43,-2],[-12,42,42,-2],[0,42,42,-2]],40,16,10,e=>{e.z-=4*p3(e.z,-306,17)*e.u,e.shade-=.08*p3(e.z,-309,9)},{at:`top`,span:84});for(let t=0;t<4;t++){let n=30-20*t,r=[9.5,9.5,9,8][t],i=[76,82,76,62][t],a=-296+t,o=(e,o)=>[a-i*e,o*r,o*r*1.08,n+(1.5-t)*1.3*e,-(12+t*2.2)*e*e];e.loft([o(1,.18),o(.97,.64),o(.91,.82),o(.6,.91),o(.27,1),o(.12,1.04),o(-.04,.95)],16,8,7)}e.loft([[-332,3,3,44,-29],[-329,8,8,45,-28],[-321,10,10,46,-26],[-306,11,11,47,-22],[-297,12,12,43,-17],[-281,14,14,32,-12],[-266,12,12,23,-7],[-258,7,8,22,-4]],20,10,6)}function y3(e){e.loft([[-81,111,47,43],[-80,120,52,44],[-76,128,56,45],[-68,133,59,46],[-60,134,59,46],[-52,131,58,44],[-46,125,56,39],[-40,114,54,30],[-34,102,52,20],[-25,86,50,11],[-15,72,47,5],[-3,59,44,1],[10,48,41,-1],[23,41,36.5,-1.6],[31,39,35,-1.8],[38,37.5,33.4,-2],[44,34,30,-2],[49,18,16,-2],[50,5,5,-2]],52,20,6,e=>{let{z:t,v:n}=e,r=Math.max(0,-n),i=p3(e.x,11,41),a=p3(e.x,-56,46),o=p3(e.x,153,42),s=p3(t,-56,45);e.y+=s*((m3(n,.68)-n)*41-n*(i*(6+r*7)+a*4)-4*o),e.z+=s*(i*r*9+.004*Math.max(0,e.x-141)**2)})}vy();var b3=class{constructor(e,t,n,r){$(this,`bind`,void 0),$(this,`rings`,[]),$(this,`count`,void 0),$(this,`relative`,new na),$(this,`rotation`,new na),$(this,`delta`,new H),$(this,`point`,new H),$(this,`mesh`,void 0),$(this,`neighbor`,void 0),$(this,`pivot`,void 0),$(this,`otherPivot`,void 0),this.mesh=e,this.neighbor=t,this.pivot=n,this.otherPivot=r,this.bind=e.geometry;let{start:i,end:a,rim:o,n:s,span:c}=this.bind.userData.seam;this.count=s;let l=this.bind.attributes.position;for(let e=i;e<a;e+=s){let t=e===o?0:Math.abs(l.getZ(e)-n.z)/c;t<1&&this.rings.push({start:e,weight:.5*(1-t)*(1-t)})}let u=e.geometry=this.bind.clone();for(let e of[u.attributes.position,u.attributes.normal])e.setUsage(vi);let d=Math.max(...Array.from({length:s},(e,t)=>this.point.fromBufferAttribute(l,o+t).distanceTo(n)));u.boundingBox.union(new gs().setFromCenterAndSize(n,new H().setScalar(2.3*d))),u.boundingBox.getBoundingSphere(u.boundingSphere)}update(){let{mesh:e,neighbor:t,bind:n,pivot:r,point:i,rotation:a,relative:o,delta:s,count:c}=this;o.copy(e.quaternion).invert(),s.copy(this.otherPivot).applyQuaternion(t.quaternion).add(t.position).sub(e.position).applyQuaternion(o).sub(r),o.multiply(t.quaternion);let l=e.geometry.attributes.position,u=e.geometry.attributes.normal;for(let{start:e,weight:t}of this.rings){a.identity().slerp(o,t);for(let o=e;o<e+c;o++){i.fromBufferAttribute(n.attributes.position,o).sub(r);let e=i.z;i.z=e*4*t*t;let c=e-i.z;i.applyQuaternion(a).add(r).addScaledVector(s,t),i.z+=c,l.setXYZ(o,i.x,i.y,i.z),i.fromBufferAttribute(n.attributes.normal,o).applyQuaternion(a),u.setXYZ(o,i.x,i.y,i.z)}}let d=this.rings[0].start;for(let e of[l,u])e.clearUpdateRanges(),e.addUpdateRange(3*d,3*this.rings.length*c),e.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.geometry=this.bind}},x3=[`chest`,`L_forearm`,`R_forearm`,`L_shin`,`R_shin`].map(e=>{let t=f2(e),n=u2.links[t];return{id:t,parent:f2(n.parent),position:n.position}});function S3(e){let t=new H,n=new H;for(let{id:r,parent:i}of x3){let a=e[i],o=e[r],s=a.userData.seam,c=o.userData.seam;if(s.n!==c.n)throw Error(`相邻截面采样数不一致`);for(let e=0;e<s.n;e++)t.fromBufferAttribute(a.attributes.normal,s.rim+e),n.fromBufferAttribute(o.attributes.normal,c.rim+e),t.add(n).normalize(),a.attributes.normal.setXYZ(s.rim+e,t.x,t.y,t.z),o.attributes.normal.setXYZ(c.rim+e,t.x,t.y,t.z)}}function C3(e){let t=[];for(let{id:n,parent:r,position:i}of x3){let a=e[r],o=e[n],s=new H().fromArray(i),c=new H;t.push(new b3(a,o,s,c),new b3(o,a,c,s))}return t}function w3(e){e.loft([[-111,6,11,49],[-109,20,29,47],[-99,39,44,39],[-83,58,56,28],[-63,77,68,13],[-37,92,76,1],[-10,99,82,-4],[19,100,84,-7],[46,95,81,-9],[68,84,74,-10],[87,68,63,-11],[102,49,47,-11],[111,27,27,-11],[114,8,8,-11],[114.4,2,2,-11]],56,24,7,void 0,void 0,!0)}function T3(e){e.loft([[0,99,133,-4],[18,97.5,128.5,-3],[46,96,126,0],[76,98,128,1],[115,106,144],[156,113,164,-1],[195,122,182,-2],[224,125,197,-3],[249,118,218,-6],[269,107,231,-8],[286,93,227,-10],[298,83,210,-12],[312,74,168,-14],[327,67,108,-14],[340,60,76,-12],[357,55,62,-10],[378,54,57,-8],[401,52,55,-6],[425,46,49,-6]],64,24,9,e=>{e.shade-=.085*p3(e.z,367,36)+.07*p3(e.z,239,36)*e.v**8},{at:`bottom`,span:139})}function E3(e){e.loft([[-108,14,26,-6],[-101,45,69,-8],[-85,68,115,-11],[-59,90,153,-12],[-27,104,173,-11],[1,109,174,-9],[29,108,164,-7],[57,105,150,-5],[81,101,138,-5],[98,99,133,-4]],64,24,10,void 0,{at:`top`,span:127})}function e6(e){e.loft([[-284,42,42,-2],[-265,42,42,-2],[-232,44,41,-1,-1],[-195,50,46,2,-3],[-156,55,50,2,-5],[-126,56,52,-1,-6],[-94,56,53,-2,-7],[-63,60,57,-4,-9],[-30,64,62,-5,-12],[-7,65,64,-6,-16],[15,60,62,-7,-20],[34,51,55,-9,-26],[47,35,42,-10,-31],[54,17,20,-10,-34],[56,3,4,-10,-34]],40,16,11,e=>{e.shade-=.08*p3(e.v,-1,.18)*p3(e.z,-19,62)},{at:`bottom`,span:84})}function t6(e){e.loft([[-407,56,54,1],[-386,57,54,2],[-355,58,55,3],[-319,61,59,5],[-285,66,63,6],[-241,73,69,7,-2],[-184,81,76,6,-5],[-140,85,81,4,-6],[-96,89,86,0,-8],[-55,92,90,-4,-10],[-14,93,92,-6,-11],[15,87,87,-6,-11],[42,68,69,-7,-11],[60,43,44,-8,-11],[68,15,16,-8,-11],[69,3,3,-8,-11]],44,16,12,void 0,{at:`bottom`,span:112})}function n6(e){e.loft([[-431,13,14],[-415,32,31],[-397,38,36],[-374,38,34,-2],[-345,37,32,-3],[-312,39,34,-5],[-262,44,39,-7],[-210,52,47,-11],[-161,60,55,-14],[-126,62,56,-13],[-93,58,54,-8],[-60,54,51,-3],[-32,53,52,1],[-12,55,54,1],[0,56,54,1]],44,16,12,void 0,{at:`top`,span:112})}var r6=[],i6=[];function a6(e=!1){let t=e?i6:r6;if(t.length)return t;let n=(n,r,i=1)=>{let a=new _3(e,i);r(a),t[f2(n)]=a.geometry()};n(`pelvis`,E3),n(`chest`,T3),n(`head`,w3);for(let e of[1,-1]){let t=e===1?`L_`:`R_`;n(t+`arm`,e6,e),n(t+`forearm`,v3,e),n(t+`thigh`,t6,e),n(t+`shin`,n6,e),n(t+`foot`,y3,e)}if(t.length!==u2.links.length)throw Error(`视觉模型与刚体数量不一致`);return S3(t),t}function o6(){for(let e of[r6,i6])e.forEach(e=>e.dispose()),e.length=0}vy();var s6=[4,6,7,10,8,11,14,15],c6=[[3,14],[5,15],[0,8],[0,11],[7,9],[10,12],[4],[6]],l6=[.005,.005,.008,.008,.004,.004,.006,.006],u6=[0,.25,.5,.75,1],d6=[3,5,7,10,8,11],f6=[.052,.052,.044,.044,.028,.028],p6=class{constructor(){$(this,`shape`,new Float32Array(6)),$(this,`velocity`,new Float64Array(6)),$(this,`relative`,new na),$(this,`centers`,s6.map(()=>new G(0,0,0,0))),$(this,`squeeze`,s6.map(()=>new H)),$(this,`offsets`,s6.map(()=>new H)),$(this,`deep`,s6.map(()=>new H)),$(this,`local`,s6.map(()=>new H)),$(this,`inverse`,new na),$(this,`q`,new H),$(this,`p`,new H),$(this,`tip`,new H),$(this,`direct`,new H),$(this,`root`,new H),$(this,`epoch`,``),$(this,`time`,NaN)}update(e,t){let n=e,r=e.surfaceTime??n.state?.time_s??(n.tick??0)*.02,i=(e.surfaceEpoch??String(n.serial??``))+`/`+Number(t.expanded),a=r-this.time,o=i!==this.epoch||!(a>=0&&a<=.10001)||this.root.distanceToSquared(t.links[0])>.09;if(o||a!==0){if(this.epoch=i,this.time=r,this.root.copy(t.links[0]),!t.expanded)this.shape.fill(0),this.velocity.fill(0);else for(let e=0;e<d6.length;e++){let n=d6[e],r=this.relative.copy(t.rot[n]).conjugate().multiply(t.rot[n+1]),i=Math.min(1,(r.x*r.x+r.y*r.y)/(e>=4?.15:.9)),s=f6[e]*i*i*(3-2*i);if(o){this.shape[e]=s,this.velocity[e]=0;continue}let c=e<2?55:e<4?49:60,l=this.shape[e]-s,u=this.velocity[e]+c*l,d=Math.exp(-c*a);this.shape[e]=s+(l+u*a)*d,this.velocity[e]=(this.velocity[e]-c*u*a)*d}for(let e=0;e<s6.length;e++){let n=s6[e],r=t.a[n],i=t.b[n],s=this.direct.setScalar(0),c=r.w,l=l6[e],u=0,d=0;for(let a of u6){let o=this.q.set(r.x+a*i.x,r.y+a*i.y,r.z+a*i.z);c-o.z>u&&(u=c-o.z,d=a,s.set(0,0,u));for(let r=0;r<16;r++){if(r===n||c6[e].includes(r)||t.a[r].w<=0)continue;let i=this.p.copy(o);t.separate(i,r,c),i.sub(o),i.lengthSq()<=u*u||(u=i.length(),d=a,s.copy(i))}}let f=this.local[e],p=this.offsets[e],m=this.deep[e],h=this.centers[e];if(u>0){let e=this.inverse.copy(t.rot[n]).conjugate(),c=this.tip.set(r.x+d*i.x,r.y+d*i.y,r.z+d*i.z).sub(t.links[n]).applyQuaternion(e);s.applyQuaternion(e).multiplyScalar(l*(1-Math.exp(-.65*u/l))/u),o||p.lengthSq()+m.lengthSq()<1e-12||f.distanceToSquared(c)>.013||m.dot(s)<0?(f.copy(c),p.setScalar(0),m.setScalar(0)):f.lerp(c,1-Math.exp(-a/.012))}let g=e===2||e===3,_=e>=6;o?(p.copy(s),m.copy(s)):(p.lerp(s,-Math.expm1(-a/(_?.009:.012))),m.lerp(s,-Math.expm1(-a/(g?.094:_?.054:.071)))),this.squeeze[e].copy(p).lerp(m,g?.42:_?.31:.36).applyQuaternion(t.rot[n]);let v=this.tip.copy(f).applyQuaternion(t.rot[n]).add(t.links[n]);h.set(v.x,v.y,v.z,c)}}}},m6=`
uniform float edenShape[6];
// 在胶囊局部坐标内重新分配体积。未衰减区域令截面积比例为纵向伸缩率的倒数。
// 形变与其一阶导数在锚点归零，远离该肢体的衣物不随肌腹膨胀。
vec3 edenBelly(vec3 x,int k){
 int i=k==3?0:k==5?1:k==7?2:k==10?3:k==8?4:k==11?5:-1;
 if(i<0)return vec3(0.);
 float gain=edenShape[i];
 if(gain<.00001)return vec3(0.);
 vec4 a=edenA[k],b=edenB[k];
 float t=dot(x-a.xyz,b.xyz)*b.w;
 if(t<=0.||t>=1.||a.w<=0.)return vec3(0.);
 vec3 normal=x-a.xyz-b.xyz*t;
 float keep=1.-smoothstep(1.45,3.2,dot(normal,normal)/(a.w*a.w));
 float angle=6.283185307*t;
 float s=sin(angle),c=cos(angle);
 float delta=gain*s*(1.-c)/6.283185307;
 float slope=gain*(c*(1.-c)+s*s);
 return keep*(b.xyz*delta+normal*(inversesqrt(1.+slope)-1.));
}
uniform vec4 edenPatch[8];
uniform vec3 edenDent[8];
vec3 edenTissue(vec3 x,int k){
 int j=k==4?0:k==6?1:k==7?2:k==10?3:k==8?4:k==11?5:k==14?6:k==15?7:-1;
 if(j<0)return vec3(0.);
 vec3 v=edenDent[j];
 float amt=length(v);
 if(amt<.00001)return vec3(0.);
 vec3 n=v/amt;
 vec4 a=edenPatch[j];
 vec3 p=(x-a.xyz)/a.w;
 float z=dot(p,n);
 vec3 q=p-z*n;
 float w=1.-smoothstep(.04,1.28,dot(q,q));
 return (v*(w*w)+.52*q*amt*w)*(1.-smoothstep(-.74,.02,z));
}
`;vy();var h6=512,g6=1<<20;function _6(e){let t=e.attributes.position,n=e.index.array,r=t.count;if(r>g6)throw Error(`顶点数超过柔性约束上限`);let i=Math.ceil(r/h6),a=new Uint32Array(h6*i*8),o=new Map,s=new Uint32Array(r);for(let e=0;e<r;e++){let n=(Math.round(t.getX(e)*2e4)*65536+Math.round(t.getY(e)*2e4))*65536+Math.round(t.getZ(e)*2e4),r=o.get(n);s[e]=r??e,r===void 0&&o.set(n,e)}o.clear();let c=(e,t,n)=>{let r=8*e+8;for(let e=r-8;e<r;e++){let r=a[e];if(!r){a[e]=n<<20|t;return}if((r&0xfffff)===t)return}let i=r-1;for(let e=r-8;e<r-1;e++)a[e]>a[i]&&(i=e);n<a[i]>>>20&&(a[i]=n<<20|t)};for(let e=0;e<n.length;e++){let r=s[n[e]],i=s[n[e%3==2?e-2:e+1]];if(r===i)continue;let a=t.getX(r)-t.getX(i),o=t.getY(r)-t.getY(i),l=t.getZ(r)-t.getZ(i),u=Math.max(1,Math.round(1e4*Math.sqrt(a*a+o*o+l*l)));u<=600&&(c(r,i,u),c(i,r,u))}for(let e=0;e<r;e++)e!==s[e]&&a.copyWithin(8*e,8*s[e],8*s[e]+8);return a}var v6=`
precision highp usampler2D;
uniform usampler2D edges;
uniform sampler2D points;
uniform int size;
uniform bool polish;
// 边松弛的第二阶段在小腿/足部附近逐渐停止，避免局部高张力把裙片拖过胫骨。
float legClearance(vec3 p,int k){
 vec4 a=edenA[k],b=edenB[k];
 vec3 d=p-a.xyz;
 d-=b.xyz*clamp(dot(d,b.xyz)*b.w,0.,1.);
 return length(d)-a.w;
}
void main(){
 ivec2 loc=ivec2(gl_FragCoord.xy);
 if(loc.x+loc.y*512>=size)discard;
 vec4 surface=texelFetch(points,loc,0);
 vec3 v=surface.xyz;
 float clearance=min(legClearance(v.zxy,8),legClearance(v.zxy,11));
 float free=smoothstep(.022,.105,clearance);
 if(polish&&free==0.){gl_FragColor=surface;return;}
 vec3 sum=vec3(0.);
 float weight=0.;
 for(int i=0;i<2;i++){
   uvec4 nbr=texelFetch(edges,ivec2(2*loc.x+i,loc.y),0);
   for(int j=0;j<4;j++){
     uint code=nbr[j];
     if(code==0u)break;
     int idx=int(code&1048575u);
     float rest=float(code>>20u)*.0001;
     vec3 d=texelFetch(points,ivec2(idx%512,idx/512),0).xyz-v;
     float allowed=mix(rest*2.15+.003,rest*2.08+.0029,free);
     float len=dot(d,d);
     if(len>allowed*allowed){
       float k=1.-allowed*inversesqrt(len);
       sum+=k*k*d;
       weight+=k;
     }
   }
 }
 // Jacobi 型单侧长度上界，不压缩本来合规的边，也不创建新的骨骼约束。
 vec3 delta=sum*(mix(.64,.56,free)/max(.65,weight));
 vec3 move=delta*min(1.,.041*inversesqrt(dot(delta,delta)+1.e-12));
 v+=move;
 float moved=dot(move,move);
 if(moved>.000001&&surface.w>.16){
   // 边长解算沿接触切面松弛，避免把已经贴住腿的衣角重新拉回腿内。
   vec3 best=vec3(0.);
   float depth=0.;
   for(int k=3;k<16;k++){
     if(k==13)continue;
     // 切向松弛时预留袖筒与小腿厚度，防止每轮将衣料拉回手臂或小腿内导致三角面割穿。
     float layer=(k==4||k==6)?mix(.006,.014,free):k>=14?mix(.005,.009,free):(k==8||k==11)?.016:.004;
     vec3 d=edenContact(v.zxy,k,layer);
     float n=dot(d,d);
     if(n>depth){best=d;depth=n;}
   }
   v+=best.yzx*min(.98,sqrt(moved/(depth+.000000001)))*smoothstep(.16,.6,surface.w);
   v.y=max(v.y,.0012);
 }
 gl_FragColor=vec4(polish?mix(surface.xyz,v,free):v,surface.w);
}`;function y6(e,t,n,r){let i=e.geometry.attributes.position.count,a=Math.ceil(i/h6),o=()=>new ga(h6,a,{type:rn,depthBuffer:!1,minFilter:vt,magFilter:vt,generateMipmaps:!1}),s=o(),c=o(),l=new tu(_6(e.geometry),2*h6,a,bn,nn);l.internalFormat=`RGBA32UI`,l.needsUpdate=!0;let u=new bc;for(let[t,n]of Object.entries(e.geometry.attributes))u.setAttribute(t,n);let d=new bf({depthWrite:!1,depthTest:!1,blending:0,vertexShader:`
 #include <common>
 #include <skinning_pars_vertex>
 varying vec4 pos;
 void main(){
   #include <skinbase_vertex>
   #include <begin_vertex>
   #include <skinning_vertex>
   pos=vec4(transformed,sheet);
   vec2 st=vec2(gl_VertexID%512,gl_VertexID/512)+.5;
   gl_PointSize=1.;
   gl_Position=vec4(st*2./vec2(512.,${a}.0)-1.,0.,1.);
 }`,fragmentShader:`varying vec4 pos;void main(){gl_FragColor=pos;}`});d.onBeforeCompile=t;let f=Object.assign(new ud(u,d),{isSkinnedMesh:!0,bindMatrix:e.bindMatrix,bindMatrixInverse:e.bindMatrixInverse,skeleton:e.skeleton});f.frustumCulled=!1;let p=new ts,m=new ts,h=new em;p.add(f);let g=new pf(2,2),_=new bf({uniforms:{polish:{value:!1},edges:{value:l},points:{value:s.texture},size:{value:i},edenA:{value:n.a},edenB:{value:n.b},edenQuat:{value:n.rot}},depthTest:!1,depthWrite:!1,blending:0,vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:r+v6}),v=new Y(g,_);return v.frustumCulled=!1,m.add(v),{run(t){let n=t.getRenderTarget(),r=t.autoClear;try{t.autoClear=!1,f.skeleton=e.skeleton,t.setRenderTarget(s),t.render(p,h);for(let e=0;e<4;e++)_.uniforms.polish.value=e>=2,_.uniforms.points.value=s.texture,t.setRenderTarget(c),t.render(m,h),_.uniforms.points.value=c.texture,t.setRenderTarget(s),t.render(m,h);return s.texture}finally{t.setRenderTarget(n),t.autoClear=r}},dispose(){l.dispose(),s.dispose(),c.dispose(),d.dispose(),u.dispose(),_.dispose(),g.dispose()}}}var b6={version:`eden-active.v3`,units:`m`,bodySha:`dc9a71c357be06a43fd68564a2fdc0e97ed93e726b3c1266b855a947deb9ca7b`,parts:[{name:`pelvis`,geom:`hip_shell`,kind:`capsule`,a:[0,.095,0],b:[0,-.095,0],r:.093},{name:`chest`,geom:`abdomen`,kind:`capsule`,a:[0,0,.14],b:[0,-0,0],r:.1},{name:`head`,geom:`helmet`,kind:`ellipsoid`,center:[0,0,0],half:[.105,.096,.123]},{name:`L_arm`,geom:`L_upper_arm`,kind:`capsule`,a:[0,0,-.284],b:[0,0,0],r:.052},{name:`L_forearm`,geom:`L_lower_arm`,kind:`capsule`,a:[0,0,-.255],b:[0,0,0],r:.044},{name:`R_arm`,geom:`R_upper_arm`,kind:`capsule`,a:[0,0,-.284],b:[0,0,0],r:.052},{name:`R_forearm`,geom:`R_lower_arm`,kind:`capsule`,a:[0,0,-.255],b:[0,0,0],r:.044},{name:`L_thigh`,geom:`L_femur`,kind:`capsule`,a:[0,0,-.407],b:[0,0,0],r:.078},{name:`L_shin`,geom:`L_tibia`,kind:`capsule`,a:[0,0,-.406],b:[0,0,0],r:.057},{name:`L_foot`,geom:`L_sole`,kind:`box`,center:[.046,0,-.043],half:[.134,.064,.038]},{name:`R_thigh`,geom:`R_femur`,kind:`capsule`,a:[0,0,-.407],b:[0,0,0],r:.078},{name:`R_shin`,geom:`R_tibia`,kind:`capsule`,a:[0,0,-.406],b:[0,0,0],r:.057},{name:`R_foot`,geom:`R_sole`,kind:`box`,center:[.046,0,-.043],half:[.134,.064,.038]},{name:`upper_chest`,geom:`ribs`,kind:`capsule`,a:[0,.092,.066],b:[0,-.092,.066],r:.122},{name:`L_palm`,geom:`L_hand`,kind:`capsule`,a:[0,0,-.075],b:[0,0,-.01],r:.048},{name:`R_palm`,geom:`R_hand`,kind:`capsule`,a:[0,0,-.075],b:[0,0,-.01],r:.048}]};vy();var x6=b6.parts,S6=[{name:`upper_chest`,parent:1,offset:[0,0,.14]},{name:`L_palm`,parent:4,offset:[0,0,-.255]},{name:`R_palm`,parent:6,offset:[0,0,-.255]}],C6=[...u2.links.map(e=>e.name),...S6.map(e=>e.name)];if(x6.length!==16||x6.some((e,t)=>e.name!==C6[t]))throw Error(`接触体映射有误`);var w6=S6.map(e=>new H().fromArray(e.offset)),T6=g2().links.map(e=>new H().fromArray(e)),E6=[...T6,...S6.map((e,t)=>T6[e.parent].clone().add(w6[t]))],eb=class{constructor(){$(this,`data`,Array.from({length:48},()=>new G)),$(this,`count`,0),$(this,`q`,new na),$(this,`d`,new H)}update(e){if(this.count=0,Array.isArray(e))for(let t of e){if(this.count>=16)break;if(!Array.isArray(t)||t.length!==11||!t.slice(1).every(Number.isFinite))continue;let e=t;if(Math.min(e[8],e[9],e[10])<=0||Math.max(e[8],e[9],e[10])>2)continue;let n=this.q.set(e[5],e[6],e[7],e[4]);if(n.lengthSq()<1e-12)continue;n.normalize();let r=this.count++*3;this.data[r].set(e[1],e[2],e[3],Math.hypot(e[8],e[9],e[10])),this.data[r+1].set(e[8],e[9],e[10],0),this.data[r+2].set(n.x,n.y,n.z,n.w)}}separate(e,t){for(let n=0;n<3*this.count;n+=3){let r=this.data[n],i=this.data[n+1],a=this.data[n+2],o=this.d.set(e.x-r.x,e.y-r.y,e.z-r.z);if(o.lengthSq()>(r.w+2*t)**2)continue;let s=this.q.set(a.x,a.y,a.z,a.w);o.applyQuaternion(s.conjugate());let c=i.x+t-Math.abs(o.x),l=i.y+t-Math.abs(o.y),u=i.z+t-Math.abs(o.z);Math.min(c,l,u)<=0||(c<l&&c<u?o.set(o.x<0?-c:c,0,0):l<u?o.set(0,o.y<0?-l:l,0):o.set(0,0,o.z<0?-u:u),e.add(o.applyQuaternion(s.conjugate())))}}},tb=class{constructor(){$(this,`props`,new eb),$(this,`links`,E6.map(e=>e.clone())),$(this,`rot`,x6.map(()=>new na)),$(this,`a`,x6.map(()=>new G)),$(this,`b`,x6.map(()=>new G)),$(this,`tmp`,new H),$(this,`local`,new H),$(this,`dir`,new H),$(this,`inv`,new na),$(this,`expanded`,!1)}update(e){this.props.update(e.objects);let t=e.flex?.links;this.expanded=!!t;for(let n=0;n<x6.length;n++){let r=this.links[n],i=this.rot[n],a=n<13?e.links[n]:t?.[n-13];if(a)r.fromArray(a),m2(i,a);else{let e=S6[n-13].parent;i.copy(this.rot[e]),r.copy(w6[n-13]).applyQuaternion(i).add(this.links[e])}let o=x6[n],s=this.a[n],c=this.b[n],l=this.tmp;if(o.kind===`capsule`){l.fromArray(o.a).applyQuaternion(i).add(r),s.set(l.x,l.y,l.z,o.r),l.fromArray(o.b).applyQuaternion(i).add(r);let e=l.x-s.x,t=l.y-s.y,n=l.z-s.z;c.set(e,t,n,1/(e*e+t*t+n*n))}else{l.fromArray(o.center).applyQuaternion(i).add(r),s.set(l.x,l.y,l.z,o.kind===`box`?-1:0);let e=o.half;c.set(e[0],e[1],e[2],0)}}}separate(e,t,n){let r=this.a[t],i=this.b[t],a=this.rot[t],o=this.local.set(e.x-r.x,e.y-r.y,e.z-r.z);if(r.w>0){let t=Math.min(1,Math.max(0,(o.x*i.x+o.y*i.y+o.z*i.z)*i.w));o.x-=i.x*t,o.y-=i.y*t,o.z-=i.z*t;let s=o.lengthSq(),c=r.w+n;if(s>=c*c)return;s<1e-14?e.addScaledVector(this.dir.set(1,0,0).applyQuaternion(a),c):e.addScaledVector(o,c/Math.sqrt(s)-1)}else{if(o.lengthSq()>(.2+n)**2)return;o.applyQuaternion(this.inv.copy(a).conjugate());let t=i.x+n,s=i.y+n,c=i.z+n,l=this.dir;if(r.w===0){let e=(o.x/t)**2+(o.y/s)**2+(o.z/c)**2;if(e>=1)return;e<1e-14?l.set(t,0,0):l.copy(o).multiplyScalar(1/Math.sqrt(e)-1)}else{let e=t-Math.abs(o.x),n=s-Math.abs(o.y),r=c-Math.abs(o.z);if(Math.min(e,n,r)<=0)return;e<=n&&e<=r?l.set(o.x<0?-e:e,0,0):n<=r?l.set(0,o.y<0?-n:n,0):l.set(0,0,o.z<0?-r:r)}e.add(l.applyQuaternion(a))}}};vy();var nb=H,rb=ta.smoothstep,ib=Array.from({length:16},(e,t)=>t),ab=ib.filter(e=>e>=3&&e!==13),ob={hem:{omega:21,damping:.73,limit:.088},hair:{omega:24,damping:.76,limit:.064},tail:{omega:16,damping:.77,limit:.115},wing:{omega:32,damping:.85,limit:.042},sleeve:{omega:31,damping:.85,limit:.029}},sb=2*Math.PI,cb=class{constructor(e,t,n,r,i){$(this,`rest`,void 0),$(this,`hooks`,void 0),$(this,`material`,void 0),$(this,`movable`,void 0),$(this,`contacts`,void 0),$(this,`target`,new nb),$(this,`from`,new nb),$(this,`anchor`,new nb),$(this,`p`,new nb),$(this,`v`,new nb),$(this,`old`,new nb),$(this,`delta`,new nb),this.material=e,this.rest=t,this.movable=r,this.contacts=i,this.hooks=n.map(([e,n])=>({i:e,w:n,relative:t.clone().sub(E6[e])}))}},lb=class{add(e,t,n,r,i=ab){let a=this.nodes.length;return this.nodes.push(new cb(e,t,n,r,i)),this.zones[e].push(a),a}join(e,t,n){let r=this.nodes[e],i=this.nodes[t];this.seams.push({a:r,b:i,strength:n,rest:r.rest.distanceTo(i.rest)})}constructor(){$(this,`nodes`,[]),$(this,`seams`,[]),$(this,`field`,void 0),$(this,`lastTime`,void 0),$(this,`epoch`,``),$(this,`root`,new nb),$(this,`q`,new na),$(this,`tmp`,new nb),$(this,`vel`,new nb),$(this,`span`,new nb),$(this,`zones`,{hem:[],tail:[],hair:[],wing:[],sleeve:[]}),[[.904,.133,.158,.158,0],[.679,.156,.205,.214,.55],[.378,.181,.247,.263,.86],[.055,.208,.36,.35,1]].forEach(([e,t,n,r,i],a)=>{for(let o=0;o<10;o++){let s=o*sb/10,c=Math.cos(s),l=Math.sin(s),u=rb(l,-.8,.8),d=u*i,f=(1-u)*i,p=1-rb(e,.34,.55),m=this.add(`hem`,new nb(c*(c>0?t:n),l*r,e),[[0,1-i],[7,d*(1-p)],[10,f*(1-p)],[8,d*p],[11,f*p]],i);a&&this.join(m-10,m,.62),a>1&&this.join(m-20,m,.12)}for(let e=0;e<10;e++){let t=a*10+e,n=a*10+(e+1)%10;this.join(t,n,.43),a&&(this.join(t-10,n,.18),this.join(n-10,t,.18))}});for(let e of[-1,0,1]){let t=this.add(`hair`,new nb(-.097,e*.084,1.494),[[2,1]],0);this.add(`hair`,new nb(-.182,e*.134,1.281),[[2,.28],[13,.72]],.54),this.add(`hair`,new nb(-.232,e*.14,1.067),[[13,.64],[1,.36]],1),this.join(t,t+1,.47),this.join(t+1,t+2,.56),this.join(t,t+2,.12),e>=0&&(this.join(t-3+1,t+1,.23),this.join(t-3+2,t+2,.14))}for(let e of[-1,1]){let t=this.add(`wing`,new nb(-.163,e*.112,1.196),[[13,1]],0);this.add(`wing`,new nb(-.228,e*.321,1.107),[[13,.68],[1,.32]],.63),this.add(`wing`,new nb(-.271,e*.45,.938),[[13,.65],[1,.35]],1),this.join(t,t+1,.75),this.join(t+1,t+2,.73),this.join(t,t+2,.43);let n=e>0?3:5,r=ib.filter(t=>t!==n&&t!==n+1&&t!==(e>0?14:15)&&t!==13),i=this.add(`sleeve`,new nb(-.005,e*.205,1.193),[[n,1]],0,r);this.add(`sleeve`,new nb(-.036,e*.226,1.058),[[n,.8],[n+1,.2]],.9,r),this.add(`sleeve`,new nb(-.043,e*.25,.942),[[n,.12],[n+1,.88]],1,r),this.join(i,i+1,.65),this.join(i+1,i+2,.53)}[[-.161,.048,.894],[-.215,.209,.73],[-.181,.337,.619],[-.16,.379,.485],[-.171,.335,.364],[-.196,.193,.305]].forEach(([e,t,n],r)=>{let i=Math.min(r/3,1),a=this.add(`tail`,new nb(e,t,n),[[0,1-.62*i],[7,.62*i]],i,ib);r&&this.join(a-1,a,.75),r>=2&&this.join(a-2,a,.34)}),this.field=this.nodes.map(e=>e.delta)}bind(e){let{position:t,_drape:n,skinIndex:r,skinWeight:i}=e.attributes,a=t.count,o=new Uint8Array(a*4),s=new Float32Array(a*4),c=new Float64Array(4),l=new nb,u=(e,t,n,r)=>{if(r<1e-4)return;c.fill(1/0);for(let r of this.zones[e]){let i=this.nodes[r].rest;if((e===`sleeve`||e===`wing`)&&i.y*l.y<0)continue;let a=l.distanceToSquared(i),s=0;for(;s<n&&c[s]<=a;)s++;if(s!==n){for(let e=n-1;e>s;e--)c[e]=c[e-1],o[t+e]=o[t+e-1];c[s]=a,o[t+s]=r}}let i=0;for(let e=0;e<n;e++){let n=1/(.002+c[e]);s[t+e]=n*n,i+=n*n}if(i>0)for(let e=0;e<n;e++)s[t+e]*=r/i};for(let e=0;e<a;e++){let a=t.getZ(e),o=t.getX(e),s=t.getY(e),c=Math.abs(o);if(s>1.51)continue;l.set(a,o,s);let d=r.getX(e),f=d>=3&&d<=6?rb(i.getX(e),.37,.87)*rb(s,.82,.979)*(1-rb(s,1.09,1.21)):0,p=rb(n.getX(e),.19,.87)*(1-rb(s,.789,.944)),m=rb(-a,.082,.188)*rb(s,.865,1.011)*(1-rb(s,1.261,1.486)),h=e*4;if(p>1e-4){let e=rb(-a,.033,.141)*rb(o,.167,.299)*rb(s,.207,.34)*(1-rb(s,.665,.825));e>1e-4?(u(`hem`,h,2,p*(1-e)),u(`tail`,h+2,2,p*e)):u(`hem`,h,4,p)}else if(f>1e-4)u(`sleeve`,h,3,f);else if(m>1e-4){let e=rb(c,.18,.295)*(1-rb(s,1.16,1.265));u(`hair`,h,2,m*(1-e)),u(`wing`,h+2,2,m*e)}}e.setAttribute(`_panel`,new oc(o,4)),e.setAttribute(`_thread`,new oc(s,4))}update(e,t){let n=e,r=typeof e.world_gravity==`number`&&e.world_gravity>=1&&e.world_gravity<=18?e.world_gravity:9.81,i=e.surfaceTime??n.state?.time_s??(n.tick===void 0?0:n.tick*.02),a=(e.surfaceEpoch??String(n.serial??``))+`/`+Number(t.expanded),o=this.lastTime===void 0?0:i-this.lastTime,s=a===this.epoch&&Number.isFinite(o)&&o>=0&&o<=.10001&&this.root.distanceToSquared(t.links[0])<.09&&Math.abs(this.q.dot(t.rot[0]))>.68;if(s&&o===0)return;this.lastTime=i,this.epoch=a,this.root.copy(t.links[0]),this.q.copy(t.rot[0]);for(let e of this.nodes){e.from.copy(e.target);let n=e.target.set(0,0,0);for(let{i:r,w:i,relative:a}of e.hooks)i>0&&n.addScaledVector(this.tmp.copy(a).applyQuaternion(t.rot[r]).add(t.links[r]),i);n.z=Math.max(.005,n.z),s||(e.anchor.copy(n),e.p.copy(n),e.v.setScalar(0),e.delta.setScalar(0))}if(!s)return;let c=Math.max(1,Math.ceil(o*120)),l=o/c;for(let e=1;e<=c;e++){for(let t of this.nodes){let{p:n,v:i,from:a,target:s,anchor:u,old:d}=t;if(d.copy(n),u.lerpVectors(a,s,e/c),!t.movable){n.copy(u);continue}let{omega:f,damping:p}=ob[t.material];this.vel.subVectors(s,a).multiplyScalar(1/o).clampLength(0,8),i.z-=r*l,i.addScaledVector(this.tmp.subVectors(u,n),l*f*f),i.lerp(this.vel,1-Math.exp(-2*f*p*l)),n.addScaledVector(i,l)}for(let e=0;e<2;e++){for(let{a:e,b:t,rest:n,strength:r}of this.seams){let i=e.movable+t.movable;if(i===0)continue;let a=this.span.subVectors(e.p,t.p),o=a.length();if(o<1e-6)continue;let s=(.75*e.anchor.distanceTo(t.anchor)+.25*n-o)*r/(o*i);e.p.addScaledVector(a,s*e.movable),t.p.addScaledVector(a,-s*t.movable)}for(let e of this.nodes)if(e.movable){for(let n of e.contacts)t.separate(e.p,n,.006);t.props.count&&t.props.separate(e.p,.005),e.delta.subVectors(e.p,e.anchor).clampLength(0,e.movable*ob[e.material].limit),e.p.copy(e.anchor).add(e.delta),e.p.z<.005&&(e.p.z=.005)}}for(let e of this.nodes)if(e.movable){if(e.v.subVectors(e.p,e.old).multiplyScalar(1/l).clampLength(0,10),e.p.z<=.0051){let t=Math.exp(-18*l);e.v.x*=t,e.v.y*=t,e.v.z=Math.max(0,e.v.z)}e.delta.subVectors(e.p,e.anchor)}}}};vy();var ub=`
attribute float _drape;
attribute vec4 _panel;
attribute vec4 _thread;
uniform vec3 edenField[67];
uniform vec3 edenLink[16];
uniform vec3 edenRest[16];
uniform vec4 edenProp[48];
uniform int edenPropCount;
`,db=`
uniform vec4 edenQuat[16];
uniform vec4 edenA[16];
uniform vec4 edenB[16];
uniform bool edenFlex;
vec3 edenTurn(vec4 q,vec3 v){
 return v+2.0*cross(q.xyz,cross(q.xyz,v)+q.w*v);
}
int edenParent(int k){
 if(k==0)return -1;
 if(k==1||k==7||k==10)return 0;
 if(k==2||k==3||k==5)return edenFlex?13:1;
 if(k==13)return 1;
 if(k==14)return 4;
 if(k==15)return 6;
 return k-1;
}
// 正值外壳留少量布料厚度。对几何中心附近的点连续正则化，避免零向量。
vec3 edenContact(vec3 p,int k,float gap){
 vec4 a=edenA[k],b=edenB[k];
 vec3 d=p-a.xyz;
 if(a.w>0.){
   d-=b.xyz*clamp(dot(d,b.xyz)*b.w,0.,1.);
   float r=a.w+gap;
   float n2=dot(d,d);
   if(n2>=r*r)return vec3(0.);
   // 中轴附近抑制方向翻转造成的尖刺；位置约束会在第二轮复查。
   return d*max(0.,r*inversesqrt(n2+.000075)-1.);
 }
 if(dot(d,d)>.043)return vec3(0.);
 vec4 q=edenQuat[k];
 vec3 v=edenTurn(vec4(-q.xyz,q.w),d);
 vec3 r=b.xyz+gap;
 if(a.w==0.){
   float rr=dot(v/r,v/r);
   if(rr>=1.)return vec3(0.);
   return d*(inversesqrt(rr+.0002)-1.);
 }
 vec3 ds=r-abs(v);
 if(min(min(ds.x,ds.y),ds.z)<=0.)return vec3(0.);
 // 盒棱和盒角平滑过渡，避免同一片布因微小位置差分裂到不同侧。
 float m=min(ds.x,min(ds.y,ds.z));
 vec3 blend=1.-smoothstep(vec3(m),vec3(m+.018),ds);
 vec3 w=blend*ds*clamp(v/.013,-1.,1.);
 return edenTurn(q,w);
}
`,fb=ub+db+m6+`
// 真实物件的局部盒，沿最近一面退让。位移只影响被挤压的柔性外观。
vec3 edenPropContact(vec3 p,int i,float thick){
 vec4 center=edenProp[i],q=edenProp[i+2];
 vec3 d=p-center.xyz;
 if(dot(d,d)>pow(center.w+thick*2.,2.))return vec3(0.);
 vec3 u=edenTurn(vec4(-q.xyz,q.w),d);
 vec3 depth=edenProp[i+1].xyz+thick-abs(u);
 float m=min(min(depth.x,depth.y),depth.z);
 if(m<=0.)return vec3(0.);
 vec3 weights=1.-smoothstep(vec3(m),vec3(m+.011),depth);
 return edenTurn(q,weights*depth*clamp(u/.012,-1.,1.));
}
// 袖子和靴筒的外沿随本肢的圆截面收紧。这里是点到本体的最短位移，
// 不用欧拉角、不拉根节点，不会用腿的方向来扭手臂。
vec3 edenFit(vec3 p,int k,float margin){
 vec4 a=edenA[k],b=edenB[k];
 vec3 d=p-a.xyz;
 if(a.w>0.){
   d-=b.xyz*clamp(dot(d,b.xyz)*b.w,0.,1.);
   return d*min(0.,(a.w+margin)*inversesqrt(dot(d,d)+1.e-10)-1.);
 }
 vec4 q=edenQuat[k];
 vec3 u=edenTurn(vec4(-q.xyz,q.w),d);
 return edenTurn(q,clamp(u,-b.xyz-margin,b.xyz+margin)-u);
}
// 衣料绕过临近肢体时选取一侧连续的接触面。进入沟槽之前就平滑分流，
// 单独把点从内部沿最短方向推出会把同一三角面的顶点推向两个相反的方向。
float edenRoom(vec3 p,int k){
 vec4 a=edenA[k],b=edenB[k];
 vec3 d=p-a.xyz;
 return length(d-b.xyz*clamp(dot(d,b.xyz)*b.w,0.,1.))-a.w;
}
vec3 edenSheet(vec3 p,int k,vec3 ref,float room){
 vec4 a=edenA[k],b=edenB[k];
 vec3 d=p-a.xyz;
 float t=clamp(dot(d,b.xyz)*b.w,0.,1.);
 vec3 center=a.xyz+t*b.xyz;
 d=p-center;
 float r=a.w+((k==4||k==6)?.051+.013*room:k>=14?.016+.014*room:(k==8||k==11)?.016+.014*room:.016);
 if(dot(d,d)>8.*r*r)return vec3(0.);
 bool leg=k==8||k==11||k==7||k==10;
 vec3 outward;
 if(leg){
   vec2 radial=ref.xy-edenRest[k].xy;
   if((k==8||k==11)&&room>.001){
     // 屈膝时后裁片相邻顶点统一向小腿后侧(-X)投影，避免在小腿左右两侧分叉造成跨越。
     float backPanel=smoothstep(-.015,.055,-ref.x);
     vec2 unified=vec2(-max(.08,-radial.x),radial.y*.18);
     radial=mix(radial,unified,backPanel*room);
   }
   outward=edenTurn(edenQuat[k],vec3(radial,0.));
 }else{
   // 裙片相对手臂优先贴向躯干与腿，避免被拖到袖口外侧。
   vec3 mid=mix(edenLink[0],(edenLink[8]+edenLink[11])*.5,1.-smoothstep(.25,.85,ref.z));
   // 利用同侧膝和足的实际位置判断裙片应该绕过手臂的哪一侧。
   int calf=ref.y>0.?8:11;
   vec3 local=mix(edenLink[calf+1],edenLink[calf],smoothstep(.07,.46,ref.z));
   local=mix(local,edenLink[calf-1],smoothstep(.44,.89,ref.z));
   outward=mix(mid,local,.73*(1.-smoothstep(.70,.96,ref.z)))-center;
   outward-=b.xyz*(dot(outward,b.xyz)*b.w);
 }
 if(outward.z<0.)outward.z*=smoothstep(.0,r*1.3,center.z);
 outward*=inversesqrt(dot(outward,outward)+.000025);
 float s=dot(d,outward);
 float span=length(d-s*outward);
 float side=1.-smoothstep(r*.70,r*1.86,span);
 float depth=smoothstep(-2.48*r,-.88*r,s);
 float profile=r*sqrt(max(.001,1.-.32*span*span/(r*r)));
 return outward*(max(0.,profile-s)*side*depth);
}
vec3 edenClampLength(vec3 d,float amp){
 return d*min(1.,amp*inversesqrt(dot(d,d)+1.e-10));
}
`,pb=`
#ifdef USE_SKINNING
 vec3 ew=transformed.zxy;
 vec3 bindPos=position.zxy;
 int ei=int(skinIndex.x), ej=int(skinIndex.y);
 if(skinWeight.y>.001&&skinWeight.x+skinWeight.y>.90){
   int pivot=edenParent(ei)==ej?ei:(edenParent(ej)==ei?ej:-1);
   if(pivot>0){
     vec4 qa=edenQuat[ei],qb=edenQuat[ej];
     float c=dot(qa,qb);
     vec4 jointQ=normalize(qa*skinWeight.x+qb*(c<0.?-skinWeight.y:skinWeight.y));
     // 扩展头骨在头心下方 108 mm 处旋转。
     vec3 anchor=pivot==2&&edenFlex?vec3(0.,0.,-.108):vec3(0.);
     vec3 radial=bindPos-edenRest[pivot]-anchor;
     vec3 target=edenLink[pivot]+edenTurn(edenQuat[pivot],anchor)+edenTurn(jointQ,radial);
     float volume=(1.-smoothstep(.08,.19,length(radial)))*smoothstep(.03,.25,abs(c))
       *smoothstep(.90,.995,skinWeight.x+skinWeight.y);
     ew=mix(ew,target,volume*mix(.83,.24,_drape));
   }
 }
 // 校准绑定空间的指端和后跟。使用网格固有长度，没有按接触状态把肢体吸到地面。
 float lower=bindPos.z;
 int palm=bindPos.y>0.?14:15;
 int fore=palm==14?4:6;
 if(lower<.807&&lower>.57){
   float hand=0.;
   for(int j=0;j<4;j++){
     int channel=int(skinIndex[j]);
     if(channel==fore||channel==palm)hand+=skinWeight[j];
   }
   float s=smoothstep(.24,.80,hand)*(1.-smoothstep(.70,.79,lower));
   vec3 offset=bindPos-edenRest[palm];
   vec3 pad=vec3((offset.x+.003)*.16,clamp(offset.y,-.022,.022)*.29,
                 -.045*(1.-smoothstep(.681,.751,lower)));
   ew+=edenTurn(edenQuat[palm],pad)*s;
 }
 if(lower<.130){
   int foot=bindPos.y>0.?9:12;
   float w=0.;
   for(int j=0;j<4;j++)if(int(skinIndex[j])==foot)w+=skinWeight[j];
   vec3 rel=bindPos-edenRest[foot];
   float heel=1.-smoothstep(-.014,.09,rel.x);
   vec3 pad=vec3(-.069*heel+.018*smoothstep(.09,.16,rel.x),clamp(rel.y,-.03,.03)*.15,-.001);
   ew+=edenTurn(edenQuat[foot],pad)*smoothstep(.25,.9,w)*(1.-smoothstep(.04,.105,lower));
 }
 float fabric=smoothstep(.10,.82,_drape);
 float back=(1.-smoothstep(-.167,-.088,bindPos.x))*smoothstep(.75,.94,lower);
 float sleeve=(ei>=3&&ei<=6)?smoothstep(.77,.92,lower)*(1.-smoothstep(1.21,1.31,lower)):0.;
 float belt=(ei<2||ei==13)?smoothstep(.762,.912,lower)*(1.-smoothstep(1.065,1.18,lower))
   *max(smoothstep(.06,.12,abs(bindPos.y)),smoothstep(.032,.115,-bindPos.x)):0.;
 float soft=max(max(fabric,back),max(belt,sleeve));
 // 这里增加柔性材料的跟随位移，后面再解析接触。骨骼与动作全程只读。
 int owner=ei;
 if(!edenFlex&&(ei==4||ei==6)&&lower<.76)owner=palm;
 if(!edenFlex&&ei==1&&lower>1.18)owner=13;
 int par=edenParent(owner);
 float pad=mix(-.001,.004,soft);
 float cloak=(1.-smoothstep(-.158,-.118,bindPos.x))*smoothstep(.85,1.,lower);
 float sheet=max(fabric,max(cloak,belt));
 vec3 motion=vec3(0.);
 for(int j=0;j<4;j++)motion+=edenField[int(_panel[j])]*_thread[j]*.74;
 ew+=motion;
 if(edenFlex&&fabric<.99){
   vec3 tissue=vec3(0.);
   for(int j=0;j<4;j++)tissue+=skinWeight[j]*(edenTissue(ew,int(skinIndex[j]))+edenBelly(ew,int(skinIndex[j])));
   ew+=tissue*(1.-fabric);
 }
 float limbMass=0.;
 bool left=bindPos.y>0.;
 int arm=left?3:5,shin=left?8:11;
 bool cuff=lower>.56&&lower<1.175;
 if(cuff||lower<.54){
   for(int j=0;j<4;j++){
     int k=int(skinIndex[j]);
     if(cuff?(k==arm||k==arm+1||k==palm):(k==shin||k==shin+1||k==shin-1))
       limbMass+=skinWeight[j];
   }
   float tie=smoothstep(.27,.60,limbMass)*(1.-smoothstep(.21,.72,_drape));
   tie*=cuff?(1.-smoothstep(1.066,1.175,lower)):(1.-smoothstep(.481,.54,lower));
   if(tie>.0001){
     int group=cuff?arm:shin-1;
     vec3 best=edenFit(ew,group,cuff?.008:.003);
     vec3 mid=edenFit(ew,group+1,cuff?.003:.000);
     vec3 end=edenFit(ew,cuff?palm:group+2,.001);
     if(dot(mid,mid)<dot(best,best))best=mid;
     if(dot(end,end)<dot(best,best))best=end;
     ew+=tie*edenClampLength(best,.103);
   }
 }
 float lFold=1.-smoothstep(.43,.87,abs(dot(edenQuat[8],edenQuat[7])));
 float rFold=1.-smoothstep(.43,.87,abs(dot(edenQuat[11],edenQuat[10])));
 float shinFold=left?lFold:rFold;
 if(fabric>.01){
   // 后裙跨过膝窝。腿折起时，膝后的裙片与小腿保持同侧，向腿后侧一致退让。
   float rear=smoothstep(-.018,.059,-bindPos.x)
     *smoothstep(mix(.13,.04,shinFold),mix(.35,.16,shinFold),lower)
     *(1.-smoothstep(.819,.927,lower))
     *mix(smoothstep(.001,.032,abs(bindPos.y)),1.,.65*shinFold);
   if(rear>.0){
     vec4 q=edenQuat[shin];
     vec3 v=edenTurn(vec4(-q.xyz,q.w),ew-edenLink[shin]);
     float fold=shinFold;
     float axial=smoothstep(-.503,-.39,v.z)*(1.-smoothstep(.025,.125,v.z));
     float side=1.-smoothstep(.054,.138,abs(v.y));
     float crossfade=1.-smoothstep(.05,.168,v.x);
     float retreat=max(0.,v.x+.088)*fold*axial*side*crossfade;
     float spread=mix(1.,.18,fold);
     vec3 slide=vec3(-1.,clamp(v.y*6.5,-.52,.52)*spread,.085)*min(.145,retreat);
     // 跨越膝后的裁片必须留在大腿这一侧，避免绕到胫骨前方；深屈膝时覆盖至小腿下端与膝窝以上。
     float close=1.-smoothstep(.075,.165,abs(v.y));
     float keep=smoothstep(mix(-.415,-.485,fold),mix(-.31,-.38,fold),v.z)*(1.-smoothstep(.015,.105,v.z));
     float offset=max(0.,v.x+.112)*fold*close*keep*(1.-smoothstep(.104,.175,v.x));
     slide.x=min(slide.x,-min(.205,offset));
     ew+=edenTurn(q,slide)*(fabric*rear);
   }
   // 靴尖与前裙的相邻裁片保持前后关系，避免鞋尖从裙片两侧来回穿越。
   // 只在折腿时预留靴尖包络。双腿较直时恢复静态间隙，避免站立后下摆鼓起。
   float bend=1.-smoothstep(.74,.982,abs(dot(edenQuat[shin],edenQuat[shin-1])));
   float hanging=smoothstep(.050,.138,bindPos.x)*(1.-smoothstep(.127,.268,lower));
   float folded=smoothstep(.019,.100,bindPos.x)*(1.-smoothstep(.175,.31,lower));
   float front=mix(hanging,folded,bend);
   if(front>.0){
     vec4 q=edenQuat[shin+1];
     vec3 toe=edenTurn(vec4(-q.xyz,q.w),ew-edenLink[shin+1]);
     float along=smoothstep(-.075,.052,toe.x);
     float width=1.-smoothstep(.072,.15,abs(toe.y));
     float height=1.-smoothstep(.044,.146,abs(toe.z+.044));
     float hangingReach=max(0.,.205-toe.x)*smoothstep(-.061,.11,toe.x)
       *(1.-smoothstep(.050,.139,abs(toe.y)))*(1.-smoothstep(.015,.116,abs(toe.z+.044)));
     float reach=front*mix(hangingReach,max(0.,.217-toe.x)*along*height*width,bend);
     ew+=edenTurn(q,vec3(reach,clamp(toe.y*5.,-.5,.5)*reach,.0))*fabric;
   }
   vec3 leg=edenSheet(ew,shin,bindPos,shinFold);
   ew+=fabric*edenClampLength(leg*(1.-smoothstep(.30,.45,lower)),.078+.014*shinFold);
 }
 float room=0.;
 float shinSpace=1.;
 if(sheet>.01){
   // 腿和前臂夹住衣片时不强行增厚袖口，防止由手臂侧向小腿转移穿插。
   float shinGap=min(edenRoom(ew,8),edenRoom(ew,11));
   // 下摆和靴周不套用额外的手臂外壳。先用原来的袖口包络确定接触后余量。
   vec3 base=edenSheet(ew,4,bindPos,0.)+edenSheet(ew,14,bindPos,0.)
            +edenSheet(ew,6,bindPos,0.)+edenSheet(ew,15,bindPos,0.);
   vec3 move=sheet*edenClampLength(base,.121);
   float restGap=min(edenRoom(ew+move,8),edenRoom(ew+move,11));
   float minGap=min(shinGap,restGap);
   shinSpace=smoothstep(.014,.058,minGap);
   room=smoothstep(.025,.094,minGap)*smoothstep(.49,.62,lower);
   // 伸直时不采用额外的厚壳，减轻静止衣料的拉伸。
   room*=1.-smoothstep(.92,.997,abs(dot(edenQuat[shin],edenQuat[shin-1])));
   if(room>.00001){
     vec3 la=edenSheet(ew,4,bindPos,room)+edenSheet(ew,14,bindPos,room);
     vec3 ra=edenSheet(ew,6,bindPos,room)+edenSheet(ew,15,bindPos,room);
     move=sheet*edenClampLength(la+ra,.121+.026*room);
   }
   // 无论是否增厚袖口，均沿小腿切平面释放指向小腿的多余位移，避免袖口将裙边顶入膝窝或小腿。
   for(int k=8;k<=11;k+=3){
     vec4 a=edenA[k],d=edenB[k];
     vec3 n=ew-a.xyz;
     n-=d.xyz*clamp(dot(n,d.xyz)*d.w,0.,1.);
     float dist=length(n);
     n/=max(.001,dist);
     float hit=max(0.,-dot(n,move)-max(.0,dist-a.w-.018));
     move+=n*(hit*smoothstep(.015,.045,dist));
   }
   ew+=move;
 }
 // 袖口弯折时按自身前臂收拢，防止外缘被大腿夹到衣摆另一面。
 float cuffWeight=0.;
 for(int j=0;j<4;j++)if(int(skinIndex[j])==fore)cuffWeight+=skinWeight[j];
 float fit=smoothstep(.24,.73,cuffWeight)*smoothstep(.67,.763,lower)*(1.-smoothstep(.99,1.085,lower));
 if(fit>.001)ew+=fit*edenClampLength(edenFit(ew,fore,.003),.076);
 float ceiling=.0012;
 float above=ew.z-ceiling;
 float ground=.5*(sqrt(above*above+.000005)-above);
 vec2 away=ew.xy-edenLink[0].xy;
 ew.xy+=away*(soft*min(.116,ground*.45)/sqrt(.016+dot(away,away)));
 ew.z+=ground;
 for(int iter=0;iter<2;iter++){
   vec3 push=vec3(0.);
   float depth=0.;
   for(int k=0;k<16;k++){
   bool cloth=sheet>.25;
   bool limb=k>=3&&k!=13;
   bool neighbor=(k==owner||k==par||edenParent(k)==owner||(skinWeight.y>.18&&k==ej));
   if((cloth&&limb)||(!cloth&&!neighbor)){
     float shinShell=k==8?.010+.006*lFold:.010+.006*rFold;
     float shell=cloth?((k==4||k==6)?mix(.015,.037,shinSpace)+.007*room:(k==3||k==5)?.016:k>=14?.015+.007*room:(k==8||k==11)?shinShell:(k==9||k==12)?.013:.008):0.;
     vec3 delta=edenContact(ew,k,pad+shell);
     if(delta.z<0.&&ew.z+delta.z<ceiling){
       // 衣摆夹在地面和实体之间时先沿地面疏散，避免反复拉回实体内。
       float rem=(ceiling-ew.z-delta.z);
       delta.xy+=delta.xy*min(2.5,rem*inversesqrt(dot(delta.xy,delta.xy)+.000004));
       delta.z=ceiling-ew.z;
     }
     float n2=dot(delta,delta);
     if(n2>depth){depth=n2;push=delta;}
   }
 }
   if(edenPropCount>0){
     for(int i=0;i<edenPropCount;i++){
       vec3 diff=edenPropContact(ew,3*i,.002*soft);
       if(dot(diff,diff)>depth){push=diff;depth=dot(diff,diff);}
     }
   }
   // 只对夹层重新查一次接触，限制跨关节牵拉。
   if(depth<.00000001)break;
   ew+=edenClampLength(push,iter==0?mix(.015,.083,soft):.041*soft);
   if(soft<.10)break;
 }
 ew.z=max(ew.z,ceiling);
 transformed=ew.yzx;
#endif`;function mb(e){if(!e.geometry.hasAttribute(`_drape`))throw Error(`外观缺少衣料分区`);let t=new tb,n={value:!1},r={value:0},i=new lb,a=new p6;if(i.field.length!==67)throw Error(`衣料节点与 GPU 容量不符`);i.bind(e.geometry);let o=e.material,s=new Cf({depthPacking:di,side:2});e.customDepthMaterial=s;let c=e=>{Object.assign(e.uniforms,{edenShape:{value:a.shape},edenPatch:{value:a.centers},edenDent:{value:a.squeeze},edenProp:{value:t.props.data},edenPropCount:r,edenField:{value:i.field},edenLink:{value:t.links},edenRest:{value:E6},edenQuat:{value:t.rot},edenA:{value:t.a},edenB:{value:t.b},edenFlex:n}),e.vertexShader=fb+`
`+e.vertexShader.replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
`+pb)},l,u={value:!1},d={value:null},f=!0;for(let e of[o,s])e.onBeforeCompile=(e,t)=>{c(e,t),e.uniforms.edenFiltered=d,e.uniforms.edenRelax=u,e.vertexShader=`uniform sampler2D edenFiltered;uniform bool edenRelax;
`+e.vertexShader.replace(`#include <skinning_vertex>
`+pb,`if(edenRelax){transformed=texelFetch(edenFiltered,ivec2(gl_VertexID%512,gl_VertexID/512),0).xyz;}else{
#include <skinning_vertex>
`+pb+`
}`)},e.customProgramCacheKey=()=>`eden-contact-6-muscle`,e.needsUpdate=!0;return{update(e){t.update(e),r.value=t.props.count,n.value=t.expanded,i.update(e,t),a.update(e,t),f=!0},prepare(n){f&&(f=!1,!e.geometry.index||!n.extensions.has(`EXT_color_buffer_float`)||e.geometry.attributes.position.count>1<<20||(l??=y6(e,c,t,db),d.value=l.run(n),u.value=!0))},dispose(){l?.dispose(),s.dispose()}}}function hb(e,t,n){let{position:r}=e.attributes,i=e.index?.array;if(!i)return;let a=r.count,o=new Uint32Array(a),s=new Map;for(let e=0;e<a;e++){let t=(Math.round(r.getX(e)*2e4)*65536+Math.round(r.getY(e)*2e4))*65536+Math.round(r.getZ(e)*2e4),n=s.get(t);n===void 0&&(n=s.size,s.set(t,n)),o[e]=n}let c=s.size;s.clear();let l=new Float32Array(16*c),u=new Uint32Array(c);for(let e=0;e<a;e++){let r=o[e];u[r]++;for(let i=e*4;i<e*4+4;i++)l[16*r+t[i]]+=n[i]}for(let e=0;e<c;e++)if(u[e]>1)for(let t=0;t<16;t++)l[e*16+t]/=u[e];let d=new Float32Array(i.length);for(let e=0;e<i.length;e++){let t=i[e],n=i[e%3==2?e-2:e+1],a=r.getX(t)-r.getX(n),o=r.getY(t)-r.getY(n),s=r.getZ(t)-r.getZ(n),c=.007+3.5*Math.sqrt(a*a+o*o+s*s);d[e]=c*c}for(let e=0;e<6;e++)for(let t=0;t<i.length;t++){let n=e%2?t:i.length-1-t,r=16*o[i[n]],a=16*o[i[n%3==2?n-2:n+1]];if(r===a)continue;let s=0;for(let e=0;e<16;e++){let t=l[r+e]-l[a+e];s+=t*t}if(s<=d[n])continue;let c=.42*(1-Math.sqrt(d[n]/s));for(let e=0;e<16;e++){let t=(l[r+e]-l[a+e])*c;l[r+e]-=t,l[a+e]+=t}}let f=[0,0,0,0];for(let e=0;e<a;e++){let r=16*o[e];f.fill(-1);for(let e=0;e<16;e++){let t=l[r+e];if(t<=0)continue;let n=0;for(;n<4&&f[n]>=0&&l[r+f[n]]>=t;)n++;if(!(n>=4)){for(let e=3;e>n;e--)f[e]=f[e-1];f[n]=e}}let i=0;for(let e=0;e<4;e++)f[e]>=0&&(i+=l[r+f[e]]);if(i<=0)throw Error(`蒙皮权重丢失`);for(let a=0;a<4;a++)t[4*e+a]=Math.max(0,f[a]),n[4*e+a]=f[a]<0?0:l[r+f[a]]/i}}vy();var gb=S6.map((e,t)=>({name:e.name,at:E6[13+t].toArray()})),_b=ta.smoothstep,vb=new na(.5,.5,.5,.5);function yb(e){let{position:t,skinIndex:n,skinWeight:r,_drape:i}=e.geometry.attributes,a=n.array.slice(),o=r.array.slice(),s=i.array.slice(),c=new Float64Array(16),l=[0,0,0,0];for(let e=0;e<t.count;e++){let n=t.getY(e);if(n<.57||n>1.5)continue;let r=e*4;c.fill(0);for(let e=0;e<4;e++)c[a[r+e]]+=o[r+e];if(n>1.095&&c[1]>0)c[13]=c[1]*_b(n,1.095,1.265),c[1]-=c[13];else if(n<.83&&(c[4]>0||c[6]>0)){let r=t.getX(e)>0,i=r?4:6,a=r?14:15,o=c[i];if(o<=0)continue;let l=_b(o,.34,.76)*(1-_b(n,.776,.83));for(let e=0;e<13;e++)c[e]*=1-l;c[i]+=l,s[e]*=1-l,c[a]=c[i]*(1-_b(n,.723,.793)),c[i]-=c[a]}else continue;l.fill(-1);for(let e=0;e<16;e++){if(c[e]<=0)continue;let t=0;for(;t<4&&l[t]>=0&&c[l[t]]>=c[e];)t++;if(t!==4){for(let e=3;e>t;e--)l[e]=l[e-1];l[t]=e}}let i=0;for(let e of l)e>=0&&(i+=c[e]);for(let e=0;e<4;e++)a[r+e]=Math.max(0,l[e]),o[r+e]=l[e]<0?0:c[l[e]]/i}hb(e.geometry,a,o);let u=[n,r,i],d=u.map(e=>e.array.slice()),f=[a,o,s];return e=>{let t=e?f:d;u.forEach((e,n)=>{e.array.set(t[n]),e.needsUpdate=!0})}}function bb(e,t){let n=e.skeleton,r=yb(e),i=gb.map(e=>{let t=new eu;return t.name=e.name,t}),a=gb.map(({at:[e,t,n]})=>new K().makeTranslation(-t,-n,-e)),o=new iu([...n.bones,...i],[...n.boneInverses,...a]),s=new na;function c(a){e.skeleton===o!==a&&(e.skeleton=a?o:n,a?t.add(...i):t.remove(...i),r(a))}return{apply(e){if(c(!!e),e){t.getWorldQuaternion(s).invert();for(let n=0;n<i.length;n++){let r=i[n],a=e[n];t.worldToLocal(r.position.fromArray(a)),m2(r.quaternion,a).multiply(vb).premultiply(s).normalize(),r.updateMatrixWorld(!0)}}},dispose(){c(!1),o.dispose()}}}function xb(e,t){let n;return{apply(r){let i=r.flex,a=i?.version===`eden-flex.v2`?i.links:void 0;if(!Array.isArray(a)||a.length!==3||!a.every(e=>Array.isArray(e)&&e.length===7&&e.every(Number.isFinite)&&Math.hypot(e[3],e[4],e[5],e[6])>1e-6))n?.apply();else{if(!n){if(e.skeleton.bones.length!==13||e.skeleton.bones.some((e,t)=>e.name!==u2.links[t].name))throw Error(`白龙娘骨架顺序不匹配`);n=bb(e,t)}n.apply(a)}},dispose(){n?.dispose()}}}vy();function Sb(e,t={}){let n=t.reference??g2();p2(n),e.updateMatrixWorld(!0);let r=new Set,i=u2.links.map(({name:i},a)=>{let o=t.names?.[i]??i,s=e.getObjectsByProperty(`name`,o),c=s[0];if(s.length!==1||!c.parent||r.has(c))throw Error(`骨骼缺失或重名 `+i+` → `+o);r.add(c);let l=m2(new na,n.links[a]).invert().multiply(c.getWorldQuaternion(new na)),u=0;for(let e=c.parent;e;e=e.parent)u++;return{obj:c,i:a,bind:l,depth:u}}).sort((e,t)=>e.depth-t.depth),a=new na,o=new na,s=new H;return{root:e,apply(n){p2(n);for(let{obj:e,i:r,bind:c}of i){let i=n.links[r],l=e.parent;l.getWorldQuaternion(a).invert(),e.quaternion.copy(a).multiply(m2(o,i)).multiply(c).normalize(),(r===0||t.matchPositions!==!1)&&e.position.copy(l.worldToLocal(s.fromArray(i))),e.updateMatrix()}e.updateMatrixWorld(!0)},dispose(){e.removeFromParent();let t=new Set;e.traverse(e=>{if(e instanceof El&&t.add(e.skeleton),e instanceof Y){t.add(e.geometry);for(let n of[e.material].flat()){t.add(n);for(let e of Object.values(n))e instanceof ma&&t.add(e)}}}),t.forEach(e=>e.dispose())}}}vy();async function Cb(e){let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`)),n=await new Response(t).arrayBuffer(),r=4+new DataView(n).getUint32(0,!0);if(r>4096||r%4)throw Error(`外观包头不正确`);let i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r-4))),{n:a,count:o,jpg:s,lo:c,step:l}=i;if(i.format!==`EDWD1`||i.rig!==u2.version||!Number.isSafeInteger(a)||a<1||a>4e5||!Number.isSafeInteger(o)||o<3||o%3||!Number.isSafeInteger(s)||s<=0||r+a*24+o*3+s!==n.byteLength)throw Error(`白龙娘资源版本或大小错误`);let u=new Uint16Array(n,r,a*10),d=new Uint8Array(n,r+20*a,a*4),f=new bc;function p(e,t,n){let r=new Float32Array(a*n);for(let i=0;i<a;i++)for(let o=0;o<n;o++){let s=u[(t+o)*a+i];r[i*n+o]=e===`position`?c[o]+l[o]*s:s/65535}f.setAttribute(e,new oc(r,n))}p(`position`,0,3),p(`uv`,3,2),p(`skinWeight`,5,4),p(`_drape`,9,1),f.setAttribute(`skinIndex`,new oc(d,4));let m=new Uint32Array(o),h=new Uint8Array(n,r+a*24,o*3);for(let e=0,t=0;e<o;e++){if((t+=(h[e]|h[o+e]<<8|h[2*o+e]<<16)<<8>>8)<0||t>=a)throw Error(`外观索引错误`);m[e]=t}f.setIndex(new oc(m,1));let g=URL.createObjectURL(new Blob([n.slice(-s)],{type:`image/jpeg`})),_;try{_=await new _p().loadAsync(g)}finally{URL.revokeObjectURL(g)}_.flipY=!1,_.colorSpace=fi;let v=new X({map:_,roughness:.9,metalness:0,side:2}),y=new El(f,v);y.name=`WhiteDragon`,y.castShadow=y.receiveShadow=!0,y.normalizeSkinWeights();let b=new bo;b.userData.asset=i.asset;let x=u2.links.map(e=>{let t=new eu,[n,r,i]=e.position;return t.position.set(r,i,n),t.name=e.name,t});for(let[e,t]of u2.links.entries())(t.parent?x[u2.links.findIndex(e=>e.name===t.parent)]:b).add(x[e]);return b.add(y),b.updateMatrixWorld(!0),y.bind(new iu(x)),b.quaternion.set(.5,.5,.5,.5),Sb(b)}vy();var wb=`./dragon-826f53a2e5ea.bin`;function Tb(e=!1,t=!1){let n=new bo,r=new AbortController;n.name=`EDEN · White Dragon`,n.userData.pending=!0;let i,a,o=g2(),s,c=!1,l=!1,u=()=>{s&&(s.root.visible=!l)},d=e=>{o=e,s?.apply(e),a?.apply(e),i?.update(e)},f=()=>{a?.dispose(),i?.dispose(),s?.dispose(),a=void 0,i=void 0,s=void 0},p=async e=>{let t=await fetch(e,{signal:r.signal});if(!t.ok)throw Error(`白龙娘 GLB `+t.status);return Cb(await t.arrayBuffer())};return(async()=>{let r;try{r=await p(t?`/eden-dragon-hd.glb?rev=1`:wb)}catch(e){if(!t||c)throw e;console.warn(`本机精细版不可用，改用轻量版`,e),t=!1,r=await p(wb)}n.userData.meshDetail=t?`hd`:`standard`,c?r.dispose():(s=r,r.root.traverse(n=>{if(n instanceof El){n.frustumCulled=!1,n.castShadow=!e;let o=n.material;o.flatShading=!1,n.geometry.hasAttribute(`normal`)||n.geometry.computeVertexNormals(),t&&o.map&&(o.map.anisotropy=4),i=mb(n),a=xb(n,r.root),o.emissiveMap=o.map,o.emissive.setScalar(.26),o.color.setScalar(.78),o.needsUpdate=!0}}),n.add(r.root),d(o),u(),n.userData.pending=!1,n.userData.notify?.(!0))})().catch(e=>{c||(f(),n.userData.failed=!0,n.userData.notify?.(!1),console.error(`白龙娘外观载入失败`,e))}),{root:n,apply:d,prepare(e){l||i?.prepare(e)},headVisible(e){l=!e,u()},dispose(){c=!0,r.abort(),f(),n.removeFromParent()}}}var Eb=(e,t)=>e===`gpt`?Tb(t):void 0;vy();var e8=new H(0,0,1),t8=[0xffffff];function n8(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,1,32,32,31);return n.addColorStop(0,`rgba(0,0,0,.95)`),n.addColorStop(.5,`rgba(0,0,0,.48)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new fd(e)}var r8,i8=new pf(1,1),a8=new gd(2,2,2),o8=class e{get appearance(){return this.skin?.root.userData.pending?this.skin.root.userData.failed?`failed`:`pending`:this.style}prepare(e){this.root.visible&&this.skin?.prepare?.(e)}get meshDetail(){return this.skin?.root.userData.meshDetail}setSkin(e){this.skin?.dispose(),this.skin=e;let t=e=>{this.parts.forEach(t=>t.visible=e),e&&this.data&&this.sleeves.forEach(e=>e.update())};t(!e||!!e.root.userData.pending),e?.root.userData.pending&&(e.root.userData.notify=n=>{this.skin===e&&t(!n)}),e?(this.root.add(e.root),this.data&&e.apply(this.data)):this.data&&this.sleeves.forEach(e=>e.update())}setStyle(t,n=!1){this.hd===n&&this.style===t&&(t===`matte`&&!this.skin||t!==`matte`&&this.skin)||(this.style=t,this.hd=n,e.createSkin&&t===`matte`?this.setSkin(e.createSkin(this.id)):this.setSkin(Eb(t,this.lite,this.hd)))}headVisible(e){this.parts[f2(`head`)].visible=e&&(!this.skin||!!this.skin.root.userData.pending),this.skin?.headVisible?.(e)}framing(e){this.bounds.makeEmpty();for(let e of this.parts)e.geometry.boundingBox||e.geometry.computeBoundingBox(),e.updateMatrix(),this.bounds.union(this.segment.copy(e.geometry.boundingBox).applyMatrix4(e.matrix));return this.bounds.getCenter(e).add(this.root.position),e.z=Math.max(.23,e.z),e}setDetail(e){this.lite=e;let t=a6(e);this.parts[f2(`head`)].geometry!==t[f2(`head`)]&&(this.sleeves.forEach(e=>e.dispose()),this.parts.forEach((e,n)=>e.geometry=t[n]),this.sleeves=C3(this.parts),this.data&&this.sleeves.forEach(e=>e.update())),this.style!==`matte`&&this.setSkin(Eb(this.style,e,this.hd))}constructor(t,n=!1){$(this,`id`,void 0),$(this,`root`,new bo),$(this,`parts`,[]),$(this,`mat`,void 0),$(this,`ao`,[]),$(this,`props`,[]),$(this,`data`,void 0),$(this,`force`,new ah(new H(0,0,1),new H,.1,0xf58528)),$(this,`terrain`,new X({color:7835810,roughness:.71})),$(this,`cube`,new X({color:0xe69864,roughness:.63})),$(this,`skin`,void 0),$(this,`style`,`matte`),$(this,`lite`,!1),$(this,`hd`,!1),$(this,`bounds`,new gs),$(this,`segment`,new gs),$(this,`sleeves`,void 0),this.id=t,this.lite=n;let r=a6(n);this.mat=new X({color:t8[t%t8.length],vertexColors:!0,roughness:.62,metalness:.025});for(let[e,n]of r.entries()){let r=new Y(n,this.mat);r.name=u2.links[e].name,r.userData={id:t,part:e},r.castShadow=r.receiveShadow=!0,this.parts.push(r),this.root.add(r);let i=new Y(i8,new al({color:1518914,map:r8??=n8(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));this.ao.push(i),this.root.add(i)}this.sleeves=C3(this.parts),this.root.add(this.force),this.force.visible=!1,e.createSkin&&this.setSkin(e.createSkin(t))}update(e,t,n){this.data=e,this.mat.color.setHex(n?0xe8c578:t?0xffffff:t8[this.id%t8.length]),h2(this.parts,e),(!this.skin||this.skin.root.userData.pending)&&this.sleeves.forEach(e=>e.update()),this.skin?.apply(e);for(let[e,t]of this.parts.entries()){let n=this.ao[e],r=t.name.endsWith(`_foot`),i=!t.name.includes(`_`),a=new H(r?.046:0,0,r?-.044:t.name===`chest`?.18:i?0:t.name.endsWith(`arm`)?-.15:-.2).applyQuaternion(t.quaternion).add(t.position);if(n.visible=a.z<.58,n.visible){let e=Math.max(0,a.z-(r?.038:i?.105:.06));n.material.opacity=(r?.43:.32)*Math.exp(-e*7),n.position.set(a.x,a.y,.002);let o=new H(+!!r,0,+!r).applyQuaternion(t.quaternion);n.rotation.z=Math.atan2(o.y,o.x),n.scale.set((r?.45:i?.62:.55)+e*.55,(r?.245:i?.44:.22)+e*.7,1)}}for(let t=0;t<Math.max(this.props.length,e.objects.length);t++){let n=e.objects[t];if(!n){this.props[t].visible=!1;continue}if(!this.props[t]){let e=new Y(a8,this.terrain);e.castShadow=e.receiveShadow=!0,this.root.add(e),this.props.push(e)}let r=this.props[t];r.visible=!0,r.material=n[0]===`cube`?this.cube:this.terrain,r.position.set(n[1],n[2],n[3]),r.quaternion.set(n[5],n[6],n[7],n[4]),r.scale.set(n[8],n[9],n[10])}if(this.force.visible=!!e.force,e.force){this.force.position.fromArray(e.force[1]);let t=new H().fromArray(e.force[2]);this.force.setLength(.11+t.length()*.002,.085,.05),this.force.setDirection(t.length()?t.normalize():e8)}}dispose(){this.sleeves.forEach(e=>e.dispose()),this.skin?.dispose(),this.mat.dispose(),this.terrain.dispose(),this.cube.dispose(),this.force.dispose(),this.ao.forEach(e=>e.material.dispose()),this.root.removeFromParent()}};$(o8,`createSkin`,void 0);function s8(){o6(),r8?.dispose(),r8=void 0,i8.dispose(),a8.dispose()}vy();function c8(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function l8(e,t,n,r,i){let a=c8(e),o=new ff(1,t),s=o.attributes.position,c=[];for(let e=0;e<n;e++){let t=a()*2-1,n=a()*Math.PI*2,r=Math.sqrt(Math.max(.01,1-t*t)),i=r*Math.cos(n),o=r*Math.sin(n),s=t;if(e<2){s=.85+a()*.14;let e=Math.hypot(i*.35,o*.35,s);i=i*.35/e,o=o*.35/e,s/=e}c.push({nx:i,ny:o,nz:s,d:.56+a()*.28,sharp:.72+a()*.22})}let l=new H,u=new Float32Array(s.count*3);for(let e=0;e<s.count;e++){l.set(s.getX(e),s.getY(e),s.getZ(e));let t=0;for(let e of c){let n=l.x*e.nx+l.y*e.ny+l.z*e.nz;if(n>e.d){let r=(n-e.d)*e.sharp;l.x-=e.nx*r,l.y-=e.ny*r,l.z-=e.nz*r,t+=r}}let n=Math.sin(l.z*11+l.x*2.4+l.y*1.9)*i,a=.048*Math.sin(l.x*6.8+l.y*5.3)*Math.cos(l.z*7.2-l.x*4.1)+.024*Math.cos(l.x*14.5-l.z*12)*Math.sin(l.y*13),o=l.length()||1,d=1+n+a;l.multiplyScalar(d),l.x*=r[0],l.y*=r[1],l.z*=r[2],s.setXYZ(e,l.x,l.y,l.z);let f=Math.max(.45,Math.min(1.12,.78+(o-.72)*.65-t*.25));u[e*3+0]=f,u[e*3+1]=f,u[e*3+2]=f}return o.setAttribute(`color`,new oc(u,3)),o.computeVertexNormals(),o}function u8(e,t){let n=new X({color:0xd0d4d0,vertexColors:!0,roughness:.86,metalness:.04,envMapIntensity:1.05});return n.onBeforeCompile=n=>{n.uniforms.uRockCol={value:e.cliffAlbedo},n.uniforms.uRockNorm={value:e.cliffNormal},n.uniforms.uRockOrm={value:e.cliffOrm},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRkWPos;
varying vec3 vRkWNorm;`).replace(`#include <worldpos_vertex>`,`
        #include <worldpos_vertex>
        #ifdef USE_INSTANCING
          vRkWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
          vRkWNorm = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);
        #else
          vRkWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vRkWNorm = normalize(mat3(modelMatrix) * objectNormal);
        #endif
      `),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`
        #include <common>
        uniform sampler2D uRockCol;
        uniform sampler2D uRockNorm;
        uniform sampler2D uRockOrm;
        varying vec3 vRkWPos;
        varying vec3 vRkWNorm;
        float _rh2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float _rn2(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(_rh2(i), _rh2(i + vec2(1.0, 0.0)), f.x),
                     mix(_rh2(i + vec2(0.0, 1.0)), _rh2(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        vec3 _triSample(sampler2D s, vec3 p, vec3 w, float sc) {
          return texture2D(s, p.yz * sc).rgb * w.x
               + texture2D(s, p.xz * sc).rgb * w.y
               + texture2D(s, p.xy * sc).rgb * w.z;
        }
      `).replace(`#include <map_fragment>`,`
        #include <map_fragment>
        {
          vec3 wn = normalize(vRkWNorm);
          vec3 tw = pow(max(abs(wn), vec3(0.0005)), vec3(4.0));
          tw /= max(tw.x + tw.y + tw.z, 0.0001);
          vec3 rFine = _triSample(uRockCol, vRkWPos, tw, 0.42);
          vec3 rMacro = _triSample(uRockCol, vRkWPos + vec3(4.2, -2.7, 1.8), tw, 0.14);
          vec3 rockTex = mix(rFine, rFine * (0.72 + 0.55 * rMacro), 0.55);
          diffuseColor.rgb *= rockTex;

          // 顶面与石阶生长厚实自然的林间深翠青苔（带高频斑驳毛绒感）
          float mPatch = _rn2(vRkWPos.xy * 1.15) * 0.65 + _rn2(vRkWPos.xy * 3.8) * 0.35;
          float topMoss = smoothstep(0.48, 0.84, wn.z + (mPatch - 0.48) * 0.35)
                        * smoothstep(${(t+.1).toFixed(2)}, ${(t+.52).toFixed(2)}, vRkWPos.z);
          vec3 mossCol = mix(vec3(0.055, 0.125, 0.038), vec3(0.14, 0.23, 0.068), mPatch);
          diffuseColor.rgb = mix(diffuseColor.rgb, mossCol, topMoss * 0.78);

          // 底部浸水湿石暗带
          float wetBand = 1.0 - smoothstep(${(t-.04).toFixed(2)}, ${(t+.38).toFixed(2)}, vRkWPos.z);
          diffuseColor.rgb *= mix(1.0, 0.42, wetBand);
        }
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        {
          vec3 wnR = normalize(vRkWNorm);
          vec3 twR = pow(max(abs(wnR), vec3(0.0005)), vec3(4.0));
          twR /= max(twR.x + twR.y + twR.z, 0.0001);
          float ormR = _triSample(uRockOrm, vRkWPos, twR, 0.42).g;
          roughnessFactor = clamp(ormR * 0.96, 0.42, 0.96);
          float wetR = 1.0 - smoothstep(${(t-.04).toFixed(2)}, ${(t+.34).toFixed(2)}, vRkWPos.z);
          roughnessFactor = mix(roughnessFactor, 0.16, wetR);
        }
      `).replace(`#include <normal_fragment_maps>`,`
        #include <normal_fragment_maps>
        {
          vec3 wnN = normalize(vRkWNorm);
          vec3 twN = pow(max(abs(wnN), vec3(0.0005)), vec3(4.0));
          twN /= max(twN.x + twN.y + twN.z, 0.0001);
          vec3 rn = _triSample(uRockNorm, vRkWPos, twN, 0.45) * 2.0 - 1.0;
          normal = normalize(normal + vec3(rn.x, rn.y, 0.0) * 0.48);
        }
      `)},n}function d8(e,t,n,r){let i=new bo,a=c8(20262701),o=u8(e,n),s=r?2:4,c=r?1:3,l=l8(701,s,12,[1.05,.86,.92],.032),u=l8(809,s,10,[1.38,1.08,.46],.048),d=l8(919,c,11,[1.12,.84,.62],.022),f=[[-12.6,.8,-.22,2.45,1.85,1.58],[-14.4,-2,-.05,2.95,2.25,1.95],[-16.2,-5.2,.12,3.2,2.55,2.2],[-11.3,2.6,-.26,1.65,1.35,1.05],[-19.2,8.2,-.35,3.05,2.35,1.45],[4.6,11.1,-.18,2.55,1.95,1.55],[7.8,10.6,-.02,2.9,2.25,1.85],[10.4,8.6,-.05,2.65,2.05,1.65],[-1.4,11.7,-.26,1.95,1.52,1.22],[12.4,15.8,-.12,3.5,2.75,2.15],[-22.5,6.2,-.4,2.5,1.95,1.28]],p=[[-11.1,4.1,-.3,1.55,1.25,.68],[-9.2,7.1,-.36,1.4,1.02,.54],[-7.4,8.8,-.38,1.26,.94,.48],[-3.1,11,-.28,1.72,1.28,.78],[.8,11.2,-.26,1.82,1.42,.88],[-11.9,-2.6,-.24,1.75,1.38,.92],[-10.4,-5.8,-.26,1.92,1.48,.96],[6.4,12.6,-.18,2.18,1.72,1.05],[10.2,4.4,-.2,2.02,1.62,1]];for(let e=0;e<(r?8:16);e++){let r=-2.45+e/16*3.45+(a()-.5)*.16,i=11.1+a()*3.2,o=Math.cos(r)*i,s=Math.sin(r)*i,c=Math.max(n-.32,t(o,s))-.36;e%2==0?f.push([o,s,c,1.15+a()*1.45,.95+a()*1.15,.85+a()*1.15]):p.push([o,s,c,1.25+a()*1.35,1+a()*1.05,.55+a()*.65])}let m=[],h=[...f.slice(0,11),...p.slice(0,9)],g=r?2:5;for(let[e,r,i,o,s]of h)for(let c=0;c<g;c++){let c=a()*Math.PI*2,l=(.55+a()*.72)*Math.max(o,s),u=e+Math.cos(c)*l,d=r+Math.sin(c)*l;if(Math.hypot(u,d)<10.25)continue;let f=Math.max(n-.24,Math.min(i,t(u,d)))-.06,p=.26+a()*.52;m.push([u,d,f,p*(.9+a()*.4),p*(.8+a()*.4),p*(.55+a()*.45)])}let _=(e,t,n)=>{let s=new pu(e,o,t.length);s.castShadow=n&&!r,s.receiveShadow=!0;let c=new yo,l=new q;t.forEach(([e,t,n,r,i,o],u)=>{c.position.set(e,t,n),c.rotation.set((a()-.5)*.24,(a()-.5)*.24,a()*Math.PI*2),c.scale.set(r,i,o),c.updateMatrix(),s.setMatrixAt(u,c.matrix),l.setHex(0xb8beb9).offsetHSL(.01,(a()-.5)*.04,(a()-.5)*.18),s.setColorAt(u,l)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),i.add(s)};return _(l,f,!0),_(u,p,!0),_(d,m,!1),i}function f8(e,t,n,r,i,a,o=!1){let s=new nf(e),c=new gf(s,r,1,i,!1),l=c.attributes.position,u=s.computeFrenetFrames(r,!1),d=new H,f=new H;for(let e=0;e<=r;e++){let c=e/r,p=t*(1-c)**.82+n*c;s.getPointAt(c,d);let m=u.normals[e],h=u.binormals[e];for(let t=0;t<=i;t++){let n=e*(i+1)+t,r=t/i*Math.PI*2,s=Math.sin(r),u=-Math.cos(r),g=1+.11*Math.sin(c*15+r*3+a)+.06*Math.cos(c*26-r*2),_=o&&c<.24?1+(1-c/.24)**1.6*(.48+.28*Math.sin(r*4+a)):1,v=p*g*_;f.copy(d).addScaledVector(m,u*v).addScaledVector(h,s*v),l.setXYZ(n,f.x,f.y,f.z)}}return c.computeVertexNormals(),c}function p8(){let e=[{rx:.12,ry:0,rz:0,ox:0,oy:0,oz:.14,sc:1.05},{rx:.42,ry:.18,rz:2.05,ox:.16,oy:.08,oz:.02,sc:.92},{rx:-.38,ry:.22,rz:4.15,ox:-.16,oy:.1,oz:.02,sc:.92},{rx:.56,ry:-.25,rz:1.05,ox:.02,oy:-.14,oz:-.06,sc:.86}],t=[],n=[],r=[],i=[],a=[],o=new H(0,0,-.38),s=new H,c=new H,l=new K,u=new to,d=new na,f=new H,p=new H,m=0;for(let h of e){let e=new pf(1,.78,3,2),g=e.attributes.position,_=e.attributes.uv,v=e.index;u.set(h.rx,h.ry,h.rz),d.setFromEuler(u),p.set(h.ox,h.oy,h.oz),f.set(h.sc,h.sc,h.sc),l.compose(p,d,f);for(let e=0;e<g.count;e++){let a=g.getX(e),u=g.getY(e),d=.14*(1-a*a*1.4-u*u*1.6);s.set(a,u,d).applyMatrix4(l),t.push(s.x,s.y,s.z),c.copy(s).sub(o).normalize(),n.push(c.x,c.y,c.z),r.push(_.getX(e),_.getY(e));let f=Math.min(1,Math.hypot(s.x,s.y)/.62),p=.48+.4*Math.max(0,Math.min(1,(s.z+.3)/.62))+.24*f;i.push(p,p*1.02,p*.96)}for(let e=0;e<v.count;e++)a.push(v.getX(e)+m);m+=g.count,e.dispose()}let h=new bc;return h.setAttribute(`position`,new J(t,3)),h.setAttribute(`normal`,new J(n,3)),h.setAttribute(`uv`,new J(r,2)),h.setAttribute(`color`,new J(i,3)),h.setIndex(a),h}function m8(e,t,n,r,i){let a=new bo,o={uTime:{value:0}},s=new X({map:e.pineBarkAlbedo,normalMap:e.pineBarkNormal,normalScale:new V(1.85,1.85),roughnessMap:e.pineBarkOrm,color:0xe6d4c0,roughness:.9,metalness:.02,envMapIntensity:1.05});e.pineBarkAlbedo.repeat.set(2,5),e.pineBarkNormal.repeat.set(2,5),e.pineBarkOrm.repeat.set(2,5);let c=p8(),l=new X({map:e.pineBranch,vertexColors:!0,alphaTest:.34,side:2,roughness:.78,metalness:0,color:0x9ab08e,envMapIntensity:.92});l.onBeforeCompile=e=>{e.uniforms.uTime=o.uTime,e.uniforms.uSun={value:n.clone().normalize()},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
varying vec3 vPineWPos;`).replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        vec4 instW = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
        float tipW = smoothstep(-0.25, 0.35, position.z + length(position.xy) * 0.5);
        float sway = sin(uTime * 1.45 + instW.x * 0.42 + instW.y * 0.36) * 0.042 * tipW;
        transformed.x += sway;
        transformed.z += sway * 0.38;
      `).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vPineWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSun;
varying vec3 vPineWPos;`).replace(`#include <dithering_fragment>`,`
        vec3 vDir = normalize(vPineWPos - cameraPosition);
        float backlit = pow(max(dot(vDir, uSun), 0.0005), 3.6) * 0.30;
        gl_FragColor.rgb += vec3(0.46, 0.58, 0.16) * backlit;
        #include <dithering_fragment>
      `)};let u=[{x:-13.1,y:-.2,z:-.04,h:4.8,leanX:.45,leanY:1.55,scale:1.15,seed:101},{x:-15.4,y:-4.1,z:.25,h:6.1,leanX:-.35,leanY:.85,scale:1.32,seed:202},{x:-19.6,y:-8.6,z:1.4,h:6.8,leanX:.4,leanY:.9,scale:1.42,seed:303},{x:-1.7,y:11.4,z:-.02,h:4.9,leanX:-1.35,leanY:-.35,scale:1.12,seed:404},{x:4.9,y:11.7,z:.04,h:5.5,leanX:-1.1,leanY:-.3,scale:1.18,seed:409},{x:8.6,y:11.2,z:.25,h:6.2,leanX:-.6,leanY:.45,scale:1.28,seed:505},{x:11.9,y:16.2,z:.35,h:6.7,leanX:-.75,leanY:-.5,scale:1.35,seed:606},{x:-9.8,y:-12.8,z:.14,h:5.9,leanX:.35,leanY:-.45,scale:1.22,seed:707}],d=[],f=[],p=new yo;for(let e of u){let t=c8(e.seed),n=new H(e.x,e.y,e.z-.85),r=new H(e.x+e.leanX*.2,e.y+e.leanY*.2,e.z+e.h*.28),o=new H(e.x+e.leanX*.56+(t()-.5)*.45,e.y+e.leanY*.56+(t()-.5)*.45,e.z+e.h*.64),c=new H(e.x+e.leanX,e.y+e.leanY,e.z+e.h),l=new Y(f8([n,r,o,c],.27*e.scale,.068*e.scale,16,i?7:11,e.seed,!0),s);if(l.castShadow=!i,l.receiveShadow=!0,a.add(l),!i)for(let n=0;n<4;n++){let r=n/4*Math.PI*2+t()*.7,i=(.75+t()*.65)*e.scale,o=new H(e.x+Math.cos(r)*.1*e.scale,e.y+Math.sin(r)*.1*e.scale,e.z+.38*e.scale),c=new H(e.x+Math.cos(r)*i*.52,e.y+Math.sin(r)*i*.52,e.z+.08*e.scale),l=new H(e.x+Math.cos(r)*i,e.y+Math.sin(r)*i,e.z-.58*e.scale),u=new Y(f8([o,c,l],.115*e.scale,.032*e.scale,7,6,e.seed+n*17),s);u.castShadow=!0,u.receiveShadow=!0,a.add(u)}let u=[];for(let n=0;n<5;n++){let o=.4+n*.14,l=new H().lerpVectors(r,c,Math.min(1,(o-.28)/.72)),d=Math.atan2(e.leanY,e.leanX)+(n-1.8)*1.32+(t()-.5)*.38,f=(1.75+t()*1.15)*e.scale*(1.16-n*.1),p=Math.cos(d),m=Math.sin(d),h=l.clone().add(new H(p*f*.35,m*f*.35,-.18*e.scale)),g=l.clone().add(new H(p*f*.72,m*f*.72,-.05*e.scale)),_=l.clone().add(new H(p*f,m*f,.28*e.scale)),v=new Y(f8([l,h,g,_],.095*e.scale,.024*e.scale,10,6,e.seed+n*31),s);if(v.castShadow=!i,v.receiveShadow=!0,a.add(v),u.push({pos:_,rad:(1.55+t()*.42)*e.scale}),u.push({pos:g.clone().add(new H(0,0,.18*e.scale)),rad:1.35*e.scale}),!i)for(let r of[-1,1]){let i=d+r*(.58+t()*.35),o=f*(.42+t()*.18),c=r<0?h:g,l=c.clone().add(new H(Math.cos(i)*o*.55,Math.sin(i)*o*.55,.06*e.scale)),p=c.clone().add(new H(Math.cos(i)*o,Math.sin(i)*o,.26*e.scale)),m=new Y(f8([c,l,p],.042*e.scale,.014*e.scale,6,5,e.seed+n*7+r),s);a.add(m),u.push({pos:p,rad:(1.15+t()*.35)*e.scale})}}u.push({pos:c.clone().add(new H(0,0,.18*e.scale)),rad:1.85*e.scale});for(let n of u){let r=i?1:2;for(let i=0;i<r;i++){let r=t()*Math.PI*2,a=i===0?.08*n.rad:(.18+t()*.18)*n.rad,o=(i===0?.06:.18)*e.scale,s=n.rad*(.95+t()*.38);p.position.set(n.pos.x+Math.cos(r)*a,n.pos.y+Math.sin(r)*a,n.pos.z+o),p.rotation.set((t()-.5)*.22,(t()-.5)*.22,t()*Math.PI*2),p.scale.set(s,s,s*(.85+t()*.25)),p.updateMatrix(),d.push(p.matrix.clone());let c=new q(0x9fb592).offsetHSL((t()-.5)*.02,(t()-.5)*.06,(i>0?.03:-.05)+(t()-.5)*.04);f.push(c)}}}let m=c8(884812),h=new vd(.08,.22,1,6);h.rotateX(Math.PI/2),h.translate(0,0,.5);let g=[],_=[],v=(e,t,n,r)=>{let i=(3.4+m()*2.2)*r,a=2.2*r;p.position.set(e,t,n-a),p.rotation.set((m()-.5)*.14,(m()-.5)*.14,m()*Math.PI*2),p.scale.set(r*.92,r*.92,i*.92+a),p.updateMatrix(),g.push(p.matrix.clone());for(let a=0;a<4;a++){let o=n+i*(.38+a*.2),s=(2.65-a*.34)*r;p.position.set(e+(m()-.5)*.35*r,t+(m()-.5)*.35*r,o),p.rotation.set((m()-.5)*.18,(m()-.5)*.18,m()*Math.PI*2),p.scale.set(s,s,s*.92),p.updateMatrix(),d.push(p.matrix.clone());let c=new q(8953982).offsetHSL((m()-.5)*.02,(m()-.5)*.05,-.06+a*.04);f.push(c)}},y=[[-42.6,46.4,r+1.8,.72],[-33.4,49.8,r+1.5,.68],[-40.2,52.4,r+2.5,.78]];for(let[e,t,n,r]of y)v(e,t,n,r);let b=i?20:44,x=0;for(;_.length<b&&x<900;){x++;let e=m()*Math.PI*2,n=17.5+m()*31,i=Math.cos(e)*n,a=Math.sin(e)*n,o=t(i,a),s=t(i+1.8,a),c=t(i-1.8,a),l=t(i,a+1.8),u=t(i,a-1.8),d=Math.min(o,s,c,l,u),f=Math.hypot((s-c)/3.6,(l-u)/3.6);d<r+.45||o>9.5||f>.52||_.some(([e,t])=>Math.hypot(e-i,t-a)<3.6)||(_.push([i,a]),v(i,a,d,.8+m()*.65))}if(g.length){let e=new pu(h,s,g.length);g.forEach((t,n)=>e.setMatrixAt(n,t)),e.instanceMatrix.needsUpdate=!0,a.add(e)}let S=new pu(c,l,d.length);return S.castShadow=!i,S.receiveShadow=!0,d.forEach((e,t)=>{S.setMatrixAt(t,e),S.setColorAt(t,f[t])}),S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),a.add(S),{group:a,uniformsRef:o}}function h8(e,t,n,r,i){let a=new bo,o=[],s={uTime:{value:0}},c=c8(991042),l=new pf(.68,1,2,5);l.translate(0,.5,0),l.rotateX(Math.PI/2);let u=l.attributes.position;for(let e=0;e<u.count;e++){let t=u.getX(e),n=Math.max(0,u.getZ(e)),r=n**1.65*.62,i=n*.92-n**2.5*.34,a=Math.abs(t)*.14;u.setXYZ(e,t,r+a,i)}l.computeVertexNormals();let d=new X({map:e.fernFrond,alphaTest:.34,side:2,roughness:.66,metalness:0,color:0xdcebd0});d.onBeforeCompile=e=>{e.uniforms.uTime=s.uTime,e.uniforms.uSun={value:r.clone().normalize()},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
varying vec3 vFernWPos;
varying float vFernTip;`).replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        vFernTip = uv.y;
        vec4 iw = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float flutter = sin(uTime * 2.2 + iw.x * 0.7 + iw.y * 0.6) * 0.055 * uv.y * uv.y;
        transformed.x += flutter;
        transformed.z += flutter * 0.45;
      `).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vFernWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSun;
varying vec3 vFernWPos;
varying float vFernTip;`).replace(`#include <dithering_fragment>`,`
        vec3 vd = normalize(vFernWPos - cameraPosition);
        float glow = pow(max(dot(vd, uSun), 0.0005), 3.0) * vFernTip * 0.36;
        gl_FragColor.rgb += vec3(0.45, 0.62, 0.14) * glow;
        #include <dithering_fragment>
      `)};let f=[[-10.4,2.2,.02,1.15],[-11.4,.9,.12,1.28],[-10.1,3.8,-.06,1.05],[-11.8,-1.3,.14,1.32],[-12.8,-3.2,.25,1.25],[-9.6,5.2,-.1,.95],[-8.4,6.8,-.12,.92],[-4.8,9.6,-.05,1.05],[-2.6,10.6,-.02,1.18],[-.6,10.9,.04,1.25],[1.8,10.7,.06,1.2],[4.2,10.5,.15,1.32],[6.6,9.8,.18,1.25],[8.8,7.4,.14,1.18],[-10.5,-4.6,.05,1.22],[-8.2,-8.5,.06,1.15],[-4.5,-10.4,.05,1.12],[2.5,-10.6,.08,1.18],[7.8,-7.8,.1,1.2],[10.2,2.2,.08,1.15]],p=i?5:9,m=new pu(l,d,f.length*p);m.castShadow=!i,m.receiveShadow=!0;let h=new yo,g=new q,_=0;for(let[e,t,n,r]of f)for(let i=0;i<p;i++){let a=i/p*Math.PI*2+(c()-.5)*.45,o=.22+c()*.48,s=r*(.68+c()*.52);h.position.set(e+Math.cos(a)*.12,t+Math.sin(a)*.12,n-.04),h.rotation.set(o,0,a),h.scale.set(s,s,s),h.updateMatrix(),m.setMatrixAt(_,h.matrix),g.setHex(0xcfe4bd).offsetHSL((c()-.5)*.025,(c()-.5)*.06,(c()-.5)*.1),m.setColorAt(_,g),_++}m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),a.add(m);let v=[],y=[],b=[],x=[],S=0;for(let e of[0,1.15]){let t=new pf(1.05,1.38,2,4);t.translate(0,.69,0),t.rotateX(Math.PI/2),t.rotateZ(e);let n=t.attributes.position,r=t.attributes.normal,i=t.attributes.uv,a=t.index;for(let e=0;e<n.count;e++)v.push(n.getX(e),n.getY(e),n.getZ(e)),y.push(r.getX(e),r.getY(e),r.getZ(e)),b.push(i.getX(e),i.getY(e));for(let e=0;e<a.count;e++)x.push(a.getX(e)+S);S+=n.count,t.dispose()}let C=new bc;C.setAttribute(`position`,new J(v,3)),C.setAttribute(`normal`,new J(y,3)),C.setAttribute(`uv`,new J(b,2)),C.setIndex(x);let w=new X({map:e.reedPlume,alphaTest:.28,side:2,roughness:.72,metalness:0,color:0xd8dfd0});w.onBeforeCompile=e=>{e.uniforms.uTime=s.uTime,e.uniforms.uSun={value:r.clone().normalize()},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
varying vec3 vRdWPos;
varying float vRdH;`).replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        vRdH = clamp(uv.y, 0.0, 1.0);
        vec4 rBase = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float wv = sin(uTime * 1.9 + rBase.x * 0.45 + rBase.y * 0.38) * 0.55
                 + sin(uTime * 3.4 - rBase.x * 0.8 + rBase.y * 0.6) * 0.25;
        float sway = vRdH * vRdH * 0.18 * (0.35 + wv);
        transformed.x += sway * 0.8;
        transformed.y += sway * 0.6;
      `).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vRdWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSun;
varying vec3 vRdWPos;
varying float vRdH;`).replace(`#include <dithering_fragment>`,`
        vec3 rv = normalize(vRdWPos - cameraPosition);
        // 银白羽穗在阳光逆/侧光下散发柔和绒光
        float plumeRim = pow(max(dot(rv, uSun), 0.0005), 2.8) * smoothstep(0.45, 1.0, vRdH) * 0.42;
        gl_FragColor.rgb += vec3(0.95, 0.82, 0.56) * plumeRim;
        #include <dithering_fragment>
      `)};let T=[[-10.6,2.5,1.15],[-11.1,1.3,1.25],[-10,4.3,1.05],[-11.6,-1.2,1.22],[-9.1,6.2,.96],[-7.8,7.6,.88],[-4.8,9.8,1.02],[-3.1,10.7,1.18],[-1.4,11.2,1.28],[.6,11,1.22],[2.8,10.6,1.18],[5.4,9.7,1.15],[7.8,8,1.1],[-12.1,4.2,1.18],[-2,12.1,1.25],[1.6,11.9,1.15],[-10.8,-3.6,1.16],[-8.6,-7.8,1.08],[8.8,4.2,1.1],[9.6,-2.5,1.05]],E=i?2:3,D=[],O=[];for(let[e,r,i]of T)for(let a=0;a<E;a++){let o=c()*Math.PI*2,s=a===0?0:.35+c()*.65,l=e+Math.cos(o)*s,u=r+Math.sin(o)*s;if(Math.hypot(l,u)<10.22)continue;let d=Math.max(n-.16,Math.min(0,t(l,u))),f=i*(.76+c()*.45);h.position.set(l,u,d-.12),h.rotation.set((c()-.5)*.14,(c()-.5)*.14,c()*Math.PI*2),h.scale.set(f,f,f*(.85+c()*.35)),h.updateMatrix(),D.push(h.matrix.clone()),O.push(new q(0xcfd6c4).offsetHSL((c()-.5)*.02,(c()-.5)*.06,(c()-.5)*.1))}let k=new pu(C,w,D.length);k.castShadow=!i,k.receiveShadow=!0,D.forEach((e,t)=>{k.setMatrixAt(t,e),k.setColorAt(t,O[t])}),k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),a.add(k);let A=new pf(.044,.68,1,3);A.translate(0,.34,0),A.rotateX(Math.PI/2);let j=A.attributes.position;for(let e=0;e<j.count;e++){let t=Math.max(0,Math.min(.68,j.getZ(e))),n=j.getX(e),r=t/.68;j.setXYZ(e,n*Math.max(0,1-r)**.72,r*r*.22,t)}A.computeVertexNormals();let M=new bf({side:2,uniforms:{uTime:{value:0},uSun:{value:r.clone().normalize()}},vertexShader:`
      uniform float uTime;
      attribute vec3 aColor;
      varying float vH;
      varying vec3 vColor;
      varying vec3 vWPos;
      varying vec3 vNorm;
      void main() {
        vH = clamp(position.z / 0.68, 0.0, 1.0);
        vColor = aColor;
        vec3 p = position;
        vec4 worldBase = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float wave = sin(uTime * 2.1 + worldBase.x * 0.42 + worldBase.y * 0.35) * 0.55;
        p.x += vH * vH * 0.14 * (0.4 + wave);
        vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.0);
        vWPos = wp.xyz;
        vNorm = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uSun;
      varying float vH;
      varying vec3 vColor;
      varying vec3 vWPos;
      varying vec3 vNorm;
      void main() {
        vec3 V = normalize(cameraPosition - vWPos);
        vec3 N = gl_FrontFacing ? normalize(vNorm) : -normalize(vNorm);
        float ndl = max(dot(N, uSun), 0.0);
        vec3 base = mix(vColor * 0.28, vColor * 1.15, smoothstep(0.0, 0.92, vH));
        float trans = pow(max(dot(-V, uSun), 0.0005), 3.0) * vH * 0.55;
        vec3 col = base * (0.45 + 0.88 * ndl) + vec3(0.55, 0.48, 0.14) * trans;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});o.push(M);let ee=i?320:680,te=[],N=[],ne=[2769440,3493157,4871980,2242588,5788716];for(let[e,r]of T){let a=i?16:34;for(let i=0;i<a&&te.length<ee;i++){let i=c()*Math.PI*2,a=c()**.7*1.15,o=e+Math.cos(i)*a,s=r+Math.sin(i)*a;if(Math.hypot(o,s)<10.18)continue;let l=Math.max(n-.12,Math.min(0,t(o,s)));h.position.set(o,s,l-.06),h.rotation.set((c()-.5)*.32,(c()-.5)*.32,c()*Math.PI*2),h.scale.set(.85+c()*.72,1,.65+c()*.75),h.updateMatrix(),te.push(h.matrix.clone()),g.setHex(ne[Math.floor(c()*ne.length)]).offsetHSL((c()-.5)*.02,0,(c()-.5)*.06),N.push(g.r,g.g,g.b)}}A.setAttribute(`aColor`,new au(new Float32Array(N),3));let re=new pu(A,M,te.length);te.forEach((e,t)=>re.setMatrixAt(t,e)),re.instanceMatrix.needsUpdate=!0,a.add(re);let P=new _d(.26,16,.25,Math.PI*2-.5),ie=new X({color:3891510,roughness:.44,side:2}),ae=[[-7.8,8.9],[-8.6,8.2],[-7.1,9.6],[-3.6,11.4],[-2.4,12.1],[-10.8,5.8],[-11.6,5.1]],oe=new pu(P,ie,ae.length*4),F=0;for(let[e,t]of ae)for(let r=0;r<4;r++){let r=c()*Math.PI*2,i=c()*.85,a=.65+c()*.72;h.position.set(e+Math.cos(r)*i,t+Math.sin(r)*i,n+.015),h.rotation.set(0,0,c()*Math.PI*2),h.scale.set(a,a,1),h.updateMatrix(),oe.setMatrixAt(F,h.matrix),g.setHex(3825972).offsetHSL((c()-.5)*.03,0,(c()-.5)*.09),oe.setColorAt(F,g),F++}return oe.instanceMatrix.needsUpdate=!0,oe.instanceColor&&(oe.instanceColor.needsUpdate=!0),a.add(oe),{group:a,animated:o,uniformsRef:s}}function g8(){let e=[],t=[],n=(n,r,i,a,o,s,c,l,u,d,f,p)=>{e.push(n,r,i,o,s,c,u,d,f),t.push(a,l,p)};n(0,.42,.01,0,-.055,.06,.035,0,.055,.06,.035,0),n(0,.42,.01,0,.055,.06,-.025,0,-.055,.06,-.025,0),n(-.055,.06,.035,0,0,-.32,.01,0,.055,.06,.035,0),n(.055,.06,-.025,0,0,-.32,.01,0,-.055,.06,-.025,0),n(0,-.24,.01,0,-.14,-.5,.02,.05,0,-.44,.015,0),n(0,-.24,.01,0,0,-.44,.015,0,.14,-.5,.02,.05);for(let e of[-1,1])n(e*.04,.14,.02,.05,e*.38,.11,.055,.42,e*.04,-.1,.01,.05),n(e*.38,.11,.055,.42,e*.34,-.11,.035,.4,e*.04,-.1,.01,.05),n(e*.38,.11,.055,.42,e*.74,.01,.025,.76,e*.34,-.11,.035,.4),n(e*.74,.01,.025,.76,e*.66,-.15,.005,.72,e*.34,-.11,.035,.4),n(e*.74,.01,.025,.76,e*1.02,-.16,-.02,1,e*.66,-.15,.005,.72);let r=new bc;return r.setAttribute(`position`,new J(e,3)),r.setAttribute(`aWing`,new J(t,1)),r.computeVertexNormals(),r}function _8(e,t){let n=g8(),r=t?12:26,i=c8(2026888),a=new Float32Array(r*3),o=new Float32Array(r*4),s=new Float32Array(r*4),c=t?7:14;for(let e=0;e<r;e++)if(e<c){let t=e<6?0:1;a[e*3+0]=(t===0?-34:-58)+(i()-.5)*18,a[e*3+1]=(t===0?28:48)+(i()-.5)*18,a[e*3+2]=6.2+i()*13.5,o[e*4+0]=12+i()*20,o[e*4+1]=9+i()*16,o[e*4+2]=(.14+i()*.09)*(i()>.35?1:-1),o[e*4+3]=i()*Math.PI*2,s[e*4+0]=.68+i()*.36,s[e*4+1]=5+i()*1.4,s[e*4+2]=1,s[e*4+3]=.9+i()*1.2}else a[e*3+0]=-14+(i()-.5)*16,a[e*3+1]=12+(i()-.5)*16,a[e*3+2]=2.4+i()*4.8,o[e*4+0]=7.5+i()*10.5,o[e*4+1]=6.5+i()*9.5,o[e*4+2]=(.38+i()*.24)*(i()>.5?1:-1),o[e*4+3]=i()*Math.PI*2,s[e*4+0]=.26+i()*.12,s[e*4+1]=11.5+i()*3.5,s[e*4+2]=0,s[e*4+3]=.65+i()*.85;n.setAttribute(`aCenter`,new au(a,3)),n.setAttribute(`aSpec`,new au(o,4)),n.setAttribute(`aStyle`,new au(s,4));let l=new bf({side:2,uniforms:{uTime:{value:0},uSun:{value:e.clone().normalize()}},vertexShader:`
      uniform float uTime;
      attribute float aWing;
      attribute vec3 aCenter;
      attribute vec4 aSpec;
      attribute vec4 aStyle;
      varying float vWing;
      varying float vEgret;
      varying vec3 vWPos;
      varying vec3 vWNorm;

      void main() {
        vWing = aWing;
        vEgret = aStyle.z;

        float rx = aSpec.x;
        float ry = aSpec.y;
        float w = aSpec.z;
        float ph = aSpec.w;
        float sc = aStyle.x;
        float flapFreq = aStyle.y;
        float bob = aStyle.w;

        // 平滑 8 字形 / 盘旋热气流轨道与精准切线航向
        float th = uTime * w + ph;
        float x = aCenter.x + cos(th) * rx + sin(th * 0.5) * rx * 0.28;
        float y = aCenter.y + sin(th) * ry;
        float z = aCenter.z + sin(th * 1.5 + ph) * bob;

        float dx = -sin(th) * rx * w + cos(th * 0.5) * rx * 0.14 * w;
        float dy =  cos(th) * ry * w;
        float dz =  cos(th * 1.5 + ph) * bob * 1.5 * w;

        vec3 fwd = normalize(vec3(dx, dy, dz * 0.55));
        vec3 right = normalize(cross(fwd, vec3(0.0, 0.0, 1.0)));
        vec3 up = normalize(cross(right, fwd));

        // 真实转弯倾侧压坡（Banking）
        float bank = clamp(w * 1.15, -0.42, 0.42);
        vec3 rBank = right * cos(bank) + up * sin(bank);
        vec3 uBank = -right * sin(bank) + up * cos(bank);

        // 真实振翅与展开滑翔交替节律（白鹭常滑翔，飞燕灵动急振）
        float glideCycle = smoothstep(-0.15, 0.45, sin(uTime * (vEgret > 0.5 ? 0.55 : 1.1) + ph * 2.3));
        float flapAmp = mix(0.06, vEgret > 0.5 ? 0.34 : 0.42, glideCycle);
        float flapPhase = uTime * flapFreq + ph * 5.0 - aWing * 1.15;
        float wingZ = sin(flapPhase) * flapAmp * aWing * aWing;

        vec3 lp = position * sc;
        lp.z += wingZ * sc;

        vec3 worldP = vec3(x, y, z) + rBank * lp.x + fwd * lp.y + uBank * lp.z;
        vWPos = worldP;
        vWNorm = normalize(rBank * normal.x + fwd * normal.y + uBank * normal.z);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldP, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uSun;
      varying float vWing;
      varying float vEgret;
      varying vec3 vWPos;
      varying vec3 vWNorm;

      void main() {
        vec3 N = gl_FrontFacing ? normalize(vWNorm) : -normalize(vWNorm);
        float ndl = max(dot(N, uSun), 0.0);
        vec3 V = normalize(cameraPosition - vWPos);

        // 白鹭：阳光下洁白羽翼+深灰羽尖；飞燕：黛青脊背+微暖浅腹
        vec3 egretCol = mix(vec3(0.95, 0.93, 0.89), vec3(0.22, 0.24, 0.28), smoothstep(0.76, 0.98, vWing));
        vec3 swallowCol = mix(vec3(0.10, 0.13, 0.18), vec3(0.05, 0.06, 0.09), smoothstep(0.3, 0.9, vWing));
        vec3 base = mix(swallowCol, egretCol, vEgret);

        float sunRim = pow(max(dot(-V, uSun), 0.0005), 3.0) * (0.25 + 0.55 * vEgret);
        vec3 col = base * (0.52 + 1.18 * ndl) + vec3(1.0, 0.84, 0.56) * sunRim;

        // 远景飞鸟柔和融入晨曦空气透视，保持自然空间纵深
        float dist = length(vWPos - cameraPosition);
        float fog = 1.0 - exp(-dist * 0.0042);
        col = mix(col, vec3(0.86, 0.78, 0.68), clamp(fog * 0.65, 0.0, 0.72));

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),u=new pu(n,l,r);u.frustumCulled=!1;let d=new K;for(let e=0;e<r;e++)u.setMatrixAt(e,d);return u.instanceMatrix.needsUpdate=!0,{mesh:u,mat:l}}vy();function v8(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function y8(e,t,n,r=8){let i=[],a=[],o=[];for(let o=0;o<=7;o++){let s=o/7,c=e*(1-s)**1.38+t*s,l=n*s**1.35;for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,o=Math.abs(Math.cos(t*r/2)),u=(1-s)*(1-s)*o*n*.24,d=c*(1+(1-s)*(1-s)*o*.14);i.push(Math.cos(t)*d,Math.sin(t)*d,l+u),a.push(e/r*4,s*2)}}let s=r+1;for(let e=0;e<7;e++)for(let t=0;t<r;t++){let n=e*s+t,r=n+1,i=n+s,a=i+1;o.push(n,r,i,r,a,i)}let c=new bc;return c.setAttribute(`position`,new J(i,3)),c.setAttribute(`uv`,new J(a,2)),c.setIndex(o),c.computeVertexNormals(),c}function b8(e,t,n,r){let i=v8(e),a=new ff(1,3),o=a.attributes.position,s=[];for(let e=0;e<11;e++){let e=i()*2-1,t=i()*Math.PI*2,n=Math.sqrt(Math.max(.01,1-e*e));s.push([n*Math.cos(t),n*Math.sin(t),e,.58+i()*.26])}let c=new H;for(let e=0;e<o.count;e++){c.set(o.getX(e),o.getY(e),o.getZ(e));for(let[e,t,n,r]of s){let i=c.x*e+c.y*t+c.z*n;if(i>r){let a=(i-r)*.82;c.x-=e*a,c.y-=t*a,c.z-=n*a}}let i=1+.045*Math.sin(c.z*9.5+c.x*2.5);o.setXYZ(e,c.x*t*i,c.y*n*i,c.z*r*i)}return a.computeVertexNormals(),a}function x8(e,t,n){let r=new bo;r.position.set(-38,48,t);let i=new X({map:e.cliffAlbedo,normalMap:e.cliffNormal,normalScale:new V(1.4,1.4),roughness:.88,color:9343887}),a=new X({map:e.courtyardAlbedo,normalMap:e.courtyardNormal,roughness:.84,color:0x9fa39f}),o=new X({map:e.pineBarkAlbedo,normalMap:e.pineBarkNormal,color:6041380,roughness:.78}),s=new X({color:2502197,roughness:.56,metalness:.14}),c=new X({color:0xffd28e,emissive:new q(0xff8424),emissiveIntensity:1.45,roughness:.42}),l=new Y(b8(301,7.6,6.2,5.4),i);l.position.set(0,0,1.2);let u=new Y(b8(302,4.8,4.2,3.6),i);u.position.set(-5.8,-2.6,.2);let d=new Y(b8(303,4.4,3.8,3.1),i);d.position.set(5.4,2.2,0);let f=new Y(b8(304,3.6,2.8,1.4),i);f.position.set(3.2,-5.2,-.1),r.add(l,u,d,f);let p=new bo;p.position.set(0,0,4.5);let m=new Y(new vd(4.2,4.6,.9,8),a);m.rotation.x=Math.PI/2,m.position.z=.45;let h=new Y(new vd(3.6,3.8,.45,8),a);h.rotation.x=Math.PI/2,h.position.z=1.12,p.add(m,h);let g=new vd(.14,.16,3.2,8);g.rotateX(Math.PI/2);for(let e=0;e<8;e++){let t=e/8*Math.PI*2+Math.PI/8,n=new Y(g,o);n.position.set(Math.cos(t)*2.85,Math.sin(t)*2.85,2.95),p.add(n)}let _=new Y(new hf(2.88,.1,6,8),o);_.position.z=2.05,_.rotation.z=Math.PI/8,p.add(_);let v=new Y(new vd(1.55,1.55,2.3,8),c);v.rotation.x=Math.PI/2,v.position.z=2.68,p.add(v);for(let e of[2.15,2.7,3.25]){let t=new Y(new hf(1.6,.045,5,8),o);t.position.z=e,t.rotation.z=Math.PI/8,p.add(t)}let y=new vd(.036,.036,2.35,5);y.rotateX(Math.PI/2);for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=new Y(y,o);n.position.set(Math.cos(t)*1.59,Math.sin(t)*1.59,2.68),p.add(n)}let b=new Y(y8(4.85,2.15,2.05,8),s);b.position.z=4.25,b.rotation.z=Math.PI/8,p.add(b);let x=new Y(new vd(1.75,1.85,1.35,8),o);x.rotation.x=Math.PI/2,x.position.z=6.25;let S=new Y(new vd(1.8,1.8,.58,8),c);S.rotation.x=Math.PI/2,S.position.z=6.32,p.add(x,S);let C=new Y(y8(3.45,.2,2.45,8),s);C.position.z=6.72,C.rotation.z=Math.PI/8;let w=new Y(new vd(.05,.2,1.35,8),new X({color:0xb89652,metalness:.65,roughness:.35}));if(w.rotation.x=Math.PI/2,w.position.z=9.45,p.add(C,w),!n){let e=new vd(.15,.13,.3,8);e.rotateX(Math.PI/2);let t=new vd(.02,.02,.45,5);t.rotateX(Math.PI/2);for(let n=0;n<4;n++){let r=n/4*Math.PI*2+Math.PI/4,i=Math.cos(r)*3.55,a=Math.sin(r)*3.55,s=new Y(t,o);s.position.set(i,a,4.28);let l=new Y(e,c);l.position.set(i,a,3.96),p.add(s,l)}}return r.add(p),r}function S8(e){let t=-102,n=e(t,54),r=new bo;r.position.set(t,54,n-.8);let i=new X({color:7301216,roughness:.9}),a=new X({color:2502455,roughness:.62}),o=new X({color:0xffdea6,emissive:new q(0xff9c3e),emissiveIntensity:3}),s=0;for(let e=0;e<5;e++){let t=1-e*.13,n=3*t,c=2.6*t,l=new Y(new vd(c*.88,c,n,8),i);if(l.rotation.x=Math.PI/2,l.position.z=s+n*.5,r.add(l),e===0||e===2||e===4){let e=new Y(new vd(c*.92,c*.92,n*.32,8),o);e.rotation.x=Math.PI/2,e.position.z=s+n*.55,r.add(e)}let u=new Y(y8(c*1.65,c*.72,1.45*t,8),a);u.position.z=s+n-.15,r.add(u),s+=n+.55*t}let c=new Y(new vd(.08,.28,3.2,8),new X({color:0xba9650,metalness:.6,roughness:.4}));return c.rotation.x=Math.PI/2,c.position.z=s+1.8,r.add(c),r}function C8(e,t,n){let r=new bo;r.position.set(-10.8,12.6,t+.12),r.rotation.z=.72;let i=new X({map:e.pineBarkAlbedo,normalMap:e.pineBarkNormal,color:7625801,roughness:.88}),a=new X({color:7298632,roughness:.94,side:2}),o=new X({color:0xffe4b3,emissive:new q(0xff9230),emissiveIntensity:3.5}),s=new vd(.68,.46,4.4,10,6,!0,0,Math.PI),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e),r=c.getZ(e),i=n/2.2,a=Math.max(.06,1-i*i*.92),o=i*i*.46;c.setXYZ(e,t*a,n,-Math.abs(r)*(.62+.38*a)+o+.25)}s.computeVertexNormals();let l=new Y(s,i);l.castShadow=!n,l.receiveShadow=!0,r.add(l);let u=new Y(new gd(.62,2.8,.05),i);u.position.z=-.04;let d=new Y(new gd(.95,.28,.05),i);d.position.set(0,.95,.24);let f=new Y(new gd(.92,.28,.05),i);f.position.set(0,-.95,.24),r.add(u,d,f);let p=new vd(.56,.56,1.65,12,1,!0,-Math.PI*.42,Math.PI*.84),m=new Y(p,a);m.position.set(0,-.1,.14),m.castShadow=!n,r.add(m);let h=new Y(new vd(.025,.032,2.8,6),i);h.position.set(.36,.4,.34),h.rotation.set(.12,0,.22);let g=new Y(new vd(.018,.025,1.1,6),i);g.rotation.set(Math.PI/2-.35,0,0),g.position.set(0,1.85,.72);let _=new Y(new mf(.11,8,6),o);return _.position.set(0,2.08,.98),r.add(h,g,_),{group:r,update(e){r.position.z=t+.12+Math.sin(e*1.15)*.032,r.rotation.x=Math.sin(e*.95+.6)*.028,r.rotation.y=Math.cos(e*1.25)*.024}}}function w8(e,t,n){let r=new bo,i=new X({map:e.courtyardAlbedo,normalMap:e.courtyardNormal,normalScale:new V(1.2,1.2),color:0x9aa09a,roughness:.85}),a=new bo,o=2.28;a.position.set(Math.cos(o)*10.15,Math.sin(o)*10.15,0),a.rotation.z=o-Math.PI/2;for(let e=0;e<3;e++){let t=new Y(new gd(2.6-e*.14,.52,.16),i);t.position.set(0,.32+e*.44,-.06-e*.14),t.receiveShadow=!0,t.castShadow=!n,a.add(t)}r.add(a);let s=[2.95,3.22,3.52,1.62,1.32,1.02],c=new gd(.32,.32,.82),l=new mf(.18,8,6);for(let e=0;e<s.length;e++){let t=s[e],a=9.96,o=Math.cos(t)*a,u=Math.sin(t)*a,d=e%2==0?.82:.66,f=new Y(c,i);if(f.scale.z=d/.82,f.position.set(o,u,d*.5),f.rotation.z=t,f.castShadow=!n,f.receiveShadow=!0,r.add(f),e%2==0){let e=new Y(l,i);e.scale.set(1,1,.72),e.position.set(o,u,d+.1),e.castShadow=!n,r.add(e)}if(e===0||e===1||e===3||e===4){let c=s[e+1],l=Math.cos((t+c)*.5)*a,d=Math.sin((t+c)*.5)*a,f=Math.hypot(Math.cos(c)*a-o,Math.sin(c)*a-u),p=new Y(new gd(.2,f*.94,.36),i);p.position.set(l,d,.18),p.rotation.z=(t+c)*.5,p.castShadow=!n,p.receiveShadow=!0,r.add(p)}}let u=v8(2026901),d=new _d(.055,5);d.scale(1.45,.68,1);let f=new X({color:0xffffff,roughness:.72,side:2}),p=n?60:155,m=new pu(d,f,p);m.receiveShadow=!0;let h=new yo,g=new q,_=[9197095,0xa86b2b,7030564,0x997932,6055474];for(let e=0;e<p;e++){let t=u()*Math.PI*2,n=2.8+u()**.68*7.1,r=.65+u()*.95;h.position.set(Math.cos(t)*n,Math.sin(t)*n,.004+u()*.002),h.rotation.set(0,0,u()*Math.PI*2),h.scale.set(r,r,1),h.updateMatrix(),m.setMatrixAt(e,h.matrix),g.setHex(_[Math.floor(u()*_.length)]).offsetHSL((u()-.5)*.03,0,(u()-.5)*.08),m.setColorAt(e,g)}return m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),r.add(m),r}function T8(e,t,n,r){let i=new bo;i.position.set(-86,18,n),i.rotation.z=-1.05;let a=new X({map:e.cliffAlbedo,normalMap:e.cliffNormal,normalScale:new V(1.4,1.4),color:6449254,roughness:.72}),o=new Y(b8(511,3.8,3.2,2.4),a);o.position.set(-3.4,-1.2,.4);let s=new Y(b8(512,3.6,3,2.2),a);s.position.set(3.2,-1,.3),i.add(o,s);let c=new bf({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSun:{value:t.clone().normalize()}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSun;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
                   mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        float f1 = noise(vec2(vUv.x * 13.0, vUv.y * 5.5 + uTime * 2.6));
        float f2 = noise(vec2(vUv.x * 26.0 + 4.1, vUv.y * 10.5 + uTime * 4.2));
        float streaks = smoothstep(0.24, 0.80, f1 * 0.58 + f2 * 0.42);
        float edgeX = pow(max(sin(vUv.x * 3.1415926), 0.0005), 1.45);
        float edgeY = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
        float froth = smoothstep(0.24, 0.0, vUv.y) * 0.65;
        float alpha = clamp((streaks * 0.78 + froth) * edgeX * edgeY, 0.0, 0.88);
        vec3 col = mix(vec3(0.68, 0.80, 0.88), vec3(1.0, 0.96, 0.90), 0.55 + 0.45 * streaks);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),l=new Y(new pf(4.4,11.5),c);l.position.set(-.4,-.8,14.5),l.rotation.set(Math.PI/2-.18,0,0);let u=new Y(new pf(3.8,9.5),c);u.position.set(-1.3,-2.5,4.6),u.rotation.set(Math.PI/2-.22,0,.06);let d=new Y(new pf(2.6,8.8),c);d.position.set(1.6,-2.2,4.3),d.rotation.set(Math.PI/2-.2,0,-.08),i.add(l,u,d);let f=[c];if(!r){let e=new bf({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,fragmentShader:`
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float d = length((vUv - 0.5) * 2.0);
          float w = 0.80 + 0.20 * sin(uTime * 1.5 + vUv.x * 6.0);
          float a = smoothstep(1.0, 0.12, d) * w * 0.36;
          gl_FragColor = vec4(0.92, 0.94, 0.96, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),t=new Y(new pf(16,7.5),e);t.position.set(0,-4,2.5),t.rotation.set(Math.PI/2,0,0);let n=new Y(new pf(9.5,4.8),e);n.position.set(0,-1.6,9.2),n.rotation.set(Math.PI/2,0,0),i.add(t,n),f.push(e)}return{group:i,animated:f}}vy();function E8(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function ex(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,g:n.getContext(`2d`)}}function tx(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453123;return n-Math.floor(n)}function nx(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=tx(n,r),l=tx(n+1,r),u=tx(n,r+1),d=tx(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function rx(e,t,n=3){let r=0,i=.5,a=1;for(let o=0;o<n;o++)r+=nx(e*a,t*a)*i,a*=2.03,i*=.5;return r}function ix(e,t,n=5){let r=0,i=.55,a=1,o=1;for(let s=0;s<n;s++){let n=1-Math.abs(nx(e*a,t*a)*2-1);n=n*n*o,o=Math.max(.18,Math.min(1,n*1.85)),r+=n*i,a*=2.05,i*=.48}return r}function ax(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function ox(e,t,n){if(e<=2)return e;let r=e/t,i=r-Math.floor(r),a=Math.floor(r)+ax(.14,.88,i);return e*(1-n)+a*t*n}var sx=-.22,cx=1.28,lx=new H(Math.cos(cx)*Math.cos(.31),Math.sin(cx)*Math.cos(.31),Math.sin(.31)).normalize(),ux=new H(Math.cos(cx)*14.5,Math.sin(cx)*14.5,7.2);function dx(e,t){let n=Math.hypot(e,t);if(n<=10.2)return 0;let r=e+(rx(e*.018+3.1,t*.018-1.4,3)-.5)*26,i=t+(rx(e*.018-5.2,t*.018+2.7,3)-.5)*26,a=Math.atan2(t,e),o=Math.atan2(Math.sin(a-2.48),Math.cos(a-2.48)),s=1-ax(.66,1.3,Math.abs(o)),c=1-ax(.13,.54,Math.abs(Math.atan2(Math.sin(a-2.34),Math.cos(a-2.34)))),l=ix(r*.0165+2.1,i*.0165-1.7,5),u=ix(r*.042-4.3,i*.042+2.8,4),d=ix(e*.095+1.4,t*.095-3.6,3),f=ix(r*.064+7.2,i*.064-5.1,3),p=.42+1.02*ix(r*.056-1.9,i*.056+4.2,4),m=Math.max(0,l*.62+u*.44)**1.46,h=Math.exp(-(((e+92)**2+(t-12)**2)/920))*(11+21*u+6.5*d)*p,g=Math.exp(-(((e+76)**2+(t+12)**2)/480))*(8.5+15*f+4.5*d),_=Math.exp(-(((e+138)**2+(t-52)**2)/1450))*(16.5+24*m+6.5*d)*(.62+.58*u),v=Math.exp(-(((e+24)**2+(t-96)**2)/980))*(12+22*u+6.5*d)*p,y=Math.exp(-(((e-8)**2+(t-78)**2)/520))*(9+16*f+4.5*d),b=Math.exp(-(((e-24)**2+(t-134)**2)/1580))*(17.5+25*m+6.5*d)*(.62+.58*u),x=Math.exp(-(((e+56)**2+(t-76)**2)/250))*(9+16.5*u+5.5*d)*p,S=Math.exp(-(((e+19.5)**2+(t+9.5)**2)/135))*(2+3.8*d),C=Math.exp(-(((e-8.5)**2+(t-19.5)**2)/140))*(1.9+3.6*d),w=ax(104,175,n)*(1-.72*c)*(8+23*m+7*u),T=ax(172,240,n)*(1-.58*c)*(10+21*l),E=ax(38,124,n)*(1-s)*(5.2+18.5*m+6*f),D=s*(ax(10.2,13.8,n)*(1-ax(72,116,n))),O=ax(10.2,15.5,n)*(w+T+E+d*1.2)+h+g+_+v+y+b+S+C;if((O=O*(1-D*.96)+-2.8*D+x)>3.5&&(O=ox(O,7.2,.24)),n<14.5){let e=ax(10.2,12.6,n)*(.35+.65*s);O=Math.min(O,O*(1-e)+-.94*e)}return O*ax(10.2,11.2,n)}function fx(e){let t=pp.getHandler(`eden-public-scene`)??new _p,n=(e,n={})=>{let r=t.load(e);return n.srgb&&(r.colorSpace=fi),n.wrap!==!1&&(r.wrapS=r.wrapT=ht),n.repeat&&r.repeat.set(n.repeat,n.repeat),r.anisotropy=8,r},r=t.load(`./scene-23dbb0344129b891.jpg`,()=>e?.());r.colorSpace=fi,r.wrapS=ht,r.wrapT=gt,r.minFilter=Ct,r.magFilter=xt;let i=t.load(`./scene-e722dea34ad06c6f.png`);i.colorSpace=fi,i.wrapS=i.wrapT=gt,i.anisotropy=8;let a=t.load(`./scene-5ccdc644e055daa8.png`);a.colorSpace=fi,a.wrapS=a.wrapT=gt,a.anisotropy=8;let o=t.load(`./scene-81f7608f26cc0e96.png`);return o.colorSpace=fi,o.wrapS=o.wrapT=gt,o.anisotropy=8,{courtyardAlbedo:n(`./scene-53d74844c097c06f.jpg`,{srgb:!0,repeat:6.2}),courtyardNormal:n(`./scene-1d73194c86f273fe.jpg`,{repeat:6.2}),courtyardOrm:n(`./scene-395c2a8ca857f2a1.jpg`,{repeat:6.2}),cliffAlbedo:n(`./scene-a08b83c3672b93b3.jpg`,{srgb:!0}),cliffNormal:n(`./scene-e0a06ed327c35fc1.jpg`),cliffOrm:n(`./scene-4867dc112785456d.jpg`),alpineAlbedo:n(`./scene-d76c3a521b2bf9c1.jpg`,{srgb:!0}),alpineNormal:n(`./scene-0687fa55416e2043.jpg`),pineBarkAlbedo:n(`./scene-c6e6e79c0a0e329c.jpg`,{srgb:!0}),pineBarkNormal:n(`./scene-cd373d2ed8e442bb.jpg`),pineBarkOrm:n(`./scene-0cae6c78006140a1.jpg`),pineBranch:i,fernFrond:a,reedPlume:o,skyGolden:r,waterNormals:n(`./scene-f9c798885c1f3b4c.jpg`)}}function px(){let{c:e,g:t}=ex(1024,1024);t.fillStyle=`#d2d9e0`,t.fillRect(0,0,1024,1024);for(let e=0;e<=16;e++){let n=e%4==0?2.1:1.2;t.fillStyle=e%4==0?`#afbac6`:`#c2ccd6`,t.fillRect(e*64-n*.5,0,n,1024),t.fillRect(0,e*64-n*.5,1024,n)}for(let e=0;e<=4;e++)for(let n=0;n<=4;n++)t.fillStyle=`#8594a2`,t.fillRect(e*256-5,n*256-1,10,2),t.fillRect(e*256-1,n*256-5,2,10);let n=new fd(e);return n.colorSpace=fi,n.wrapS=n.wrapT=ht,n.repeat.set(256,256),n.anisotropy=8,n}function mx(e,t,n,r=!1){let i=new bf({side:1,depthWrite:!1,uniforms:{uSkyMap:{value:e},uSun:{value:t.clone().normalize()},uSunAz:{value:n.skyGlowAzimuth},uTime:{value:0},uForIBL:{value:+!!r},uSkyTint:{value:new H(...n.skyTint)},uSkyBright:{value:n.skyBrightness},uNightAmt:{value:n.nightAmt},uRainAmt:{value:n.rainAmt}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uSkyMap;
      uniform vec3 uSun;
      uniform float uSunAz;
      uniform float uTime;
      uniform float uForIBL;
      uniform vec3 uSkyTint;
      uniform float uSkyBright;
      uniform float uNightAmt;
      uniform float uRainAmt;
      varying vec3 vDir;

      const float PI = 3.14159265359;

      float starHash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      void main() {
        vec3 d = normalize(vDir);
        float az = atan(d.y, d.x + 1e-6);
        float elev = asin(clamp(d.z, -0.9999, 0.9999));

        float u = fract((az - uSunAz) / (2.0 * PI) + 0.5 + uTime * 0.0014);
        float eNorm = clamp((elev + 0.025) / 0.92, 0.0005, 1.0);
        float v = clamp(pow(eNorm, 0.76), 0.004, 0.996);

        vec3 texSky = texture2D(uSkyMap, vec2(u, v)).rgb;
        float lum = dot(texSky, vec3(0.2126, 0.7152, 0.0722));
        // 烟雨天去饱和并转为烟青阴云
        vec3 baseSky = mix(texSky, vec3(lum) * vec3(0.86, 0.96, 1.02), uRainAmt * 0.76);
        vec3 col = baseSky * uSkyTint * uSkyBright * (0.94 + 0.52 * smoothstep(0.45, 0.98, lum));

        // 太阳或明月光轮与物理 Mie 光晕
        float sunCos = max(dot(d, uSun), 0.0005);
        vec3 haloCol = mix(vec3(1.0, 0.80, 0.48), vec3(0.68, 0.82, 1.0), uNightAmt);
        vec3 discCol = mix(vec3(1.0, 0.94, 0.82), vec3(0.95, 0.98, 1.0), uNightAmt);
        float rainDamp = 1.0 - uRainAmt * 0.92;
        float aureole = (pow(sunCos, 10.0) * 0.28 + pow(sunCos, 64.0) * 0.48) * rainDamp;
        float disc = pow(sunCos, uNightAmt > 0.5 ? 720.0 : 520.0) * (uForIBL > 0.5 ? 0.30 : (uNightAmt > 0.5 ? 3.0 : 2.6)) * rainDamp;
        col += haloCol * aureole + discCol * disc;

        // 寒江冷月专属：清澈夜空针尖闪烁微星（圆形星点，绝无方块像素！）
        if (uNightAmt > 0.25 && d.z > 0.05 && uForIBL < 0.5) {
          vec2 sc = vec2(az * 72.0, elev * 120.0);
          vec2 sGrid = floor(sc);
          vec2 sF = fract(sc) - 0.5;
          float sh = starHash(sGrid);
          if (sh > 0.965) {
            vec2 off = (vec2(starHash(sGrid + 13.7), starHash(sGrid + 29.3)) - 0.5) * 0.52;
            float starDot = smoothstep(0.16, 0.02, length(sF - off));
            float twinkle = 0.62 + 0.38 * sin(uTime * (2.2 + fract(sh * 91.0) * 3.0) + sh * 40.0);
            float starMask = smoothstep(0.06, 0.25, d.z) * (1.0 - smoothstep(0.35, 0.72, lum)) * uNightAmt;
            col += vec3(0.84, 0.92, 1.0) * starDot * twinkle * starMask * 1.45;
          }
        }

        float below = smoothstep(0.02, -0.22, d.z);
        vec3 dayBelow = mix(vec3(0.76, 0.64, 0.50), vec3(0.24, 0.36, 0.42), smoothstep(-0.02, -0.35, d.z));
        vec3 nightBelow = vec3(0.04, 0.08, 0.14);
        vec3 rainBelow = vec3(0.32, 0.40, 0.44);
        vec3 lowerTint = mix(mix(dayBelow, nightBelow, uNightAmt), rainBelow, uRainAmt);
        col = mix(col, lowerTint, below);
        col = min(col, vec3(4.5));

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),a=new Y(new mf(310,48,28),i);return a.frustumCulled=!1,{mesh:a,mat:i}}function hx(e,t){let n=new bo,r={uTime:{value:0},uRainAmt:{value:0}},i=[],a=new X({map:e.courtyardAlbedo,normalMap:e.courtyardNormal,normalScale:new V(1.18,1.18),roughnessMap:e.courtyardOrm,aoMap:e.courtyardOrm,aoMapIntensity:.72,roughness:.86,metalness:.04,envMapIntensity:1.25});a.onBeforeCompile=e=>{e.uniforms.uTime=r.uTime,e.uniforms.uRainAmt=r.uRainAmt,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorldPosAAA;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWorldPosAAA = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`
        #include <common>
        uniform float uTime;
        uniform float uRainAmt;
        varying vec3 vWorldPosAAA;
        float _h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
        float _n2(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(_h2(i), _h2(i + vec2(1.0, 0.0)), f.x),
                     mix(_h2(i + vec2(0.0, 1.0)), _h2(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        float _fbm2(vec2 p) {
          float v = 0.0, a = 0.5;
          for (int i = 0; i < 4; i++) { v += a * _n2(p); p *= 2.04; a *= 0.5; }
          return v;
        }
        // 雨滴打在青石水洼上扩散的细密同心涟漪
        vec2 _rainRipples(vec2 p, float t) {
          vec2 cell = floor(p * 1.45);
          vec2 f = fract(p * 1.45) - 0.5;
          float h = _h2(cell);
          float ph = fract(t * (0.85 + h * 0.55) + h * 7.3);
          float d = length(f - (vec2(_h2(cell + 3.1), _h2(cell + 7.7)) - 0.5) * 0.45);
          float ring = sin((d - ph * 0.42) * 46.0) * exp(-abs(d - ph * 0.42) * 18.0) * (1.0 - ph);
          return normalize(f + vec2(0.0001)) * ring;
        }
      `).replace(`#include <map_fragment>`,`
        #include <map_fragment>
        float rEdge = length(vWorldPosAAA.xy);
        float macro = _fbm2(vWorldPosAAA.xy * 0.23 + vec2(3.7, -2.1));
        float detailW = _fbm2(vWorldPosAAA.xy * 0.85 - vec2(1.4, 5.2));
        diffuseColor.rgb *= mix(0.78, 1.18, macro * 0.72 + detailW * 0.28);

        float rimMoss = smoothstep(7.2, 10.1, rEdge) * smoothstep(0.38, 0.74, detailW);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.075, 0.155, 0.055), rimMoss * 0.65);

        float pNoise = _fbm2(vWorldPosAAA.xy * 0.36 + vec2(-5.4, 4.1));
        float pRing = smoothstep(2.1, 4.4, rEdge) * (1.0 - smoothstep(9.3, 10.2, rEdge));
        float wetMask = clamp(smoothstep(0.54, 0.66, pNoise) * pRing + uRainAmt * 0.88, 0.0, 1.0);
        diffuseColor.rgb *= mix(1.0, 0.52, wetMask);
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        {
          float rEdgeR = length(vWorldPosAAA.xy);
          float pNoiseR = _fbm2(vWorldPosAAA.xy * 0.36 + vec2(-5.4, 4.1));
          float pRingR = smoothstep(2.1, 4.4, rEdgeR) * (1.0 - smoothstep(9.3, 10.2, rEdgeR));
          float wetR = clamp(smoothstep(0.54, 0.66, pNoiseR) * pRingR + uRainAmt * 0.85, 0.0, 1.0);
          float pudR = clamp(smoothstep(0.61, 0.70, pNoiseR) * pRingR + uRainAmt * smoothstep(0.42, 0.62, pNoiseR) * 0.78, 0.0, 1.0);
          roughnessFactor = mix(roughnessFactor, 0.24, wetR * 0.78);
          roughnessFactor = mix(roughnessFactor, 0.11, pudR);
        }
      `).replace(`#include <normal_fragment_maps>`,`
        #include <normal_fragment_maps>
        {
          float rEdgeN = length(vWorldPosAAA.xy);
          float pNoiseN = _fbm2(vWorldPosAAA.xy * 0.36 + vec2(-5.4, 4.1));
          float pRingN = smoothstep(2.1, 4.4, rEdgeN) * (1.0 - smoothstep(9.3, 10.2, rEdgeN));
          float pudN = clamp(smoothstep(0.61, 0.70, pNoiseN) * pRingN + uRainAmt * smoothstep(0.42, 0.62, pNoiseN) * 0.78, 0.0, 1.0);
          float rip = sin(vWorldPosAAA.x * 16.0 + uTime * 2.2) * cos(vWorldPosAAA.y * 14.0 - uTime * 1.8) * 0.012;
          vec2 rainR = uRainAmt > 0.02 ? (_rainRipples(vWorldPosAAA.xy, uTime) + _rainRipples(vWorldPosAAA.xy + vec2(3.7, -2.4), uTime + 0.5)) * 0.14 * uRainAmt : vec2(0.0);
          vec3 flatN = normalize(vec3(rip + rainR.x, -rip + rainR.y, 1.0));
          normal = normalize(mix(normal, normalize(vNormal) + flatN * 0.12, pudN * 0.90));
        }
      `)};let o=new _d(10.25,96);o.setAttribute(`uv1`,o.attributes.uv);let s=new Y(o,a);s.position.z=0,s.receiveShadow=!0,n.add(s);let c=new X({map:e.cliffAlbedo,normalMap:e.cliffNormal,normalScale:new V(1,1),roughness:.82,color:9344407}),l=new hf(10.22,.16,10,96);l.scale(1,1,.55);let u=new Y(l,c);u.position.z=-.055,u.receiveShadow=!0,u.castShadow=!t,n.add(u);let d=new vd(10.34,11.15,.82,72,1,!1);d.rotateX(Math.PI/2);let f=new X({map:e.cliffAlbedo,normalMap:e.cliffNormal,color:6055011,roughness:.76}),p=new Y(d,f);p.position.z=-.46,p.receiveShadow=!0,n.add(p);let m=new X({map:e.cliffAlbedo,normalMap:e.cliffNormal,color:0x9aa09a,roughness:.86}),h=new X({color:0xffd79e,emissive:new q(0xff9436),emissiveIntensity:3.6,roughness:.35}),g=(e,n,r)=>{let a=new bo;a.position.set(e,n,0);let o=new Y(new vd(.36,.44,.14,6),m);o.rotation.x=Math.PI/2,o.position.z=.07;let s=new Y(new vd(.24,.32,.14,6),m);s.rotation.x=Math.PI/2,s.position.z=.21;let c=new Y(new vd(.115,.145,.78,8),m);c.rotation.x=Math.PI/2,c.position.z=.66;let l=new Y(new vd(.32,.2,.13,6),m);l.rotation.x=Math.PI/2,l.position.z=1.11;let u=new Y(new vd(.165,.165,.3,6),h);u.rotation.x=Math.PI/2,u.position.z=1.32;for(let e=0;e<6;e++){let t=e/6*Math.PI*2,n=new Y(new vd(.022,.024,.32,6),m);n.rotation.x=Math.PI/2,n.position.set(Math.cos(t)*.21,Math.sin(t)*.21,1.32),a.add(n)}let d=new Y(new yd(.46,.24,6),m);d.rotation.x=Math.PI/2,d.position.z=1.59;let f=new Y(new mf(.065,10,8),m);if(f.position.z=1.74,a.add(o,s,c,l,u,d,f),a.traverse(e=>{e.isMesh&&(e.castShadow=!t,e.receiveShadow=!0)}),r&&!t){let e=new om(0xffa042,2.4,9.5,1.7);e.position.set(0,0,1.34),a.add(e),i.push(e)}return a};n.add(g(-9.35,2.75,!0)),n.add(g(-4.15,8.85,!0));let _=new X({map:e.pineBarkAlbedo,normalMap:e.pineBarkNormal,color:9337965,roughness:.92});for(let[e,r,i,a,o]of[[-1.4,11.45,.92,.07,-.05],[.2,12.15,.74,-.06,.08],[-.5,12.85,.56,.04,.06]]){let s=new Y(new vd(.085,.11,i+1.1,10),_);s.rotation.set(Math.PI/2+a,o,0),s.position.set(e,r,sx+i*.5-.52),s.castShadow=!t,s.receiveShadow=!0,n.add(s)}return{group:n,uniformsRef:r,lanternLights:i}}function gx(e,t,n){let r=n?512:1024,i=new ga(r,r,{type:an,minFilter:xt,magFilter:xt}),a=new wc,o=new H,s=new H,c=new H,l=new K,u=new H(0,0,-1),d=new G,f=new H,p=new H,m=new G,h=new K,g=new im,_=new bf({transparent:!0,uniforms:{uTime:{value:0},uMirror:{value:i.texture},uNormalMap:{value:e.waterNormals},uTextureMatrix:{value:h},uSun:{value:t.clone().normalize()},uEye:{value:new H},uRainAmt:{value:0},uDeep:{value:new q(730669)},uShallow:{value:new q(2052684)},uHorizonWarm:{value:new q(0xdca874)},uHorizonCool:{value:new q(8955064)}},vertexShader:`
      uniform mat4 uTextureMatrix;
      varying vec4 vMirrorCoord;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vMirrorCoord = uTextureMatrix * wp;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform sampler2D uMirror;
      uniform sampler2D uNormalMap;
      uniform vec3 uSun;
      uniform vec3 uEye;
      uniform float uRainAmt;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uHorizonWarm;
      uniform vec3 uHorizonCool;
      varying vec4 vMirrorCoord;
      varying vec3 vWorldPos;

      float _wh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      vec2 lakeRainRing(vec2 p, float t) {
        vec2 c = floor(p * 0.92);
        vec2 f = fract(p * 0.92) - 0.5;
        float h = _wh(c);
        float ph = fract(t * (0.9 + h * 0.5) + h * 9.1);
        float d = length(f - (vec2(_wh(c + 4.3), _wh(c + 8.7)) - 0.5) * 0.45);
        float ring = sin((d - ph * 0.44) * 42.0) * exp(-abs(d - ph * 0.44) * 16.0) * (1.0 - ph);
        return normalize(f + vec2(0.0001)) * ring;
      }

      vec3 sampleRippleNormal(vec2 p, float t) {
        vec3 n1 = texture2D(uNormalMap, p * 0.042 + vec2(t * 0.018, t * 0.012)).xyz * 2.0 - 1.0;
        vec3 n2 = texture2D(uNormalMap, p * 0.088 + vec2(-t * 0.014, t * 0.022)).xyz * 2.0 - 1.0;
        vec3 n3 = texture2D(uNormalMap, p * 0.210 + vec2(t * 0.026, -t * 0.019)).xyz * 2.0 - 1.0;
        vec3 n = n1 * 0.52 + n2 * 0.34 + n3 * 0.14;
        vec2 rr = uRainAmt > 0.02 ? (lakeRainRing(p, t) + lakeRainRing(p + vec2(5.1, -3.3), t + 0.48)) * 0.26 * uRainAmt : vec2(0.0);
        return normalize(vec3(n.xy * 0.34 + rr, 1.0));
      }

      void main() {
        vec2 p = vWorldPos.xy;
        float dist = length(vWorldPos - uEye);
        float rFromCenter = length(p);

        vec3 N = sampleRippleNormal(p, uTime);
        float detailFade = 1.0 - smoothstep(40.0, 195.0, dist);
        N = normalize(mix(vec3(0.0, 0.0, 1.0), N, 0.35 + 0.65 * detailFade));

        vec3 V = normalize(uEye - vWorldPos);
        float ndv = clamp(dot(N, V), 0.001, 0.999);
        float fresnel = 0.04 + 0.94 * pow(max(1.0 - ndv, 0.0005), 4.4);

        vec2 projUv = vMirrorCoord.xy / max(0.0001, vMirrorCoord.w);
        vec2 distort = N.xy * (0.018 + 0.38 / (dist + 5.5)) * (0.35 + 0.65 * detailFade);
        vec2 reflUv = clamp(projUv + distort, vec2(0.004), vec2(0.996));
        vec3 reflCol = clamp(texture2D(uMirror, reflUv).rgb, vec3(0.0), vec3(4.5));

        float shoreT = smoothstep(10.6, 26.0, rFromCenter);
        vec3 bodyCol = mix(uShallow, uDeep, shoreT);
        float sss = pow(max(dot(V, -uSun), 0.0005), 3.0) * (1.0 - shoreT * 0.65) * 0.22;
        bodyCol += vec3(0.14, 0.42, 0.36) * sss;

        vec3 col = mix(bodyCol, reflCol * 0.96, clamp(fresnel * 1.06, 0.08, 0.96));

        vec3 H = normalize(uSun + V);
        float ndh = max(dot(N, H), 0.0005);
        float glintTight = pow(ndh, 520.0) * 3.2;
        float glintBroad = pow(ndh, 56.0) * 0.32;
        col += vec3(1.0, 0.86, 0.56) * (glintTight + glintBroad);

        float shoreBand = 1.0 - smoothstep(10.35, 11.75, rFromCenter);
        float foamWave = sin(rFromCenter * 10.5 - uTime * 2.1 + N.x * 14.0) * 0.5 + 0.5;
        float foam = shoreBand * smoothstep(0.42, 0.85, foamWave) * 0.45;
        col = mix(col, vec3(0.92, 0.90, 0.85), foam);

        vec3 viewDir = normalize(vWorldPos - uEye);
        float sunGlow = pow(max(dot(viewDir, uSun), 0.0005), 3.2);
        vec3 fogCol = mix(uHorizonCool, uHorizonWarm, 0.32 + 0.68 * sunGlow);
        float fogAmt = 1.0 - exp(-dist * 0.0056);
        col = mix(col, fogCol, clamp(fogAmt * 0.84, 0.0, 0.90));
        col = min(col, vec3(4.5));

        float alpha = smoothstep(10.25, 10.75, rFromCenter) * clamp(0.88 + 0.12 * fresnel, 0.0, 0.99);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),v=new Y(new pf(420,420),_);v.position.set(0,0,sx),v.userData.isAAAWater=!0;let y=!1;return v.onBeforeRender=(e,t,n)=>{if(y||!(n instanceof im)||(s.setFromMatrixPosition(v.matrixWorld),c.setFromMatrixPosition(n.matrixWorld),c.z<=s.z+.03)||(l.extractRotation(v.matrixWorld),o.set(0,0,1).applyMatrix4(l),f.subVectors(s,c),f.dot(o)>0))return;f.reflect(o).negate().add(s),l.extractRotation(n.matrixWorld),u.set(0,0,-1).applyMatrix4(l).add(c),p.subVectors(s,u).reflect(o).negate().add(s),g.position.copy(f),g.up.set(0,1,0).applyMatrix4(l).reflect(o),g.lookAt(p),g.far=n.far,g.updateMatrixWorld(),g.projectionMatrix.copy(n.projectionMatrix),h.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),h.multiply(g.projectionMatrix),h.multiply(g.matrixWorldInverse),a.setFromNormalAndCoplanarPoint(o,s),a.applyMatrix4(g.matrixWorldInverse),d.set(a.normal.x,a.normal.y,a.normal.z,a.constant);let r=g.projectionMatrix;m.x=(Math.sign(d.x)+r.elements[8])/r.elements[0],m.y=(Math.sign(d.y)+r.elements[9])/r.elements[5],m.z=-1,m.w=(1+r.elements[10])/r.elements[14],d.multiplyScalar(2/d.dot(m)),r.elements[2]=d.x,r.elements[6]=d.y,r.elements[10]=d.z+1,r.elements[14]=d.w,_.uniforms.uEye.value.copy(c);let b=e.getRenderTarget(),x=e.xr.enabled,S=e.shadowMap.autoUpdate,C=e.toneMapping;y=!0,v.visible=!1,e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.toneMapping=0,e.setRenderTarget(i),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,g),v.visible=!0,y=!1,e.toneMapping=C,e.xr.enabled=x,e.shadowMap.autoUpdate=S,e.setRenderTarget(b)},{mesh:v,mat:_,renderTarget:i}}function _x(e,t,n){let r=n?160:300,i=n?72:124,a=r+1,o=(i+1)*a,s=10.2,c=235.8,l=Math.PI*2,u=new Float32Array(o),d=new Float32Array(o*3),f=new Float32Array(o*3),p=new Float32Array(o),m=new Float32Array(o);for(let e=0;e<=i;e++){let t=s+c*(e/i)**1.58,n=Math.max(.32,t*.0055);for(let i=0;i<=r;i++){let o=(i===r?0:i/r)*l,s=Math.cos(o)*t,c=Math.sin(o)*t,p=dx(s,c),m=e*a+i;u[m]=p,d[m*3+0]=s,d[m*3+1]=c,d[m*3+2]=p;let h=(dx(s+n,c)-dx(s-n,c))/(2*n),g=(dx(s,c+n)-dx(s,c-n))/(2*n),_=-h,v=-g,y=1/Math.hypot(_,v,1);f[m*3+0]=_*y,f[m*3+1]=v*y,f[m*3+2]=+y}}let h=(e,t)=>{let n=Math.hypot(e,t);if(n<=s||n>=246)return 0;let o=((n-s)/c)**.6329113924050632*i,d=Math.atan2(t,e);d<0&&(d+=l);let f=d/l*r,p=Math.min(i-1,Math.max(0,o|0)),m=Math.min(r-1,Math.max(0,f|0)),h=o-p,g=f-m,_=p*a+m,v=u[_]+(u[_+1]-u[_])*g;return v+(u[_+a]+(u[_+a+1]-u[_+a])*g-v)*h},g=t.x,_=t.y,v=Math.max(.22,t.z+.09),y=[3,7,13,22,35,52,74,102,136],b=[[1,0],[-1,0],[0,1],[0,-1],[.707,.707],[-.707,-.707]];for(let e=0;e<o;e++){let t=d[e*3+0],n=d[e*3+1],r=u[e];if(r<=-1.02){p[e]=.55,m[e]=.7;continue}let i=0;for(let e=0;e<y.length;e++){let a=y[e],o=r+a*v,s=(h(t+a*g,n+a*_)-o)/(a*.22+1.5);s>i&&(i=s)}p[e]=Math.max(.08,Math.min(1,1-i*.95));let a=0;for(let e=0;e<b.length;e++){let[i,o]=b[e],s=h(t+i*9,n+o*9),c=h(t+i*24,n+o*24),l=Math.max(0,(s-r)/9),u=Math.max(0,(c-r)/24);a+=Math.min(1,Math.max(l,u)*1.15)}m[e]=Math.max(.28,Math.min(1,1-a/b.length*.72))}let x=[];for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=e*a+t,r=n+1,i=n+a,o=i+1;x.push(n,i,r,r,i,o)}let S=new bc;S.setAttribute(`position`,new oc(d,3)),S.setAttribute(`normal`,new oc(f,3)),S.setAttribute(`aSunVis`,new oc(p,1)),S.setAttribute(`aSkyAO`,new oc(m,1)),S.setIndex(x);let C=new bf({uniforms:{uRockMap:{value:e.cliffAlbedo},uRockNormal:{value:e.cliffNormal},uAlpineMap:{value:e.alpineAlbedo},uAlpineNormal:{value:e.alpineNormal},uSun:{value:t.clone().normalize()},uSunCol:{value:new H(2.55,1.72,1.02)},uFogScale:{value:1},uWaterLevel:{value:sx},uHazeWarm:{value:new q(0xdcb488)},uHazeCool:{value:new q(7179432)}},vertexShader:`
      attribute float aSunVis;
      attribute float aSkyAO;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vSunVis;
      varying float vSkyAO;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vSunVis = aSunVis;
        vSkyAO = aSkyAO;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uRockMap;
      uniform sampler2D uRockNormal;
      uniform sampler2D uAlpineMap;
      uniform sampler2D uAlpineNormal;
      uniform vec3 uSun;
      uniform vec3 uSunCol;
      uniform float uFogScale;
      uniform float uWaterLevel;
      uniform vec3 uHazeWarm;
      uniform vec3 uHazeCool;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vSunVis;
      varying float vSkyAO;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
                   mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.08; a *= 0.5; }
        return v;
      }

      vec3 triplanar(sampler2D s, vec3 p, vec3 w, float scale) {
        vec3 cx = texture2D(s, p.yz * scale).rgb;
        vec3 cy = texture2D(s, p.xz * scale).rgb;
        vec3 cz = texture2D(s, p.xy * scale).rgb;
        return cx * w.x + cy * w.y + cz * w.z;
      }

      void main() {
        vec3 n = normalize(vNormal);
        vec3 p = vWorldPos;
        float z = p.z;
        float dist = length(p.xy - cameraPosition.xy);

        vec3 tw = pow(max(abs(n), vec3(0.0005)), vec3(4.0));
        tw /= max(tw.x + tw.y + tw.z, 0.0001);

        // 1) 峭壁岩石层：三平面双尺度写实喀斯特岩壁 + 水平沉积岩理
        vec3 rockA = triplanar(uRockMap, p, tw, 0.085);
        vec3 rockB = triplanar(uRockMap, p + vec3(17.3, -9.1, 5.4), tw, 0.022);
        float strataBand = 0.82 + 0.34 * sin(z * 0.88 + fbm(p.xy * 0.055) * 5.6);
        vec3 rockCol = mix(rockA, rockB, smoothstep(55.0, 165.0, dist) * 0.50) * (0.80 + 0.38 * rockB) * strataBand;

        // 2) 高山松林断崖航拍实景层（真实数千棵针叶树冠+裸岩细节，彻底告别平滑程序化绿坡！）
        vec3 alpA = triplanar(uAlpineMap, p, tw, 0.052);
        vec3 alpB = triplanar(uAlpineMap, p + vec3(-13.7, 21.4, -4.2), tw, 0.017);
        float macroTint = fbm(p.xy * 0.024 + vec2(4.1, -3.2));
        vec3 forestCol = mix(alpA, alpA * (0.68 + 0.65 * alpB), 0.55) * mix(vec3(0.84, 0.90, 0.86), vec3(1.12, 1.06, 0.92), macroTint);

        // 3) 锐利法线混合：绝壁切出刀削岩纹，林坡雕出起伏树冠肌理！
        vec3 rnCliff = triplanar(uRockNormal, p, tw, 0.085) * 2.0 - 1.0;
        vec3 rnMacro = triplanar(uRockNormal, p + vec3(11.0, -7.0, 3.0), tw, 0.024) * 2.0 - 1.0;
        vec3 rnAlp = triplanar(uAlpineNormal, p, tw, 0.052) * 2.0 - 1.0;

        float slope = clamp(n.z, 0.0, 1.0);
        float canopyVar = fbm(p.xy * 0.14 + vec2(z * 0.04, -z * 0.04));
        float forestMask = smoothstep(0.46, 0.78, slope + (canopyVar - 0.50) * 0.28)
                         * smoothstep(uWaterLevel + 0.45, uWaterLevel + 2.2, z);

        float detailWeight = 1.0 - smoothstep(185.0, 265.0, dist);
        vec3 nRock = normalize(n + vec3(rnCliff.x + rnMacro.x * 0.72, rnCliff.y + rnMacro.y * 0.72, rnCliff.z * 0.25) * (0.95 * detailWeight));
        vec3 nForest = normalize(n + vec3(rnAlp.x + rnMacro.x * 0.35, rnAlp.y + rnMacro.y * 0.35, rnAlp.z * 0.20) * (0.82 * detailWeight));
        vec3 nDetail = normalize(mix(nRock, nForest, forestMask));

        vec3 albedo = mix(rockCol * 0.88, forestCol * 0.92, forestMask);

        // 临水湿石暗带
        float wetShore = 1.0 - smoothstep(uWaterLevel - 0.1, uWaterLevel + 1.05, z);
        albedo *= mix(1.0, 0.38, wetShore);

        // 72° 黄金侧逆光 + 真实光线步进地形自阴影（vSunVis）+ 峡谷 AO（vSkyAO）！
        // 让远方每一座山崖都清晰浮现受光金面与深蓝冷影，彻底消灭平淡雾蒙纸片山！
        float ndl = max(dot(nDetail, uSun), 0.0) * vSunVis;
        float hemi = 0.5 + 0.5 * nDetail.z;
        vec3 sunLight = uSunCol * ndl;
        vec3 skyFill = mix(vec3(0.08, 0.14, 0.24), vec3(0.28, 0.44, 0.66), hemi) * (0.88 * vSkyAO);
        vec3 col = albedo * (sunLight + skyFill);

        // 极清透 3A 空气透视（烟雨天按 uFogScale 自然加浓山间水雾）
        vec3 viewDir = normalize(p - cameraPosition);
        float sunScatter = pow(max(dot(viewDir, uSun), 0.0005), 4.0);
        vec3 aerialCol = mix(uHazeCool, uHazeWarm, 0.20 + 0.80 * sunScatter);
        float distFog = 1.0 - exp(-dist * 0.0024 * uFogScale);
        float valleyMist = exp(-max(0.0, z - uWaterLevel) * (0.24 / max(0.5, uFogScale))) * smoothstep(45.0, 145.0, dist) * (0.30 * uFogScale);
        float totalFog = clamp(distFog * 0.56 + valleyMist, 0.0, 0.82);
        col = mix(col, aerialCol, totalFog);
        col = min(col, vec3(4.0));

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),w=new Y(S,C);return w.receiveShadow=!0,{mesh:w,mat:C}}function vx(e,t){let n=new bo,r=[],i;if(!t){i=new bf({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float horiz = pow(max(sin(vUv.x * 3.1415926), 0.0005), 2.6);
          float vert = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
          float shimmer = 0.85 + 0.15 * sin(uTime * 0.45 + vUv.x * 7.0);
          float alpha = horiz * vert * shimmer * 0.052 * uOpacity;
          vec3 col = mix(vec3(1.0, 0.72, 0.36), vec3(1.0, 0.90, 0.68), vUv.y);
          gl_FragColor = vec4(col * alpha, alpha);
        }
      `}),r.push(i);for(let[e,t,r,a,o,s]of[[-46,68,17,26,56,.42],[-58,56,15,22,50,.48],[-32,76,19,30,60,.36],[-68,44,14,20,46,.55]]){let c=new Y(new pf(a,o),i);c.position.set(e,t,r),c.rotation.set(Math.PI/2-.12,.42,s),n.add(c)}}let a=new bf({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSun:{value:e.clone().normalize()},uOpacity:{value:1}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWPos;
      varying vec3 vWNorm;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vWNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSun;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vWPos;
      varying vec3 vWNorm;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
                   mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        float n = noise(vUv * vec2(4.0, 2.0) + vec2(uTime * 0.024, 0.0)) * 0.65
                + noise(vUv * vec2(8.5, 4.0) - vec2(uTime * 0.016, 1.7)) * 0.35;
        float env = pow(max(0.0005, sin(vUv.x * 3.14159) * sin(vUv.y * 3.14159)), 1.65);
        vec3 vd = normalize(vWPos - cameraPosition);
        // 掠角淡出，杜绝侧面斜视雾片时出现硬条带！
        float facing = smoothstep(0.12, 0.55, abs(dot(normalize(vWNorm), vd)));
        float alpha = clamp(smoothstep(0.36, 0.82, n) * env * facing * 0.16 * uOpacity, 0.0, 0.42);
        float sunAmt = pow(max(dot(vd, uSun), 0.0005), 3.0);
        vec3 col = mix(vec3(0.76, 0.85, 0.92), vec3(1.0, 0.84, 0.64), 0.35 + 0.65 * sunAmt);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});r.push(a);let o=[[-76,36,3.8,84,14,.72],[-40,82,4.5,96,16,.34],[-108,64,6.8,130,20,.56],[-10,102,5.6,102,16,-.18]];for(let e=0;e<(t?2:o.length);e++){let[t,r,i,s,c,l]=o[e],u=new Y(new pf(s,c),a);u.position.set(t,r,i),u.rotation.set(Math.PI/2,0,l),n.add(u)}let s=E8(42077),c=t?60:170,l=new Float32Array(c*3),u=new Float32Array(c);for(let e=0;e<c;e++){let t=s()*Math.PI*2,n=1.4+s()*12.5;l[e*3+0]=Math.cos(t)*n,l[e*3+1]=Math.sin(t)*n,l[e*3+2]=.25+s()*3.8,u[e]=s()*6.283}let d=new bc;d.setAttribute(`position`,new oc(l,3)),d.setAttribute(`aSeed`,new oc(u,1));let f=new bf({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:{value:0}},vertexShader:`
      uniform float uTime;
      attribute float aSeed;
      varying float vGlow;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.32 + aSeed) * 0.45;
        p.y += cos(uTime * 0.26 + aSeed * 1.3) * 0.45;
        p.z += sin(uTime * 0.48 + aSeed * 2.1) * 0.22;
        vGlow = 0.45 + 0.55 * sin(uTime * 1.4 + aSeed * 3.7);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(24.0 / max(1.0, -mv.z), 1.8, 5.5);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying float vGlow;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.05, d) * vGlow * 0.42;
        gl_FragColor = vec4(1.0, 0.86, 0.55, a);
      }
    `});return r.push(f),n.add(new ud(d,f)),{group:n,animated:r,rayMat:i,mistMat:a}}function yx(e,t,n){let r=new bo,i=by[t],a=new H(Math.cos(i.sunAzimuth)*Math.cos(i.sunElev),Math.sin(i.sunAzimuth)*Math.cos(i.sunElev),Math.sin(i.sunElev)).normalize(),o=mx(e.skyGolden,a,i,!1);r.add(o.mesh);let s=hx(e,n);r.add(s.group),r.add(w8(e,sx,n));let c=_x(e,lx,n);r.add(c.mesh),r.add(x8(e,sx,n)),r.add(S8(dx));let l=T8(e,a,sx,n);r.add(l.group);let u=C8(e,sx,n);r.add(u.group);let d=gx(e,a,n);r.add(d.mesh),r.add(d8(e,dx,sx,n));let f=m8(e,dx,a,sx,n);r.add(f.group);let p=h8(e,dx,sx,a,n);r.add(p.group);let m=_8(a,n);r.add(m.mesh);let h=vx(a,n);r.add(h.group);let g=Sy(n);r.add(g.mesh);let _=Cy(n);return r.add(_.mesh),{group:r,handles:{skyMat:o.mat,waterMat:d.mat,mountainMat:c.mat,birdsMat:m.mat,rainMesh:g.mesh,rainMat:g.mat,firefliesMesh:_.mesh,firefliesMat:_.mat,courtyardRainUniform:s.uniformsRef.uRainAmt,lanternLights:s.lanternLights,rayMat:h.rayMat,mistMat:h.mistMat},animated:[o.mat,d.mat,m.mat,g.mat,_.mat,...l.animated,...p.animated,...h.animated],timeUniforms:[s.uniformsRef.uTime,f.uniformsRef.uTime,p.uniformsRef.uTime],tickHooks:[e=>u.update(e)],waterRT:d.renderTarget}}function bx(){let e=new bo,t=new Y(new pf(1024,1024),new Sf({map:px()}));return t.name=`gridFloor`,t.receiveShadow=!0,e.add(t),e}function xx(e,t,n){let r=new ts;if(e===`shanshui`&&n){let e=by[t],i=new H(Math.cos(e.sunAzimuth)*Math.cos(e.sunElev),Math.sin(e.sunAzimuth)*Math.cos(e.sunElev),Math.sin(e.sunElev)).normalize(),{mesh:a}=mx(n.skyGolden,i,e,!0);r.add(a);let o=new Y(new _d(180,24),new al({color:e.hemiGround}));o.position.z=-3,r.add(o)}else{r.background=new q(0xdde4eb);let e=new Y(new mf(20,16,12),new al({color:0xe6edf4,side:1})),t=new Y(new pf(12,12),new al({color:0xffffff}));t.position.set(4,-3,9),t.lookAt(0,0,0),r.add(e,t)}return r}function Sx(e,t){let n=new Set,r=new Set,i=new Set;e.traverse(e=>{let a=e;a.geometry&&n.add(a.geometry);let o=Array.isArray(a.material)?a.material:a.material?[a.material]:[];for(let e of o){r.add(e);for(let n of Object.values(e))n instanceof ma&&(!t||!t.has(n))&&i.add(n)}}),i.forEach(e=>e.dispose()),r.forEach(e=>e.dispose()),n.forEach(e=>e.dispose())}var Cx=class{constructor(e=`shanshui`,t=!1,n=`morning`){$(this,`scene`,new ts),$(this,`hemi`,new yp(0xb8d9f8,6708044,1.08)),$(this,`sun`,new lm(0xffd69e,2.55)),$(this,`bounce`,new lm(0xfff1df,1.05)),$(this,`preset`,`shanshui`),$(this,`mood`,`morning`),$(this,`lite`,!1),$(this,`world`,new bo),$(this,`gridFloor`,void 0),$(this,`shanshui`,void 0),$(this,`animated`,[]),$(this,`timeUniforms`,[]),$(this,`tickHooks`,[]),$(this,`waterRT`,void 0),$(this,`renderer`,void 0),$(this,`envRT`,void 0),$(this,`sharedTex`,void 0),$(this,`sharedTexSet`,new Set),$(this,`sunOffset`,ux.clone()),$(this,`t0`,performance.now()),this.preset=e,this.lite=t,this.mood=n,this.hemi.position.set(0,0,18);let r=this.sun;r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.bias=-22e-5,r.shadow.normalBias=.008,r.shadow.radius=3.2,Object.assign(r.shadow.camera,{near:.5,far:54,left:-5.4,right:5.4,bottom:-5.4,top:5.4}),this.bounce.position.set(9,-7,6.5),this.scene.add(r,r.target,this.hemi,this.bounce,this.world),this.rebuild()}ensureTextures(){return this.sharedTex||(this.sharedTex=fx(()=>{this.preset===`shanshui`&&this.bakeEnvironment()}),Object.values(this.sharedTex).forEach(e=>this.sharedTexSet.add(e))),this.sharedTex}attachRenderer(e){this.renderer=e,this.applyRendererTone(),this.bakeEnvironment()}applyRendererTone(){this.renderer&&(this.preset===`shanshui`?(this.renderer.toneMapping=4,this.renderer.toneMappingExposure=by[this.mood].exposure):(this.renderer.toneMapping=7,this.renderer.toneMappingExposure=.96))}setMood(e){this.mood===e&&this.shanshui||(this.mood=e,this.preset===`shanshui`&&(this.applyMoodToScene(),this.applyRendererTone(),this.bakeEnvironment()))}getMoodConfig(){return by[this.mood]}applyMoodToScene(){let e=by[this.mood],t=new H(Math.cos(e.sunAzimuth)*Math.cos(e.sunElev),Math.sin(e.sunAzimuth)*Math.cos(e.sunElev),Math.sin(e.sunElev)).normalize();this.hemi.color.setHex(e.hemiSky),this.hemi.groundColor.setHex(e.hemiGround),this.hemi.intensity=e.hemiIntensity,this.sun.color.setHex(e.sunColor),this.sun.intensity=e.sunIntensity,this.bounce.color.setHex(e.bounceColor),this.bounce.intensity=e.bounceIntensity,this.sunOffset.set(Math.cos(e.sunAzimuth)*14.5,Math.sin(e.sunAzimuth)*14.5,Math.max(4.8,Math.sin(e.sunElev)*23));let n=this.shanshui;if(!n)return;n.skyMat.uniforms.uSun.value.copy(t),n.skyMat.uniforms.uSunAz.value=e.skyGlowAzimuth,n.skyMat.uniforms.uSkyTint.value.set(...e.skyTint),n.skyMat.uniforms.uSkyBright.value=e.skyBrightness,n.skyMat.uniforms.uNightAmt.value=e.nightAmt,n.skyMat.uniforms.uRainAmt.value=e.rainAmt,n.waterMat.uniforms.uSun.value.copy(t),n.waterMat.uniforms.uRainAmt.value=e.rainAmt,n.waterMat.uniforms.uDeep.value.setHex(e.waterDeep),n.waterMat.uniforms.uShallow.value.setHex(e.waterShallow),n.waterMat.uniforms.uHorizonWarm.value.setHex(e.waterWarm),n.waterMat.uniforms.uHorizonCool.value.setHex(e.waterCool),n.mountainMat.uniforms.uSun.value.copy(t),n.mountainMat.uniforms.uSunCol.value.set(...e.sunColorShader),n.mountainMat.uniforms.uHazeWarm.value.setHex(e.hazeWarm),n.mountainMat.uniforms.uHazeCool.value.setHex(e.hazeCool),n.mountainMat.uniforms.uFogScale.value=e.fogScale,n.birdsMat.uniforms.uSun.value.copy(t),n.courtyardRainUniform.value=e.rainAmt,n.rainMesh.visible=e.rainAmt>.05,n.rainMat.uniforms.uIntensity.value=e.rainAmt;let r=this.mood===`moonlight`?1:this.mood===`sunset`?.35:0;n.firefliesMesh.visible=r>.05,n.firefliesMat.uniforms.uIntensity.value=r,n.rayMat&&(n.rayMat.uniforms.uOpacity.value=e.rayOpacity),n.mistMat.uniforms.uOpacity.value=e.mistOpacity,n.mistMat.uniforms.uSun.value.copy(t);for(let t of n.lanternLights)t.intensity=2.4*e.lanternBoost}setPreset(e){this.preset===e&&this.world.children.length||(this.preset=e,this.applyRendererTone(),this.rebuild())}setDetail(e){this.lite!==e&&(this.lite=e,this.rebuild())}bakeEnvironment(){if(this.renderer){this.envRT?.dispose(),this.envRT=void 0;try{let e=new w0(this.renderer),t=xx(this.preset,this.mood,this.sharedTex);this.envRT=e.fromScene(t,.03),this.scene.environment=this.envRT.texture,Sx(t,this.sharedTexSet),e.dispose()}catch{this.scene.environment=null}}}rebuild(){if(this.waterRT?.dispose(),this.waterRT=void 0,Sx(this.world,this.sharedTexSet),this.world.clear(),this.gridFloor=void 0,this.shanshui=void 0,this.animated=[],this.timeUniforms=[],this.tickHooks=[],this.preset===`shanshui`){let e=this.ensureTextures();this.scene.background=new q(0x9fb8cc),this.scene.fog=null;let t=yx(e,this.mood,this.lite);this.world.add(t.group),this.shanshui=t.handles,this.animated=t.animated,this.timeUniforms=t.timeUniforms,this.tickHooks=t.tickHooks,this.waterRT=t.waterRT,this.applyMoodToScene(),this.applyRendererTone()}else{this.scene.background=new q(0xdde4eb),this.scene.fog=new es(0xdde4eb,.061),this.hemi.color.setHex(0xf4f8ff),this.hemi.groundColor.setHex(0xc9d1dc),this.hemi.intensity=1.68,this.sun.color.setHex(0xfffaf5),this.sun.intensity=2.24,this.bounce.intensity=0,this.sunOffset.set(5,-3,10);let e=bx();this.gridFloor=e.getObjectByName(`gridFloor`),this.world.add(e)}this.bakeEnvironment()}update(e,t,n){if(this.gridFloor&&this.gridFloor.position.set(Math.round(t.x/4)*4,Math.round(t.y/4)*4,0),this.animated.length||this.timeUniforms.length||this.tickHooks.length){let e=(performance.now()-this.t0)*.001;for(let t of this.animated)t.uniforms.uTime&&(t.uniforms.uTime.value=e);for(let t of this.timeUniforms)t.value=e;for(let t of this.tickHooks)t(e)}this.shanshui?.rainMesh.visible&&this.shanshui.rainMat.uniforms.uCenter.value.copy(t),this.sun.target.position.copy(t),this.sun.position.copy(t).add(this.sunOffset)}dispose(){this.waterRT?.dispose(),this.waterRT=void 0,Sx(this.world),this.world.clear(),this.sharedTexSet.forEach(e=>e.dispose()),this.sharedTexSet.clear(),this.sharedTex=void 0,this.animated=[],this.timeUniforms=[],this.envRT?.dispose(),this.envRT=void 0,this.scene.environment=null,this.sun.dispose(),this.bounce.dispose(),this.hemi.dispose()}},wx={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};vy();var Tx=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Ex=new sm(-1,1,1,-1,0,1),e5=new class extends bc{constructor(){super(),this.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new J([0,2,0,0,2,0],2))}},t5=class{constructor(e){this._mesh=new Y(e5,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ex)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};vy();var n5=class extends Tx{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_f.clone(e.uniforms),this.material=new bf({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new t5(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},r5=class extends Tx{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},i5=class extends Tx{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};vy();var a5=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new ga(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new n5(wx),this.copyPass.material.blending=0,this.timer=new mm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}r5!==void 0&&(r instanceof r5?n=!0:r instanceof i5&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};vy();var o5=class extends Tx{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new q}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};vy();var s5={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};vy();var c5=class e extends Tx{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ga(i,a,{type:an,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ga(i,a,{type:an,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ga(i,a,{type:an,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=s5;this.highPassUniforms=_f.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bf({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_f.clone(wx.uniforms),this.blendMaterial=new bf({uniforms:this.copyUniforms,vertexShader:wx.vertexShader,fragmentShader:wx.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new q,this._oldClearAlpha=1,this._basic=new al,this._fsQuad=new t5(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new bf({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new bf({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};c5.BlurDirectionX=new V(1,0),c5.BlurDirectionY=new V(0,1);var l5={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};vy();var u5=class extends Tx{constructor(){super(),this.isOutputPass=!0,this.uniforms=_f.clone(l5.uniforms),this.material=new xf({name:l5.name,uniforms:this.uniforms,vertexShader:l5.vertexShader,fragmentShader:l5.fragmentShader}),this._fsQuad=new t5(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},W.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};vy();var d5={uniforms:{tDiffuse:{value:null},uVignette:{value:.16},uWarmth:{value:.055},uContrast:{value:1.045},uSaturation:{value:1.07}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uVignette;
    uniform float uWarmth;
    uniform float uContrast;
    uniform float uSaturation;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 col = clamp(tex.rgb, vec3(0.0), vec3(12.0));
      if (any(isnan(col)) || any(isinf(col))) col = vec3(0.18);

      // 线性空间柔和暗部抬升与电影冷暖分离（暗部偏青黛，高光微暖金）
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 shadowTint = vec3(0.95, 0.99, 1.04);
      vec3 highTint = vec3(1.0 + uWarmth * 1.15, 1.0 + uWarmth * 0.35, 1.0 - uWarmth * 0.75);
      col *= mix(shadowTint, highTint, smoothstep(0.05, 0.78, lum));

      // 轻微对比与自然饱和度增强
      col = mix(vec3(lum), col, uSaturation);
      col = max(vec3(0.0), (col - 0.18) * uContrast + 0.18);

      // 柔和电影暗角，引导视觉聚焦主体
      vec2 d = (vUv - 0.5) * vec2(1.18, 1.0);
      float vig = 1.0 - uVignette * smoothstep(0.28, 0.96, dot(d, d));
      col *= vig;

      // 极微弱抖动防止天空渐变色带
      col += (hash12(gl_FragCoord.xy) - 0.5) * (1.0 / 255.0);

      gl_FragColor = vec4(col, tex.a);
    }
  `},f5=class{constructor(e,t,n){$(this,`renderer`,void 0),$(this,`scene`,void 0),$(this,`camera`,void 0),$(this,`composer`,void 0),$(this,`renderPass`,void 0),$(this,`bloomPass`,void 0),$(this,`gradePass`,void 0),$(this,`rt`,void 0),$(this,`enabled`,!0),$(this,`w`,1),$(this,`h`,1),$(this,`pr`,1),this.renderer=e,this.scene=t,this.camera=n,this.init()}init(){try{let e=new V;this.renderer.getSize(e),this.w=Math.max(1,e.x),this.h=Math.max(1,e.y),this.pr=this.renderer.getPixelRatio();let t=this.renderer.capabilities.isWebGL2;this.rt=new ga(Math.max(1,Math.floor(this.w*this.pr)),Math.max(1,Math.floor(this.h*this.pr)),{type:an,samples:t?4:0});let n=new a5(this.renderer,this.rt);n.setPixelRatio(this.pr),n.setSize(this.w,this.h);let r=new o5(this.scene,this.camera),i=new c5(new V(this.w,this.h),.16,.44,1.15),a=new n5(d5),o=new u5;n.addPass(r),n.addPass(i),n.addPass(a),n.addPass(o),this.composer=n,this.renderPass=r,this.bloomPass=i,this.gradePass=a}catch{this.composer=void 0}}configure(e,t){this.enabled=e&&!t&&!!this.composer,this.bloomPass&&(this.bloomPass.enabled=e&&!t),this.gradePass&&(this.gradePass.enabled=e&&!t,this.gradePass.uniforms.uVignette.value=e?.16:0)}setBloom(e,t){this.bloomPass&&(this.bloomPass.strength=e,this.bloomPass.threshold=t)}resize(e,t,n){this.w=Math.max(1,e),this.h=Math.max(1,t),this.pr=n,this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(this.w,this.h),this.bloomPass?.resolution.set(this.w,this.h))}render(){this.enabled&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}dispose(){this.bloomPass?.dispose(),this.gradePass?.dispose(),this.renderPass?.dispose(),this.composer?.dispose(),this.rt?.dispose(),this.composer=void 0,this.rt=void 0}};vy();var p5=new H(0,0,1),m5=matchMedia(`(prefers-reduced-motion: reduce)`),h5=new H,g5=u2.links.map(e=>e.parent?f2(e.parent):-1),_5=(e,t)=>e===`front`?new H(1,0,.11):e===`side`?new H(0,-1,.1):e===`above`?new H(2e-4,0,1):t===`grid`?new H(2.48,-1.72,1.67):new H(3.05,-2.08,.56),v5=class{constructor(e,t){$(this,`update`,void 0),$(this,`lite`,innerWidth<720||matchMedia(`(pointer: coarse) and (max-height: 600px)`).matches),$(this,`mapKey`,/^eden-public-scene$/),$(this,`maps`,new g4(()=>{this.dirty=!0})),$(this,`land`,void 0),$(this,`post`,void 0),$(this,`scene`,void 0),$(this,`cam`,new im(39,1,.025,360)),$(this,`renderer`,void 0),$(this,`controls`,void 0),$(this,`person`,void 0),$(this,`model`,`matte`),$(this,`origin`,new H(0,0,.8)),$(this,`focus`,new H(0,0,.8)),$(this,`aim`,new H),$(this,`oldDir`,new H),$(this,`look`,new H),$(this,`q`,new na),$(this,`identity`,new na),$(this,`transition`,1),$(this,`mode`,`free`),$(this,`lines`,new id(new bc,new bu({color:2386813,depthTest:!1,transparent:!0,opacity:.85}))),$(this,`marks`,new pu(new mf(.022,14,10),new al({color:1537127,depthTest:!1,transparent:!0}),16)),$(this,`dirty`,!0),$(this,`width`,0),$(this,`height`,0),$(this,`base`,4.4),$(this,`fit`,1),$(this,`fitTarget`,1),$(this,`pose`,[]),this.update=t;let n=this.renderer=new _y({canvas:e,antialias:!0,alpha:!1,powerPreference:this.lite?`low-power`:`high-performance`});pp.addHandler(this.mapKey,this.maps),this.land=new Cx(`shanshui`,this.lite),this.scene=this.land.scene,this.person=new o8(0,this.lite),this.cam.up.copy(p5),this.cam.position.copy(_5(`free`,this.land.preset).normalize().multiplyScalar(this.base)).add(this.focus),n.shadowMap.enabled=!0,n.shadowMap.type=2,n.toneMapping=4,n.toneMappingExposure=1.04,this.land.attachRenderer(n),this.syncPost(),this.shadowQuality(),this.lines.geometry.setAttribute(`position`,new oc(new Float32Array(90),3)),this.lines.frustumCulled=this.marks.frustumCulled=!1,this.lines.renderOrder=4,this.marks.renderOrder=5,this.lines.visible=this.marks.visible=!1,this.scene.add(this.person.root,this.lines,this.marks);let r=this.controls=new e3(this.cam,e);r.target.copy(this.focus),r.enableDamping=!m5.matches,r.dampingFactor=.105,r.minDistance=.77,r.maxDistance=20,r.minPolarAngle=.012,r.maxPolarAngle=Math.PI*.49,r.zoomSpeed=.78,r.panSpeed=.75,r.mouseButtons={LEFT:ft.ROTATE,MIDDLE:ft.PAN,RIGHT:ft.ROTATE},r.addEventListener(`start`,()=>{this.mode=`free`,this.transition=1,this.update(`free`)}),r.addEventListener(`change`,()=>this.dirty=!0),this.apply(g2().links,!0),this.resize(),this.move(`free`,!0)}releaseInstances(){for(let e of this.scene.children)e!==this.person.root&&e!==this.marks&&e.traverse(e=>{e instanceof pu&&e.dispose()})}setModel(e){e!==this.model&&(this.person.setStyle(e),this.model=e,this.dirty=!0)}syncPost(){if(this.lite||this.land.preset!==`shanshui`){this.post?.dispose(),this.post=void 0;return}this.post??=new f5(this.renderer,this.scene,this.cam),this.post.configure(!0,!1);let e=this.land.getMoodConfig();this.post.setBloom(e.bloomStrength,e.bloomThreshold),this.width&&this.post.resize(this.width,this.height,this.renderer.getPixelRatio())}setMood(e){this.land.mood!==e&&(this.land.setMood(e),this.syncPost(),this.dirty=!0)}setScene(e){this.land.preset!==e&&(this.releaseInstances(),this.land.setPreset(e),this.syncPost(),this.dirty=!0)}shadowQuality(){let e=this.land.sun.shadow,t=this.lite?1024:1536;e.mapSize.x!==t&&(e.mapSize.set(t,t),e.map?.dispose(),e.map=null)}setQuality(e){this.lite!==e&&(this.lite=e,this.releaseInstances(),this.land.setDetail(e),this.syncPost(),this.person.setDetail(e),this.shadowQuality(),this.resize(),this.dirty=!0)}resize(){let e=Math.max(1,innerWidth),t=Math.max(1,innerHeight),n=Math.min(devicePixelRatio,this.lite?1:1.4,Math.sqrt((this.lite?108e4:235e4)/(e*t))),r=e!==this.width||t!==this.height;if(!r&&n===this.renderer.getPixelRatio()||(this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.post?.resize(e,t,n),this.dirty=!0,!r))return;this.cam.aspect=e/t,this.cam.updateProjectionMatrix();let i=this.base*this.fit;this.base=this.cam.aspect<.79?4.1:3.74,this.fitTarget=this.fit=1,this.width&&this.cam.position.sub(this.controls.target).multiplyScalar(this.base/i).add(this.controls.target),this.width=e,this.height=t}apply(e,t=!1,n,r){this.pose=e;let i=e.length===16?{version:`eden-flex.v2`,control:`eden-active.v3`,links:e.slice(13)}:void 0;if(this.person.update({links:i?e.slice(0,13):e,flex:i,objects:[],rig:u2.version,surfaceTime:n,surfaceEpoch:r},!1,!1),this.person.framing(this.origin),this.origin.z=Math.max(.36,this.origin.z),t&&(h5.subVectors(this.origin,this.focus),this.cam.position.add(h5),this.controls.target.add(h5),this.focus.copy(this.origin)),this.cam.aspect<.85){let e=h5.set(1,0,0).applyQuaternion(this.cam.quaternion),n=0;for(let t of this.person.parts){let r=t.name===`chest`?.25:t.name.endsWith(`foot`)?.21:t.name.endsWith(`forearm`)||t.name.endsWith(`shin`)?.36:.135;n=Math.max(n,Math.abs(t.position.dot(e)-this.origin.dot(e))+r)}this.fitTarget=Math.max(1,Math.min(2.5,n/(.26*this.cam.aspect*this.base))),t&&(this.cam.position.sub(this.controls.target).multiplyScalar(this.fitTarget/this.fit).add(this.controls.target),this.fit=this.fitTarget)}this.lines.visible&&this.overlay(),this.dirty=!0}overlay(){let e=this.lines.geometry.attributes.position,t=new K,n=0,r=this.pose.length===16?[...g5,1,4,6]:g5;this.pose.length===16&&(r[2]=r[3]=r[5]=13),this.marks.count=this.pose.length,this.pose.forEach((i,a)=>{if(t.makeTranslation(i[0],i[1],i[2]),this.marks.setMatrixAt(a,t),r[a]<0)return;let o=this.pose[r[a]];e.setXYZ(n++,o[0],o[1],o[2]),e.setXYZ(n++,i[0],i[1],i[2])}),this.lines.geometry.setDrawRange(0,n),e.needsUpdate=!0,this.marks.instanceMatrix.needsUpdate=!0}showRig(e){this.lines.visible=this.marks.visible=e,e&&this.overlay(),this.dirty=!0}move(e,t=!1){this.mode=e,this.update(e),this.controls.target.copy(this.focus),this.oldDir.copy(this.cam.position).sub(this.focus),this.look.copy(_5(e,this.land.preset)).normalize(),this.q.setFromUnitVectors(this.oldDir.clone().normalize(),this.look),this.transition=0,(t||m5.matches)&&(this.cam.position.copy(this.look).multiplyScalar(this.base*this.fit).add(this.focus),this.transition=1),this.dirty=!0}draw(e){if(this.aim.copy(this.focus),this.focus.lerp(this.origin,m5.matches?1:1-Math.exp(-e*8)),this.aim.subVectors(this.focus,this.aim),this.cam.position.add(this.aim),this.controls.target.add(this.aim),Math.abs(this.fitTarget-this.fit)>.001){let t=this.fit;this.fit=ta.lerp(this.fit,this.fitTarget,1-Math.exp(-e*(this.fitTarget>t?14:3))),this.cam.position.sub(this.controls.target).multiplyScalar(this.fit/t).add(this.controls.target),this.dirty=!0}if(this.transition<1){this.transition=Math.min(1,this.transition+e*2.6);let t=this.transition*this.transition*(3-2*this.transition);this.identity.identity().slerp(this.q,t),h5.copy(this.oldDir).applyQuaternion(this.identity).setLength(ta.lerp(this.oldDir.length(),this.base*this.fit,t)),this.cam.position.copy(this.focus).add(h5),this.dirty=!0}this.controls.autoRotate=this.mode===`orbit`&&this.transition===1,this.controls.autoRotateSpeed=.95,this.controls.update(e);let t=this.person.appearance;t!==`pending`&&this.maps.afterCharacter();let n=t===`gpt`?`dragon`:t,r=this.renderer.domElement;r.dataset.avatar!==n&&(r.dataset.avatar=n,this.dirty=!0,t===`failed`&&(document.getElementById(`lookHint`).textContent=`外观载入失败，已回退至哑光人体。`)),this.dirty&&=(this.land.update(this.cam,this.controls.target,this.base*this.fit),this.person.prepare(this.renderer),this.post?this.post.render():this.renderer.render(this.scene,this.cam),!1)}dispose(){pp.removeHandler(this.mapKey),this.maps.stop(),this.releaseInstances(),this.controls.dispose(),this.person.dispose(),s8(),this.marks.dispose(),this.marks.geometry.dispose(),this.marks.material.dispose(),this.lines.geometry.dispose(),this.lines.material.dispose(),this.post?.dispose(),this.land.dispose(),this.scene.clear(),this.renderer.dispose()}},y5=e=>document.getElementById(e),b5=e=>y5(e),x5=(e,t)=>{let n=y5(e);n.textContent!==t&&(n.textContent=t)},S5=y5(`world`),C5=Array.from(document.querySelectorAll(`[data-view]`)),w5=new h4,T5=[`俯卧`,`仰卧`,`坐姿`,`跪姿`,`侧卧`],E5=[`抬升与支撑`,`自主起身`,`站立平衡`,`扰动恢复`,`定向行走`,`自主跑步`,`泛化`],e7=0;function t7(e){clearTimeout(e7),x5(`toast`,e),y5(`toast`).hidden=!1,e7=window.setTimeout(()=>y5(`toast`).hidden=!0,2100)}function n7(e){for(let t of C5){let n=t.dataset.view===e;t.setAttribute(`aria-pressed`,String(n)),n&&x5(`viewname`,t.firstChild.textContent)}}var r7;try{r7=new v5(S5,n7)}catch(e){throw y5(`ui`).hidden=!0,y5(`error`).hidden=!1,e}var i7=function(e){let t=document.getElementById(`stage`),n=t.querySelector(`.optics`);n.innerHTML=`<defs>`+Ty.map(e=>`<filter id="rl-${e}" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
 <feImage preserveAspectRatio="none" x="0" y="0" width="100%" height="100%" result="normals"/>
 <feDisplacementMap in="SourceGraphic" in2="normals" scale="17" xChannelSelector="R" yChannelSelector="G"/>
 </filter>`).join(``)+`</defs>`;let r=e=>document.getElementById(e),i=r(`light`),a=r(`lite`),o=r(`followSkin`),s=!0,c=0,l=!1,u=!1,d=!0,f=80,p;a.checked=innerWidth<720||matchMedia(`(pointer: coarse) and (max-height:600px)`).matches;let m=`morning`,h=Object.keys(yy).map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.textContent=yy[e],t.dataset.weather=e,t.onclick=()=>{m=e,g()},r(`weather`).append(t),t}),g=()=>{if(s){let e=s2(c);l=e.grid,u=e.tide,f=e.transmit,o.checked&&c&&(d=e.gpt)}t.dataset.palette=u?`tide`:`pearl`,t.dataset.scene=l?`grid`:`shanshui`,t.style.setProperty(`--transmit`,String(f/100)),e.setScene(l?`grid`:`shanshui`),r(`weather`).hidden=l;for(let e of h)e.setAttribute(`aria-pressed`,String(e.dataset.weather===m));l||e.setMood(m),e.setModel(d?`gpt`:`matte`),i.value=String(f),r(`percent`).textContent=f+`%`;for(let[e,t]of Object.entries({follow:s,local:!s,matte:!d,gpt:d,hill:!l,grid:l,pearl:!u,tide:u}))r(e).setAttribute(`aria-pressed`,String(t));!a.checked&&f>0?p??=Ey(n,t):(p?.(),p=void 0),r(`lookHint`).textContent=s?c?o.checked?`角色、场地与玻璃跟随桌面。天气由本页选择。`:`场地与玻璃跟随桌面，角色和天气由本页选择。`:`等待桌面设置，当前使用默认外观。`:`本页调整只对你可见。`};r(`follow`).onclick=()=>{s=!0,g()},r(`local`).onclick=()=>{s=!1,o.checked=!1,g()},o.onchange=()=>{o.checked&&(s=!0),g()};for(let e of[`matte`,`gpt`,`hill`,`grid`,`pearl`,`tide`])r(e).onclick=()=>{e===`matte`||e===`gpt`?(o.checked=!1,d=e===`gpt`):(s=!1,o.checked=!1,e===`hill`||e===`grid`?l=e===`grid`:u=e===`tide`),g()};return i.oninput=()=>{s=!1,o.checked=!1,f=Number(i.value),g()},a.onchange=()=>{e.setQuality(a.checked),g()},window.addEventListener(`pagehide`,e=>{e.persisted||p?.()}),g(),(e=0)=>{e!==c&&(c=e,s&&g())}}(r7),a7,o7=`connecting`,s7=!1,c7=0,l7,u7=0,d7=performance.now(),f7=0,p7=0,m7=0,h7=!1;function g7(e=``){for(let[t,n]of[[`details`,`info`],[`views`,`camera`],[`appearance`,`look`]])y5(t).hidden=e!==t,b5(n).setAttribute(`aria-expanded`,String(e===t))}function _7(e){y5(`ui`).hidden=e,g7()}function v7(e){let t=!e;b5(`play`).setAttribute(`aria-label`,t?`继续观看`:`暂停观看`),b5(`play`).dataset.tip=t?`继续观看 · 空格`:`暂停观看 · 空格`,y5(`playing`).setAttribute(`d`,t?`M7 4l13 8-13 8z`:`M6 5h4v14H6zm8 0h4v14h-4z`),b5(`live`).classList.toggle(`frozen`,t),x5(`rate`,t?`回到实时`:`1×`),t?(w5.paused=!0,a7&&w5.samples.length&&y7(a7)):w5.live(),b7(performance.now())}function y7(e){let t=e.flags&1,n=e.kind>>3,r=T5[e.kind%8],i=(e.tick/50).toFixed(1),a=e.flags&4?`已暂停`:e.flags&2?`运行中`:`未运行`,o=e.flags>>3&3,s=e.serial>=0x80000000,c=e.rot.length===16;x5(`mode`,(c?`34 轴 · `:``)+(s?`桌面同步 · 1×`:t?`训练片段 · 1×`:`独立推理 · 1×`)),x5(`stepLabel`,(t?`采样 `:c?`基座 `:`权重 `)+e.step.toLocaleString(`en-US`)+` 步`),x5(`learn`,l7?[`已停止`,`运行中`,`已暂停`,`未知`][l7.status]:a),x5(`course`,l7&&l7.course<=6?l7.course+` · `+E5[l7.course]:`—`),x5(`count`,l7?.status===3?`—`:l7?.sampled.toLocaleString(`en-US`)??`—`),x5(`updated`,l7?.updated.toLocaleString(`en-US`)??`—`),x5(`lastEval`,l7?.total?l7.wins+` / `+l7.total:`暂无`),x5(`transport`,[`ConnectMQ`,`EMQX`][u7]+` · 已验签`),x5(`stepsLabel`,t?`片段采样步`:c?`父策略步数`:`画面策略步`),x5(`steps`,e.step.toLocaleString(`en-US`)),x5(`pose`,r),x5(`sim`,i+` s`),x5(`hip`,e.root.z.toFixed(2)+` m`),x5(`com`,e.com.toFixed(2)+` m`),x5(`held`,e.stood.toFixed(2)+` s`),x5(`feet`,[`均未触地`,`左脚`,`右脚`,`双脚`][o]),x5(`movement`,r+`起始`),x5(`clock`,i.padStart(4,`0`)+` s`),c?(x5(`source`,(s?`同步桌面`:`独立物理推理`)+`。001 原策略控制 20 轴，F34.2 神经分支控制另外 14 轴。`),x5(`scope`,`画面来自 34 轴实时推理。课程、采样步数和最近评估来自 001 的原版 20 轴训练。`)):(x5(`source`,s?`正在跟随桌面 EDEN-001 的实时策略，画面有传输延迟。`:t?`后台真实训练片段 · `+E5[n]+(e.flags&64?`复习`:``)+(e.flags&32?` · 含扰动`:``):`第二代策略在独立物理环境中从地面尝试起身，全程无辅助。`),x5(`scope`,s?`仅同步 001 的物理姿态。暂停、干预、切换或关闭桌面后，网站会自动切回后台观察。`:t?`按实际仿真时间播放。跳段时直接切换，受力与尝试均来自训练。`:`当前画面不参与训练。时间从本回合出生开始，回合结束后重新随机初始化。`))}function b7(e){let t=w5.paused,n=!!w5.samples.length,r=n&&w5.playing&&e-w5.changed<6500,i=o7===`on`&&r&&!t;b5(`play`).disabled=!a7||!n,b5(`live`).disabled=!n;let a=t?`观看已暂停`:i?`实时`:o7===`offline`?`离线`:o7===`error`?`连接中断`:o7===`ready`?`等待信号`:n?`缓冲中`:`正在连接`,o=i?`on`:t||o7===`offline`?`off`:`wait`;if(y5(`stage`).dataset.state!==o&&(y5(`stage`).dataset.state=o),x5(`signal`,a),y5(`measure`).hidden=!a7||!n,!a7||!n){x5(`stepLabel`,a7?`等待恢复`:`等待信号`),x5(`mode`,a7?`最后一帧`:`体型预览`),x5(`source`,a7?`当前停在最后收到的物理帧，等待重连。`:`暂未收到姿态信号，展示静态身体结构。`),x5(`scope`,`观察源恢复后会自动连接。`);for(let e of[`learn`,`steps`,`course`,`count`,`updated`,`lastEval`,`transport`,`pose`,`sim`,`hip`,`com`,`held`,`feet`])x5(e,`—`)}let s=t?`只暂停了本页画面`:i&&m7>e?h7?`观察来源已切换`:a7&&a7.flags&1?`切换训练片段`:`新回合 · 重新出生`:i?``:o7===`offline`?`观察源离线，恢复后将自动接入`:o7===`error`?`连接不稳定，正在重试`:o7===`ready`?`已连接，等待首帧`:s7?`正在同步最新姿态`:`正在连接观察源`;y5(`notice`).hidden=!s||!y5(`views`).hidden||!y5(`details`).hidden||!y5(`appearance`).hidden,x5(`notice`,s)}function x7(e){if(requestAnimationFrame(x7),document.hidden||e-f7<1e3/63)return;f7=e;let t=Math.min(.12,Math.max(0,(e-d7)/1e3));d7=e,c7&&e-c7>7600&&w5.samples.length&&(w5.reset(),l7=void 0,c7=0,v7(!0),o7=`error`);let n=w5.frame(t);if(n){let t=n.a,r=!a7||a7.session!==t.session||a7.serial!==t.serial;a7&&r&&(h7=t.rot.length!==a7.rot.length||t.serial>>>31!=a7.serial>>>31||(t.flags&1)!=(a7.flags&1),m7=e+950),r7.apply(n.links,r,n.surfaceTime,t.session+`/`+t.serial+`/`+t.kind),a7=t,s7=!0}e-p7>95&&(a7&&w5.samples.length&&y7(a7),b7(e),p7=e),r7.draw(t)}b5(`play`).onclick=()=>v7(w5.paused),b5(`live`).onclick=()=>{v7(!0),t7(`已回到最新画面`)},b5(`camera`).onclick=()=>g7(y5(`views`).hidden?`views`:``),b5(`center`).onclick=()=>{g7(),r7.move(`free`)};for(let e of[`info`,`stats`,`summary`,`statusMode`])b5(e).onclick=()=>g7(y5(`details`).hidden?`details`:``);b5(`look`).onclick=()=>g7(y5(`appearance`).hidden?`appearance`:``),b5(`closeLook`).onclick=()=>{g7(),b5(`look`).focus()},b5(`close`).onclick=()=>{g7(),b5(`info`).focus()},b5(`rig`).onclick=()=>{let e=b5(`rig`),t=e.getAttribute(`aria-pressed`)!==`true`;e.setAttribute(`aria-pressed`,String(t)),e.setAttribute(`aria-label`,t?`隐藏骨架`:`显示骨架`),e.dataset.tip=(t?`隐藏`:`显示`)+`骨架 · B`,r7.showRig(t)},b5(`share`).onclick=async()=>{let e=location.origin+`/`;try{await navigator.clipboard.writeText(e),t7(`已复制观看链接`)}catch{t7(e)}},b5(`fullscreen`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():_7(!0)}catch{t7(`当前浏览器不支持全屏`)}},document.addEventListener(`fullscreenchange`,()=>{let e=document.fullscreenElement?`退出全屏`:`全屏`;b5(`fullscreen`).dataset.tip=e+` · F`,b5(`fullscreen`).setAttribute(`aria-label`,e)}),b5(`hide`).onclick=()=>_7(!0);for(let e of C5)e.onclick=()=>{g7(),r7.move(e.dataset.view)};var S7=[0,0];S5.addEventListener(`pointerdown`,e=>{S7=[e.clientX,e.clientY],g7()}),S5.addEventListener(`pointerup`,e=>{y5(`ui`).hidden&&Math.hypot(e.clientX-S7[0],e.clientY-S7[1])<5&&_7(!1)}),S5.addEventListener(`dblclick`,()=>r7.move(`free`)),document.addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;let t=e.key.toLowerCase();t===`escape`&&_7(!1),t===`h`&&_7(!y5(`ui`).hidden),t===` `&&!(e.target instanceof HTMLButtonElement||e.target instanceof HTMLInputElement)&&(e.preventDefault(),b5(`play`).click());let n={f:`fullscreen`,r:`center`,i:`info`,b:`rig`}[t];n&&b5(n).click(),/^[1-5]$/.test(t)&&C5[Number(t)-1].click()}),window.addEventListener(`resize`,()=>r7.resize()),S5.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),y5(`error`).hidden=!1}),S5.addEventListener(`webglcontextrestored`,()=>{y5(`error`).hidden=!0,r7.dirty=!0}),document.addEventListener(`visibilitychange`,()=>{if(!document.hidden){let e=w5.paused;w5.reset(),v7(!e),d7=performance.now(),c7=0,o7=`connecting`}}),window.addEventListener(`pagehide`,e=>{e.persisted||r7.dispose()}),b7(performance.now()),requestAnimationFrame(x7),async function(e,t){if(!crypto.subtle)throw Error(`HTTPS required`);let n=Uint8Array.from(atob(`BAmwm9Uo87X9LPcA7R2acBe7AxTFDslRHpq8cNX10hxY/trneO49Fqfsqypnt1d+oXyEpBoZAUtUxxJS3jez430=`),e=>e.charCodeAt(0)),r=await crypto.subtle.importKey(`raw`,n,{name:`ECDSA`,namedCurve:`P-256`},!1,[`verify`]),i=`eden/v2/`+a2(new Uint8Array(await crypto.subtle.digest(`SHA-256`,n))).slice(0,32),a=r2(i+`/pose`),o=i2(48,n2(r2(i+`/watch`),t2(`1`))),s=0,c=0,l=0,u=0,d=1,f=new Map;function p(){window.clearTimeout(s),window.clearTimeout(c);for(let e of f.values())e()}function m(){if(p(),document.hidden)return;let n=d,i=!0;function h(){window.clearTimeout(c),i&&!document.hidden&&(i=!1,g(1-n))}function g(n){let p=new WebSocket(e2[n],`mqtt`);p.binaryType=`arraybuffer`;let g=0,_=new Uint8Array,v=!1,y=0,b=0,x=e=>{p.readyState===1&&p.bufferedAmount<512&&p.send(e.slice())};function S(){f.delete(p),window.clearTimeout(y),window.clearInterval(b),p.onclose=p.onerror=p.onopen=p.onmessage=null,p.close()}f.set(p,S);function C(){if(f.has(p)){if(S(),i)return h();f.size||document.hidden||(d=1-n,++l>=2&&t(g===2?`offline`:`error`),s=window.setTimeout(m,l<2?150:Math.min(15e3,1200*l)))}}function w(e){window.clearTimeout(y),y=window.setTimeout(C,e)}w(14e3),p.onclose=C,p.onerror=C,p.onopen=()=>{let e=`v`+a2(crypto.getRandomValues(new Uint8Array(9)));x(i2(16,n2(r2(`MQTT`),new Uint8Array([4,2,0,45]),r2(e))))};async function T(t){if(!v){v=!0;try{let a=await c2(r,t.slice().buffer,Date.now());if(!a||!f.has(p)||a.stamp<=u)return;e(a.frames,Math.max(0,Date.now()-a.stamp),a.project,n),u=a.stamp,l=0,d=n,i=!1,window.clearTimeout(c);for(let[e,t]of f)e!==p&&t();w(6300)}catch{}finally{v=!1}}}function E(e,n){if(g===0){if(e!==32||n.length!==2||n[0]||n[1])return C();g=1,x(i2(130,n2(new Uint8Array([0,1]),a,new Uint8Array([0]))))}else if(g===1){if(e!==144||n.length!==3||n[0]||n[1]!==1||n[2])return C();g=2,l<2&&t(`ready`),x(o),window.clearInterval(b),b=window.setInterval(()=>x(o),5e3),w(11500)}else e===48&&a.every((e,t)=>n[t]===e)&&T(n.subarray(a.length))}p.onmessage=e=>{if(f.has(p)){if(!(e.data instanceof ArrayBuffer)||e.data.byteLength>32768)return C();for(_=n2(_,new Uint8Array(e.data));_.length>=2;){let e=_[1]>=128?3:2;if(_.length<e)return;if(e===3&&_[2]>=128)return C();let t=e+(_[1]&127)+(e===3?_[2]*128:0);if(t>_.length)break;if(E(_[0],_.subarray(e,t)),!f.has(p))return;_=_.slice(t)}}}}g(n),c=window.setTimeout(h,1800)}document.addEventListener(`visibilitychange`,()=>{document.hidden?p():m()}),window.addEventListener(`pagehide`,p),window.addEventListener(`pageshow`,e=>{e.persisted&&!f.size&&m()}),m()}(function(e,t,n,r){let i=w5.paused,a=performance.now();w5.push(b2(e),a,t)&&(i&&!w5.paused&&v7(!1),c7=a,l7=n,u7=r,i7(n.look),o7=`on`)},e=>{(!c7||performance.now()-c7>6e3)&&(o7=e)}).catch(()=>{o7=`error`,t7(`需要使用 HTTPS 和支持验签的浏览器`)})})();
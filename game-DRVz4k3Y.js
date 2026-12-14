(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const A of i)if(A.type==="childList")for(const r of A.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const A={};return i.integrity&&(A.integrity=i.integrity),i.referrerPolicy&&(A.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?A.credentials="include":i.crossOrigin==="anonymous"?A.credentials="omit":A.credentials="same-origin",A}function n(i){if(i.ep)return;i.ep=!0;const A=t(i);fetch(i.href,A)}})();const sc="182",Sf=0,ph=1,bf=2,zA=1,wf=2,OA=3,bi=0,sn=1,Cn=2,ii=0,Qs=1,us=2,mh=3,gh=4,Tf=5,as=100,Cf=101,Bf=102,If=103,Df=104,Nf=200,Pf=201,Ff=202,Uf=203,Ka=204,qa=205,Lf=206,Of=207,Vf=208,Wf=209,Hf=210,zf=211,Qf=212,Xf=213,Yf=214,$a=0,el=1,tl=2,eA=3,nl=4,il=5,sl=6,Al=7,qu=0,Jf=1,jf=2,si=0,Ac=1,rc=2,oc=3,Po=4,ac=5,lc=6,cc=7,Rh="attached",Kf="detached",$u=300,ds=301,tA=302,rl=303,ol=304,Fo=306,nA=1e3,ti=1001,Zo=1002,Lt=1003,ed=1004,VA=1005,Ot=1006,uo=1007,xi=1008,Mn=1009,td=1010,nd=1011,tr=1012,hc=1013,oi=1014,Dn=1015,En=1016,uc=1017,dc=1018,nr=1020,id=35902,sd=35899,Ad=1021,rd=1022,Nn=1023,wi=1026,hs=1027,fc=1028,pc=1029,iA=1030,mc=1031,gc=1033,fo=33776,po=33777,mo=33778,go=33779,al=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,gl=37490,Rl=37491,kl=37808,Gl=37809,xl=37810,_l=37811,Zl=37812,vl=37813,Ml=37814,El=37815,yl=37816,Sl=37817,bl=37818,wl=37819,Tl=37820,Cl=37821,Bl=36492,Il=36494,Dl=36495,Nl=36283,Pl=36284,Fl=36285,Ul=36286,qf=2200,$f=2201,ep=2202,ir=2300,sr=2301,sa=2302,Ws=2400,Hs=2401,vo=2402,Rc=2500,tp=2501,np=0,od=1,Ll=2,ip=3200,ad=0,sp=1,Vi="",Ft="srgb",un="srgb-linear",Mo="linear",ut="srgb",xs=7680,kh=519,Ap=512,rp=513,op=514,kc=515,ap=516,lp=517,Gc=518,cp=519,Ol=35044,Gh="300 es",ni=2e3,Eo=2001;function ld(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function up(){const s=Ar("canvas");return s.style.display="block",s}const xh={};function yo(...s){const e="THREE."+s.shift();console.log(e,...s)}function Be(...s){const e="THREE."+s.shift();console.warn(e,...s)}function Ue(...s){const e="THREE."+s.shift();console.error(e,...s)}function rr(...s){const e=s.join(" ");e in xh||(xh[e]=!0,Be(...s))}function dp(s,e,t){return new Promise(function(n,i){function A(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(A,t);break;default:n()}}setTimeout(A,t)})}class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const A=i.indexOf(t);A!==-1&&i.splice(A,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let A=0,r=i.length;A<r;A++)i[A].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _h=1234567;const QA=Math.PI/180,sA=180/Math.PI;function Fn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[s&255]+$t[s>>8&255]+$t[s>>16&255]+$t[s>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function xc(s,e){return(s%e+e)%e}function fp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function pp(s,e,t){return s!==e?(t-s)/(e-s):0}function XA(s,e,t){return(1-t)*s+t*e}function mp(s,e,t,n){return XA(s,e,1-Math.exp(-t*n))}function gp(s,e=1){return e-Math.abs(xc(s,e*2)-e)}function Rp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function kp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Gp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function xp(s,e){return s+Math.random()*(e-s)}function _p(s){return s*(.5-Math.random())}function Zp(s){s!==void 0&&(_h=s);let e=_h+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vp(s){return s*QA}function Mp(s){return s*sA}function Ep(s){return(s&s-1)===0&&s!==0}function yp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Sp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bp(s,e,t,n,i){const A=Math.cos,r=Math.sin,o=A(t/2),a=r(t/2),l=A((e+n)/2),c=r((e+n)/2),h=A((e-n)/2),u=r((e-n)/2),d=A((n-e)/2),m=r((n-e)/2);switch(i){case"XYX":s.set(o*c,a*h,a*u,o*l);break;case"YZY":s.set(a*u,o*c,a*h,o*l);break;case"ZXZ":s.set(a*h,a*u,o*c,o*l);break;case"XZX":s.set(o*c,a*m,a*d,o*l);break;case"YXY":s.set(a*d,o*c,a*m,o*l);break;case"ZYZ":s.set(a*m,a*d,o*c,o*l);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Bn={DEG2RAD:QA,RAD2DEG:sA,generateUUID:Fn,clamp:qe,euclideanModulo:xc,mapLinear:fp,inverseLerp:pp,lerp:XA,damp:mp,pingpong:gp,smoothstep:Rp,smootherstep:kp,randInt:Gp,randFloat:xp,randFloatSpread:_p,seededRandom:Zp,degToRad:vp,radToDeg:Mp,isPowerOfTwo:Ep,ceilPowerOfTwo:yp,floorPowerOfTwo:Sp,setQuaternionFromProperEuler:bp,normalize:mt,denormalize:Wn};class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),A=this.x-e.x,r=this.y-e.y;return this.x=A*n-r*i+e.x,this.y=A*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Hn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,A,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=A[r+0],d=A[r+1],m=A[r+2],g=A[r+3];if(o<=0){e[t+0]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o>=1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(h!==g||a!==u||l!==d||c!==m){let p=a*u+l*d+c*m+h*g;p<0&&(u=-u,d=-d,m=-m,g=-g,p=-p);let f=1-o;if(p<.9995){const k=Math.acos(p),G=Math.sin(k);f=Math.sin(f*k)/G,o=Math.sin(o*k)/G,a=a*f+u*o,l=l*f+d*o,c=c*f+m*o,h=h*f+g*o}else{a=a*f+u*o,l=l*f+d*o,c=c*f+m*o,h=h*f+g*o;const k=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=k,l*=k,c*=k,h*=k}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,A,r){const o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=A[r],u=A[r+1],d=A[r+2],m=A[r+3];return e[t]=o*m+c*h+a*d-l*u,e[t+1]=a*m+c*u+l*h-o*d,e[t+2]=l*m+c*d+o*u-a*h,e[t+3]=c*m-o*h-a*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,A=e._z,r=e._order,o=Math.cos,a=Math.sin,l=o(n/2),c=o(i/2),h=o(A/2),u=a(n/2),d=a(i/2),m=a(A/2);switch(r){case"XYZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"YXZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"ZXY":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"ZYX":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"YZX":this._x=u*c*h+l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h-u*d*m;break;case"XZY":this._x=u*c*h-l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h+u*d*m;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],A=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],u=n+o+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-a)*d,this._y=(A-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(c-a)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(A+l)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(A-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(a+c)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(A+l)/d,this._y=(a+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,A=e._z,r=e._w,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=n*c+r*o+i*l-A*a,this._y=i*c+r*a+A*o-n*l,this._z=A*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-A*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,A=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,A=-A,r=-r,o=-o);let a=1-t;if(o<.9995){const l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+A*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+A*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),A=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),A*Math.sin(t),A*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(e=0,t=0,n=0){b.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,A=e.elements;return this.x=A[0]*t+A[3]*n+A[6]*i,this.y=A[1]*t+A[4]*n+A[7]*i,this.z=A[2]*t+A[5]*n+A[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,A=e.elements,r=1/(A[3]*t+A[7]*n+A[11]*i+A[15]);return this.x=(A[0]*t+A[4]*n+A[8]*i+A[12])*r,this.y=(A[1]*t+A[5]*n+A[9]*i+A[13])*r,this.z=(A[2]*t+A[6]*n+A[10]*i+A[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,A=e.x,r=e.y,o=e.z,a=e.w,l=2*(r*i-o*n),c=2*(o*t-A*i),h=2*(A*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-A*h,this.z=i+a*h+A*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,A=e.elements;return this.x=A[0]*t+A[4]*n+A[8]*i,this.y=A[1]*t+A[5]*n+A[9]*i,this.z=A[2]*t+A[6]*n+A[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,A=e.z,r=t.x,o=t.y,a=t.z;return this.x=i*a-A*o,this.y=A*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Aa=new b,Zh=new Hn;class Xe{constructor(e,t,n,i,A,r,o,a,l){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,A,r,o,a,l)}set(e,t,n,i,A,r,o,a,l){const c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=A,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,A=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],m=n[8],g=i[0],p=i[3],f=i[6],k=i[1],G=i[4],x=i[7],Z=i[2],E=i[5],S=i[8];return A[0]=r*g+o*k+a*Z,A[3]=r*p+o*G+a*E,A[6]=r*f+o*x+a*S,A[1]=l*g+c*k+h*Z,A[4]=l*p+c*G+h*E,A[7]=l*f+c*x+h*S,A[2]=u*g+d*k+m*Z,A[5]=u*p+d*G+m*E,A[8]=u*f+d*x+m*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],A=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*A*c+n*o*a+i*A*l-i*r*a}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],A=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,u=o*a-c*A,d=l*A-r*a,m=t*h+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=h*g,e[1]=(i*l-c*n)*g,e[2]=(o*n-i*r)*g,e[3]=u*g,e[4]=(c*t-i*a)*g,e[5]=(i*A-o*t)*g,e[6]=d*g,e[7]=(n*a-l*t)*g,e[8]=(r*t-n*A)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,A,r,o){const a=Math.cos(A),l=Math.sin(A);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ra.makeScale(e,t)),this}rotate(e){return this.premultiply(ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ra=new Xe,vh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){const s={enabled:!0,workingColorSpace:un,spaces:{},convert:function(i,A,r){return this.enabled===!1||A===r||!A||!r||(this.spaces[A].transfer===ut&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[A].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[A].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ut&&(i.r=Xs(i.r),i.g=Xs(i.g),i.b=Xs(i.b))),i},workingToColorSpace:function(i,A){return this.convert(i,this.workingColorSpace,A)},colorSpaceToWorking:function(i,A){return this.convert(i,A,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?Mo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,A=this.workingColorSpace){return i.fromArray(this.spaces[A].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,A,r){return i.copy(this.spaces[A].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,A){return rr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,A)},toWorkingColorSpace:function(i,A){return rr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,A)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[un]:{primaries:e,whitePoint:n,transfer:Mo,toXYZ:vh,fromXYZ:Mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:vh,fromXYZ:Mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),s}const st=wp();function Mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let _s;class Tp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=Ar("canvas")),_s.width=e.width,_s.height=e.height;const i=_s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ar("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),A=i.data;for(let r=0;r<A.length;r++)A[r]=Mi(A[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cp=0;class _c{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let A;if(Array.isArray(i)){A=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?A.push(oa(i[r].image)):A.push(oa(i[r]))}else A=oa(i);n.url=A}return t||(e.images[this.uuid]=n),n}}function oa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Tp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}let Bp=0;const aa=new b;class Vt extends ms{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=ti,i=ti,A=Ot,r=xi,o=Nn,a=Mn,l=Vt.DEFAULT_ANISOTROPY,c=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Fn(),this.name="",this.source=new _c(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=A,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nA:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nA:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=$u;Vt.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,n=0,i=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,A=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*A,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*A,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*A,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*A,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,A;const a=e.elements,l=a[0],c=a[4],h=a[8],u=a[1],d=a[5],m=a[9],g=a[2],p=a[6],f=a[10];if(Math.abs(c-u)<.01&&Math.abs(h-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+g)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const G=(l+1)/2,x=(d+1)/2,Z=(f+1)/2,E=(c+u)/4,S=(h+g)/4,T=(m+p)/4;return G>x&&G>Z?G<.01?(n=0,i=.707106781,A=.707106781):(n=Math.sqrt(G),i=E/n,A=S/n):x>Z?x<.01?(n=.707106781,i=0,A=.707106781):(i=Math.sqrt(x),n=E/i,A=T/i):Z<.01?(n=.707106781,i=.707106781,A=0):(A=Math.sqrt(Z),n=S/A,i=T/A),this.set(n,i,A,t),this}let k=Math.sqrt((p-m)*(p-m)+(h-g)*(h-g)+(u-c)*(u-c));return Math.abs(k)<.001&&(k=1),this.x=(p-m)/k,this.y=(h-g)/k,this.z=(u-c)/k,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ip extends ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const i={width:e,height:t,depth:n.depth},A=new Vt(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=A.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,A=this.textures.length;i<A;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new _c(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mn extends Ip{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class cd extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dp extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const A=n.getAttribute("position");if(t===!0&&A!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=A.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Ln):Ln.fromBufferAttribute(A,r),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(e.matrixWorld),this.union(Sr)}const i=e.children;for(let A=0,r=i.length;A<r;A++)this.expandByObject(i[A],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(EA),br.subVectors(this.max,EA),Zs.subVectors(e.a,EA),vs.subVectors(e.b,EA),Ms.subVectors(e.c,EA),Bi.subVectors(vs,Zs),Ii.subVectors(Ms,vs),ts.subVectors(Zs,Ms);let t=[0,-Bi.z,Bi.y,0,-Ii.z,Ii.y,0,-ts.z,ts.y,Bi.z,0,-Bi.x,Ii.z,0,-Ii.x,ts.z,0,-ts.x,-Bi.y,Bi.x,0,-Ii.y,Ii.x,0,-ts.y,ts.x,0];return!la(t,Zs,vs,Ms,br)||(t=[1,0,0,0,1,0,0,0,1],!la(t,Zs,vs,Ms,br))?!1:(wr.crossVectors(Bi,Ii),t=[wr.x,wr.y,wr.z],la(t,Zs,vs,Ms,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fi=[new b,new b,new b,new b,new b,new b,new b,new b],Ln=new b,Sr=new kn,Zs=new b,vs=new b,Ms=new b,Bi=new b,Ii=new b,ts=new b,EA=new b,br=new b,wr=new b,ns=new b;function la(s,e,t,n,i){for(let A=0,r=s.length-3;A<=r;A+=3){ns.fromArray(s,A);const o=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),a=e.dot(ns),l=t.dot(ns),c=n.dot(ns);if(Math.max(-Math.max(a,l,c),Math.min(a,l,c))>o)return!1}return!0}const Np=new kn,yA=new b,ca=new b;class ci{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Np.setFromPoints(e).getCenter(n);let i=0;for(let A=0,r=e.length;A<r;A++)i=Math.max(i,n.distanceToSquared(e[A]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yA.subVectors(e,this.center);const t=yA.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(yA,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yA.copy(e.center).add(ca)),this.expandByPoint(yA.copy(e.center).sub(ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const pi=new b,ha=new b,Tr=new b,Di=new b,ua=new b,Cr=new b,da=new b;class Gr{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ha.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(ha);const A=e.distanceTo(t)*.5,r=-this.direction.dot(Tr),o=Di.dot(this.direction),a=-Di.dot(Tr),l=Di.lengthSq(),c=Math.abs(1-r*r);let h,u,d,m;if(c>0)if(h=r*a-o,u=r*o-a,m=A*c,h>=0)if(u>=-m)if(u<=m){const g=1/c;h*=g,u*=g,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+l}else u=A,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u=-A,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u<=-m?(h=Math.max(0,-(-r*A+o)),u=h>0?-A:Math.min(Math.max(-A,-a),A),d=-h*h+u*(u+2*a)+l):u<=m?(h=0,u=Math.min(Math.max(-A,-a),A),d=u*(u+2*a)+l):(h=Math.max(0,-(r*A+o)),u=h>0?A:Math.min(Math.max(-A,-a),A),d=-h*h+u*(u+2*a)+l);else u=r>0?-A:A,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ha).addScaledVector(Tr,u),d}intersectSphere(e,t){pi.subVectors(e.center,this.origin);const n=pi.dot(this.direction),i=pi.dot(pi)-n*n,A=e.radius*e.radius;if(i>A)return null;const r=Math.sqrt(A-i),o=n-r,a=n+r;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,A,r,o,a;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),c>=0?(A=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c):(A=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c),n>r||A>i||((A>n||isNaN(n))&&(n=A),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-u.z)*h,a=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,a=(e.min.z-u.z)*h),n>a||o>i)||((o>n||n!==n)&&(n=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,i,A){ua.subVectors(t,e),Cr.subVectors(n,e),da.crossVectors(ua,Cr);let r=this.direction.dot(da),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Di.subVectors(this.origin,e);const a=o*this.direction.dot(Cr.crossVectors(Di,Cr));if(a<0)return null;const l=o*this.direction.dot(ua.cross(Di));if(l<0||a+l>r)return null;const c=-o*Di.dot(da);return c<0?null:this.at(c/r,A)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(e,t,n,i,A,r,o,a,l,c,h,u,d,m,g,p){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,A,r,o,a,l,c,h,u,d,m,g,p)}set(e,t,n,i,A,r,o,a,l,c,h,u,d,m,g,p){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=A,f[5]=r,f[9]=o,f[13]=a,f[2]=l,f[6]=c,f[10]=h,f[14]=u,f[3]=d,f[7]=m,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Es.setFromMatrixColumn(e,0).length(),A=1/Es.setFromMatrixColumn(e,1).length(),r=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*A,t[5]=n[5]*A,t[6]=n[6]*A,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,A=e.z,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(A),h=Math.sin(A);if(e.order==="XYZ"){const u=r*c,d=r*h,m=o*c,g=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=d+m*l,t[5]=u-g*l,t[9]=-o*a,t[2]=g-u*l,t[6]=m+d*l,t[10]=r*a}else if(e.order==="YXZ"){const u=a*c,d=a*h,m=l*c,g=l*h;t[0]=u+g*o,t[4]=m*o-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=d*o-m,t[6]=g+u*o,t[10]=r*a}else if(e.order==="ZXY"){const u=a*c,d=a*h,m=l*c,g=l*h;t[0]=u-g*o,t[4]=-r*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=r*c,t[9]=g-u*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){const u=r*c,d=r*h,m=o*c,g=o*h;t[0]=a*c,t[4]=m*l-d,t[8]=u*l+g,t[1]=a*h,t[5]=g*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){const u=r*a,d=r*l,m=o*a,g=o*l;t[0]=a*c,t[4]=g-u*h,t[8]=m*h+d,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*h+m,t[10]=u-g*h}else if(e.order==="XZY"){const u=r*a,d=r*l,m=o*a,g=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=u*h+g,t[5]=r*c,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*c,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pp,e,Fp)}lookAt(e,t,n){const i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ni.crossVectors(n,_n),Ni.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ni.crossVectors(n,_n)),Ni.normalize(),Br.crossVectors(_n,Ni),i[0]=Ni.x,i[4]=Br.x,i[8]=_n.x,i[1]=Ni.y,i[5]=Br.y,i[9]=_n.y,i[2]=Ni.z,i[6]=Br.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,A=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],m=n[2],g=n[6],p=n[10],f=n[14],k=n[3],G=n[7],x=n[11],Z=n[15],E=i[0],S=i[4],T=i[8],_=i[12],v=i[1],w=i[5],N=i[9],C=i[13],B=i[2],U=i[6],F=i[10],O=i[14],W=i[3],j=i[7],ne=i[11],oe=i[15];return A[0]=r*E+o*v+a*B+l*W,A[4]=r*S+o*w+a*U+l*j,A[8]=r*T+o*N+a*F+l*ne,A[12]=r*_+o*C+a*O+l*oe,A[1]=c*E+h*v+u*B+d*W,A[5]=c*S+h*w+u*U+d*j,A[9]=c*T+h*N+u*F+d*ne,A[13]=c*_+h*C+u*O+d*oe,A[2]=m*E+g*v+p*B+f*W,A[6]=m*S+g*w+p*U+f*j,A[10]=m*T+g*N+p*F+f*ne,A[14]=m*_+g*C+p*O+f*oe,A[3]=k*E+G*v+x*B+Z*W,A[7]=k*S+G*w+x*U+Z*j,A[11]=k*T+G*N+x*F+Z*ne,A[15]=k*_+G*C+x*O+Z*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],A=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],m=e[3],g=e[7],p=e[11],f=e[15],k=a*d-l*u,G=o*d-l*h,x=o*u-a*h,Z=r*d-l*c,E=r*u-a*c,S=r*h-o*c;return t*(g*k-p*G+f*x)-n*(m*k-p*Z+f*E)+i*(m*G-g*Z+f*S)-A*(m*x-g*E+p*S)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],A=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],m=e[12],g=e[13],p=e[14],f=e[15],k=h*p*l-g*u*l+g*a*d-o*p*d-h*a*f+o*u*f,G=m*u*l-c*p*l-m*a*d+r*p*d+c*a*f-r*u*f,x=c*g*l-m*h*l+m*o*d-r*g*d-c*o*f+r*h*f,Z=m*h*a-c*g*a-m*o*u+r*g*u+c*o*p-r*h*p,E=t*k+n*G+i*x+A*Z;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/E;return e[0]=k*S,e[1]=(g*u*A-h*p*A-g*i*d+n*p*d+h*i*f-n*u*f)*S,e[2]=(o*p*A-g*a*A+g*i*l-n*p*l-o*i*f+n*a*f)*S,e[3]=(h*a*A-o*u*A-h*i*l+n*u*l+o*i*d-n*a*d)*S,e[4]=G*S,e[5]=(c*p*A-m*u*A+m*i*d-t*p*d-c*i*f+t*u*f)*S,e[6]=(m*a*A-r*p*A-m*i*l+t*p*l+r*i*f-t*a*f)*S,e[7]=(r*u*A-c*a*A+c*i*l-t*u*l-r*i*d+t*a*d)*S,e[8]=x*S,e[9]=(m*h*A-c*g*A-m*n*d+t*g*d+c*n*f-t*h*f)*S,e[10]=(r*g*A-m*o*A+m*n*l-t*g*l-r*n*f+t*o*f)*S,e[11]=(c*o*A-r*h*A-c*n*l+t*h*l+r*n*d-t*o*d)*S,e[12]=Z*S,e[13]=(c*g*i-m*h*i+m*n*u-t*g*u-c*n*p+t*h*p)*S,e[14]=(m*o*i-r*g*i-m*n*a+t*g*a+r*n*p-t*o*p)*S,e[15]=(r*h*i-c*o*i+c*n*a-t*h*a-r*n*u+t*o*u)*S,this}scale(e){const t=this.elements,n=e.x,i=e.y,A=e.z;return t[0]*=n,t[4]*=i,t[8]*=A,t[1]*=n,t[5]*=i,t[9]*=A,t[2]*=n,t[6]*=i,t[10]*=A,t[3]*=n,t[7]*=i,t[11]*=A,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),A=1-n,r=e.x,o=e.y,a=e.z,l=A*r,c=A*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,A*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,A,r){return this.set(1,n,A,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,A=t._x,r=t._y,o=t._z,a=t._w,l=A+A,c=r+r,h=o+o,u=A*l,d=A*c,m=A*h,g=r*c,p=r*h,f=o*h,k=a*l,G=a*c,x=a*h,Z=n.x,E=n.y,S=n.z;return i[0]=(1-(g+f))*Z,i[1]=(d+x)*Z,i[2]=(m-G)*Z,i[3]=0,i[4]=(d-x)*E,i[5]=(1-(u+f))*E,i[6]=(p+k)*E,i[7]=0,i[8]=(m+G)*S,i[9]=(p-k)*S,i[10]=(1-(u+g))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;if(e.x=i[12],e.y=i[13],e.z=i[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let A=Es.set(i[0],i[1],i[2]).length();const r=Es.set(i[4],i[5],i[6]).length(),o=Es.set(i[8],i[9],i[10]).length();this.determinant()<0&&(A=-A),On.copy(this);const l=1/A,c=1/r,h=1/o;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=c,On.elements[5]*=c,On.elements[6]*=c,On.elements[8]*=h,On.elements[9]*=h,On.elements[10]*=h,t.setFromRotationMatrix(On),n.x=A,n.y=r,n.z=o,this}makePerspective(e,t,n,i,A,r,o=ni,a=!1){const l=this.elements,c=2*A/(t-e),h=2*A/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let m,g;if(a)m=A/(r-A),g=r*A/(r-A);else if(o===ni)m=-(r+A)/(r-A),g=-2*r*A/(r-A);else if(o===Eo)m=-r/(r-A),g=-r*A/(r-A);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,A,r,o=ni,a=!1){const l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i);let m,g;if(a)m=1/(r-A),g=r/(r-A);else if(o===ni)m=-2/(r-A),g=-(r+A)/(r-A);else if(o===Eo)m=-1/(r-A),g=-A/(r-A);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Es=new b,On=new He,Pp=new b(0,0,0),Fp=new b(1,1,1),Ni=new b,Br=new b,_n=new b,Eh=new He,yh=new Hn;class ai{constructor(e=0,t=0,n=0,i=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,A=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,A)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-h,A),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(a,A));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,A)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,A)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,A)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yh.setFromEuler(this),this.setFromQuaternion(yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class Zc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Up=0;const Sh=new b,ys=new Hn,mi=new He,Ir=new b,SA=new b,Lp=new b,Op=new Hn,bh=new b(1,0,0),wh=new b(0,1,0),Th=new b(0,0,1),Ch={type:"added"},Vp={type:"removed"},Ss={type:"childadded",child:null},fa={type:"childremoved",child:null};class Et extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new b,t=new ai,n=new Hn,i=new b(1,1,1);function A(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(A),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new Xe}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(bh,e)}rotateY(e){return this.rotateOnAxis(wh,e)}rotateZ(e){return this.rotateOnAxis(Th,e)}translateOnAxis(e,t){return Sh.copy(e).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bh,e)}translateY(e){return this.translateOnAxis(wh,e)}translateZ(e){return this.translateOnAxis(Th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ir.copy(e):Ir.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),SA.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(SA,Ir,this.up):mi.lookAt(Ir,SA,this.up),this.quaternion.setFromRotationMatrix(mi),i&&(mi.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(mi),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ch),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vp),fa.child=e,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ch),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let A=0,r=i.length;A<r;A++)i[A].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(SA,e,Lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(SA,Op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let A=0,r=i.length;A<r;A++)i[A].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function A(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=A(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){const h=a[l];A(e.shapes,h)}else A(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(A(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(A(e.materials,this.material[a]));i.material=o}else i.material=A(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const a=this.animations[o];i.animations.push(A(e.animations,a))}}if(t){const o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(o){const a=[];for(const l in o){const c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Et.DEFAULT_UP=new b(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new b,gi=new b,pa=new b,Ri=new b,bs=new b,ws=new b,Bh=new b,ma=new b,ga=new b,Ra=new b,ka=new vt,Ga=new vt,xa=new vt;class In{constructor(e=new b,t=new b,n=new b){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Vn.subVectors(e,t),i.cross(Vn);const A=i.lengthSq();return A>0?i.multiplyScalar(1/Math.sqrt(A)):i.set(0,0,0)}static getBarycoord(e,t,n,i,A){Vn.subVectors(i,t),gi.subVectors(n,t),pa.subVectors(e,t);const r=Vn.dot(Vn),o=Vn.dot(gi),a=Vn.dot(pa),l=gi.dot(gi),c=gi.dot(pa),h=r*l-o*o;if(h===0)return A.set(0,0,0),null;const u=1/h,d=(l*a-o*c)*u,m=(r*c-o*a)*u;return A.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,i,A,r,o,a){return this.getBarycoord(e,t,n,i,Ri)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(A,Ri.x),a.addScaledVector(r,Ri.y),a.addScaledVector(o,Ri.z),a)}static getInterpolatedAttribute(e,t,n,i,A,r){return ka.setScalar(0),Ga.setScalar(0),xa.setScalar(0),ka.fromBufferAttribute(e,t),Ga.fromBufferAttribute(e,n),xa.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ka,A.x),r.addScaledVector(Ga,A.y),r.addScaledVector(xa,A.z),r}static isFrontFacing(e,t,n,i){return Vn.subVectors(n,t),gi.subVectors(e,t),Vn.cross(gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Vn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,A){return In.getInterpolation(e,this.a,this.b,this.c,t,n,i,A)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,A=this.c;let r,o;bs.subVectors(i,n),ws.subVectors(A,n),ma.subVectors(e,n);const a=bs.dot(ma),l=ws.dot(ma);if(a<=0&&l<=0)return t.copy(n);ga.subVectors(e,i);const c=bs.dot(ga),h=ws.dot(ga);if(c>=0&&h<=c)return t.copy(i);const u=a*h-c*l;if(u<=0&&a>=0&&c<=0)return r=a/(a-c),t.copy(n).addScaledVector(bs,r);Ra.subVectors(e,A);const d=bs.dot(Ra),m=ws.dot(Ra);if(m>=0&&d<=m)return t.copy(A);const g=d*l-a*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(ws,o);const p=c*m-d*h;if(p<=0&&h-c>=0&&d-m>=0)return Bh.subVectors(A,i),o=(h-c)/(h-c+(d-m)),t.copy(i).addScaledVector(Bh,o);const f=1/(p+g+u);return r=g*f,o=u*f,t.copy(n).addScaledVector(bs,r).addScaledVector(ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function _a(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=xc(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const A=n<=.5?n*(1+t):n+t-n*t,r=2*n-A;this.r=_a(r,A,e+1/3),this.g=_a(r,A,e),this.b=_a(r,A,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=Ft){function n(A){A!==void 0&&parseFloat(A)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let A;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(A=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(A[4]),this.setRGB(Math.min(255,parseInt(A[1],10))/255,Math.min(255,parseInt(A[2],10))/255,Math.min(255,parseInt(A[3],10))/255,t);if(A=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(A[4]),this.setRGB(Math.min(100,parseInt(A[1],10))/100,Math.min(100,parseInt(A[2],10))/100,Math.min(100,parseInt(A[3],10))/100,t);break;case"hsl":case"hsla":if(A=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(A[4]),this.setHSL(parseFloat(A[1])/360,parseFloat(A[2])/100,parseFloat(A[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const A=i[1],r=A.length;if(r===3)return this.setRGB(parseInt(A.charAt(0),16)/15,parseInt(A.charAt(1),16)/15,parseInt(A.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(A,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const n=hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return st.workingToColorSpace(en.copy(this),e),Math.round(qe(en.r*255,0,255))*65536+Math.round(qe(en.g*255,0,255))*256+Math.round(qe(en.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(en.copy(this),t);const n=en.r,i=en.g,A=en.b,r=Math.max(n,i,A),o=Math.min(n,i,A);let a,l;const c=(o+r)/2;if(o===r)a=0,l=0;else{const h=r-o;switch(l=c<=.5?h/(r+o):h/(2-r-o),r){case n:a=(i-A)/h+(i<A?6:0);break;case i:a=(A-n)/h+2;break;case A:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Ft){st.workingToColorSpace(en.copy(this),e);const t=en.r,n=en.g,i=en.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Dr);const n=XA(Pi.h,Dr.h,t),i=XA(Pi.s,Dr.s,t),A=XA(Pi.l,Dr.l,t);return this.setHSL(n,i,A),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,A=e.elements;return this.r=A[0]*t+A[3]*n+A[6]*i,this.g=A[1]*t+A[4]*n+A[7]*i,this.b=A[2]*t+A[5]*n+A[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new xe;xe.NAMES=hd;let Wp=0;class zn extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=Qs,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=qa,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=eA,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==eA&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(A){const r=[];for(const o in A){const a=A[o];delete a.metadata,r.push(a)}return r}if(t){const A=i(e.textures),r=i(e.images);A.length>0&&(n.textures=A),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let A=0;A!==i;++A)n[A]=t[A].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class It extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new b,Nr=new ae;let Hp=0;class Xt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,A=this.itemSize;i<A;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,A){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),A=mt(A,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=A,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}}class ud extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class dd extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class nt extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let zp=0;const Sn=new He,Za=new Et,Ts=new b,Zn=new kn,bA=new kn,zt=new b;class Rt extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ld(e)?dd:ud)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const A=new Xe().getNormalMatrix(e);n.applyNormalMatrix(A),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,A=e.length;i<A;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new nt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const A=e[i];t.setXYZ(i,A.x,A.y,A.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const A=t[n];Zn.setFromBufferAttribute(A),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(e){const n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let A=0,r=t.length;A<r;A++){const o=t[A];bA.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(Zn.min,bA.min),Zn.expandByPoint(zt),zt.addVectors(Zn.max,bA.max),Zn.expandByPoint(zt)):(Zn.expandByPoint(bA.min),Zn.expandByPoint(bA.max))}Zn.getCenter(n);let i=0;for(let A=0,r=e.count;A<r;A++)zt.fromBufferAttribute(e,A),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let A=0,r=t.length;A<r;A++){const o=t[A],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)zt.fromBufferAttribute(o,l),a&&(Ts.fromBufferAttribute(e,l),zt.add(Ts)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,A=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],a=[];for(let T=0;T<n.count;T++)o[T]=new b,a[T]=new b;const l=new b,c=new b,h=new b,u=new ae,d=new ae,m=new ae,g=new b,p=new b;function f(T,_,v){l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,v),u.fromBufferAttribute(A,T),d.fromBufferAttribute(A,_),m.fromBufferAttribute(A,v),c.sub(l),h.sub(l),d.sub(u),m.sub(u);const w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(w),p.copy(h).multiplyScalar(d.x).addScaledVector(c,-m.x).multiplyScalar(w),o[T].add(g),o[_].add(g),o[v].add(g),a[T].add(p),a[_].add(p),a[v].add(p))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let T=0,_=k.length;T<_;++T){const v=k[T],w=v.start,N=v.count;for(let C=w,B=w+N;C<B;C+=3)f(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const G=new b,x=new b,Z=new b,E=new b;function S(T){Z.fromBufferAttribute(i,T),E.copy(Z);const _=o[T];G.copy(_),G.sub(Z.multiplyScalar(Z.dot(_))).normalize(),x.crossVectors(E,_);const w=x.dot(a[T])<0?-1:1;r.setXYZW(T,G.x,G.y,G.z,w)}for(let T=0,_=k.length;T<_;++T){const v=k[T],w=v.start,N=v.count;for(let C=w,B=w+N;C<B;C+=3)S(e.getX(C+0)),S(e.getX(C+1)),S(e.getX(C+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new b,A=new b,r=new b,o=new b,a=new b,l=new b,c=new b,h=new b;if(e)for(let u=0,d=e.count;u<d;u+=3){const m=e.getX(u+0),g=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,m),A.fromBufferAttribute(t,g),r.fromBufferAttribute(t,p),c.subVectors(r,A),h.subVectors(i,A),c.cross(h),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),o.add(c),a.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),A.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,A),h.subVectors(i,A),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,a){const l=o.array,c=o.itemSize,h=o.normalized,u=new l.constructor(a.length*c);let d=0,m=0;for(let g=0,p=a.length;g<p;g++){o.isInterleavedBufferAttribute?d=a[g]*o.data.stride+o.offset:d=a[g]*c;for(let f=0;f<c;f++)u[m++]=l[d++]}return new Xt(u,c,h)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,n=this.index.array,i=this.attributes;for(const o in i){const a=i[o],l=e(a,n);t.setAttribute(o,l)}const A=this.morphAttributes;for(const o in A){const a=[],l=A[o];for(let c=0,h=l.length;c<h;c++){const u=l[c],d=e(u,n);a.push(d)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,a=r.length;o<a;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const a=this.parameters;for(const l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const a in n){const l=n[a];e.data.attributes[a]=l.toJSON(e.data)}const i={};let A=!1;for(const a in this.morphAttributes){const l=this.morphAttributes[a],c=[];for(let h=0,u=l.length;h<u;h++){const d=l[h];c.push(d.toJSON(e.data))}c.length>0&&(i[a]=c,A=!0)}A&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const c=i[l];this.setAttribute(l,c.clone(t))}const A=e.morphAttributes;for(const l in A){const c=[],h=A[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,c=r.length;l<c;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ih=new He,is=new Gr,Pr=new ci,Dh=new b,Fr=new b,Ur=new b,Lr=new b,va=new b,Or=new b,Nh=new b,Vr=new b;class ze extends Et{constructor(e=new Rt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let A=0,r=i.length;A<r;A++){const o=i[A].name||String(A);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=A}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,A=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(A&&o){Or.set(0,0,0);for(let a=0,l=A.length;a<l;a++){const c=o[a],h=A[a];c!==0&&(va.fromBufferAttribute(h,e),r?Or.addScaledVector(va,c):Or.addScaledVector(va.sub(t),c))}t.add(Or)}return t}raycast(e,t){const n=this.geometry,i=this.material,A=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(A),is.copy(e.ray).recast(e.near),!(Pr.containsPoint(is.origin)===!1&&(is.intersectSphere(Pr,Dh)===null||is.origin.distanceToSquared(Dh)>(e.far-e.near)**2))&&(Ih.copy(A).invert(),is.copy(e.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let i;const A=this.geometry,r=this.material,o=A.index,a=A.attributes.position,l=A.attributes.uv,c=A.attributes.uv1,h=A.attributes.normal,u=A.groups,d=A.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){const p=u[m],f=r[p.materialIndex],k=Math.max(p.start,d.start),G=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=k,Z=G;x<Z;x+=3){const E=o.getX(x),S=o.getX(x+1),T=o.getX(x+2);i=Wr(this,f,e,n,l,c,h,E,S,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=m,f=g;p<f;p+=3){const k=o.getX(p),G=o.getX(p+1),x=o.getX(p+2);i=Wr(this,r,e,n,l,c,h,k,G,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){const p=u[m],f=r[p.materialIndex],k=Math.max(p.start,d.start),G=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=k,Z=G;x<Z;x+=3){const E=x,S=x+1,T=x+2;i=Wr(this,f,e,n,l,c,h,E,S,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=m,f=g;p<f;p+=3){const k=p,G=p+1,x=p+2;i=Wr(this,r,e,n,l,c,h,k,G,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Qp(s,e,t,n,i,A,r,o){let a;if(e.side===sn?a=n.intersectTriangle(r,A,i,!0,o):a=n.intersectTriangle(i,A,r,e.side===bi,o),a===null)return null;Vr.copy(o),Vr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Vr);return l<t.near||l>t.far?null:{distance:l,point:Vr.clone(),object:s}}function Wr(s,e,t,n,i,A,r,o,a,l){s.getVertexPosition(o,Fr),s.getVertexPosition(a,Ur),s.getVertexPosition(l,Lr);const c=Qp(s,e,t,n,Fr,Ur,Lr,Nh);if(c){const h=new b;In.getBarycoord(Nh,Fr,Ur,Lr,h),i&&(c.uv=In.getInterpolatedAttribute(i,o,a,l,h,new ae)),A&&(c.uv1=In.getInterpolatedAttribute(A,o,a,l,h,new ae)),r&&(c.normal=In.getInterpolatedAttribute(r,o,a,l,h,new b),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const u={a:o,b:a,c:l,normal:new b,materialIndex:0};In.getNormal(Fr,Ur,Lr,u.normal),c.face=u,c.barycoord=h}return c}class Ci extends Rt{constructor(e=1,t=1,n=1,i=1,A=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:A,depthSegments:r};const o=this;i=Math.floor(i),A=Math.floor(A),r=Math.floor(r);const a=[],l=[],c=[],h=[];let u=0,d=0;m("z","y","x",-1,-1,n,t,e,r,A,0),m("z","y","x",1,-1,n,t,-e,r,A,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,A,4),m("x","y","z",-1,-1,e,t,-n,i,A,5),this.setIndex(a),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2));function m(g,p,f,k,G,x,Z,E,S,T,_){const v=x/S,w=Z/T,N=x/2,C=Z/2,B=E/2,U=S+1,F=T+1;let O=0,W=0;const j=new b;for(let ne=0;ne<F;ne++){const oe=ne*w-C;for(let Qe=0;Qe<U;Qe++){const X=Qe*v-N;j[g]=X*k,j[p]=oe*G,j[f]=B,l.push(j.x,j.y,j.z),j[g]=0,j[p]=0,j[f]=E>0?1:-1,c.push(j.x,j.y,j.z),h.push(Qe/S),h.push(1-ne/T),O+=1}}for(let ne=0;ne<T;ne++)for(let oe=0;oe<S;oe++){const Qe=u+oe+U*ne,X=u+oe+U*(ne+1),ce=u+(oe+1)+U*(ne+1),Ae=u+(oe+1)+U*ne;a.push(Qe,X,Ae),a.push(X,ce,Ae),W+=6}o.addGroup(d,W,_),d+=W,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function AA(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function an(s){const e={};for(let t=0;t<s.length;t++){const n=AA(s[t]);for(const i in n)e[i]=n[i]}return e}function Xp(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function fd(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const or={clone:AA,merge:an};var Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ut extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=AA(e.uniforms),this.uniformsGroups=Xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class pd extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new b,Ph=new ae,Fh=new ae;class cn extends pd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sA*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(QA*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sA*2*Math.atan(Math.tan(QA*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Ph,Fh),t.subVectors(Fh,Ph)}setViewOffset(e,t,n,i,A,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=A,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(QA*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,A=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const a=r.fullWidth,l=r.fullHeight;A+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}const o=this.filmOffset;o!==0&&(A+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(A,A+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Cs=-90,Bs=1;class jp extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new cn(Cs,Bs,e,t);i.layers=this.layers,this.add(i);const A=new cn(Cs,Bs,e,t);A.layers=this.layers,this.add(A);const r=new cn(Cs,Bs,e,t);r.layers=this.layers,this.add(r);const o=new cn(Cs,Bs,e,t);o.layers=this.layers,this.add(o);const a=new cn(Cs,Bs,e,t);a.layers=this.layers,this.add(a);const l=new cn(Cs,Bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,A,r,o,a]=t;for(const l of t)this.remove(l);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),A.up.set(0,0,-1),A.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),A.up.set(0,0,1),A.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[A,r,o,a,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,A),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,a),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class md extends Vt{constructor(e=[],t=ds,n,i,A,r,o,a,l,c){super(e,t,n,i,A,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gd extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new md(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ci(5,5,5),A=new Ut({name:"CubemapFromEquirect",uniforms:AA(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:ii});A.uniforms.tEquirect.value=t;const r=new ze(i,A),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=Ot),new jp(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const A=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(A)}}class ct extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kp={type:"move"};class Ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,A=null,r=null;const o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,n),f=this._getHandJoint(l,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(A=t.getPose(e.gripSpace,n),A!==null&&(a.matrix.fromArray(A.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,A.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(A.linearVelocity)):a.hasLinearVelocity=!1,A.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(A.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&A!==null&&(i=A),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=A!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class vc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=t,this.far=n}clone(){return new vc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qp extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Rd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,A=this.stride;i<A;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new b;class ar{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,A){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),A=mt(A,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=A,this}clone(e){if(e===void 0){yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let A=0;A<this.itemSize;A++)t.push(this.data.array[i+A])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ar(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let A=0;A<this.itemSize;A++)t.push(this.data.array[i+A])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hi extends zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Is;const wA=new b,Ds=new b,Ns=new b,Ps=new ae,TA=new ae,kd=new He,Hr=new b,CA=new b,zr=new b,Uh=new ae,Ea=new ae,Lh=new ae;class Wi extends Et{constructor(e=new Hi){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rd(t,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new ar(n,3,0,!1)),Is.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=Is,this.material=e,this.center=new ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),kd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ns.z);const n=this.material.rotation;let i,A;n!==0&&(A=Math.cos(n),i=Math.sin(n));const r=this.center;Qr(Hr.set(-.5,-.5,0),Ns,r,Ds,i,A),Qr(CA.set(.5,-.5,0),Ns,r,Ds,i,A),Qr(zr.set(.5,.5,0),Ns,r,Ds,i,A),Uh.set(0,0),Ea.set(1,0),Lh.set(1,1);let o=e.ray.intersectTriangle(Hr,CA,zr,!1,wA);if(o===null&&(Qr(CA.set(-.5,.5,0),Ns,r,Ds,i,A),Ea.set(0,1),o=e.ray.intersectTriangle(Hr,zr,CA,!1,wA),o===null))return;const a=e.ray.origin.distanceTo(wA);a<e.near||a>e.far||t.push({distance:a,point:wA.clone(),uv:In.getInterpolation(wA,Hr,CA,zr,Uh,Ea,Lh,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Qr(s,e,t,n,i,A){Ps.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(TA.x=A*Ps.x-i*Ps.y,TA.y=i*Ps.x+A*Ps.y):TA.copy(Ps),s.copy(e),s.x+=TA.x,s.y+=TA.y,s.applyMatrix4(kd)}const Oh=new b,Vh=new vt,Wh=new vt,$p=new b,Hh=new He,Xr=new b,ya=new ci,zh=new He,Sa=new Gr;class em extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rh,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xr),this.boundingBox.expandByPoint(Xr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ci),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xr),this.boundingSphere.expandByPoint(Xr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),e.ray.intersectsSphere(ya)!==!1&&(zh.copy(i).invert(),Sa.copy(e.ray).applyMatrix4(zh),!(this.boundingBox!==null&&Sa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const A=1/e.manhattanLength();A!==1/0?e.multiplyScalar(A):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Vh.fromBufferAttribute(i.attributes.skinIndex,e),Wh.fromBufferAttribute(i.attributes.skinWeight,e),Oh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let A=0;A<4;A++){const r=Wh.getComponent(A);if(r!==0){const o=Vh.getComponent(A);Hh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector($p.copy(Oh).applyMatrix4(Hh),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Gd extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Mc extends Vt{constructor(e=null,t=1,n=1,i,A,r,o,a,l=Lt,c=Lt,h,u){super(null,r,o,a,l,c,i,A,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qh=new He,tm=new He;class Ec{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let A=0,r=e.length;A<r;A++){const o=e[A]?e[A].matrixWorld:tm;Qh.multiplyMatrices(o,t[A]),Qh.toArray(n,A*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ec(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Mc(t,e,e,Nn,Dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const A=e.bones[n];let r=t[A];r===void 0&&(Be("Skeleton: No bone found with UUID:",A),r=new Gd),this.bones.push(r),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,A=t.length;i<A;i++){const r=t[i];e.bones.push(r.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Vl extends Xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fs=new He,Xh=new He,Yr=[],Yh=new kn,nm=new He,BA=new ze,IA=new ci;class xd extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,nm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Yh.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Yh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),IA.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(IA)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,A=n.length+1,r=e*A+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(BA.geometry=this.geometry,BA.material=this.material,BA.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),IA.copy(this.boundingSphere),IA.applyMatrix4(n),e.ray.intersectsSphere(IA)!==!1))for(let A=0;A<i;A++){this.getMatrixAt(A,Fs),Xh.multiplyMatrices(n,Fs),BA.matrixWorld=Xh,BA.raycast(e,Yr);for(let r=0,o=Yr.length;r<o;r++){const a=Yr[r];a.instanceId=A,a.object=this,t.push(a)}Yr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mc(new Float32Array(i*this.count),i,this.count,fc,Dn));const A=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;A[a]=o,A.set(n,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ba=new b,im=new b,sm=new Xe;class Li{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ba.subVectors(n,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ba),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const A=-(e.start.dot(this.normal)+this.constant)/i;return A<0||A>1?null:t.copy(e.start).addScaledVector(n,A)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||sm.getNormalMatrix(e),i=this.coplanarPoint(ba).applyMatrix4(e),A=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(A),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ss=new ci,Am=new ae(.5,.5),Jr=new b;class yc{constructor(e=new Li,t=new Li,n=new Li,i=new Li,A=new Li,r=new Li){this.planes=[e,t,n,i,A,r]}set(e,t,n,i,A,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(A),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){const i=this.planes,A=e.elements,r=A[0],o=A[1],a=A[2],l=A[3],c=A[4],h=A[5],u=A[6],d=A[7],m=A[8],g=A[9],p=A[10],f=A[11],k=A[12],G=A[13],x=A[14],Z=A[15];if(i[0].setComponents(l-r,d-c,f-m,Z-k).normalize(),i[1].setComponents(l+r,d+c,f+m,Z+k).normalize(),i[2].setComponents(l+o,d+h,f+g,Z+G).normalize(),i[3].setComponents(l-o,d-h,f-g,Z-G).normalize(),n)i[4].setComponents(a,u,p,x).normalize(),i[5].setComponents(l-a,d-u,f-p,Z-x).normalize();else if(i[4].setComponents(l-a,d-u,f-p,Z-x).normalize(),t===ni)i[5].setComponents(l+a,d+u,f+p,Z+x).normalize();else if(t===Eo)i[5].setComponents(a,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);const t=Am.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let A=0;A<6;A++)if(t[A].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Jr.x=i.normal.x>0?e.max.x:e.min.x,Jr.y=i.normal.y>0?e.max.y:e.min.y,Jr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Sc extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const So=new b,bo=new b,Jh=new He,DA=new Gr,jr=new ci,wa=new b,jh=new b;class Uo extends Et{constructor(e=new Rt,t=new Sc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,A=t.count;i<A;i++)So.fromBufferAttribute(t,i-1),bo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=So.distanceTo(bo);e.setAttribute("lineDistance",new nt(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,A=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(i),jr.radius+=A,e.ray.intersectsSphere(jr)===!1)return;Jh.copy(i).invert(),DA.copy(e.ray).applyMatrix4(Jh);const o=A/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let g=d,p=m-1;g<p;g+=l){const f=c.getX(g),k=c.getX(g+1),G=Kr(this,e,DA,a,f,k,g);G&&t.push(G)}if(this.isLineLoop){const g=c.getX(m-1),p=c.getX(d),f=Kr(this,e,DA,a,g,p,m-1);f&&t.push(f)}}else{const d=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let g=d,p=m-1;g<p;g+=l){const f=Kr(this,e,DA,a,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){const g=Kr(this,e,DA,a,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let A=0,r=i.length;A<r;A++){const o=i[A].name||String(A);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=A}}}}}function Kr(s,e,t,n,i,A,r){const o=s.geometry.attributes.position;if(So.fromBufferAttribute(o,i),bo.fromBufferAttribute(o,A),t.distanceSqToSegment(So,bo,wa,jh)>n)return;wa.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(wa);if(!(l<e.near||l>e.far))return{distance:l,point:jh.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Kh=new b,qh=new b;class rm extends Uo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,A=t.count;i<A;i+=2)Kh.fromBufferAttribute(t,i),qh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Kh.distanceTo(qh);e.setAttribute("lineDistance",new nt(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class om extends Uo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class rA extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $h=new He,Wl=new Gr,qr=new ci,$r=new b;class lr extends Et{constructor(e=new Rt,t=new rA){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,A=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=A,e.ray.intersectsSphere(qr)===!1)return;$h.copy(i).invert(),Wl.copy(e.ray).applyMatrix4($h);const o=A/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let m=u,g=d;m<g;m++){const p=l.getX(m);$r.fromBufferAttribute(h,p),eu($r,p,a,i,e,t,this)}}else{const u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let m=u,g=d;m<g;m++)$r.fromBufferAttribute(h,m),eu($r,m,a,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let A=0,r=i.length;A<r;A++){const o=i[A].name||String(A);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=A}}}}}function eu(s,e,t,n,i,A,r){const o=Wl.distanceSqToPoint(s);if(o<t){const a=new b;Wl.closestPointToPoint(s,a),a.applyMatrix4(n);const l=i.ray.origin.distanceTo(a);if(l<i.near||l>i.far)return;A.push({distance:l,distanceToRay:Math.sqrt(o),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Lo extends Vt{constructor(e,t,n,i,A,r,o,a,l){super(e,t,n,i,A,r,o,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cr extends Vt{constructor(e,t,n=oi,i,A,r,o=Lt,a=Lt,l,c=wi,h=1){if(c!==wi&&c!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,i,A,r,o,a,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _c(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class am extends cr{constructor(e,t=oi,n=ds,i,A,r=Lt,o=Lt,a,l=wi){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,A,r,o,a,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class _d extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bc extends Rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const A=[],r=[],o=[],a=[],l=new b,c=new ae;r.push(0,0,0),o.push(0,0,1),a.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(r[u]/e+1)/2,c.y=(r[u+1]/e+1)/2,a.push(c.x,c.y)}for(let h=1;h<=t;h++)A.push(h,h+1,0);this.setIndex(A),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ki extends Rt{constructor(e=1,t=1,n=1,i=32,A=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:A,openEnded:r,thetaStart:o,thetaLength:a};const l=this;i=Math.floor(i),A=Math.floor(A);const c=[],h=[],u=[],d=[];let m=0;const g=[],p=n/2;let f=0;k(),r===!1&&(e>0&&G(!0),t>0&&G(!1)),this.setIndex(c),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(d,2));function k(){const x=new b,Z=new b;let E=0;const S=(t-e)/n;for(let T=0;T<=A;T++){const _=[],v=T/A,w=v*(t-e)+e;for(let N=0;N<=i;N++){const C=N/i,B=C*a+o,U=Math.sin(B),F=Math.cos(B);Z.x=w*U,Z.y=-v*n+p,Z.z=w*F,h.push(Z.x,Z.y,Z.z),x.set(U,S,F).normalize(),u.push(x.x,x.y,x.z),d.push(C,1-v),_.push(m++)}g.push(_)}for(let T=0;T<i;T++)for(let _=0;_<A;_++){const v=g[_][T],w=g[_+1][T],N=g[_+1][T+1],C=g[_][T+1];(e>0||_!==0)&&(c.push(v,w,C),E+=3),(t>0||_!==A-1)&&(c.push(w,N,C),E+=3)}l.addGroup(f,E,0),f+=E}function G(x){const Z=m,E=new ae,S=new b;let T=0;const _=x===!0?e:t,v=x===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,p*v,0),u.push(0,v,0),d.push(.5,.5),m++;const w=m;for(let N=0;N<=i;N++){const B=N/i*a+o,U=Math.cos(B),F=Math.sin(B);S.x=_*F,S.y=p*v,S.z=_*U,h.push(S.x,S.y,S.z),u.push(0,v,0),E.x=U*.5+.5,E.y=F*.5*v+.5,d.push(E.x,E.y),m++}for(let N=0;N<i;N++){const C=Z+N,B=w+N;x===!0?c.push(B,B+1,C):c.push(B+1,B,C),T+=3}l.addGroup(f,T,x===!0?1:2),f+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xr extends Rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const A=[],r=[];o(i),l(n),c(),this.setAttribute("position",new nt(A,3)),this.setAttribute("normal",new nt(A.slice(),3)),this.setAttribute("uv",new nt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(k){const G=new b,x=new b,Z=new b;for(let E=0;E<t.length;E+=3)d(t[E+0],G),d(t[E+1],x),d(t[E+2],Z),a(G,x,Z,k)}function a(k,G,x,Z){const E=Z+1,S=[];for(let T=0;T<=E;T++){S[T]=[];const _=k.clone().lerp(x,T/E),v=G.clone().lerp(x,T/E),w=E-T;for(let N=0;N<=w;N++)N===0&&T===E?S[T][N]=_:S[T][N]=_.clone().lerp(v,N/w)}for(let T=0;T<E;T++)for(let _=0;_<2*(E-T)-1;_++){const v=Math.floor(_/2);_%2===0?(u(S[T][v+1]),u(S[T+1][v]),u(S[T][v])):(u(S[T][v+1]),u(S[T+1][v+1]),u(S[T+1][v]))}}function l(k){const G=new b;for(let x=0;x<A.length;x+=3)G.x=A[x+0],G.y=A[x+1],G.z=A[x+2],G.normalize().multiplyScalar(k),A[x+0]=G.x,A[x+1]=G.y,A[x+2]=G.z}function c(){const k=new b;for(let G=0;G<A.length;G+=3){k.x=A[G+0],k.y=A[G+1],k.z=A[G+2];const x=p(k)/2/Math.PI+.5,Z=f(k)/Math.PI+.5;r.push(x,1-Z)}m(),h()}function h(){for(let k=0;k<r.length;k+=6){const G=r[k+0],x=r[k+2],Z=r[k+4],E=Math.max(G,x,Z),S=Math.min(G,x,Z);E>.9&&S<.1&&(G<.2&&(r[k+0]+=1),x<.2&&(r[k+2]+=1),Z<.2&&(r[k+4]+=1))}}function u(k){A.push(k.x,k.y,k.z)}function d(k,G){const x=k*3;G.x=e[x+0],G.y=e[x+1],G.z=e[x+2]}function m(){const k=new b,G=new b,x=new b,Z=new b,E=new ae,S=new ae,T=new ae;for(let _=0,v=0;_<A.length;_+=9,v+=6){k.set(A[_+0],A[_+1],A[_+2]),G.set(A[_+3],A[_+4],A[_+5]),x.set(A[_+6],A[_+7],A[_+8]),E.set(r[v+0],r[v+1]),S.set(r[v+2],r[v+3]),T.set(r[v+4],r[v+5]),Z.copy(k).add(G).add(x).divideScalar(3);const w=p(Z);g(E,v+0,k,w),g(S,v+2,G,w),g(T,v+4,x,w)}}function g(k,G,x,Z){Z<0&&k.x===1&&(r[G]=k.x-1),x.x===0&&x.z===0&&(r[G]=Z/2/Math.PI+.5)}function p(k){return Math.atan2(k.z,-k.x)}function f(k){return Math.atan2(-k.y,Math.sqrt(k.x*k.x+k.z*k.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.vertices,e.indices,e.radius,e.detail)}}class wc extends xr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,A=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(A,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wc(e.radius,e.detail)}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),A=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),A+=n.distanceTo(i),t.push(A),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const A=n.length;let r;t?r=t:r=e*n[A-1];let o=0,a=A-1,l;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(A-1);const c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(A-1)}getTangent(e,t){let i=e-1e-4,A=e+1e-4;i<0&&(i=0),A>1&&(A=1);const r=this.getPoint(i),o=this.getPoint(A),a=t||(r.isVector2?new ae:new b);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new b,i=[],A=[],r=[],o=new b,a=new He;for(let d=0;d<=e;d++){const m=d/e;i[d]=this.getTangentAt(m,new b)}A[0]=new b,r[0]=new b;let l=Number.MAX_VALUE;const c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),A[0].crossVectors(i[0],o),r[0].crossVectors(i[0],A[0]);for(let d=1;d<=e;d++){if(A[d]=A[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(qe(i[d-1].dot(i[d]),-1,1));A[d].applyMatrix4(a.makeRotationAxis(o,m))}r[d].crossVectors(i[d],A[d])}if(t===!0){let d=Math.acos(qe(A[0].dot(A[e]),-1,1));d/=e,i[0].dot(o.crossVectors(A[0],A[e]))>0&&(d=-d);for(let m=1;m<=e;m++)A[m].applyMatrix4(a.makeRotationAxis(i[m],d*m)),r[m].crossVectors(i[m],A[m])}return{tangents:i,normals:A,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Tc extends hi{constructor(e=0,t=0,n=1,i=1,A=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=A,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new ae){const n=t,i=Math.PI*2;let A=this.aEndAngle-this.aStartAngle;const r=Math.abs(A)<Number.EPSILON;for(;A<0;)A+=i;for(;A>i;)A-=i;A<Number.EPSILON&&(r?A=0:A=i),this.aClockwise===!0&&!r&&(A===i?A=-i:A=A-i);const o=this.aStartAngle+e*A;let a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=a-this.aX,d=l-this.aY;a=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class lm extends Tc{constructor(e,t,n,i,A,r){super(e,t,n,n,i,A,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Cc(){let s=0,e=0,t=0,n=0;function i(A,r,o,a){s=A,e=o,t=-3*A+3*r-2*o-a,n=2*A-2*r+o+a}return{initCatmullRom:function(A,r,o,a,l){i(r,o,l*(o-A),l*(a-r))},initNonuniformCatmullRom:function(A,r,o,a,l,c,h){let u=(r-A)/l-(o-A)/(l+c)+(o-r)/c,d=(o-r)/c-(a-r)/(c+h)+(a-o)/h;u*=c,d*=c,i(r,o,u,d)},calc:function(A){const r=A*A,o=r*A;return s+e*A+t*r+n*o}}}const eo=new b,Ta=new Cc,Ca=new Cc,Ba=new Cc;class Oo extends hi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new b){const n=t,i=this.points,A=i.length,r=(A-(this.closed?0:1))*e;let o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/A)+1)*A:a===0&&o===A-1&&(o=A-2,a=1);let l,c;this.closed||o>0?l=i[(o-1)%A]:(eo.subVectors(i[0],i[1]).add(i[0]),l=eo);const h=i[o%A],u=i[(o+1)%A];if(this.closed||o+2<A?c=i[(o+2)%A]:(eo.subVectors(i[A-1],i[A-2]).add(i[A-1]),c=eo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(c),d);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),Ta.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,m,g,p),Ca.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,m,g,p),Ba.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,m,g,p)}else this.curveType==="catmullrom"&&(Ta.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),Ca.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Ba.initCatmullRom(l.z,h.z,u.z,c.z,this.tension));return n.set(Ta.calc(a),Ca.calc(a),Ba.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new b().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function tu(s,e,t,n,i){const A=(n-e)*.5,r=(i-t)*.5,o=s*s,a=s*o;return(2*t-2*n+A+r)*a+(-3*t+3*n-2*A-r)*o+A*s+t}function cm(s,e){const t=1-s;return t*t*e}function hm(s,e){return 2*(1-s)*s*e}function um(s,e){return s*s*e}function YA(s,e,t,n){return cm(s,e)+hm(s,t)+um(s,n)}function dm(s,e){const t=1-s;return t*t*t*e}function fm(s,e){const t=1-s;return 3*t*t*s*e}function pm(s,e){return 3*(1-s)*s*s*e}function mm(s,e){return s*s*s*e}function JA(s,e,t,n,i){return dm(s,e)+fm(s,t)+pm(s,n)+mm(s,i)}class Zd extends hi{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){const n=t,i=this.v0,A=this.v1,r=this.v2,o=this.v3;return n.set(JA(e,i.x,A.x,r.x,o.x),JA(e,i.y,A.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gm extends hi{constructor(e=new b,t=new b,n=new b,i=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new b){const n=t,i=this.v0,A=this.v1,r=this.v2,o=this.v3;return n.set(JA(e,i.x,A.x,r.x,o.x),JA(e,i.y,A.y,r.y,o.y),JA(e,i.z,A.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vd extends hi{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rm extends hi{constructor(e=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new b){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Md extends hi{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,i=this.v0,A=this.v1,r=this.v2;return n.set(YA(e,i.x,A.x,r.x),YA(e,i.y,A.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ed extends hi{constructor(e=new b,t=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new b){const n=t,i=this.v0,A=this.v1,r=this.v2;return n.set(YA(e,i.x,A.x,r.x),YA(e,i.y,A.y,r.y),YA(e,i.z,A.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yd extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,i=this.points,A=(i.length-1)*e,r=Math.floor(A),o=A-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(tu(o,a.x,l.x,c.x,h.x),tu(o,a.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var Hl=Object.freeze({__proto__:null,ArcCurve:lm,CatmullRomCurve3:Oo,CubicBezierCurve:Zd,CubicBezierCurve3:gm,EllipseCurve:Tc,LineCurve:vd,LineCurve3:Rm,QuadraticBezierCurve:Md,QuadraticBezierCurve3:Ed,SplineCurve:yd});class km extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let A=0;for(;A<i.length;){if(i[A]>=n){const r=i[A]-n,o=this.curves[A],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,t)}A++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,A=this.curves;i<A.length;i++){const r=A[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let l=0;l<a.length;l++){const c=a[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Hl[i.type]().fromJSON(i))}return this}}class nu extends km{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new vd(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const A=new Md(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(A),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,A,r){const o=new Zd(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(A,r));return this.curves.push(o),this.currentPoint.set(A,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new yd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,A,r){const o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,n,i,A,r),this}absarc(e,t,n,i,A,r){return this.absellipse(e,t,n,n,i,A,r),this}ellipse(e,t,n,i,A,r,o,a){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,A,r,o,a),this}absellipse(e,t,n,i,A,r,o,a){const l=new Tc(e,t,n,i,A,r,o,a);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Sd extends nu{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new nu().fromJSON(i))}return this}}function Gm(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let A=bd(s,0,i,t,!0);const r=[];if(!A||A.next===A.prev)return r;let o,a,l;if(n&&(A=Mm(s,e,A,t)),s.length>80*t){o=s[0],a=s[1];let c=o,h=a;for(let u=t;u<i;u+=t){const d=s[u],m=s[u+1];d<o&&(o=d),m<a&&(a=m),d>c&&(c=d),m>h&&(h=m)}l=Math.max(c-o,h-a),l=l!==0?32767/l:0}return hr(A,r,t,o,a,l,0),r}function bd(s,e,t,n,i){let A;if(i===Nm(s,e,t,n)>0)for(let r=e;r<t;r+=n)A=iu(r/n|0,s[r],s[r+1],A);else for(let r=t-n;r>=e;r-=n)A=iu(r/n|0,s[r],s[r+1],A);return A&&oA(A,A.next)&&(dr(A),A=A.next),A}function fs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(oA(t,t.next)||wt(t.prev,t,t.next)===0)){if(dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function hr(s,e,t,n,i,A,r){if(!s)return;!r&&A&&wm(s,n,i,A);let o=s;for(;s.prev!==s.next;){const a=s.prev,l=s.next;if(A?_m(s,n,i,A):xm(s)){e.push(a.i,s.i,l.i),dr(s),s=l.next,o=l.next;continue}if(s=l,s===o){r?r===1?(s=Zm(fs(s),e),hr(s,e,t,n,i,A,2)):r===2&&vm(s,e,t,n,i,A):hr(fs(s),e,t,n,i,A,1);break}}}function xm(s){const e=s.prev,t=s,n=s.next;if(wt(e,t,n)>=0)return!1;const i=e.x,A=t.x,r=n.x,o=e.y,a=t.y,l=n.y,c=Math.min(i,A,r),h=Math.min(o,a,l),u=Math.max(i,A,r),d=Math.max(o,a,l);let m=n.next;for(;m!==e;){if(m.x>=c&&m.x<=u&&m.y>=h&&m.y<=d&&WA(i,o,A,a,r,l,m.x,m.y)&&wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _m(s,e,t,n){const i=s.prev,A=s,r=s.next;if(wt(i,A,r)>=0)return!1;const o=i.x,a=A.x,l=r.x,c=i.y,h=A.y,u=r.y,d=Math.min(o,a,l),m=Math.min(c,h,u),g=Math.max(o,a,l),p=Math.max(c,h,u),f=zl(d,m,e,t,n),k=zl(g,p,e,t,n);let G=s.prevZ,x=s.nextZ;for(;G&&G.z>=f&&x&&x.z<=k;){if(G.x>=d&&G.x<=g&&G.y>=m&&G.y<=p&&G!==i&&G!==r&&WA(o,c,a,h,l,u,G.x,G.y)&&wt(G.prev,G,G.next)>=0||(G=G.prevZ,x.x>=d&&x.x<=g&&x.y>=m&&x.y<=p&&x!==i&&x!==r&&WA(o,c,a,h,l,u,x.x,x.y)&&wt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;G&&G.z>=f;){if(G.x>=d&&G.x<=g&&G.y>=m&&G.y<=p&&G!==i&&G!==r&&WA(o,c,a,h,l,u,G.x,G.y)&&wt(G.prev,G,G.next)>=0)return!1;G=G.prevZ}for(;x&&x.z<=k;){if(x.x>=d&&x.x<=g&&x.y>=m&&x.y<=p&&x!==i&&x!==r&&WA(o,c,a,h,l,u,x.x,x.y)&&wt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Zm(s,e){let t=s;do{const n=t.prev,i=t.next.next;!oA(n,i)&&Td(n,t,t.next,i)&&ur(n,i)&&ur(i,n)&&(e.push(n.i,t.i,i.i),dr(t),dr(t.next),t=s=i),t=t.next}while(t!==s);return fs(t)}function vm(s,e,t,n,i,A){let r=s;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Bm(r,o)){let a=Cd(r,o);r=fs(r,r.next),a=fs(a,a.next),hr(r,e,t,n,i,A,0),hr(a,e,t,n,i,A,0);return}o=o.next}r=r.next}while(r!==s)}function Mm(s,e,t,n){const i=[];for(let A=0,r=e.length;A<r;A++){const o=e[A]*n,a=A<r-1?e[A+1]*n:s.length,l=bd(s,o,a,n,!1);l===l.next&&(l.steiner=!0),i.push(Cm(l))}i.sort(Em);for(let A=0;A<i.length;A++)t=ym(i[A],t);return t}function Em(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function ym(s,e){const t=Sm(s,e);if(!t)return e;const n=Cd(t,s);return fs(n,n.next),fs(t,t.next)}function Sm(s,e){let t=e;const n=s.x,i=s.y;let A=-1/0,r;if(oA(s,t))return t;do{if(oA(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>A&&(A=h,r=t.x<t.next.x?t:t.next,h===n))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,a=r.x,l=r.y;let c=1/0;t=r;do{if(n>=t.x&&t.x>=a&&n!==t.x&&wd(i<l?n:A,i,a,l,i<l?A:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);ur(t,s)&&(h<c||h===c&&(t.x>r.x||t.x===r.x&&bm(r,t)))&&(r=t,c=h)}t=t.next}while(t!==o);return r}function bm(s,e){return wt(s.prev,s,e.prev)<0&&wt(e.next,s,s.next)<0}function wm(s,e,t,n){let i=s;do i.z===0&&(i.z=zl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Tm(i)}function Tm(s){let e,t=1;do{let n=s,i;s=null;let A=null;for(e=0;n;){e++;let r=n,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let a=t;for(;o>0||a>0&&r;)o!==0&&(a===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,a--),A?A.nextZ=i:s=i,i.prevZ=A,A=i;n=r}A.nextZ=null,t*=2}while(e>1);return s}function zl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Cm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function wd(s,e,t,n,i,A,r,o){return(i-r)*(e-o)>=(s-r)*(A-o)&&(s-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(A-o)>=(i-r)*(n-o)}function WA(s,e,t,n,i,A,r,o){return!(s===r&&e===o)&&wd(s,e,t,n,i,A,r,o)}function Bm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Im(s,e)&&(ur(s,e)&&ur(e,s)&&Dm(s,e)&&(wt(s.prev,s,e.prev)||wt(s,e.prev,e))||oA(s,e)&&wt(s.prev,s,s.next)>0&&wt(e.prev,e,e.next)>0)}function wt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function oA(s,e){return s.x===e.x&&s.y===e.y}function Td(s,e,t,n){const i=no(wt(s,e,t)),A=no(wt(s,e,n)),r=no(wt(t,n,s)),o=no(wt(t,n,e));return!!(i!==A&&r!==o||i===0&&to(s,t,e)||A===0&&to(s,n,e)||r===0&&to(t,s,n)||o===0&&to(t,e,n))}function to(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function no(s){return s>0?1:s<0?-1:0}function Im(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Td(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ur(s,e){return wt(s.prev,s,s.next)<0?wt(s,e,s.next)>=0&&wt(s,s.prev,e)>=0:wt(s,e,s.prev)<0||wt(s,s.next,e)<0}function Dm(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,A=(s.y+e.y)/2;do t.y>A!=t.next.y>A&&t.next.y!==t.y&&i<(t.next.x-t.x)*(A-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Cd(s,e){const t=Ql(s.i,s.x,s.y),n=Ql(e.i,e.x,e.y),i=s.next,A=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,A.next=n,n.prev=A,n}function iu(s,e,t,n){const i=Ql(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function dr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ql(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nm(s,e,t,n){let i=0;for(let A=e,r=t-n;A<t;A+=n)i+=(s[r]-s[A])*(s[A+1]+s[r+1]),r=A;return i}class Pm{static triangulate(e,t,n=2){return Gm(e,t,n)}}class jA{static area(e){const t=e.length;let n=0;for(let i=t-1,A=0;A<t;i=A++)n+=e[i].x*e[A].y-e[A].x*e[i].y;return n*.5}static isClockWise(e){return jA.area(e)<0}static triangulateShape(e,t){const n=[],i=[],A=[];su(e),Au(n,e);let r=e.length;t.forEach(su);for(let a=0;a<t.length;a++)i.push(r),r+=t[a].length,Au(n,t[a]);const o=Pm.triangulate(n,i);for(let a=0;a<o.length;a+=3)A.push(o.slice(a,a+3));return A}}function su(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Au(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Vo extends xr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],A=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,A,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vo(e.radius,e.detail)}}class Ys extends xr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ys(e.radius,e.detail)}}class gs extends Rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const A=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,u=t/a,d=[],m=[],g=[],p=[];for(let f=0;f<c;f++){const k=f*u-r;for(let G=0;G<l;G++){const x=G*h-A;m.push(x,-k,0),g.push(0,0,1),p.push(G/o),p.push(1-f/a)}}for(let f=0;f<a;f++)for(let k=0;k<o;k++){const G=k+l*f,x=k+l*(f+1),Z=k+1+l*(f+1),E=k+1+l*f;d.push(G,x,E),d.push(x,Z,E)}this.setIndex(d),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(g,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bc extends Rt{constructor(e=.5,t=1,n=32,i=1,A=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:A,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],a=[],l=[],c=[];let h=e;const u=(t-e)/i,d=new b,m=new ae;for(let g=0;g<=i;g++){for(let p=0;p<=n;p++){const f=A+p/n*r;d.x=h*Math.cos(f),d.y=h*Math.sin(f),a.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,c.push(m.x,m.y)}h+=u}for(let g=0;g<i;g++){const p=g*(n+1);for(let f=0;f<n;f++){const k=f+p,G=k,x=k+n+1,Z=k+n+2,E=k+1;o.push(G,x,E),o.push(x,Z,E)}}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ic extends Rt{constructor(e=new Sd([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],A=[],r=[];let o=0,a=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(o,a,c),o+=a,a=0;this.setIndex(n),this.setAttribute("position",new nt(i,3)),this.setAttribute("normal",new nt(A,3)),this.setAttribute("uv",new nt(r,2));function l(c){const h=i.length/3,u=c.extractPoints(t);let d=u.shape;const m=u.holes;jA.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,f=m.length;p<f;p++){const k=m[p];jA.isClockWise(k)===!0&&(m[p]=k.reverse())}const g=jA.triangulateShape(d,m);for(let p=0,f=m.length;p<f;p++){const k=m[p];d=d.concat(k)}for(let p=0,f=d.length;p<f;p++){const k=d[p];i.push(k.x,k.y,0),A.push(0,0,1),r.push(k.x,k.y)}for(let p=0,f=g.length;p<f;p++){const k=g[p],G=k[0]+h,x=k[1]+h,Z=k[2]+h;n.push(G,x,Z),a+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Fm(t,e)}static fromJSON(e,t){const n=[];for(let i=0,A=e.shapes.length;i<A;i++){const r=t[e.shapes[i]];n.push(r)}return new Ic(n,e.curveSegments)}}function Fm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class gn extends Rt{constructor(e=1,t=32,n=16,i=0,A=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:A,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const a=Math.min(r+o,Math.PI);let l=0;const c=[],h=new b,u=new b,d=[],m=[],g=[],p=[];for(let f=0;f<=n;f++){const k=[],G=f/n;let x=0;f===0&&r===0?x=.5/t:f===n&&a===Math.PI&&(x=-.5/t);for(let Z=0;Z<=t;Z++){const E=Z/t;h.x=-e*Math.cos(i+E*A)*Math.sin(r+G*o),h.y=e*Math.cos(r+G*o),h.z=e*Math.sin(i+E*A)*Math.sin(r+G*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),p.push(E+x,1-G),k.push(l++)}c.push(k)}for(let f=0;f<n;f++)for(let k=0;k<t;k++){const G=c[f][k+1],x=c[f][k],Z=c[f+1][k],E=c[f+1][k+1];(f!==0||r>0)&&d.push(G,x,E),(f!==n-1||a<Math.PI)&&d.push(x,Z,E)}this.setIndex(d),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(g,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Yi extends Rt{constructor(e=1,t=.4,n=12,i=48,A=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:A},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],a=[],l=[],c=new b,h=new b,u=new b;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const g=m/i*A,p=d/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(g),h.y=(e+t*Math.cos(p))*Math.sin(g),h.z=t*Math.sin(p),o.push(h.x,h.y,h.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),u.subVectors(h,c).normalize(),a.push(u.x,u.y,u.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const g=(i+1)*d+m-1,p=(i+1)*(d-1)+m-1,f=(i+1)*(d-1)+m,k=(i+1)*d+m;r.push(g,p,k),r.push(p,f,k)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class _r extends Rt{constructor(e=new Ed(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,n=1,i=8,A=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:A};const r=e.computeFrenetFrames(t,A);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new b,a=new b,l=new ae;let c=new b;const h=[],u=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(d,2));function g(){for(let G=0;G<t;G++)p(G);p(A===!1?t:0),k(),f()}function p(G){c=e.getPointAt(G/t,c);const x=r.normals[G],Z=r.binormals[G];for(let E=0;E<=i;E++){const S=E/i*Math.PI*2,T=Math.sin(S),_=-Math.cos(S);a.x=_*x.x+T*Z.x,a.y=_*x.y+T*Z.y,a.z=_*x.z+T*Z.z,a.normalize(),u.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function f(){for(let G=1;G<=t;G++)for(let x=1;x<=i;x++){const Z=(i+1)*(G-1)+(x-1),E=(i+1)*G+(x-1),S=(i+1)*G+x,T=(i+1)*(G-1)+x;m.push(Z,E,T),m.push(E,S,T)}}function k(){for(let G=0;G<=t;G++)for(let x=0;x<=i;x++)l.x=G/t,l.y=x/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new _r(new Hl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Bd extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mt extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ui extends Mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Um extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lm extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function io(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Om(s){function e(i,A){return s[i]-s[A]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ru(s,e,t){const n=s.length,i=new s.constructor(n);for(let A=0,r=0;r!==n;++A){const o=t[A]*e;for(let a=0;a!==e;++a)i[r++]=s[o+a]}return i}function Id(s,e,t,n){let i=1,A=s[0];for(;A!==void 0&&A[n]===void 0;)A=s[i++];if(A===void 0)return;let r=A[n];if(r!==void 0)if(Array.isArray(r))do r=A[n],r!==void 0&&(e.push(A.time),t.push(...r)),A=s[i++];while(A!==void 0);else if(r.toArray!==void 0)do r=A[n],r!==void 0&&(e.push(A.time),r.toArray(t,t.length)),A=s[i++];while(A!==void 0);else do r=A[n],r!==void 0&&(e.push(A.time),t.push(r)),A=s[i++];while(A!==void 0)}class Zr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],A=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<A)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(A=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=A)){const o=t[1];e<o&&(n=2,A=o);for(let a=n-2;;){if(A===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=A,A=t[--n-1],e>=A)break t}r=n,n=0;break n}break e}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],A=t[n-1],A===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,A,i)}return this.interpolate_(n,A,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,A=e*i;for(let r=0;r!==i;++r)t[r]=n[A+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Vm extends Zr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(e,t,n){const i=this.parameterPositions;let A=e-2,r=e+1,o=i[A],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Hs:A=e,o=2*t-n;break;case vo:A=i.length-2,o=t+i[A]-i[A+1];break;default:A=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Hs:r=e,a=2*n-t;break;case vo:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}const l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=A*c,this._offsetNext=r*c}interpolate_(e,t,n,i){const A=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),g=m*m,p=g*m,f=-u*p+2*u*g-u*m,k=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*m+1,G=(-1-d)*p+(1.5+d)*g+.5*m,x=d*p-d*g;for(let Z=0;Z!==o;++Z)A[Z]=f*r[c+Z]+k*r[l+Z]+G*r[a+Z]+x*r[h+Z];return A}}class Dd extends Zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const A=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==o;++u)A[u]=r[l+u]*h+r[a+u]*c;return A}}class Wm extends Zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Yn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case sr:t=this.InterpolantFactoryMethodLinear;break;case sa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return sr;case this.InterpolantFactoryMethodSmooth:return sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let A=0,r=i-1;for(;A!==i&&n[A]<e;)++A;for(;r!==-1&&n[r]>t;)--r;if(++r,A!==0||r!==i){A>=r&&(r=Math.max(r,1),A=r-1);const o=this.getValueSize();this.times=n.slice(A,r),this.values=this.values.slice(A*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,A=n.length;A===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==A;o++){const a=n[o];if(typeof a=="number"&&isNaN(a)){Ue("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){Ue("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0&&hp(i))for(let o=0,a=i.length;o!==a;++o){const l=i[o];if(isNaN(l)){Ue("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sa,A=e.length-1;let r=1;for(let o=1;o<A;++o){let a=!1;const l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(i)a=!0;else{const h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){const g=t[h+m];if(g!==t[u+m]||g!==t[d+m]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];const h=o*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(A>0){e[r]=e[A];for(let o=A*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=sr;class mA extends Yn{constructor(e,t,n){super(e,t,n)}}mA.prototype.ValueTypeName="bool";mA.prototype.ValueBufferType=Array;mA.prototype.DefaultInterpolation=ir;mA.prototype.InterpolantFactoryMethodLinear=void 0;mA.prototype.InterpolantFactoryMethodSmooth=void 0;class Nd extends Yn{constructor(e,t,n,i){super(e,t,n,i)}}Nd.prototype.ValueTypeName="color";class aA extends Yn{constructor(e,t,n,i){super(e,t,n,i)}}aA.prototype.ValueTypeName="number";class Hm extends Zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const A=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t);let l=e*o;for(let c=l+o;l!==c;l+=4)Hn.slerpFlat(A,0,r,l-o,r,l,a);return A}}class lA extends Yn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Hm(this.times,this.values,this.getValueSize(),e)}}lA.prototype.ValueTypeName="quaternion";lA.prototype.InterpolantFactoryMethodSmooth=void 0;class gA extends Yn{constructor(e,t,n){super(e,t,n)}}gA.prototype.ValueTypeName="string";gA.prototype.ValueBufferType=Array;gA.prototype.DefaultInterpolation=ir;gA.prototype.InterpolantFactoryMethodLinear=void 0;gA.prototype.InterpolantFactoryMethodSmooth=void 0;class cA extends Yn{constructor(e,t,n,i){super(e,t,n,i)}}cA.prototype.ValueTypeName="vector";class Xl{constructor(e="",t=-1,n=[],i=Rc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Qm(n[r]).scale(i));const A=new this(e.name,e.duration,t,e.blendMode);return A.uuid=e.uuid,A.userData=JSON.parse(e.userData||"{}"),A}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let A=0,r=n.length;A!==r;++A)t.push(Yn.toJSON(n[A]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const A=t.length,r=[];for(let o=0;o<A;o++){let a=[],l=[];a.push((o+A-1)%A,o,(o+1)%A),l.push(0,1,0);const c=Om(a);a=ru(a,1,c),l=ru(l,1,c),!i&&a[0]===0&&(a.push(A),l.push(l[0])),r.push(new aA(".morphTargetInfluences["+t[o].name+"]",a,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},A=/^([\w-]*?)([\d]+)$/;for(let o=0,a=e.length;o<a;o++){const l=e[o],c=l.name.match(A);if(c&&c.length>1){const h=c[1];let u=i[h];u||(i[h]=u=[]),u.push(l)}}const r=[];for(const o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}static parseAnimation(e,t){if(Be("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ue("AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,d,m,g){if(d.length!==0){const p=[],f=[];Id(d,p,f,m),p.length!==0&&g.push(new h(u,p,f))}},i=[],A=e.name||"default",r=e.fps||30,o=e.blendMode;let a=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const d={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let g=0;g<u[m].morphTargets.length;g++)d[u[m].morphTargets[g]]=-1;for(const g in d){const p=[],f=[];for(let k=0;k!==u[m].morphTargets.length;++k){const G=u[m];p.push(G.time),f.push(G.morphTarget===g?1:0)}i.push(new aA(".morphTargetInfluence["+g+"]",p,f))}a=d.length*r}else{const d=".bones["+t[h].name+"]";n(cA,d+".position",u,"pos",i),n(lA,d+".quaternion",u,"rot",i),n(cA,d+".scale",u,"scl",i)}}return i.length===0?null:new this(A,a,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const A=this.tracks[n];t=Math.max(t,A.times[A.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function zm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return aA;case"vector":case"vector2":case"vector3":case"vector4":return cA;case"color":return Nd;case"quaternion":return lA;case"bool":case"boolean":return mA;case"string":return gA}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Qm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=zm(s.type);if(s.times===void 0){const t=[],n=[];Id(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const _i={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Xm{constructor(e,t,n){const i=this;let A=!1,r=0,o=0,a;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,A===!1&&i.onStart!==void 0&&i.onStart(c,r,o),A=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(A=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){const h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){const d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ym=new Xm;class RA{constructor(e){this.manager=e!==void 0?e:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,A){n.load(e,i,t,A)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}RA.DEFAULT_MATERIAL_NAME="__DEFAULT";const ki={};class Jm extends Error{constructor(e,t){super(e),this.response=t}}class Pd extends RA{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const A=_i.get(`file:${e}`);if(A!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(A),this.manager.itemEnd(e)},0),A;if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:n,onError:i});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,a=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const c=ki[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0;let g=0;const p=new ReadableStream({start(f){k();function k(){h.read().then(({done:G,value:x})=>{if(G)f.close();else{g+=x.byteLength;const Z=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let E=0,S=c.length;E<S;E++){const T=c[E];T.onProgress&&T.onProgress(Z)}f.enqueue(x),k()}},G=>{f.error(G)})}}});return new Response(p)}else throw new Jm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(a){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{_i.add(`file:${e}`,l);const c=ki[e];delete ki[e];for(let h=0,u=c.length;h<u;h++){const d=c[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const c=ki[e];if(c===void 0)throw this.manager.itemError(e),l;delete ki[e];for(let h=0,u=c.length;h<u;h++){const d=c[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Us=new WeakMap;class jm extends RA{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const A=this,r=_i.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)A.manager.itemStart(e),setTimeout(function(){t&&t(r),A.manager.itemEnd(e)},0);else{let h=Us.get(r);h===void 0&&(h=[],Us.set(r,h)),h.push({onLoad:t,onError:i})}return r}const o=Ar("img");function a(){c(),t&&t(this);const h=Us.get(this)||[];for(let u=0;u<h.length;u++){const d=h[u];d.onLoad&&d.onLoad(this)}Us.delete(this),A.manager.itemEnd(e)}function l(h){c(),i&&i(h),_i.remove(`image:${e}`);const u=Us.get(this)||[];for(let d=0;d<u.length;d++){const m=u[d];m.onError&&m.onError(h)}Us.delete(this),A.manager.itemError(e),A.manager.itemEnd(e)}function c(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,o),A.manager.itemStart(e),o.src=e,o}}class Dc extends RA{constructor(e){super(e)}load(e,t,n,i){const A=new Vt,r=new jm(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){A.image=o,A.needsUpdate=!0,t!==void 0&&t(A)},n,i),A}}class Wo extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Km extends Wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ia=new He,ou=new b,au=new b;class Nc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(ou),au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(au),t.updateMatrixWorld(),Ia.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ia,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ia)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class qm extends Nc{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=sA*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,A=e.distance||t.far;(n!==t.fov||i!==t.aspect||A!==t.far)&&(t.fov=n,t.aspect=i,t.far=A,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class $m extends Wo{constructor(e,t,n=0,i=Math.PI/3,A=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=i,this.penumbra=A,this.decay=r,this.map=null,this.shadow=new qm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class eg extends Nc{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}}class kA extends Wo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new eg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class vr extends pd{constructor(e=-1,t=1,n=1,i=-1,A=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=A,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,A,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=A,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let A=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;A+=l*this.view.offsetX,r=A+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(A,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class tg extends Nc{constructor(){super(new vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pc extends Wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new tg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class KA{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Da=new WeakMap;class ng extends RA{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const A=this,r=_i.get(`image-bitmap:${e}`);if(r!==void 0){if(A.manager.itemStart(e),r.then){r.then(l=>{if(Da.has(r)===!0)i&&i(Da.get(r)),A.manager.itemError(e),A.manager.itemEnd(e);else return t&&t(l),A.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(r),A.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const a=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(A.options,{colorSpaceConversion:"none"}))}).then(function(l){return _i.add(`image-bitmap:${e}`,l),t&&t(l),A.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Da.set(a,l),_i.remove(`image-bitmap:${e}`),A.manager.itemError(e),A.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,a),A.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class ig extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Fd{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class sg{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,A,r;switch(t){case"quaternion":i=this._slerp,A=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,A=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,A=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=A,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,A=e*i+i;let r=this.cumulativeWeight;if(r===0){for(let o=0;o!==i;++o)n[A+o]=n[o];r=t}else{r+=t;const o=t/r;this._mixBufferRegion(n,A,0,o,i)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,A=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,A<1){const a=t*this._origIndex;this._mixBufferRegion(n,i,a,1-A,t)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let a=t,l=t+t;a!==l;++a)if(n[a]!==n[a+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let A=n,r=i;A!==r;++A)t[A]=t[i+A%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,A){if(i>=.5)for(let r=0;r!==A;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){Hn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,A){const r=this._workIndex*A;Hn.multiplyQuaternionsFlat(e,r,e,t,e,n),Hn.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,A){const r=1-i;for(let o=0;o!==A;++o){const a=t+o;e[a]=e[a]*r+e[n+o]*i}}_lerpAdditive(e,t,n,i,A){for(let r=0;r!==A;++r){const o=t+r;e[o]=e[o]+e[n+r]*i}}}const Fc="\\[\\]\\.:\\/",Ag=new RegExp("["+Fc+"]","g"),Uc="[^"+Fc+"]",rg="[^"+Fc.replace("\\.","")+"]",og=/((?:WC+[\/:])*)/.source.replace("WC",Uc),ag=/(WCOD+)?/.source.replace("WCOD",rg),lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),hg=new RegExp("^"+og+ag+lg+cg+"$"),ug=["material","materials","bones","map"];class dg{constructor(e,t,n){const i=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,A=n.length;i!==A;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class dt{constructor(e,t,n){this.path=t,this.parsedPath=n||dt.parseTrackName(t),this.node=dt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new dt.Composite(e,t,n):new dt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(e){const t=hg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const A=n.nodeName.substring(i+1);ug.indexOf(A)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=A)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(A){for(let r=0;r<A.length;r++){const o=A[r];if(o.name===t||o.uuid===t)return o;const a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let A=t.propertyIndex;if(e||(e=dt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const r=e[i];if(r===void 0){const l=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(A!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[A]!==void 0&&(A=e.morphTargetDictionary[A])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=A}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}dt.Composite=dg;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class fg{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const A=t.tracks,r=A.length,o=new Array(r),a={endingStart:Ws,endingEnd:Ws};for(let l=0;l!==r;++l){const c=A[l].createInterpolant(null);o[l]=c,c.settings=a}this._interpolantSettings=a,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=$f,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,A=e._clip.duration,r=A/i,o=i/A;e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,A=i.time,r=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=A,a[1]=A+n,l[0]=e/r,l[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const A=this._startTime;if(A!==null){const a=(e-A)*n;a<0||n===0?t=0:(this._startTime=null,t=n*a)}t*=this._updateTimeScale(e);const r=this._updateTime(t),o=this._updateWeight(e);if(o>0){const a=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case tp:for(let c=0,h=a.length;c!==h;++c)a[c].evaluate(r),l[c].accumulateAdditive(o);break;case Rc:default:for(let c=0,h=a.length;c!==h;++c)a[c].evaluate(r),l[c].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,A=this._loopCount;const r=n===ep;if(e===0)return A===-1?i:r&&(A&1)===1?t-i:i;if(n===qf){A===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(A===-1&&(e>=0?(A=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,A+=Math.abs(o);const a=this.repetitions-A;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(a===1){const l=e<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=A,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(r&&(A&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Hs,i.endingEnd=Hs):(e?i.endingStart=this.zeroSlopeAtStart?Hs:Ws:i.endingStart=vo,t?i.endingEnd=this.zeroSlopeAtEnd?Hs:Ws:i.endingEnd=vo)}_scheduleFading(e,t,n){const i=this._mixer,A=i.time;let r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);const o=r.parameterPositions,a=r.sampleValues;return o[0]=A,a[0]=t,o[1]=A+e,a[1]=n,this}}const pg=new Float32Array(1);class mg extends ms{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,A=i.length,r=e._propertyBindings,o=e._interpolants,a=n.uuid,l=this._bindingsByRootAndName;let c=l[a];c===void 0&&(c={},l[a]=c);for(let h=0;h!==A;++h){const u=i[h],d=u.name;let m=c[d];if(m!==void 0)++m.referenceCount,r[h]=m;else{if(m=r[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,a,d));continue}const g=t&&t._propertyBindings[h].binding.parsedPath;m=new sg(dt.create(n,d,g),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,a,d),r[h]=m}o[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,A=this._actionsByClip[i];this._bindAction(e,A&&A.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const A=t[n];A.useCount++===0&&(this._lendBinding(A),A.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const A=t[n];--A.useCount===0&&(A.restoreOriginalState(),this._takeBackBinding(A))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,A=this._actionsByClip;let r=A[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,A[t]=r;else{const o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const A=e._clip.uuid,r=this._actionsByClip,o=r[A],a=o.knownActions,l=a[a.length-1],c=e._byClipCacheIndex;l._byClipCacheIndex=c,a[c]=l,a.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete h[u],a.length===0&&delete r[A],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const A=t[n];--A.referenceCount===0&&this._removeInactiveBinding(A)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,A=this._bindings;let r=i[t];r===void 0&&(r={},i[t]=r),r[n]=e,e._cacheIndex=A.length,A.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,A=n.path,r=this._bindingsByRootAndName,o=r[i],a=t[t.length-1],l=e._cacheIndex;a._cacheIndex=l,t[l]=a,t.pop(),delete o[A],Object.keys(o).length===0&&delete r[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Dd(new Float32Array(2),new Float32Array(2),1,pg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,A=t[i];e.__cacheIndex=i,t[i]=e,A.__cacheIndex=n,t[n]=A}clipAction(e,t,n){const i=t||this._root,A=i.uuid;let r=typeof e=="string"?Xl.findByName(i,e):e;const o=r!==null?r.uuid:e,a=this._actionsByClip[o];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Rc),a!==void 0){const h=a.actionByRoot[A];if(h!==void 0&&h.blendMode===n)return h;l=a.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const c=new fg(this,r,t,n);return this._bindAction(c,l),this._addInactiveAction(c,o,A),c}existingAction(e,t){const n=t||this._root,i=n.uuid,A=typeof e=="string"?Xl.findByName(n,e):e,r=A?A.uuid:e,o=this._actionsByClip[r];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,A=Math.sign(e),r=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,A,r);const o=this._bindings,a=this._nActiveBindings;for(let l=0;l!==a;++l)o[l].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,A=i[n];if(A!==void 0){const r=A.knownActions;for(let o=0,a=r.length;o!==a;++o){const l=r[o];this._deactivateAction(l);const c=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=c,t[c]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const r in n){const o=n[r].actionByRoot,a=o[t];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}const i=this._bindingsByRootAndName,A=i[t];if(A!==void 0)for(const r in A){const o=A[r];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const lu=new He;class Ud{constructor(e,t,n=0,i=1/0){this.ray=new Gr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lu),this}intersectObject(e,t=!0,n=[]){return Yl(e,this,n,t),n.sort(cu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,A=e.length;i<A;i++)Yl(e[i],this,n,t);return n.sort(cu),n}}function cu(s,e){return s.distance-e.distance}function Yl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const A=s.children;for(let r=0,o=A.length;r<o;r++)Yl(A[r],e,t,!0)}}function hu(s,e,t,n){const i=gg(n);switch(t){case Ad:return s*e;case fc:return s*e/i.components*i.byteLength;case pc:return s*e/i.components*i.byteLength;case iA:return s*e*2/i.components*i.byteLength;case mc:return s*e*2/i.components*i.byteLength;case rd:return s*e*3/i.components*i.byteLength;case Nn:return s*e*4/i.components*i.byteLength;case gc:return s*e*4/i.components*i.byteLength;case fo:case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ll:case hl:return Math.max(s,16)*Math.max(e,8)/4;case al:case cl:return Math.max(s,8)*Math.max(e,8)/2;case ul:case dl:case pl:case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fl:case gl:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Bl:case Il:case Dl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Nl:case Pl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Fl:case Ul:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gg(s){switch(s){case Mn:case td:return{byteLength:1,components:1};case tr:case nd:case En:return{byteLength:2,components:1};case uc:case dc:return{byteLength:2,components:4};case oi:case hc:case Dn:return{byteLength:4,components:1};case id:case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sc}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sc);function Ld(){let s=null,e=!1,t=null,n=null;function i(A,r){t(A,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(A){t=A},setContext:function(A){s=A}}}function Rg(s){const e=new WeakMap;function t(o,a){const l=o.array,c=o.usage,h=l.byteLength,u=s.createBuffer();s.bindBuffer(a,u),s.bufferData(a,l,c),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,a,l){const c=a.array,h=a.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,c);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){const m=h[u],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,h[u]=g)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){const g=h[d];s.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function A(o){o.isInterleavedBufferAttribute&&(o=o.data);const a=e.get(o);a&&(s.deleteBuffer(a.buffer),e.delete(o))}function r(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,a));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,a),l.version=o.version}}return{get:i,remove:A,update:r}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mg=`#ifdef USE_AOMAP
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
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cg=`#ifdef USE_IRIDESCENCE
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
#endif`,Bg=`#ifdef USE_BUMPMAP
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Wg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,eR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tR=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,AR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rR=`#ifdef USE_GRADIENTMAP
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
}`,oR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cR=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,hR=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,uR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mR=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,gR=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,RR=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kR=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,GR=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_R=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ER=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,SR=`#if defined( USE_POINTS_UV )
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
#endif`,bR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CR=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,IR=`#ifdef USE_MORPHTARGETS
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
#endif`,DR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,PR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,FR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,OR=`#ifdef USE_NORMALMAP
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
#endif`,VR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,YR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,JR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$R=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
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
			shadowCoord.z += shadowBias;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,i0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
void main () {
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,I0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,L0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,W0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,H0=`#define TOON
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
}`,z0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:kg,alphahash_pars_fragment:Gg,alphamap_fragment:xg,alphamap_pars_fragment:_g,alphatest_fragment:Zg,alphatest_pars_fragment:vg,aomap_fragment:Mg,aomap_pars_fragment:Eg,batching_pars_vertex:yg,batching_vertex:Sg,begin_vertex:bg,beginnormal_vertex:wg,bsdfs:Tg,iridescence_fragment:Cg,bumpmap_pars_fragment:Bg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Dg,clipping_planes_pars_vertex:Ng,clipping_planes_vertex:Pg,color_fragment:Fg,color_pars_fragment:Ug,color_pars_vertex:Lg,color_vertex:Og,common:Vg,cube_uv_reflection_fragment:Wg,defaultnormal_vertex:Hg,displacementmap_pars_vertex:zg,displacementmap_vertex:Qg,emissivemap_fragment:Xg,emissivemap_pars_fragment:Yg,colorspace_fragment:Jg,colorspace_pars_fragment:jg,envmap_fragment:Kg,envmap_common_pars_fragment:qg,envmap_pars_fragment:$g,envmap_pars_vertex:eR,envmap_physical_pars_fragment:hR,envmap_vertex:tR,fog_vertex:nR,fog_pars_vertex:iR,fog_fragment:sR,fog_pars_fragment:AR,gradientmap_pars_fragment:rR,lightmap_pars_fragment:oR,lights_lambert_fragment:aR,lights_lambert_pars_fragment:lR,lights_pars_begin:cR,lights_toon_fragment:uR,lights_toon_pars_fragment:dR,lights_phong_fragment:fR,lights_phong_pars_fragment:pR,lights_physical_fragment:mR,lights_physical_pars_fragment:gR,lights_fragment_begin:RR,lights_fragment_maps:kR,lights_fragment_end:GR,logdepthbuf_fragment:xR,logdepthbuf_pars_fragment:_R,logdepthbuf_pars_vertex:ZR,logdepthbuf_vertex:vR,map_fragment:MR,map_pars_fragment:ER,map_particle_fragment:yR,map_particle_pars_fragment:SR,metalnessmap_fragment:bR,metalnessmap_pars_fragment:wR,morphinstance_vertex:TR,morphcolor_vertex:CR,morphnormal_vertex:BR,morphtarget_pars_vertex:IR,morphtarget_vertex:DR,normal_fragment_begin:NR,normal_fragment_maps:PR,normal_pars_fragment:FR,normal_pars_vertex:UR,normal_vertex:LR,normalmap_pars_fragment:OR,clearcoat_normal_fragment_begin:VR,clearcoat_normal_fragment_maps:WR,clearcoat_pars_fragment:HR,iridescence_pars_fragment:zR,opaque_fragment:QR,packing:XR,premultiplied_alpha_fragment:YR,project_vertex:JR,dithering_fragment:jR,dithering_pars_fragment:KR,roughnessmap_fragment:qR,roughnessmap_pars_fragment:$R,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:t0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:A0,skinning_vertex:r0,skinnormal_vertex:o0,specularmap_fragment:a0,specularmap_pars_fragment:l0,tonemapping_fragment:c0,tonemapping_pars_fragment:h0,transmission_fragment:u0,transmission_pars_fragment:d0,uv_pars_fragment:f0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:R0,background_frag:k0,backgroundCube_vert:G0,backgroundCube_frag:x0,cube_vert:_0,cube_frag:Z0,depth_vert:v0,depth_frag:M0,distance_vert:E0,distance_frag:y0,equirect_vert:S0,equirect_frag:b0,linedashed_vert:w0,linedashed_frag:T0,meshbasic_vert:C0,meshbasic_frag:B0,meshlambert_vert:I0,meshlambert_frag:D0,meshmatcap_vert:N0,meshmatcap_frag:P0,meshnormal_vert:F0,meshnormal_frag:U0,meshphong_vert:L0,meshphong_frag:O0,meshphysical_vert:V0,meshphysical_frag:W0,meshtoon_vert:H0,meshtoon_frag:z0,points_vert:Q0,points_frag:X0,shadow_vert:Y0,shadow_frag:J0,sprite_vert:j0,sprite_frag:K0},me={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},qn={basic:{uniforms:an([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:an([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:an([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:an([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:an([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:an([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:an([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:an([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:an([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:an([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:an([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:an([me.common,me.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:an([me.lights,me.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};qn.physical={uniforms:an([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const so={r:0,b:0,g:0},As=new ai,q0=new He;function $0(s,e,t,n,i,A,r){const o=new xe(0);let a=A===!0?0:1,l,c,h=null,u=0,d=null;function m(G){let x=G.isScene===!0?G.background:null;return x&&x.isTexture&&(x=(G.backgroundBlurriness>0?t:e).get(x)),x}function g(G){let x=!1;const Z=m(G);Z===null?f(o,a):Z&&Z.isColor&&(f(Z,1),x=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(G,x){const Z=m(x);Z&&(Z.isCubeTexture||Z.mapping===Fo)?(c===void 0&&(c=new ze(new Ci(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:AA(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),As.copy(x.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,Z.isCubeTexture&&Z.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),c.material.uniforms.envMap.value=Z,c.material.uniforms.flipEnvMap.value=Z.isCubeTexture&&Z.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(As)),c.material.toneMapped=st.getTransfer(Z.colorSpace)!==ut,(h!==Z||u!==Z.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=Z,u=Z.version,d=s.toneMapping),c.layers.enableAll(),G.unshift(c,c.geometry,c.material,0,0,null)):Z&&Z.isTexture&&(l===void 0&&(l=new ze(new gs(2,2),new Ut({name:"BackgroundMaterial",uniforms:AA(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=Z,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=st.getTransfer(Z.colorSpace)!==ut,Z.matrixAutoUpdate===!0&&Z.updateMatrix(),l.material.uniforms.uvTransform.value.copy(Z.matrix),(h!==Z||u!==Z.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=Z,u=Z.version,d=s.toneMapping),l.layers.enableAll(),G.unshift(l,l.geometry,l.material,0,0,null))}function f(G,x){G.getRGB(so,fd(s)),n.buffers.color.setClear(so.r,so.g,so.b,x,r)}function k(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(G,x=1){o.set(G),a=x,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(G){a=G,f(o,a)},render:g,addToRenderList:p,dispose:k}}function ek(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let A=i,r=!1;function o(v,w,N,C,B){let U=!1;const F=h(C,N,w);A!==F&&(A=F,l(A.object)),U=d(v,C,N,B),U&&m(v,C,N,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,x(v,w,N,C),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function a(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function c(v){return s.deleteVertexArray(v)}function h(v,w,N){const C=N.wireframe===!0;let B=n[v.id];B===void 0&&(B={},n[v.id]=B);let U=B[w.id];U===void 0&&(U={},B[w.id]=U);let F=U[C];return F===void 0&&(F=u(a()),U[C]=F),F}function u(v){const w=[],N=[],C=[];for(let B=0;B<t;B++)w[B]=0,N[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:N,attributeDivisors:C,object:v,attributes:{},index:null}}function d(v,w,N,C){const B=A.attributes,U=w.attributes;let F=0;const O=N.getAttributes();for(const W in O)if(O[W].location>=0){const ne=B[W];let oe=U[W];if(oe===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor)),ne===void 0||ne.attribute!==oe||oe&&ne.data!==oe.data)return!0;F++}return A.attributesNum!==F||A.index!==C}function m(v,w,N,C){const B={},U=w.attributes;let F=0;const O=N.getAttributes();for(const W in O)if(O[W].location>=0){let ne=U[W];ne===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor));const oe={};oe.attribute=ne,ne&&ne.data&&(oe.data=ne.data),B[W]=oe,F++}A.attributes=B,A.attributesNum=F,A.index=C}function g(){const v=A.newAttributes;for(let w=0,N=v.length;w<N;w++)v[w]=0}function p(v){f(v,0)}function f(v,w){const N=A.newAttributes,C=A.enabledAttributes,B=A.attributeDivisors;N[v]=1,C[v]===0&&(s.enableVertexAttribArray(v),C[v]=1),B[v]!==w&&(s.vertexAttribDivisor(v,w),B[v]=w)}function k(){const v=A.newAttributes,w=A.enabledAttributes;for(let N=0,C=w.length;N<C;N++)w[N]!==v[N]&&(s.disableVertexAttribArray(N),w[N]=0)}function G(v,w,N,C,B,U,F){F===!0?s.vertexAttribIPointer(v,w,N,B,U):s.vertexAttribPointer(v,w,N,C,B,U)}function x(v,w,N,C){g();const B=C.attributes,U=N.getAttributes(),F=w.defaultAttributeValues;for(const O in U){const W=U[O];if(W.location>=0){let j=B[O];if(j===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){const ne=j.normalized,oe=j.itemSize,Qe=e.get(j);if(Qe===void 0)continue;const X=Qe.buffer,ce=Qe.type,Ae=Qe.bytesPerElement,z=ce===s.INT||ce===s.UNSIGNED_INT||j.gpuType===hc;if(j.isInterleavedBufferAttribute){const K=j.data,te=K.stride,Ze=j.offset;if(K.isInstancedInterleavedBuffer){for(let ge=0;ge<W.locationSize;ge++)f(W.location+ge,K.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ge=0;ge<W.locationSize;ge++)p(W.location+ge);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ge=0;ge<W.locationSize;ge++)G(W.location+ge,oe/W.locationSize,ce,ne,te*Ae,(Ze+oe/W.locationSize*ge)*Ae,z)}else{if(j.isInstancedBufferAttribute){for(let K=0;K<W.locationSize;K++)f(W.location+K,j.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let K=0;K<W.locationSize;K++)p(W.location+K);s.bindBuffer(s.ARRAY_BUFFER,X);for(let K=0;K<W.locationSize;K++)G(W.location+K,oe/W.locationSize,ce,ne,oe*Ae,oe/W.locationSize*K*Ae,z)}}else if(F!==void 0){const ne=F[O];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(W.location,ne);break;case 3:s.vertexAttrib3fv(W.location,ne);break;case 4:s.vertexAttrib4fv(W.location,ne);break;default:s.vertexAttrib1fv(W.location,ne)}}}}k()}function Z(){T();for(const v in n){const w=n[v];for(const N in w){const C=w[N];for(const B in C)c(C[B].object),delete C[B];delete w[N]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;const w=n[v.id];for(const N in w){const C=w[N];for(const B in C)c(C[B].object),delete C[B];delete w[N]}delete n[v.id]}function S(v){for(const w in n){const N=n[w];if(N[v.id]===void 0)continue;const C=N[v.id];for(const B in C)c(C[B].object),delete C[B];delete N[v.id]}}function T(){_(),r=!0,A!==i&&(A=i,l(A.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:_,dispose:Z,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:p,disableUnusedAttributes:k}}function tk(s,e,t){let n;function i(l){n=l}function A(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];t.update(d,n,1)}function a(l,c,h,u){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)r(l[m],c[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=c[g]*u[g];t.update(m,n,1)}}this.setMode=i,this.render=A,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function nk(s,e,t,n){let i;function A(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(S){return!(S!==Nn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const T=S===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Mn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Dn&&!T)}function a(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const c=a(l);c!==l&&(Be("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),k=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),G=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),Z=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:A,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:k,maxVaryings:G,maxFragmentUniforms:x,maxSamples:Z,samples:E}}function ik(s){const e=this;let t=null,n=0,i=!1,A=!1;const r=new Li,o=new Xe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){A=!0,c(null)},this.endShadows=function(){A=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){const m=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,f=s.get(h);if(!i||m===null||m.length===0||A&&!p)A?c(null):l();else{const k=A?0:n,G=k*4;let x=f.clippingState||null;a.value=x,x=c(m,u,G,d);for(let Z=0;Z!==G;++Z)x[Z]=t[Z];f.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=k}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,u,d,m){const g=h!==null?h.length:0;let p=null;if(g!==0){if(p=a.value,m!==!0||p===null){const f=d+g*4,k=u.matrixWorldInverse;o.getNormalMatrix(k),(p===null||p.length<f)&&(p=new Float32Array(f));for(let G=0,x=d;G!==g;++G,x+=4)r.copy(h[G]).applyMatrix4(k,o),r.normal.toArray(p,x),p[x+3]=r.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function sk(s){let e=new WeakMap;function t(r,o){return o===rl?r.mapping=ds:o===ol&&(r.mapping=tA),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===rl||o===ol)if(e.has(r)){const a=e.get(r).texture;return t(a,r.mapping)}else{const a=r.image;if(a&&a.height>0){const l=new gd(a.height);return l.fromEquirectangularTexture(s,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function A(){e=new WeakMap}return{get:n,dispose:A}}const zi=4,uu=[.125,.215,.35,.446,.526,.582],ls=20,Ak=256,NA=new vr,du=new xe;let Na=null,Pa=0,Fa=0,Ua=!1;const rk=new b;class fu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,A={}){const{size:r=256,position:o=rk}=A;Na=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a,o),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Na,Pa,Fa),this._renderer.xr.enabled=Ua,e.scissorTest=!1,Ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===tA?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Na=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:En,format:Nn,colorSpace:un,depthBuffer:!1},i=pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(e,t,n);const{_lodMax:A}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ok(A)),this._blurMaterial=lk(A,e,t),this._ggxMaterial=ak(A,e,t)}return i}_compileMaterial(e){const t=new ze(new Rt,e);this._renderer.compile(t,NA)}_sceneToCubeUV(e,t,n,i,A){const a=new cn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(du),h.toneMapping=si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ze(new Ci,new It({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,p=g.material;let f=!1;const k=e.background;k?k.isColor&&(p.color.copy(k),e.background=null,f=!0):(p.color.copy(du),f=!0);for(let G=0;G<6;G++){const x=G%3;x===0?(a.up.set(0,l[G],0),a.position.set(A.x,A.y,A.z),a.lookAt(A.x+c[G],A.y,A.z)):x===1?(a.up.set(0,0,l[G]),a.position.set(A.x,A.y,A.z),a.lookAt(A.x,A.y+c[G],A.z)):(a.up.set(0,l[G],0),a.position.set(A.x,A.y,A.z),a.lookAt(A.x,A.y,A.z+c[G]));const Z=this._cubeSize;Ls(i,x*Z,G>2?Z:0,Z,Z),h.setRenderTarget(i),f&&h.render(g,a),h.render(e,a)}h.toneMapping=d,h.autoClear=u,e.background=k}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ds||e.mapping===tA;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());const A=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=A;const o=A.uniforms;o.envMap.value=e;const a=this._cubeSize;Ls(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(r,NA)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let A=1;A<i;A++)this._applyGGXFilter(e,A-1,A);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,A=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const a=r.uniforms,l=n/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-c*c),u=0+l*1.25,d=h*u,{_lodMax:m}=this,g=this._sizeLods[n],p=3*g*(n>m-zi?n-m+zi:0),f=4*(this._cubeSize-g);a.envMap.value=e.texture,a.roughness.value=d,a.mipInt.value=m-t,Ls(A,p,f,3*g,2*g),i.setRenderTarget(A),i.render(o,NA),a.envMap.value=A.texture,a.roughness.value=0,a.mipInt.value=m-n,Ls(e,p,f,3*g,2*g),i.setRenderTarget(e),i.render(o,NA)}_blur(e,t,n,i,A){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",A),this._halfBlur(r,e,n,n,i,"longitudinal",A)}_halfBlur(e,t,n,i,A,r,o){const a=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Ue("blur direction must be either latitudinal or longitudinal!");const c=3,h=this._lodMeshes[i];h.material=l;const u=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(A)?Math.PI/(2*d):2*Math.PI/(2*ls-1),g=A/m,p=isFinite(A)?1+Math.floor(c*g):ls;p>ls&&Be(`sigmaRadians, ${A}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ls}`);const f=[];let k=0;for(let S=0;S<ls;++S){const T=S/g,_=Math.exp(-T*T/2);f.push(_),S===0?k+=_:S<p&&(k+=2*_)}for(let S=0;S<f.length;S++)f[S]=f[S]/k;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:G}=this;u.dTheta.value=m,u.mipInt.value=G-n;const x=this._sizeLods[i],Z=3*x*(i>G-zi?i-G+zi:0),E=4*(this._cubeSize-x);Ls(t,Z,E,3*x,2*x),a.setRenderTarget(t),a.render(h,NA)}}function ok(s){const e=[],t=[],n=[];let i=s;const A=s-zi+1+uu.length;for(let r=0;r<A;r++){const o=Math.pow(2,i);e.push(o);let a=1/o;r>s-zi?a=uu[r-s+zi-1]:r===0&&(a=0),t.push(a);const l=1/(o-2),c=-l,h=1+l,u=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,m=6,g=3,p=2,f=1,k=new Float32Array(g*m*d),G=new Float32Array(p*m*d),x=new Float32Array(f*m*d);for(let E=0;E<d;E++){const S=E%3*2/3-1,T=E>2?0:-1,_=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];k.set(_,g*m*E),G.set(u,p*m*E);const v=[E,E,E,E,E,E];x.set(v,f*m*E)}const Z=new Rt;Z.setAttribute("position",new Xt(k,g)),Z.setAttribute("uv",new Xt(G,p)),Z.setAttribute("faceIndex",new Xt(x,f)),n.push(new ze(Z,null)),i>zi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function pu(s,e,t){const n=new mn(s,e,t);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ls(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ak(s,e,t){return new Ut({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ak,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ho(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function lk(s,e,t){const n=new Float32Array(ls),i=new b(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function mu(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function gu(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Ho(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ck(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const a=o.mapping,l=a===rl||a===ol,c=a===ds||a===tA;if(l||c){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new fu(s)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return l&&d&&d.height>0||c&&d&&i(d)?(t===null&&(t=new fu(s)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",A),h.texture):null}}}return o}function i(o){let a=0;const l=6;for(let c=0;c<l;c++)o[c]!==void 0&&a++;return a===l}function A(o){const a=o.target;a.removeEventListener("dispose",A);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function hk(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&rr("WebGLRenderer: "+n+" extension not supported."),i}}}function uk(s,e,t,n){const i={},A=new WeakMap;function r(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete i[u.id];const d=A.get(u);d&&(e.remove(d),A.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function a(h){const u=h.attributes;for(const d in u)e.update(u[d],s.ARRAY_BUFFER)}function l(h){const u=[],d=h.index,m=h.attributes.position;let g=0;if(d!==null){const k=d.array;g=d.version;for(let G=0,x=k.length;G<x;G+=3){const Z=k[G+0],E=k[G+1],S=k[G+2];u.push(Z,E,E,S,S,Z)}}else if(m!==void 0){const k=m.array;g=m.version;for(let G=0,x=k.length/3-1;G<x;G+=3){const Z=G+0,E=G+1,S=G+2;u.push(Z,E,E,S,S,Z)}}else return;const p=new(ld(u)?dd:ud)(u,1);p.version=g;const f=A.get(h);f&&e.remove(f),A.set(h,p)}function c(h){const u=A.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return A.get(h)}return{get:o,update:a,getWireframeAttribute:c}}function dk(s,e,t){let n;function i(u){n=u}let A,r;function o(u){A=u.type,r=u.bytesPerElement}function a(u,d){s.drawElements(n,d,A,u*r),t.update(d,n,1)}function l(u,d,m){m!==0&&(s.drawElementsInstanced(n,d,A,u*r,m),t.update(d,n,m))}function c(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,A,u,0,m);let p=0;for(let f=0;f<m;f++)p+=d[f];t.update(p,n,1)}function h(u,d,m,g){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)l(u[f]/r,d[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,A,u,0,g,0,m);let f=0;for(let k=0;k<m;k++)f+=d[k]*g[k];t.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function fk(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(A,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(A/3);break;case s.LINES:t.lines+=o*(A/2);break;case s.LINE_STRIP:t.lines+=o*(A-1);break;case s.LINE_LOOP:t.lines+=o*A;break;case s.POINTS:t.points+=o*A;break;default:Ue("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function pk(s,e,t){const n=new WeakMap,i=new vt;function A(r,o,a){const l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let v=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var d=v;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],k=o.morphAttributes.normal||[],G=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),g===!0&&(x=2),p===!0&&(x=3);let Z=o.attributes.position.count*x,E=1;Z>e.maxTextureSize&&(E=Math.ceil(Z/e.maxTextureSize),Z=e.maxTextureSize);const S=new Float32Array(Z*E*4*h),T=new cd(S,Z,E,h);T.type=Dn,T.needsUpdate=!0;const _=x*4;for(let w=0;w<h;w++){const N=f[w],C=k[w],B=G[w],U=Z*E*4*w;for(let F=0;F<N.count;F++){const O=F*_;m===!0&&(i.fromBufferAttribute(N,F),S[U+O+0]=i.x,S[U+O+1]=i.y,S[U+O+2]=i.z,S[U+O+3]=0),g===!0&&(i.fromBufferAttribute(C,F),S[U+O+4]=i.x,S[U+O+5]=i.y,S[U+O+6]=i.z,S[U+O+7]=0),p===!0&&(i.fromBufferAttribute(B,F),S[U+O+8]=i.x,S[U+O+9]=i.y,S[U+O+10]=i.z,S[U+O+11]=B.itemSize===4?i.w:1)}}u={count:h,texture:T,size:new ae(Z,E)},n.set(o,u),o.addEventListener("dispose",v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let m=0;for(let p=0;p<l.length;p++)m+=l[p];const g=o.morphTargetsRelative?1:1-m;a.getUniforms().setValue(s,"morphTargetBaseInfluence",g),a.getUniforms().setValue(s,"morphTargetInfluences",l)}a.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:A}}function mk(s,e,t,n){let i=new WeakMap;function A(a){const l=n.render.frame,c=a.geometry,h=e.get(a,c);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==l&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),i.set(a,l))),a.isSkinnedMesh){const u=a.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return h}function r(){i=new WeakMap}function o(a){const l=a.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:A,dispose:r}}const gk={[Ac]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[Po]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[cc]:"NEUTRAL_TONE_MAPPING",[ac]:"CUSTOM_TONE_MAPPING"};function Rk(s,e,t,n,i){const A=new mn(e,t,{type:s,depthBuffer:n,stencilBuffer:i}),r=new mn(e,t,{type:En,depthBuffer:!1,stencilBuffer:!1}),o=new Rt;o.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new nt([0,2,0,0,2,0],2));const a=new Bd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new ze(o,a),c=new vr(-1,1,1,-1,0,1);let h=null,u=null,d=!1,m,g=null,p=[],f=!1;this.setSize=function(k,G){A.setSize(k,G),r.setSize(k,G);for(let x=0;x<p.length;x++){const Z=p[x];Z.setSize&&Z.setSize(k,G)}},this.setEffects=function(k){p=k,f=p.length>0&&p[0].isRenderPass===!0;const G=A.width,x=A.height;for(let Z=0;Z<p.length;Z++){const E=p[Z];E.setSize&&E.setSize(G,x)}},this.begin=function(k,G){if(d||k.toneMapping===si&&p.length===0)return!1;if(g=G,G!==null){const x=G.width,Z=G.height;(A.width!==x||A.height!==Z)&&this.setSize(x,Z)}return f===!1&&k.setRenderTarget(A),m=k.toneMapping,k.toneMapping=si,!0},this.hasRenderPass=function(){return f},this.end=function(k,G){k.toneMapping=m,d=!0;let x=A,Z=r;for(let E=0;E<p.length;E++){const S=p[E];if(S.enabled!==!1&&(S.render(k,Z,x,G),S.needsSwap!==!1)){const T=x;x=Z,Z=T}}if(h!==k.outputColorSpace||u!==k.toneMapping){h=k.outputColorSpace,u=k.toneMapping,a.defines={},st.getTransfer(h)===ut&&(a.defines.SRGB_TRANSFER="");const E=gk[u];E&&(a.defines[E]=""),a.needsUpdate=!0}a.uniforms.tDiffuse.value=x.texture,k.setRenderTarget(g),k.render(l,c),g=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){A.dispose(),r.dispose(),o.dispose(),a.dispose()}}const Od=new Vt,Jl=new cr(1,1),Vd=new cd,Wd=new Dp,Hd=new md,Ru=[],ku=[],Gu=new Float32Array(16),xu=new Float32Array(9),_u=new Float32Array(4);function GA(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let A=Ru[i];if(A===void 0&&(A=new Float32Array(i),Ru[i]=A),e!==0){n.toArray(A,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(A,o)}return A}function Wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function zo(s,e){let t=ku[e];t===void 0&&(t=new Int32Array(e),ku[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function kk(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Gk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function xk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function _k(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function Zk(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Wt(t,n))return;_u.set(n),s.uniformMatrix2fv(this.addr,!1,_u),Ht(t,n)}}function vk(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Wt(t,n))return;xu.set(n),s.uniformMatrix3fv(this.addr,!1,xu),Ht(t,n)}}function Mk(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Wt(t,n))return;Gu.set(n),s.uniformMatrix4fv(this.addr,!1,Gu),Ht(t,n)}}function Ek(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function yk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function Sk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function bk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function wk(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Tk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function Ck(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function Bk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function Ik(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let A;this.type===s.SAMPLER_2D_SHADOW?(Jl.compareFunction=t.isReversedDepthBuffer()?Gc:kc,A=Jl):A=Od,t.setTexture2D(e||A,i)}function Dk(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Wd,i)}function Nk(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Hd,i)}function Pk(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vd,i)}function Fk(s){switch(s){case 5126:return kk;case 35664:return Gk;case 35665:return xk;case 35666:return _k;case 35674:return Zk;case 35675:return vk;case 35676:return Mk;case 5124:case 35670:return Ek;case 35667:case 35671:return yk;case 35668:case 35672:return Sk;case 35669:case 35673:return bk;case 5125:return wk;case 36294:return Tk;case 36295:return Ck;case 36296:return Bk;case 35678:case 36198:case 36298:case 36306:case 35682:return Ik;case 35679:case 36299:case 36307:return Dk;case 35680:case 36300:case 36308:case 36293:return Nk;case 36289:case 36303:case 36311:case 36292:return Pk}}function Uk(s,e){s.uniform1fv(this.addr,e)}function Lk(s,e){const t=GA(e,this.size,2);s.uniform2fv(this.addr,t)}function Ok(s,e){const t=GA(e,this.size,3);s.uniform3fv(this.addr,t)}function Vk(s,e){const t=GA(e,this.size,4);s.uniform4fv(this.addr,t)}function Wk(s,e){const t=GA(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Hk(s,e){const t=GA(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function zk(s,e){const t=GA(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Qk(s,e){s.uniform1iv(this.addr,e)}function Xk(s,e){s.uniform2iv(this.addr,e)}function Yk(s,e){s.uniform3iv(this.addr,e)}function Jk(s,e){s.uniform4iv(this.addr,e)}function jk(s,e){s.uniform1uiv(this.addr,e)}function Kk(s,e){s.uniform2uiv(this.addr,e)}function qk(s,e){s.uniform3uiv(this.addr,e)}function $k(s,e){s.uniform4uiv(this.addr,e)}function eG(s,e,t){const n=this.cache,i=e.length,A=zo(t,i);Wt(n,A)||(s.uniform1iv(this.addr,A),Ht(n,A));let r;this.type===s.SAMPLER_2D_SHADOW?r=Jl:r=Od;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,A[o])}function tG(s,e,t){const n=this.cache,i=e.length,A=zo(t,i);Wt(n,A)||(s.uniform1iv(this.addr,A),Ht(n,A));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Wd,A[r])}function nG(s,e,t){const n=this.cache,i=e.length,A=zo(t,i);Wt(n,A)||(s.uniform1iv(this.addr,A),Ht(n,A));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Hd,A[r])}function iG(s,e,t){const n=this.cache,i=e.length,A=zo(t,i);Wt(n,A)||(s.uniform1iv(this.addr,A),Ht(n,A));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Vd,A[r])}function sG(s){switch(s){case 5126:return Uk;case 35664:return Lk;case 35665:return Ok;case 35666:return Vk;case 35674:return Wk;case 35675:return Hk;case 35676:return zk;case 5124:case 35670:return Qk;case 35667:case 35671:return Xk;case 35668:case 35672:return Yk;case 35669:case 35673:return Jk;case 5125:return jk;case 36294:return Kk;case 36295:return qk;case 36296:return $k;case 35678:case 36198:case 36298:case 36306:case 35682:return eG;case 35679:case 36299:case 36307:return tG;case 35680:case 36300:case 36308:case 36293:return nG;case 36289:case 36303:case 36311:case 36292:return iG}}class AG{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fk(t.type)}}class rG{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sG(t.type)}}class oG{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let A=0,r=i.length;A!==r;++A){const o=i[A];o.setValue(e,t[o.id],n)}}}const La=/(\w+)(\])?(\[|\.)?/g;function Zu(s,e){s.seq.push(e),s.map[e.id]=e}function aG(s,e,t){const n=s.name,i=n.length;for(La.lastIndex=0;;){const A=La.exec(n),r=La.lastIndex;let o=A[1];const a=A[2]==="]",l=A[3];if(a&&(o=o|0),l===void 0||l==="["&&r+2===i){Zu(t,l===void 0?new AG(o,s,e):new rG(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new oG(o),Zu(t,h)),t=h}}}class Ro{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);aG(o,a,this)}const i=[],A=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):A.push(r);i.length>0&&(this.seq=i.concat(A))}setValue(e,t,n,i){const A=this.map[t];A!==void 0&&A.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let A=0,r=t.length;A!==r;++A){const o=t[A],a=n[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,A=e.length;i!==A;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function vu(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const lG=37297;let cG=0;function hG(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),A=Math.min(e+6,t.length);for(let r=i;r<A;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Mu=new Xe;function uG(s){st._getMatrix(Mu,st.workingColorSpace,s);const e=`mat3( ${Mu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case Mo:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Eu(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),A=(s.getShaderInfoLog(e)||"").trim();if(n&&A==="")return"";const r=/ERROR: 0:(\d+)/.exec(A);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+A+`

`+hG(s.getShaderSource(e),o)}else return A}function dG(s,e){const t=uG(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const fG={[Ac]:"Linear",[rc]:"Reinhard",[oc]:"Cineon",[Po]:"ACESFilmic",[lc]:"AgX",[cc]:"Neutral",[ac]:"Custom"};function pG(s,e){const t=fG[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ao=new b;function mG(){st.getLuminanceCoefficients(Ao);const s=Ao.x.toFixed(4),e=Ao.y.toFixed(4),t=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gG(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(HA).join(`
`)}function RG(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kG(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const A=s.getActiveAttrib(e,i),r=A.name;let o=1;A.type===s.FLOAT_MAT2&&(o=2),A.type===s.FLOAT_MAT3&&(o=3),A.type===s.FLOAT_MAT4&&(o=4),t[r]={type:A.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function HA(s){return s!==""}function yu(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Su(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const GG=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(s){return s.replace(GG,_G)}const xG=new Map;function _G(s,e){let t=Ye[e];if(t===void 0){const n=xG.get(e);if(n!==void 0)t=Ye[n],Be('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}const ZG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(s){return s.replace(ZG,vG)}function vG(s,e,t,n){let i="";for(let A=parseInt(e);A<parseInt(t);A++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+A+" ]").replace(/UNROLLED_LOOP_INDEX/g,A);return i}function wu(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const MG={[zA]:"SHADOWMAP_TYPE_PCF",[OA]:"SHADOWMAP_TYPE_VSM"};function EG(s){return MG[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yG={[ds]:"ENVMAP_TYPE_CUBE",[tA]:"ENVMAP_TYPE_CUBE",[Fo]:"ENVMAP_TYPE_CUBE_UV"};function SG(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":yG[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const bG={[tA]:"ENVMAP_MODE_REFRACTION"};function wG(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":bG[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const TG={[qu]:"ENVMAP_BLENDING_MULTIPLY",[Jf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};function CG(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":TG[s.combine]||"ENVMAP_BLENDING_NONE"}function BG(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function IG(s,e,t,n){const i=s.getContext(),A=t.defines;let r=t.vertexShader,o=t.fragmentShader;const a=EG(t),l=SG(t),c=wG(t),h=CG(t),u=BG(t),d=gG(t),m=RG(A),g=i.createProgram();let p,f,k=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(HA).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(HA).join(`
`),f.length>0&&(f+=`
`)):(p=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(HA).join(`
`),f=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?Ye.tonemapping_pars_fragment:"",t.toneMapping!==si?pG("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,dG("linearToOutputTexel",t.outputColorSpace),mG(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(HA).join(`
`)),r=jl(r),r=yu(r,t),r=Su(r,t),o=jl(o),o=yu(o,t),o=Su(o,t),r=bu(r),o=bu(o),t.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const G=k+p+r,x=k+f+o,Z=vu(i,i.VERTEX_SHADER,G),E=vu(i,i.FRAGMENT_SHADER,x);i.attachShader(g,Z),i.attachShader(g,E),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(w){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(g)||"",C=i.getShaderInfoLog(Z)||"",B=i.getShaderInfoLog(E)||"",U=N.trim(),F=C.trim(),O=B.trim();let W=!0,j=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,Z,E);else{const ne=Eu(i,Z,"vertex"),oe=Eu(i,E,"fragment");Ue("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+ne+`
`+oe)}else U!==""?Be("WebGLProgram: Program Info Log:",U):(F===""||O==="")&&(j=!1);j&&(w.diagnostics={runnable:W,programLog:U,vertexShader:{log:F,prefix:p},fragmentShader:{log:O,prefix:f}})}i.deleteShader(Z),i.deleteShader(E),T=new Ro(i,g),_=kG(i,g)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(g,lG)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cG++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=Z,this.fragmentShader=E,this}let DG=0;class NG{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),A=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(A)===!1&&(r.add(A),A.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new PG(e),t.set(e,n)),n}}class PG{constructor(e){this.id=DG++,this.code=e,this.usedTimes=0}}function FG(s,e,t,n,i,A,r){const o=new Zc,a=new NG,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,v,w,N,C){const B=N.fog,U=C.geometry,F=_.isMeshStandardMaterial?N.environment:null,O=(_.isMeshStandardMaterial?t:e).get(_.envMap||F),W=O&&O.mapping===Fo?O.image.height:null,j=m[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&Be("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const ne=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,oe=ne!==void 0?ne.length:0;let Qe=0;U.morphAttributes.position!==void 0&&(Qe=1),U.morphAttributes.normal!==void 0&&(Qe=2),U.morphAttributes.color!==void 0&&(Qe=3);let X,ce,Ae,z;if(j){const ft=qn[j];X=ft.vertexShader,ce=ft.fragmentShader}else X=_.vertexShader,ce=_.fragmentShader,a.update(_),Ae=a.getVertexShaderID(_),z=a.getFragmentShaderID(_);const K=s.getRenderTarget(),te=s.state.buffers.depth.getReversed(),Ze=C.isInstancedMesh===!0,ge=C.isBatchedMesh===!0,Je=!!_.map,bt=!!_.matcap,je=!!O,De=!!_.aoMap,Fe=!!_.lightMap,ve=!!_.bumpMap,ot=!!_.normalMap,I=!!_.displacementMap,yt=!!_.emissiveMap,it=!!_.metalnessMap,Me=!!_.roughnessMap,re=_.anisotropy>0,y=_.clearcoat>0,R=_.dispersion>0,D=_.iridescence>0,J=_.sheen>0,ee=_.transmission>0,Y=re&&!!_.anisotropyMap,Te=y&&!!_.clearcoatMap,ue=y&&!!_.clearcoatNormalMap,be=y&&!!_.clearcoatRoughnessMap,Ve=D&&!!_.iridescenceMap,se=D&&!!_.iridescenceThicknessMap,fe=J&&!!_.sheenColorMap,ye=J&&!!_.sheenRoughnessMap,we=!!_.specularMap,de=!!_.specularColorMap,Ke=!!_.specularIntensityMap,P=ee&&!!_.transmissionMap,ke=ee&&!!_.thicknessMap,le=!!_.gradientMap,Ge=!!_.alphaMap,ie=_.alphaTest>0,$=!!_.alphaHash,he=!!_.extensions;let We=si;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(We=s.toneMapping);const xt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:X,fragmentShader:ce,defines:_.defines,customVertexShaderID:Ae,customFragmentShaderID:z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ge,batchingColor:ge&&C._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&C.instanceColor!==null,instancingMorph:Ze&&C.morphTexture!==null,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:un,alphaToCoverage:!!_.alphaToCoverage,map:Je,matcap:bt,envMap:je,envMapMode:je&&O.mapping,envMapCubeUVHeight:W,aoMap:De,lightMap:Fe,bumpMap:ve,normalMap:ot,displacementMap:I,emissiveMap:yt,normalMapObjectSpace:ot&&_.normalMapType===sp,normalMapTangentSpace:ot&&_.normalMapType===ad,metalnessMap:it,roughnessMap:Me,anisotropy:re,anisotropyMap:Y,clearcoat:y,clearcoatMap:Te,clearcoatNormalMap:ue,clearcoatRoughnessMap:be,dispersion:R,iridescence:D,iridescenceMap:Ve,iridescenceThicknessMap:se,sheen:J,sheenColorMap:fe,sheenRoughnessMap:ye,specularMap:we,specularColorMap:de,specularIntensityMap:Ke,transmission:ee,transmissionMap:P,thicknessMap:ke,gradientMap:le,opaque:_.transparent===!1&&_.blending===Qs&&_.alphaToCoverage===!1,alphaMap:Ge,alphaTest:ie,alphaHash:$,combine:_.combine,mapUv:Je&&g(_.map.channel),aoMapUv:De&&g(_.aoMap.channel),lightMapUv:Fe&&g(_.lightMap.channel),bumpMapUv:ve&&g(_.bumpMap.channel),normalMapUv:ot&&g(_.normalMap.channel),displacementMapUv:I&&g(_.displacementMap.channel),emissiveMapUv:yt&&g(_.emissiveMap.channel),metalnessMapUv:it&&g(_.metalnessMap.channel),roughnessMapUv:Me&&g(_.roughnessMap.channel),anisotropyMapUv:Y&&g(_.anisotropyMap.channel),clearcoatMapUv:Te&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ye&&g(_.sheenRoughnessMap.channel),specularMapUv:we&&g(_.specularMap.channel),specularColorMapUv:de&&g(_.specularColorMap.channel),specularIntensityMapUv:Ke&&g(_.specularIntensityMap.channel),transmissionMapUv:P&&g(_.transmissionMap.channel),thicknessMapUv:ke&&g(_.thicknessMap.channel),alphaMapUv:Ge&&g(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ot||re),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Je||Ge),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:C.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Qe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:We,decodeVideoTexture:Je&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:yt&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Cn,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function f(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const w in _.defines)v.push(w),v.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(k(v,_),G(v,_),v.push(s.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function k(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function G(_,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){const v=m[_.type];let w;if(v){const N=qn[v];w=or.clone(N.uniforms)}else w=_.uniforms;return w}function Z(_,v){let w=h.get(v);return w!==void 0?++w.usedTimes:(w=new IG(s,v,_,A),c.push(w),h.set(v,w)),w}function E(_){if(--_.usedTimes===0){const v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:x,acquireProgram:Z,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:T}}function UG(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,a){s.get(r)[o]=a}function A(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:A}}function LG(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Tu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Cu(){const s=[];let e=0;const t=[],n=[],i=[];function A(){e=0,t.length=0,n.length=0,i.length=0}function r(h,u,d,m,g,p){let f=s[e];return f===void 0?(f={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:p},s[e]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=d,f.groupOrder=m,f.renderOrder=h.renderOrder,f.z=g,f.group=p),e++,f}function o(h,u,d,m,g,p){const f=r(h,u,d,m,g,p);d.transmission>0?n.push(f):d.transparent===!0?i.push(f):t.push(f)}function a(h,u,d,m,g,p){const f=r(h,u,d,m,g,p);d.transmission>0?n.unshift(f):d.transparent===!0?i.unshift(f):t.unshift(f)}function l(h,u){t.length>1&&t.sort(h||LG),n.length>1&&n.sort(u||Tu),i.length>1&&i.sort(u||Tu)}function c(){for(let h=e,u=s.length;h<u;h++){const d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:A,push:o,unshift:a,finish:c,sort:l}}function OG(){let s=new WeakMap;function e(n,i){const A=s.get(n);let r;return A===void 0?(r=new Cu,s.set(n,[r])):i>=A.length?(r=new Cu,A.push(r)):r=A[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function VG(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new b,color:new xe};break;case"SpotLight":t={position:new b,direction:new b,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new b,halfWidth:new b,halfHeight:new b};break}return s[e.id]=t,t}}}function WG(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let HG=0;function zG(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function QG(s){const e=new VG,t=WG(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new b);const i=new b,A=new He,r=new He;function o(l){let c=0,h=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,m=0,g=0,p=0,f=0,k=0,G=0,x=0,Z=0,E=0,S=0;l.sort(zG);for(let _=0,v=l.length;_<v;_++){const w=l[_],N=w.color,C=w.intensity,B=w.distance;let U=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===iA?U=w.shadow.map.texture:U=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)c+=N.r*C,h+=N.g*C,u+=N.b*C;else if(w.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(w.sh.coefficients[F],C);S++}else if(w.isDirectionalLight){const F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const O=w.shadow,W=t.get(w);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=w.shadow.matrix,k++}n.directional[d]=F,d++}else if(w.isSpotLight){const F=e.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(N).multiplyScalar(C),F.distance=B,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,n.spot[g]=F;const O=w.shadow;if(w.map&&(n.spotLightMap[Z]=w.map,Z++,O.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[g]=O.matrix,w.castShadow){const W=t.get(w);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=U,x++}g++}else if(w.isRectAreaLight){const F=e.get(w);F.color.copy(N).multiplyScalar(C),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=F,p++}else if(w.isPointLight){const F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){const O=w.shadow,W=t.get(w);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=w.shadow.matrix,G++}n.point[m]=F,m++}else if(w.isHemisphereLight){const F=e.get(w);F.skyColor.copy(w.color).multiplyScalar(C),F.groundColor.copy(w.groundColor).multiplyScalar(C),n.hemi[f]=F,f++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==g||T.rectAreaLength!==p||T.hemiLength!==f||T.numDirectionalShadows!==k||T.numPointShadows!==G||T.numSpotShadows!==x||T.numSpotMaps!==Z||T.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=p,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.pointShadow.length=G,n.pointShadowMap.length=G,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=k,n.pointShadowMatrix.length=G,n.spotLightMatrix.length=x+Z-E,n.spotLightMap.length=Z,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,T.directionalLength=d,T.pointLength=m,T.spotLength=g,T.rectAreaLength=p,T.hemiLength=f,T.numDirectionalShadows=k,T.numPointShadows=G,T.numSpotShadows=x,T.numSpotMaps=Z,T.numLightProbes=S,n.version=HG++)}function a(l,c){let h=0,u=0,d=0,m=0,g=0;const p=c.matrixWorldInverse;for(let f=0,k=l.length;f<k;f++){const G=l[f];if(G.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(G.matrixWorld),i.setFromMatrixPosition(G.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(G.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(G.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(G.matrixWorld),i.setFromMatrixPosition(G.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(G.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(G.matrixWorld),x.position.applyMatrix4(p),r.identity(),A.copy(G.matrixWorld),A.premultiply(p),r.extractRotation(A),x.halfWidth.set(G.width*.5,0,0),x.halfHeight.set(0,G.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(G.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(G.matrixWorld),x.position.applyMatrix4(p),u++}else if(G.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(G.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:o,setupView:a,state:n}}function Bu(s){const e=new QG(s),t=[],n=[];function i(c){l.camera=c,t.length=0,n.length=0}function A(c){t.push(c)}function r(c){n.push(c)}function o(){e.setup(t)}function a(c){e.setupView(t,c)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:a,pushLight:A,pushShadow:r}}function XG(s){let e=new WeakMap;function t(i,A=0){const r=e.get(i);let o;return r===void 0?(o=new Bu(s),e.set(i,[o])):A>=r.length?(o=new Bu(s),r.push(o)):o=r[A],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const YG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JG=`uniform sampler2D shadow_pass;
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
}`,jG=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],KG=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],Iu=new He,PA=new b,Oa=new b;function qG(s,e,t){let n=new yc;const i=new ae,A=new ae,r=new vt,o=new Um,a=new Lm,l={},c=t.maxTextureSize,h={[bi]:sn,[sn]:bi,[Cn]:Cn},u=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:YG,fragmentShader:JG}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new Rt;m.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ze(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zA;let f=this.type;this.render=function(E,S,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;E.type===wf&&(Be("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),E.type=zA);const _=s.getRenderTarget(),v=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ii),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const C=f!==this.type;C&&S.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(U=>U.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,U=E.length;B<U;B++){const F=E[B],O=F.shadow;if(O===void 0){Be("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const W=O.getFrameExtents();if(i.multiply(W),A.copy(O.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(A.x=Math.floor(c/W.x),i.x=A.x*W.x,O.mapSize.x=A.x),i.y>c&&(A.y=Math.floor(c/W.y),i.y=A.y*W.y,O.mapSize.y=A.y)),O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===OA){if(F.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new mn(i.x,i.y,{format:iA,type:En,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new cr(i.x,i.y,Dn),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=wi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Lt,O.map.depthTexture.magFilter=Lt}else{F.isPointLight?(O.map=new gd(i.x),O.map.depthTexture=new am(i.x,oi)):(O.map=new mn(i.x,i.y),O.map.depthTexture=new cr(i.x,i.y,oi)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=wi;const ne=s.state.buffers.depth.getReversed();this.type===zA?(O.map.depthTexture.compareFunction=ne?Gc:kc,O.map.depthTexture.minFilter=Ot,O.map.depthTexture.magFilter=Ot):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Lt,O.map.depthTexture.magFilter=Lt)}O.camera.updateProjectionMatrix()}const j=O.map.isWebGLCubeRenderTarget?6:1;for(let ne=0;ne<j;ne++){if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,ne),s.clear();else{ne===0&&(s.setRenderTarget(O.map),s.clear());const oe=O.getViewport(ne);r.set(A.x*oe.x,A.y*oe.y,A.x*oe.z,A.y*oe.w),N.viewport(r)}if(F.isPointLight){const oe=O.camera,Qe=O.matrix,X=F.distance||oe.far;X!==oe.far&&(oe.far=X,oe.updateProjectionMatrix()),PA.setFromMatrixPosition(F.matrixWorld),oe.position.copy(PA),Oa.copy(oe.position),Oa.add(jG[ne]),oe.up.copy(KG[ne]),oe.lookAt(Oa),oe.updateMatrixWorld(),Qe.makeTranslation(-PA.x,-PA.y,-PA.z),Iu.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Iu,oe.coordinateSystem,oe.reversedDepth)}else O.updateMatrices(F);n=O.getFrustum(),x(S,T,O.camera,F,this.type)}O.isPointLightShadow!==!0&&this.type===OA&&k(O,T),O.needsUpdate=!1}f=this.type,p.needsUpdate=!1,s.setRenderTarget(_,v,w)};function k(E,S){const T=e.update(g);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new mn(i.x,i.y,{format:iA,type:En})),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(S,null,T,u,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(S,null,T,d,g,null)}function G(E,S,T,_){let v=null;const w=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)v=w;else if(v=T.isPointLight===!0?a:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const N=v.uuid,C=S.uuid;let B=l[N];B===void 0&&(B={},l[N]=B);let U=B[C];U===void 0&&(U=v.clone(),B[C]=U,S.addEventListener("dispose",Z)),v=U}if(v.visible=S.visible,v.wireframe=S.wireframe,_===OA?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:h[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const N=s.properties.get(v);N.light=T}return v}function x(E,S,T,_,v){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===OA)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);const C=e.update(E),B=E.material;if(Array.isArray(B)){const U=C.groups;for(let F=0,O=U.length;F<O;F++){const W=U[F],j=B[W.materialIndex];if(j&&j.visible){const ne=G(E,j,_,v);E.onBeforeShadow(s,E,S,T,C,ne,W),s.renderBufferDirect(T,null,C,ne,E,W),E.onAfterShadow(s,E,S,T,C,ne,W)}}}else if(B.visible){const U=G(E,B,_,v);E.onBeforeShadow(s,E,S,T,C,U,null),s.renderBufferDirect(T,null,C,U,E,null),E.onAfterShadow(s,E,S,T,C,U,null)}}const N=E.children;for(let C=0,B=N.length;C<B;C++)x(N[C],S,T,_,v)}function Z(E){E.target.removeEventListener("dispose",Z);for(const T in l){const _=l[T],v=E.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}const $G={[$a]:el,[tl]:sl,[nl]:Al,[eA]:il,[el]:$a,[sl]:tl,[Al]:nl,[il]:eA};function ex(s,e){function t(){let P=!1;const ke=new vt;let le=null;const Ge=new vt(0,0,0,0);return{setMask:function(ie){le!==ie&&!P&&(s.colorMask(ie,ie,ie,ie),le=ie)},setLocked:function(ie){P=ie},setClear:function(ie,$,he,We,xt){xt===!0&&(ie*=We,$*=We,he*=We),ke.set(ie,$,he,We),Ge.equals(ke)===!1&&(s.clearColor(ie,$,he,We),Ge.copy(ke))},reset:function(){P=!1,le=null,Ge.set(-1,0,0,0)}}}function n(){let P=!1,ke=!1,le=null,Ge=null,ie=null;return{setReversed:function($){if(ke!==$){const he=e.get("EXT_clip_control");$?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),ke=$;const We=ie;ie=null,this.setClear(We)}},getReversed:function(){return ke},setTest:function($){$?K(s.DEPTH_TEST):te(s.DEPTH_TEST)},setMask:function($){le!==$&&!P&&(s.depthMask($),le=$)},setFunc:function($){if(ke&&($=$G[$]),Ge!==$){switch($){case $a:s.depthFunc(s.NEVER);break;case el:s.depthFunc(s.ALWAYS);break;case tl:s.depthFunc(s.LESS);break;case eA:s.depthFunc(s.LEQUAL);break;case nl:s.depthFunc(s.EQUAL);break;case il:s.depthFunc(s.GEQUAL);break;case sl:s.depthFunc(s.GREATER);break;case Al:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ge=$}},setLocked:function($){P=$},setClear:function($){ie!==$&&(ke&&($=1-$),s.clearDepth($),ie=$)},reset:function(){P=!1,le=null,Ge=null,ie=null,ke=!1}}}function i(){let P=!1,ke=null,le=null,Ge=null,ie=null,$=null,he=null,We=null,xt=null;return{setTest:function(ft){P||(ft?K(s.STENCIL_TEST):te(s.STENCIL_TEST))},setMask:function(ft){ke!==ft&&!P&&(s.stencilMask(ft),ke=ft)},setFunc:function(ft,Jn,di){(le!==ft||Ge!==Jn||ie!==di)&&(s.stencilFunc(ft,Jn,di),le=ft,Ge=Jn,ie=di)},setOp:function(ft,Jn,di){($!==ft||he!==Jn||We!==di)&&(s.stencilOp(ft,Jn,di),$=ft,he=Jn,We=di)},setLocked:function(ft){P=ft},setClear:function(ft){xt!==ft&&(s.clearStencil(ft),xt=ft)},reset:function(){P=!1,ke=null,le=null,Ge=null,ie=null,$=null,he=null,We=null,xt=null}}}const A=new t,r=new n,o=new i,a=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,d=[],m=null,g=!1,p=null,f=null,k=null,G=null,x=null,Z=null,E=null,S=new xe(0,0,0),T=0,_=!1,v=null,w=null,N=null,C=null,B=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,O=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=O>=1):W.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=O>=2);let j=null,ne={};const oe=s.getParameter(s.SCISSOR_BOX),Qe=s.getParameter(s.VIEWPORT),X=new vt().fromArray(oe),ce=new vt().fromArray(Qe);function Ae(P,ke,le,Ge){const ie=new Uint8Array(4),$=s.createTexture();s.bindTexture(P,$),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let he=0;he<le;he++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(ke,0,s.RGBA,1,1,Ge,0,s.RGBA,s.UNSIGNED_BYTE,ie):s.texImage2D(ke+he,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ie);return $}const z={};z[s.TEXTURE_2D]=Ae(s.TEXTURE_2D,s.TEXTURE_2D,1),z[s.TEXTURE_CUBE_MAP]=Ae(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[s.TEXTURE_2D_ARRAY]=Ae(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),z[s.TEXTURE_3D]=Ae(s.TEXTURE_3D,s.TEXTURE_3D,1,1),A.setClear(0,0,0,1),r.setClear(1),o.setClear(0),K(s.DEPTH_TEST),r.setFunc(eA),ve(!1),ot(ph),K(s.CULL_FACE),De(ii);function K(P){c[P]!==!0&&(s.enable(P),c[P]=!0)}function te(P){c[P]!==!1&&(s.disable(P),c[P]=!1)}function Ze(P,ke){return h[P]!==ke?(s.bindFramebuffer(P,ke),h[P]=ke,P===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ke),P===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ke),!0):!1}function ge(P,ke){let le=d,Ge=!1;if(P){le=u.get(ke),le===void 0&&(le=[],u.set(ke,le));const ie=P.textures;if(le.length!==ie.length||le[0]!==s.COLOR_ATTACHMENT0){for(let $=0,he=ie.length;$<he;$++)le[$]=s.COLOR_ATTACHMENT0+$;le.length=ie.length,Ge=!0}}else le[0]!==s.BACK&&(le[0]=s.BACK,Ge=!0);Ge&&s.drawBuffers(le)}function Je(P){return m!==P?(s.useProgram(P),m=P,!0):!1}const bt={[as]:s.FUNC_ADD,[Cf]:s.FUNC_SUBTRACT,[Bf]:s.FUNC_REVERSE_SUBTRACT};bt[If]=s.MIN,bt[Df]=s.MAX;const je={[Nf]:s.ZERO,[Pf]:s.ONE,[Ff]:s.SRC_COLOR,[Ka]:s.SRC_ALPHA,[Hf]:s.SRC_ALPHA_SATURATE,[Vf]:s.DST_COLOR,[Lf]:s.DST_ALPHA,[Uf]:s.ONE_MINUS_SRC_COLOR,[qa]:s.ONE_MINUS_SRC_ALPHA,[Wf]:s.ONE_MINUS_DST_COLOR,[Of]:s.ONE_MINUS_DST_ALPHA,[zf]:s.CONSTANT_COLOR,[Qf]:s.ONE_MINUS_CONSTANT_COLOR,[Xf]:s.CONSTANT_ALPHA,[Yf]:s.ONE_MINUS_CONSTANT_ALPHA};function De(P,ke,le,Ge,ie,$,he,We,xt,ft){if(P===ii){g===!0&&(te(s.BLEND),g=!1);return}if(g===!1&&(K(s.BLEND),g=!0),P!==Tf){if(P!==p||ft!==_){if((f!==as||x!==as)&&(s.blendEquation(s.FUNC_ADD),f=as,x=as),ft)switch(P){case Qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case us:s.blendFunc(s.ONE,s.ONE);break;case mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ue("WebGLState: Invalid blending: ",P);break}else switch(P){case Qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mh:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",P);break}k=null,G=null,Z=null,E=null,S.set(0,0,0),T=0,p=P,_=ft}return}ie=ie||ke,$=$||le,he=he||Ge,(ke!==f||ie!==x)&&(s.blendEquationSeparate(bt[ke],bt[ie]),f=ke,x=ie),(le!==k||Ge!==G||$!==Z||he!==E)&&(s.blendFuncSeparate(je[le],je[Ge],je[$],je[he]),k=le,G=Ge,Z=$,E=he),(We.equals(S)===!1||xt!==T)&&(s.blendColor(We.r,We.g,We.b,xt),S.copy(We),T=xt),p=P,_=!1}function Fe(P,ke){P.side===Cn?te(s.CULL_FACE):K(s.CULL_FACE);let le=P.side===sn;ke&&(le=!le),ve(le),P.blending===Qs&&P.transparent===!1?De(ii):De(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),A.setMask(P.colorWrite);const Ge=P.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),yt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):te(s.SAMPLE_ALPHA_TO_COVERAGE)}function ve(P){v!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),v=P)}function ot(P){P!==Sf?(K(s.CULL_FACE),P!==w&&(P===ph?s.cullFace(s.BACK):P===bf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):te(s.CULL_FACE),w=P}function I(P){P!==N&&(F&&s.lineWidth(P),N=P)}function yt(P,ke,le){P?(K(s.POLYGON_OFFSET_FILL),(C!==ke||B!==le)&&(s.polygonOffset(ke,le),C=ke,B=le)):te(s.POLYGON_OFFSET_FILL)}function it(P){P?K(s.SCISSOR_TEST):te(s.SCISSOR_TEST)}function Me(P){P===void 0&&(P=s.TEXTURE0+U-1),j!==P&&(s.activeTexture(P),j=P)}function re(P,ke,le){le===void 0&&(j===null?le=s.TEXTURE0+U-1:le=j);let Ge=ne[le];Ge===void 0&&(Ge={type:void 0,texture:void 0},ne[le]=Ge),(Ge.type!==P||Ge.texture!==ke)&&(j!==le&&(s.activeTexture(le),j=le),s.bindTexture(P,ke||z[P]),Ge.type=P,Ge.texture=ke)}function y(){const P=ne[j];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function D(){try{s.compressedTexImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function J(){try{s.texSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ee(){try{s.texSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Te(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ue(){try{s.texStorage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function be(){try{s.texStorage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Ve(){try{s.texImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function se(){try{s.texImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function fe(P){X.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function ye(P){ce.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),ce.copy(P))}function we(P,ke){let le=l.get(ke);le===void 0&&(le=new WeakMap,l.set(ke,le));let Ge=le.get(P);Ge===void 0&&(Ge=s.getUniformBlockIndex(ke,P.name),le.set(P,Ge))}function de(P,ke){const Ge=l.get(ke).get(P);a.get(ke)!==Ge&&(s.uniformBlockBinding(ke,Ge,P.__bindingPointIndex),a.set(ke,Ge))}function Ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},j=null,ne={},h={},u=new WeakMap,d=[],m=null,g=!1,p=null,f=null,k=null,G=null,x=null,Z=null,E=null,S=new xe(0,0,0),T=0,_=!1,v=null,w=null,N=null,C=null,B=null,X.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),A.reset(),r.reset(),o.reset()}return{buffers:{color:A,depth:r,stencil:o},enable:K,disable:te,bindFramebuffer:Ze,drawBuffers:ge,useProgram:Je,setBlending:De,setMaterial:Fe,setFlipSided:ve,setCullFace:ot,setLineWidth:I,setPolygonOffset:yt,setScissorTest:it,activeTexture:Me,bindTexture:re,unbindTexture:y,compressedTexImage2D:R,compressedTexImage3D:D,texImage2D:Ve,texImage3D:se,updateUBOMapping:we,uniformBlockBinding:de,texStorage2D:ue,texStorage3D:be,texSubImage2D:J,texSubImage3D:ee,compressedTexSubImage2D:Y,compressedTexSubImage3D:Te,scissor:fe,viewport:ye,reset:Ke}}function tx(s,e,t,n,i,A,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,c=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(y,R){return d?new OffscreenCanvas(y,R):Ar("canvas")}function g(y,R,D){let J=1;const ee=re(y);if((ee.width>D||ee.height>D)&&(J=D/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const Y=Math.floor(J*ee.width),Te=Math.floor(J*ee.height);h===void 0&&(h=m(Y,Te));const ue=R?m(Y,Te):h;return ue.width=Y,ue.height=Te,ue.getContext("2d").drawImage(y,0,0,Y,Te),Be("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Te+")."),ue}else return"data"in y&&Be("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),y;return y}function p(y){return y.generateMipmaps}function f(y){s.generateMipmap(y)}function k(y){return y.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?s.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function G(y,R,D,J,ee=!1){if(y!==null){if(s[y]!==void 0)return s[y];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let Y=R;if(R===s.RED&&(D===s.FLOAT&&(Y=s.R32F),D===s.HALF_FLOAT&&(Y=s.R16F),D===s.UNSIGNED_BYTE&&(Y=s.R8)),R===s.RED_INTEGER&&(D===s.UNSIGNED_BYTE&&(Y=s.R8UI),D===s.UNSIGNED_SHORT&&(Y=s.R16UI),D===s.UNSIGNED_INT&&(Y=s.R32UI),D===s.BYTE&&(Y=s.R8I),D===s.SHORT&&(Y=s.R16I),D===s.INT&&(Y=s.R32I)),R===s.RG&&(D===s.FLOAT&&(Y=s.RG32F),D===s.HALF_FLOAT&&(Y=s.RG16F),D===s.UNSIGNED_BYTE&&(Y=s.RG8)),R===s.RG_INTEGER&&(D===s.UNSIGNED_BYTE&&(Y=s.RG8UI),D===s.UNSIGNED_SHORT&&(Y=s.RG16UI),D===s.UNSIGNED_INT&&(Y=s.RG32UI),D===s.BYTE&&(Y=s.RG8I),D===s.SHORT&&(Y=s.RG16I),D===s.INT&&(Y=s.RG32I)),R===s.RGB_INTEGER&&(D===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),D===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),D===s.UNSIGNED_INT&&(Y=s.RGB32UI),D===s.BYTE&&(Y=s.RGB8I),D===s.SHORT&&(Y=s.RGB16I),D===s.INT&&(Y=s.RGB32I)),R===s.RGBA_INTEGER&&(D===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),D===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),D===s.UNSIGNED_INT&&(Y=s.RGBA32UI),D===s.BYTE&&(Y=s.RGBA8I),D===s.SHORT&&(Y=s.RGBA16I),D===s.INT&&(Y=s.RGBA32I)),R===s.RGB&&(D===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),D===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),R===s.RGBA){const Te=ee?Mo:st.getTransfer(J);D===s.FLOAT&&(Y=s.RGBA32F),D===s.HALF_FLOAT&&(Y=s.RGBA16F),D===s.UNSIGNED_BYTE&&(Y=Te===ut?s.SRGB8_ALPHA8:s.RGBA8),D===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),D===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(y,R){let D;return y?R===null||R===oi||R===nr?D=s.DEPTH24_STENCIL8:R===Dn?D=s.DEPTH32F_STENCIL8:R===tr&&(D=s.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===oi||R===nr?D=s.DEPTH_COMPONENT24:R===Dn?D=s.DEPTH_COMPONENT32F:R===tr&&(D=s.DEPTH_COMPONENT16),D}function Z(y,R){return p(y)===!0||y.isFramebufferTexture&&y.minFilter!==Lt&&y.minFilter!==Ot?Math.log2(Math.max(R.width,R.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?R.mipmaps.length:1}function E(y){const R=y.target;R.removeEventListener("dispose",E),T(R),R.isVideoTexture&&c.delete(R)}function S(y){const R=y.target;R.removeEventListener("dispose",S),v(R)}function T(y){const R=n.get(y);if(R.__webglInit===void 0)return;const D=y.source,J=u.get(D);if(J){const ee=J[R.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&_(y),Object.keys(J).length===0&&u.delete(D)}n.remove(y)}function _(y){const R=n.get(y);s.deleteTexture(R.__webglTexture);const D=y.source,J=u.get(D);delete J[R.__cacheKey],r.memory.textures--}function v(y){const R=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(R.__webglFramebuffer[J]))for(let ee=0;ee<R.__webglFramebuffer[J].length;ee++)s.deleteFramebuffer(R.__webglFramebuffer[J][ee]);else s.deleteFramebuffer(R.__webglFramebuffer[J]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[J])}else{if(Array.isArray(R.__webglFramebuffer))for(let J=0;J<R.__webglFramebuffer.length;J++)s.deleteFramebuffer(R.__webglFramebuffer[J]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let J=0;J<R.__webglColorRenderbuffer.length;J++)R.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[J]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const D=y.textures;for(let J=0,ee=D.length;J<ee;J++){const Y=n.get(D[J]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove(D[J])}n.remove(y)}let w=0;function N(){w=0}function C(){const y=w;return y>=i.maxTextures&&Be("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+i.maxTextures),w+=1,y}function B(y){const R=[];return R.push(y.wrapS),R.push(y.wrapT),R.push(y.wrapR||0),R.push(y.magFilter),R.push(y.minFilter),R.push(y.anisotropy),R.push(y.internalFormat),R.push(y.format),R.push(y.type),R.push(y.generateMipmaps),R.push(y.premultiplyAlpha),R.push(y.flipY),R.push(y.unpackAlignment),R.push(y.colorSpace),R.join()}function U(y,R){const D=n.get(y);if(y.isVideoTexture&&it(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&D.__version!==y.version){const J=y.image;if(J===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{z(D,y,R);return}}else y.isExternalTexture&&(D.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,D.__webglTexture,s.TEXTURE0+R)}function F(y,R){const D=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&D.__version!==y.version){z(D,y,R);return}else y.isExternalTexture&&(D.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,D.__webglTexture,s.TEXTURE0+R)}function O(y,R){const D=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&D.__version!==y.version){z(D,y,R);return}t.bindTexture(s.TEXTURE_3D,D.__webglTexture,s.TEXTURE0+R)}function W(y,R){const D=n.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&D.__version!==y.version){K(D,y,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+R)}const j={[nA]:s.REPEAT,[ti]:s.CLAMP_TO_EDGE,[Zo]:s.MIRRORED_REPEAT},ne={[Lt]:s.NEAREST,[ed]:s.NEAREST_MIPMAP_NEAREST,[VA]:s.NEAREST_MIPMAP_LINEAR,[Ot]:s.LINEAR,[uo]:s.LINEAR_MIPMAP_NEAREST,[xi]:s.LINEAR_MIPMAP_LINEAR},oe={[Ap]:s.NEVER,[cp]:s.ALWAYS,[rp]:s.LESS,[kc]:s.LEQUAL,[op]:s.EQUAL,[Gc]:s.GEQUAL,[ap]:s.GREATER,[lp]:s.NOTEQUAL};function Qe(y,R){if(R.type===Dn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ot||R.magFilter===uo||R.magFilter===VA||R.magFilter===xi||R.minFilter===Ot||R.minFilter===uo||R.minFilter===VA||R.minFilter===xi)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(y,s.TEXTURE_WRAP_S,j[R.wrapS]),s.texParameteri(y,s.TEXTURE_WRAP_T,j[R.wrapT]),(y===s.TEXTURE_3D||y===s.TEXTURE_2D_ARRAY)&&s.texParameteri(y,s.TEXTURE_WRAP_R,j[R.wrapR]),s.texParameteri(y,s.TEXTURE_MAG_FILTER,ne[R.magFilter]),s.texParameteri(y,s.TEXTURE_MIN_FILTER,ne[R.minFilter]),R.compareFunction&&(s.texParameteri(y,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(y,s.TEXTURE_COMPARE_FUNC,oe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Lt||R.minFilter!==VA&&R.minFilter!==xi||R.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");s.texParameterf(y,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function X(y,R){let D=!1;y.__webglInit===void 0&&(y.__webglInit=!0,R.addEventListener("dispose",E));const J=R.source;let ee=u.get(J);ee===void 0&&(ee={},u.set(J,ee));const Y=B(R);if(Y!==y.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,D=!0),ee[Y].usedTimes++;const Te=ee[y.__cacheKey];Te!==void 0&&(ee[y.__cacheKey].usedTimes--,Te.usedTimes===0&&_(R)),y.__cacheKey=Y,y.__webglTexture=ee[Y].texture}return D}function ce(y,R,D){return Math.floor(Math.floor(y/D)/R)}function Ae(y,R,D,J){const Y=y.updateRanges;if(Y.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,D,J,R.data);else{Y.sort((se,fe)=>se.start-fe.start);let Te=0;for(let se=1;se<Y.length;se++){const fe=Y[Te],ye=Y[se],we=fe.start+fe.count,de=ce(ye.start,R.width,4),Ke=ce(fe.start,R.width,4);ye.start<=we+1&&de===Ke&&ce(ye.start+ye.count-1,R.width,4)===de?fe.count=Math.max(fe.count,ye.start+ye.count-fe.start):(++Te,Y[Te]=ye)}Y.length=Te+1;const ue=s.getParameter(s.UNPACK_ROW_LENGTH),be=s.getParameter(s.UNPACK_SKIP_PIXELS),Ve=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let se=0,fe=Y.length;se<fe;se++){const ye=Y[se],we=Math.floor(ye.start/4),de=Math.ceil(ye.count/4),Ke=we%R.width,P=Math.floor(we/R.width),ke=de,le=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,P),t.texSubImage2D(s.TEXTURE_2D,0,Ke,P,ke,le,D,J,R.data)}y.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ue),s.pixelStorei(s.UNPACK_SKIP_PIXELS,be),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ve)}}function z(y,R,D){let J=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(J=s.TEXTURE_3D);const ee=X(y,R),Y=R.source;t.bindTexture(J,y.__webglTexture,s.TEXTURE0+D);const Te=n.get(Y);if(Y.version!==Te.__version||ee===!0){t.activeTexture(s.TEXTURE0+D);const ue=st.getPrimaries(st.workingColorSpace),be=R.colorSpace===Vi?null:st.getPrimaries(R.colorSpace),Ve=R.colorSpace===Vi||ue===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let se=g(R.image,!1,i.maxTextureSize);se=Me(R,se);const fe=A.convert(R.format,R.colorSpace),ye=A.convert(R.type);let we=G(R.internalFormat,fe,ye,R.colorSpace,R.isVideoTexture);Qe(J,R);let de;const Ke=R.mipmaps,P=R.isVideoTexture!==!0,ke=Te.__version===void 0||ee===!0,le=Y.dataReady,Ge=Z(R,se);if(R.isDepthTexture)we=x(R.format===hs,R.type),ke&&(P?t.texStorage2D(s.TEXTURE_2D,1,we,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,we,se.width,se.height,0,fe,ye,null));else if(R.isDataTexture)if(Ke.length>0){P&&ke&&t.texStorage2D(s.TEXTURE_2D,Ge,we,Ke[0].width,Ke[0].height);for(let ie=0,$=Ke.length;ie<$;ie++)de=Ke[ie],P?le&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,de.width,de.height,fe,ye,de.data):t.texImage2D(s.TEXTURE_2D,ie,we,de.width,de.height,0,fe,ye,de.data);R.generateMipmaps=!1}else P?(ke&&t.texStorage2D(s.TEXTURE_2D,Ge,we,se.width,se.height),le&&Ae(R,se,fe,ye)):t.texImage2D(s.TEXTURE_2D,0,we,se.width,se.height,0,fe,ye,se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){P&&ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,we,Ke[0].width,Ke[0].height,se.depth);for(let ie=0,$=Ke.length;ie<$;ie++)if(de=Ke[ie],R.format!==Nn)if(fe!==null)if(P){if(le)if(R.layerUpdates.size>0){const he=hu(de.width,de.height,R.format,R.type);for(const We of R.layerUpdates){const xt=de.data.subarray(We*he/de.data.BYTES_PER_ELEMENT,(We+1)*he/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,We,de.width,de.height,1,fe,xt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,se.depth,fe,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ie,we,de.width,de.height,se.depth,0,de.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,se.depth,fe,ye,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ie,we,de.width,de.height,se.depth,0,fe,ye,de.data)}else{P&&ke&&t.texStorage2D(s.TEXTURE_2D,Ge,we,Ke[0].width,Ke[0].height);for(let ie=0,$=Ke.length;ie<$;ie++)de=Ke[ie],R.format!==Nn?fe!==null?P?le&&t.compressedTexSubImage2D(s.TEXTURE_2D,ie,0,0,de.width,de.height,fe,de.data):t.compressedTexImage2D(s.TEXTURE_2D,ie,we,de.width,de.height,0,de.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?le&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,de.width,de.height,fe,ye,de.data):t.texImage2D(s.TEXTURE_2D,ie,we,de.width,de.height,0,fe,ye,de.data)}else if(R.isDataArrayTexture)if(P){if(ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,we,se.width,se.height,se.depth),le)if(R.layerUpdates.size>0){const ie=hu(se.width,se.height,R.format,R.type);for(const $ of R.layerUpdates){const he=se.data.subarray($*ie/se.data.BYTES_PER_ELEMENT,($+1)*ie/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,se.width,se.height,1,fe,ye,he)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,fe,ye,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,we,se.width,se.height,se.depth,0,fe,ye,se.data);else if(R.isData3DTexture)P?(ke&&t.texStorage3D(s.TEXTURE_3D,Ge,we,se.width,se.height,se.depth),le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,fe,ye,se.data)):t.texImage3D(s.TEXTURE_3D,0,we,se.width,se.height,se.depth,0,fe,ye,se.data);else if(R.isFramebufferTexture){if(ke)if(P)t.texStorage2D(s.TEXTURE_2D,Ge,we,se.width,se.height);else{let ie=se.width,$=se.height;for(let he=0;he<Ge;he++)t.texImage2D(s.TEXTURE_2D,he,we,ie,$,0,fe,ye,null),ie>>=1,$>>=1}}else if(Ke.length>0){if(P&&ke){const ie=re(Ke[0]);t.texStorage2D(s.TEXTURE_2D,Ge,we,ie.width,ie.height)}for(let ie=0,$=Ke.length;ie<$;ie++)de=Ke[ie],P?le&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,fe,ye,de):t.texImage2D(s.TEXTURE_2D,ie,we,fe,ye,de);R.generateMipmaps=!1}else if(P){if(ke){const ie=re(se);t.texStorage2D(s.TEXTURE_2D,Ge,we,ie.width,ie.height)}le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,ye,se)}else t.texImage2D(s.TEXTURE_2D,0,we,fe,ye,se);p(R)&&f(J),Te.__version=Y.version,R.onUpdate&&R.onUpdate(R)}y.__version=R.version}function K(y,R,D){if(R.image.length!==6)return;const J=X(y,R),ee=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,y.__webglTexture,s.TEXTURE0+D);const Y=n.get(ee);if(ee.version!==Y.__version||J===!0){t.activeTexture(s.TEXTURE0+D);const Te=st.getPrimaries(st.workingColorSpace),ue=R.colorSpace===Vi?null:st.getPrimaries(R.colorSpace),be=R.colorSpace===Vi||Te===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ve=R.isCompressedTexture||R.image[0].isCompressedTexture,se=R.image[0]&&R.image[0].isDataTexture,fe=[];for(let $=0;$<6;$++)!Ve&&!se?fe[$]=g(R.image[$],!0,i.maxCubemapSize):fe[$]=se?R.image[$].image:R.image[$],fe[$]=Me(R,fe[$]);const ye=fe[0],we=A.convert(R.format,R.colorSpace),de=A.convert(R.type),Ke=G(R.internalFormat,we,de,R.colorSpace),P=R.isVideoTexture!==!0,ke=Y.__version===void 0||J===!0,le=ee.dataReady;let Ge=Z(R,ye);Qe(s.TEXTURE_CUBE_MAP,R);let ie;if(Ve){P&&ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,Ke,ye.width,ye.height);for(let $=0;$<6;$++){ie=fe[$].mipmaps;for(let he=0;he<ie.length;he++){const We=ie[he];R.format!==Nn?we!==null?P?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,0,0,We.width,We.height,we,We.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,Ke,We.width,We.height,0,We.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,0,0,We.width,We.height,we,de,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,Ke,We.width,We.height,0,we,de,We.data)}}}else{if(ie=R.mipmaps,P&&ke){ie.length>0&&Ge++;const $=re(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,Ke,$.width,$.height)}for(let $=0;$<6;$++)if(se){P?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,fe[$].width,fe[$].height,we,de,fe[$].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ke,fe[$].width,fe[$].height,0,we,de,fe[$].data);for(let he=0;he<ie.length;he++){const xt=ie[he].image[$].image;P?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,0,0,xt.width,xt.height,we,de,xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,Ke,xt.width,xt.height,0,we,de,xt.data)}}else{P?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,we,de,fe[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ke,we,de,fe[$]);for(let he=0;he<ie.length;he++){const We=ie[he];P?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,0,0,we,de,We.image[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,Ke,we,de,We.image[$])}}}p(R)&&f(s.TEXTURE_CUBE_MAP),Y.__version=ee.version,R.onUpdate&&R.onUpdate(R)}y.__version=R.version}function te(y,R,D,J,ee,Y){const Te=A.convert(D.format,D.colorSpace),ue=A.convert(D.type),be=G(D.internalFormat,Te,ue,D.colorSpace),Ve=n.get(R),se=n.get(D);if(se.__renderTarget=R,!Ve.__hasExternalTextures){const fe=Math.max(1,R.width>>Y),ye=Math.max(1,R.height>>Y);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,be,fe,ye,R.depth,0,Te,ue,null):t.texImage2D(ee,Y,be,fe,ye,0,Te,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,y),yt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ee,se.__webglTexture,0,I(R)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ee,se.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(y,R,D){if(s.bindRenderbuffer(s.RENDERBUFFER,y),R.depthBuffer){const J=R.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Y=x(R.stencilBuffer,ee),Te=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,I(R),Y,R.width,R.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,I(R),Y,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Y,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,y)}else{const J=R.textures;for(let ee=0;ee<J.length;ee++){const Y=J[ee],Te=A.convert(Y.format,Y.colorSpace),ue=A.convert(Y.type),be=G(Y.internalFormat,Te,ue,Y.colorSpace);yt(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,I(R),be,R.width,R.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,I(R),be,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,be,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ge(y,R,D){const J=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,y),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(R.depthTexture);if(ee.__renderTarget=R,(!ee.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),J){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,R.depthTexture.addEventListener("dispose",E)),ee.__webglTexture===void 0){ee.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),Qe(s.TEXTURE_CUBE_MAP,R.depthTexture);const Ve=A.convert(R.depthTexture.format),se=A.convert(R.depthTexture.type);let fe;R.depthTexture.format===wi?fe=s.DEPTH_COMPONENT24:R.depthTexture.format===hs&&(fe=s.DEPTH24_STENCIL8);for(let ye=0;ye<6;ye++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,fe,R.width,R.height,0,Ve,se,null)}}else U(R.depthTexture,0);const Y=ee.__webglTexture,Te=I(R),ue=J?s.TEXTURE_CUBE_MAP_POSITIVE_X+D:s.TEXTURE_2D,be=R.depthTexture.format===hs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===wi)yt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,ue,Y,0,Te):s.framebufferTexture2D(s.FRAMEBUFFER,be,ue,Y,0);else if(R.depthTexture.format===hs)yt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,ue,Y,0,Te):s.framebufferTexture2D(s.FRAMEBUFFER,be,ue,Y,0);else throw new Error("Unknown depthTexture format")}function Je(y){const R=n.get(y),D=y.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==y.depthTexture){const J=y.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),J){const ee=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),R.__depthDisposeCallback=ee}R.__boundDepthTexture=J}if(y.depthTexture&&!R.__autoAllocateDepthBuffer)if(D)for(let J=0;J<6;J++)ge(R.__webglFramebuffer[J],y,J);else{const J=y.texture.mipmaps;J&&J.length>0?ge(R.__webglFramebuffer[0],y,0):ge(R.__webglFramebuffer,y,0)}else if(D){R.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[J]),R.__webglDepthbuffer[J]===void 0)R.__webglDepthbuffer[J]=s.createRenderbuffer(),Ze(R.__webglDepthbuffer[J],y,!1);else{const ee=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=R.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Y)}}else{const J=y.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Ze(R.__webglDepthbuffer,y,!1);else{const ee=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Y)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(y,R,D){const J=n.get(y);R!==void 0&&te(J.__webglFramebuffer,y,y.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),D!==void 0&&Je(y)}function je(y){const R=y.texture,D=n.get(y),J=n.get(R);y.addEventListener("dispose",S);const ee=y.textures,Y=y.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=R.version,r.memory.textures++),Y){D.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(R.mipmaps&&R.mipmaps.length>0){D.__webglFramebuffer[ue]=[];for(let be=0;be<R.mipmaps.length;be++)D.__webglFramebuffer[ue][be]=s.createFramebuffer()}else D.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){D.__webglFramebuffer=[];for(let ue=0;ue<R.mipmaps.length;ue++)D.__webglFramebuffer[ue]=s.createFramebuffer()}else D.__webglFramebuffer=s.createFramebuffer();if(Te)for(let ue=0,be=ee.length;ue<be;ue++){const Ve=n.get(ee[ue]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=s.createTexture(),r.memory.textures++)}if(y.samples>0&&yt(y)===!1){D.__webglMultisampledFramebuffer=s.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ue=0;ue<ee.length;ue++){const be=ee[ue];D.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,D.__webglColorRenderbuffer[ue]);const Ve=A.convert(be.format,be.colorSpace),se=A.convert(be.type),fe=G(be.internalFormat,Ve,se,be.colorSpace,y.isXRRenderTarget===!0),ye=I(y);s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,fe,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,D.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),y.depthBuffer&&(D.__webglDepthRenderbuffer=s.createRenderbuffer(),Ze(D.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Qe(s.TEXTURE_CUBE_MAP,R);for(let ue=0;ue<6;ue++)if(R.mipmaps&&R.mipmaps.length>0)for(let be=0;be<R.mipmaps.length;be++)te(D.__webglFramebuffer[ue][be],y,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,be);else te(D.__webglFramebuffer[ue],y,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(R)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ue=0,be=ee.length;ue<be;ue++){const Ve=ee[ue],se=n.get(Ve);let fe=s.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(fe=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,se.__webglTexture),Qe(fe,Ve),te(D.__webglFramebuffer,y,Ve,s.COLOR_ATTACHMENT0+ue,fe,0),p(Ve)&&f(fe)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ue=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),Qe(ue,R),R.mipmaps&&R.mipmaps.length>0)for(let be=0;be<R.mipmaps.length;be++)te(D.__webglFramebuffer[be],y,R,s.COLOR_ATTACHMENT0,ue,be);else te(D.__webglFramebuffer,y,R,s.COLOR_ATTACHMENT0,ue,0);p(R)&&f(ue),t.unbindTexture()}y.depthBuffer&&Je(y)}function De(y){const R=y.textures;for(let D=0,J=R.length;D<J;D++){const ee=R[D];if(p(ee)){const Y=k(y),Te=n.get(ee).__webglTexture;t.bindTexture(Y,Te),f(Y),t.unbindTexture()}}}const Fe=[],ve=[];function ot(y){if(y.samples>0){if(yt(y)===!1){const R=y.textures,D=y.width,J=y.height;let ee=s.COLOR_BUFFER_BIT;const Y=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(y),ue=R.length>1;if(ue)for(let Ve=0;Ve<R.length;Ve++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const be=y.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ve=0;Ve<R.length;Ve++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[Ve]);const se=n.get(R[Ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,se,0)}s.blitFramebuffer(0,0,D,J,0,0,D,J,ee,s.NEAREST),a===!0&&(Fe.length=0,ve.length=0,Fe.push(s.COLOR_ATTACHMENT0+Ve),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Fe.push(Y),ve.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ve)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let Ve=0;Ve<R.length;Ve++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.RENDERBUFFER,Te.__webglColorRenderbuffer[Ve]);const se=n.get(R[Ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.TEXTURE_2D,se,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&a){const R=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function I(y){return Math.min(i.maxSamples,y.samples)}function yt(y){const R=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function it(y){const R=r.render.frame;c.get(y)!==R&&(c.set(y,R),y.update())}function Me(y,R){const D=y.colorSpace,J=y.format,ee=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||D!==un&&D!==Vi&&(st.getTransfer(D)===ut?(J!==Nn||ee!==Mn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",D)),R}function re(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=N,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=O,this.setTextureCube=W,this.rebindTextures=bt,this.setupRenderTarget=je,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=te,this.useMultisampledRTT=yt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function nx(s,e){function t(n,i=Vi){let A;const r=st.getTransfer(i);if(n===Mn)return s.UNSIGNED_BYTE;if(n===uc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===id)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===td)return s.BYTE;if(n===nd)return s.SHORT;if(n===tr)return s.UNSIGNED_SHORT;if(n===hc)return s.INT;if(n===oi)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===En)return s.HALF_FLOAT;if(n===Ad)return s.ALPHA;if(n===rd)return s.RGB;if(n===Nn)return s.RGBA;if(n===wi)return s.DEPTH_COMPONENT;if(n===hs)return s.DEPTH_STENCIL;if(n===fc)return s.RED;if(n===pc)return s.RED_INTEGER;if(n===iA)return s.RG;if(n===mc)return s.RG_INTEGER;if(n===gc)return s.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(r===ut)if(A=e.get("WEBGL_compressed_texture_s3tc_srgb"),A!==null){if(n===fo)return A.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(A=e.get("WEBGL_compressed_texture_s3tc"),A!==null){if(n===fo)return A.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return A.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return A.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return A.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ll||n===cl||n===hl)if(A=e.get("WEBGL_compressed_texture_pvrtc"),A!==null){if(n===al)return A.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return A.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return A.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return A.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===Rl)if(A=e.get("WEBGL_compressed_texture_etc"),A!==null){if(n===ul||n===dl)return r===ut?A.COMPRESSED_SRGB8_ETC2:A.COMPRESSED_RGB8_ETC2;if(n===fl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:A.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return A.COMPRESSED_R11_EAC;if(n===ml)return A.COMPRESSED_SIGNED_R11_EAC;if(n===gl)return A.COMPRESSED_RG11_EAC;if(n===Rl)return A.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Gl||n===xl||n===_l||n===Zl||n===vl||n===Ml||n===El||n===yl||n===Sl||n===bl||n===wl||n===Tl||n===Cl)if(A=e.get("WEBGL_compressed_texture_astc"),A!==null){if(n===kl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:A.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:A.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:A.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:A.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:A.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:A.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:A.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:A.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:A.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:A.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:A.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:A.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:A.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return r===ut?A.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:A.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===Il||n===Dl)if(A=e.get("EXT_texture_compression_bptc"),A!==null){if(n===Bl)return r===ut?A.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:A.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return A.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return A.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Pl||n===Fl||n===Ul)if(A=e.get("EXT_texture_compression_rgtc"),A!==null){if(n===Nl)return A.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return A.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fl)return A.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return A.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`;class Ax{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new _d(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ut({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rx extends ms{constructor(e,t){super();const n=this;let i=null,A=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,u=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",p=new Ax,f={},k=t.getContextAttributes();let G=null,x=null;const Z=[],E=[],S=new ae;let T=null;const _=new cn;_.viewport=new vt;const v=new cn;v.viewport=new vt;const w=[_,v],N=new ig;let C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=Z[z];return K===void 0&&(K=new Ma,Z[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=Z[z];return K===void 0&&(K=new Ma,Z[z]=K),K.getGripSpace()},this.getHand=function(z){let K=Z[z];return K===void 0&&(K=new Ma,Z[z]=K),K.getHandSpace()};function U(z){const K=E.indexOf(z.inputSource);if(K===-1)return;const te=Z[K];te!==void 0&&(te.update(z.inputSource,z.frame,l||r),te.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",O);for(let z=0;z<Z.length;z++){const K=E[z];K!==null&&(E[z]=null,Z[z].disconnect(K))}C=null,B=null,p.reset();for(const z in f)delete f[z];e.setRenderTarget(G),d=null,u=null,h=null,i=null,x=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){A=z,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(G=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",F),i.addEventListener("inputsourceschange",O),k.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,Ze=null,ge=null;k.depth&&(ge=k.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=k.stencil?hs:wi,Ze=k.stencil?nr:oi);const Je={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:A};h=this.getBinding(),u=h.createProjectionLayer(Je),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new mn(u.textureWidth,u.textureHeight,{format:Nn,type:Mn,depthTexture:new cr(u.textureWidth,u.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:k.stencil,colorSpace:e.outputColorSpace,samples:k.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const te={antialias:k.antialias,alpha:!0,depth:k.depth,stencil:k.stencil,framebufferScaleFactor:A};d=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new mn(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:k.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),Ae.setContext(i),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(z){for(let K=0;K<z.removed.length;K++){const te=z.removed[K],Ze=E.indexOf(te);Ze>=0&&(E[Ze]=null,Z[Ze].disconnect(te))}for(let K=0;K<z.added.length;K++){const te=z.added[K];let Ze=E.indexOf(te);if(Ze===-1){for(let Je=0;Je<Z.length;Je++)if(Je>=E.length){E.push(te),Ze=Je;break}else if(E[Je]===null){E[Je]=te,Ze=Je;break}if(Ze===-1)break}const ge=Z[Ze];ge&&ge.connect(te)}}const W=new b,j=new b;function ne(z,K,te){W.setFromMatrixPosition(K.matrixWorld),j.setFromMatrixPosition(te.matrixWorld);const Ze=W.distanceTo(j),ge=K.projectionMatrix.elements,Je=te.projectionMatrix.elements,bt=ge[14]/(ge[10]-1),je=ge[14]/(ge[10]+1),De=(ge[9]+1)/ge[5],Fe=(ge[9]-1)/ge[5],ve=(ge[8]-1)/ge[0],ot=(Je[8]+1)/Je[0],I=bt*ve,yt=bt*ot,it=Ze/(-ve+ot),Me=it*-ve;if(K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Me),z.translateZ(it),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ge[10]===-1)z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const re=bt+it,y=je+it,R=I-Me,D=yt+(Ze-Me),J=De*je/y*re,ee=Fe*je/y*re;z.projectionMatrix.makePerspective(R,D,J,ee,re,y),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function oe(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let K=z.near,te=z.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(te=p.depthFar)),N.near=v.near=_.near=K,N.far=v.far=_.far=te,(C!==N.near||B!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,B=N.far),N.layers.mask=z.layers.mask|6,_.layers.mask=N.layers.mask&3,v.layers.mask=N.layers.mask&5;const Ze=z.parent,ge=N.cameras;oe(N,Ze);for(let Je=0;Je<ge.length;Je++)oe(ge[Je],Ze);ge.length===2?ne(N,_,v):N.projectionMatrix.copy(_.projectionMatrix),Qe(z,N,Ze)};function Qe(z,K,te){te===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(te.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=sA*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return a},this.setFoveation=function(z){a=z,u!==null&&(u.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(z){return f[z]};let X=null;function ce(z,K){if(c=K.getViewerPose(l||r),m=K,c!==null){const te=c.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Ze=!1;te.length!==N.cameras.length&&(N.cameras.length=0,Ze=!0);for(let je=0;je<te.length;je++){const De=te[je];let Fe=null;if(d!==null)Fe=d.getViewport(De);else{const ot=h.getViewSubImage(u,De);Fe=ot.viewport,je===0&&(e.setRenderTargetTextures(x,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(x))}let ve=w[je];ve===void 0&&(ve=new cn,ve.layers.enable(je),ve.viewport=new vt,w[je]=ve),ve.matrix.fromArray(De.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(De.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),je===0&&(N.matrix.copy(ve.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ze===!0&&N.cameras.push(ve)}const ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const je=h.getDepthInformation(te[0]);je&&je.isValid&&je.texture&&p.init(je,i.renderState)}if(ge&&ge.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let je=0;je<te.length;je++){const De=te[je].camera;if(De){let Fe=f[De];Fe||(Fe=new _d,f[De]=Fe);const ve=h.getCameraImage(De);Fe.sourceTexture=ve}}}}for(let te=0;te<Z.length;te++){const Ze=E[te],ge=Z[te];Ze!==null&&ge!==void 0&&ge.update(Ze,K,l||r)}X&&X(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}const Ae=new Ld;Ae.setAnimationLoop(ce),this.setAnimationLoop=function(z){X=z},this.dispose=function(){}}}const rs=new ai,ox=new He;function ax(s,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,fd(s)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function i(p,f,k,G,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?A(p,f):f.isMeshToonMaterial?(A(p,f),h(p,f)):f.isMeshPhongMaterial?(A(p,f),c(p,f)):f.isMeshStandardMaterial?(A(p,f),u(p,f),f.isMeshPhysicalMaterial&&d(p,f,x)):f.isMeshMatcapMaterial?(A(p,f),m(p,f)):f.isMeshDepthMaterial?A(p,f):f.isMeshDistanceMaterial?(A(p,f),g(p,f)):f.isMeshNormalMaterial?A(p,f):f.isLineBasicMaterial?(r(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?a(p,f,k,G):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function A(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===sn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===sn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const k=e.get(f),G=k.envMap,x=k.envMapRotation;G&&(p.envMap.value=G,rs.copy(x),rs.x*=-1,rs.y*=-1,rs.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),p.envMapRotation.value.setFromMatrix4(ox.makeRotationFromEuler(rs)),p.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function r(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function a(p,f,k,G){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*k,p.scale.value=G*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,k){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=k.texture,p.transmissionSamplerSize.value.set(k.width,k.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){const k=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(k.matrixWorld),p.nearDistance.value=k.shadow.camera.near,p.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function lx(s,e,t,n){let i={},A={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function a(k,G){const x=G.program;n.uniformBlockBinding(k,x)}function l(k,G){let x=i[k.id];x===void 0&&(m(k),x=c(k),i[k.id]=x,k.addEventListener("dispose",p));const Z=G.program;n.updateUBOMapping(k,Z);const E=e.render.frame;A[k.id]!==E&&(u(k),A[k.id]=E)}function c(k){const G=h();k.__bindingPointIndex=G;const x=s.createBuffer(),Z=k.__size,E=k.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,Z,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,G,x),x}function h(){for(let k=0;k<o;k++)if(r.indexOf(k)===-1)return r.push(k),k;return Ue("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(k){const G=i[k.id],x=k.uniforms,Z=k.__cache;s.bindBuffer(s.UNIFORM_BUFFER,G);for(let E=0,S=x.length;E<S;E++){const T=Array.isArray(x[E])?x[E]:[x[E]];for(let _=0,v=T.length;_<v;_++){const w=T[_];if(d(w,E,_,Z)===!0){const N=w.__offset,C=Array.isArray(w.value)?w.value:[w.value];let B=0;for(let U=0;U<C.length;U++){const F=C[U],O=g(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,N+B,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,B),B+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(k,G,x,Z){const E=k.value,S=G+"_"+x;if(Z[S]===void 0)return typeof E=="number"||typeof E=="boolean"?Z[S]=E:Z[S]=E.clone(),!0;{const T=Z[S];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return Z[S]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function m(k){const G=k.uniforms;let x=0;const Z=16;for(let S=0,T=G.length;S<T;S++){const _=Array.isArray(G[S])?G[S]:[G[S]];for(let v=0,w=_.length;v<w;v++){const N=_[v],C=Array.isArray(N.value)?N.value:[N.value];for(let B=0,U=C.length;B<U;B++){const F=C[B],O=g(F),W=x%Z,j=W%O.boundary,ne=W+j;x+=j,ne!==0&&Z-ne<O.storage&&(x+=Z-ne),N.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=O.storage}}}const E=x%Z;return E>0&&(x+=Z-E),k.__size=x,k.__cache={},this}function g(k){const G={boundary:0,storage:0};return typeof k=="number"||typeof k=="boolean"?(G.boundary=4,G.storage=4):k.isVector2?(G.boundary=8,G.storage=8):k.isVector3||k.isColor?(G.boundary=16,G.storage=12):k.isVector4?(G.boundary=16,G.storage=16):k.isMatrix3?(G.boundary=48,G.storage=48):k.isMatrix4?(G.boundary=64,G.storage=64):k.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Be("WebGLRenderer: Unsupported uniform value type.",k),G}function p(k){const G=k.target;G.removeEventListener("dispose",p);const x=r.indexOf(G.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(i[G.id]),delete i[G.id],delete A[G.id]}function f(){for(const k in i)s.deleteBuffer(i[k]);r=[],i={},A={}}return{bind:a,update:l,dispose:f}}const cx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let jn=null;function hx(){return jn===null&&(jn=new Mc(cx,16,16,iA,En),jn.name="DFG_LUT",jn.minFilter=Ot,jn.magFilter=Ot,jn.wrapS=ti,jn.wrapT=ti,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}class ux{constructor(e={}){const{canvas:t=up(),context:n=null,depth:i=!0,stencil:A=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Mn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const g=d,p=new Set([gc,mc,pc]),f=new Set([Mn,oi,tr,nr,uc,dc]),k=new Uint32Array(4),G=new Int32Array(4);let x=null,Z=null;const E=[],S=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let v=!1;this._outputColorSpace=Ft;let w=0,N=0,C=null,B=-1,U=null;const F=new vt,O=new vt;let W=null;const j=new xe(0);let ne=0,oe=t.width,Qe=t.height,X=1,ce=null,Ae=null;const z=new vt(0,0,oe,Qe),K=new vt(0,0,oe,Qe);let te=!1;const Ze=new yc;let ge=!1,Je=!1;const bt=new He,je=new b,De=new vt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ve=!1;function ot(){return C===null?X:1}let I=n;function yt(M,L){return t.getContext(M,L)}try{const M={alpha:!0,depth:i,stencil:A,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sc}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",xt,!1),t.addEventListener("webglcontextcreationerror",ft,!1),I===null){const L="webgl2";if(I=yt(L,M),I===null)throw yt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw Ue("WebGLRenderer: "+M.message),M}let it,Me,re,y,R,D,J,ee,Y,Te,ue,be,Ve,se,fe,ye,we,de,Ke,P,ke,le,Ge,ie;function $(){it=new hk(I),it.init(),le=new nx(I,it),Me=new nk(I,it,e,le),re=new ex(I,it),Me.reversedDepthBuffer&&u&&re.buffers.depth.setReversed(!0),y=new fk(I),R=new UG,D=new tx(I,it,re,R,Me,le,y),J=new sk(_),ee=new ck(_),Y=new Rg(I),Ge=new ek(I,Y),Te=new uk(I,Y,y,Ge),ue=new mk(I,Te,Y,y),Ke=new pk(I,Me,D),ye=new ik(R),be=new FG(_,J,ee,it,Me,Ge,ye),Ve=new ax(_,R),se=new OG,fe=new XG(it),de=new $0(_,J,ee,re,ue,m,a),we=new qG(_,ue,Me),ie=new lx(I,y,Me,re),P=new tk(I,it,y),ke=new dk(I,it,y),y.programs=be.programs,_.capabilities=Me,_.extensions=it,_.properties=R,_.renderLists=se,_.shadowMap=we,_.state=re,_.info=y}$(),g!==Mn&&(T=new Rk(g,t.width,t.height,i,A));const he=new rx(_,I);this.xr=he,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const M=it.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=it.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(M){M!==void 0&&(X=M,this.setSize(oe,Qe,!1))},this.getSize=function(M){return M.set(oe,Qe)},this.setSize=function(M,L,Q=!0){if(he.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=M,Qe=L,t.width=Math.floor(M*X),t.height=Math.floor(L*X),Q===!0&&(t.style.width=M+"px",t.style.height=L+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(oe*X,Qe*X).floor()},this.setDrawingBufferSize=function(M,L,Q){oe=M,Qe=L,X=Q,t.width=Math.floor(M*Q),t.height=Math.floor(L*Q),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(g===Mn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(F)},this.getViewport=function(M){return M.copy(z)},this.setViewport=function(M,L,Q,H){M.isVector4?z.set(M.x,M.y,M.z,M.w):z.set(M,L,Q,H),re.viewport(F.copy(z).multiplyScalar(X).round())},this.getScissor=function(M){return M.copy(K)},this.setScissor=function(M,L,Q,H){M.isVector4?K.set(M.x,M.y,M.z,M.w):K.set(M,L,Q,H),re.scissor(O.copy(K).multiplyScalar(X).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(M){re.setScissorTest(te=M)},this.setOpaqueSort=function(M){ce=M},this.setTransparentSort=function(M){Ae=M},this.getClearColor=function(M){return M.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,Q=!0){let H=0;if(M){let V=!1;if(C!==null){const pe=C.texture.format;V=p.has(pe)}if(V){const pe=C.texture.type,_e=f.has(pe),Re=de.getClearColor(),Ee=de.getClearAlpha(),Ce=Re.r,Le=Re.g,Ne=Re.b;_e?(k[0]=Ce,k[1]=Le,k[2]=Ne,k[3]=Ee,I.clearBufferuiv(I.COLOR,0,k)):(G[0]=Ce,G[1]=Le,G[2]=Ne,G[3]=Ee,I.clearBufferiv(I.COLOR,0,G))}else H|=I.COLOR_BUFFER_BIT}L&&(H|=I.DEPTH_BUFFER_BIT),Q&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",ft,!1),de.dispose(),se.dispose(),fe.dispose(),R.dispose(),J.dispose(),ee.dispose(),ue.dispose(),Ge.dispose(),ie.dispose(),be.dispose(),he.dispose(),he.removeEventListener("sessionstart",ah),he.removeEventListener("sessionend",lh),$i.stop()};function We(M){M.preventDefault(),yo("WebGLRenderer: Context Lost."),v=!0}function xt(){yo("WebGLRenderer: Context Restored."),v=!1;const M=y.autoReset,L=we.enabled,Q=we.autoUpdate,H=we.needsUpdate,V=we.type;$(),y.autoReset=M,we.enabled=L,we.autoUpdate=Q,we.needsUpdate=H,we.type=V}function ft(M){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Jn(M){const L=M.target;L.removeEventListener("dispose",Jn),di(L)}function di(M){Gf(M),R.remove(M)}function Gf(M){const L=R.get(M).programs;L!==void 0&&(L.forEach(function(Q){be.releaseProgram(Q)}),M.isShaderMaterial&&be.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,Q,H,V,pe){L===null&&(L=Fe);const _e=V.isMesh&&V.matrixWorld.determinant()<0,Re=_f(M,L,Q,H,V);re.setMaterial(H,_e);let Ee=Q.index,Ce=1;if(H.wireframe===!0){if(Ee=Te.getWireframeAttribute(Q),Ee===void 0)return;Ce=2}const Le=Q.drawRange,Ne=Q.attributes.position;let $e=Le.start*Ce,gt=(Le.start+Le.count)*Ce;pe!==null&&($e=Math.max($e,pe.start*Ce),gt=Math.min(gt,(pe.start+pe.count)*Ce)),Ee!==null?($e=Math.max($e,0),gt=Math.min(gt,Ee.count)):Ne!=null&&($e=Math.max($e,0),gt=Math.min(gt,Ne.count));const Tt=gt-$e;if(Tt<0||Tt===1/0)return;Ge.setup(V,H,Re,Q,Ee);let Ct,kt=P;if(Ee!==null&&(Ct=Y.get(Ee),kt=ke,kt.setIndex(Ct)),V.isMesh)H.wireframe===!0?(re.setLineWidth(H.wireframeLinewidth*ot()),kt.setMode(I.LINES)):kt.setMode(I.TRIANGLES);else if(V.isLine){let Pe=H.linewidth;Pe===void 0&&(Pe=1),re.setLineWidth(Pe*ot()),V.isLineSegments?kt.setMode(I.LINES):V.isLineLoop?kt.setMode(I.LINE_LOOP):kt.setMode(I.LINE_STRIP)}else V.isPoints?kt.setMode(I.POINTS):V.isSprite&&kt.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)rr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))kt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Pe=V._multiDrawStarts,pt=V._multiDrawCounts,lt=V._multiDrawCount,Gn=Ee?Y.get(Ee).bytesPerElement:1,Gs=R.get(H).currentProgram.getUniforms();for(let xn=0;xn<lt;xn++)Gs.setValue(I,"_gl_DrawID",xn),kt.render(Pe[xn]/Gn,pt[xn])}else if(V.isInstancedMesh)kt.renderInstances($e,Tt,V.count);else if(Q.isInstancedBufferGeometry){const Pe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,pt=Math.min(Q.instanceCount,Pe);kt.renderInstances($e,Tt,pt)}else kt.render($e,Tt)};function oh(M,L,Q){M.transparent===!0&&M.side===Cn&&M.forceSinglePass===!1?(M.side=sn,M.needsUpdate=!0,yr(M,L,Q),M.side=bi,M.needsUpdate=!0,yr(M,L,Q),M.side=Cn):yr(M,L,Q)}this.compile=function(M,L,Q=null){Q===null&&(Q=M),Z=fe.get(Q),Z.init(L),S.push(Z),Q.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(Z.pushLight(V),V.castShadow&&Z.pushShadow(V))}),M!==Q&&M.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(Z.pushLight(V),V.castShadow&&Z.pushShadow(V))}),Z.setupLights();const H=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const pe=V.material;if(pe)if(Array.isArray(pe))for(let _e=0;_e<pe.length;_e++){const Re=pe[_e];oh(Re,Q,V),H.add(Re)}else oh(pe,Q,V),H.add(pe)}),Z=S.pop(),H},this.compileAsync=function(M,L,Q=null){const H=this.compile(M,L,Q);return new Promise(V=>{function pe(){if(H.forEach(function(_e){R.get(_e).currentProgram.isReady()&&H.delete(_e)}),H.size===0){V(M);return}setTimeout(pe,10)}it.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ta=null;function xf(M){ta&&ta(M)}function ah(){$i.stop()}function lh(){$i.start()}const $i=new Ld;$i.setAnimationLoop(xf),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(M){ta=M,he.setAnimationLoop(M),M===null?$i.stop():$i.start()},he.addEventListener("sessionstart",ah),he.addEventListener("sessionend",lh),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;const Q=he.enabled===!0&&he.isPresenting===!0,H=T!==null&&(C===null||Q)&&T.begin(_,C);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(L),L=he.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,L,C),Z=fe.get(M,S.length),Z.init(L),S.push(Z),bt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Ze.setFromProjectionMatrix(bt,ni,L.reversedDepth),Je=this.localClippingEnabled,ge=ye.init(this.clippingPlanes,Je),x=se.get(M,E.length),x.init(),E.push(x),he.enabled===!0&&he.isPresenting===!0){const _e=_.xr.getDepthSensingMesh();_e!==null&&na(_e,L,-1/0,_.sortObjects)}na(M,L,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(ce,Ae),ve=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ve&&de.addToRenderList(x,M),this.info.render.frame++,ge===!0&&ye.beginShadows();const V=Z.state.shadowsArray;if(we.render(V,M,L),ge===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&T.hasRenderPass())===!1){const _e=x.opaque,Re=x.transmissive;if(Z.setupLights(),L.isArrayCamera){const Ee=L.cameras;if(Re.length>0)for(let Ce=0,Le=Ee.length;Ce<Le;Ce++){const Ne=Ee[Ce];hh(_e,Re,M,Ne)}ve&&de.render(M);for(let Ce=0,Le=Ee.length;Ce<Le;Ce++){const Ne=Ee[Ce];ch(x,M,Ne,Ne.viewport)}}else Re.length>0&&hh(_e,Re,M,L),ve&&de.render(M),ch(x,M,L)}C!==null&&N===0&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),H&&T.end(_),M.isScene===!0&&M.onAfterRender(_,M,L),Ge.resetDefaultState(),B=-1,U=null,S.pop(),S.length>0?(Z=S[S.length-1],ge===!0&&ye.setGlobalState(_.clippingPlanes,Z.state.camera)):Z=null,E.pop(),E.length>0?x=E[E.length-1]:x=null};function na(M,L,Q,H){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)Q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)Z.pushLight(M),M.castShadow&&Z.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Ze.intersectsSprite(M)){H&&De.setFromMatrixPosition(M.matrixWorld).applyMatrix4(bt);const _e=ue.update(M),Re=M.material;Re.visible&&x.push(M,_e,Re,Q,De.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Ze.intersectsObject(M))){const _e=ue.update(M),Re=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),De.copy(M.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),De.copy(_e.boundingSphere.center)),De.applyMatrix4(M.matrixWorld).applyMatrix4(bt)),Array.isArray(Re)){const Ee=_e.groups;for(let Ce=0,Le=Ee.length;Ce<Le;Ce++){const Ne=Ee[Ce],$e=Re[Ne.materialIndex];$e&&$e.visible&&x.push(M,_e,$e,Q,De.z,Ne)}}else Re.visible&&x.push(M,_e,Re,Q,De.z,null)}}const pe=M.children;for(let _e=0,Re=pe.length;_e<Re;_e++)na(pe[_e],L,Q,H)}function ch(M,L,Q,H){const{opaque:V,transmissive:pe,transparent:_e}=M;Z.setupLightsView(Q),ge===!0&&ye.setGlobalState(_.clippingPlanes,Q),H&&re.viewport(F.copy(H)),V.length>0&&Er(V,L,Q),pe.length>0&&Er(pe,L,Q),_e.length>0&&Er(_e,L,Q),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function hh(M,L,Q,H){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(Z.state.transmissionRenderTarget[H.id]===void 0){const $e=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");Z.state.transmissionRenderTarget[H.id]=new mn(1,1,{generateMipmaps:!0,type:$e?En:Mn,minFilter:xi,samples:Me.samples,stencilBuffer:A,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace})}const pe=Z.state.transmissionRenderTarget[H.id],_e=H.viewport||F;pe.setSize(_e.z*_.transmissionResolutionScale,_e.w*_.transmissionResolutionScale);const Re=_.getRenderTarget(),Ee=_.getActiveCubeFace(),Ce=_.getActiveMipmapLevel();_.setRenderTarget(pe),_.getClearColor(j),ne=_.getClearAlpha(),ne<1&&_.setClearColor(16777215,.5),_.clear(),ve&&de.render(Q);const Le=_.toneMapping;_.toneMapping=si;const Ne=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),Z.setupLightsView(H),ge===!0&&ye.setGlobalState(_.clippingPlanes,H),Er(M,Q,H),D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe),it.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let gt=0,Tt=L.length;gt<Tt;gt++){const Ct=L[gt],{object:kt,geometry:Pe,material:pt,group:lt}=Ct;if(pt.side===Cn&&kt.layers.test(H.layers)){const Gn=pt.side;pt.side=sn,pt.needsUpdate=!0,uh(kt,Q,H,Pe,pt,lt),pt.side=Gn,pt.needsUpdate=!0,$e=!0}}$e===!0&&(D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe))}_.setRenderTarget(Re,Ee,Ce),_.setClearColor(j,ne),Ne!==void 0&&(H.viewport=Ne),_.toneMapping=Le}function Er(M,L,Q){const H=L.isScene===!0?L.overrideMaterial:null;for(let V=0,pe=M.length;V<pe;V++){const _e=M[V],{object:Re,geometry:Ee,group:Ce}=_e;let Le=_e.material;Le.allowOverride===!0&&H!==null&&(Le=H),Re.layers.test(Q.layers)&&uh(Re,L,Q,Ee,Le,Ce)}}function uh(M,L,Q,H,V,pe){M.onBeforeRender(_,L,Q,H,V,pe),M.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(_,L,Q,H,M,pe),V.transparent===!0&&V.side===Cn&&V.forceSinglePass===!1?(V.side=sn,V.needsUpdate=!0,_.renderBufferDirect(Q,L,H,V,M,pe),V.side=bi,V.needsUpdate=!0,_.renderBufferDirect(Q,L,H,V,M,pe),V.side=Cn):_.renderBufferDirect(Q,L,H,V,M,pe),M.onAfterRender(_,L,Q,H,V,pe)}function yr(M,L,Q){L.isScene!==!0&&(L=Fe);const H=R.get(M),V=Z.state.lights,pe=Z.state.shadowsArray,_e=V.state.version,Re=be.getParameters(M,V.state,pe,L,Q),Ee=be.getProgramCacheKey(Re);let Ce=H.programs;H.environment=M.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(M.isMeshStandardMaterial?ee:J).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Ce===void 0&&(M.addEventListener("dispose",Jn),Ce=new Map,H.programs=Ce);let Le=Ce.get(Ee);if(Le!==void 0){if(H.currentProgram===Le&&H.lightsStateVersion===_e)return fh(M,Re),Le}else Re.uniforms=be.getUniforms(M),M.onBeforeCompile(Re,_),Le=be.acquireProgram(Re,Ee),Ce.set(Ee,Le),H.uniforms=Re.uniforms;const Ne=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ne.clippingPlanes=ye.uniform),fh(M,Re),H.needsLights=vf(M),H.lightsStateVersion=_e,H.needsLights&&(Ne.ambientLightColor.value=V.state.ambient,Ne.lightProbe.value=V.state.probe,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.directionalShadowMap.value=V.state.directionalShadowMap,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotShadowMap.value=V.state.spotShadowMap,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMap.value=V.state.pointShadowMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix),H.currentProgram=Le,H.uniformsList=null,Le}function dh(M){if(M.uniformsList===null){const L=M.currentProgram.getUniforms();M.uniformsList=Ro.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function fh(M,L){const Q=R.get(M);Q.outputColorSpace=L.outputColorSpace,Q.batching=L.batching,Q.batchingColor=L.batchingColor,Q.instancing=L.instancing,Q.instancingColor=L.instancingColor,Q.instancingMorph=L.instancingMorph,Q.skinning=L.skinning,Q.morphTargets=L.morphTargets,Q.morphNormals=L.morphNormals,Q.morphColors=L.morphColors,Q.morphTargetsCount=L.morphTargetsCount,Q.numClippingPlanes=L.numClippingPlanes,Q.numIntersection=L.numClipIntersection,Q.vertexAlphas=L.vertexAlphas,Q.vertexTangents=L.vertexTangents,Q.toneMapping=L.toneMapping}function _f(M,L,Q,H,V){L.isScene!==!0&&(L=Fe),D.resetTextureUnits();const pe=L.fog,_e=H.isMeshStandardMaterial?L.environment:null,Re=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:un,Ee=(H.isMeshStandardMaterial?ee:J).get(H.envMap||_e),Ce=H.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Le=!!Q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ne=!!Q.morphAttributes.position,$e=!!Q.morphAttributes.normal,gt=!!Q.morphAttributes.color;let Tt=si;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Tt=_.toneMapping);const Ct=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,kt=Ct!==void 0?Ct.length:0,Pe=R.get(H),pt=Z.state.lights;if(ge===!0&&(Je===!0||M!==U)){const rn=M===U&&H.id===B;ye.setState(H,M,rn)}let lt=!1;H.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==pt.state.version||Pe.outputColorSpace!==Re||V.isBatchedMesh&&Pe.batching===!1||!V.isBatchedMesh&&Pe.batching===!0||V.isBatchedMesh&&Pe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Pe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Pe.instancing===!1||!V.isInstancedMesh&&Pe.instancing===!0||V.isSkinnedMesh&&Pe.skinning===!1||!V.isSkinnedMesh&&Pe.skinning===!0||V.isInstancedMesh&&Pe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pe.instancingMorph===!1&&V.morphTexture!==null||Pe.envMap!==Ee||H.fog===!0&&Pe.fog!==pe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ye.numPlanes||Pe.numIntersection!==ye.numIntersection)||Pe.vertexAlphas!==Ce||Pe.vertexTangents!==Le||Pe.morphTargets!==Ne||Pe.morphNormals!==$e||Pe.morphColors!==gt||Pe.toneMapping!==Tt||Pe.morphTargetsCount!==kt)&&(lt=!0):(lt=!0,Pe.__version=H.version);let Gn=Pe.currentProgram;lt===!0&&(Gn=yr(H,L,V));let Gs=!1,xn=!1,MA=!1;const _t=Gn.getUniforms(),dn=Pe.uniforms;if(re.useProgram(Gn.program)&&(Gs=!0,xn=!0,MA=!0),H.id!==B&&(B=H.id,xn=!0),Gs||U!==M){re.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),_t.setValue(I,"projectionMatrix",M.projectionMatrix),_t.setValue(I,"viewMatrix",M.matrixWorldInverse);const fn=_t.map.cameraPosition;fn!==void 0&&fn.setValue(I,je.setFromMatrixPosition(M.matrixWorld)),Me.logarithmicDepthBuffer&&_t.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&_t.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),U!==M&&(U=M,xn=!0,MA=!0)}if(Pe.needsLights&&(pt.state.directionalShadowMap.length>0&&_t.setValue(I,"directionalShadowMap",pt.state.directionalShadowMap,D),pt.state.spotShadowMap.length>0&&_t.setValue(I,"spotShadowMap",pt.state.spotShadowMap,D),pt.state.pointShadowMap.length>0&&_t.setValue(I,"pointShadowMap",pt.state.pointShadowMap,D)),V.isSkinnedMesh){_t.setOptional(I,V,"bindMatrix"),_t.setOptional(I,V,"bindMatrixInverse");const rn=V.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),_t.setValue(I,"boneTexture",rn.boneTexture,D))}V.isBatchedMesh&&(_t.setOptional(I,V,"batchingTexture"),_t.setValue(I,"batchingTexture",V._matricesTexture,D),_t.setOptional(I,V,"batchingIdTexture"),_t.setValue(I,"batchingIdTexture",V._indirectTexture,D),_t.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&_t.setValue(I,"batchingColorTexture",V._colorsTexture,D));const yn=Q.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Ke.update(V,Q,Gn),(xn||Pe.receiveShadow!==V.receiveShadow)&&(Pe.receiveShadow=V.receiveShadow,_t.setValue(I,"receiveShadow",V.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(dn.envMap.value=Ee,dn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(dn.envMapIntensity.value=L.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=hx()),xn&&(_t.setValue(I,"toneMappingExposure",_.toneMappingExposure),Pe.needsLights&&Zf(dn,MA),pe&&H.fog===!0&&Ve.refreshFogUniforms(dn,pe),Ve.refreshMaterialUniforms(dn,H,X,Qe,Z.state.transmissionRenderTarget[M.id]),Ro.upload(I,dh(Pe),dn,D)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ro.upload(I,dh(Pe),dn,D),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&_t.setValue(I,"center",V.center),_t.setValue(I,"modelViewMatrix",V.modelViewMatrix),_t.setValue(I,"normalMatrix",V.normalMatrix),_t.setValue(I,"modelMatrix",V.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const rn=H.uniformsGroups;for(let fn=0,ia=rn.length;fn<ia;fn++){const es=rn[fn];ie.update(es,Gn),ie.bind(es,Gn)}}return Gn}function Zf(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function vf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(M,L,Q){const H=R.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),R.get(M.texture).__webglTexture=L,R.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){const Q=R.get(M);Q.__webglFramebuffer=L,Q.__useDefaultFramebuffer=L===void 0};const Mf=I.createFramebuffer();this.setRenderTarget=function(M,L=0,Q=0){C=M,w=L,N=Q;let H=null,V=!1,pe=!1;if(M){const Re=R.get(M);if(Re.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(I.FRAMEBUFFER,Re.__webglFramebuffer),F.copy(M.viewport),O.copy(M.scissor),W=M.scissorTest,re.viewport(F),re.scissor(O),re.setScissorTest(W),B=-1;return}else if(Re.__webglFramebuffer===void 0)D.setupRenderTarget(M);else if(Re.__hasExternalTextures)D.rebindTextures(M,R.get(M.texture).__webglTexture,R.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Le=M.depthTexture;if(Re.__boundDepthTexture!==Le){if(Le!==null&&R.has(Le)&&(M.width!==Le.image.width||M.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(M)}}const Ee=M.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(pe=!0);const Ce=R.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ce[L])?H=Ce[L][Q]:H=Ce[L],V=!0):M.samples>0&&D.useMultisampledRTT(M)===!1?H=R.get(M).__webglMultisampledFramebuffer:Array.isArray(Ce)?H=Ce[Q]:H=Ce,F.copy(M.viewport),O.copy(M.scissor),W=M.scissorTest}else F.copy(z).multiplyScalar(X).floor(),O.copy(K).multiplyScalar(X).floor(),W=te;if(Q!==0&&(H=Mf),re.bindFramebuffer(I.FRAMEBUFFER,H)&&re.drawBuffers(M,H),re.viewport(F),re.scissor(O),re.setScissorTest(W),V){const Re=R.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+L,Re.__webglTexture,Q)}else if(pe){const Re=L;for(let Ee=0;Ee<M.textures.length;Ee++){const Ce=R.get(M.textures[Ee]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ee,Ce.__webglTexture,Q,Re)}}else if(M!==null&&Q!==0){const Re=R.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Re.__webglTexture,Q)}B=-1},this.readRenderTargetPixels=function(M,L,Q,H,V,pe,_e,Re=0){if(!(M&&M.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=R.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){re.bindFramebuffer(I.FRAMEBUFFER,Ee);try{const Ce=M.textures[Re],Le=Ce.format,Ne=Ce.type;if(!Me.textureFormatReadable(Le)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Ne)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-H&&Q>=0&&Q<=M.height-V&&(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),I.readPixels(L,Q,H,V,le.convert(Le),le.convert(Ne),pe))}finally{const Ce=C!==null?R.get(C).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(M,L,Q,H,V,pe,_e,Re=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=R.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee)if(L>=0&&L<=M.width-H&&Q>=0&&Q<=M.height-V){re.bindFramebuffer(I.FRAMEBUFFER,Ee);const Ce=M.textures[Re],Le=Ce.format,Ne=Ce.type;if(!Me.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,$e),I.bufferData(I.PIXEL_PACK_BUFFER,pe.byteLength,I.STREAM_READ),M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),I.readPixels(L,Q,H,V,le.convert(Le),le.convert(Ne),0);const gt=C!==null?R.get(C).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,gt);const Tt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await dp(I,Tt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,$e),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pe),I.deleteBuffer($e),I.deleteSync(Tt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,Q=0){const H=Math.pow(2,-Q),V=Math.floor(M.image.width*H),pe=Math.floor(M.image.height*H),_e=L!==null?L.x:0,Re=L!==null?L.y:0;D.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,Q,0,0,_e,Re,V,pe),re.unbindTexture()};const Ef=I.createFramebuffer(),yf=I.createFramebuffer();this.copyTextureToTexture=function(M,L,Q=null,H=null,V=0,pe=null){pe===null&&(V!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=V,V=0):pe=0);let _e,Re,Ee,Ce,Le,Ne,$e,gt,Tt;const Ct=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(Q!==null)_e=Q.max.x-Q.min.x,Re=Q.max.y-Q.min.y,Ee=Q.isBox3?Q.max.z-Q.min.z:1,Ce=Q.min.x,Le=Q.min.y,Ne=Q.isBox3?Q.min.z:0;else{const yn=Math.pow(2,-V);_e=Math.floor(Ct.width*yn),Re=Math.floor(Ct.height*yn),M.isDataArrayTexture?Ee=Ct.depth:M.isData3DTexture?Ee=Math.floor(Ct.depth*yn):Ee=1,Ce=0,Le=0,Ne=0}H!==null?($e=H.x,gt=H.y,Tt=H.z):($e=0,gt=0,Tt=0);const kt=le.convert(L.format),Pe=le.convert(L.type);let pt;L.isData3DTexture?(D.setTexture3D(L,0),pt=I.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(D.setTexture2DArray(L,0),pt=I.TEXTURE_2D_ARRAY):(D.setTexture2D(L,0),pt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,L.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,L.unpackAlignment);const lt=I.getParameter(I.UNPACK_ROW_LENGTH),Gn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Gs=I.getParameter(I.UNPACK_SKIP_PIXELS),xn=I.getParameter(I.UNPACK_SKIP_ROWS),MA=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ct.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ct.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ce),I.pixelStorei(I.UNPACK_SKIP_ROWS,Le),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ne);const _t=M.isDataArrayTexture||M.isData3DTexture,dn=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){const yn=R.get(M),rn=R.get(L),fn=R.get(yn.__renderTarget),ia=R.get(rn.__renderTarget);re.bindFramebuffer(I.READ_FRAMEBUFFER,fn.__webglFramebuffer),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,ia.__webglFramebuffer);for(let es=0;es<Ee;es++)_t&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(M).__webglTexture,V,Ne+es),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(L).__webglTexture,pe,Tt+es)),I.blitFramebuffer(Ce,Le,_e,Re,$e,gt,_e,Re,I.DEPTH_BUFFER_BIT,I.NEAREST);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||R.has(M)){const yn=R.get(M),rn=R.get(L);re.bindFramebuffer(I.READ_FRAMEBUFFER,Ef),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,yf);for(let fn=0;fn<Ee;fn++)_t?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yn.__webglTexture,V,Ne+fn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,yn.__webglTexture,V),dn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rn.__webglTexture,pe,Tt+fn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rn.__webglTexture,pe),V!==0?I.blitFramebuffer(Ce,Le,_e,Re,$e,gt,_e,Re,I.COLOR_BUFFER_BIT,I.NEAREST):dn?I.copyTexSubImage3D(pt,pe,$e,gt,Tt+fn,Ce,Le,_e,Re):I.copyTexSubImage2D(pt,pe,$e,gt,Ce,Le,_e,Re);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else dn?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(pt,pe,$e,gt,Tt,_e,Re,Ee,kt,Pe,Ct.data):L.isCompressedArrayTexture?I.compressedTexSubImage3D(pt,pe,$e,gt,Tt,_e,Re,Ee,kt,Ct.data):I.texSubImage3D(pt,pe,$e,gt,Tt,_e,Re,Ee,kt,Pe,Ct):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,pe,$e,gt,_e,Re,kt,Pe,Ct.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,pe,$e,gt,Ct.width,Ct.height,kt,Ct.data):I.texSubImage2D(I.TEXTURE_2D,pe,$e,gt,_e,Re,kt,Pe,Ct);I.pixelStorei(I.UNPACK_ROW_LENGTH,lt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Gn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gs),I.pixelStorei(I.UNPACK_SKIP_ROWS,xn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,MA),pe===0&&L.generateMipmaps&&I.generateMipmap(pt),re.unbindTexture()},this.initRenderTarget=function(M){R.get(M).__webglFramebuffer===void 0&&D.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?D.setTextureCube(M,0):M.isData3DTexture?D.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?D.setTexture2DArray(M,0):D.setTexture2D(M,0),re.unbindTexture()},this.resetState=function(){w=0,N=0,C=null,re.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const dx=["ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIFkZGRkZGRkZGRtZmRkWFhkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHp8e2RkZGRkZGRkeXd3dXJtZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIOCgX98d3NkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIF/enh2cG1lUmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRndmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjWRkjHdqVmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR7f2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHBlZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkgmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcmdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR5ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHhzb3BzhIWAcGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSHgnl9fYpkZHd6dmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkioKHi2RkZGRkZIFuZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRka2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIV7iYNkZGRkZGSGaWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR2en1kZGRkZGRkinZmZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR+gXxkZGRkZGRkZGSHcmZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSKdoGEgGRkZGRkZGRkiXZsQmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRvZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSNZHZzdWRkZGRkZGRkZIx5cWlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjWSNc2RkZGRkZGRkZGSHfIB1b2xlZFdRZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRki3JzZGRkZGRkZGRkg4eFenh2dIGChmtTZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGd9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0ZGRkZGRkZGR5cnJkZGRkZGRkZIaEZGRkZGRkZI5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSOgWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcXlxemRkZGRkZItkZGRkZGRkZGRkZGRkY2RkZGRkZGRkZGRkZGRkZGRkZGRkimRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSCcGRkZGSKgHBwcHd1gGRkZGRkZGRkZGRkZGRkZGRkZIZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjG2IioSBa21vbnBzd3ZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRsa2pqaWlqa21vcnh2imRkZGRkZGRkZGRkZGRkZGRkjXZkZGRkZGRkZGRkZGRkZGRkZGRJZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRka2ppaGhoaWprbnF1e3yHZGRkZGRkZGRkZGRkZGRkZGR/cGRkZGRkZGRkZGRkZGRkZGRkWWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkhWpqaWhoZ2hpamxwc3d/ZGRkZGRkZGRkZGRkZGRkZGRkg3pkZGRkZGRkZGRkZGRkZGRkRmJ+ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkiGRkZGRkim1ramloZ2doaGprbnJ1d2RkZGRkZGRkZGRkZGRkZGRkZIKAdmRkZGRkZGRkZGRkZGRkZFdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZH94dGSJiYaFa2ppaGdnZ2hpa21wc3VkZGRkZGRkZGRkZGRkZGRkZGSCgYB3a2RkZGRkZGRkZGRkZGRidWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR6dXKKZI2KZHtraWhnZ2doaWpsb3J0ZGRkZGRkZGRkZGRkZGRkZGRkgoKCjol7OWRkZGRkZGRkZGRLbmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkeXWJZGRkZGRkbWpoZ2dnaGlqbG9xdGRkZGRkZGRkZGRkZGRkZGRkZIKFjWRkZH81ZGRkZGRkZGRkXHNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZINqaGhnZ2hpa2xvcXNkZGRkZGRkZGRkZGRkZGRkZIGCh2RkZGSLgmRkZGRkZGRkZGlzZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJa2hoZ2doamttcXJ0d2RkZGRkZGRkZGRkZGRkZGSBg2RkZGRkZI2CZGRkZGRkZGRtc39kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHFoaGhoamttb3NzdXZkZGRkZGRkZGRkZGRkZGSBgmRkZGRkZGRkjWRkZGRkZGRka3J6ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHdpZ2hpamtsbm9ubW90dmRkZGRkZGRkZGRkZGSBZGRkZGRkZGRkZGSJZGRkZGRkZFhve4hkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJZGRkZGRkZGRkZGRkg4d+aGdoampra29xcXN0dXd4ZGRkZGRkZGRkZGSCZGRkZGRkZGRkZGRkZGRkhV5kZGRkbXqEjmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkenqAh2RkZGRkZGRkZGRkZG5vaGZmaGhnbW9wcnR0dXZ3eHl7ZGRkZGRkZIB+ZGRkZGRkZGRkZGRkZGRkZGRkY2RkZGRrfWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHx7e3p6eohkZGRkZGRkZGRkbm1raGZmZ2VibG5vcHJ0dHZ3eHl6e3x8ZH5+f3+AgWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYWRkZGRkZGRkZGRkZGRkhWRkZGRkZGRkZGR/fX19e3t6enpvhYJkZGRkZGRubWtrb2hmZmVqbGxucHFydHV3eHl6e3t8fX1+fn+AgYFkZGRkZGRkZGRkZGRkZGRkZGRkZGRkU2RkZGRkZGRkZGRkZGRkgX9kZGRkZGRkgoF/fX59fX17e3t6a2tvcHBkZGRra2tpaWhnY2Zpa2xtb3BxcnR2d3h5e3t8fH19fn9/gIFkZGRkZGRkZGRkZGRkZGRkZGRkZIFkZFV2ZGRkZGRkZGRkZGRkZGR8ZGRkZGR4goKAgH9+fX19e3t7e2tqamtsbW1sa2ppaGZkYF1oamtsbm9wcnN1dnZ5ent7fHx9fX5/gICAZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRQc2RkZGRkZGRkZGRkZGRkiYZkZHh6enyBgH9/fH18fHt7enpqcW9uZGdoaGhmZGJmaGhoZ2prbG5vcHJ0dXZ1eHp8fXx7enZ+f3+AgYFkZGRkZGRkZGRkZGRkZGRkZGRkimRkZGWJZGRkZGRkZGRkZGRkZGR4d3V6e3t5gYB/fn59fXx8e3t2c3FwbmxtampoZmdnZmhoaGhqa2xub3Fyc3Z5e3t8fX5/f2Rkf35/gIGAZGRkZGRkZGRkZGRkZGRkZGRkZGlkZGRYgWRkZGRkZGRkZGRkZGSNdnR4eXp6eniAf39+fX19fXx6dXRycG9ta2ppaGdnaGZnZ2hoaWtsbm9wc3Z4eXp7fH1kZGRkZGRkZGR/gGRkZGRkZGRkZGRkZGSCi2Rkc2xoZGRkWHF7ZGRkZGRkZGRkZGRkh3J3eHh4eXl5dn6Af319fX12d3VzcnBvbGtqaWdpaGhnZ2dnaGlrbG1vcnN1d3l6fH1kZGRkZGRkZGRkZICAZGRkZGRkZGRkZGSJg316dG9raWRkZGtyeoBkZGRkZGRkZGRkhXJ2dXd3eHh4eHh3b3x9fHl4d3d1c3FwbWxramlmaWdnaGdnaGhpY2dtb3FydHZ4en1kZGRkZGRkZGRkZGRkgIBkZGRkZGRkZGRkg357dnBqaWZkZGSCiXhkZHd1dmRkZGR1dHN1dXV0d3d3d3d3dXt6e3t6e3l2c3Jxb21sa2ppZmhnZ2hmZ2hoaGpqbG5vcXN2eHpkZGRkZGRkZGRkZGRkZGR/gIBkZGRkZGSJhH57d3FuamZkZGRaZGRkZGRkZIpkZGRzeXR0dXV0dHR1dnd1d3h6eXl4d3l2dnRyb2lsbGtqaGZoaGhoYGVmaGlpamxtbnBzdnt8ZGRkZGRkZGRkZGRkZGRkf39/gICAgIGDhYOEeXNtbGhkZGRkZGRkZGRkZGRkZGRkgnNwdHR0dHN1dXJzd3d1dXV1dHNzcnJ0cW9ubWxqaGdmZWZnZ2dnZ2dnaGprbW5wcnV5ZGRkZGRkZGRkZGRkZGRkZGR9fX5+f3+Af4KCgXNsaFdkZGRkSYNkZGRkZGRkZGRkZIpxcHNzc3Nzc3RydXV0c3JycnFxcG9vb25ubWxra2pqaWhoZ2ZmZmZnZ2hpa2xucHJ1eGRkZGRkZGRkZGRkZGRkZGRkfX19fn5+f31/fnlzcGRkZGRkZGRkZGRkZGRki2RkZGSJb21wcnJycnJxc3RycXBwcHBvb25tbW1sa2tqaWloaGZmZWVlZWZmZ2doaWpsbW9xdXZkZGRkZGRkZGRkZGRkZGRkZHx8fH19fX12fYaAdHI5ZGRkZGSIZGRkZGRkgXuOZGSMc29ycnBvcXJycXJwcG9ubm5ubWxsa2tqaWloaGdnZmZlZWRlZWVlZmdnaGlqa21ucHJ0eGRkZGRkZGRkZGRkZGRkZH56ent7fHx9fHuDdnJxQWRkZGRkZE2JimRkZGRkdoSDdnBxcXBwcHBvanFvbm1tbGxsbGtqamlpaWhnZ2dmZmZlZGRkZGRlZWVmZ2hpamtsbW9xcntkZGRkZGRkZGRkZGRkZGR+enp6e3t7fHx5eHNwbTVkZGRkZGRkgYRkZGRkeG93dHFucHBvbm5ub2xvbGxra2pqamlpaWhoaGdnZmZlZWVlZGRkZGRkZGRlZmdnaGlrbG1ub3ByZGRkZGRkZGRkZGRkZGRkenh4eXl6enp7eHh0bmFkZGRkZGRkZGR4ZGRke3Jqd3Z2bHBvbm1tbGxsa2ppaWloaGhoaGdnZmZmZmVlZGRkZGRjY2NkZGRkZWVmZ2hpamtsbW5vcHBkZGRkZGRkZGRkZGRkdXh2dnd4eHl5eXeHhHlRZGRkZGRkZGRkTV10Y2JkZ25sc2tvbm5sbGtrampnaGdnZ2dnZmZmZmVlZWRkZGRjY2NjY2NjY2RkZGVlZmdnaGlqa2xsbW5ubmRkZGRkZGRkZGRkcnR2c3V2d3d3eHZ/iIV4ZGRkZGRkZGRkZGRcYmJiZGhpam1qbGxqamlpYGhqZWVlZWVlZWVlZGRkZGNjY2NjY2NjY2NjY2NjY2RkZWVmZ2doaWpqa2tsbGxsbGRkZGRkZGRkb3Fzc3J0dHZ2dndweoB/aj1kZGRkZGRkZGRkZFxifYFra2tsaWxramppaGNmaWRjY2NjY2NjY2NjY2JiYmJiYmJiYmJiYmJjY2NjY2RkZWZmZ2doaWlqampqampqa2tra2xsbW5vcXByc3R1dXNtcXFxbWhWZGRkZGRkZGRkZGRWgGRkh2R/bGlramppaGdlZGNiYWFiYmJiYmJiYmJhYWJiYmFhYWFhYWFhYmJiY2NjZGRlZWZmZmdnaGhoaWlpaWlpaWpqa2xtb3BwcXJzdHV1dHNycGtnTmRkZGRkZGRkZGRkVIZkZGRkhmxpamlpaGdnZmJiYWBgYGBgYWFhYWFhYWFhYWFhYWBgYGBgYGFhYWJiYmNjZGRkZWVlZmZnZ2dnZ2dnaGhpaWprbG1tcHBxcnN0dHFycm9pZ1hkZGRkZGRkZGRkZGSHZGRkZIiBa2lpaGhnZmZgYWBfX19fX19fX2BgYGBgYGBgYF9fX19fX19gYGBhYWFiYmJjY2NkZGRlZWVlZWZmZmZnZ2hoamxtam9vcHFyc3NxcnFuaGZTZGRkZGRkZGRkZFJnZGRkZGSJgWtnaGdmZmRiXWFfXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl9fX2BgYGFhYWJiYmNjY2RkZGRkZGVlZWZmZ2lra21tb29wcXJwc39/eGdlN2RkZGRkZGRkZGRkb3eIZGRkZHtpZ2RmZWRkY2JeXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXl5eX19fYGBgYWFhYmJiYmNjY2NjZGRlZWdoaGxsbW5ub3Bxc4ZkZH9yX2RkZGRkZGRkZGRkZF99g2RkZGR6ZmdnZmVkY2JiXVxcXFtbXFxcXFxcXFxcXFxcXFxcXFxbW1xcXFxdXV1dXl5fX19gYGBhYWFhYWJiYmNjZGRmZ2hrbGxtbm9ia4VkZGRkgmhkZGRkZGRkZGRkZGRkZF6BgoR+ZGVmZmVkY2JiYlthW1tbW1tbW1tbW1tbW1tbW1tbW1paWlpaWlpbW1tcXFxdXV1eXl5fX19gYGBgYWFhYmNkZmRoaWprbG1uZ4OLjmRkZIiFZGRkZGRkZGRkZGRkZGRkYWx8dWllbGRkY2JiYWFeXFtbWlpcW1paWlpaWVlZWVlZWVlZWVlZWVlZWVpaWlpaW1tcXFxdXV5eXl5fX19gYGFiY2JfZ2hpamtsbGeEi2RkZGSIbmRkZGRkZGRkZGRkZGRkVHaGjY2FcnBkZGNiYWBfX1lbW1xbW1tbWltZWFhYWFhYWFhXV1dXV1dXV1hYWFhYWVlaWltbW1xcXF1dXV5eX2RkYmFlZmZnaGlqamVqhGRkZGRkf3JkZGRkZGRkZGRkZGRkZHOJZGRkZIVzbGJiYF9gYF9dWmBcXW9xcFtZWFdXVlZWVlZWVlZVVVVVVlZWVlZWV1dYWFlZWVpaWltbW1xcXV1fYWBhZGVnZ2VoaWhnaoRkZGRkZH1eZGRkZGRkZGRkZGRkZGR5ZGRkZGSOcXFhYWFgX19eXVhcbHJzh4ZzcmpYVlVVVFRUVFRUVFRUVFRVVVVVVVVWVldXWFhYWFlZWlpaW1xdXl5eYmNkZWZnYGBjZHd5hYZkZIByZGRkZGRkZGRkZGRkZGRkeGRkZGRkZHRvZGBhX15dXVxbV219f4Vkjnd0V1VUVFNTU1NTU1JSUlNTU1NTVFZWVFVVVlZWV1dXWFlZWlpdYV1aYWFiY2RlZmZhY2JxaGd8aX9sY2RkZGRkZGRkZGRkZGRkZHdkZGRkZIdsbGRfYF9eXVxbWFRrfn9kZIiHd3BTUlJRUVFRUVFRUVFRUlNZX1pVU1NTVFRVVVZcVldXWFlaW1xZW2FgYWFjZGRfYWFgYGJmcm97dGVkZGRkZGRkZGRkZGRkZGRkgWRkZIh0dHZiX11eXVxbWVlYWH1+h4hkhHhqUlNVWFBPT09PT09PUFBdZ2pnWVJSUlNTVFRVVVVVVldYWVlZXl5dX2BhYmNeYmFweHlzY3Bydm9UZGRkZGRkZGRkZGRkZGRkZGSFZIt3Znl/dW5dXFxaW1lYV1dmeYJkZIV4amRfUVdOTU1NTU1OTk9RYmloaF1TU1NSU1JTU1RUVFRWWFhWXF1dXl5fYGFfXl9yfoSKh3ZcYWZaZGRkZGRkZGRkZGRkZGRkZGRkT3BtjohkjHVzXVtWW1pZWFdWVnSEg4B8cmlta19PTUxMTExMTE1OW1tmZmNVbF9cU1JRUVFSUlNUVVdUWVtcXV1dXVxaXV1dfIaJZGSFcUxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkbmSKi4mDgm5aWVpZWFdWVlVSUmVTVV9oa2tiTUxKSkpKSkpLTFZVWVJodHRnZGFYUlBRUVFTU1RXWllaW1xcXF1dXV5dX32LZGRkZHpIZGRkZGRkZGRkZGRkZGRkZGRkZGRkRHZ3fIqOgId/WVhWWFdWVlVTU1JQTlZgYGdkV1hNSUhISUlJSUpKS0xaaGhzeGZjYVxXUFBRUlJWWFlaWVtcXFxcXGF+f4J/iGRkZIdwZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRVfX6AfouKfVtXVFNXVlVUU1JQT1BOT2BlYV5UUVFHR0dHR0hISUlKZ2tzc3dwZF1bUVFRUFBVVldYWVlZW1tcWXR6f45kjH2HZGR5ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHyCgXyDgVFZWVJTUVJTUlJRUE9PTkRMT1pcUktIRkZGRkZGR09ISktfa36CdWRQUU5NUlNQVFVWV1hYWFlZVml+ZIiKZI6Je39sPWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYmNYa2pTVFNSUlFPU1JRUVBPTkxMTEhNTElIRkVFRUVFRUZGRkhJWFt3bGFOSEtQUVJTU1NUVVZWV1hOU1dugGSLZGSDgExENWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRTUmJRVGpaaGZRT05SUVFQT0tNTEtKR0hLSEVFRUVERUZFRUVHSUpKSUlMTkxOT1BRUlJRVFRVVVZUUlJUbXNkiGRkhH5JZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEBMUFlteXhpY09OTFBQUExMTExLSklJQ0VFRURFRUVGR0dMRkZGREtNTU1NTk5PUVJSUlNUVVVQUFFRVVOAZGSKjIJoWWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkR01qbnx1a2dOUE1NS0pNTExLS0pJSDxGR0hHREFCQkFDR0lKSkhLTExNTU1OT1BRUVJRUlBQUlBQVVFRZHJ2b253YENkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZERMZ4R2doNnW1dLUEtKTExLSkpKR0RISEhISEhIRzxHSEhJSkpKSkxMTE1OTk9QUVFSTE5QU1pRX1BQUFBPbGZjYkxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSGFzd4d1a1NUUUtLSUpMS0lJSElGSUlISEdHR0dHRkdISElJSUlLS0xMTUtOT09PS0xMTU9kYm1tU1JPTUtGSGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRWXHR9cGJna2phTE5HR0pJR0hIR0dISEdHR0dHR0RHR0hJSUlISktLTExNR0lKSkxVV05MYndqYVZSTktkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZExjZWJqdXVyb15WUUVDQkhHR0dGR0dHR0dHR0dISEdISElJSUhLS0xLSEpUU1JjbGtlVE5namBPSElkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRIUFxPbXx3c3JnUVJIREBIR0dGRkVGRkZHR0dHSEhFSEhISUlCRUZGR0lKS05jcG9ycmdMT00+ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkPGh9d3V0ZURDQ0VARkdHRkZGR0dHR0VHR0dIQ0hISEVERUxPTkdIV1xaaXZzdHVxV1NAZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRdend1bltDQkJDRUdHRkZER0dGR0dGR0dHR0dBQUJDQUFDSk9PWWpyamh4eHd3d1tQOGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkUGNxaGNhZV5CQkVGRkVFRUZGRkZGRUdHR0dGQkJBQEA/QEJEQV5wbHd0dnl5e2tDN2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEdVWFR0bWJbQkFDRkZFRUVFRUVFRUVGRkZFPkFBQEA/QlNfYl1ccmtra2dsZlxCZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ6VFdSbWdhVFRCQEZGRkVFREVFRkRGRkZFRT5CTU9QQFRiamhoYktreWtrZWNZRWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZE5baGdkYFpeU0BGRkZGRkVFRUZFRkZGRUU/Q1NhcFdZZ21oaWlaWlltX1teUztkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ5Q0NHX1NnZmNLQEdFRUVFRUVGRUVGRkU+QVVfbmNZXGxwaWlrXEg9QUNCSUNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ1UVRNPkA/RERERUVFRUVFRkY+QUtZXWpiXFpoc25rbVdIZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDc9PUVIPz5ERUVGRkZFREI7Q01dV11wZV9eV2ZwbmpUNmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkNz1FSD0+PT5BRUVFRD88OklWXlNMZWRZS0lYZ2pYZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkPD1APD0+Pz8+PT06Ojg4SltQPzxPUEtFST5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ8Pz8/PkdMTD07PkA/NDU1Qzg3ZGQ9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDU7Pz9NV1U/OTVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ4S1VTPzZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRJSmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZA==","ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkUWV1aWNTZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRbZHd8h4R5dWBkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRLX2VueYN8ind9eE9VXGJmZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRCSEpKTl9ma4J/d4d0X2FVWGtvd3ZvY19kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSEpLS0tLSkthYWtvd3tudFxaWWFudnt8d3NpXkxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRMTEtLSkhISEZDREdJTWd9b2RuYE9RUWZ2eW1uYV1RQ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZElNTEpHRERGX2BfXUlKSkpLYXl4g3p3T09PT09kYF9YTkhZZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVVdTUktNTEdFU2BhYWFhYWBfYWFNb4mKhn9keE9PT09PT09RUUtfamZVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYHRuamVPSkZJX2BhYWFhYWFhYGFhYWV8iYWBeXhPT09PT09PT0lZZ3CEdFdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDdSaHKBhX1oRkhOX19hYmJiYWFiYWFiYmN5f32Fi39rT09PT09PT09TYG9vh3VtTGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkXWZnZl5vgmxyZU5PXmBhYWJiYmFhYWNjYmNkc31/fn15T09PT09PT09PWGR+fXJ9hlNRQmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRze3pxdGpibmlscWBPX2BhYWFiYmJjY2RkZGRkZWVmfXlQT09PT09PT09PT1Bmbol9eXFYWE9kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR/imRkgnlmUlJcWnBMTmFhYWJiYmNjY2NkZGRkZWVlZWRWUFBPT09PT05OT09NZGRkZGRwVlZYV1NMVWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSGZGRkZI17T09QYllPTV9hYWJlYmNiY2NkZGRlZWZmZWZnUE9QT09PT09OT01OUFFabWNpWE9PUGJud3pzZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR6ZGRkZGSKT05OUWd7dE5pZ2FlZWVjZWVlZWVlZWVmZmZmZ1FPT09PT09PT09PUFBPUE9QT0xKT09ldGaHiYFyZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEVzgWRkZGRPT09OT1V9enpRaWlpZWVlZWZmZmZmZmdnZ2dnZmZVT09PT09PT09PT09PT09PT05JS09QZHWDiHNkiHhbZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRvdYdkZGRkT09PTlBxeIV2bGppaWVlZmZmZmZmZ2hoaGdnZ2hWU09OSEZGRkZGRkdKTE5OTk5OT09KT1RjgmRkZI2DbVpkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRgZ3h/ZGRkZE9PT09Ucn56eHpqamllZWdmZmZmZmdnaGhoaGloUE5GRENCQkJCQkNDREVGR0hNTk5LT09PUE+LZI1kg3VhZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVm57jWRkcWRkZGRkZE9PUWx8cHp2amlpaWlpZ2dnaGhpaWhpaWlpaklDQT8+Ozs6Ojo7Oz5BQkNFRkhMTk9PT09PT4qLf35sZmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZG97ZIxkZGRkZGRkZGRPhmSKbm5gUlJpaWlpaGdnZ2lpamppamppampAPDg3NjY3Nzc1NmQ2Nzc8P0RERklNT09PT09senpvZWdsZmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGN1hmR9ZGRkZGRkZGRkZGRkZGSOXFJQamppaGhoaGhpaWpqampqa2pqNzc5NzY4Nzc3ODg1NTY1Nzs+PkNGSEpNT09PUFJbZnSJi3uCW2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRniIuBf2RkZGRkZGRkZGRkeHRkZE9PT1BoaGhoaWlpaWlqampqbGxtNjc2NTU3Nzk5ODg4NzU2NjY3PDk8PkVGSEpNT09PUGt+hmSNZGtkZGRkZGRkZGRkZGRkZGRkZGRkZGRjZ2h4dm5kZGRkZGRkZGRkZGRkiolPT05PUWdoaWlqampqampqa2xtbTg5NTU1ZDc6Ojk4ODk3Nzc2ODk2ODg3QEVHSEpNT1lojWRkZIZ/ZGRkZGRkZGRkZGRkZGRkZGRkZGRLZmZmXlBkZGRkZGRkZGRkZH5keIiNT09PT09RaGhpampra2ppamtsbTc3NjRkZDQ1Njc5OTo5ODc3Njk6ODg4Njc5REZISk1RZnyAh2RkZIpkZGRkZGRkZGRkZGRkZGRkZGRncWpdV1FsZWR3e2RkZGRkZH5+endQT09PT09PTkdHamtra2tra2tqa2s3NjVkZGRkZGRkNDc4ODg3ODk6PDc3NjY1NThER0hPbWxsjoyAhYOBjmRkZGRkZGRkZGRkZGRkZGRxeYF4aU9pbm9rf3VkZGRkZGSAgX5QVk9PT09OREE9ODhqa2tra2tra2tsNTU1ZGRkZGRkZGQ1Njg5OTg3OTdkZGQ2NTRkNkNrbmxtbVB5fG+JhGRkZGRkZGRkZGRkZGRkZGReZGRkgmdOZWtxc356ZGRkZGR+f4B9T09PT09GQDw5ZGQ0PGtqampra2xsbDU2NWRkZGRkZGQ1NjY6QTs4Njg3NTVkZGRkZGQ2bW1tbW1uT3OIZGR9cmRkZGRkZGRkZGRkZGRkZGRkZGRshGRkc3B2fHVkZGR4e3t8T09PT09FPzo4NTU2NzY4amtra2xsbW01NjQ0NGQ0ZGQ0NzY3Nzk2NjY3NjRkZGRkZGRkZEdtbW1tbm9QZGRkZIVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHN9almOeHRwT09PT09CPzw5OTc4ODc3OWpra2xsbG1qNzZkNTU0ZGRkZDY2NjU3NGQ1NjVkNGRkZGRkZGRMTmxtbW9whoGOiYiGV2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkaE9YYmxbUE9PT09CPzw4Ojk5ODY4OTpqa2tsbG1tOTY1ZGQ2NWRkZDU2Oz83NmRkZGRkZGRkZGRkZGQ8TE1ObW1ub25+ZIyNbGtdZGRkZGRkZGRkZIpkZGRkZGRkZGRkZGRkZGRba3V7Y1FPT09EPjk2Njs5ODg1OTw8amtsbG1tbTo3NjU0Njc2NDQ2RkpKSDY0ZGRkZGRkNDRkZDVDVWZVVk5ub29tbnZ5ZmdxaVpkZGRkZGRkZGR/hYdkZGRkZGRkZGRkZGRkZG+Ed2thT09NQDo2Njg7OTU2Njk9PWlra2ttbW06Nzc1NDU2NTU1NkRKSkpEQWRkZGRkZGRkZGRAVmJwfmRca29vbW5uZlVccW9jZGRkZGRkZHWEg29kZGRkZGRkZGRkZGRkZGRwe4J3Uk9PQz45NzY5PDo3Njc4Ojtra2xsbG1sOzY2NTVkZDU0ZDQ/SUpGRkJkZGRkZGRkZGRMWF1ugXdza01tbm5ub01UZGBtZWRkZGRkZIZkZGRkZGRkZGRkZGRkZGRkZGRke3V/Z2NPTD48PDo5Oz07NWQ0NTY8a2tsbGxtbD03NTY2ZGRkZGRkOz9BQkVAZGRkZGRkZDdOVV1gfnR4dHVyZW5ubm9vc3ZnZWBFZGRkZH5kZGRkZGRkZGRkZGRkZGRkZGRkZF9mcnZQT0E7Ojs5Nzg7OTk3NTU3PmtrbGxsbGxRNjU1NWRkZGRkZGQ4PT8/NmRkZGQ1ZDlRXlpSWWZ8c2p3b21Tb29wcXBscl5aTWRkZGSJZGRkZGRkZGRkZGRkZGRkZGRkZE9RZFleT049PTw5ODc2Nzg5NjY4OT9ra2trbGxsVjU2NGQ1ZGRkZGRkZDU2NjRkZGRkNz9cWFxVXF1cXl1eb3xuZG9wcHBuanJhWGRkZGRkiGRkZGRkZGRkZGRkZGRkZGRkZGROTkxOT09CPj03NjY2NjU1NWRkOTo9ampra2tra1w2NzVkNGRkZGRkZGRkNTRkZGRkOlheZWFOXVxdXF1dXl5oYXJwcG9ubl1lZFZkZGRkZINkZGRkZGRkZGRkZGRkZGRkZGRkT05OT09PQj07NzY4OTc0NmQ0Njg4Pmpra2tsbGtqNzc2NTVkZGRkZGRkZGRkZGQ2OllYW2NeXl5cV1dXV1deXV1wZ29vbW1mZ29lTWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkT09PT09PTT89PDo7PTo2NzY2Njg6Oz5ra2trbGxsazk0NDQ1NGRkZGRkZGRkZDU6OE9eVF9aXV1XV1dXV1dXV1tdZWtgbm1tbXpsdV1kZGR3ZGRkZH9kZGRkZGRkZGRkZGRkZE9PTk9PT0I8PDw8PD04NDU1OTk5Ozs8a2tra2xsbGtRZGRkZDRkZGRkZGRkZGRkOztOR1dVXV5XV1dXV1dXV1dXXF1dUW1tbm5tbm5dZGRkgWRkZGR+iGRkZGRkZGRkZGRkZE9PT09PT08/OTw9Pj04NmQ2ODg2Nzo6PWpqamtsa2traGRkZGRkZGRkZGQ1NWRkZDlNU09PXV1ZV1dXWFhYWFhXV1ddXVFtbW1udH97YEVkZH5kZGRkjWRkZGRkZGRkZGRkZGRPT09PT09LPDc5Oj09NjRkODc3NTc9Ojxpampra2tqampQZGRkZGRkZGRkZGRkZGQ5UFRYZF5eV1dXWFhYWFhYV1dXVl1ebW1sa19yYVZLO2SHZGRkZGRkZGRkZGRkZGRkZGRkWVVPT09OQj83OTk7Pzo2NTg2Njg5OTY7ampra2trampqaTxkZGRkZGRkZGRkZGRkO0Z6ZF1eV1dXWFhYWFhYWFhXV1deX2hramloWl1bTGRkhGRkZGRkZGRkZGRkZGRkZGRkcmpjT09PRUJAOTk5Oj04ZDU4ODk7Ozc4PGhra2tra2ppaWhXNWRkZGRkZGRkZGRkZDtMUU1eXVdXWFhYWFhYWFhYWFdXXl9baGdnZ1NgY1ZkZIBkZGRkZGRkZGRkZGRkZGRkeHlxZlBPREFAPzY2OTk8OTQ3ODo6Ozw5OTtVa2tra2tqampoaGM2ZGRkZGRkZGRkZGRUXVlNX15XV1hYWFhYWVlYWFhXV1dfVWdnZ2dFZm5oZGR5i4uKb2RkZGRkZGRkfnV6bHFyeWZKQEFCPjs2NTk5Ozc2ODk5PD88PDw7VGpqampqampqaWhnUDlkZGRkZGRkZGREXmNhW19XV1dYWFhYWVlZWVhYWFdXX15mZmZmRnN5dGdkaYWFi4VzZGRkZGRkZGRkdnNwfWddOTc8Pjw4NTU3ODk1NTg2OEBAPD0+PFNfa2tqamppamhpZ2ZiTDVkZGRkZGRkRFpiYGBgV1dYWFhYWVlZWVlYWFhXV19eZWVlZEaCjH5sZG5kZGRkZGRkZGRkZGRkZGxwbGRTO2Q0Nz07ODY2Njg3Nzg4ODg8QDw9PDY4VWxrampqaWlpaGdmZmVLN2RkZGRkZDZMWFlgYFdYWFhYWVlZWVlZWFhYWFtgXmRjY2NGjoqDbGR6ZGRkZGRkZGRkZGRkZHB6eXVuY0dkZDY5Ojk3OTo5OTk5OTg5QD48Ozs3O1RVampqamlpaGdmZmZlZF01ZGRkQEJNREpHYGBYWFhYWFlZWVlZWVhYWFhfX19iY2NfdIyOgGtkZGRkZGRkZGRkZGSEdGJ1fnxbamI+ZGQ1OTo6ODg5ODo5OTg5OkE/PDo9Ojw9VWhqamppaGhnZmZlZWRjYkBkZEFLVVBSTV1gWFhYWFlZWVlZWVhYWFhYX19fYWFiW32OjIZ3ZIxkZGRkZGSNZGRkXmxyent4b2lVNTU1NTY2OTk5ODk5OTg4OTg9Q0M8Pzk2N1ZUamppaWdoZmZlZGRkY2JhR2RATVJkVUxOYF9ZWVlZWVlZWVlYWFhYWF9fX2BgYVGNZI5kemRkZGRkZGSHiWRkZHR4dHZzZGFVODU1ODc2Njc5OTk4OTk5OTo/SE5OS0VBOTo7VlNpaGhoZ2ZlZGJjY2JhYWBHSFdPXmRhUGBgWVlZWVlZWVlZWFhYV15eSF9fYF9+ZGSMhnlkaWRkZGRkY3KBZGSMiX1sZGQ5ODY1NTU5NTY3ODc2ODg4OTo5PElPT09JRDw5NzpWVGdoaGdmZGNiYmJhYWBgX0ZOV2NpZVJgYGBZWVlYWVlZWFhYV19fX11eX19QcImFZIuHZGSEZGRkZHtjZGRkZGR3TmRkNTU1NWQ2Ozg2OzY1Nzk4Njk7Ojw/TFBPSkg4Nzg6O1dVVGhmZWNjYmJiYGBgYGBfR1tgZV9JT2BgXlhYWVlZWVhYV15eX1tdXV5fUWh8foCKZGRkZGRkZGRkZGRkZGRkZktkZDU4Njc4OTk4NTg3Nzc4ODc6Ozo8S0tOTkhAOTk6ODc6PlZTZWViY2NjYmFgYGBfXl5cXlNMcXJkYWFgWVhZWVlZWF5eXk9cXV1eTE5iZm9wXmRkZGRkZGRkZGRkZGRkZENkZGQ2ODc2OTg3Nzc3Nzc2Nzg6ODw8P0tMSERDPTc3ODc2Nzg6VFJOYmNjY2JhYGBgYWJiX2JlcXN/b2NgYWFeWVlZXV5eXltbXFxdXD5UcHJ8d2pkZGRkZGRkZGRkZGRkZGRkZGQ2Nzk6ODk3NjY0NTc2NTY4Nzc9PEFDRj9EOTc3Njc3Nzc3ODg6UU1iYmNiX19gYGFhYWBfZ3OAeXxyYWFhYGBfX19eXltcXFxcXTY6bX6EhH1xZGRqZGRkZGRkZGRkZGRkZGRkZDc5Ojw7Ojc2ZGQ2NzU1ODg5Ojk6OTk3NzY2NzY3Nzc3Nzc3NzhKTWFhYGBfX2FhYWFhXF5ygIl9bWJSWWBgYF9dXFtcXFxcXTY4OXiGioeAcmRkZGRkZGRkZGRkZGRkZGRkZGQ2ODo8PDs2NWRkNzg2Nzg4ODg6ODg4ODk4ODg5OTg3ODg3NmQ2Nz5MYGFhYF9gYWFhYVdcc354gHVMS11dXV1dXFxcXFxcXDQ3OWaAiIp4gG1kZGRkZGRkZGRkZGRkZGRkZGQ0Njk5OTo5ODZkNTc3NTY4ODc2Njg4Nzg4Ojk4ODg4Nzg4OTg2NWQ1SFBhYWBfYGFhYWFeTnd/b4JLX15eXl1dXV1dXV1cTDRkNztzhImIe31kZGRkZGmFZGRkZGRkZGQ0NGRkNjc3ODk5OTk5NzY3NjU0Nzk5Nzc3NjY4OTk5Ojk4ODc3ODg3NjVkZDdNYGFgX11hYWBgX09PSkhfXl9fXl5eXV1dXV1aSTZkZDdHc36FhYB1ZGRkZGRkeHtkZGRkZGRGQj5kZDc4Ojo5ODc4OTg2Nzg3Nzc4OTc4Nzc3OTk4Nzg4Nzc3OD5BODo3ZGQ2OU5fX2BhYWBgYGBPSkdgX15fX19eXl1dV01JNjY2NzQ4TW10el1xVmRkZGRkZHWKZGRkZGRkbEpEOzo4OTk5Ojo3ODk4ODg5OTo6Ojk3Nzc2Nzg4NzY2Nzg4OFBXV0tPSD01NDVOXl9gYWFgYWBgTUhgYF9fX19KR0VAOTc2NjY3Nzg4PExhbGxoYWRkZGRkZGRxiGRkZGRkin5jSEFBOjk4OTo4Nzc4ODc5OTs8Ozo8PTw7ODg4ODY2NTc4OD5YXlxZUk1DNmRkNlVfYGBgYGFhYFpcYGBgX0w2ZGQ0NTVkNTc4ODc2Oz9cZm9jWWRkZGRkZGRkaohkemRkZGSGa0hAQDs2NjY5ODg3Nzc3OTo5ODg4Ozs7Ojs8PTs5Ozk4ODhAWl9gXVRKQjQ0NTdLX2BgYGFgYGBeYGBfYEo1ZGRkNTU1NTU2ODk4Oz5SgX56cF5kZGRkZGRkZGCFZGRkZGRkZFBAP0E6NTY3OjY1Nzc2ODo6Nzc4OTg5ODc5OTk3Nzo7OTg4PFhbXF1USDZkNTQ1Sl9gYGFhXV9gX19gX0w2NWQ1NzY2NTY2Njo8O0FJYW55enFrZGRkZGRkZGRkgWRkZGRkZGRBQEA/N2Q2ODk1ZDU2Njg5NzY3ODg4ODc3ODY2NzY4ODg3NjlDT1hUSkk1ZDU1ZDheX15eXl9fYGBgYFk3NzY3Nzc3NjY1NTY9Pj9BTmJ6eXJ4Z2RkZGRkZGRkZGSKZGRkZGRkPj4+ODc1Nzo4NmQ0Njc4ODc3NzY4Nzc3ODc3NjY2ODg5Njc4PD9JTUxENjU2NWQ1W15eXl5fX2BgYGFENzc3Nzg4ODc1NGRkO0BNU1FdVm9wfFZkZGRkZGRkZGRkc2RkZGRkZDk1NTc5ODc5ODZkNDY4ODg4NzU3ODc3ODk4NzU3Nzc3ODY3OTk6Pz8+OzRkNjVkN1deXl5fXl9gYGFfNzc3ODg3Nzk4NWRkOj49VlpWW1xeX2RkZGRkZGRkZGRkZGRkZGRkZGQ2ZDQ3Nzc4ODg4NTU2Nzg5OTY2NzY3ODg5OTk4ODg3Nzg3OkJQUktBODhkNDU1ZDVJXl5eX19fYGBgTDc1Njg4ODc7Ozg1ZDw9OlJXWWRkYFxkZGRkZGRkZGRkZGRkZF+HZGR0Pjo1NjY3Ojo3ODc3NzY2Nzg6ODg4OTg4OTk4Nzg3Nzc4OT9KVFVPS0Y4NDU2NjQ3Sl5eXl9cX19gYD43Njc4ODg4PEJAOENAPzpBTmRgYV5YZGRkZGRkZGRkZGRkZGRVanJ2Zko/OTg3OTg5Nzk4NjY2Nzc2OTw5Nzg3Nzg4NjY3NTY2ODg8RE9RS0xIODU1NzdkN0hdXl5eX19gYWA6Nzc3ODk3OD5MTUdQTT45SmReYExQZGRkZGRkZGRkZGRkZGRkZFxoaVRQZVg7OzY2NDU4NzU1Nzc4ODg4Nzk4Nzc4ODc2NjQ2NTc3ODk8PEZEQDc0ZDY2NThIXV1eXl9fYGFfNzY1NDU3ODlATU5NUE08P11iYF9PR2RkZGRkZGRkZGRkZGRkZGRKaHV7fn1uPTw2NWRkODk3Njc4Ojo5ODg6Ojg4OTg4ODg2ODc4Nzc2Njc7Ojc2ZDU2NjY5SV1dXl5fYGBhTDg3NjU2NTg6P0pNTkZCPmxpZ2FcTmRkZGRkZGRkZGRkZGRkZGRkPGh4gYWEfzo4NzY1NTo6ODc2Njg4NjY3ODg4ODg4OTk3ODk4ODc3Nzc2NjY3NTU2Njc4OUhdXV5eX19gYEs4ODY3NzY3OUFESkhFRHx6cmpiZGRkZGRkZGRkZGRkZGRkZGRkZGRhd4NxeINDODY2Nzg5Ojg5ODg4Nzc2NTY2Njc3Nzc3Njg3Nzc3NjY3Nzc3NjY1NjY3ODpIXFxdXVpeX19GNzc1ZGQ2NTY4P0VCd4GDgHhrZGRkZGRkZGRkZGRkZGRkZGRkZGRkZG5/foN+UD07Ojk4Oj9AQT5BQkI9ODc1Njg2NTU2ODk4Nzc3NjY2NjY2NjY2NTY3Nzc7SFxdXV1dXl9gQzY2NzZkNTQ1ZGQ1OH2BhIJwZ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkb3t/enBRPDo7ODxAR0dDTlVTTkQ5Ojg3NWQ0Njc4ODg3NjU1NTU1NTU1NTU2Nzc2OkhcXV1dXV5gYEA2Njc1NWRkZGQ1TnN8gIJ+bmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDZsYU87ODo9P0hJQ1FZXVRORUhGOjY1NTY2Nzc3NjU1NTU1NjY1NTU1NjY2NztHXF1dXl1eYGBDNzY1Njg0ZGRkQFRudXt4UlVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkQldPWFxhWkZHSU5YhVxaUklIRj84NzU2Nzc3NzY2NjY1NjY2NjU1NTY2NjhDRlxdXV1dX19fSzY2Nzc3NTRkUWRkYmtwb1FkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ/VGtwcmpIQkVfimRaWEZLSUM2Nzc1Njc2NjY2NjY2NTY2NjY1NTU2Njc5R1lbXFxdWF1dXVo2NjY3Nzc4QmNrbGZjZV1CZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRtdHdEPD1kfGRHREZFQDw2NTU1NjU2NTY2NjY2NTY3Nzc2NjY2Njc3N0ZaW1xdXV1dXV1dNjU2Nzg7PElja2xmY1tPZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZnJ6UFBlZ2RZQEA+PThkZGRkNDU1NjY3NTY2Nzc4OTk4NzY2Njc3NjVGW1xcXl5dXV1dXElkNDY5PT89VmNkZ25fTmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEtxfXdYaVBnc3JsRDg3ZGRkNTU1NjY2NWQ1Nzc3ODk4Nzc2NjY2NzU5RFtbXF1dXF1dXFxaR2Q0ODw+OFVUYWhnZj1kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkXXp4amhPeoKDdEM5NzRkZGRkNDY3NTU0NDY1Njc3NzY1NjU1Njc3O0RaW1tcXFxcXFxbW0pIOTk/RV1RTE1ZTkVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRqdnh1bH6KjIg8PDk3NGRkNDU1NjU0NDU1NTY3ODk2NjY0NTY3NkZGW1tbXFxcXFxbXFtbSkpKSllnZlZNTWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHV7eHJpjGSNgT05NzVkZDQ1NjU0ZGRkNTY3Nzk5NzY2ZDU2NjVGWltbW1xcXFxcW1tbW1tLS1BodGpjTWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdnmBhomNjX9AOjZkZDU2NTU3ZGRkZGQ1Nzk4NzY3Njc2NjY8RlpaW1tbW1tcXFtbW1tbW1hbZW11a2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR7g4eAdYh+ZVVGZGQ1NTU0ZGRkNjU1NTY3Nzc3NzU3NjU6RkZXWltbW1tbW1tbW1taW1paWltlZVdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHKDjIuFeWlaSTc2NjY1ZGRkNElUVVE4NjY3Nzc2NTVkPUZGWlpaWltbWltbW1tbW1taWltbWllkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR+fXVsYU9LOzk4NjZbYWNcX2JhXldCNjc2NzY0ZEZGSVpaWlpbW1tbW1taW1paWVpaW1tkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRQUlNOSUs+cHBqZGRnaGhmW0M2Nzg1ZERHR1hZWlpaW1tbW1taWlpaWlhaWlpaZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRXTlVrdXN8dGGKZGtmaWBFODc5N0ZHSElYWVlZWVlbW1taWlpaWlpaWVpaZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRKV1habXR4hX9kZGZmal5APjw4OkpITFBTWFhZWVlXWltaWlpaWlpZWllkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDdZXm90gnlkbnN3dW5fQEFASUpKTV90b2FXWFhYWVlaWlpaWVlZWFlYZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZElPbHV8aWxyenp1ZV1UR0pJSlNrdHhtVlZXWFlZWlpZWVlYWFhUZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRIS1pncXh5cGhhS0tLS01aaGxscFZWWFhYWVlZWVhYV1RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkRktMVmRrY29VVVhZWFhYWFdXVTlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSE9kSU1YWFdXVldVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZA==","ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRQVFRUVFRUVFNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkU1RUg4WGhoWFhFRUVFRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVFRUVYKEhISFhISFhVRUVFRSZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVFRXW1t9g4ODhIODhIWFg1ZVVFRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVFRbW1tcW1xcW1xcXIOFhYZlXVtgZmVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVVRbW1tcXFtcXFxcXFtbW4SHh2JjZmZkZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVFVZW1xcXFxbXFxcXFxbW1tbh4hzfINkZHFkXGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVFpcXFxcXFxcXFxcW1tcXFxcXHV5eIuJZHNxfGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVFlbXFxbXFxcW1xcXFxcXFxcXF1dYn5kZGR5amZsbGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFJSVFRcW1xcXFxcXFxcXFxcXFxcXFxdW2J3hYiGfGZmbG1sZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUf1VXXFxcXFxcXF1dXF1dXV1dXV1cXVtiZG5udXNmZmlsamtrZ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUgYODXV1dXV1dXV1dXV1dXV1dXV1dXV5dYX1xZmZmZWVmZmlqa2ttbmlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRPVIOEhHtdXV1dXV1dXV1eXF1dXV1dXV1eXmBueGZsZmZmZWZmaWpqbW5uZ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkU4CCg4NdXV1cXV1eXV5eXl1eXl5eXl1eXl5gZG5lZWZmZmZnbHZ4dG1sbWlhYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkUFSCgoJeXV1dXlteXl5eXl5eXl5eXl5eXl5eYGNkZWVmaGZncopkZGRkhm9hYmJiYWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRUg4ODXl5eXl5dXl5eXl5fXl5eXV5eXl5eX2FkZGVmZnBmaIxkZGRkZGSIa2BhYWJlZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVYODgl9eXl9fXl5eXl9fX15eXl5eXl9fX19iZGVlZmxwZm5kZGRkZGRkjWtjaXBjZWlnZWJkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRTVFiDg35fX19dXV9fX19cXl9dX19fX19fX19dYmRlZmt4em55ZGRkZGRkZIdnZHJ1bXyAfnpyZmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVVdcg4NfX19fX19fX19fX19gYF9gX19fX19gX2NkZWVncHRwemRkZGRkZGR/bWVpbGuAgYKAZGR8YmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRMVlpfX4ODgV9fX19fX19fX19gYGBeYGBgYGBgYGBjZGVmZmd+g4FkZGRkZGSIbG9pd3lte36AZGRxdWZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVl1wcWOCg4NgYGBfX2BgYGBgYGBgYGBgYGBgYGBgYmVlZmZofYODhGRkZGRkeGhnZm1yanqBgXxsbWhnaWlpZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRka2p/hoSAfYSEYWBgYGBgYGBgYGBgYWFfYGBgYGFhYWJlZWZmZnF1b3aDZGRkfWdmZmZpdXhwbnZwcGhoa3p7dGlnZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZG1xh2SOioGFhHtgYGBgYGBgYGFgYWFhXmBhYWFhYWBhZWVmZmZnZ3F3cH+DcWdnZmZmeIlkh3lraXBqaHyLZId4Z2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHBvdYdkZIp9bXxiYWBgYWFhYWFgYGFhYWBcYWFhYWFhYGVlZmZngHNtbWxmZmdnZmZnZ3tkZIuCa2p5amuFZGRkhXNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGdxcnKDh4mDcmVjYmJgYWFhYWFhYWFhYWFhYWFhYWJiYmFkZmZnhYmGhHFmZmZmZmdnZ2d1ZGSKgmt3fXp0hYpkZGR+ZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRucnp0eX9/dH14ZWRjY2FhYWFhYWFhYWFhYWFiYmJiYmJiYmVmZ4qGhoZvZmZnZmZnZ2eCZGRki3lndXx3cIOGi2SNd2VkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRtcXJ0c3Jyb2p8eWV7dWVsZGJiYmFgX2FhYWFiYmJiYmJiYl9kZn2Gg4OEZmZmZmZmZmZnZGRkdHZrZ2doaWqBhY2JfmdmWWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcXJzdHN3b21pZ2VleHR2enVkZGRkY2JiYmJiYmJiYmJiYmJjY2Rle4SDfWZmZmdmZmZmZ2RkeGdnZ2dnaGdoan9/eGRlYlRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkb3J6d3VzendpZmRjZGRldHt3aWVlZWRkYWJiYmNjY2NjY2JjY2RiYmVmdWdmZmZnZ2dnZ2tzdGdnZ2dnZmVkZWVmaG5mY15cXF1kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkaG9yc3h8cWxmYl9dXV9iY2NpZ2ZmZmVqbGhiYmNjY15iY2NjYmNkZGRiZWZmZmZmZ2d3hYh6fmdmZ2ZmZWdnZ2dnZmZoZ2ZlYl1dWGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhucXNxb2lqa2pqaWddXFxhY2RkiYtwgX96bGBjY2RkZGRkZGRkZGRkY2BlZ2ZmZ2dvjIuLfWhnZ2dlZ2dnZ2dnZ2dlZ2hnZmVjXV1kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRla25tbW9ubWxra2pqaWhoZV1iZGRucYOAem9jZGRkZGRkZGRkY2VlZWVlZGVmZ2Znc4mLi3lnZ2dkZ2dnZ2dnZ2dnZmRoZ2dmZF5dZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZWdocXBwb25tbGxramppaWhoZ2RgY2V7fnhsZGJlZWVjZGRkZGRlZWVlZWVkZWZmZ2d+iYh4ZmZhZ2dnZ2dnZ2dnZ2dnZmdnZmReXVxkZGRkZGRkZGRkZGRkZGRkZGRkZGReZGdzc3JxcXBvb25tbGxrampqaWlpaWhfZWhmbHFiZGRkZGVkZGVlZGVlZWVlZWNmbnNnaHR4aWVmZmdnZ2dnZ2dnZ2dnZ2dnZ2eAeFxaZGRkZGRkZGRkZGRkZGRkZGRkZGRkY2R0dXRzc3JxamhoaGlpbGxra2tramtra2hhZWZzZWFkZGRlZWVlZWVlZWVmZmZiZmdwdGhnZ2RnZ2dmZ2dnZ2dnZ2dnZ2dnZmd/d3ZcXWRkZGRkZGRkZGRkZGRkZGRkZGRkX2B3eHR0dHNsbm9vb21tbGpoZ2tsbGxsbGxsbGNkb2ZjZWVlZWVlZWVkZWVlZWZmZmNndnhyZmRmZ2dnZ2ZmZ2dnZ2ZnZ2dnZ2VnZ2ZjXl1kZGRkZGRkZGRkZGRkZGRkZGRkZGBgeXh1dHFzdHR0dHNycHNybmxta2hsbW1sbW1sa2RnZmRlZWVlZWVlZWNmZmVmZmZmZXR2aGRnZ2dnZ2dmZmZmZ2VnZ2dnZ2ZmZmdlY2BfXWRkZGRkZGRkZGRkZGRkZGRkZF9genp1dXN3eXp7e3iIdHN4eHl2dHFwdGtsbm5tbW1tZmdjZmZmZmZmZmZmZmZmZmZmZmNnZ2ZmZ2dnaGdnZ2ZmZmdnZ2ZnZ2dnZ2VnZWRhYV9kZGRkZGRkZGRkZGRkZGRkZGRgeHp1dXV5e3xkfX18iXyEhoKMioh+fHt2cGxvbm5ubW1mZWZmZmZmZmZmZmZmZmdnZmZkZ2hlZ2dnZ2hnZ2dnZWhnZ2dnZWdnZ2dlZ2d2YGFkZGRkZGRkZGRkZGRkZGRkZGRfYHt5dnV7fmRkZIV+fYaNZGRkZGRkZGRkhYR9bmxvb29ubmdjZmZmZmZmZmdnZ2dnZ2ZmZWZtZGdnZ2dnZ2dnZGdnZ2dnZ2dnZ2dnZWdwcWJiYGRkZGRkZGRkZGRkZGRkZGRkYHt7d3Z6foCAZIKKiGRkZGRkZGRkZGRkZGRkiX6Gf29wcG5uZmBmZmZmZWVmZ2dnZ2dnZ2dqdGVnZ2dnZ2dmZ2dnZ2dnZ2dnZ2dnZ2Vnb3FqY2RkZGRkZGRkZGRkZGRkZGRkYGB8eHd2fohkZGSOZGRkZGRkZGRkZGRkZGRkZGRkjYpwbnBwb25lZ2ZmZ2ZnZmZnZWZnZ2dnZWtmZ2dnZ2dlZmdnZ2dnZ2dnZ2dnZ2dmcoJ+Z2JkZGRkZGRkZGRkZGRkZGRkZGF7fHd2fIBkZIGIZGRkZGRkZGRkZGRkZGRkZGRkZGSMgnFucG9vb2dnZ2dnZ2ZmZ2dmZ2dnZ2RnZmdnZ2dnaGdnZ2dmZ2dnZ2dnZ2dnZXeCgmhhYWRkZGRkZGRkZGRkZGRkZF9hfXx3d39kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZH91dG1wb29uaGdoaGdnZ2dnZ2dnaGdkZ2dlZ2dnZ2dnZ2dnZmdnZ2hnZ2hnZ2N0gX5pYmJkZGRkZGRkZGRkZGRkZGRhYXx3d3xkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkenRsb3BubmdnaGhnZ2dnZ2dlaGdnZmdnZmVnZ2dnZ2dnZ2dmZ2dnZ2dnZ2dlZWhsZGJiZGRkZGRkZGRkZGRkZGRkYmJ8d3dkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIZybWtwb25uZ2hnZ2dnZ2dnaGhnZ2hlZ2dnZ2dnZ2dnZ2dnZmVnZ2dnZ2dnZ2VmZ2RiYmRkZGRkZGRkZGRkZGRkZGN5fHh5gWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJcm9taW9vb2lnZ2dnZ2dnZ2doaGhoZWdnZ2dnZ2dnZ2dnZ2doZ2dnZ2dnZ2dlZ29kY2NeZGRkZGRkZGRkZGRkZGRkeHt4fWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjX1xdWlvb29vZ2dnZ2doaGdnaGhoaGdnZ2VnZ2dnZ2dnZ2dnZ2dnZmdnZ2dnZWd1ZGRlYWRkZGRkZGRkZGRkZGReZGV5eGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZI18cnd2bG9vb2hoZ2dnaGhoaGhoaGhnZ2dlZ2dnZ2dnZ2doZ2dnZmdnZ2dnZmRnbmNlZWRkZGRkZGRkZGRkZGRkZHN2eXeAZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdnNxb2twcG9tZ2dnZ2hoZ2hoaGhoZ2VnZ2doZ2dnZ2NnZ2dnZ2ZnZ2dnZ2dlZ3VyZGRkZGRkZGRkZGRkZGRkZHJ2dnZ4ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIJ+b29ubmVnZ2dnZGdoaGhoaGdjZ2dkZ2dnZ2hoZWZmZ2ZjZ2dnZ2dnZmdyb2RkZGRkZGRkZGRkZGRkZGR0dnZ2emRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSLZGSEgXBvb25kaGhoZ2dmZ2dnZ2hoaGdoZ2VlZ2dnZ2dmZmdnZ2dnZ2dnZmhnZGJjYltkZGRkZGRkZGRkZGRkdHZ2dnxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkg3V4g39ub29uY2hoZ2doaGhoaGhoaGhlZ2dnZWhoaGdnZmdnZ2dnZ2hnZ2doZmRiY2FgZGRkZGRkZGRkZGRkZHR1dnV9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHZycHlzbW9ubmVoaGdoaGhoaGdoaGhoZWdnZ2VnZ2hlZ2dnZ2dnZ2dnZ2VnaGZkYmJgX2RkZGRkZGRkZGRkZGR1dXZ2ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRzZGRkZGdubW1nZ2hnaGhoaGhnZ2hoZ2dmZ2dkZ2dnZ2doZ2dnZ2dnaGdoaGdmZWRiX2BkZGRkZGRkZGRkZGRkdXZ3d2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR6ZGSDZGRtbm1tZ2RmZ2doZ2dnZ2dnZ2dnZWdnZ2ZnZ2dnaGhnZ2dnZ2VoaGhnZ2ZlZGBhZGRkZGRkZGRkZGRkZHZ2d3hkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkd2RkhomKgG1tbHFzZ2hoaGdnZ2dnaGdnZ2RmZmdlZ2dnZ2dnZ2dnZ2dnaGdoZ2dnZmZhYGRkZGRkZGRkZGRkZGR1d3d4fWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIuNZIptbGxoZWhoaGhnZ2dnZ2dnZ2diZWZnZmZnZ2dnZ2dnZ2dnaGhnZ2ZuaXp+YWBkZGRkZGRkZGRkZGRkbnd3dn5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJjmSMbWxsaGVoaGdnZmdnZ2dmZ2dmZmJmZ2dmZmZnZ2dnZ2ZnaGloaGZxdHJ6eGFgZGRkZGRkZGRkZGRkZGR1enqBZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIxkiIaFbmxsbGhnZ2hoZ2dmZ2dnZ2VjZ2ZmY2ZnZ2dmZWZmZmdoaWloZ2dmc3R6gmdjYGRkZGRkZGRkZGRkZGRkeXt7fWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRxcGhob25sbGtoaGRoaGdoZ2dnZ2ZmZWZmZmFlZ2dnaGhoaWlpaWloaGZma3SGiYSBZGBkZGRkZGRkZGRkZGRkZHp7e3xkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRzc3Ntb29tbGxocXVuYmdnZ2dnZ2ZmZmZmZWVkZGZmZ2hpcndzbWlogIplZWhzgIODf3ZkZGRkZGRkZGRkZGRkZGR6e3x7ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcnJycnBvbWtsaGhyZmJnZ2dnZmZmZmZlZWVkZGFlZmZnhGRkZImMiIV8ZG1pZoWEg4dnZGRkZGRkZGRkZGRkZGRke3x9fGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHJycnJvbm1saWloZ2djZ2ZmZmZmZWVlZWVkZGRiY3B2Zo1kZGSLh45kjHFycm10cXpnZGRkZGRkZGRkZGRkZGRkZHx9f31kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRycnJxb21tbGloaGdmZWZmZmZmZWVlZWVkZGRjXV5weG1kZGRkjYZkbWNxc3JzdHBmZ2RkZGRkZGRkZGRkZGRkZGR+f4B8ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkc3Jyb29tbGlpaGhnZ2ZlZWZmZWVlZGRkX2NjYmJiX2pwZGRkZGSCZmNiYWJicnVwZ2dkZGRkZGRkZGRkZGRkZGRkfX5/fIxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcnJxb29ubWtpaGhoZ2doZWVlZWVlZGRjZGNjYmJiYWFha4pkZGSMfWViYmFgYGFvamdnZGRkZGRkZGRkZGRkZGRkZG14fXiNZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHppcG9ubW1qaWhoZ2dmeHRlZWVlZGRkY2NjYmJiYWFgX2JwfoR+emhlYmFhYF9wc3NyZGRkZGRkZGRkZGRkZGRkZGRkZmp1fGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR9cG9vbm5qamlpaGdnZ2hmZGVkZGRkY2FjYmJiYWFgYGBdYmVsZ25lZGJhYGRfc3R0c3BkZGRkZGRkZGRkZGRkZGRkZGdodXlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHiFiHBvb25ramppaGhoaHaIi21jZGRkZGNjYmJiYWFgYF9fXl5tbW5tYmJhX2hoYXd2dHNxZGRkZGRkZGRkZGRkZGRkZGRoaXN4f2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZI5zfXBvb25ua2pqaWhoa4tkZGSDZGRjY2NjYmJhYWFgYF9fXl5cXWBwbV9fX15lZ2J5d3Z0cGRkZGRkZGRkZGRkZGRkZGRkaGlvdXuBZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkbYBxcG9ua2pzbmlsaIZkZGRkjWNjY2NjY2JhYWBgYF9fX15eXVtdXl5eXl1daGFfeXl3dXNkZGRkZGRkZGRkZGRkZGRkZGRoaXh3fYVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHFqcHBvbmpqcWlwbmpkZGRkZGRlY2NjYmJiYGBgYF9fXl5eXl1dW11dXVxcb3RxYXx7eXZyZGRkZGRkZGRkZGRkZGRkZGRkZGJ5eXh6foxkZGRkZGRkZGRkZGRkZGSAhmRkZGSAbW9vbm5paWhzdnKAZGRkZGR+ZmFiYmJhYWBgYF9fXl5eXV1dXF1aXFxcW210c2F9e3p2ZGRkZGRkZGRkZGRkZGRkZGRkZGRkd3p5eHl7imSCiYCBiGRkZGRkhot4dXWMZGRkb21vbm1saGhoZ2htgGRkZGRka2ZiYmJgYWBgX19fXl5dXVxdXFxcVVlbW1paaGJrb25kTEZkZGRkZGRkZGRkZGRkZGRkZGRkZGR2fHx7fX+Af314eYGBf4KCf315fnRvcG9ra2trb21tbGdnZ2dnaX2NjmRkhWdmZFthYWFgX19eXl5dXV1bW1lbW1tbV1laWVtrd3h0aE1HZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGdrfoB+fn18eHh9f32CgGRkZISEcXJvaWxraW5tbGtmZWVmZ36Gf4KFf2tlZmVgYGBgX19fXl5dXFxcXFxbW1taWlpVWH14c3l4dWxLSGRkZGRkZGRkZGRkZGRkZGRkZGRkZF1lZG+EhIODgXt5eX19gX9kZGSFg3Fxbm9vbmptbGtqZWVlZX+KioSHZWVlZWVleINgX19eXlhcXVxcXFxbW1taWllZWXlqb3Z4eXVjS0lkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYWFiYmJie2h9enl3d318gXh1cm5wcXFxcG9rbGtpaWZkZWaJi4OEg3Jvb2Vkhop2X19eXV1cXFxcXFtbW1paWllZWVlZV193enl0ZGNKZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGREYmJiYF1jan16eHd2dXRzc3NzcnJycnNuamtqaWhnY2Rmf4eBhH5kb3FiX3eNfl9eXl1cXFxcXFtbW1paWlpZWVlYWFZWcXh0anBqVmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRiX1xcXmN+fXl4eHd3dnV1dXRzcoSFfGhlamlmZ2ZhY2mBg4F2Yl9dYWFhfWBdXl1cXFxcXFtbW1paWVlZWVhYWFhTVVpmX3Fqal5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFJVXXx9e3h4eHh3dnZ1c3ODhYBneYtoZmVlZF5edWByYWJhYWJhYGBgYF5aXFxbW1tbWlpaWVlZWFhYWFhWV1ZWVlRoZmdLZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFxcfH19fn5+eHd3dnV1eH1wZYiFZ2ZlZGRjY2NiYmJiYWFhYGBgX19fWVxbW1tbWlpaWVlYWFhYWFhWV1dWV1ZWVlhGZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkWVlYV3t9fn5+eXd6endiYWZxaWVlZWRjY2JiYmJiYmFhYGBgX19eXl1bWlpaWlpZWVlYWFhYV1dTVldXV1dWVldWPmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRVVlVSUE9SdFZ8fHZeX15gYWFhYGRkYmNiYWFhYWFhYWBfX19fXl1dV1paWlpaWVlYWFhWVldXV1dWVlZWV1dXV0lkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkTExLTVBRU1VXWlxbW1xfYGFgX2FiYWBgYGBhYFlYWFdWV11ybldYWllZWVlYWFhYVFdXV1dXVlZWV1dXV1c8ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRJS01RUFFSVF5dXFxcXFtaWltbW1xdXl1cXFtZWVdXVldgdWx0WFhZWVlYWFhXV1dXV1dXV1dXV1dXV1ZXOWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRLUlJRUlJjYmBdXV1cXFxcXFxcXF1dXFtaYWptamRbe2VucXJVWFhYWFdXVldXV1ZWV1dXV1dXV1dWOGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZE1TUk5OUGNiYWJfXV1dXV1dUlZlZ2dmZXR8enNtaGBnbm5xZlRXV1dXVVNXV1dWVldWV1dXV1dXV2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSElKSmBjY2NfYWJhTFBUZmhoZ3F9goJ8dG9eVXBwcldbVlZVVlZXVldXVlZXVlVXV1ZXV1ZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ6Oz0/QUNERkpRZGlpaWZseYKEgn5xVlNpaldXWFdUVldXVlZXVlZXV1dXV1ZWV1ZWZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDc7Oz5AQUNNUFFkZ2JdY2l/hoSCaVBQUlJUU1VXVFZXVlZWV1dXU1dXV1dXV1dVOWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ/QUJEPE5OTk5QUVtiboSDfGFMTF9UT19nW0xXV1dXVldWV1dXV1dXV1dXVmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEhNTGRPVGBucGZNSU97bFlpZmVQV1dXV1dXV1dXV1dXV1dXV1ZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZD1NTkxLSUZ0W2RqaWZmUlZXV1dXV1dXV1ZXV1ZWVldkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRLS0hFV19cV1xkZVZXV1dXV1dWV1dVVlZWVlZVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEpJRkVHRkdIUE5XV1dXVlZWVldXVlZWVlZVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRER0RHSEtMV1dXV1ZWVlZXV1ZWVlZQZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEZLNjtUV1dWZFFXVlZkNjVkZGRkZGRkZGRkZGRkZGRkZA=="],fx="////////////////////////////////////////////////////////////////////////////////////5///////////////////////////////+Af///////////////////////////////AB//////////////////////////////+AAf//////////////////////////////AAH9/////////////////////////////gAAAAf///////////////////////////AAAAAAf/////////////////////////4AAAAAAAf////////////////////////wAAAAAAAB////////////////////////gAAAAAAAAP///////////////////////AAAAAAAAAB///////////////////////AAAAAAAAAAP//////////////////////gAAAAAAAAAD//////////////////////gAAAAAAAAAAB/////////////////////wAAAAAAAAAAAP///////////////////+AAAAAAAAAAAAD///////////////////AAAAAAAAAAAAAAf//////////////////wAAAAAAAAAAAAAD//////////////////4AAAAAAAAAAAAAAP/////////////////wAAAAAAAAAAAAAAD/////////////////gAAAAAAAAAAAAAADv////////////////AAAAAAAAAAAAAAAA4////////////////AAAAAAAAAAAAAAAOOP///////////////gADgAAAAAAAAAAADuD///////////////gAA4AAAAAAAAAAAD/g///////////////wAAOAAAAAAAAAAAA/4AB/////////////4AAAAAAAAAAAAAAAP8AAP////////////8AAAAAAAAAAAAAAAAfAAB////////////+AAAAAAAAAAAAAAAABwAAH////////////AAAAAAAAAAAAAAAAAAAAA////////////gAAAAAAAAAAAAAAAAAAAAD///////////gAAAAAAAAAAAAf//wAAAAAH//////////wAAAAAAAAAAAA////4AAAAA//////////8AAAAAAAAAAAA/////wAAAAP//////////AAAAAAAAAAAA//////AAAAB//////////AAAAAAAAAAAAf/////+AAAAf/////////gAAAAAAAAAAAH//////4AAAD/////////wAAAAAAAAAAAB///////gAAA/////////gAAAAAOAAAAAA///////+AAAH////////4OAAAADgAAAAAP///////4AAA////////+DgA4AA4AAAAAH////////gAAP////////A4AOAAAAAAAAB////////+AAAf///////gAADgAAAAAAAAf////////wAAH///////wAAAAAAAAAAAAP/////////AAB///////8AAAAAAAAAAAAD/////////8AAP//////+AAAAAAAAAAAAB//////////gAB///////gABwAAAAAAAAAf/////////8AAP//////gAAcAAAAA/AAAH//////////AAD//////gAAHAAAAA/4AAD//////////wAAP/////4AAAAAAAA//AAA//////////8AAB/////8AAAAAAAA//8AAP/////////8AAA/////+AAAAAAAAf//gAD/////////+AAAP/////AAAAAAAAP//8AA//////////gAAD/////gAfAAAAAH///AAP/////////8AAAP////wD//AAAAD///wAD//////////AAAD////8D//8AAAB///8AA//////////wAAA////+B///wAAA////AAf/////////4AAAD////g///+AAAf///wAH/////////+AAAA////wf///wAAP///8AB//////////AAA4H///8H///+AAH////AAf/////////wAAOA////D////gAD////wAH/////////4AADwH///g////4AA////8AB/////////4AAAcA///4f////AAf////AAf////////8AAAHAP//8P////wAP////wAH/////////AAAAAB//+D////8AD////8AB/////////AAAAAAf/+B/////AB/////AAf////////gAAAAAH//gf////wAf////wAH////////4AAAAAB//wH////8AH////8AB////////4AAAAAAP/gB/////AD/////AAf///////8AAAAAAH/4A//5//wA/////wAH///////+AAAAAAB//AP/4f/8Af////8AB////////gAAAAAA//wD/8H/+AH/////AAf///////AAAAAAAP/8A/+A//gB/////wAH///////gAAAAAAD//AP/gP/wA/////8AB///////AAAAAAAAf/wD/4H/8AP/////AAP//////gAAAAAAAH/4B/+B/+AD/////wAD//////wAAAAAAAB/+Af4Af/gB/////8AA//////8AAAAAAAAf/AH+AH/4Af/////AAP/////8AAAAAAAAH/wB/AB/8AH/////wAB//////AAAAAAAAB/4APwAf/AD/////8AAf/////wAAAAAAAAf+AD8AH/wA//////AAH/////4AAAAAAAAH/gA/gAf4Af/////wAA/////+AAAAAAAAB/4AH8AAeAH/////8AAP/////gAAAAAAAAB+AAPAAHAD//////AAB/////+AAAAAAAAA/gABwABwA//////wAAf/////gAAAAAAAAP4AAAAAcAf/////8AAD/////4AAAAAAAAD+AAAADgAP//////AAA/////8AAAAAAAAA/AAAAA4AH//////wAAH/////AAAAAAAAAPwAAAAOAH//////+AAA////+AAAAAAAAAB8AAHAAAD///////gAAH////AAAAAAAAAAfAABwAAD///////4AAAf///wAAAAAAAAADwAAcAAH///////+AAAH///4AAAAAAAAAA8AAAAAB////////wAAA////AAAAAAAAAAPAAAAAAf///////8AAAD///4AAAAAAAAABwAAAAAH////////AAAAP///AAAAAAAAAA8AAAAAAf///////4AAAB///4AAAAAAAAAPAAAAAAH///////+AAAAP//+AAAAAAAAADwAAAHAB////////wAAAA//zgAAAAAAAAA+AAABwAf///////8AAAAH/wAAAAAAAAAAPgAAAcAP////////gAAAA/8AAAAAAAAAAH4AAAAAH////////8AAAAD/AAAAAAAAAAB+AAAAAH/////////gAAAAfwBwAAAAAAAAf4AAAB//////////4AAAAD8AcAAAAAADgD+AAAA///////////gAAAAfgHAAAAAAB4A/gAAAP//////////8AAAAD8AAAAAAAAeAfwAAAD///////////gAAAAfAAAAAAAAPgH+AAAA///////////8AAAADwAAAAAAADwB/gAAAP///////////wAAAAcAAAAAAAB8A/4AAAH////////////AAAAHAAAAAAAA/AP+AAAP////////////4AAAAAAAAAAAAPwD/gAAD/////////////gAAAAAAAAAAAH8A/8AAA/////////////8AAAAAAAAAAAD+AP/AAAf/////////////wAAAAAAAAAAB/gB/wAAH/////////////+AAAAAAAAAAA/wA/4AAB//////////////wAAAAAAAAAAf8AP+AAA///////////////AAAAAAAAAAP/AD/4AAP//////////////4AAAAAAAAAH/wA/+4AD//////////////+AAAAAAAAAH/4Af/+Ac///////////////wAAAAAAAAH/+AH//gHv//////////////+AAAAAAAAD//AD//wB////////////////wAAAAAAAD//wA//wAf///////////////8AAAAAAAP//4AP/+AAf///////////////gAAAAAP///+AH//gAH///////////////4AAAAAf////gB//4AA////////////////AAAAAf////4Af/+AAH///////////+H//wAAAAf////+Af//gAA////////////gP/8AAAAP/////AH//4AAP///////////wD//gAAAH/////wB//+AAD///////////8B//4AAAD/////8A///gAB////////////Af/+AAAB//////AP//8AAf///////////8P//gAAA//////gD///AAH////////////j//8AAAf/////wA///4AB////////////////AAAH/////+AH///AA////////////////wAAD//////gD///wAP///////////////8AAA//////45////wD////////////////AAAP/////8P////8A////////////////wAAH//////D/////AP///////////////+AAB//////wH////+f////////////n///gAAf/////8D/////v////////////x///4AAP//////A//////////////////8f//+AAD//////gf////5/////////////n///gAA//////wH////+ff///////////////4AAP/////wB/////wf///////////////+AAD/////4A/////+P7///////////////gAB/////8Af/////j8f//////////////4AAf/////AP/////4/H//////////////+AAH/////gP//////AB///////////////gAB/////wH//////wAf//////////////4AAf////4D//////+AH//////////////+AAH////8B///////wB///////////////AAB////8Af//////+Af//////////////wAAf///+AP///////gH//////////////8AAH////AD///////+B///////////////AAB////wB////////wD//////////////wAAf///4Af////////8//////////////8AAH///8AP/////////n//////////////AAB////AH/////////4f/////////////wAAf///gB//////////Dz////////////8AAH///AA//////////8AP////////////AAB///gAP//////////Af/f//////////gAAP//wAP//////////4H/v//////////4AAD//8AD//////////+B/j//////////+AAA///AA///////////wfz///////////gAAH//wAP//////////+D5///////////4AAB//+AD///////////g9///////////+AAAP//gB///////////8P/D//////////AAAB//4D////////////h/gf/////////wAAAf/8A////////////8D4H/////////8AAAB/+Af////////////g+B//////////AAAAP/HH////////////8Pgf/////////gAAAAABz/////////////g4H/////////4AAAAAAd/////////////4AB/////////+AAAAAAA//////////////AAP/////////gAAAAAAf/////////////4AD/////////wAAAAAAP//////////////AA/////////8AAAAAAD//////////////4AP////////+AAAAAAB///////////////AAH////////gAAAAAA///////////////+AB////////wAAAAAAf///////////////8Af//+B///8AAAAAAH////////////////8D//+AH//+AAAAAAB//////////////////H/4AAf//AAAAAAA//////////////////4P+AAB//wAAAAAAP//////////////////APAAAP/4AAAAAAH//////////////////wHAAAP/8AAAAAAD//////////////////+BwAAP/+AAAAAAH///////////////////wcAAH/+AAAAAAB////////////////////OAAB//AAAAAAA////////////////////7gAAf/AAAAAAAf////////////////////+AAD/gAAAAAAP//////////////////////AAAAAAAAAAP//////////////////////4AAAAAAAAAH///////////////////////AAAAAAAAAH//////////////////////////4AAAAAH////////////////////////////jgAAH/////////////////////////////+AAH//////////////////////////////+D////////////////////////////////////////////8=",px=["AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHBYMAAAAAAAAADAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIWIyQtHx0aCQlBQT5AQDs7OQkIBwgGBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB0gIiYwMjIoJhtBRkdHSkpFRUNBDAwLCgkHBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACImSlNcXWNjWFc4Sk5OT2RkXV1GRC8cHBwXCwsIBwQDAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANZY2VlcHFybGxgSUtoamlqam5ubE1KLSclIyAQExMQDw8NBQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCQpeXmlzdHV/f3t6bWplb3Byc35+f3BwZDo1LispIBMaHR8gHRkQAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDExLixVdHaBgXeAgoGHh4d/cHF/goSEgIGBdG5rODIxLiccHyEjJCIeGw8EAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABxAuS01ZWUhaZnd4g4N7gISDh4eHf3V3gYKEhICBgYB/bTYyMTAqISQmKCgoIh8ZBwYEBQwMDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCEwO2FiXl5ebW57e4KDfX6EhYaHh352eIGCgoKIiYmCgHZhMTAwKyQpLCwpKScjHA4MCgoOFRYWCQcCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABMtOFZjZGRkZW97fYKCgIJ9hIWDg4V6dnuHio2NiomJhYB2ck09MComKy4tKCcnIxwQDhAQISEXFxQUCgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzOlVkZW1tbGZse32CgoOCgISEhIODfHl7h4mNjYqKhoV0dHBUUkxBJisuLCcoKCEZDxAQFCUkKSkXFA4FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzNj9XZmdtbWxlbHF2eoCCgX+AhIWEfXt5e4KGjIuJiYeEfm5cXFpSRTIoKyonKCcfFw0QJSYmLy0rIyMPBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtND5XXGdobWpqa2tvdnp/fn9+dn9/fXtud3qChIyLh4eFhX5ta2taV05FJSoqKCgiGxYLFiUnLS8tKyUlEA4FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDs+V1xnaG5qa2traWpwcHR4eXp7enp6eHV4gYKCh4eAhoZ8bmxsaFlORyIjIycmHRgMDhcnLC0tKyolJRoPCgMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATE7P0VcX2BtaG1oaF9geHp9fn+AgICAgH99e3eBgYaHgIOCbm5ycWpnTjwjIR0eHhQRCw4YJy0uKioqKhwcGQgFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8zSktFWl9faWhvbmh2en1/gYOEhIWFhYSEgn98gYF9fn5tbW9rc3JpZk00IyEfIB8SEhAIGBknJCsqKiohHRAJCAYDAgAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGMkxOVVpdXmhoaGh4fH+ChIaHiImJiYmJiIaEgHx8eHhmbG9vbXFualdKOR4fICAfHx4QEBcjKiwoJyMjIRYODw0JCAcLDAwNAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACU5RVVZXUVZlZWV4fH+DhoiKi4yMjY2NjIuKh4SAe3Zxa2JtbWtuaWpeRhseHx0eHR8eEAkGISosKCYjIRcWDlljY2VlX10XEhQVEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEw5OUFRWVlVWVl53fICDhomLjY6PkJCQkI+OjIqHg396dW9oaGdma2phXUMTHBweHiAgFRMJCRAgIiQlIR4VE25xdXZ2d3d3bWEXFxcAAAAAAAAAAAAAAAAAAAAAAAAAAA0WGiIkQU9RUlNVVlt2e3+DhomMjpCRkpKTkpKRkI+MiYaCfnlybFxiZmpoUEggFBMbHh4hIBMRCQkJFBYXGRkYZm50d3iHiH18e3dzaRgYDQAAAAAAAAAAAAAAAAAAAAAAAAAWHiQrKydGUlJXVlVzeX6ChomMj5GTk5SUlJSUk5KQjouIhIB7dW5lWl5bVEoqIR0QEh0dHBsPCwYFCAgPERUXWXF2eYiPkpSTk41+eXJmGRgAAAAAAAAAAAAAAAAAAAAAAAAAFx4pLS8wM1BRVlVbd3uAhIiLjpGTlJWVlpaVlZSTkY+NiYaCfXdwZ1NTUU0rKyEdGQ4PFQ0MAwYEBQYICBEVF3F1hZCVmJubm5iVkIl6dGQYBwAAAAAAAAAAAAAAAAAAAAAAABcoLy4wMDRFRkVQcXh9goaKjZCSlJaWl5eWlpWUk5KQjYqHg354cWk4KS0tKikgIh8DAwUEAwIDAwQGCAkOE2h3h5CXnp+io6OjnZaSiHhwEgsDAAAAAAAAAAAAAAAAAAAAAAAUKDA8Pj45Oz0/VHV6foOHi46RlJWXl5eXl5aWlZSTkY6Lh4N+eHFpXSAnLi0jICEeAwQEAgICAgMEBQcJDGNxeI2XnKGkpqmppKGalo57dWENCAAAAAAAAAAAAAAAAAAAAAAACS4xPj8/Oz09Qld1en+DiIyPkpWWmJiYmJiXlpWVk5GOi4eDfnhxaVwgJCwrIyEdDQMCAgIBAgIDAwQGCAtodHuRnqKlqKqrq6aknpaPhHdiDQsGAAAAAAAAAAAAAAAAAAAAASo/QUtMRkdHQUNYdnt/hIiMkJOVl5iZmpqamZiXlZORjouHg354cWlbHh8dHh8XDw0DBAIBAQECAgMEBQcHa3R8lp+kp6urrKuppqCakYR5agwMCwcAAAAAAAAAAAAAAAAAACQsP0FLTEpGRkFDWHZ7f4SIjJCelZeZmpubm5uZmJaUkY6Kh4J9d3BoLgsIFBYWEBAQCQMCAgEBAgIDBAUGB212hpWepaiqq6yrqaeimpGHeWsMDBAQDggAAAAAAAAAAAAAAAMuNDlBSkpJUExIQFZ2e3+EiJ2lp6aXmJqbnJybm5mWlJCNioaBfHZuZiUJBxIZGxsYGRcDAgIBAQICAgMEBQZtdoaVnaOnqaurqailopmPh3ZqDRASEhQSCgAAAAAAAAAAAAAFLjA6OkdHSE9MSD9Rcnt/hJqlp6iplpiam5ubm5uZlpSQjYmFgHp0bWQyMzMwJR0cHhoXDAICAQECAgMDBAUGbXaGkpyipqqqqqino5+Vi3p2VxARFxcVFQ8LAAAAAAAAAAAABi0wPkdJSEpKSEk/S1l6f46ZoKipqZWXmJmampuamZaTkIyIg354cWpfOzo5NzQuGx0aFw4DAgEBAgIDBAUFBl91fJGZnaSoqKempKKZk4h5dAwOFhgaGhcSEAoAAAAAAAAAAwYLMj9BQUNJSUhJPkRRXX6PmqClp6aYlZaXmJmZmZiWk5CLh4J7dW9mOzs7OTg0MCodGxoUBQIBAgIDAwQGBwcIdXiMkpefpKSko6CZlot6dnNhZmpqamNgFxMQAAAAAAAAAAMGDDI2QEdJSUhEQ0E/SVWKjJqfo6OhoJ+UlJWWlpeWlJGOiYR/eXNrOjktHyMuMjArHB0bEwUCAgIDBAQFBgYHB3N1fIqTlpydl5WVlY18eXNqbnB0dHRzcmpeEg4AAAAAAAACBQgmKzxFRkREQzw9PEJOio6Zm6GgoKGgkJGSkpOTkpGOioaBfHVrNSwsLB8XGSMrKiEaEwwCAQIDAwQEBQUGBgcHa3R4jI2Uk5OPjod2d3VtfIKFiIiIhH5ybhUeGxoMAAAAAAQJDhIvMTM5Ozs6OTguSVKNjpucnqGgoJORj46Ojo6MioaCfXItMC4tLCofGisqJCUgDw4LAgIDAwMEBQYGBgcHBwhidXeBgoWEgnVzcGlwfoSJjpGRjIuHdXJiIR4cGRIAAAAECQwcLjc7PDw7Ojk2KS82OIuQmpudn56VkpKIiYmIh4SACQkOKCkpKigjHR0rKx0fGwYGAQECAgMEBAUGBgcHCAgICQlvcHBvc3JvbAxucoWJkpWZmJaTjIVzbSgoJBoVFQAAAAAQIy43PT08Ozk4NyokIjOKjY6RkpqUlJGRhYKBfwoJCQkJDhccGRodHh4dHBcUBAYFAgEBAgMDBAUFBgYHBwgICQkJCgpaWgoLCwsMbYGHkpaYnJyYlZGJgW5eKCQkIxgWAAAAFSIsNT09PDk4ODcpIR8dFoWJkZKSk5GKg4ALCgoKCgkJCQkNDRkZHB4eHRwGAwMGBQIBAgMDBAQFBQYGBwgICAkJCQoKCgoLCwsLWHCBiZOXmpycmZeSioRwaiYkJCMaFwAAABUgKzU8PDk3ODc0KykeGRUeH3SJin5+DAsLCwoKCgoJCQkJAwQFBgQdHRoDBgMDAgIBAgIDAwQEBQUGBwcICAkJCQoKCgoLCwsLC1txgImTl5qbm5qXk4uEcWomJSEhExEAAAIUHikzOzs5ODc0KywqJhoUFR0gHxULDAwLCwsLCgoKCQkJCQUFBQQDBAQEBAMCAgICAgICAwMEBAUGBgcHCAgJCQkKCgoKCwsLCwtacX6IkpeZmpqZl5KKg3FkJCMhHRMRAAACEx0oMTk6OTgxLzAvLS4lGBIXFwwJCQwMCwsLCgoKCgoJCQkGBQUEBAMDAgIBAQECAgICAgMDBAQFBgYHCAkKCQoLCwsLXl8LCwsLDG50h4+Xl5iXlpOOiHVuXSAgIRsTEAAAAA4YJzAyNDczLy8wLy0uJBgLCAkJCQkMDAsLCwsKCgoKCgkHBgYFBAQDAwICAQEBAQICAgIDAwQEBQYHCAkJCgoKC3Byc3Rzc3NyaQxpc4CIjJSUk5KPiIJyaVkeHRwbEQIAAAAKFBojKy4tJCQvLi0tJiIQCAgICQkJCQsMCwsLCgoKCgoJBwYGBQQEAwICAgICAgEBAQICAwMEBQUGBwgJCgoKb3V3g4SHh4R2d3VtC250goiMjYmKh4FzcGEPGxoTBgMCAAACBgsRFRcVICcnMDAvLSIbDggICAgICAgICgsLCwoKCgoICAcGBQUEAwMCAgICAgICAQECAgMDBAUGBgcICAkKanN3iY2Oj5CPjot7dW1gbXR8gYSEgnV0cGIRDQoJBgQDAgAACw4OERIUExcnJy0tLSYiDQcHCAgICAgICAgJCQoKCgkJCQgHBgUFBAMDAgICAgEBAgECAgICAgQEBQcGBwgJXHR2jJCTl5iYmJGPioJ0Z2RwcXFxcW9vbV8UDAoJBwUDAgEAAA8REhwcFxcTFhcXFw8JBwcHBwcHBwgICAgICQoJCgkKCQgIBwYFBAQDAwICAgIBAgIBAgICAgMEBAQFBgcKCml1iY+Ym5ycnp2al46Gdm4LC2pqYGZmXVkQDQ0JCAUEAgEAABUXFx4fHxcXFBUUFBMLCQcHBwcHBwcHBwcICAgLCAkICQgHCAcGBQQEAwMCAgICAQICAQICAgMCAwQEBQYHCldud4yVmZ2fn5+enJqQi3lyYgsLCwsLDAwPDw4NCQYDAwIAAAAVFx8fHx8cGxUVFBMSDwYGBgYGBgcHBwcICAgHBwcHBgYGBgYHBQUEBAQDAwMCAgICAQIBAwECAgMDBAUGBwhgcoeNl5ufoKCgoJ+blo16dWIKCgoLCwsLDAwNDAYFAgAAAAAAFRYfHh4bHBsVFRMSEg8FBgYGBgYGBwcHCAcGBgYGBgUFBQUFBAQEBAMDAwMDAgICAgIBAQEBAgIDAwQEBQcIYnOHjpebn6ChoaCempaPhXZgCgoKCgsLCwsODgsGBgAAAAAADxUVHB0dHRobFBUUEhIPBgYGBgYGBgYGCAcGBQUFBQUFBAQEBAMDAwMCAgICAQECAQEBAQEBAQICAgMEBAUGCGJzgI6YnJ+foaGfnJqSjnp2YAoKCgoKCgoKDg4MBgYAAAAAAA0SFB8gHh0eFRMUFBIQBgYGBgUFBgYFBgYFBQQEBAQEBAMDAwMCAgICAgEBAQEAAAAAAAABAQEBAgIDAwQFBgYJcHmLkZydn5+fn5uYkI14cWAJCQkKCgoKCgoNBwYFAAAAAAAAAA8PFhYbGxQTDA4MBwUFBQUFBQUFBQcEBAQEAwMDAwMDAgICAgIBAQEBAQEAAAAAAAAAAAEBAQICAwMEBAYGCW51io+Vm5ubm5qZko+Fd24KCQkJCQkJCgoJCAYFBAAAAAAAAAALDRUVGhcTCAkICQYFBQUEBAQEBAQFAwMDAwMCAgICAgICAQEBAQEBAAAAAAAAAAAAAAABAQECAgMDAwQFBQUGbYKHj5KXl5eSkI6HeXVkCggICAkJCQkJDg4LCAAAAAAAAAAAAAcREhgWCQYJCAoIBQUFBAQDAwQEAwQEAgICAgICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAQEBAQICAwMEBAQFBWhwgIeKi42MjIuFendoCAgHCAgICAgJCw4PDgkAAAAAAAAAAAAAAAYGAAADBAUIBgQEBAQDAwMDBQUDAwEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABAQECAgIDAwMEBAQEaHJ0fn6BgX9+eHJnBwgHBwcHCAgICAoPEA0IAAAAAAAAAAAAAAAAAAkLDAMDBAQEBAMDAwICAQQEAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQICAgIDAwMDAwMDcHFvb3NxcGplBQcHBgYHBwcHCAgGCwsLAwAAAAAAAAAAAAAAAAsWFxYVFQoEAwMDAwICAgECAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQICAgICAgIDAwMDAwMDAwMEBAUFBgYGBgcHBwcGBgUFBAIAAAAAAAAAAAAAAAANFhcZGRcOAwMDAgICAgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQECAgICAgICAgICAgMDAwQFBQUFBQYGBwcHBgYHBQMBAAAAAAAAAAAAAAAADhcXGRkXDwsDAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAgICAgMEBAUFBQUGBgYGBgYGBwUCAQAAAAAAAAAAAAAAABAYGxsYFw8MAwICAgEBAQEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQICAwQEBAUFBQYGBgYGCwoHAgEAAAAAAAAAAAAAAAQREhsbHB0TDAMCAgEBAQAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAwMDBAQEBAUFBgYHDhMTCgEAAAAAAAAAAAAAAAAEChIYGhobEwkCAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAwMDBAQEBQUMDxoVGhkJAgAAAAAAAAAAAAAAAAkNFxkYGREJAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgMDAwQEBAQEDxAcHBsaDg0AAAAAAAAAAAAAAAAAAAsMDQ0FAgQDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAwMDBAQEDA8XHBwbGQ8OAAAAAAAAAAAAAAAAAAAFDA8QEAwFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAEAAAEBAgICAwMDAwwXHBwcGBYTBwAAAAAAAAAAAAAAAAAEDRIUFBQSDAYDAAAAAAAAAAAAAAAEBQUFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAABAQECAgICAwIMGBwdHBsVCwYAAAAAAAAAAAAAAAAABxEVFRQUExAGBQAAAAAAAAAAAAAGBg4ODgYFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQICAgIHDBUcHRwVFAoAAAAAAAAAAAAAAAAAAAcSFhYUFBQRBgUCAAAAAAAAAAADDgsODhIRBwYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQAACAgNDhcVFQoGAAAAAAAAAAAAAAAAAAAHEhYVExQUEgYEAAAAAAAAAAAAAw4OExMTEg4HBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAABAQEAAAYGAQkKCwsGAQAAAAAAAAAAAAAAAAAABhEVFRQUFA4GBwIAAAAAAAAAAAINEBMUFxcOCAUAAAAAAAAAAAAAAAAAAAECAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgYHBwQGBgkLBgEAAAAAAAAAAAAAAAAAAAAKFRUUEw4ICwsAAAAAAAAAAAAACg4RFRgYDwgDAAAAAAAAAAAAAAAAAAACAwMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwoMDg8NBwYHCQUAAAAAAAAAAAAAAAAAAAAAAAoTExEQExMQBwYAAAAAAAAAAAAIEBUVEw0JAwQCAAAAAAAAAAAAAAAAAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgNDxETEg0FAwAAAAAAAAAAAAAAAAAAAAAAAAAABwUSEhMTEQ4MBAAAAAAAAAAABg0OEAsKBgQEAwAAAAAAAAAAAAAAAAEBAgIHBwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJEBAUFBMRCQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHERIPERENEQQAAAAAAAAAAAAAAQIAAAEDAwMAAAAAAAAAAAAAAAAAAAICBwgIAQAAAAAAAAAAAAAAAAAAAAAAAAAACgsMDBATFRQTEgkAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwoKEBERERIOAAAAAAAAAAAAAAAAAAAAAgEAAAAAAAAAAAAAAAAAAAEDBwoJCAUAAAAAAAAAAAAAAAAAAAAAAAAGCQsQEREOEhQUEw4FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALCwwMEhMQCgAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAABAwcKCw0HAAAAAAAAAAAAAAAAAAAAAAABChESEREREQ8TExIJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgsMDAwRDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECwsMBwAAAAAAAAAAAAAAAAAAAAAAAgsUFRMSEhEPDQsDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgDAwICAgECAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIBAAAAAAAAAAAAAAAAAAAAAAAAAQMExQXGBMNCwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAcKCAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBhQVFhcSDQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgQJDAsCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUSFBMQEAwCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIMDgoODgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ4OBAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABDQ8ODg0GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBQMAAAADAwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYHDw4HAwICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICQcEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwsKBQYHBwUEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDAgAACAkDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMJCggGBgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFBQYFAAEDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCwsHBwYBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEHBwYHBwUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsLCAcGAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBgYDCAgIBwgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICggHBAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgcICAgJCQkKCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUGBwcEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgKCAgICAkJCgMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcHBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAgIGCAkJBAMEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFAAAEAwICAgIJCQQDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAwEAAgICAAAAAAAAAAAAAAAAAAAAAAAAAAUEBQACBgQCAwMAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAgAAAAAAAAAAAAAAAAAAAAAAAAAFBQEAAgcGBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwUCAAEGBgUEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcFAQAAAAUFBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAABAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwcCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHCQ8NDgcHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBwoQDw8QDQsGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQIEA0QEQ0NCQACBQcHBgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEDhELDxAIAAAABAcJCgkIBgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgUECwoIBwQAAAQHCQoKCAYCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQoKCA0NCQgAAAcICQUEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPEA8OFBQIAAAAAAEAAAAAAAAFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGBgQCAAAAAAAAAAAAAAAAAAAAAAAADxAQDhgaFwUAAAAAAAAAAAEEBg0GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGCw4PCwIAAAAAAAAAAAAAAAAAAAAAAgsRDw8PCwgAAAAAAAAAAAAEBA8QDwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEDBgwPEAwBAAAAAAAAAAAAAAAAAAAAAAgLCw4TEgsDAAAAAAAAAAAABQoPEA8OAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQgICAoHAwUODAYGAQAAAAAAAAAAAAAAAAAAAAAGCgsLCgsJAAAAAAAAAAAAAAsQDwoODgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA4PFBQLCAIEBQMGBgAAAAAAAAAAAAAAAAAAAAAAAAEKCggAAAAAAAAAAAAAABkaISIeHAYCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACxETFxgXEAkBAAAABQUAAAAAAQAAAAAAAAAAAAABAQEBAQMAAAAAAAAAAAAAAAAZGyIjHhsFAAAAAwYICAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBAUFRQZGBEJAAABCQsGAgIAAQEAAAAAAAAAAAAAAQEBAQEBAAAAAAAAAAAAAAAAAAADBAMCAAAAAAYIDg8ODAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwSGBoWFRUPAAAACgoLCQICAgIBAQEBAQEBAQEBAQEBAgEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHDA8QEREOBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkNFBobSBUAAAAAAQoODgkDAgICAQEBAQEBAQEBAgIBAQICAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg0REhQTEAwDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAULDT0/Tk9PMgAAAAcKDg0JCQMCAgEBAQEBAQEBAQICAgECAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKERMUFBENBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECRIvNjdCRFJTUj86AAAFCw0MDAkDAgICAgIBAQECAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASExIRDAcBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAoSOD5BRFBUVFNDPQAPDwoLCgoJAgICAgICAQECAgICAgICAgICAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADRAQDQsDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACw8UFFFTVVRPVFRTRD0hIR4aFhAAAAICAgICAgICAgICAgICAgMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQHCgkHDhAPCgYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQgQEhNSV1lZWFFRUEQkIyIfGhYTAAACAgICAgICAgICAgIDAgMDAwQDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECg4YGRISAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAEPEBAQUVdZWVhTVU9BJSMgFBQTEgAAAAICAgICAgICAgICAwMDAwQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABRASGBkTEwoAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQgINEJGV1dVVFJFQzkXFxYWExIAAAAAAQICAgMDAwMDAwMDAwMEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEPEhYXGRkVEAAAAAAAAAAAAAAAAAAAAAAAAAMFAQEBBDJARUdHTkhHREI6FBQUDhIRAAAAAAABAgIDAwMDAwMDAwMDBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECQsREhkZFhARAAAAAAAAAAAAAAAAAAAAAAkKDggBAgUFCAsLREhIR0E/NwsLCwgAAAAAAAAAAAACAwMDAwMDAwMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQRERANDg8ZFgAAAAAAAAAAAAAAAAAAABcYHR0MAwIJCQoNDEFGRkQYMRUMDAsAAAAAAAAAAAAAAAIDAwMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBBAKDhAcFxgGAAAAAAAAAAAAAAAAABwcIiIdEw8NBQcKCw4RQkM/GBcLDAwKAAAAAAAAAAAAAAAAAgMDAwMDAwMEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBAQEBAQFCBUVHh4TCAAAAAAAAAAAAAAAAA4cIyMjJiouLy8vLiojCzo6FRQJCQsKAAAAAAAAAAAAAAAAAAACAwMDAwMEBAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMEBAQEBQ4UFB4eEw8CAAAAAAAAAAAAAAAWHSMjLDE0Nzg5OTg2MSsKAxARCAcHAAAAAAAAAAAAAAAAAAAAAgMDAwMDAwQCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwQEBAUNEBQWFhAOAgAAAAAAAAAAAAAPFBgbLjQ4PD9AQUFAPTo1LAEHCgkAAAAAAAAAAAAAAAAAAAAAAAIDAwMDBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBAQFBAsVFxYTBwUCAAAAAAAAAAAADxETGjU7P0JFRkZGRUNBOzQpDQ0JAwAAAAAAAAAAAAAAAAAAAAACAwMDBAQEAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAoLAAQFBQUEBAkUEQYGBQAAAAAAAAAAEA8NDzY8QUVJSktLS0lIRT85MA0NCQkAAAAAAAAAAAAAAAAAAAAAAwMDAwMEAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwNCwYDBAQEBAUFAgAFBgUBAAAAAAAMExcWFCI7QUdMT1BQUFBNS0hDPTQKDw8IAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoMDAsHBwcEBAQEBQUGCAQEAQAAAAADEx0dJCQ3P0VKUFNUWFhUUlBMR0A3CQwLCAAAAAAAAAAAAAAAAAAAAAADAwMDAwMDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKCwoMDAcGBAQEBQUGBwgIAQAAAAAADhodHSQjOUFIT1JZXV1cVlRSTklCOQQFCAgAAAAAAAAAAAAAAAAAAAAAAwMDAwMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoLBwkLCwQFBQUFBgkICAAAAAAAAA4bHR4eGztCSlBYW11eXVtVVE9JQwAAAQAAAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGBQsHCAUFBQUECAYAAAAAAAANHR4fHhs7Q0pPWFthYmFcVlNQSkMAAAAAAAAAAAAAAAAAAAAAAAAAAAACAwMDAwMDAwIAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAMCBwcFBQQEBAEGBQEAAAAAERsdHBsbOkJLVFlcW2FeXlZST0o2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcHBAQEBAQKCgcIAAAAABYaHB4cGzhESlNXWltgYF1UUU1GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwMDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBAMEBAQECgoICAQAAAAWGhwdHBo0QUpOV1heYGBVUU1KRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAwMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAABAQEBAcLDQoAAAAKFhoeHhsWMD5GTVRUWVpWU1BOSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIDAwMDAwMDAwAAAAAAAAAAAAAAAAAAAAAAABEWEAAAAAAAAAAAAAAAAAAAAAQEBAQHCwwKAgAADBYaHh4bGRU7P2trYl9VU1NPTkcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAwMDAwMDAwMCAAAAAAAAAAAAAAAAAAAAABUWFwAAAAAAAAAAAAAAAAAAAAADBAQDAwkGAAAAAA0WGRsbVlpbWG5wcGhkUlBPTklCAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAwMDAwMDAwICAgAAAAAAAAAAAAAAAAAAABAWFQAAAAAAAAAAAAAAAAAAAAAAAAMDAwICAQAAAAAMFRYYGVtfYWFyc3JsZEtMTEtFCgkBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgEBAQADBAEAChARFRVcYWNscnNybCMlJSUTCQoKAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAwMCAgICAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEECAgGAAEPERAPWmF0dHJycGliXlYKBwoLCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAwMDAgICAgIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBDBESDQMAFRkZcHV4eXl2bnFlZGBYCwsJCwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAwICAgICAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAChAUExAEBxodHXB2eXp5d3FyZGRfWAkIBwQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAgICAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARFRIMBBonKVJdYnd5eHVyYWFhWgoKCgcFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAgMDAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEBERDgcbJypOWl9iYmFjY2ENBwkKCgoEAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIDAwICAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBkaFxcMExwiMS8mIRlfYmJgCAkJCgkIBQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgICAgIBAQEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABEZGRcXCxMbIjAtJh8TWl5eWw8OCgcGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAgICAQEAAAAAAAAAAAAAAAAAAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsWFxQWEQ8AExkaJSYiCRBWVRcYEwsDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQICAQEBAAAAAAAAAAAAAAAAAAIDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEDxAVFhEOABkbIiIfIRcbHB4eHhkIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAUFCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkMDBEQAAAcIyIkJCAaLjgjIyMdAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAABAQUGCwsKAAAAAAAAAAAAAAAAAAAAAAAAAAQGCQkIAgAAHyMkIyMjLD85JiYlHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEGDA4LCwUAAAAAAAAAAAAAAAAAAAAAAAIIDA0MCgUAAB0jJSMiIz4/JicmJB0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBhAQEBAGAgAAAAAAAAAAAAAAAAAAAAAGDQ8PDgsGAAAdIyUjJD9AIycnJCMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcOEA8PBwAAAAAAAAAAAAAAAAAAAAAACg8QEA4MBgAAERofHyQ/PyMlJSQhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJDAwNDQcAAAAAAAAAAAAAAAAAAAAABAwPEA8MCwQAAAAXHh4XNh4hIiIiHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwwLDA0AAAAAAAAAAAAAAAAAAAAAAAUNDw8ODAoAAAAAAA0REhMaHR0dHxQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCw0ODQsHAAAAAAAHDxISExoaGxsKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgYJCQYGAAAAAAAABQ8TFBMWFxcWCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKBAQCAAAAAAAAAAMOExQTISEaFA0DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYMDAwFAAAAAAAAAAABDhIaICEjJBwUBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDA0NDQMAAAAAAAAAAA0SGiAnKiYmIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQ4REAkDAAAAAAAAAAAFEhsjKCklJiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkKDQ0LBgAAAAAAAAAAAA4bIyYmKCkeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAUNDAAAAAAAAAAAAAAEFRwfJicnJQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGGhcUAAAAAAAAAAAAAAAAABEcHSMiIyIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbHCAbDAAAAAAAAAAAAAAAAAAAAA4ZGBEGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAaICEeAAAAAAAAAAAAAAAAAAAAAAACBgkIAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGxcAAAAAAAAAAAAAAAAAAAAAAAAAAAEGCAkKCQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgIBAAAAAAAAAAAAAAAAAAAAAAAAAAABBwsNDg0LAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCQgFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAQgMDg4NDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALDAwLCAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAHDA0LDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKDA0NDAgDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwoMDQ0LBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCgwNDQwGAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAADCQsLCQUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQkLDAwLBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQDAAAAAAAAAAAAAAgSDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMHCQkJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBQUFAgAAAA4bGgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwQDAwQFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwYHBwMAAAkcHBsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMEBAICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMGCQkAAAEVHR0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBAQFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgoKCAICGBcFBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBQUDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQKCgkDAgcLDAsIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQkJBwYJDxAQDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEHCQkICRAREREAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwgIBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQkKCw0QERERDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIICAcEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHCQ0ODw8REAsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAcIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgMDhEREA4KAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQwQERANCAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoLCgcDAAAAAAAAAAQFBQQFAQIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQcHCQoIBRgaAwMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMHDQwPICQiGgMDAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCAwMEiYlHAcGAwAAAAAAAAAABwcFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwcNDSMkBwkJCQcCAAAAAAAAAwcKCQMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADCQoiAwUJCQkHAgAAAAAAAAIICgkFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCAkIBgIAAAAAAAACCAgLCQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwNDQ4ODQ0LAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDQ0ODg0NDQ0NAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACw0NDQ0NDQ0NDQ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDA0NDQ0NDQ0ODgAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgAAAAAADA0NDg4OAAABGBcKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQ4ODgcTIyUXFhgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAODw4PDyUmHhYYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAw4JERMgHQgQDAMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACRETIBwJAwMEBAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcNDg8OCQQDBAQDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoMDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwoHCAcBAgMDAwMDAwQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANDQ0NDAAAAAAAAAAAAAAAAAAAAAAAAAAABQ0LAgQBAQEBAgMDBAQEBQQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQ0NDQkAAAAAAAAAAAAAAAAAAAAAAAAAAAQJCgIEAgEBAQMFBgYGBAQEAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDQ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAABQQBAgEBAQMNEhMUExELBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwNDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQEGBgENFxsdHh4cFg0EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDQ0MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBBQUFEhocHiAgIBgRBAAEAwABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBCAkJBRQZGxweICAbEAMFCAcICgoKCA0WFgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0MDAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQgJCQcUFxgZHB8fHQ8DBQcHCwwMDAsfGBUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANDA0LAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEECQ0NEhYWFxodHhYLBQcJCAoMDBgYHBcNDQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQDDAwNDQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQoNDRAVFhcYGxoPBAUHCQgJDAwYGBQNDQICAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICCg0NDAwNDQ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEJDA0NEBUXGBgTCAICAwYHCAwMDAoLDwcHCAgFAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBA0REREPDQ0NCwAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQECBQcHCAwSFhYUCgIBAQcPEREOBwcFBwIIDxAQDQcCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAYNEhIRDw0NDQkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQwKBAcHCg0MBQECAQEIERMSEAwECAcEDBEUFBQNBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQYGDREREQ8KCgkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQoQEg8MBQYBAgECAQECCBEUExAMBwwKCg0RExUVEQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwUICgwODw8MCggAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQkSEhEREQUBAQEBAgIBDgkXFBQQDAcKCgoNDxETExMKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgUGBwoHCwsLCgoJCQkGAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAEKEBEOEA8JAQIBAQECDRobFxkSEAgGCQoIDA0QERERCAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABMTBg8RBwcGBgoKCAoKCAkJBgAAAAAAAAAAAAAAAAAAAAAAAAABCg8REBAPAQEBAQEBARgXICAbBwcEAQQCAgsNEBEPCgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQSEg0PDgkKCAUCAQEICQcKCQgCAAAAAAAAAAAAAAAAAAAAAAAAAAEEDQ4NCgEBAQEBAQICFCEhCQECAQEBAQECCgsLCAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEEhELDAoJCQcCAQAAAAAFCQkIAgEBAgICAQAAAAAAAAAAAAAAAAAAAAEHBwEBAQEBBQsODQwMEAEBAQEBAQEBAQECBQUBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAYRERARDAMCAgIBAAAAAAEDCxcREQoMCwkDAAAAAAAAAAAAAAAAAAABAQEBAQEBAg4REBAOEQYBAQEBAQEBAQEBAQICAQIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFEhESEQQEAwMDAgICAgEAABQVFRANDQsJBAAAAAAAAAAAAAAAAAAAAAABAQEBAQUQERAQCgUBAQEBAQEBAQEBAQEBAgICAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECBAUFBQUEBAMDAwMDAgICAgIVExgNDQ0LCQQAAAAAAAAAAAAAAAAAAAABAQEBAQEEDhAQDwgBAQEBAQEBAQEBAQEBAQECAQEGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBAYGBgUFBQQEBAQDAwMCAgICAgIKCgkLCggGBQAAAAAAAAAAAAAAAAABAQEBAQEGBQoODw8IAQEBAQEBAQEBAQEBAQEBAQIBDgwKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgcHBgYGBgUFBQQEBAMDAwMDAwMDAwMDAQIBBgUDAAAAAAAAAAAAAAAAAQEBAQEDBwcHBggIAgEBAQEBAQEBAQEBAQEBAQEBCg0NCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIBwYGBgYFBAQEBAMDAwMDAwMDAwMDAwMDAQcHAwAAAAAAAAAAAAAAAAEBAQEBAQYICQYBAQEBAQEBAQEBAQEBAQEBAQEBAQwMDgoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgJCAcGBgYGBgYGBgUFBgUEAwMDBAQEAwMDAwMEBgEBAQEAAQEBAQEAAAEBAQEBAQEHCAgGAQEBAQEBAQEBAQEBAQEBAQEBAQECBQYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkJCQgHBwgJCQkJCA8GCAgIBwYGBQYFBAQEBAQEBAMCAQEBAQEBAQEBAQEBAQEBAQEBBgcHAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYJCQkHCAkUCh8KChMRCwwMDg8ODgkJCQcEBAQEBAQEBAEBAQEBAQEBAQEBAQEBAQEBAQECAgEBAQEBAQEBAQEBAgEBAQEBAQEBAQEBCggAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCQkHCQokJB0fDgoREBQUFBkZFxUTExENDAkEBAQEBAQEAQEBAQEBAQEBAQEBAQEBAQEBAgEBAQEBAQEBAQIBAgIBAQEBAQEBAQEBCAkIAAAAAAAAAAAAAAAAAAAAAAAAAAAICgkICAoLIyQfHBAOFxsbHB0eHh4eHhwYFhMODQ0JBQUFBAQBAQEBAQEBAQEBAQEBAQEBAQcHAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQUHBgIAAAAAAAAAAAAAAAAAAAAAAAAACQoJCAocFh0dLREVGyEnJyQmJycnIyMhHx4bExAQDwUFBQUEBAEBAQEBAQEBAQEBAQEBAQEHBwEBAQEBAQEBAQEBAQEBAQEBAQEBAQMMDAkCAAAAAAAAAAAAAAAAAAAAAAAABAoKCAkLHBofHS0sHSQsLi8vMDEwLysqJyUfHRoYFBAMBQUFBAQEAQEBAQEBAQEBAQEBAQEBBAMBAQEBAQICAQEBAQEBAQEBAQEBAQEHDA0MBAAAAAAAAAAAAAAAAAAAAAAAAAoKCggKGhseLjIyLy4zNDQ0NDQ1NTQzMCwqJCEhHRgTDAcGBQUEBAQBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBwwNDAMAAAAAAAAAAAAAAAAAAAAAAAAKCgoJHR8gLC0zMzg4LzY2NjU1NTU1NDQyLSgoJyEcGBMIBwUFBQQEAgIBAQEBAQEBAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQUMDAsCAAAAAAAAAAAAAAAAAAAAAAAACgoICh0nKSsxLTI3Ojs9QUFAOz8+OTc0MzExMC0lIR0XDQcEBQUEBAQCAgEBAQEBAQECAQECAgICAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgMDAAAAAAAAAAAAAAAAAAAAAAAAAQoKCCEgJiYrMTQ8QkVGSEhJSEhIREE9Ojc5OTYvKyUjGhEFBAUFBQQEAQEBAQEBAQEBAgIBAgIBAgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEEBAEBAAAAAAAAAAAAAAAAAAAAAAcKCgkYGh8rMzs+QExNTU1KSk1OTk1NRj44Ojo4Ly8rJRoQCgcGBQUFBQQBAQEBAQEBAQEBAgICAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBwcAAAAAAAAAAAAAAAAAAAAAAAAFCgkUGxwnMTxAR0xOTk5OTUtQUFBPTk1BQDw5OTcwKyUZEAoICQcFBQUEAgIBAQICAgECAgICAgECAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQcHAAEBAAAAAAAAAAAAAAAAAAAEBwkJGRseKzdBSU9QUE9PT05PUFFRUVBOTUdBPzw8Ni4mHBIKDwgHBQUFBAMCAQECAgICAgICAgIBAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQEHCAYAAAAAAAAAAAAAAAAAAAADBwcJCQ4eKjM7SVBRUVFRUVJUVVVVVFJRUVFRSUhBPDkwJR0THBwWCwoFBQQEAQEBAQEBAgICAgEBAQICAQEBAQECAgIBAQEBAQEBAQEBAQEBBwgGAAAAAAAAAAAAAAAAAAAABQcHCAgWJTI9P0pRUVJUWFxeXF1dXVtYVVJSUklJRjw5LichGRsbFw0MBQUEBAICAgIBAQECAgIBAgIBAgIBAQEBAgICAQEBAQEBAQEBAQECAgYHBQAAAAAAAAAAAAAAAAAAAAUHBwcJGio4Pj9GUVJSWWBmaGhnaGZkYVxXU1JKSUM+NjApJhoYGBgNDAUFBAQCAgICAgICAgICAgICAgICAQEBAgIBAQEBAQEBAQEBAQEBAgIBAAAAAAAAAAAAAAAAAAAAAAAGBwcHCR0uPD8+QUlSWV5obGxub25ta2pjW1dOSkpJRDwxKSYaGRANDQsFBAQEAgICAQICAgIBAQICAgIBAgIBAQICAgEBAQEBAQEBAQEBAQICAQAAAAAAAAAAAAAAAAAAAAAABgcHBxAfLjxAQEZPWGFpbG5wcG9ubmxramJYUU1KSUU8MysjFAceHhsHBAQEBAICAQECAgICAQECAgICAQICAgEBAQEBAQEBAQEBAQEBAgICAQEAAAAAAAAAAAAAAAAAAAAAAAcHBwgTIy8/QEFIU11mb3BxcXBtY2Zqa2poXVROSUlFPjYrGxIgIB4bFQQEBAQBAgIBAgEBAgEBAQICAQECAwIBAQEBAQEBAQEBAQECAgIDAwEBAQAAAAAAAAAAAAAAAAAAAAAHBwgIEyQvP0BBS1VfaXBwcXFpX1xcX2lqaWFVUklIRj0wJhkeICAUFhYLBAQDBwYCAgIBAQEBAQEBAQEBAgMBAQEBAQEBAQEBAQECAQICAgICAQEMAAAAAAAAAAAAAAAAAAAABwcICBAjLz9AQExWYGlxcXBvYV5bWlphaWljVlJNSEA2MzIuJiAZEBERDQQEBAcGAgICAgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgECAwMMDAwAAAAAAAAAAAAAAAAAAAYHCAgKHjI8QEBLVmBpcXFwZ15cW1pYXmhoZFZSTUU7Ozs6OC8eGRESEhEEAwMCAgICAgIBAQEBAQEBAQEAAQEBAQEBAQEBAQEBAQICAgICBAcGDQsLAAAAAAAAAAAAAAAAAAABBwkJCiE2PD0/RFFcZWpwcGZdW1paWF5oaGNXUEpEP0BAQD00GxcREhIQBAMDAgECAQECAgEBAQEBAQEBAQEBAgECAQEBAQEBAQICAgICAQYHBwwLCAAAAAAAAAAAAAAAAAAAAAgJCQogNjw9P0ROVV5sb29sXlpaWFtkZ2dgVk1FQ0NEREM/NRcWDw4RBAMDAwIBAgICAgIBAQEBAQEBAQEBAQICAgIBAgICAgICAgMCAQEGDg4QDgwAAAAAAAAAAAAAAAAAAAAJCQoKHTM8PUNETFllbW5ubWVeW1xjZ2dmX1VMRUVFRkZFQDUGBgQFBQQDAwQHBwQCAgEBAQEBAQEBAQEBAQABAQICAgMGBgQDAhUREQEBBw8QEA4NBwAAAAAAAAAAAAAAAAAACQkKChYvQkZGRU5ZZGxtbW1raWRnZ2dmY2FUSkhISElJRUAGBgYGBQQEAwMEBwgEAQEBAQEBAQEBAQEBAQEAAQEBAgoRExIRDg4VERAJAgYPEBAPDgcAAAAAAAAAAAAAAAAAAAkKCgohNkZHRkZNWWFqbW1sa2ppZ2dnZGJgVEdJSktLSUQ/BgYGBgUEBAMDAgcHAQEBAQEBAQEBAQEAAAAAAAAFDQYOGBgWExISGR4VFAYFCQ4PDg4BAAAAAAAAAAAAAAAAAAAJCgsLIzdGR0dGS1dbZGtsaWlpaGdmZGRiVU1ISktMTEpDPQYGBgYFBAQDAgICAQEBAQEBAQEBAQEBAAAAAAAABQ0KEhgYFhMQFxgdEgYGBgcJCQkBAAAAAAAAAAAAAAAAAAAACgsLCx8yQ0dHR0hOVlxiZWhoZ2VkY2NjXlBBRkpLTE5LQDoGBgYFBQQEAwICAgEBAQEBAQEBAQAAAAAAAAAAAAYKBBQZGRcVFBcWCwUHBgYHBwUBAQAAAAAAAAAAAAAAAAAAAAoLCwsWKz1HR0dGSVBTVV1iZWVkZGNiV1VKQUVIS0xOSzszBgYGBQQEAwICAgIBAQIBAQEBAQAAAAAAAAAAAAAAAwMTGBkYFRQMBQAAAAEFBwcFAQEAAAAAAAAAAAAAAAAAAAAKCgsLDyE0PkBFRUZISE1UVFhZXVxdW0dHQUFCRUlMS0k1CgYFBQQEBAMDAgICAQwLCQEBAAAAAAAAAAAAAAAAAAABDxIYGBMQCgEAAAAAAwYGBgUBAAAAAAAAAAAAAAAAAAAAAggKCg8YMT4/RUZGRkZHTFBRT09SUU1CQj4+Oz49Pz44KwkFBQUEBAQDAwICAQEJDAsAAAAAAAAAAAAAAAAAAAAAAAQKDg0KCQIAAAAAAAYGBgYGBAAAAAAAAAAAAAAAAAAAAAABAgcJGC0+Pz9ERD4+QURGRENFSUNCQkBDNi8wMDAuIBYPBQUEBAQDAwICAgICDA0NAAAAAAAAAAAAAAAAAAAAAAAABAYFBQQAAAABAgIHBwcHBgUAAAAAAAAAAAAAAAAAAAAAAQIGCA4gMD0/Pz8+PTg8PTU3OjwvQ0NARTYoHR8fGwoRDgUEBAQDAwMCAgINFhoaFQwAAAAAAAAAAAAAAAAAAAAAAAMGBQcFAAAAAQICCAgIBwYFAAAAAAAAAAAAAAAAAAAAAAICBggKFCMtOz9APzk3NjUwMTEvLS08PC8nHxsaGREMDAUFBQQEBQYCAwMKGBoaGhgQAAAAAAAAAAAAAAAAAAAAAAAAAAUGBAAAAAACAQkJCAgHBgAAAAAAAAAAAAAAAAAAAAABAgMHCQsUIyk1Nzo6ODY1LjEwLy4tOzsqJxgaGhkRCwwFBQUEAwcHBQUFExgZGRoaFQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIHBwUJCQkIBwYAAAAAAAAAAAAAAAAAAAAAAAECCAkJDRchJSU0ODg2Li0wMC8uLSonJR8XGhkYFAoFBQUEBAMEBgcICBQVFhgaGhUBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBwcGCgoKCQgGAAAAAAAAAAAAAAAAAAAAAAAAAAgJCQgKDhcZIykxJCoqJSsuLiQcGxkMFRgZGRUMBQUEBAQCAgUHCAoTExQVGBgKAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgcHBgoKCgkHAAAAAAAAAAAAAAAAAAAAAAAAAAAGCQoKCQoOFBYPDwwOEhMYHB0WDxAIBxASFRURBAUEBAQDAgIBAQMKERISExUTAwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAgcICAYCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUKCgoLCwsLCwoIDAwMDA0dHRgZDg0GBgUGBwMEBAQDAwEBAQEKCxARERISDQIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAQODQsICAgHBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQMLDQ0NDAwMCQoLCwwMGBsgHg4NBgYEBAQEBAQEAwMBAQECEhAQDw8NCwMBAQkIDQAAAAAAAAAAAAAAAAAAAAAAAAALCxELCQgIBwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ0NDQ0NDAoJCgoMDBoYISAODQUFBQUFBAQEAwMDAQABDhEREBAPBgUEAQAVEQ4AAAAAAAAAAAAAAAAAAAAAAAAACgoRBwkICAcIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCgoKCgkICgoOEhUKBgYGBQYFBQQDAwMCAgEAARAREA4PDwYGBgISERgXBAAAAAAAAAAAAAAAAAAAAAAAAAAGAAcKCQkICAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCgoKCQgICAcHBwcHBgYLDg0JAgMDAgIBAQEKEBAPDgkEBgUACBQTDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAgHCA4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoKCgoICAgICAcHBwcGDQ8NCwoQEQIBAQEAAA0ODg4HAAAAAAAUCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCAcFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgoKCgoKCgoICAgHBwsODQsUERAMAQEAAAAHBwYGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQDAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCgoKCgsLCgoIBwkJCwoKDxYVAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAoLCwsKCQoKCQcBAA8JAgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCAgKCgcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAQGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMBwkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwMBAAsKEhEHAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEFCQoJBgMLCgkGBgYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgIECQwMDAkGBAALBgYGAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgICBQoMDQ0MCgcABQYGBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgICAgMIDA0ODQwFAAICBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgAAAQoODg0MAgAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADDQ0NCgAADQoEAgIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFBQIABgwKBAQDAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgHAAMEAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],Rn=28,xA=[0,0,6.5],mx=[2.9,2.17,2.86],St=([s,e],t)=>[s+xA[t],e+t*Rn],ps=s=>Math.min(2,Math.max(0,Math.round(s/Rn))),zd=[2,7.18],pn=[{home:[-2.6,-1.55],friend:[-1.55,5.7],yaw:[-1.56,.24],center:[0,1],arch:[-5.75,1.1],gate:[-1.55,7.65],names:["Garden","Garden"],lamps:[[1.2,1.1],[2.32,1.1]],points:[[-1.25,-.7],[-.1,-1.37],[1.62,-1.43],[-2.45,1.5],[.35,2.7],[-1.94,4.03],[-4.82,-.7],[-.86,1.13]]},{home:[-2.22,-5.87],friend:[3,3.97],yaw:[-2.64,.28],center:[-.65,-3.55],arch:[3.03,6.68],gate:[3.48,8.46],entry:[-1.48,-7.55],names:["Coral","Inlet","Cove"],lamps:[[5.63,-1.21],[2.78,1.74],[-1.62,-6.4]],points:[[-.98,-5.38],[-.68,-3.15],[-.45,-1.18],[1.15,.51],[2.78,2.46],[3.18,4.1],[-1.9,-6.75],[4.19,2.65],[6.45,2.08],[7.8,.28],[7.33,1.68],[3.05,5.43]]},{home:[.08,-1.96],friend:[-3.6,-5.2],yaw:[2.87,-2.78],center:[-2.2,-2.65],arch:[.06,4.99],entry:[-5.68,-8.04],names:["Basalt","Ridge","Bend","Pass"],lamps:[[-5.8,.42],[-.9,3.35],[-.25,-2.14],[-4.9,-6.9]],points:[[-1.65,-1.15],[-2.37,1.04],[-1.23,2.64],[-3.31,-3.83],[-4.4,-6],[-2.65,-3.5],[-.32,-1.33],[-3.1,-.84],[-4.11,-.66],[-5.7,1.66],[-2.14,.16],[.2,3.55],[-.7,4.7],[-3.85,-5.17],[-4.99,.68],[-1.9,1.93]]}],gx=([s,e])=>[s-.21,e+.52],qi=pn.slice(0,2).map(({gate:s},e)=>[St(s,e),St(pn[e+1].entry,e+1)]),Rx=dx.map(Lc),kx=px.map(Lc);function Gx(s,e,t,n,i){const A=ps(e),r=A===2?-1:1,o=Math.sin(t),a=Math.cos(t);for(let l=.85;l<n+.32;l+=.12){const c=Math.floor((10+r*(s-xA[A]+o*l))*5),h=Math.floor((10+r*(e-A*Rn+a*l))*5);if(!(c<0||h<0||c>=100||h>=100)&&kx[A][h*100+c]/40>.82+(i-.94)*l/n)return Math.max(1.65,l-.34)}return n}function Lc(s){return Uint8Array.from(atob(s),e=>e.charCodeAt(0))}const xx=Lc(fx);function _x(s,e){const t=Math.round((e+10)*10)*200+Math.round((s+10)*10);return!!(xx[t>>3]&128>>t%8)}function Qd(s,e,t){const n=s===2?-1:1,i=(n*e+10)*5,A=(n*t+10)*5,r=Math.floor(i),o=Math.floor(A),a=r+o*100,l=i-r,c=A-o,h=Rx[s];return r<0||o<0||r>98||o>98?0:((1-c)*((1-l)*h[a]+l*h[a+1])+c*((1-l)*h[a+100]+l*h[a+101])-100)/100}const Xd=s=>qi[s].map(([e,t],n)=>Qd(s+n,e-xA[s+n],t-(s+n)*Rn)+.055),Du=qi.map((s,e)=>Xd(e));function Js(s,e){for(let n=0;n<2;n++){const[[i,A],[r,o]]=qi[n],a=(e-A)/(o-A);if(a>=0&&a<=1&&Math.abs(s-i-(r-i)*a)<1.35)return Du[n][0]*(1-a)+Du[n][1]*a}const t=ps(e);return Qd(t,s-xA[t],e-t*Rn)}const ko=[[[-1.55,7.65],[-1.6,5.2],[-1.3,2.5],[0,1],[-2,-1],[-5.75,1.1],[1.9,1.8]],[[-1.48,-7.55],[-.76,-5.4],[-.68,-2],[-.36,-.66],[.26,.05],[1.65,.78],[2.47,1.64],[2.9,2.78],[3.04,4.95],[3.48,8.46]],[[-5.68,-8.04],[-4.4,-6],[-3.08,-4.36],[-2,-1.5],[-1.43,1.38],[-.47,3.58],[.32,5.12]]],Kl=[[],[[[2.92,3.5],[3.67,3.1],[4.34,2.64],[5.28,2.31],[6.47,2.09],[7.34,1.68],[7.85,.95],[7.9,.15],[7.18,-.48],[6.14,-.48]],[[-.76,-5.4],[-2.22,-5.87]]],[[[-1.95,-1.35],[-.15,-1.56],[.08,-1.96]],[[-2.1,-1],[-4.6,-.65],[-5.18,.8]]]];function Vs(s,e,t,n,i){const A=n[0]-t[0],r=n[1]-t[1],o=s-t[0],a=e-t[1],l=Math.max(0,Math.min(1,(o*A+a*r)/(A*A+r*r||1)));return(o-A*l)**2+(a-r*l)**2<=i*i}const ro=(s,e,t,n)=>t.some((i,A)=>A&&Vs(s,e,t[A-1],i,n));function Oc(s,e,t,n=!1){for(let A=0;A<t;A++)if(Vs(s,e,...qi[A],.83))return!0;const i=ps(e);return i>t?!1:(s-=xA[i],e-=i*Rn,i===0?Math.hypot((s+.42)/6.19,(e-.86)/5.36)<1&&e>=-2.18&&Math.hypot(s-4.54,e-.02)>1.86&&Math.hypot(s+3.94,e-3.68)>.83&&Math.hypot(s-.36,e-3.96)>.58||Vs(s,e,[-1.55,4.9],ko[0][0],.99)||Vs(s,e,[-4.1,.85],pn[0].arch,.75):i===1?_x(s,e)?!1:ro(s,e,ko[1],.53)||ro(s,e,Kl[1][0],.36)||Math.hypot(s+1.32,e+6.65)<1.55||Math.hypot(s-6.12,e+.54)<1.57||Vs(s,e,[3,7.3],[3.5,8.46],.79):ro(s,e,ko[2],1.05)||Kl[2].some(A=>ro(s,e,A,.65))||Math.hypot((s+5.16)/1.62,(e-.81)/2.45)<1||n&&(Vs(s,e,[.32,5.12],zd,1.03)||Math.hypot(s-2,e-7.18)<1.61))}function Nu(s,e,t,n=!1){const i=Math.ceil(Math.hypot(e[0]-s[0],e[1]-s[1])/.05);for(let A=1;A<=i;A++)if(!Oc(s[0]+(e[0]-s[0])*A/i,s[1]+(e[1]-s[1])*A/i,t,n))return!1;return!0}const Zx=ko.map((s,e)=>[...s,...Kl[e].flat(),pn[e].center,pn[e].arch].map(t=>St(t,e))),vx=(s,e)=>Math.hypot(s[0]-e[0],s[1]-e[1]);function Mx(s,e,t,n=!1){const i=ps(s[1]),A=ps(e[1]);if(i===A||Math.abs(s[1]-i*Rn)>8.45)return Va(s,e,t,n);const r=[],o=Math.sign(A-i);for(let l=i;l!==A;l+=o){const c=qi[Math.min(l,l+o)];if(!c||Math.max(l,l+o)>t)return[];const[h,u]=o===1?c:[c[1],c[0]],d=Va(s,h,t,n);if(!d.length)return[];r.push(...d,u),s=u}const a=Va(s,e,t,n);return a.length?[...r,...a]:[]}function Va(s,e,t,n){if(!Oc(...e,t,n))return[];if(Nu(s,e,t,n))return[e];const i=[s,e,...Zx.slice(0,t+1).flat()],A=i.map(()=>1/0),r=[],o=new Set;for(A[0]=0;;){let l=-1;for(let c=0;c<i.length;c++)!o.has(c)&&Number.isFinite(A[c])&&(l<0||A[c]<A[l])&&(l=c);if(l<0)return[];if(l===1)break;o.add(l);for(let c=1;c<i.length;c++){const h=A[l]+vx(i[l],i[c]);!o.has(c)&&h<A[c]&&Nu(i[l],i[c],t,n)&&(A[c]=h,r[c]=l)}}const a=[];for(let l=1;l;l=r[l])a.unshift(i[l]);return a}const $n=[-76,28],Zi=5.4;function Vc(s,e){const t=e-$n[1],n=$n[0]-s;return(t/4.19)**2+((n-.05)/2.29)**2<=1||Math.abs(t)<1.06&&n>=0&&n<=3.45}const Ex=[{name:"Seal",island:1,at:[-2.03,-2.08],height:.36,yaw:2.44,swim:!0},{name:"Hermit crab",island:1,at:[3.64,3.13],height:.34,yaw:-1.08},{name:"Sea turtle",island:1,at:[1.06,-2.22],height:.335,yaw:-2.2,swim:!0},{name:"Ember tortoise",island:2,at:[-3.04,-.05],height:.395,yaw:-2.63}];function yx(s,e,t){const n=new Ud(new b,new b(0,-1,0)),i=new Bc(.98,1,56),A=new gs(1,1),r=Ex.map(({name:a,island:l,at:c,height:h,yaw:u,swim:d},m)=>{const g=e[m],p=new kn().setFromObject(g,!0),f=h/(p.max.y-p.min.y),[k,G]=St(c,l),x=new ct,Z=Js(k,G),E=t[l];E.updateWorldMatrix(!0,!0),n.ray.origin.set(k,s.position.y+Z+.56,G);const S=n.intersectObject(E,!0)[0],T=S?S.point.y-s.position.y:Z;x.position.set(k,T,G),x.rotation.y=u,x.name=a,g.scale.setScalar(f),g.position.set(-(p.max.x+p.min.x)*.5*f,-p.min.y*f-(d?.066:.009),-(p.max.z+p.min.z)*.5*f),x.add(g),s.add(x);const _=[];if(d)for(let v=0;v<2;v++){const w=new ze(i,new It({color:12713974,transparent:!0,depthWrite:!1,side:Cn}));w.rotation.x=-Math.PI/2,w.position.y=.026,_.push(w),x.add(w)}else{const v=new Ut({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.12,.06,.04,.37*(1.-smoothstep(.08,.5,length(p))));}"}),w=new ze(A,v);w.scale.set((p.max.x-p.min.x)*f*1.22,(p.max.z-p.min.z)*f*1.12,1),w.position.y=.017,w.rotation.x=-Math.PI/2,x.add(w)}return{model:g,pivot:x,x:k,baseY:g.position.y,z:G,yaw:u,water:_,swim:d}});let o=0;return function(l,c){l&&(o+=l,r.forEach(({model:h,pivot:u,x:d,baseY:m,z:g,yaw:p,water:f,swim:k},G)=>{const x=o+G*2.7,Z=c.x-d,E=c.z-g,S=1-Bn.smoothstep(Math.hypot(Z,E),1.6,4.2),T=p+.19*Math.sin(x*.83),_=Math.atan2(Z,E)-T,w=T+S*Math.atan2(Math.sin(_),Math.cos(_))-u.rotation.y;u.rotation.y+=Math.atan2(Math.sin(w),Math.cos(w))*(1-Math.exp(-l*2.6)),h.rotation.x=.033*Math.sin(x*2.1)+S*.055*Math.sin(x*3.2),k&&(u.position.x=d+.14*Math.sin(x*.65),u.position.z=g+.11*Math.cos(x*.81),h.position.y=m+.023*Math.sin(x*1.83),f.forEach((N,C)=>{const B=(x*.42+C*.5)%1;N.scale.setScalar(.29+.34*B),N.material.opacity=.6*Math.sin(B*Math.PI)}))}))}}const FA=new b;function bn(s,e,t,n,i,A){const r=2*Math.PI*i/4,o=Math.max(A-2*i,0),a=Math.PI/4;FA.copy(e),FA[n]=0,FA.normalize();const l=.5*r/(r+o),c=1-FA.angleTo(s)/a;return Math.sign(FA[t])===1?c*l:o/(r+o)+l+l*(1-c)}class Qo extends Ci{constructor(e=1,t=1,n=1,i=2,A=.1){const r=i*2+1;if(A=Math.min(e/2,t/2,n/2,A),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:A},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new b,l=new b,c=new b(e,t,n).divideScalar(2).subScalar(A),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,g=new b,p=.5/r;for(let f=0,k=0;f<h.length;f+=3,k+=2)switch(a.fromArray(h,f),l.copy(a),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[f+0]=c.x*Math.sign(a.x)+l.x*A,h[f+1]=c.y*Math.sign(a.y)+l.y*A,h[f+2]=c.z*Math.sign(a.z)+l.z*A,u[f+0]=l.x,u[f+1]=l.y,u[f+2]=l.z,Math.floor(f/m)){case 0:g.set(1,0,0),d[k+0]=bn(g,l,"z","y",A,n),d[k+1]=1-bn(g,l,"y","z",A,t);break;case 1:g.set(-1,0,0),d[k+0]=1-bn(g,l,"z","y",A,n),d[k+1]=1-bn(g,l,"y","z",A,t);break;case 2:g.set(0,1,0),d[k+0]=1-bn(g,l,"x","z",A,e),d[k+1]=bn(g,l,"z","x",A,n);break;case 3:g.set(0,-1,0),d[k+0]=1-bn(g,l,"x","z",A,e),d[k+1]=1-bn(g,l,"z","x",A,n);break;case 4:g.set(0,0,1),d[k+0]=1-bn(g,l,"x","y",A,e),d[k+1]=1-bn(g,l,"y","x",A,t);break;case 5:g.set(0,0,-1),d[k+0]=bn(g,l,"x","y",A,e),d[k+1]=1-bn(g,l,"y","x",A,t);break}}static fromJSON(e){return new Qo(e.width,e.height,e.depth,e.segments,e.radius)}}const Wa=["01_Tiny_Seal_2K.glb","02_Tiny_Hermit_Crab_2K.glb","03_Tiny_Sea_Turtle_2K.glb","04_Tiny_Ember_Tortoise_2K.glb","05_Coral_Entry_Arch_2K.glb","06_Basalt_Entry_Arch_2K.glb","07_Coral_Rest_Seat_2K.glb","08_Basalt_Rest_Seat_2K.glb","09_Coral_Reef_Cluster_2K.glb","10_Basalt_Mineral_Cluster_2K.glb","11_Home_Island_Refined_180k_4K.glb","Ember_Caldera_150k_4K_PBR.glb","Seabreeze_Atoll_120k_4K_Textured.glb"],Sx=new Mt({color:10052930,roughness:.9}),bx=new Mt({color:12157528,roughness:.9}),Wc=new Mt({color:8409142,roughness:.86}),Yd=new Mt({color:11830088,metalness:.24,roughness:.5}),wx=new Mt({color:8610884}),Jd=new It({color:new xe(2.1,1.25,.44)}),Hc=new gn(.084,12,8),Tx=new Qo(2.26,.16,.465,2,.045),jd=new Ki(.055,.078,.89,10),Cx=new Ki(.094,.094,.064,12);function Ei(s,e,t,n,i,A){const r=new ze(e,t);return r.position.set(n,i,A),s.add(r),r}function Kd(s,e,t,n,i,A){const r=e.clone().lerp(t,.5);r.y-=n;const o=new Oo([e,r,t]);Ei(s,new _r(o,14,.018,6,!1),wx,0,0,0);for(let a=1;a<=i;a++){const l=o.getPoint(a/(i+1));Ei(s,Hc,A,l.x,l.y-.066,l.z).scale.setScalar(.74)}}function Bx(s,e,t){e.forEach((n,i)=>{Ei(s,jd,Wc,n.x,n.y-.38,n.z),Ei(s,Cx,Yd,n.x,n.y+.07,n.z),Ei(s,Hc,t,n.x,n.y+.17,n.z),i&&Kd(s,e[i-1],n,.17,2,t)})}function Ix(s,e,t){const n=new ct;s.add(n);const i=t-e,A=Math.ceil(i/.48);for(let r=0;r<A;r++){const o=e+(r+.5)*i/A;Ei(n,Tx,r%3===1?Sx:bx,0,-.055,o)}for(const r of[-1,1]){const o=Math.ceil(i/2.7),a=Array.from({length:o+1},(l,c)=>new b(r*1.04,.83,e+i*c/o));Bx(n,a,Jd),Ei(n,new Ci(.15,.24,i),Wc,r*.84,-.18,e+i/2)}return n}function Ha(s,e){if(!s||s.image.width<=e)return;const t=document.createElement("canvas");t.width=e,t.height=e,t.getContext("2d").drawImage(s.image,0,0,e,e),s.image=t,s.needsUpdate=!0}async function Dx(s){const e=[];async function t(n){const i=(await s.loadAsync("./"+Wa[n])).scene;i.traverse(A=>{if(!A.isMesh)return;const r=A.material,o=n<=3?512:n<10?1024:4096;Ha(r.map,o),Ha(r.normalMap,o/2),Ha(r.roughnessMap,o/2),r.map.anisotropy=4}),e[n]=i}for(let n=0;n<Wa.length;n+=3)await Promise.all(Wa.slice(n,n+3).map((i,A)=>t(n+A)));return e}function Nx(s,e){s.traverse(t=>{if(!t.isMesh)return;const n=t.material;n.onBeforeCompile=i=>{i.uniforms.tide=e,i.vertexShader=`varying vec3 shore;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
shore=position*20.0;`),i.fragmentShader=`varying vec3 shore; uniform float tide;
`+i.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    float ocean=smoothstep(.025,.15,diffuseColor.g-diffuseColor.r)*(1.-smoothstep(1.86,2.05,shore.y));
    vec2 uvSea=shore.xz;
    float ripples=sin(uvSea.y*16.+sin(uvSea.x*3.3+tide)*1.2+tide*1.5)
      +sin(uvSea.x*5.+sin(uvSea.y*6.+tide*.9)-tide*1.3);
    float foam=smoothstep(1.65,2.,ripples);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*(.92+.06*ripples)+vec3(.32,.30,.25)*foam,ocean);
   `)}})}function Px(s,e){const[[t,n],[i,A]]=qi[e],[r,o]=Xd(e),a=new ct;s.add(a),a.position.set(t,r,n),a.rotation.y=Math.atan2(i-t,A-n);const l=Math.hypot(i-t,A-n),c=Ix(a,0,Math.hypot(l,o-r));c.rotation.x=-Math.atan2(o-r,l);const h=new ct;a.add(h);for(let u=1;u<=6;u++)Ei(h,Hc,Jd,0,.15,l*u/7).scale.setScalar(2.4);return{bridge:c,plan:h}}function Fx(s,e){return s!==2?"none":e?"reward":"visit"}function Ux(s,e,t,n){const i=new ct;s.add(i),i.position.y=e;const A={value:0};let r="none";const o=[t[10],t[12],t[11]];o.forEach((u,d)=>{i.add(u),u.scale.setScalar(20),u.position.set(xA[d],-mx[d],Rn*d),u.rotation.y=d===2?Math.PI:0}),Nx(o[1],A);function a(u,d,m,g,p=0,f=.025){const k=t[u],G=new kn().setFromObject(k),x=g/(G.max.y-G.min.y);k.scale.setScalar(x);const[Z,E]=St(m,d);k.position.set(Z,Js(Z,E)-G.min.y*x-f,E),k.rotation.y=p,i.add(k)}const l=yx(i,t,o);a(4,1,pn[1].arch,2.34,Math.PI,.095),a(5,2,pn[2].arch,2.45,Math.PI+.34,.105),a(6,1,[-.36,-7.63],.71,-.25,.06),a(7,2,[3.68,4.12],.71,-1.27,.08),a(8,1,[5.05,-2.14],.63,.55,.07),a(9,2,[-6.46,2.03],.62,.95,.06),n.position.set(pn[0].arch[0],e+Js(...pn[0].arch),pn[0].arch[1]),n.rotation.y=1.76;const c=qi.map((u,d)=>Px(i,d)),h=pn.slice(0,2).map((u,d)=>{const m=u.gate,[g,p]=St(m,d),f=new ct;i.add(f),f.position.set(g,Js(g,p),p);for(const k of[-1,1])Ei(f,jd,Wc,k*.94,.4,0);return Kd(f,new b(-.94,.76,0),new b(.94,.76,0),.25,4,Yd),f});return{home:o[0],get showReward(){return r==="reward"},terrace(u){i.rotation.z=u?.14:0,i.scale.z=u?.91:1,i.position.z=u?3.55:0,c.forEach(({bridge:d})=>d.parent.visible=!u),i.scale.y=u?1.23:1,i.position.y=e+(u?.35:0)},clearView(u,d){const m=u.x-d.x,g=u.z-d.z;for(const p of[n,t[4],t[5]]){if(p===t[5]&&r!=="visit"){p.visible=!1;continue}const f=p.position.x-d.x,k=p.position.z-d.z,G=(f*m+k*g)/(m*m+g*g||1);p.visible=!(G>.04&&G<1.21&&Math.hypot(f-G*m,k-G*g)<1.95)}},tick(u,d){A.value+=u,n.userData.pulse(A.value),l(u,d)},overview(u){u&&(n.visible=t[4].visible=!0,t[5].visible=r==="visit"),c.forEach(({bridge:d,plan:m})=>m.visible=u&&!d.visible)},update(u,d){r=Fx(u,d),t[5].visible=r==="visit",c.forEach(({bridge:m,plan:g},p)=>{m.visible=p<u,g.visible=!1}),h.forEach((m,g)=>m.visible=!d&&g===u)}}}function qd(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),A={},r={},o=s[0].morphTargetsRelative,a=new Rt;let l=0;for(let c=0;c<s.length;++c){const h=s[c];let u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;A[d]===void 0&&(A[d]=[]),A[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,d,c),l+=d}}if(t){let c=0;const h=[];for(let u=0;u<s.length;++u){const d=s[u].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+c);c+=s[u].attributes.position.count}a.setIndex(h)}for(const c in A){const h=Pu(A[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;a.setAttribute(c,h)}for(const c in r){const h=r[c][0].length;if(h===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[c]=[];for(let u=0;u<h;++u){const d=[];for(let g=0;g<r[c].length;++g)d.push(r[c][g][u]);const m=Pu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;a.morphAttributes[c].push(m)}}return a}function Pu(s){let e,t,n,i=-1,A=0;for(let l=0;l<s.length;++l){const c=s[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;A+=c.count*t}const r=new e(A),o=new Xt(r,t,n);let a=0;for(let l=0;l<s.length;++l){const c=s[l];if(c.isInterleavedBufferAttribute){const h=a/t;for(let u=0,d=c.count;u<d;u++)for(let m=0;m<t;m++){const g=c.getComponent(u,m);o.setComponent(u+h,m,g)}}else r.set(c.array,a);a+=c.count*t}return i!==void 0&&(o.gpuType=i),o}function Fu(s,e){if(e===np)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ll||e===od){let t=s.getIndex();if(t===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Ll)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const A=s.clone();return A.setIndex(i),A.clearGroups(),A}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Lx(){const s=new ct,e=new Map,t=new Mt({color:15388065,roughness:.94}),n=new Mt({color:16771266,roughness:.95}),i=new Mt({color:12880710,metalness:.28,roughness:.47}),A=new Mt({color:7439432,roughness:.9}),r=new Mt({color:9808464,roughness:.88}),o=new It({color:new xe(2.8,1.55,.45)}),a=new It({color:new xe(1.35,.78,.27)}),l=new gn(1,10,8);function c(g,p,f,k,G,x=[1,1,1],Z=0){const E=g.index?g.toNonIndexed():g.clone();E.scale(...x).rotateZ(Z).translate(f,k,G),e.has(p)||e.set(p,[]),e.get(p).push(E)}const h=(g,p,f,k,G,x,Z,E=0)=>c(l,g,p,f,k,[G,x,Z],E),u=(g,p,f,k,G,x,Z,E=.035)=>c(new Qo(G,x,Z,2,E),g,p,f,k),d=(g,p,f,k)=>c(new Yi(g,p,10,48,Math.PI),f,0,1.26,k);d(.95,.185,t,0),d(1.09,.086,A,0),d(.8,.025,a,.055);for(const g of[-1,1]){const p=.95*g;u(t,p,.63,0,.34,1.4,.38,.085),u(n,p,.055,0,.59,.38,.57,.085),u(i,p,.28,0,.48,.065,.49,.02),u(n,p,1.245,0,.46,.18,.49,.05),u(i,p,1.122,0,.41,.052,.43,.018),u(a,g*.79,.62,.055,.04,1.29,.04,.015);for(const f of[-1,1])d(.945,.025,i,f*.178),u(i,p,.706,.19*f,.042,.83,.035,.01),h(i,p,.705,.203*f,.116,.152,.04),c(new Ys(1),o,p,.705,.245*f,[.061,.104,.037]);for(let f=0;f<9;f++){const k=f%3;h(f%2?r:A,p+g*(.22+.078*k),.12+f%4*.05,.31-.09*f,.085,.17,.09,g*(.3+f*.09))}}for(const g of[-1,1]){const p=g===1?32:23;for(let f=0;f<p;f++){const k=f/p,G=.28+k*1.27,x=.054*Math.sin(f*4.1),Z=g*(1.065+x)*Math.cos(G),E=1.26+(1.065+x)*Math.sin(G);if(h(f%3?A:r,Z,E,.103+.068*Math.sin(f*2.4),.112,.157,.102,g*(f%4)*.55),f%6===2){for(let S=0;S<5;S++)h(n,Z+.05*Math.cos(1.257*S),E+.05*Math.sin(1.257*S),.244,.041,.044,.031);h(i,Z,E,.264,.032,.032,.028)}}for(let f=0;f<2;f++)for(let k=0;k<(g===1?11:6)-f*3;k++){const G=g*(.995-f*.225+.04*Math.sin(k)+.044*(k%2?1:-1));h(k%3?r:A,G,1.79+.21*f-.074*k,.245,.063,.104,.04,k%2?-.68:.68)}}u(i,0,2.01,0,.039,.32,.04),c(new Yi(.174,.019,8,32),i,0,1.865,0),c(new Ys(1),o,0,1.865,0,[.083,.143,.078]),c(new Ys(1),o,0,1.865,0,[.13,.047,.058]);for(const[g,p]of e){s.add(new ze(qd(p),g));for(const f of p)f.dispose()}l.dispose();const m=new kA(16760680,.72,2.35);return m.position.set(0,1.78,.24),s.add(m),s.userData.pulse=g=>{m.intensity=.69+.14*Math.sin(g*1.8)},s}const Ox=`
varying vec3 v;
void main(){
 v=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Vx=`
varying vec3 v;
uniform float clock;
float hash(vec2 a) {
 vec3 q=fract(a.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float noise(vec2 p) {
 vec2 i=floor(p), f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float mist(vec2 p) {
 return .55*noise(p)+.27*noise(2.11*p+9.2)+.13*noise(p*4.21)+.05*noise(p*9.);
}
float phase(float c,float g){
 return .07957747*(1.-g*g)/pow(max(.0001,1.+g*g-2.*g*c),1.5);
}
float bell(float x,float w){return exp(-x*x/(w*w));}
void main(){
 vec3 d=normalize(v),sun=normalize(vec3(1.,.006,.218));
 float h=d.y,az=atan(d.z,d.x);
 float mu=dot(d,sun),dist=length(d-sun);
 float air=smoothstep(-.035,.173,h);
 vec3 c=mix(vec3(1.34,.285,.092),vec3(.067,.196,.43),air);
 c+=vec3(.23,.095,.068)*bell(h-.062,.076);
 c+=vec3(.215,.067,.012)*phase(mu,.66)+vec3(.015,.005,.001)*phase(mu,.918);
 c+=vec3(6.,4.9,2.8)*(1.-smoothstep(.023,.025,dist));
 // Feathery, wind-stretched high clouds, above a soft band of sunset haze.
 vec2 p=vec2(az*6.+clock*.007,h*63.);
 float w=mist(p+mist(p*.36)*1.8);
 float streak=smoothstep(.54,.77,w)*smoothstep(-.032,.064,h)*(1.-smoothstep(.14,.36,h));
 c=mix(c,vec3(1.55,.61,.32)+vec3(.5,.24,.08)*phase(mu,.6),streak*.42);
 c=mix(c,vec3(.45,.32,.36),1.-smoothstep(-.32,-.05,h));
 // Offset, broken ridgelines leave a clear valley behind the middle island.
 for(int i=0;i<3;i++){
   float k=float(i),a=az*9.+12.3*k;
   float peak=bell(az+.31-.054*k,.105)+.84*bell(az-.53+.023*k,.112);
   float ridge=-.055-.029*k+.164*peak+.04*bell(az+.51,.15);
   ridge+=.073*(mist(vec2(a*3.,k))-.46)+.025*(noise(vec2(a*15.,k))-.5);
   float y=ridge-h;
   float face=mist(vec2(a*8.+h*17.+noise(vec2(h*31.,a*6.))*.25,h*21.+k));
   vec3 rock=mix(vec3(.083,.157,.238),vec3(.47,.37,.37),smoothstep(.36,.8,face));
   rock+=vec3(.48,.22,.096)*bell(y,.008)*smoothstep(.35,.69,face);
   float fog=.13+.72*smoothstep(.01,.135,y)+.17*mist(vec2(a*2.,h*73.));
   rock=mix(rock,vec3(.485,.398,.48),fog);
   c=mix(c,rock,smoothstep(-.002,.002,y)*(.63+.10*k));
 }
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Wx(s,e){const t=[[],[],[]],n=new Mt({color:14786635,metalness:.43,roughness:.36,emissive:3479046}),i=new Mt({color:9721642,roughness:.57,metalness:.32}),A=new It({color:new xe(3.4,1.58,.38)}),r=(...c)=>new b(...c);function o(c,h,u,d,m,g=0,p=[1,1,1]){c.scale(...p),c.rotateZ(g),c.translate(u,d,m),t[h].push(c)}const a=(c,h,u=0)=>t[u].push(new _r(new Oo(c),32,h,8,!1));function l(c,h,u,d,m,g=0,p=0){const f=new Ys(1);o(f,p,c,h,u,g,[d,m,d*.66])}for(const c of[-1,1]){const h=c*(e?3.89:1.584),u=e?1.512:1.037,d=e?.69:.655;for(const[g,p,f]of[[.274,.048,1],[.3,.019,0],[.227,.023,0],[.178,.018,0]])o(new Yi(g,p,8,48),f,h,u,d);o(new gn(1,24,16),2,h,u,d,0,[.165,.165,.087]);for(let g=0;g<12;g++){const p=g*Math.PI/6;l(h+.254*Math.cos(p),u+.254*Math.sin(p),d+.045,.023,.043,p-Math.PI/2,g%3?0:2)}if(!e){a([[1.56,1.32],[1.62,1.95],[1.53,2.47],[1.21,2.94],[.76,3.24],[.21,3.37]].map(([g,p])=>r(g*c,p,.58)),.016);for(const[g,p]of[[.75,3.23],[1.31,2.81],[1.59,2.2]])l(g*c,p,.586,.052,.108,c*.85);l(c*.115,3.36,.59,.042,.085,Math.PI/2),l(0,3.36+c*.119,.59,.044,.086);continue}a([[3.91,1.8],[3.75,2.23],[3.77,2.64],[3.94,3.04],[3.91,3.43],[3.62,3.83],[3.42,3.98]].map(([g,p])=>r(g*c,p,.72)),.021);for(const[g,p,f]of[[3.86,2.33,-.66],[3.68,2.86,.64],[3.84,3.35,.92],[3.45,3.92,.96]])l(g*c,p,.721,.079,.18,c*f);a([[3.92,1.22],[3.8,.96],[3.75,.58],[3.75,.25]].map(([g,p])=>r(g*c,p,.7)),.022),a([[.29,4.96],[.75,4.98],[1.4,4.86],[2.03,4.64],[2.42,4.48]].map(([g,p])=>r(g*c,p,.66)),.02),l(c*.16,4.965,.7,.05,.112,Math.PI/2),l(0,4.965+c*.157,.7,.056,.113);for(let g=0;g<2;g++){const p=c*(2.18+g*.32),f=4.04-g*.4;a([r(p,4.47,.06),r(p,f+.18,.06),r(p,f,.06)],.009),o(new Yi(.095,.012,6,20),0,p,f-.09,.06),l(p,f-.09,.06,.04,.094,0,2),l(p,f-.27,.06,.037,.072,0,0)}}e&&l(0,4.965,.706,.058,.058,0,2);for(const[c,h]of[n,i,A].entries()){const u=qd(t[c].map(d=>d.index?d.toNonIndexed():d));s.add(new ze(u,h))}return(c,h=!0)=>{if(!h){A.color.setHex(12423767);return}A.color.setRGB(3.1+.33*Math.sin(c*1.7),1.42+.19*Math.sin(c*1.7),.32)}}const ei=St(zd,2),Hx=St([1.29,6.23],2),Qi=[$n[0]-3.33,$n[1]];function Uu(s,e){const t=new ct,n=e?[11.8,7,4.7]:[4.8,4.8,4.8];s.scale.set(...n),t.add(s);const i=Wx(t,e),A=[-1,1].map((d,m)=>{const g=new ze(new bc(e?.213:.15,32),new It({color:9992266}));return g.position.set(d*n[0]*.33,n[1]*.216,n[2]*(m?.12:.111)),t.add(g),g}),r=new Sd;r.moveTo(-1.54,0),r.lineTo(-1.54,2.04),r.bezierCurveTo(-1.54,3.84,1.54,3.84,1.54,2.04),r.lineTo(1.54,0);const o=new ze(new Ic(r),new It({color:16772307,transparent:!0,opacity:.86,side:Cn,depthWrite:!1})),a=Array.from({length:96},(d,m)=>new b(1.03*Math.cos(m*17.3),.14+m%25*.112,.47*Math.sin(m*2.4))),l=new lr(new Rt().setFromPoints(a),new rA({color:new xe(4.1,2.55,.55),size:.023,transparent:!0,opacity:.86,depthWrite:!1}));e||t.add(o,l);const c=new kA(16758371,0,5);c.position.set(0,2,1),t.add(c);let h=e?4:0;function u(d,m){h=d?Math.min(4,h+m):0,A.forEach((g,p)=>g.material.color.setRGB(...h>.1+p*.42?[3.6,1.7,.5]:[.38,.28,.14])),o.material.opacity=.86-.65*Bn.smoothstep(h,.52,2.65),e||(i(h,d),l.visible=d,d&&m<1&&(l.rotation.y+=m*.29)),c.intensity=h>.5?1.24:.05}return u(e,0),{root:t,update:u,shine:i}}async function zx(s,e,t){const[n,i]=await Promise.all(["12_Quiet_Gate_30k_2K","13_Cloudrest_Terrace_80k_4K"].map(C=>s.loadAsync("./"+C+".glb"))),A=Uu(n.scene,!1),r=Uu(n.scene.clone(),!0);A.root.position.set(ei[0],t+Js(...ei)-.09,ei[1]),A.root.rotation.y=Math.PI+.62;const o=new ct;o.position.set($n[0],Zi,$n[1]),o.rotation.y=-Math.PI/2,i.scene.scale.setScalar(12),i.scene.position.y=-2.18,r.root.position.set(0,-.08,3.1),o.add(i.scene,r.root),i.scene.traverse(C=>{C.isMesh&&(C.receiveShadow=!0)}),r.root.traverse(C=>{C.isMesh&&(C.castShadow=!0,C.receiveShadow=!0)});const a=new Pc(16762500,2.95);a.position.set(4.2,5.3,-9),a.castShadow=!0,Object.assign(a.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.5,far:27}),a.shadow.camera.updateProjectionMatrix(),a.shadow.mapSize.set(1024,1024),a.shadow.bias=-28e-5,a.shadow.normalBias=.021,a.shadow.radius=3,o.add(a,a.target);const l=[];function c(C,B,U,F,O,W,j,ne=0){l.push([C,B,U,F,O,W,j,ne])}function h(C,B,U,F){for(let O=0;O<5;O++){const W=O*1.256637;c(C+F*Math.cos(W),B+F*Math.sin(W),U,F*.85,F*.66,F*.5,16773582,W)}c(C,B,U+.024,F*.64,F*.64,F*.55,14521139)}for(const C of[-1,1]){for(let B=0;B<9;B++){const U=C*(1.7+B*.56),F=-1.05+.13*Math.sin(B*4);c(U,F,3.21,1.2,1.18,1.75,12031863),c(U,F-.64,3.43,.94,1.23,1.03,12166027)}for(let B=0;B<24;B++)c(C*(1.78+.17*B),.02+.052*Math.sin(B),3.91,.39,.18,.41,6518336);for(let B=0;B<125;B++){const U=B<84,F=B*.125,O=C*(U?4.59+.35*Math.cos(F)+.23*Math.sin(1.4*B):1.97+(B-84)*.107),W=U?4.71-.037*B+.13*Math.sin(B):.14+.18*Math.sin(B*3),j=U?3.68+.13*Math.cos(F*1.73):4.08+.15*Math.cos(B);c(O,W,j,.113,.224,.098,[6914883,6388038,4414261,9082694][B%4],Math.sin(B)*1.14),B%9===1&&h(O,W,j+.19,.066)}for(let B=0;B<44;B++){const U=C*(4.8-.065*B),F=4.05+.038*B+.123*Math.cos(B*2);c(U,F,3.68,.16,.26,.13,B%2?6521145:9606210,Math.sin(B)*1.3),B%11===3&&h(U,F-.12,3.85,.074)}}for(const C of[-1,1])for(let B=0;B<45;B++){const U=C*(1.53+B*.09),F=4.37+.19*Math.sin(1.36*B);c(U,-.24,F,.52,.37,.52,5464883),c(U,.013,F,.16,.12,.27,B%2?9148744:6648376),B%4===0&&h(U,.13,F+.09,.045+.012*Math.sin(B))}const u=new xd(new gn(1,12,9),new Mt({roughness:.97}),l.length),d=new Et;l.forEach(([C,B,U,F,O,W,j,ne],oe)=>{d.position.set(C,B,U),d.scale.set(F,O,W),d.rotation.z=ne,d.updateMatrix(),u.setMatrixAt(oe,d.matrix),u.setColorAt(oe,new xe(j))}),u.castShadow=u.receiveShadow=!0,r.root.add(u),u.position.z=-3.1,u.position.y=.08;const m=new ze(new gn(132,48,28),new Ut({uniforms:{clock:{value:0}},vertexShader:Ox,fragmentShader:Vx,side:sn,depthWrite:!1}));m.renderOrder=-100;const g=new ct;g.add(m);const p=Array.from({length:4},(C,B)=>{const U=new Dc().load("./bank-"+B+".png");return U.colorSpace=Ft,U}),f=[];for(let C=0;C<4;C++){const B=[99,53,33,16][C],U=[32,23,19,15][C];for(let F=0;F<U;F++){const O=(F+.38*C)*Math.PI*2/U,W=Math.abs(Math.sin(O)),j=new Hi({map:p[(F+C)%4],color:new xe(...[[1.52,.67,.5],[1.13,.56,.56],[.75,.53,.65],[.54,.41,.58]][C]),depthWrite:!1,fog:!1,opacity:C===0?.78:.92}),ne=new Wi(j),oe=[-.15,-.246,-.293,-.42][C]*B+Zi+Math.sin(F*7)*B*.034+W**4*B*.06;ne.position.set($n[0]+B*Math.cos(O),oe,$n[1]+B*Math.sin(O)),ne.scale.set(.75*B,.31*B,1),f.push([ne,oe,ne.position.z]),g.add(ne)}}for(let C=0;C<24;C++){const B=new Wi(new Hi({map:p[C%4],depthWrite:!1,fog:!1,color:new xe(1.08,.64,.59),opacity:.8})),U=50+6*Math.cos(1.44*C),F=Zi-U*(.164+.01*Math.sin(2.1*C));B.position.set($n[0]+U,F,-14+C*3.8),B.scale.set(13+C%4,6+C%3,1),f.push([B,F,B.position.z]),g.add(B)}for(let C=0;C<28;C++){const B=31+7*Math.cos(2.73*C),U=Zi-B*(.189+.015*Math.sin(4.4*C)),F=new Wi(new Hi({map:p[C%4],depthWrite:!1,color:new xe(.85,.61,.69),opacity:.88,fog:!1}));F.position.set($n[0]+B,U,1+C*2.05),F.scale.set(B*.32,B*(.126+.034*Math.cos(C)),1),f.push([F,U,F.position.z]),g.add(F)}const k=document.createElement("canvas");k.width=k.height=96;const G=k.getContext("2d"),x=G.createRadialGradient(48,48,0,48,48,48);x.addColorStop(0,"#fff7d9"),x.addColorStop(.15,"#ffcb77c0"),x.addColorStop(.48,"#ffac4933"),x.addColorStop(1,"#fa813000"),G.fillStyle=x,G.fillRect(0,0,96,96);const Z=new Hi({map:new Lo(k),depthWrite:!1,transparent:!0,blending:us,fog:!1}),E=[],S=new gn(.2,10,8),T=new It({color:new xe(5.2,1.04,.044)});for(const[C,B]of[[[-1.55,7.65],[-1.48,20.45]],[[3.48,36.46],[.82,47.96]]]){let U=function(W){const j=Bn.lerp(C[0],B[0],W);return new b(j-.8,.28-1.3*Math.sin(Math.PI*W)+.14*j,3.55+.91*Bn.lerp(C[1],B[1],W))};var N=U;const F=new Oo([-.13,0,.25,.5,.75,1,1.13].map(U)),O=new ze(new _r(F,48,.081,6,!1),new It({color:12613947}));g.add(O);for(let W=0;W<=10;W++){const j=W/10,ne=new ze(S,T);ne.position.copy(U(j)),ne.position.y-=.235,g.add(ne);const oe=new Wi(Z);oe.position.copy(ne.position),oe.position.x-=.23,E.push(oe),g.add(oe)}}for(const[C,B,U]of[[-6,.86,-1.25],[-6.1,.54,.1],[.15,.72,24.9],[.1,.5,31],[2,1.2,56]]){const F=new Wi(Z);F.position.set(C,B,3.55+.91*U),F.scale.set(2.75,2.75,1),g.add(F)}const _=[];for(let C=0;C<88;C++)_.push(new b(7*Math.sin(15.2*C),.45+3*(C%27)/27,6*Math.sin(C*4.31)));const v=new lr(new Rt().setFromPoints(_),new rA({color:new xe(2.3,1.32,.43),size:.037,transparent:!0,opacity:.76}));o.add(v),e.add(A.root,o,g),A.root.visible=o.visible=g.visible=!1;let w=0;return{setView(C){o.visible=g.visible=C},update(C,B,U,F,O){A.update(U,O?F:4),A.root.visible=U&&!o.visible&&!(B.position.z<ei[1]&&C.position.z>ei[1]&&Math.abs(C.position.x-ei[0])<4),o.visible&&(m.position.copy(C.position),O&&(w+=F),m.material.uniforms.clock.value=w,r.shine(w),v.rotation.y=.021*w,E.forEach((W,j)=>W.scale.setScalar(1.38+.28*Math.sin(j*.55-w*1.45))),f.forEach(([W,j,ne],oe)=>{W.position.y=j+.15*Math.sin(oe+w*.13),W.position.z=ne+.74*Math.sin(2*oe+w*.064)}),r.root.visible=B.position.x<Qi[0]+1.5||C.position.x>B.position.x)}}}const zc=2,Qx=6e4,Xx=18e4,fr={normal:{bright:1440*6e4,life:2880*6e4},demo:{bright:Qx,life:Xx}},Xo=[[-.8,4.4],[-2.4,3.8],[1.8,3.6],[-4.6,1.8],[.3,5.7],[0,11]],Yt=[4.8,1],Xi=[-.4,6.2],nn=s=>s==="A"?"B":"A";function pr(s="normal"){return{version:zc,mode:s,players:{A:{balance:0,collected:[]},B:{balance:0,collected:[]}},lamps:[],memories:[],growth:0,offset:0,round:1}}function An(s,e){const t=fr[s.mode||"demo"],n=Math.max(0,e-s.lastLitAt);return n>=t.life?"ash":n>=t.bright?"dim":"bright"}function wo(s,e){const t=fr[s.mode||"demo"],n=Math.max(0,e-s.lastLitAt);return n>=t.life?0:n<t.bright?1-.55*(n/t.bright):.45*(1-(n-t.bright)/(t.life-t.bright))}function Yx(s,e,t=Date.now()){const n=structuredClone(s),i=o=>({ok:!1,state:s,message:o}),A=e.player,r=n.players[A];if(!r)return i("This resident is unavailable.");if(e.type==="collect")return e.island!==A?i("Gather glows on your own island."):!Number.isInteger(e.index)||e.index<0||e.index>=Xo.length?i("This glow is unavailable."):e.index===5&&n.growth<1?i("The grove opens when a friend tends your lantern."):r.collected.includes(e.index)?i("You have already gathered this glow."):r.balance>=6?i("Your lantern holds enough light for now."):(r.collected.push(e.index),r.balance++,{ok:!0,state:n,message:r.balance===3?"Enough light for a visit. Follow the small arch by the path.":"A little glow, found."});if(e.type==="place")return e.island!==nn(A)?i("Leave your lantern on your friend’s island."):n.lamps.some(o=>o.island===e.island)?i("A lantern is already waiting here."):r.balance<3?i(`Gather ${3-r.balance} more ${3-r.balance===1?"glow":"glows"} at home first.`):(r.balance-=3,n.lamps.push({id:`lamp-${e.island}-${n.round}`,mode:n.mode,island:e.island,sender:A,recipient:nn(A),createdAt:t,lastLitAt:t,respondedAt:null,growthGranted:!1}),{ok:!0,state:n,message:"Your light is here for them. You can return home whenever you like."});if(e.type==="renew"){const o=n.lamps.find(a=>a.id===e.lampId);return!o||e.island!==o.island?i("No lantern is waiting here."):o.recipient!==A||e.island!==A?i("This light is waiting for your friend."):o.growthGranted?i("You have already tended this light. The memory stays."):An(o,t)==="ash"?i("The light rests. A trace of their visit remains."):r.balance<1?i("Find one glow at home to tend this light."):(r.balance--,o.respondedAt=t,o.lastLitAt=t,o.growthGranted=!0,n.growth++,{ok:!0,state:n,message:n.growth===1?"A light, returned. Your shared path has opened.":"A light, returned. Another light joins your shared path.",milestone:n.growth===1})}if(e.type==="nextVisit"){if(e.island!==A)return i("Return home before preparing another visit.");if(!n.lamps.length||n.lamps.some(o=>!o.growthGranted&&An(o,t)!=="ash"))return i("A light is still waiting. You can explore or return later.");n.memories.push(...n.lamps),n.lamps=[],n.round++;for(const o of Object.values(n.players))o.collected=[];return{ok:!0,state:n,message:"Fresh glows along the path. Your shared memories stay."}}return i("This action is unavailable.")}function Qc(s){if(!s||s.version!==zc||!fr[s.mode]||!s.players||!Array.isArray(s.lamps)||s.lamps.length>2||!Array.isArray(s.memories)||!Number.isSafeInteger(s.round)||s.round<1||!Number.isSafeInteger(s.growth)||s.growth<0||!Number.isFinite(s.offset)||s.offset<0||s.mode==="normal"&&s.offset!==0)return!1;for(const n of["A","B"]){const i=s.players[n];if(!i||!Number.isInteger(i.balance)||i.balance<0||i.balance>6||!Array.isArray(i.collected)||new Set(i.collected).size!==i.collected.length||i.collected.some(A=>!Number.isInteger(A)||A<0||A>=6))return!1}const e=new Set,t=new Set;for(const n of[...s.lamps,...s.memories]){if(!n||e.has(n.id)||typeof n.id!="string"||!["A","B"].includes(n.sender)||n.recipient!==nn(n.sender)||n.island!==n.recipient||!fr[n.mode]||n.mode!==s.mode||typeof n.growthGranted!="boolean"||!Number.isFinite(n.createdAt)||!Number.isFinite(n.lastLitAt)||n.lastLitAt<n.createdAt||(n.growthGranted?!Number.isFinite(n.respondedAt)||n.respondedAt<n.createdAt||n.respondedAt!==n.lastLitAt:n.respondedAt!==null))return!1;e.add(n.id)}for(const n of s.lamps){if(t.has(n.island))return!1;t.add(n.island)}return s.growth===[...s.lamps,...s.memories].filter(n=>n.growthGranted).length}function Jx(s){if(!s||s.version!==1)return null;const e={...pr("demo"),...s,version:zc,mode:"demo",memories:[],round:1};return e.lamps=(s.lamps||[]).map(t=>({...t,mode:"demo"})),Qc(e)?e:null}const za={normal:"between-islands-v3-normal",demo:"between-islands-v3-challenge"},jx=35e3,rt=["Doorstep","Seabreeze Atoll","Ember Caldera"].map((s,e)=>{const t=pn[e],n=t.lamps.length,i=4*n,A=[jx,45e3,55e3][e];return{name:s,target:n,capacity:i,refillMs:A,pickupAmount:1,...t}}),Xc=rt.at(-1).lamps;function Lu(){return{balance:0,collected:[],placed:0}}function Yc(s,e=0,t="demo"){return{version:4,mode:t,level:e,phase:"playing",startedAt:s,refillAt:s+rt[e].refillMs,endingReward:null,clearedAt:null,id:"A",island:"A",offset:0,growth:0,serial:0,players:{A:Lu(),B:Lu()},lamps:[],archive:[],results:[]}}function Kx(s,e,t,n,i){if(e){const o={...structuredClone(e),mode:e.mode??"demo"};if(o.mode!==s||!qx(o))throw new Error("Invalid island save");const a=i+o.offset;return o.version===3&&$x(o,a),o.endingReward??=null,o.phase==="finished"?ef(o):Jc(o,a)}const A=Qc(t)&&t.mode===s?t:null,r=Yc(i+(A?.offset??0),0,s);if(!A)return r;n?.mode===s&&["A","B"].includes(n.id)&&["A","B"].includes(n.island)&&(r.id=n.id,r.island=n.island),r.offset=A.offset,r.growth=A.growth,r.archive=A.memories.slice();for(const o of["A","B"])r.players[o].balance=A.players[o].balance,r.players[o].collected=A.players[o].collected.slice();for(const o of A.lamps)r.lamps.push({...o,level:0,slot:0,id:++r.serial}),r.players[o.sender].placed++;return r}function Yo(s,e){const t=s.clearedAt??e,n=rt[s.level].target,i=s.lamps.filter(a=>An(a,t)!=="ash"),A={A:0,B:0},r={A:0,B:0};for(const a of i)A[a.sender]++,a.growthGranted&&r[a.island]++;const o=["A","B"].every(a=>A[a]===n&&r[a]===n);return{lit:i,counts:A,tended:r,target:n,complete:o}}function Ou(s,e){return Yo(s,e).lit.length}function qx(s){if(!s||!["normal","demo"].includes(s.mode)||s.mode==="normal"&&s.offset!==0||![3,4].includes(s.version)||!Number.isInteger(s.level)||!rt[s.level]||!["playing","cleared","finished"].includes(s.phase)||!["A","B"].includes(s.id)||!["A","B"].includes(s.island)||![s.offset,s.startedAt,s.refillAt,s.serial,s.growth].every(A=>Number.isSafeInteger(A)&&A>=0)||!Array.isArray(s.lamps)||!Array.isArray(s.archive)||!Array.isArray(s.results)||s.endingReward&&(s.endingReward.journeyId!==s.mode||s.endingReward.version!==1||s.endingReward.unlocked!==!0||!Number.isFinite(s.endingReward.unlockedAt)))return!1;const e=rt[s.level],t=s.version===3,n=s.phase!=="playing";if(n!==Number.isFinite(s.clearedAt)||s.phase==="finished"&&s.level!==2||s.results.length!==s.level+Number(n)||!s.results.every((A,r)=>A?.level===r&&A.live>=rt[r].target&&Number.isFinite(A.seconds)))return!1;for(const A of["A","B"]){const r=s.players?.[A];if(!r||!Number.isInteger(r.balance)||r.balance<0||r.balance>(t?9:Math.max(9,e.capacity))||!Number.isInteger(r.placed)||!Array.isArray(r.collected)||new Set(r.collected).size!==r.collected.length||r.collected.some(o=>!Number.isInteger(o)||!(e.points[o]||t&&s.level===0&&o===7)))return!1}const i=new Set;for(const A of s.lamps){const r=A?.island+"-"+A?.slot;if(!A||i.has(r)||A.level!==s.level||!Number.isInteger(A.slot)||!(t?Xc:e.lamps)[A.slot]||!["A","B"].includes(A.sender)||A.island!==nn(A.sender)||A.mode!==s.mode||!Number.isFinite(A.lastLitAt)||typeof A.growthGranted!="boolean")return!1;i.add(r)}return!0}function $x(s,e){const t=rt[s.level],n=s.clearedAt??e;s.version=4;const i=[];for(const A of["A","B"]){s.players[A].collected=[];const r=new Set(t.lamps.keys()),o=l=>An(l,n)==="ash"?2:Number(l.growthGranted),a=s.lamps.filter(l=>l.island===A).sort((l,c)=>o(l)-o(c)||c.lastLitAt-l.lastLitAt);for(const l of a){if(!r.size){s.archive.push(l);continue}r.has(l.slot)||(l.slot=r.values().next().value),r.delete(l.slot),i.push(l)}}s.lamps=i,s.phase==="playing"&&$d(s,e)}function $d(s,e){const{lit:t,complete:n}=Yo(s,e);if(n){const i=s.level,A=t.length;s.phase="cleared",s.clearedAt=e,s.results.push({level:i,live:A,seconds:Math.max(0,Math.round((e-s.startedAt)/1e3))})}}function ef(s){return s.endingReward||s.results.length!==3||s.results[2].live<rt[2].target?s:{...s,endingReward:{version:1,journeyId:s.mode,unlocked:!0,unlockedAt:s.clearedAt,lastVisitedAt:null,revealSeen:!1}}}function e_(s,e){return{...Yc(e,0,s.mode),growth:s.growth,serial:s.serial,archive:s.archive.concat(s.lamps),endingReward:s.endingReward}}function tf(s,e,t){const n=Yc(e,t,s.mode);return n.archive=s.archive.concat(s.lamps),n.results=s.results,n.growth=s.growth,n.offset=s.offset,n.serial=s.serial,n.endingReward=s.endingReward,n}function Jc(s,e){if(s.phase==="cleared"&&e>=s.clearedAt+2e3)return s.level===rt.length-1?ef({...s,phase:"finished"}):tf(s,e,s.level+1);if(s.phase!=="playing"||e<s.refillAt)return s;const t={};for(const i of["A","B"])t[i]={...s.players[i],collected:[]};const n=rt[s.level].refillMs;return{...s,players:t,refillAt:e+n-(e-s.refillAt)%n}}function t_(s,e,t){const n=Jc(s,t),i=g=>({ok:!1,state:n,message:g});if(s.phase!=="playing")return i("Stage complete.");if(e.type==="retry")return{ok:!0,state:tf(n,t,n.level),message:"Stage restarted."};const A=structuredClone(n),{id:r,island:o,level:a,players:l,lamps:c}=A,h=r===o,u=l[r],d=rt[a];let m="";switch(e.type){case"switch":A.id=nn(r),A.island=A.id;break;case"travel":A.island=nn(o);break;case"collect":if(!h||!Number.isInteger(e.index)||!d.points[e.index]||u.collected.includes(e.index))return i("That glow is unavailable.");if(u.balance>=d.capacity)return i("Your lantern is full.");u.collected.push(e.index);const g=Math.min(d.pickupAmount,d.capacity-u.balance);u.balance+=g,m="+"+g+(g===1?" glow":" glows");break;case"place":case"renew":{const p=e.slot;if(!Number.isInteger(p)||!d.lamps[p])return i("Choose a lantern circle.");const f=c.find(G=>G.island===o&&G.slot===p),k=f&&An(f,t)!=="ash";if(e.type==="place"){if(h||k)return i("Choose an open circle on your friend’s island.");if(u.balance<3)return i("Gather three glows at home.");f&&(A.archive.push(f),c.splice(c.indexOf(f),1)),u.balance-=3,u.placed++,c.push({level:a,slot:p,id:++A.serial,mode:s.mode,island:o,sender:r,recipient:o,createdAt:t,lastLitAt:t,respondedAt:null,growthGranted:!1}),m="Placed at "+o+"’s home · +1 lit lantern"}else{if(!h||!k||f.id!==e.lampId||f.growthGranted)return i("This lantern cannot be tended.");if(!u.balance)return i("Gather one glow first.");u.balance--,f.lastLitAt=f.respondedAt=t,f.growthGranted=!0,A.growth++,m=r+" tended "+f.sender+"’s light · +1 shared growth"}break}default:return i("Action unavailable.")}return $d(A,t),{ok:!0,state:A,message:m}}const n_=s=>s+(s===1?" glow":" glows"),Vu=(s,e)=>Math.max(0,Math.ceil((s.lastLitAt+fr[s.mode].life-e)/1e3));function Wu(s){return s>=3600?Math.floor(s/3600)+"h "+Math.floor(s/60%60)+"m":Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}function i_(s,e){const{id:t,island:n,players:i,lamps:A,level:r}=s,o=nn(t),a=t===n,l=i[t],c=i[o],h=rt[r],u=h.points.length-l.collected.length,{lit:d,counts:m,tended:g,target:p}=Yo(s,e),f=A.filter(W=>!d.includes(W)),k=2*p-d.length,G=p-m[t],x=p-m[o],Z=W=>d.filter(j=>j.island===W&&!j.growthGranted).sort((j,ne)=>j.lastLitAt-ne.lastLitAt)[0],E=Z(t),S=Z(o),T=W=>h.lamps.findIndex((j,ne)=>!d.some(oe=>oe.island===W&&oe.slot===ne)),_=f.length?f.length+" lantern"+(f.length===1?"":"s")+" went out at "+[...new Set(f.map(W=>W.island+"’s"))].join(" & ")+(k?" · "+k+" more needed":" · Light goal met"):"",v=(W,j,ne,oe)=>({action:W,title:j,detail:ne,slot:oe,out:_}),w=W=>v("switch","Switch to "+o,W),N=W=>v("home","Return home as "+t,W),C=W=>u?v("collect",t+" · Gather all",W):v("wait","Wait for glows to refill",W),B=(W,j)=>W+" needs "+j+" more "+(j===1?"light":"lights")+" at "+nn(W)+"’s home.";if(E&&(a||!G||l.balance<3)){const W="Tend "+o+"’s lantern at home for 1 glow.";return a?l.balance?v("renew",t+" · Tend "+(E.slot+1)+" at home","Tend "+(g[t]+1)+" of "+p+" · Spend 1 glow on "+o+"’s lantern.",E.slot):C(W):N(W)}if(S&&(!G||a||l.balance<3))return w(o+" still needs to tend "+(m[t]-g[o])+" of your lights at home.");if(!G)return w(B(o,x));const U=f.find(W=>W.island===o)?.slot??T(o),F=f.some(W=>W.island===o&&W.slot===U),O=B(t,G);return l.balance<3?a?!u&&c.balance>=3&&x?w(B(o,x)):C(m[t]===0&&!g[t]?"Gather "+h.capacity+" glows to place "+p+" and tend "+p+".":O):N("Gather "+n_(3-l.balance)+" to place another light at "+o+"’s."):a?v("visit",t+" · Visit "+o+"’s island",O+" Each costs 3 glows."):v("place",t+" · Place "+(U+1)+" at "+o+"’s home",(F?"Replace the ashes":"Place a light")+" for 3 glows. "+O,U)}const q=s=>document.getElementById(s),Os=s=>Date.now()+s.offset,oo=(s,[e,t])=>Math.hypot(s.position.x-e,s.position.z-t);function s_(s,e,t){return Xc.map(([n,i])=>{const A=new ct;A.position.set(n,t+.06,i),s.add(A);const r=e.pad.clone(),o=e.ring.clone(),a=e.halo.clone(),l=e.ash.clone(),c=e.lantern.clone();r.visible=o.visible=a.visible=!0,r.scale.set(.64,1,.64),r.position.set(0,-.06,0),o.scale.setScalar(.73),o.position.set(0,.015,0),o.material=o.material.clone(),a.position.set(0,.025,0),a.material=a.material.clone(),l.position.set(0,0,0);const h=[];c.traverse(d=>{d.isMesh&&(d.material=d.material.clone(),d.material.emissive.set(16756293),h.push(d.material))});const u=new kA(16759906,0,2.2);return u.position.y=.32,A.add(r,o,a,l,c,u),{group:A,ring:o,ash:l,lantern:c,light:u,halo:a,materials:h}})}function A_(s){let e,t,n=!1,i=null,A=0,r=0;const{actor:o,ground:a,scene:l,coins:c}=s,h=q("challenge");let u=!1,d=!1,m=!1,g=!1;async function p(X,ce=!1){if(!(g||X===m||!e?.endingReward?.unlocked||s.busy())&&!(X&&!ce&&(!n||!s.nearGate()))){u&&f(!1),g=!0,q("completed").inert=!0,s.stopWalk();try{if(X&&!await s.endingReady()){e.phase==="finished"&&(n=!0,j()),s.say("The view could not load. Try again from Island trail.",6);return}const Ae=q("view-fade");Ae.hidden=!1,await Ae.animate([{opacity:0},{opacity:1}],{duration:320,fill:"forwards"}).finished;const z=s.setView(X,X&&!e.endingReward.revealSeen);m=X,document.body.classList.toggle("cloudrest",X),q("view-controls").hidden=!X,q("skip-view").hidden=!z,q("frame-view").hidden=z,X&&(e.endingReward.lastVisitedAt=Os(e)),E(),j(),await Ae.animate([{opacity:1},{opacity:0}],{duration:380,fill:"forwards"}).finished}finally{q("view-fade").hidden=!0;for(const Ae of q("view-fade").getAnimations())Ae.cancel();g=!1,q("completed").inert=!1}}}q("map-view").onclick=()=>p(!0,!0),q("revisit").onclick=()=>p(!0,!0),q("end-swap").onclick=()=>{e.phase!=="finished"||g||m||(e.id=nn(e.id),e.island=e.id,s.enter(e),E(),j())},q("enter-view").onclick=()=>s.nearGate()?p(!0):s.toGrove(),q("back-view").onclick=()=>p(!1),q("frame-view").onclick=s.frameGate,q("skip-view").onclick=s.skip;function f(X){N(),u=X,s.showMap(X),q("stage-menu").open=!1,h.classList.toggle("overview",X),q("trail-map").hidden=!X,X&&(Qe=-100),q("trail-toggle").textContent=X?"Back to island":"Island trail"}const k=rt.map((X,ce)=>{const Ae=document.createElement("button");return Ae.onclick=()=>{ce>e.level||(f(!1),s.walk(St(X.center,ce),()=>s.say(X.name,2)))},q("trail-map").append(Ae),Ae});q("trail-toggle").onclick=()=>f(!u),window.addEventListener("keydown",X=>{m&&X.key==="Escape"&&p(!1),u&&X.key==="Escape"&&f(!1)});const G=Xc.map((X,ce)=>{const Ae=document.createElement("button");return Ae.onclick=()=>B(ce),q("circles").append(Ae),Ae}),x=G.map((X,ce)=>{const Ae=document.createElement("span");return Ae.className="spot-number",Ae.hidden=!0,Ae.setAttribute("aria-hidden","true"),Ae.textContent=ce+1,h.append(Ae),Ae}),Z=c.map((X,ce)=>{const Ae=document.createElement("button");return Ae.className="pin glow",Ae.textContent="✧",Ae.setAttribute("aria-label","Gather glow "+(ce+1)),Ae.dataset.label="Gather",Ae.onclick=()=>w(ce),h.append(Ae),Ae});function E(){try{localStorage.setItem(za[e.mode],JSON.stringify(e))}catch{q("save-error").hidden=!1}}function S(){if(!s.ready())return;const X=q("short-clock").checked?"demo":"normal";try{const ce=JSON.parse(localStorage.getItem(za[X]));e=Kx(X,ce,ce?null:s.previous(X),s.previousView(),Date.now())}catch{q("challenge-error").hidden=!1;return}q("advance").hidden=X==="normal",q("light-life").textContent=X==="normal"?"48 hours":"3 minutes",q("mode-label").textContent=X==="normal"?"48-hour light":"3-minute demo",t=s_(l,s.assets(),a),document.body.classList.add("on-trail"),h.hidden=!1,s.enter(e),r=Ou(e,Os(e)),E(),j()}function T(X){if(!_())return;X.type!=="collect"&&N();const ce=t_(e,X,Os(e));e=ce.state,E(),ce.ok&&(["place","renew"].includes(X.type)&&(i=X.slot,s.animate(X.type,St(rt[e.level].lamps[i],e.level))),X.type==="collect"&&s.burst(c[X.index].position),["switch","travel","retry"].includes(X.type)&&s.enter(e),e.phase==="cleared"&&(s.burst(o.position.clone().add(new b(0,1,0))),q("stage-menu").open=!1)),s.say(e.phase==="playing"?ce.message:"",1.6),j()}const _=()=>!m&&!g&&e.phase==="playing"&&!s.busy()&&!u,v=X=>e.lamps.find(ce=>ce.slot===X&&ce.island===e.island);function w(X){N();const ce=rt[e.level].points[X];!_()||!ce||!c[X].visible||s.walk(St(ce,e.level),()=>T({type:"collect",index:X}))}function N(){d&&(d=!1,s.stopWalk(),j())}function C(){if(!_()||e.id!==e.island)return;const X=U();if(!X){d=!1,j();return}d=!0,j();const ce=X.i;s.walk(St(rt[e.level].points[ce],e.level),()=>{d&&(T({type:"collect",index:ce}),C())})}function B(X){if(!_()||G[X].disabled||G[X].hidden)return;N();const ce=e.id===e.island,Ae=v(X),z={type:ce?"renew":"place",slot:X,lampId:Ae?.id},K=gx(rt[e.level].lamps[X]);s.walk(St(K,e.level),()=>T(z))}function U(){return rt[e.level].points.map((X,ce)=>({i:ce,d:oo(o,St(X,e.level))})).filter(({i:X})=>c[X].visible).sort((X,ce)=>X.d-ce.d)[0]}function F(){if(n&&s.nearGate())return p(!0);if(N(),!_())return;const X=U();if(X?.d<.95)return T({type:"collect",index:X.i});const ce=rt[e.level].lamps.map((Ae,z)=>({i:z,d:oo(o,St(Ae,e.level))})).filter(({i:Ae,d:z})=>z<1.15&&!G[Ae].disabled&&!G[Ae].hidden).sort((Ae,z)=>Ae.d-z.d)[0];if(ce)return B(ce.i);if(oo(o,St(rt[e.level].arch,e.level))<1)return T({type:"travel"});s.say("Move closer to a glow, a circle or the arch.",2)}q("gather").onclick=()=>d?N():C(),q("cross").onclick=()=>{N(),_()&&s.walk(St(rt[e.level].arch,e.level),()=>T({type:"travel"}))},q("swap").onclick=()=>T({type:"switch"}),q("retry").onclick=()=>{_()&&confirm("Restart this stage? Keep all shared growth and completed stages.")&&(q("stage-menu").open=!1,T({type:"retry"}))},q("advance").onclick=()=>{!_()||e.mode!=="demo"||(e.offset+=rt[e.level].refillMs,ne(),E(),j())},q("stage-motion").onclick=s.motion,q("stage-bloom").onclick=s.bloom,q("view-grove").onclick=()=>{n=!0,j(),s.toGrove()},q("recap").onclick=()=>{f(!1),n=!1,j()},q("replay").onclick=()=>{confirm("Play all three stages again? Your shared growth will stay.")&&(e=e_(e,Date.now()),n=!1,E(),s.enter(e),j())},q("start-normal").onclick=S,q("short-clock").onchange=()=>{q("clock-note").textContent=q("short-clock").checked?"Demo · 3 minutes per lantern":"48 hours per lantern",q("challenge-error").hidden=!0},window.addEventListener("storage",X=>{e&&X.key===za[e.mode]&&location.reload()});function O(X){const ce=i_(e,X);d&&(ce.title="Gathering · "+e.players[e.id].balance+" / "+rt[e.level].capacity+" glows",ce.detail="Following the sparks home. Stop anytime.");const Ae=s.busy();Ae?q("stage-actions").setAttribute("aria-busy","true"):q("stage-actions").removeAttribute("aria-busy");const z=G[ce.slot]??{visit:q("cross"),home:q("cross"),collect:q("gather"),switch:q("swap")}[ce.action];for(const te of q("stage-actions").querySelectorAll("button"))te.classList.toggle("next",!Ae&&!d&&te===z),Ae&&(te.disabled=!0);const K=(te,Ze)=>{q(te).textContent!==Ze&&(q(te).textContent=Ze)};K("hint",Ae?s.placing()?"Placing your lantern…":"Tending the lantern…":ce.title),K("why",Ae?"":ce.detail),q("outage").hidden=!ce.out,K("outage",ce.out)}function W(X){const Ae="Refill "+Math.max(0,Math.ceil((e.refillAt-X)/1e3))+"s";q("refill").textContent!==Ae&&(q("refill").textContent=Ae);let z=null;for(const te of e.lamps)An(te,X)!=="ash"&&(!z||te.lastLitAt<z.lastLitAt)&&(z=te);const K=q("expiry");if(K.hidden=!z,z){const te=Vu(z,X),Ze=z.island+"’s home · Lantern "+(z.slot+1)+" goes out in "+Wu(te);K.textContent!==Ze&&(K.textContent=Ze),K.classList.toggle("soon",te<=30)}q("stage-menu").open&&(q("lamp-times").textContent=e.lamps.map(te=>{const Ze=Math.ceil(wo(te,X)*100);return te.island+"’s home · Lantern "+(te.slot+1)+" · "+(Ze?(te.growthGranted?"Tended":"Waiting")+" · "+Ze+"% · "+Wu(Vu(te,X))+" left":"Out · "+te.sender+" can replace it")}).join(`
`))}function j(){const{id:X,island:ce,level:Ae,players:z,phase:K}=e,te=rt[Ae],Ze=X===ce,ge=z[X],Je=Os(e),{lit:bt,counts:je,tended:De,target:Fe}=Yo(e,Je),ve=bt.length;r=ve;const ot=K==="playing",I=K==="finished";q("map-view").hidden=!e.endingReward?.unlocked,q("trail-toggle").hidden=!ot&&!(I&&n),k.forEach((Me,re)=>{Me.disabled=re>Ae,Me.textContent=rt[re].name+(re>Ae?" · Locked":re<Ae||I?" ✓":" · Active")}),t.forEach((Me,re)=>{if(Me.group.visible=!1,!te.lamps[re])return;const[y,R]=St(te.lamps[re],Ae);Me.group.position.set(y,s.floorAt(y,R)+.06,R)}),q("stage-panel").hidden=!ot,q("stage-actions").hidden=!ot,q("stage-menu").hidden=!ot,q("stage-clear").hidden=K!=="cleared",q("completed").hidden=!I||n,q("recap").hidden=!I||!n,q("advance").textContent="Advance time · "+te.refillMs/1e3+"s",q("stage-name").textContent=te.name+" · "+(Ae+1)+" / 3",q("live-count").textContent="Lit · "+ve+" / "+2*Fe;const yt=[];for(const Me of["A","B"]){for(let R=0;R<Fe;R++){const D=document.createElement("i");Me==="B"&&R===0&&D.classList.add("second-resident"),R<je[nn(Me)]&&D.classList.add("lit"),R<De[Me]&&D.classList.add("tended"),yt.push(D)}const re=je[Me]===Fe&&De[Me]===Fe,y=q("tend-"+Me);y.textContent=Me+" · Place "+je[Me]+"/"+Fe+" · Tend "+De[Me]+"/"+Fe+(re?" ✓":""),y.classList.toggle("done",re)}q("segments").replaceChildren(...yt),q("location").textContent="Resident "+X+" · "+(Ze?"Your island":ce+"’s island"),q("balance").textContent=ge.balance,q("balance").nextElementSibling.textContent="/ "+te.capacity+" glows",q("growth").textContent=e.growth,q("objective").hidden=!ot,q("chapter").textContent=Ae===2?"Open the Quiet Gate":"Open the bridge to "+rt[Ae+1].name,q("goal").textContent="Each of you must place "+Fe+" lanterns and tend all "+Fe+" at home.",q("glow-status").hidden=!0,q("swap").disabled=q("cross").disabled=!1,q("swap").textContent="Switch to "+nn(X),q("cross").textContent=Ze?"Visit friend":"Return home",q("gather").hidden=!Ze,q("stage-growth").textContent=e.growth+" shared growth",c.forEach((Me,re)=>{const y=te.points[re];if(Me.visible=ot&&Ze&&!!y&&!ge.collected.includes(re)&&ge.balance<te.capacity,y){const[R,D]=St(y,Ae);Me.position.set(R,s.floorAt(R,D)+.5,D)}Z[re].hidden=!0,y&&(Z[re].dataset.label="Gather +"+Math.min(te.pickupAmount,te.capacity-ge.balance))});const it=Math.min(te.capacity-ge.balance,c.reduce((Me,re,y)=>Me+(re.visible?te.pickupAmount:0),0));q("find-glow").hidden=it<=0||d,q("find-glow").textContent="✧ Find a glow · "+it+" left",q("gather").disabled=it<=0,q("gather").textContent=d?"Stop":ge.balance>=te.capacity?"Full · "+ge.balance:"Gather all",G.forEach((Me,re)=>{if(!te.lamps[re]){Me.hidden=Me.disabled=!0;return}const y=v(re),R=y&&An(y,Je)!=="ash";if(Me.hidden=Ze&&(!R||y.growthGranted),Me.disabled=Ze?!R||y.growthGranted||!ge.balance:!!R||ge.balance<3,Me.textContent=(Ze?"Tend ":R?"Lit ":"Place ")+(re+1),Ae>0){const D=document.createElement("small");D.textContent=te.names[re],Me.append(D)}Me.setAttribute("aria-label",(Ze?"Tend ":R?"Lit ":"Place ")+(re+1)),Me.title=Ze?"Extend a received light · 1 glow":R?"Already lit":"Add one light · 3 glows"}),q("circles").hidden=G.every(Me=>Me.hidden),q("stage-actions").classList.toggle("with-slots",!q("circles").hidden),ot&&(O(Je),W(Je)),q("stage-clear").textContent=Ae===2?"The Quiet Gate awaits.":"The bridge to "+rt[Ae+1].name+" is lit.",I&&(q("end-swap").textContent="Switch to "+nn(e.id),q("revisit").hidden=!e.endingReward?.lastVisitedAt,q("history").replaceChildren(...e.results.map(({level:Me,live:re,seconds:y})=>{const R=document.createElement("p");return R.textContent=rt[Me].name+"  ·  "+re+" lights  ·  "+Math.floor(y/60)+"m "+y%60+"s",R})),q("total-growth").textContent=e.growth+" shared growth · All three islands connected.")}function ne(){const X=Os(e),ce=r-Ou(e,X),Ae=Jc(e,X);if(Ae!==e){const z=e.phase==="cleared";e=Ae,E(),z&&(s.enter(e,e.phase==="playing"),e.phase==="playing"&&s.say("Follow the lights to "+rt[e.level].name+".",5)),j()}else ce&&j();e.phase==="playing"&&(ce>0&&s.say(ce+(ce===1?" lantern went out.":" lanterns went out.")+" Replace each one and tend it again.",5),W(X))}function oe(X,ce){if(m){!s.revealing()&&!g&&!e.endingReward.revealSeen&&(e.endingReward.revealSeen=!0,E(),q("skip-view").hidden=!0,q("frame-view").hidden=!1),t.forEach(De=>De.group.visible=!1),c.forEach(De=>De.visible=!1);return}const Ae=s.nearGate(),z=n&&e.phase==="finished";if(q("enter-view").hidden=!z||u,z){const De=Ae?"Enter the view":s.walking()?"Walking to the gate…":"Walk to the Quiet Gate";q("enter-view").textContent!==De&&(q("enter-view").textContent=De),q("enter-view").disabled=g||!Ae&&s.walking()}d&&!s.walking()&&N(),ce-A>120&&(A=ce,ne()),!s.busy()&&q("stage-actions").hasAttribute("aria-busy")&&j();const K=e.clearedAt??Os(e),te=e.id===e.island;if(t.forEach(({group:De,lantern:Fe,ring:ve,ash:ot,light:I,halo:yt,materials:it},Me)=>{const re=v(Me),y=re?wo(re,K):0;De.visible=!!rt[e.level].lamps[Me]&&(!!re||!te),Fe.visible=y>0&&!(s.placing()&&i===Me),ot.visible=!!re&&!y;const R=re?.growthGranted,D=s.ambientMotion()?Math.sin(ce*.0024+Me):0,J=y*(R?1.25:.8+.14*D);ve.material.color.set(y?R?16763748:16772553:13153678),yt.material.opacity=J*.62,I.intensity=J*.78;for(const ee of it)ee.emissiveIntensity=J*.6}),q("trail-toggle").disabled=s.busy()||g,ce-Qe<50)return;u&&(X.updateMatrixWorld(),k.forEach((De,Fe)=>{const[ve,ot]=St([0,0],Fe),I=new b(ve,a,ot).project(X);De.style.left=(I.x+1)*50+"%"}));const Ze=ps(o.position.z),ge=Math.abs(o.position.z-Ze*Rn)>8.5,Je=Ze!==e.level||ge&&o.position.z<2*Rn,bt=e.level===2&&e.phase==="playing"&&oo(o,St(rt[2].arch,2))<1;q("trail-location").hidden=!Je&&!bt;const je=ge?"Light bridge":rt[Ze].name;q("trail-location").textContent=bt?te?"E · Visit friend":"E · Return home":je+(e.phase==="playing"?"  ·  Goal on "+rt[e.level].name:""),k.forEach((De,Fe)=>De.classList.toggle("here",Fe===Ze)),Qe=ce,x.forEach((De,Fe)=>{if(De.hidden=!0,u||e.level===0||e.phase!=="playing"||G[Fe].hidden||G[Fe].disabled)return;const ve=t[Fe].group.position.clone();ve.y+=te?.91:.55,ve.project(X),!(ve.z>1||ve.z<-1||Math.abs(ve.x)>.95||Math.abs(ve.y)>.75)&&(De.style.left=(ve.x+1)*50+"%",De.style.top=(1-ve.y)*50+"%",De.hidden=!1)}),c.forEach((De,Fe)=>{if(!De.visible){Z[Fe].hidden=!0;return}const ve=De.position.clone().project(X),ot=.41/(X.aspect*4.1),I=Math.abs(ve.x)<ot&&ve.y>-.41&&ve.y<.23;Z[Fe].hidden=I||ve.z>1||ve.z<-1||Math.abs(ve.x)>.95||Math.abs(ve.y)>.8,Z[Fe].style.left=(ve.x+1)*50+"%",Z[Fe].style.top=(1-ve.y)*50+"%"})}let Qe=0;return{frame:oe,interact:F,cancelHarvest:N,get unlocked(){return!!e?.endingReward?.unlocked},get active(){return!!e},get level(){return e.level},get finished(){return e?.phase==="finished"},get locked(){return g||!m&&(u||e?.phase==="cleared"||e?.phase==="finished"&&!n)}}}function r_(s){s.traverse(e=>{if(!e.isMesh)return;const t=e.material;t.metalness=0,t.roughnessMap=null,t.roughness=.94,t.normalScale.multiplyScalar(.52)})}function o_(s,e){s.traverse(t=>{if(!t.isMesh)return;const n=t.material;n.map.anisotropy=Bn.clamp(e,1,8),n.map.needsUpdate=!0,n.onBeforeCompile=i=>{i.vertexShader=`varying vec3 lawnPosition;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
lawnPosition = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=`varying vec3 lawnPosition;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    vec3 base = diffuseColor.rgb;
    float lawn = (1.-smoothstep(.18,.52,abs(lawnPosition.y+.94))) *
      smoothstep(.012,.065,base.g-base.b) * (1.-smoothstep(.04,.16,base.r-base.g));
    vec2 grid = lawnPosition.xz * 36.;
    vec2 cell = floor(grid);
    float seed = fract(sin(dot(cell,vec2(37.7,83.1)))*4375.21);
    vec2 uvBlade = fract(grid) - vec2(.3+.38*seed,.48);
    float edge = abs(uvBlade.x-uvBlade.y*(.2+seed*.45)) + abs(uvBlade.y)*.23;
    float blade = (1.-smoothstep(.022,.085,edge))*(1.-smoothstep(.12,.37,abs(uvBlade.y)));
    float fade = 1.-smoothstep(.22,.8,max(fwidth(grid.x),fwidth(grid.y)));
    diffuseColor.rgb *= mix(vec3(1.),vec3(.77,.99,.82),lawn);
    diffuseColor.rgb += lawn*blade*fade*vec3(.085,.102,.041);
   `)}})}class a_ extends RA{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new d_(t)}),this.register(function(t){return new f_(t)}),this.register(function(t){return new Z_(t)}),this.register(function(t){return new v_(t)}),this.register(function(t){return new M_(t)}),this.register(function(t){return new m_(t)}),this.register(function(t){return new g_(t)}),this.register(function(t){return new R_(t)}),this.register(function(t){return new k_(t)}),this.register(function(t){return new u_(t)}),this.register(function(t){return new G_(t)}),this.register(function(t){return new p_(t)}),this.register(function(t){return new __(t)}),this.register(function(t){return new x_(t)}),this.register(function(t){return new c_(t)}),this.register(function(t){return new E_(t)}),this.register(function(t){return new y_(t)})}load(e,t,n,i){const A=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=KA.extractUrlBase(e);r=KA.resolveURL(l,this.path)}else r=KA.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),A.manager.itemError(e),A.manager.itemEnd(e)},a=new Pd(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{A.parse(l,r,function(c){t(c),A.manager.itemEnd(e)},o)}catch(c){o(c)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let A;const r={},o={},a=new TextDecoder;if(typeof e=="string")A=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===nf){try{r[tt.KHR_BINARY_GLTF]=new S_(e)}catch(h){i&&i(h);return}A=JSON.parse(r[tt.KHR_BINARY_GLTF].content)}else A=JSON.parse(a.decode(e));else A=e;if(A.asset===void 0||A.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new O_(A,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const h=this.pluginCallbacks[c](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(A.extensionsUsed)for(let c=0;c<A.extensionsUsed.length;++c){const h=A.extensionsUsed[c],u=A.extensionsRequired||[];switch(h){case tt.KHR_MATERIALS_UNLIT:r[h]=new h_;break;case tt.KHR_DRACO_MESH_COMPRESSION:r[h]=new b_(A,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:r[h]=new w_;break;case tt.KHR_MESH_QUANTIZATION:r[h]=new T_;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,A){n.parse(e,t,i,A)})}}function l_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class c_{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const A=t[n];A.extensions&&A.extensions[this.name]&&A.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,A.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const A=t.json,a=((A.extensions&&A.extensions[this.name]||{}).lights||[])[e];let l;const c=new xe(16777215);a.color!==void 0&&c.setRGB(a.color[0],a.color[1],a.color[2],un);const h=a.range!==void 0?a.range:0;switch(a.type){case"directional":l=new Pc(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new kA(c),l.distance=h;break;case"spot":l=new $m(c),l.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,l.angle=a.spot.outerConeAngle,l.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return l.position.set(0,0,0),Kn(l,a),a.intensity!==void 0&&(l.intensity=a.intensity),l.name=t.createUniqueName(a.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,A=n.json.nodes[e],o=(A.extensions&&A.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(a){return n._getNodeRef(t.cache,o,a)})}}class h_{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(e,t,n){const i=[];e.color=new xe(1,1,1),e.opacity=1;const A=t.pbrMetallicRoughness;if(A){if(Array.isArray(A.baseColorFactor)){const r=A.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],un),e.opacity=r[3]}A.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",A.baseColorTexture,Ft))}return Promise.all(i)}}class u_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=i.extensions[this.name].emissiveStrength;return A!==void 0&&(t.emissiveIntensity=A),Promise.resolve()}}class d_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&A.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&A.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(A.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(o,o)}return Promise.all(A)}}class f_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=i.extensions[this.name];return t.dispersion=A.dispersion!==void 0?A.dispersion:0,Promise.resolve()}}class p_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&A.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&A.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(A)}}class m_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[];t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],un)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&A.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Ft)),r.sheenRoughnessTexture!==void 0&&A.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(A)}}class g_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&A.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(A)}}class R_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&A.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(o[0],o[1],o[2],un),Promise.all(A)}}class k_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=i.extensions[this.name];return t.ior=A.ior!==void 0?A.ior:1.5,Promise.resolve()}}class G_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&A.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(o[0],o[1],o[2],un),r.specularColorTexture!==void 0&&A.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Ft)),Promise.all(A)}}class x_{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&A.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(A)}}class __{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&A.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(A)}}class Z_{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const A=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,A.source,r)}}class v_{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,A=i.textures[e];if(!A.extensions||!A.extensions[t])return null;const r=A.extensions[t],o=i.images[r.source];let a=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(a=l)}return n.loadTextureImage(e,r.source,a)}}class M_{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,A=i.textures[e];if(!A.extensions||!A.extensions[t])return null;const r=A.extensions[t],o=i.images[r.source];let a=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(a=l)}return n.loadTextureImage(e,r.source,a)}}class E_{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],A=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return A.then(function(o){const a=i.byteOffset||0,l=i.byteLength||0,c=i.count,h=i.byteStride,u=new Uint8Array(o,a,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(c,h,u,i.mode,i.filter).then(function(d){return d.buffer}):r.ready.then(function(){const d=new ArrayBuffer(c*h);return r.decodeGltfBuffer(new Uint8Array(d),c,h,u,i.mode,i.filter),d})})}else return null}}class y_{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==wn.TRIANGLES&&l.mode!==wn.TRIANGLE_STRIP&&l.mode!==wn.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],a={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(c=>(a[l]=c,a[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const c=l.pop(),h=c.isGroup?c.children:[c],u=l[0].count,d=[];for(const m of h){const g=new He,p=new b,f=new Hn,k=new b(1,1,1),G=new xd(m.geometry,m.material,u);for(let x=0;x<u;x++)a.TRANSLATION&&p.fromBufferAttribute(a.TRANSLATION,x),a.ROTATION&&f.fromBufferAttribute(a.ROTATION,x),a.SCALE&&k.fromBufferAttribute(a.SCALE,x),G.setMatrixAt(x,g.compose(p,f,k));for(const x in a)if(x==="_COLOR_0"){const Z=a[x];G.instanceColor=new Vl(Z.array,Z.itemSize,Z.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,a[x]);Et.prototype.copy.call(G,m),this.parser.assignFinalMaterial(G),d.push(G)}return c.isGroup?(c.clear(),c.add(...d),c):d[0]}))}}const nf="glTF",UA=12,Hu={JSON:1313821514,BIN:5130562};class S_{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,UA),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==nf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-UA,A=new DataView(e,UA);let r=0;for(;r<i;){const o=A.getUint32(r,!0);r+=4;const a=A.getUint32(r,!0);if(r+=4,a===Hu.JSON){const l=new Uint8Array(e,UA+r,o);this.content=n.decode(l)}else if(a===Hu.BIN){const l=UA+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class b_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,A=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},a={},l={};for(const c in r){const h=ql[c]||c.toLowerCase();o[h]=r[c]}for(const c in e.attributes){const h=ql[c]||c.toLowerCase();if(r[c]!==void 0){const u=n.accessors[e.attributes[c]],d=js[u.componentType];l[h]=d.name,a[h]=u.normalized===!0}}return t.getDependency("bufferView",A).then(function(c){return new Promise(function(h,u){i.decodeDracoFile(c,function(d){for(const m in d.attributes){const g=d.attributes[m],p=a[m];p!==void 0&&(g.normalized=p)}h(d)},o,l,un,u)})})}}class w_{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class T_{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class sf extends Zr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,A=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[A+r];return t}interpolate_(e,t,n,i){const A=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=o*2,l=o*3,c=i-t,h=(n-t)/c,u=h*h,d=u*h,m=e*l,g=m-l,p=-2*d+3*u,f=d-u,k=1-p,G=f-u+h;for(let x=0;x!==o;x++){const Z=r[g+x+o],E=r[g+x+a]*c,S=r[m+x+o],T=r[m+x]*c;A[x]=k*Z+G*E+p*S+f*T}return A}}const C_=new Hn;class B_ extends sf{interpolate_(e,t,n,i){const A=super.interpolate_(e,t,n,i);return C_.fromArray(A).normalize().toArray(A),A}}const wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zu={9728:Lt,9729:Ot,9984:ed,9985:uo,9986:VA,9987:xi},Qu={33071:ti,33648:Zo,10497:nA},Qa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ql={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},I_={CUBICSPLINE:void 0,LINEAR:sr,STEP:ir},Xa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function D_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Mt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),s.DefaultMaterial}function os(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Kn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function N_(s,e,t){let n=!1,i=!1,A=!1;for(let l=0,c=e.length;l<c;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(A=!0),n&&i&&A)break}if(!n&&!i&&!A)return Promise.resolve(s);const r=[],o=[],a=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;r.push(u)}if(i){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(u)}if(A){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;a.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a)]).then(function(l){const c=l[0],h=l[1],u=l[2];return n&&(s.morphAttributes.position=c),i&&(s.morphAttributes.normal=h),A&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function P_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function F_(s){let e;const t=s.extensions&&s.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ya(t.attributes):e=s.indices+":"+Ya(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ya(s.targets[n]);return e}function Ya(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function $l(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function U_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const L_=new He;class O_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,A=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const a=o.match(/Version\/(\d+)/);i=n&&a?parseInt(a[1],10):-1,A=o.indexOf("Firefox")>-1,r=A?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||A&&r<98?this.textureLoader=new Dc(this.options.manager):this.textureLoader=new ng(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,A=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return os(A,o,i),Kn(o,i),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(o)})).then(function(){for(const a of o.scenes)a.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,A=t.length;i<A;i++){const r=t[i].joints;for(let o=0,a=r.length;o<a;o++)e[r[o]].isBone=!0}for(let i=0,A=e.length;i<A;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),A=(r,o)=>{const a=this.associations.get(r);a!=null&&this.associations.set(o,a);for(const[l,c]of r.children.entries())A(c,o.children[l])};return A(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const A=e(t[i]);A&&n.push(A)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(A){return A.loadNode&&A.loadNode(t)});break;case"mesh":i=this._invokeOne(function(A){return A.loadMesh&&A.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(A){return A.loadBufferView&&A.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(A){return A.loadMaterial&&A.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(A){return A.loadTexture&&A.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(A){return A.loadAnimation&&A.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(A){return A!=this&&A.getDependency&&A.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(A,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(A,r){n.load(KA.resolveURL(t.uri,i.path),A,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,A=t.byteOffset||0;return n.slice(A,A+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=Qa[i.type],o=js[i.componentType],a=i.normalized===!0,l=new o(i.count*r);return Promise.resolve(new Xt(l,r,a))}const A=[];return i.bufferView!==void 0?A.push(this.getDependency("bufferView",i.bufferView)):A.push(null),i.sparse!==void 0&&(A.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),A.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(A).then(function(r){const o=r[0],a=Qa[i.type],l=js[i.componentType],c=l.BYTES_PER_ELEMENT,h=c*a,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let g,p;if(d&&d!==h){const f=Math.floor(u/d),k="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count;let G=t.cache.get(k);G||(g=new l(o,f*d,i.count*d/c),G=new Rd(g,d/c),t.cache.add(k,G)),p=new ar(G,a,u%d/c,m)}else o===null?g=new l(i.count*a):g=new l(o,u,i.count*a),p=new Xt(g,a,m);if(i.sparse!==void 0){const f=Qa.SCALAR,k=js[i.sparse.indices.componentType],G=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,Z=new k(r[1],G,i.sparse.count*f),E=new l(r[2],x,i.sparse.count*a);o!==null&&(p=new Xt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,T=Z.length;S<T;S++){const _=Z[S];if(p.setX(_,E[S*a]),a>=2&&p.setY(_,E[S*a+1]),a>=3&&p.setZ(_,E[S*a+2]),a>=4&&p.setW(_,E[S*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){const t=this.json,n=this.options,A=t.textures[e].source,r=t.images[A];let o=this.textureLoader;if(r.uri){const a=n.manager.getHandler(r.uri);a!==null&&(o=a)}return this.loadTextureImage(e,A,o)}loadTextureImage(e,t,n){const i=this,A=this.json,r=A.textures[e],o=A.images[t],a=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[a])return this.textureCache[a];const l=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=r.name||o.name||"",c.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(c.name=o.uri);const u=(A.samplers||{})[r.sampler]||{};return c.magFilter=zu[u.magFilter]||Ot,c.minFilter=zu[u.minFilter]||xi,c.wrapS=Qu[u.wrapS]||nA,c.wrapT=Qu[u.wrapT]||nA,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==Lt&&c.minFilter!==Ot,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[a]=l,l}loadImageSource(e,t){const n=this,i=this.json,A=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const r=i.images[e],o=self.URL||self.webkitURL;let a=r.uri||"",l=!1;if(r.bufferView!==void 0)a=n.getDependency("bufferView",r.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:r.mimeType});return a=o.createObjectURL(u),a});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const c=Promise.resolve(a).then(function(h){return new Promise(function(u,d){let m=u;t.isImageBitmapLoader===!0&&(m=function(g){const p=new Vt(g);p.needsUpdate=!0,u(p)}),t.load(KA.resolveURL(h,A.path),m,void 0,d)})}).then(function(h){return l===!0&&o.revokeObjectURL(a),Kn(h,r),h.userData.mimeType=r.mimeType||U_(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),h});return this.sourceCache[e]=c,c}assignTexture(e,t,n,i){const A=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),A.extensions[tt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const a=A.associations.get(r);r=A.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),A.associations.set(r,a)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,A=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let a=this.cache.get(o);a||(a=new rA,zn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(o,a)),n=a}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let a=this.cache.get(o);a||(a=new Sc,zn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(o,a)),n=a}if(i||A||r){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),A&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let a=this.cache.get(o);a||(a=n.clone(),A&&(a.vertexColors=!0),r&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(o,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return Mt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,A=n.materials[e];let r;const o={},a=A.extensions||{},l=[];if(a[tt.KHR_MATERIALS_UNLIT]){const h=i[tt.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(o,A,t))}else{const h=A.pbrMetallicRoughness||{};if(o.color=new xe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],un),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Ft)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}A.doubleSided===!0&&(o.side=Cn);const c=A.alphaMode||Xa.OPAQUE;if(c===Xa.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,c===Xa.MASK&&(o.alphaTest=A.alphaCutoff!==void 0?A.alphaCutoff:.5)),A.normalTexture!==void 0&&r!==It&&(l.push(t.assignTexture(o,"normalMap",A.normalTexture)),o.normalScale=new ae(1,1),A.normalTexture.scale!==void 0)){const h=A.normalTexture.scale;o.normalScale.set(h,h)}if(A.occlusionTexture!==void 0&&r!==It&&(l.push(t.assignTexture(o,"aoMap",A.occlusionTexture)),A.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=A.occlusionTexture.strength)),A.emissiveFactor!==void 0&&r!==It){const h=A.emissiveFactor;o.emissive=new xe().setRGB(h[0],h[1],h[2],un)}return A.emissiveTexture!==void 0&&r!==It&&l.push(t.assignTexture(o,"emissiveMap",A.emissiveTexture,Ft)),Promise.all(l).then(function(){const h=new r(o);return A.name&&(h.name=A.name),Kn(h,A),t.associations.set(h,{materials:e}),A.extensions&&os(i,h,A),h})}createUniqueName(e){const t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function A(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(a){return Xu(a,o,t)})}const r=[];for(let o=0,a=e.length;o<a;o++){const l=e[o],c=F_(l),h=i[c];if(h)r.push(h.promise);else{let u;l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?u=A(l):u=Xu(new Rt,l,t),i[c]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,A=n.meshes[e],r=A.primitives,o=[];for(let a=0,l=r.length;a<l;a++){const c=r[a].material===void 0?D_(this.cache):this.getDependency("material",r[a].material);o.push(c)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(a){const l=a.slice(0,a.length-1),c=a[a.length-1],h=[];for(let d=0,m=c.length;d<m;d++){const g=c[d],p=r[d];let f;const k=l[d];if(p.mode===wn.TRIANGLES||p.mode===wn.TRIANGLE_STRIP||p.mode===wn.TRIANGLE_FAN||p.mode===void 0)f=A.isSkinnedMesh===!0?new em(g,k):new ze(g,k),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),p.mode===wn.TRIANGLE_STRIP?f.geometry=Fu(f.geometry,od):p.mode===wn.TRIANGLE_FAN&&(f.geometry=Fu(f.geometry,Ll));else if(p.mode===wn.LINES)f=new rm(g,k);else if(p.mode===wn.LINE_STRIP)f=new Uo(g,k);else if(p.mode===wn.LINE_LOOP)f=new om(g,k);else if(p.mode===wn.POINTS)f=new lr(g,k);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(f.geometry.morphAttributes).length>0&&P_(f,A),f.name=t.createUniqueName(A.name||"mesh_"+e),Kn(f,A),p.extensions&&os(i,f,p),t.assignFinalMaterial(f),h.push(f)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return A.extensions&&os(i,h[0],A),h[0];const u=new ct;A.extensions&&os(i,u,A),t.associations.set(u,{meshes:e});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(Bn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new vr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Kn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,A=t.joints.length;i<A;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const A=i.pop(),r=i,o=[],a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l];if(h){o.push(h);const u=new He;A!==null&&u.fromArray(A.array,l*16),a.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ec(o,a)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],A=i.name?i.name:"animation_"+e,r=[],o=[],a=[],l=[],c=[];for(let h=0,u=i.channels.length;h<u;h++){const d=i.channels[h],m=i.samplers[d.sampler],g=d.target,p=g.node,f=i.parameters!==void 0?i.parameters[m.input]:m.input,k=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(r.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",f)),a.push(this.getDependency("accessor",k)),l.push(m),c.push(g))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c)]).then(function(h){const u=h[0],d=h[1],m=h[2],g=h[3],p=h[4],f=[];for(let G=0,x=u.length;G<x;G++){const Z=u[G],E=d[G],S=m[G],T=g[G],_=p[G];if(Z===void 0)continue;Z.updateMatrix&&Z.updateMatrix();const v=n._createAnimationTracks(Z,E,S,T,_);if(v)for(let w=0;w<v.length;w++)f.push(v[w])}const k=new Xl(A,void 0,f);return Kn(k,i),k})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(A){const r=n._getNodeRef(n.meshCache,i.mesh,A);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let a=0,l=i.weights.length;a<l;a++)o.morphTargetInfluences[a]=i.weights[a]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],A=n._loadNodeShallow(e),r=[],o=i.children||[];for(let l=0,c=o.length;l<c;l++)r.push(n.getDependency("node",o[l]));const a=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([A,Promise.all(r),a]).then(function(l){const c=l[0],h=l[1],u=l[2];u!==null&&c.traverse(function(d){d.isSkinnedMesh&&d.bind(u,L_)});for(let d=0,m=h.length;d<m;d++)c.add(h[d]);return c})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const A=t.nodes[e],r=A.name?i.createUniqueName(A.name):"",o=[],a=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return a&&o.push(a),A.camera!==void 0&&o.push(i.getDependency("camera",A.camera).then(function(l){return i._getNodeRef(i.cameraCache,A.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let c;if(A.isBone===!0?c=new Gd:l.length>1?c=new ct:l.length===1?c=l[0]:c=new Et,c!==l[0])for(let h=0,u=l.length;h<u;h++)c.add(l[h]);if(A.name&&(c.userData.name=A.name,c.name=r),Kn(c,A),A.extensions&&os(n,c,A),A.matrix!==void 0){const h=new He;h.fromArray(A.matrix),c.applyMatrix4(h)}else A.translation!==void 0&&c.position.fromArray(A.translation),A.rotation!==void 0&&c.quaternion.fromArray(A.rotation),A.scale!==void 0&&c.scale.fromArray(A.scale);if(!i.associations.has(c))i.associations.set(c,{});else if(A.mesh!==void 0&&i.meshCache.refs[A.mesh]>1){const h=i.associations.get(c);i.associations.set(c,{...h})}return i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,A=new ct;n.name&&(A.name=i.createUniqueName(n.name)),Kn(A,n),n.extensions&&os(t,A,n);const r=n.nodes||[],o=[];for(let a=0,l=r.length;a<l;a++)o.push(i.getDependency("node",r[a]));return Promise.all(o).then(function(a){for(let c=0,h=a.length;c<h;c++)A.add(a[c]);const l=c=>{const h=new Map;for(const[u,d]of i.associations)(u instanceof zn||u instanceof Vt)&&h.set(u,d);return c.traverse(u=>{const d=i.associations.get(u);d!=null&&h.set(u,d)}),h};return i.associations=l(A),A})}_createAnimationTracks(e,t,n,i,A){const r=[],o=e.name?e.name:e.uuid,a=[];Ui[A.path]===Ui.weights?e.traverse(function(u){u.morphTargetInfluences&&a.push(u.name?u.name:u.uuid)}):a.push(o);let l;switch(Ui[A.path]){case Ui.weights:l=aA;break;case Ui.rotation:l=lA;break;case Ui.translation:case Ui.scale:l=cA;break;default:n.itemSize===1?l=aA:l=cA;break}const c=i.interpolation!==void 0?I_[i.interpolation]:sr,h=this._getArrayFromAccessor(n);for(let u=0,d=a.length;u<d;u++){const m=new l(a[u]+"."+Ui[A.path],t.array,h,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=$l(t.constructor),i=new Float32Array(t.length);for(let A=0,r=t.length;A<r;A++)i[A]=t[A]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof lA?B_:sf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function V_(s,e,t){const n=e.attributes,i=new kn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],a=o.min,l=o.max;if(a!==void 0&&l!==void 0){if(i.set(new b(a[0],a[1],a[2]),new b(l[0],l[1],l[2])),o.normalized){const c=$l(js[o.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const A=e.targets;if(A!==void 0){const o=new b,a=new b;for(let l=0,c=A.length;l<c;l++){const h=A[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],d=u.min,m=u.max;if(d!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),u.normalized){const g=$l(js[u.componentType]);a.multiplyScalar(g)}o.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const r=new ci;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function Xu(s,e,t){const n=e.attributes,i=[];function A(r,o){return t.getDependency("accessor",r).then(function(a){s.setAttribute(o,a)})}for(const r in n){const o=ql[r]||r.toLowerCase();o in s.attributes||i.push(A(n[r],o))}if(e.indices!==void 0&&!s.index){const r=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(r)}return st.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Kn(s,e),V_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?N_(s,e.targets,t):s})}function W_(s){const e=new ct;s.add(e);for(const[t,n,i]of[[-.594,-.946,-1.439],[4.325,-.876,2.647],[-2.313,-.926,5.214]]){const A=new ct;A.position.set(t,n,i),e.add(A);const r=new ze(new gn(1,12,8),new Mt({color:9149794,roughness:1}));r.scale.set(.32,.055,.31),A.add(r);for(let o=0;o<3;o++){const a=new ze(new gn(1,10,7),new Mt({color:o===0?10263683:8687981,roughness:1}));a.scale.set(.12+o*.025,.1+o*.025,.1),a.position.set((o-1)*.14,.09,Math.sin(o*2)*.12),A.add(a)}for(let o=0;o<7;o++){const a=new ze(new gn(1,8,6),new Mt({color:o%2?7965778:10136944,roughness:1}));a.scale.set(.04,.19,.065),a.position.set(Math.cos(o*2.4)*.23,.15,Math.sin(o*2.4)*.23),a.rotation.z=Math.cos(o*2.4)*.4,a.rotation.x=Math.sin(o*2.4)*.4,A.add(a)}}}const H_={home:{spawn:[-2,2],yaw:-1.5,distance:4.8,height:2.1,target:1.1,fov:52},friend:{spawn:[0,3.5],yaw:.35,distance:4.6,height:2.9,target:1.1,fov:52}},ec=(s,e)=>H_[s===e?"home":"friend"];function z_(s,e,t){const n=new b(0,1,0),i=new b,A={value:qi.map(([d,m])=>new vt(...d,...m))},r={value:0};function o(d){d.uniforms.road=A,d.uniforms.unlocked=r,d.vertexShader=`varying vec3 mistRay;
`+d.vertexShader.replace("gl_Position = projectionMatrix * mvPosition;","mistRay=mvPosition.xyz*mat3(viewMatrix);gl_Position=projectionMatrix*mvPosition;"),d.fragmentShader=`varying vec3 mistRay;uniform vec4 road[2];uniform float unlocked;
`+d.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   if(mistRay.y<-.001 && unlocked>0.){
     vec2 p=cameraPosition.xz+mistRay.xz*((-.97-cameraPosition.y)/mistRay.y);
     for(int i=0;i<2;i++){
       if(float(i)>=unlocked)break;
       vec2 a=road[i].xy,v=road[i].zw-a;
       float u=clamp(dot(p-a,v)/dot(v,v),0.,1.);
       float d=length(p-a-v*u);
       diffuseColor.a*=mix(.025,1.,smoothstep(.92,2.6,d));
     }
   }`)}const a=new b,l=new b,c=new b,h=Bn.smoothstep,u=[0,1,2,3].map(d=>{const m=d===3,[g,p]=m?[0,0]:St([0,0],d),f=[[.12,0,-.66,3.6,1.19,.92],[.15,-.7,-.36,1.88,.91,.93],[.16,.63,-.34,2.04,.88,.96],[.09,-.05,-.37,2.13,.78,.76],[.24,-.99,-.39,1.95,1.06,.82],[.22,.98,-.32,1.74,.86,.86]].map(([k,G,x,Z,E,S],T)=>{const _=new Hi({map:t[(d+T)%4],color:new xe(1.17,1.13,1.26),transparent:!0,depthWrite:!1,fog:!1});m||(_.onBeforeCompile=o);const v=new Wi(_);return s.add(v),{sprite:v,depth:k,across:G,rise:x,width:Z,height:E,alpha:S,phase:d*2.38+T*4.6}});return{guest:m,x:g,z:p,layers:f,radius:m?3.85:9.7}});return(d,m,g,p)=>{r.value=p;for(const{guest:f,x:k,z:G,layers:x,radius:Z}of u){f?c.copy(g.position):c.set(k,-.94,G),a.subVectors(e.position,c);const E=a.length();a.normalize(),l.crossVectors(n,a).normalize(),i.crossVectors(a,l);const S=f?g.visible&&!m?1:0:m?.81:h(E,12.6,22);for(const T of x){const _=T.sprite;if(_.visible=S>.002,!_.visible)continue;const v=d*.079+T.phase,w=T.across+Math.sin(v)*.087,N=Math.abs(T.across)>.4,C=f?.048:N?.01:-.045,B=m?.18:Math.max(T.depth,Math.min(.58,(Z+.6)/E))+.014*Math.cos(v),U=Z*(1-B);_.position.copy(c).addScaledVector(a,B*E).addScaledVector(l,U*w),m?_.position.addScaledVector(i,U*(T.rise-.55+Math.cos(v*.71)*.045)):_.position.y+=U*(T.rise+C+Math.cos(v*.71)*.025),_.scale.set(T.width*U,T.height*U,1),_.material.opacity=T.alpha*S}}}}function Q_(s,e){let t=!matchMedia("(prefers-reduced-motion: reduce)").matches;const n=new ze(new gn(90,24,16),new Ut({side:sn,depthWrite:!1,fog:!1,uniforms:{top:{value:new xe("#679af4")},horizon:{value:new xe("#b7cafa")},bottom:{value:new xe("#c8b8df")}},vertexShader:"varying vec3 direction; void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction; uniform vec3 top,horizon,bottom;void main(){float h=normalize(direction).y;vec3 color=mix(horizon,top,smoothstep(-.13,.32,h));color=mix(color,bottom,(1.-smoothstep(-.6,-.05,h)));gl_FragColor=vec4(color,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.renderOrder=-100,s.add(n);const i=new Dc,A=Array.from({length:4},(Z,E)=>{const S=i.load(`./bank-${E}.png`);return S.colorSpace=Ft,S}),r=[];function o(Z,E,S,T,_,v,w,N){const C=new Hi({map:A[Z%A.length],color:N,opacity:w,transparent:!0,depthWrite:!1,fog:!1}),B=new Wi(C);B.position.set(E,S,T),B.scale.set(_,v,1),s.add(B),r.push({sprite:B,x:E,z:T,phase:Z*1.79})}for(let Z=0;Z<18;Z++){const E=Z*Math.PI/9;o(Z,44*Math.cos(E),1.2+1.8*Math.sin(Z*2.2),44*Math.sin(E),26,10+Z%5,.87,15132406)}for(let Z=0;Z<13;Z++){const E=(Z+.4)*Math.PI*2/13;o(Z+18,34*Math.cos(E),-2.1+.8*Math.cos(Z),34*Math.sin(E),27+Z%3,11+Z%4,.98,16775927)}for(let Z=0;Z<12;Z++){const E=Z*Math.PI/6;o(Z+50,19*Math.cos(E),-7.8+.55*Math.sin(E*3),19*Math.sin(E),24,11.8,.91,16446463)}const a=z_(s,e,A),l=new ct;s.add(l);for(let Z=0;Z<15;Z++){const E=new Wi(new Hi({map:A[Z%4],color:14871551,opacity:.68,transparent:!0,fog:!1,depthWrite:!1}));E.position.set((Z%3-1)*20,-12,Math.floor(Z/3)*18-12),E.scale.set(36,18,1),l.add(E)}const c=document.createElement("canvas");c.width=c.height=64;const h=c.getContext("2d"),u=h.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,"rgba(255,249,212,1)"),u.addColorStop(.18,"rgba(255,227,153,.7)"),u.addColorStop(1,"rgba(255,227,153,0)"),h.fillStyle=u,h.fillRect(0,0,64,64);const d=new Lo(c),m=45,g=new Float32Array(m*3),p=new Float32Array(m*3);for(let Z=0;Z<m;Z++)g[Z*3]=Math.sin(Z*4.7)*6.5,g[Z*3+1]=-.5+Z%9*.18,g[Z*3+2]=Math.cos(Z*3.1)*6;p.set(g);const f=new Rt;f.setAttribute("position",new Xt(p,3));const k=new lr(f,new rA({map:d,color:16768927,size:.1,transparent:!0,opacity:.6,depthWrite:!1,blending:us}));s.add(k);let G=0;const x=[];return{get moving(){return t},toggle(){return t=!t,t},burst(Z){if(!t)return;const E=18,S=new Rt,T=new Float32Array(E*3);S.setAttribute("position",new Xt(T,3));const _=new lr(S,new rA({map:d,color:16767385,size:.13,transparent:!0,opacity:1,depthWrite:!1,blending:us}));_.position.copy(Z),s.add(_),x.push({points:_,data:T,age:0})},update(Z,E=0,S=!1,T,_=0){n.position.copy(e.position),t&&(G+=Z);const v=G;k.position.z=E,l.visible=S,a(v,S,T,_);for(const w of r)w.sprite.visible=!S,w.sprite.position.x=w.x+Math.sin(v*.022+w.phase)*.55,w.sprite.position.z=w.z+E+Math.cos(v*.02+w.phase)*.7;for(let w=0;w<m;w++)p[w*3]=g[w*3]+Math.sin(v*.16+w)*.18,p[w*3+1]=g[w*3+1]+Math.sin(v*.22+w)*.14;f.attributes.position.needsUpdate=!0;for(let w=x.length-1;w>=0;w--){const N=x[w];N.age+=Z;for(let C=0;C<18;C++){const B=C*2.39996;N.data[C*3]=Math.cos(B)*N.age*.55,N.data[C*3+1]=N.age*.55+Math.sin(C)*N.age*.15,N.data[C*3+2]=Math.sin(B)*N.age*.55}N.points.geometry.attributes.position.needsUpdate=!0,N.points.material.opacity=Math.max(0,1-N.age/1.15),N.age>1.15&&(s.remove(N.points),N.points.geometry.dispose(),N.points.material.dispose(),x.splice(w,1))}}}}const Go={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _A{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const X_=new vr(-1,1,1,-1,0,1);class Y_ extends Rt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}}const J_=new Y_;class jc{constructor(e){this._mesh=new ze(J_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,X_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Af extends _A{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=or.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new jc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Yu extends _A{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),A=e.state;A.buffers.color.setMask(!1),A.buffers.depth.setMask(!1),A.buffers.color.setLocked(!0),A.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),A.buffers.stencil.setTest(!0),A.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),A.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),A.buffers.stencil.setClear(o),A.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),A.buffers.color.setLocked(!1),A.buffers.depth.setLocked(!1),A.buffers.color.setMask(!0),A.buffers.depth.setMask(!0),A.buffers.stencil.setLocked(!1),A.buffers.stencil.setFunc(i.EQUAL,1,4294967295),A.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),A.buffers.stencil.setLocked(!0)}}class j_ extends _A{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class K_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:En}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Af(Go),this.copyPass.material.blending=ii,this.clock=new Fd}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,A=this.passes.length;i<A;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const o=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Yu!==void 0&&(r instanceof Yu?n=!0:r instanceof j_&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let A=0;A<this.passes.length;A++)this.passes[A].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class q_ extends _A{constructor(e,t,n=null,i=null,A=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=A,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new xe}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let A,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(A=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(A),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}}const $_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class hA extends _A{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let A=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new mn(A,r,{type:En}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new mn(A,r,{type:En});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new mn(A,r,{type:En});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),A=Math.round(A/2),r=Math.round(r/2)}const o=$_;this.highPassUniforms=or.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ut({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const a=[6,10,14,18,22];A=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ae(1/A,1/r),A=Math.round(A/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=or.clone(Go.uniforms),this.blendMaterial=new Ut({uniforms:this.copyUniforms,vertexShader:Go.vertexShader,fragmentShader:Go.fragmentShader,premultipliedAlpha:!0,blending:us,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new It,this._fsQuad=new jc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let A=0;A<this.nMips;A++)this.renderTargetsHorizontal[A].setSize(n,i),this.renderTargetsVertical[A].setSize(n,i),this.separableBlurMaterials[A].uniforms.invSize.value=new ae(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,A){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),A&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[a].uniforms.direction.value=hA.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=hA.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,A&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new Ut({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}hA.BlurDirectionX=new ae(1,0);hA.BlurDirectionY=new ae(0,1);const ao={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class eZ extends _A{constructor(){super(),this.isOutputPass=!0,this.uniforms=or.clone(ao.uniforms),this.material=new Bd({name:ao.name,uniforms:this.uniforms,vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader}),this._fsQuad=new jc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ac?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ac&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const tZ=`
 uniform sampler2D tDiffuse;
 uniform vec2 sunUv;
 uniform float strength;
 varying vec2 vUv;
 void main(){
   vec4 source=texture2D(tDiffuse,vUv);
   vec3 c=source.rgb;
   float l=dot(c,vec3(.2126,.7152,.0722));
   float shade=1.-smoothstep(.1,1.4,l);
   c=mix(vec3(l),c,.94);
   c+=vec3(.013,.012,.009)*shade;
   c*=vec3(1.025,1.015,1.0);
   if(strength>0.){
     vec2 delta=sunUv-vUv;
     float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
     float scatter=0.;
     for(int i=0;i<18;i++){
       float u=(float(i)+jitter)/18.;
       vec3 s=texture2D(tDiffuse,vUv+delta*u*.90).rgb;
       scatter+=smoothstep(.68,2.8,s.r)*smoothstep(.30,1.1,s.g)*(.94-.52*u);
     }
     float weight=strength*(1.-smoothstep(.08,.68,length(delta)));
     c+=vec3(.008,.003,.0008)*scatter*weight;
     c*=1.-.18*dot(vUv-.5,vUv-.5)*strength;
   }
   gl_FragColor=vec4(c,source.a);
 }`;function nZ(s,e,t){const n=new K_(s);n.addPass(new q_(e,t));const i=new hA(new ae(innerWidth,innerHeight),.32,.7,1.15);n.addPass(i);const A=new Af(new Ut({uniforms:{tDiffuse:{value:null},sunUv:{value:new ae},strength:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:tZ}));n.addPass(A),n.addPass(new eZ);let r=!0,o=!1;const a=new b;return{get enabled(){return r},toggle(){return r=!r,r},sunset(l){o=l,i.strength=l?.26:.32,i.threshold=l?1.03:1.15},render(l){if(!r)return s.render(e,t);let c=0;o&&(t.updateMatrixWorld(),a.set(100,.6,21.8).add(t.position).project(t),a.z<1&&a.z>0&&Math.abs(a.x)<1&&Math.abs(a.y)<1&&(A.uniforms.sunUv.value.set(.5+.5*a.x,.5+.5*a.y),c=Math.min(1,(1-Math.max(Math.abs(a.x),Math.abs(a.y)))*6))),A.uniforms.strength.value=c,n.render(l)},resize(){n.setSize(innerWidth,innerHeight)}}}const Jo=new URLSearchParams(location.search).has("record"),Se=s=>document.getElementById(s),ht=-.94,rf="between-islands-v2-";let Qt="normal",et=pr(),Oe="A",At="A",Un=!1;try{const s=Jo?null:JSON.parse(localStorage.getItem("between-islands-view-v2"));s&&["normal","demo"].includes(s.mode)&&["A","B"].includes(s.id)&&["A","B"].includes(s.island)&&({mode:Qt,id:Oe,island:At}=s)}catch{}function Kc(s){if(Jo)return pr(s);let e=null;try{e=JSON.parse(localStorage.getItem(rf+s)),!e&&s==="demo"&&(e=Jx(JSON.parse(localStorage.getItem("between-islands-v1"))))}catch{}return Qc(e)&&e.mode===s?e:pr(s)}et=Kc(Qt);let mr={};try{const s=JSON.parse(localStorage.getItem("between-islands-traces-v1"));s&&typeof s=="object"&&(mr=s)}catch{}const at=new qp;at.background=new xe("#aabec9");at.fog=new vc("#aabec9",25,65);const Bt=new cn(48,innerWidth/innerHeight,.1,120),qt=new ux({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Jo});qt.setSize(innerWidth,innerHeight);qt.setPixelRatio(Math.min(devicePixelRatio,1.5));qt.outputColorSpace=Ft;qt.toneMapping=Po;qt.toneMappingExposure=1.08;qt.domElement.setAttribute("aria-label","Island: drag to look, click to walk");document.body.prepend(qt.domElement);const xo=new Km(15199730,8227189,1.95);at.add(xo);const qc=new Pc(16771270,2.7);qc.position.set(-10,12,8);at.add(qc);const $c=new ct;at.add($c);const Jt=Q_($c,Bt);let eh,lo,Ai=!1,Gi=0,co,To=!1;function of(){return lo||(lo=zx($s,at,ht).then(s=>eh=s).catch(s=>(lo=null,console.warn("Cloudrest is not ready",s),null))),lo}const gr=nZ(qt,at,Bt),Ie=new ct;at.add(Ie);Ie.position.set(0,ht,3);let Ks,tc,qs,zs,uA,Oi,Gt=null,hn=!1,jt=.4,ln=null,Pt=null,Pn=null,af=null,nc=0,Ju=0,vi=ec(Oe,At);const Qn=new ct;Qn.position.set(16.8,.52,6.8);at.add(Qn);const tn=new Set,iZ=new Fd,Ti=[],lf=[],$s=new a_,ju=new b;function Dt(s,e=7){Se("msg").textContent=s,nc=performance.now()+e*1e3}function dA(){if(!Jo)try{localStorage.setItem(rf+Qt,JSON.stringify(et)),localStorage.setItem("between-islands-view-v2",JSON.stringify({mode:Qt,id:Oe,island:At})),localStorage.setItem("between-islands-traces-v1",JSON.stringify(mr))}catch{Dt("Your browser could not save this visit. Keep this tab open.")}}function vn(){return Date.now()+(Qt==="demo"?et.offset:0)}function Ji(){return et.lamps.find(s=>s.island===At)}function qA(s,e){const t=new kn().setFromObject(s),n=t.getSize(new b);s.scale.multiplyScalar(e/Math.max(n.x,n.y,n.z));const i=new kn().setFromObject(s),A=i.getCenter(new b);return s.position.sub(new b(A.x,i.min.y,A.z)),s}const Tn=new ct;at.add(Tn);const th=new kA(16765587,1.6,3);th.position.y=-.16;Tn.add(th);const fA=new ct,Rs=new ct,Rr=new ct;at.add(fA,Rs,Rr);Rs.position.set(Yt[0],ht+.02,Yt[1]);for(let s=0;s<11;s++){const e=new ze(new wc(.045+s%3*.014,0),new Mt({color:s%2?7829871:5857113,roughness:1}));e.position.set(Math.cos(s*2.4)*.19,.035,Math.sin(s*2.4)*.19),e.scale.y=.4,Rs.add(e)}const jo=new kA(16762230,0,6);jo.position.set(Yt[0],ht+.28,Yt[1]);at.add(jo);const Co=document.createElement("canvas");Co.width=Co.height=128;const nh=Co.getContext("2d"),Ko=nh.createRadialGradient(64,64,0,64,64,64);Ko.addColorStop(0,"rgba(255,214,136,.8)");Ko.addColorStop(.35,"rgba(255,206,111,.35)");Ko.addColorStop(1,"rgba(255,206,111,0)");nh.fillStyle=Ko;nh.fillRect(0,0,128,128);const yi=new ze(new gs(1.9,1.9),new It({map:new Lo(Co),transparent:!0,depthWrite:!1,blending:us,toneMapped:!1}));yi.rotation.x=-Math.PI/2;yi.position.set(Yt[0],ht+.04,Yt[1]);at.add(yi);const li=new ze(new Yi(.55,.025,8,40),new It({color:15258268}));li.rotation.x=-Math.PI/2;li.position.set(Yt[0],ht+.025,Yt[1]);at.add(li);const ZA=new ze(new Ki(.64,.69,.12,32),new Mt({color:11973530,roughness:1}));ZA.position.set(Yt[0],ht-.045,Yt[1]);at.add(ZA);const Bo=document.createElement("canvas");Bo.width=Bo.height=96;const ih=Bo.getContext("2d"),qo=ih.createRadialGradient(48,48,3,48,48,48);qo.addColorStop(0,"rgba(255,255,255,0.86)");qo.addColorStop(.45,"rgba(255,255,255,0.48)");qo.addColorStop(1,"rgba(255,255,255,0)");ih.fillStyle=qo;ih.fillRect(0,0,96,96);const Io=new ze(new gs(.96,.69),new It({map:new Lo(Bo),color:4734776,transparent:!0,opacity:.42,depthWrite:!1}));Io.rotation.x=-Math.PI/2;at.add(Io);for(let s=0;s<Math.max(...rt.map(e=>e.points.length));s++){const e=new ze(new Vo(.11,1),new Mt({color:16773049,emissive:16762996,emissiveIntensity:2})),[t,n]=Xo[s]??[0,0];e.position.set(t,ht+.5,n),e.userData.index=s,at.add(e),Ti.push(e)}Se("challenge")||W_(at);const ji=new ct,Mr=new ct,pA=new ct;at.add(ji,Mr,pA);const cf=new Mt({color:8427386,roughness:1}),sh=new Mt({color:9607820,roughness:1}),hf=new ze(new Ki(2.5,1.9,.7,32),cf);hf.position.set(0,ht-.35,11);ji.add(hf);for(let s=0;s<11;s++){const e=new ze(new Ci(1.6,.15,.4),sh);e.position.set(0,ht-.075,6.6+s*.37),Mr.add(e)}for(const[s,e]of[[-1.4,10.5],[1.3,11.1],[-.9,12.4]]){const t=new ze(new Ki(.08,.12,.8,8),new Mt({color:9142379}));t.position.set(s,ht+.4,e),ji.add(t);for(let n=0;n<2;n++){const i=new ze(new Vo(.65,2),cf);i.position.set(s+(n?.13:0),ht+1+n*.35,e),i.scale.set(1,.8,.9),ji.add(i)}}const uf=new ze(new Ci(1,.15,.35),sh);uf.position.set(.5,ht+.25,12.3);ji.add(uf);const vA=new ct;at.add(vA);for(const s of[-.9,.9]){const e=new ze(new Ki(.045,.065,.8,8),sh);e.position.set(s,ht+.4,6.8),vA.add(e)}const sZ=new Uo(new Rt().setFromPoints([new b(-.9,ht+.6,6.8),new b(0,ht+.45,6.8),new b(.9,ht+.6,6.8)]),new Sc({color:14208687}));vA.add(sZ);const $o=Se("challenge")?Lx():new ze(new Yi(.58,.035,8,32,Math.PI),new Mt({color:12960936,emissive:12824440,emissiveIntensity:.15}));$o.position.set(Xi[0],ht+.6,Xi[1]);$o.rotation.y=Math.PI/2;at.add($o);for(let s=0;s<12;s++){const e=s%2?.8:-.8,t=6.5+Math.floor(s/2)*.68,n=new ze(new gn(.06,10,8),new It({color:16766348}));n.position.set(e,ht+.65,t),pA.add(n)}function ea(s,e,t,n){const i=document.createElement("button");i.className="pin "+e,i.setAttribute("aria-label",s),i.textContent=e==="glow"?"✧":s,i.onclick=()=>{hn&&Un&&!Gt&&n()},Se("scene-pins").append(i);const A={button:i,pos:t,kind:e};return i.dataset.label=s,lf.push(A),A}function ri(s,e,t){!hn||!Un||Gt||(Pt=new b(s,ht,e),Pn=t)}Se("challenge")||Ti.forEach((s,e)=>{const t=ea(`Gather glow ${e+1}`,"glow",s.position,()=>ri(s.position.x,s.position.z,()=>kr({type:"collect",index:e})));t.coin=s});const $A=!Se("challenge")&&ea("Leave lantern · 3 glows","place",new b(Yt[0],ht+.8,Yt[1]),()=>ri(...Yt,()=>ff())),er=!Se("challenge")&&ea("Visit friend","place",new b(Xi[0],ht+1.4,Xi[1]),()=>ri(...Xi,Ah));er&&er.button.classList.add("crossing");$A&&$A.button.classList.add("lantern");const ho=!Se("challenge")&&ea("A shared path","place",new b(0,ht+1,8.8),()=>{et.growth?ri(0,10.3,()=>Dt("A little more room for the two of you.")):Dt("When a friend tends a lantern, this shared path will open.")});Se("find-glow").onclick=()=>{if(!Un||!hn||Gt)return;const e=Ti.filter(t=>t.visible).sort((t,n)=>t.position.distanceToSquared(Ie.position)-n.position.distanceToSquared(Ie.position))[0];e&&(Pt=null,Pn=null,Si=null,jt=Math.atan2(Ie.position.x-e.position.x,Ie.position.z-e.position.z),Dt("Follow the gold spark. Click its star to gather it."))};let ic,df,Kt;const cs=(s,e)=>Ai?Zi:ht+(Kt?Js(s,e):0);let Si=null,LA=0,Ja=0,Do=!1;function No(s,e){if(Ai){Vc(...s)&&ri(...s,e);return}const t=Mx([Ie.position.x,Ie.position.z],s,Zt.level,Zt.finished);if(!t.length){Dt("Stay on the path.",1.5);return}function n(){const[i,A]=t.shift(),r=Ie.position.x-i,o=Ie.position.z-A;Math.hypot(r,o)>1.15&&(Si=Math.atan2(r,o)),ri(i,A,t.length?n:e)}n()}function AZ(s,e=!1){To=!1,Oe=s.id,At=s.island,Un=!0,Se("welcome").hidden=!0,Kt.update(s.level,s.phase==="finished"),e?(tn.clear(),No(St(pn[s.level].center,s.level),()=>Dt("Welcome to "+rt[s.level].name+" Island.",2))):ks(s.level*Rn),Qn.visible=Oe===At;for(const t of[fA,li,ZA,yi,Rs,Rr,ji,vA,Mr,pA])t.visible=!1;jo.intensity=0,Dt("",0)}const Zt=Se("challenge")&&A_({previous:Kc,previousView:()=>({mode:Qt,id:Oe,island:At}),actor:Ie,ground:ht,floorAt:cs,coins:Ti,scene:at,enter:AZ,ready:()=>hn&&ic&&df,assets:()=>({pad:ZA,ring:li,halo:yi,ash:Rs,lantern:ic}),ambientMotion:()=>Jt.moving,busy:()=>!!Gt,placing:()=>Gt?.type==="place",burst:s=>Jt.burst(s),say:Dt,walk:No,walking:()=>!!Pt,stopWalk:()=>{Pt=null,Pn=null},animate:(s,e)=>{Si=Zt.level===2?-.98:.76,Gt={type:s,point:e,start:performance.now(),from:Tn.position.clone()}},showMap:s=>{Do=s,Kt.overview(s),Bt.far=s?500:120,Bt.updateProjectionMatrix(),tn.clear(),ln=null,at.fog.far=s?550:58,at.fog.near=s?460:20,Qn.visible=!s&&Oe===At,s||_o()},endingReady:of,nearGate:()=>Math.hypot(Ie.position.x-ei[0],Ie.position.z-ei[1])<1.8,toGrove:()=>No(Hx,()=>{Si=Math.PI+.62,To=!0}),gateView:()=>To,setView(s,e){return s?(co={pos:Ie.position.clone(),yaw:jt,settings:vi},Ie.position.set(Qi[0],Zi,Qi[1]),jt=-Math.PI/2,Gi=e&&Jt.moving?3.6:0,vi={distance:6.28,height:3.28,target:2.34}):(Ie.position.copy(co.pos),jt=co.yaw,vi=co.settings,Gi=0),Ai=s,Si=null,Pt=Pn=null,tn.clear(),ln=null,Ie.rotation.y=jt+Math.PI,$c.visible=!s,Qn.visible=!s&&Oe===At,qt.shadowMap.enabled=s,qt.shadowMap.type=zA,Ie.traverse(t=>{t.isMesh&&(t.castShadow=s)}),xo.color.set(s?14149119:15199730),xo.groundColor.set(s?8611192:8227189),xo.intensity=s?1.12:1.95,qc.intensity=s?.87:2.7,gr.sunset(s),Kt.terrace(s),eh.setView(s),Kt.update(s?2:Zt.level,s||Zt.finished),Bt.far=s?200:120,Bt.fov=s?48:vi.fov,Bt.updateProjectionMatrix(),at.fog.color.set(s?16766141:11189961),at.fog.near=s?76:20,at.fog.far=s?198:58,_o(),Dt("",0),Gi>0},revealing:()=>Gi>0,skip:()=>{Gi=0},frameGate:()=>{Pt=Pn=null,Ie.position.set(Qi[0],Zi,Qi[1]),jt=-Math.PI/2,Ie.rotation.y=jt+Math.PI,_o()},motion:()=>{Se("stage-motion").textContent=Jt.toggle()?"Motion · on":"Motion · off"},bloom:()=>{Se("stage-bloom").textContent=gr.toggle()?"Soft glow · on":"Soft glow · off"}});function Xn(){if(Zt){Qn.visible=Oe===At;return}for(const n of Ti)n.visible=n.userData.index<Xo.length&&At===Oe&&!et.players[Oe].collected.includes(n.userData.index)&&(n.userData.index!==5||et.growth>0)&&et.players[Oe].balance<6;const s=Ti.filter(n=>n.visible).length;Se("find-glow").hidden=!hn||!s,Se("find-glow").textContent="✧ Find a glow · "+s+" left",Se("glow-status").hidden=At!==Oe||s>0||!hn,Se("glow-status").textContent=et.players[Oe].balance>=6?"Your lantern is full.":"All glows on the open paths have been gathered this visit.",fA.clear();const e=Ji(),t=e?An(e,vn()):null;if(li.visible=ZA.visible=!!e||At!==Oe,e&&uA&&t!=="ash"&&Gt?.type!=="place"){const n=uA.clone(!0);n.position.set(Yt[0],ht+.02,Yt[1]),fA.add(n)}if(Rs.visible=t==="ash"||!e&&et.memories.some(n=>n.island===At&&!n.growthGranted),Rr.clear(),mr[At])for(let n=0;n<5;n++){const i=new ze(new gn(.035,8,6),new It({color:15913873}));i.position.set(-1.7+n*.13,ht+.12+Math.sin(n)*.03,2.2),Rr.add(i)}ji.visible=Mr.visible=pA.visible=et.growth>0,vA.visible=!et.growth,pA.children.forEach((n,i)=>n.visible=i<Math.min(12,6+et.growth*2)),at.background.set(At==="A"?"#c6bde1":"#d6c1df"),at.fog.color.copy(at.background),at.fog.near=20,at.fog.far=58,Qn.visible=At===Oe,Se("location").textContent=`Resident ${Oe} · ${At===Oe?"Your island":"Friend’s island"}`,Se("balance").textContent=et.players[Oe].balance,Se("growth").textContent=et.growth,Se("mode-label").textContent=Qt==="normal"?"48-hour light":"3-minute demo",Se("time").hidden=Qt!=="demo",Se("time-small").hidden=Qt!=="demo",Se("mode").textContent=Qt==="normal"?"Try the 3-minute demo":"Return to 48-hour mode",Se("identity").textContent=`Switch to resident ${nn(Oe)}`,Se("next").hidden=!(At===Oe&&et.lamps.length&&et.lamps.every(n=>n.growthGranted||An(n,vn())==="ash")),Se("stats").textContent=`Visit ${et.round} · ${et.memories.length} remembered lanterns · ${et.growth>0?"Grove open":"Grove closed"}`,Se("continue").hidden=!(et.growth>0||Qt==="demo"&&e&&e.sender===Oe&&!e.growthGranted&&t!=="ash"),Se("continue").textContent=et.growth>0?"Walk the shared path":`Demo: continue as resident ${nn(Oe)}`,af=t,rZ()}function rZ(){const s=Ji(),e=s?An(s,vn()):null,t=et.players[Oe],n=et.lamps.find(r=>r.sender===Oe);let i,A;s&&s.recipient===Oe&&e==="ash"?(i="A trace of their visit",A="Their lantern has become ash. No reply is owed. You can prepare a new visit in Help."):s&&s.growthGranted?(i="A shared path",A="The little grove is open. Follow the warm lights beyond the arch."):s&&s.recipient===Oe?(i="Someone left a light",A=t.balance?"Find the warm lantern by the stone circle. Tend it with 1 glow.":"Gather one glow, then follow the warm light by the stone circle."):n?An(n,vn())==="ash"?(i="A quiet trace remains",A="The lantern has become ash. Return home to prepare another visit, whenever you like."):(i="A light, left for them",A=At===Oe?"Your lantern is on your friend’s island. Explore at your own pace.":"Your friend can find it later. Return home whenever you like."):At!==Oe?(i="Leave a little light",A=t.balance>=3?"Walk to the stone circle and leave your lantern · 3 glows.":"Return home and gather three glows before leaving your lantern."):(i="A little light to carry",A=t.balance>=3?"You have enough light. Find the small arch and visit your friend.":`Gather three glows along your path · ${Math.min(3,t.balance)} / 3.`),Se("chapter").textContent=i,Se("goal").textContent=A}function kr(s){if(!hn||!Un||Gt)return;const e=Yx(et,{...s,player:Oe,island:At},vn());if(e.ok){if(et=e.state,s.type==="collect"){const t=Xo[s.index];Jt.burst(new b(t[0],ht+.5,t[1]))}s.type==="nextVisit"&&(Pt=null,Pn=null),["place","renew"].includes(s.type)&&(Gt={type:s.type,start:performance.now(),from:Tn.position.clone()}),dA(),Xn()}Dt(e.message)}function ff(){const s=Ji();s?kr({type:"renew",lampId:s.id}):At!==Oe&&kr({type:"place"})}function Ah(){Gt||(At=nn(At),At!==Oe&&(mr[At]={from:Oe,visitedAt:Date.now()}),ks(),dA(),Xn(),Dt(At===Oe?mr[At]?"Welcome home. Someone left a quiet trace by your path.":"Welcome home.":"A quiet visit. The stone circle is a place for your lantern."))}function ks(s=0){Pt=null,Pn=null,tn.clear(),Si=null;const e=ps(s),t=pn[e],n=Oe===At;vi=Kt?{...ec(Oe,At),spawn:St(n?t.home:t.friend,e),distance:e===0?4.35:3.78,height:n?2.28:2.65,target:.94,yaw:t.yaw[n?0:1]}:ec(Oe,At),jt=vi.yaw;const[i,A]=vi.spawn;Ie.position.set(i,cs(i,A),A),Ie.rotation.y=jt+Math.PI,Bt.fov=vi.fov,Bt.updateProjectionMatrix(),_o()}function pf(s,e=0){const{x:t,y:n,z:i}=Ie.position;let{height:A,target:r,distance:o}=vi;if(Ai){const c=Bn.smoothstep(Qi[0]+1.48-Ie.position.x,0,1.46),h=1+.17*Bn.smoothstep(Gi,0,3.6);o=Bn.lerp(4,6.64*h*Math.max(1,1.58/Bt.aspect),c),A=Bn.lerp(2.04,3.27*h,c),r=Bn.lerp(1.28,2.45,c)}else To&&Math.hypot(t-ei[0],i-ei[1])<2.8&&(o=4.1,A=1.84,r=1.65);const a=Ai?o:Kt?Gx(t,i,jt,o,A):o,l=new b(t+Math.sin(jt)*a,n+A,i+Math.cos(jt)*a);Bt.position.lerp(l,s?1:1-Math.exp(-(a<o?14:7)*e)),Bt.lookAt(t,n+r,i),Kt&&Kt.clearView(Bt.position,Ie.position)}function _o(){pf(!0)}function Ku(){Gt||(Oe=nn(Oe),At=Oe,ks(),dA(),Xn(),Dt("Local scenario: now viewing resident "+Oe+". "+(Ji()?An(Ji(),vn())==="ash"?"A trace of your friend’s visit remains.":"A warm light is waiting on your island.":"Explore at your own pace.")))}function ja(s){Gt||(s!==Qt&&(Oe="A",At="A"),Qt=s,et=Kc(s),Un=!0,Se("welcome").hidden=!0,ks(),dA(),Xn(),Dt(s==="normal"?"Your lantern can wait for them for 48 hours. Start with three glows.":"Short demo · lanterns last 3 minutes. Both residents are simulated on this device."))}if(!Zt){let s=function(e){Qt!=="demo"||Gt||(et.offset+=e*1e3,dA(),Xn(),Dt(`Demo only · moved ${e} seconds forward. Normal mode is unchanged.`))};var cZ=s;Se("welcome").hidden=Un,Se("start-normal").onclick=()=>ja("normal"),Se("start-demo").onclick=()=>ja("demo"),Se("mode").onclick=()=>ja(Qt==="normal"?"demo":"normal"),Se("identity").onclick=Ku,Se("continue").onclick=()=>{et.growth>0?(jt=Math.PI,ri(0,6.3,()=>ri(0,10.3,()=>{Dt("The grove · a little space you opened together."),Se("continue").hidden=!0}))):Ku()},Se("visit").onclick=()=>{ri(...Xi,Ah),Se("help").open=!1,Dt("Walking to the crossing.")},Se("time").onclick=()=>s(60),Se("time-small").onclick=()=>s(15),Se("soft-glow").onclick=()=>{Se("soft-glow").textContent=gr.toggle()?"Soft glow · on":"Soft glow · off"},Se("ambient").textContent=Jt.moving?"Pause ambient motion":"Resume ambient motion",Se("ambient").onclick=()=>{Se("ambient").textContent=Jt.toggle()?"Pause ambient motion":"Resume ambient motion"},Se("next").onclick=()=>kr({type:"nextVisit"}),Se("reset").onclick=()=>{Gt||confirm("Reset progress in "+(Qt==="demo"?"the short demo":"48-hour mode")+"? The other mode will be kept.")&&(et=pr(Qt),ks(),dA(),Xn(),Dt("A fresh start. Gather three glows along your path."))}}function rh(){if(!hn||!Un)return{label:"Loading your island…"};if(Gt)return{label:Gt.type==="place"?"Leaving a little light…":"Tending the light…"};const s=Ti.find(e=>e.visible&&Math.hypot(Ie.position.x-e.position.x,Ie.position.z-e.position.z)<.9);if(s)return{label:"Gather glow · E",run:()=>kr({type:"collect",index:s.userData.index})};if(li.visible&&Math.hypot(Ie.position.x-Yt[0],Ie.position.z-Yt[1])<1){const e=Ji();return{label:e?An(e,vn())==="ash"?"A trace of their visit":e.growthGranted?"A shared memory":e.recipient===Oe?"Tend lantern · 1 glow · E":"Your light waits for them":"Leave lantern · 3 glows · E",run:ff}}return Math.hypot(Ie.position.x-Xi[0],Ie.position.z-Xi[1])<.85?{label:At===Oe?"Visit friend · E":"Return home · E",run:Ah}:!et.growth&&Ie.position.z>5.8&&Math.abs(Ie.position.x)<1.4?{label:"A shared path · not open yet",run:()=>Dt("Tending a friend’s lantern will open this path.")}:{label:"Explore at your own pace"}}Zt||(Se("interact").onclick=()=>rh().run?.());addEventListener("keydown",s=>{["INPUT","SELECT","TEXTAREA"].includes(s.target.tagName)||(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&s.preventDefault(),s.target.tagName==="BUTTON"&&s.target.blur(),tn.add(s.code),s.code==="KeyE"&&!s.repeat&&(Zt?.active?Zt.interact():rh().run?.()),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&(Pt=null,Pn=null))});addEventListener("keyup",s=>tn.delete(s.code));addEventListener("blur",()=>tn.clear());document.addEventListener("visibilitychange",()=>tn.clear());const oZ=[[-4.8,-1.6,1.6],[3,-4.2,1.1],[4,-1.8,.8]];function mf(s,e){if(Ai)return Vc(s,e);if(Zt?.active)return Oc(s,e,Zt.level,Zt.finished);const t=Math.hypot(s+.4,e)<6.9,n=et.growth>0&&(Math.abs(s)<.72&&e>=6&&e<=10.6||Math.hypot(s,e-11)<2.25);return(t||n)&&!oZ.some(([i,A,r])=>Math.hypot(s-i,e-A)<r)&&!(!et.growth&&e>6.5&&Math.abs(s)<1.2)}qt.domElement.addEventListener("pointerdown",s=>{Do||(ln={x:s.clientX,y:s.clientY,moved:!1},qt.domElement.setPointerCapture(s.pointerId))});qt.domElement.addEventListener("pointermove",s=>{if(ln){const e=s.clientX-ln.x;Math.abs(e)+Math.abs(s.clientY-ln.y)>3&&(ln.moved=!0),ln.moved&&(Si=null,jt-=e*.006),ln.x=s.clientX,ln.y=s.clientY}});qt.domElement.addEventListener("pointerup",s=>{if(ln&&!ln.moved&&hn&&Un){const e=new Ud,t=new b;e.setFromCamera(new ae(s.clientX/innerWidth*2-1,1-s.clientY/innerHeight*2),Bt),e.ray.intersectPlane(new Li(new b(0,1,0),Ai?-Zi:-ht),t)&&mf(t.x,t.z)&&(Zt?.active?(Zt.cancelHarvest(),No([t.x,t.z],null)):ri(t.x,t.z,null))}ln=null});qt.domElement.addEventListener("pointercancel",()=>ln=null);async function aZ(){const[s,e]=await Promise.all([Dx($s),$s.loadAsync("./lantern-slot.glb")]);df=s,Kt=Ux(at,ht,s,$o),of(),Kt.update(0,!1),Oi=Kt.home,ic=qA(e.scene,.5),uA=qA(e.scene.clone(!0),.315);const t=uA.clone(!0);t.position.y-=.315,Tn.add(t);const n=Oi.clone(!0);n.scale.multiplyScalar(.39),n.position.set(0,-1.13,0),n.rotation.y=-1.94,n.traverse(A=>{A.isMesh&&(A.material=A.material.clone(),A.material.emissive.setRGB(.073,.07,.083))}),Qn.add(n);for(const A of[fA,li,ZA,yi,Rs,Rr,ji,vA,Mr,pA])A.visible=!1;Ti.forEach(A=>A.visible=!1),hn=!0,ks(),Xn(),document.body.classList.remove("loading");const i=Se("start-normal");i.textContent="Enter your island",i.disabled=!1}async function lZ(){document.body.classList.add("loading");try{const s=await $s.loadAsync("./resident-walk.glb");if(Ks=qA(s.scene,1.3),r_(Ks),Ie.add(Ks),tc=s.scene.getObjectByName("mixamorigRightHand"),qs=new mg(s.scene),s.animations[0]&&(zs=qs.clipAction(s.animations[0]),zs.play(),qs.update(.55)),Dt("Loading your island and lantern…",60),Zt){await aZ();return}const[e,t]=await Promise.all([$s.loadAsync("./island.glb"),$s.loadAsync("./lantern-original.glb")]);Oi=qA(e.scene,20),at.add(Oi);const n=new kn().setFromObject(Oi);Oi.position.y-=n.max.y*.55;const i=Oi.clone(!0);i.scale.multiplyScalar(.38),i.position.multiplyScalar(.38),i.rotation.y=-Math.PI/2,i.traverse(r=>{if(r.isMesh){const o=a=>{const l=a.clone();return l.color?.lerp(new xe("#e2d8dd"),.1),l};r.material=Array.isArray(r.material)?r.material.map(o):o(r.material)}}),Qn.add(i),o_(Oi,qt.capabilities.getMaxAnisotropy()),uA=qA(t.scene,.315);const A=uA.clone(!0);A.position.y-=.315,Tn.add(A),hn=!0,document.body.classList.remove("loading"),Xn(),Dt("A few glows are waiting along your path.")}catch(s){if(Zt){const e=Se("start-normal");e.textContent="Island unavailable · Reload",e.disabled=!1,e.onclick=()=>location.reload()}Dt("Your island could not load. Refresh the page to try again.",120),console.error(s)}}function gf(){const s=Math.min(iZ.getDelta(),.05),e=performance.now();let t=!1;if(hn&&Un&&!Gt&&!Zt?.locked){const i=Number(tn.has("KeyD")||tn.has("ArrowRight"))-Number(tn.has("KeyA")||tn.has("ArrowLeft")),A=Number(tn.has("KeyS")||tn.has("ArrowDown"))-Number(tn.has("KeyW")||tn.has("ArrowUp"));let r=new b(i,0,A);if(i||A)r.normalize().applyAxisAngle(new b(0,1,0),jt);else if(Pt)if(r.subVectors(Pt,Ie.position),r.y=0,r.length()<(Kt?.148:.2)){Kt&&Ie.position.set(Pt.x,cs(Pt.x,Pt.z),Pt.z);const o=Pn;Pt=null,Pn=null,o?.(),r.set(0,0,0)}else r.normalize();if(Ai&&!Vc(Ie.position.x,Ie.position.z)&&(Ie.position.set(Qi[0],Zi,Qi[1]),Pt=Pn=null),r.lengthSq()){const o=Ie.position.x+r.x*s*2.8,a=Ie.position.z+r.z*s*2.8;mf(o,a)?(Ie.position.set(o,cs(o,a),a),t=!0):Pt&&(Pt=null,Pn=null,Dt("The path bends here. Walk around the trees.")),Ie.rotation.y=Math.atan2(r.x,r.z)}}if(qs&&zs&&(zs.paused=!1,t?qs.update(s):(zs.time=.55,qs.update(0),zs.paused=!0)),tc&&hn)if(Ie.updateMatrixWorld(!0),tc.getWorldPosition(ju),Tn.position.copy(ju),Tn.rotation.y=Ie.rotation.y,Tn.visible=Zt?.active||!et.lamps.some(i=>i.sender===Oe),th.intensity=Tn.visible?.64*(Jt.moving?1+.035*Math.sin(e*.0018):1):0,Gt){const[i,A]=Gt.point??Yt,r=Math.min(1,(e-Gt.start)/1e3);Ks.rotation.x=-Math.sin(r*Math.PI)*.18,Gt.type==="place"&&(Tn.visible=!0,Tn.position.lerpVectors(Gt.from,new b(i,cs(i,A)+.365,A),r*r*(3-2*r))),r>=1&&(Jt.burst(new b(i,cs(i,A)+.35,A)),Ks.rotation.x=0,Gt=null,Zt?.active||Xn())}else Ks.rotation.x=0;if(Kt&&(Kt.tick(Jt.moving?s:0,Ie.position),Si!==null)){const i=Si-jt;jt+=Math.atan2(Math.sin(i),Math.cos(i))*(1-Math.exp(-5*s))}if(Gi>0&&(Gi=t||ln||!Jt.moving?0:Math.max(0,Gi-s)),Do){const i=Math.max(52,95/Bt.aspect);Bt.position.set(-i*.65,ht+i*.84,Rn),Bt.lookAt(0,ht,Rn)}else pf(!1,s);if(eh?.update(Bt,Ie,Kt?.showReward,s,Jt.moving),Io.position.set(Ie.position.x,Ie.position.y+(Ai?.045:.032),Ie.position.z),Io.material.opacity=Ai?.76:.42,Ti.forEach((i,A)=>{Jt.moving&&(i.rotation.y+=s),i.position.y=cs(i.position.x,i.position.z)+.5+(Jt.moving?Math.sin(e*.0018+A)*.045:0),i.scale.setScalar(Jt.moving?1+Math.sin(e*.002+A)*.07:1)}),Zt?.active)Zt.frame(Bt,e),LA||(LA=e),Ja++,e-LA>=1200&&(Se("stage-menu").open&&(Se("frame-rate").textContent=Math.round(Ja*1e3/(e-LA))+" fps"),LA=e,Ja=0),e>nc&&(Se("msg").textContent="");else if(!Zt){const i=Ji(),A=i?An(i,vn()):null;A!==af&&hn&&Xn();const r=Jt.moving?1+.035*Math.sin(e*.0017):1;jo.intensity=(i?4*wo(i,vn())*r:0)*(Gt?.type==="renew"?1+Math.sin((e-Gt.start)/1e3*Math.PI):1);const o=i?wo(i,vn()):0;if(yi.visible=!!i&&A!=="ash",yi.material.opacity=o*.8*r,yi.scale.setScalar(.5+.5*o),fA.visible=A!=="ash",li.material.color.set(A==="ash"?8358272:15258268),e-Ju>120){Ju=e;const a=Se("lamp-test");if(a.hidden=Qt!=="demo"||!i,i){const h=Math.max(0,Math.floor((vn()-i.lastLitAt)/1e3));a.textContent=`Lantern: ${A} · ${Math.round(o*100)}% brightness · ${Math.floor(h/60)}:${String(h%60).padStart(2,"0")} elapsed`}const l=rh();Se("interact").textContent=l.label,Se("interact").disabled=!l.run||!!Gt||!Un;const c=Ji();$A.button.textContent=c?An(c,vn())==="ash"?"Visit trace":c.growthGranted?"Shared memory":c.recipient===Oe?"Tend · 1 glow":"A light for them":"Leave lantern · 3",$A.button.setAttribute("aria-label",c?An(c,vn())==="ash"?"Visit ash":c.growthGranted?"Visit shared memory":c.recipient===Oe?"Tend lantern · 1 glow":"Visit your lantern":"Leave lantern · 3 glows"),er.button.textContent=At===Oe?"Visit friend":"Return home",er.button.setAttribute("aria-label",er.button.textContent),ho.button.textContent=et.growth?"Walk to the grove":"A shared path · closed",ho.button.setAttribute("aria-label",ho.button.textContent),et.growth>0&&(Se("continue").hidden=Ie.position.z>9);for(const h of lf){h.button.dataset.label=h.coin?"Gather a glow":h.button.getAttribute("aria-label").replace("Leave lantern · 3 glows","Leave a light · 3"),h.button.classList.toggle("near",Math.hypot(Ie.position.x-h.pos.x,Ie.position.z-h.pos.z)<1.3);const u=h.pos.clone().project(Bt),d=(h!==$A||li.visible)&&!(h===ho&&Ie.position.z>9)&&hn&&Un&&u.z<1&&u.z>-1&&Math.abs(u.x)<.94&&Math.abs(u.y)<.82&&(!h.coin||h.coin.visible);if(h.button.hidden=!d,h.button.disabled=!!Gt,d){const m=h.button.offsetWidth/2+12;h.button.style.left=Math.max(m,Math.min(innerWidth-m,(u.x*.5+.5)*innerWidth))+"px",h.button.style.top=(-u.y*.5+.5)*innerHeight+"px"}}e>nc&&(Se("msg").textContent=Pt?"Walking… You can take over with WASD.":et.growth>0&&Ie.position.z>9?"The grove · a little space you opened together.":"")}}const n=Zt?.active?Math.max(0,Math.min(Ie.position.z-2,Rn*2)):0;Qn.position.z=n+6.8,Jt.update(s,n,Do,Qn,Zt?.active?Zt.level:0),gr.render(s)}let Rf=performance.now();function kf(s){Rf=s,gf(),requestAnimationFrame(kf)}requestAnimationFrame(kf);setInterval(()=>{performance.now()-Rf>150&&gf()},1e3/30);addEventListener("resize",()=>{Bt.aspect=innerWidth/innerHeight,Bt.updateProjectionMatrix(),qt.setSize(innerWidth,innerHeight),gr.resize()});ks();Xn();lZ();
